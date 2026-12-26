import {
  addDays,
  buildVisits,
  loadClicks,
  loadHits,
  reclassifyHits,
  VISIT_GAP_MS,
  type ClickEventRow,
  type HitRow,
  type VisitRow,
} from "./admin-data.ts";
import { parseHitTime } from "./burst.ts";
import { CALCULATOR_USE } from "./calculator.ts";
import { ISOLATED_REASON } from "./isolated.ts";
import { CHECKER_PATH } from "./paths.ts";
import { previousBounds, reportBounds, type ReportState } from "./admin-state.ts";

/**
 * Overview, Sources, Pages and Journeys all read one set of visits, so their
 * numbers cannot disagree.
 */

/** Newest first, so a period too busy to load whole loses its oldest rows. */
const HIT_LIMIT = 30_000;
/** How far back to look when deciding whether a browser has been here before. */
const RETURNING_DAYS = 90;

export type SourceGroup = "google" | "direct" | "ai" | "other";
export type Device = "Phone" | "Tablet" | "Computer" | "Not recorded";

export interface Visit extends VisitRow {
  /** Pages in order, without reloads. */
  steps: string[];
  sourceName: string;
  group: SourceGroup;
  device: Device;
  returning: boolean;
  clickList: ClickEventRow[];
  /** The last answer the calculator gave on each page, so one use per page. */
  calculatorUses: Map<string, ClickEventRow>;
}

export interface Click extends ClickEventRow {
  visit: Visit | null;
}

export interface Period {
  visits: Visit[];
  clicks: Click[];
}

export interface Audience {
  now: Period;
  before: Period;
  /** Both periods together, for the chart. */
  visits: Visit[];
  /** Every visit loaded for this period, whatever the traffic setting. */
  everyVisit: Visit[];
  confirmedBotPages: number;
  /** False when the earlier period began before tracking did. */
  compare: boolean;
  partial: boolean;
}

const AI_NAMES: Record<string, string> = {
  chatgpt: "ChatGPT",
  perplexity: "Perplexity",
  claude: "Claude",
  gemini: "Gemini",
  copilot: "Copilot",
};
const SOURCE_NAMES: Record<string, string> = {
  google: "Google search",
  bing: "Bing search",
  duckduckgo: "DuckDuckGo",
  yahoo: "Yahoo search",
  reddit: "Reddit",
  x: "X",
};

export function sourceName(visit: VisitRow): string {
  const source = visit.referrerSource || "";
  const known = AI_NAMES[source] || SOURCE_NAMES[source];
  if (known) return known;
  if (visit.utmSource) return visit.utmSource;
  // A visit that starts from a page left open names no outside source either.
  if (source === "internal") return "Direct";
  return visit.referrerHost.replace(/^www\./, "") || "Direct";
}

function sourceGroup(visit: VisitRow, name: string): SourceGroup {
  if (AI_NAMES[visit.referrerSource || ""]) return "ai";
  if (name === "Google search") return "google";
  return name === "Direct" ? "direct" : "other";
}

export function deviceOf(userAgent: string | null): Device {
  if (!userAgent) return "Not recorded";
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) return "Tablet";
  if (/Mobi|iPhone|Android/i.test(userAgent)) return "Phone";
  return "Computer";
}

function counts(state: ReportState, trafficClass: string): boolean {
  if (state.traffic === "all") return true;
  if (trafficClass === "human") return true;
  return state.traffic === "filtered" && trafficClass === "unknown";
}

async function rows<T>(statement: D1PreparedStatement): Promise<T[]> {
  return (await statement.all<T>()).results ?? [];
}

function daysBefore(utc: string, days: number): string {
  return new Date(parseHitTime(utc) - days * 86_400_000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");
}

export async function loadAudience(
  db: D1Database,
  state: ReportState,
): Promise<Audience> {
  const [start, end] = reportBounds(state);
  const [prevStart, prevEnd] = previousBounds(state);
  const [stored, clickRows, confirmed, first, earlier] = await Promise.all([
    loadHits(db, prevStart, end, {
      limit: HIT_LIMIT,
      skipConfirmedBots: state.traffic !== "all",
    }),
    loadClicks(db, prevStart, end),
    rows<{ requests: number }>(
      db
        .prepare(
          `SELECT COUNT(*) AS requests FROM page_hits
           WHERE created_at >= ? AND created_at < ? AND traffic_class = 'confirmed_bot'
             AND path NOT LIKE '/admin%' AND path NOT LIKE '/embed/%' AND status_code = 200 AND method <> 'HEAD'
             AND content_type LIKE '%text/html%'`,
        )
        .bind(start, end),
    ),
    rows<{ at: string | null }>(
      db.prepare("SELECT MIN(created_at) AS at FROM page_hits WHERE created_at < ?").bind(end),
    ),
    rows<{ visitor_id: string }>(
      db
        .prepare(
          `SELECT DISTINCT visitor_id FROM page_hits
           WHERE created_at >= ? AND created_at < ? AND visitor_id IS NOT NULL
             AND status_code = 200 AND method <> 'HEAD' AND traffic_class IN ('human', 'unknown')`,
        )
        .bind(daysBefore(prevStart, RETURNING_DAYS), prevStart),
    ),
  ]);

  const hits: HitRow[] = reclassifyHits(stored);
  const known = new Set(earlier.map((row) => row.visitor_id));
  const everyVisit = buildVisits(hits, []).map((visit): Visit => {
    const name = sourceName(visit);
    return {
      ...visit,
      steps: visit.path,
      sourceName: name,
      group: sourceGroup(visit, name),
      device: deviceOf(visit.userAgent),
      returning:
        visit.visitNumber > 1 || (visit.visitorId !== null && known.has(visit.visitorId)),
      clickList: [],
      calculatorUses: new Map(),
    };
  });

  const byVisitor = groupBy(
    everyVisit.filter((visit) => visit.visitorId),
    (visit) => visit.visitorId,
  );
  const clicks: Click[] = [];
  for (const row of clickRows) {
    const at = parseHitTime(row.created_at);
    // A click is stored to the second, like the page view it follows.
    const visit = byVisitor
      .get(row.visitor_id ?? null)
      ?.find(
        (candidate) =>
          at >= parseHitTime(candidate.enteredAt) &&
          at <= parseHitTime(candidate.lastAt) + VISIT_GAP_MS,
      );
    if (row.event_type === CALCULATOR_USE) {
      const last = visit?.calculatorUses.get(row.path);
      if (!last || row.created_at >= last.created_at) visit?.calculatorUses.set(row.path, row);
      continue;
    }
    if (!counts(state, visit?.trafficClass ?? row.traffic_class)) continue;
    visit?.clickList.push(row);
    clicks.push({ ...row, visit: visit ?? null });
  }
  clicks.sort((a, b) => b.created_at.localeCompare(a.created_at));

  const visits = everyVisit.filter((visit) => counts(state, visit.trafficClass));
  const period = (from: string, until: string): Period => ({
    visits: visits.filter((visit) => visit.enteredAt >= from && visit.enteredAt < until),
    clicks: clicks.filter((click) => click.created_at >= from && click.created_at < until),
  });
  const began = first[0]?.at;
  return {
    now: period(start, end),
    before: period(prevStart, prevEnd),
    visits,
    everyVisit: everyVisit.filter((visit) => visit.enteredAt >= start),
    confirmedBotPages: confirmed[0]?.requests || 0,
    compare: Boolean(began && began <= prevStart),
    partial: stored.length >= HIT_LIMIT,
  };
}

export interface AiRead {
  bot_family: string;
  bot_name: string | null;
  path: string;
  requests: number;
}

/** Pages opened by AI companies' crawlers, including llms.txt. */
export function loadAiReads(db: D1Database, state: ReportState): Promise<AiRead[]> {
  return rows<AiRead>(
    db
      .prepare(
        `SELECT bot_family, bot_name, path, COUNT(*) AS requests FROM page_hits
         WHERE created_at >= ? AND created_at < ? AND status_code = 200 AND method <> 'HEAD'
           AND bot_family IN ('ai_search', 'ai_assistant', 'ai_crawler')
         GROUP BY bot_family, bot_name, path`,
      )
      .bind(...reportBounds(state)),
  );
}

export interface SearchRow {
  name: string;
  shown: number;
  clicks: number;
  position: number | null;
}

export interface SearchResults {
  rows: SearchRow[];
  /** The days covered, or null when nothing has been loaded. */
  days: [string, string] | null;
}

/**
 * Google Search Console results, loaded daily by search-console.ts. Google reports
 * a few days late, so a period with no results yet uses the latest seven days
 * there are, and the report says which days those were.
 */
export async function loadSearch(
  db: D1Database,
  state: ReportState,
  by: "query" | "path",
): Promise<SearchResults> {
  const source = by === "query" ? "gsc_query_daily" : "gsc_page_daily";
  try {
    const [latest] = await rows<{ day: string | null }>(
      db.prepare(`SELECT MAX(day) AS day FROM ${source} WHERE day <= ?`).bind(state.end),
    );
    if (!latest?.day) return { rows: [], days: null };
    const from =
      state.since === null && state.start < latest.day
        ? state.start
        : addDays(latest.day, -6);
    const found = await rows<SearchRow>(
      db
        .prepare(
          `SELECT ${by} AS name, SUM(impressions) AS shown, SUM(clicks) AS clicks,
             SUM(position * impressions)
               / NULLIF(SUM(CASE WHEN position IS NOT NULL THEN impressions END), 0) AS position
           FROM ${source} WHERE day >= ? AND day <= ?
           GROUP BY ${by} ORDER BY shown DESC, clicks DESC, ${by} LIMIT 300`,
        )
        .bind(from, latest.day),
    );
    return { rows: found, days: [from, latest.day] };
  } catch (error) {
    // The rest of the dashboard must open before migration 0003 is applied.
    const message = error instanceof Error ? error.message : String(error);
    console.error(JSON.stringify({ message: "search_results_load_failed", error: message }));
    return { rows: [], days: null };
  }
}

export interface CrawlerCount {
  bot_family: string;
  bot_name: string | null;
  requests: number;
}

export function loadCrawlers(db: D1Database, state: ReportState): Promise<CrawlerCount[]> {
  return rows<CrawlerCount>(
    db
      .prepare(
        `SELECT bot_family, bot_name, COUNT(*) AS requests FROM page_hits
         WHERE created_at >= ? AND created_at < ? AND is_bot = 1 AND status_code = 200 AND method <> 'HEAD'
         GROUP BY bot_family, bot_name ORDER BY requests DESC LIMIT 40`,
      )
      .bind(...reportBounds(state)),
  );
}

export function groupBy<T, K>(list: Iterable<T>, key: (row: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();
  for (const row of list) {
    const name = key(row);
    const group = groups.get(name);
    if (group) group.push(row);
    else groups.set(name, [row]);
  }
  return groups;
}

export interface Bar {
  label: string;
  count: number;
  note?: string;
}

export function countBy<T>(list: Iterable<T>, key: (row: T) => string): Bar[] {
  return [...groupBy(list, key)]
    .map(([label, group]) => ({ label, count: group.length }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function median(values: number[]): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return Math.round((sorted[Math.floor(middle)] + sorted[Math.ceil(middle) - 1]) / 2);
}

export const movedOn = (visit: Visit) => visit.steps.length > 1;
export const openedChecker = (visit: Visit) => visit.steps.includes(CHECKER_PATH);
export const usedCalculator = (visit: Visit) => visit.calculatorUses.size > 0;
export const readEntry = (visit: Visit) =>
  visit.steps.some((path) => /^\/(?:supplements|guides|reviews)\/./.test(path));
export const leavesSite = (click: ClickEventRow) =>
  click.event_type === "outbound_click" || click.event_type === "affiliate_click";

export function transitions(visits: Visit[]): Array<{ from: string; to: string; count: number }> {
  const moves = visits.flatMap((visit) =>
    visit.steps.slice(1).map((to, index) => `${visit.steps[index]}\n${to}`),
  );
  return countBy(moves, (move) => move).map(({ label, count }) => {
    const [from, to] = label.split("\n");
    return { from, to, count };
  });
}

const PAGE_NAMES: Record<string, string> = {
  "/": "Homepage",
  "/supplements": "All supplements",
  "/guides": "All guides",
  "/reviews": "All brand reviews",
  [CHECKER_PATH]: "Interaction checker",
  "/how-we-rate": "How we rate",
  "/disclosure": "Disclosure",
};
const SPECIAL_WORDS: Record<string, string> = Object.fromEntries(
  "D3 K2 B12 B6 CoQ10 NAC NAD NMN NR HTP DHEA BCAA MCT MSM CBD CLA HMB GLP UTIs"
    .split(" ")
    .map((word) => [word.toLowerCase(), word]),
);

export function pageName(path: string): string {
  if (Object.hasOwn(PAGE_NAMES, path)) return PAGE_NAMES[path];
  // Files such as /llms.txt are clearest under their own name.
  if (/\.[a-z]+$/i.test(path)) return path;
  let slug = path.split("/").filter(Boolean).pop() || path;
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Scanners send broken encodings. Show those as they came.
  }
  const words = slug
    .split("-")
    .map((word) => (Object.hasOwn(SPECIAL_WORDS, word) ? SPECIAL_WORDS[word] : word))
    .join(" ")
    .replace(/\bvitamin ([a-e])\b/gi, (_, letter: string) => `vitamin ${letter.toUpperCase()}`);
  const name = words.charAt(0).toUpperCase() + words.slice(1);
  if (path.startsWith("/reviews/")) return `Review, ${name}`;
  return path.startsWith("/guides/") ? `Guide, ${name}` : name;
}

export function pageKind(path: string): string {
  if (path === "/") return "Homepage";
  if (path === CHECKER_PATH) return "Interaction checker";
  if (path === "/supplements") return "Supplement list";
  if (path.startsWith("/supplements/")) return "Supplement pages";
  if (path.startsWith("/guides")) return "Guides";
  if (path.startsWith("/reviews")) return "Brand reviews";
  return "Other pages";
}

const REASONS: Record<string, string> = {
  [ISOLATED_REASON]: "Opened one page and came from no other site",
  unrecognized_user_agent: "Browser name not recognized",
  missing_user_agent: "Sent no browser name",
  hosting_network: "Came from a hosting company, not a home or phone network",
  crawler_user_agent: "Named itself as a crawler",
  scanner_user_agent: "Named itself as a scanner",
  rapid_page_burst: "Opened many pages within seconds",
  distributed_page_fanout: "Same page opened from many networks in one second",
  internal_setup_check: "Your own setup checks",
  cloudflare_verified: "Crawler confirmed by Cloudflare",
};

export function reasonText(visit: VisitRow): string {
  const reason = visit.trafficReason || "";
  if (REASONS[reason]) return REASONS[reason];
  // Rules applied while reading keep the stored reason and only name the bot.
  if (visit.isBot && visit.botName === "Hosting network") return REASONS.hosting_network;
  if (visit.isBot && visit.botName === "Rapid page burst") return REASONS.rapid_page_burst;
  if (visit.isBot && visit.botName === "Distributed page fan-out") {
    return REASONS.distributed_page_fanout;
  }
  if (visit.isBot && visit.botName) return visit.botName;
  const text = reason.replace(/_/g, " ");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "Reason not recorded";
}
