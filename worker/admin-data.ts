import { burstIndexes, parseHitTime } from "./burst.ts";
import { hasImpossibleBrowserVersion } from "./browser.ts";
import { CALCULATOR_USE } from "./calculator.ts";
import { fanoutIndexes } from "./fanout.ts";
import { looksAutomatedVisit } from "./hosting.ts";
import { isolatedIndexes, ISOLATED_REASON } from "./isolated.ts";
import { isInternalCheckHit } from "./internal-checks.ts";

export type DateRange = "today" | "7d" | "30d" | "all";

export type AdminTab = "overview" | "visitors" | "sources" | "quality" | "clicks";
export type TrafficFilter = "filtered" | "all";

export interface DashboardQuery {
  range: DateRange;
  humansOnly: boolean;
  tab?: AdminTab;
  traffic?: TrafficFilter;
  startDay?: string;
  endDay?: string;
}

export interface NamedCount {
  name: string;
  count: number;
}

export interface DayPoint {
  day: string;
  pageViews: number;
  visitors: number;
}

export interface ClickRow {
  path: string;
  target: string;
  label: string;
  kind: string;
  count: number;
}

export interface VisitPage {
  at: string;
  path: string;
  durationSeconds: number | null;
  referrer: string | null;
  referrerSource: string | null;
  referrerHost: string;
}

export interface VisitRow {
  id: string;
  visitorId: string | null;
  visitorTag: string;
  enteredAt: string;
  lastAt: string;
  durationSeconds: number;
  entryPage: string;
  pages: VisitPage[];
  path: string[];
  views: number;
  source: string;
  referrer: string | null;
  trafficClass: string;
  trafficReason: string | null;
  botName: string | null;
  isBot: boolean;
  country: string | null;
  city: string | null;
  userAgent: string | null;
  visitNumber: number;
  clicks: number;
  includesHuman: boolean;
  referrerSource: string | null;
  referrerHost: string;
  utmSource: string | null;
  utmCampaign: string | null;
}

export interface SourceRow {
  source: string;
  visitors: number;
  visits: number;
  pageViews: number;
}

export interface QualityRow {
  label: string;
  visits: number;
  pageViews: number;
  status: string;
}

export interface DashboardData {
  range: DateRange;
  humansOnly: boolean;
  tab: AdminTab;
  traffic: TrafficFilter;
  startDay: string;
  endDay: string;
  timezone: "America/Los_Angeles";
  generatedAt: string;
  totals: {
    pageViews: number;
    visitors: number;
    visits: number;
    clicks: number;
    identifiedVisits: number;
  };
  series: DayPoint[];
  audience: {
    people: number;
    bots: number;
    other: number;
  };
  botFamilies: NamedCount[];
  botNames: NamedCount[];
  pages: NamedCount[];
  referrers: NamedCount[];
  aiReferrals: NamedCount[];
  clicks: {
    total: number;
    byKind: NamedCount[];
    fromPages: NamedCount[];
    destinations: NamedCount[];
    rows: ClickRow[];
  };
  visits: VisitRow[];
  sources: SourceRow[];
  quality: QualityRow[];
}

const PACIFIC = "America/Los_Angeles";
const AI_SOURCES = ["chatgpt", "perplexity", "claude", "gemini", "copilot"] as const;

export const FAMILY_LABELS: Record<string, string> = {
  ai_search: "AI search",
  ai_assistant: "AI assistants",
  ai_crawler: "AI crawlers",
  search_or_crawler: "Search engines",
  browser_automation: "Automated browsers",
  signed_agent: "Signed agents",
  other_verified_bot: "Other verified bots",
};

const SOURCE_LABELS: Record<string, string> = {
  chatgpt: "ChatGPT",
  perplexity: "Perplexity",
  claude: "Claude",
  gemini: "Gemini",
  copilot: "Copilot",
  google: "Google",
  bing: "Bing",
  duckduckgo: "DuckDuckGo",
  yahoo: "Yahoo",
  reddit: "Reddit",
  x: "X",
  direct: "No referring site",
  internal: "Another page on this site",
  other: "Other websites",
};

const CLICK_LABELS: Record<string, string> = {
  outbound_click: "Links to other websites",
  affiliate_click: "Shopping links",
  internal_click: "Links within Supplipedia",
  engage: "Other engagement",
  custom: "Other recorded clicks",
};

export interface HitRow {
  id?: number;
  created_at: string;
  path: string;
  visitor_id: string | null;
  referrer?: string | null;
  referrer_source: string | null;
  referrer_host: string;
  is_ai_referral: number;
  traffic_class: string;
  is_bot: number;
  bot_family: string;
  bot_name: string | null;
  user_agent: string | null;
  asn: number | null;
  as_organization: string | null;
  country: string | null;
  city: string | null;
  traffic_reason: string | null;
  utm_source?: string | null;
  utm_campaign?: string | null;
}

export interface ClickEventRow {
  created_at: string;
  event_type: string;
  path: string;
  target_url: string | null;
  target_host: string | null;
  label: string | null;
  traffic_class: string;
  is_bot: number;
  visitor_id?: string | null;
}

export const VISIT_GAP_MS = 30 * 60 * 1000;
const VISIT_LIST_LIMIT = 120;
const CLASS_LABELS: Record<string, string> = {
  human: "Human",
  unknown: "Unclassified",
  suspected_bot: "Suspected bot",
  confirmed_bot: "Confirmed bot",
  internal_test: "Internal",
};

export function parseRange(value: string | null): DateRange {
  if (value === "today" || value === "7d" || value === "30d" || value === "all") {
    return value;
  }
  return "7d";
}

export function parseHumansOnly(value: string | null): boolean {
  if (value === "0" || value === "false" || value === "all") return false;
  return true;
}

export function parseTab(value: string | null): AdminTab {
  if (
    value === "overview" ||
    value === "visitors" ||
    value === "sources" ||
    value === "quality" ||
    value === "clicks"
  ) {
    return value;
  }
  return "overview";
}

export function parseTraffic(value: string | null, humans: string | null): TrafficFilter {
  if (value === "all" || humans === "0" || humans === "false" || humans === "all") {
    return "all";
  }
  return "filtered";
}

export function parseDay(value: string | null): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return value;
}

export function pacificParts(date: Date): {
  year: string;
  month: string;
  day: string;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PACIFIC,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: lookup.year,
    month: lookup.month,
    day: lookup.day,
  };
}

export function pacificDay(isoUtc: string): string {
  const date = parseUtc(isoUtc);
  const parts = pacificParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function formatPacific(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PACIFIC,
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

export function parseUtc(value: string): Date {
  if (value.includes("T")) {
    return new Date(value.endsWith("Z") ? value : `${value}Z`);
  }
  return new Date(`${value.replace(" ", "T")}Z`);
}

export function zonedMidnightUtc(day: string): Date {
  const guess = new Date(`${day}T08:00:00Z`);
  for (let hour = 0; hour < 24; hour++) {
    const candidate = new Date(`${day}T${String(hour).padStart(2, "0")}:00:00Z`);
    const parts = pacificParts(candidate);
    const localDay = `${parts.year}-${parts.month}-${parts.day}`;
    const localHour = new Intl.DateTimeFormat("en-US", {
      timeZone: PACIFIC,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(candidate);
    if (localDay === day && localHour === "00") return candidate;
  }
  return guess;
}

export function addDays(day: string, amount: number): string {
  const [year, month, date] = day.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, date + amount));
  return utc.toISOString().slice(0, 10);
}

export function rangeBounds(
  range: DateRange,
  now = new Date(),
): { startUtc: string | null; endUtc: string; days: string[] } {
  const today = pacificDay(now.toISOString());
  const endUtc = sqliteUtc(new Date(now.getTime() + 60_000));
  if (range === "all") {
    return { startUtc: null, endUtc, days: [] };
  }
  const span = range === "today" ? 1 : range === "7d" ? 7 : 30;
  const startDay = addDays(today, 1 - span);
  const days: string[] = [];
  for (let i = 0; i < span; i++) days.push(addDays(startDay, i));
  return {
    startUtc: sqliteUtc(zonedMidnightUtc(startDay)),
    endUtc,
    days,
  };
}

export function sqliteUtc(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function isBotTraffic(row: { is_bot: number; traffic_class: string }): boolean {
  return (
    row.is_bot === 1 ||
    row.traffic_class === "suspected_bot" ||
    row.traffic_class === "confirmed_bot"
  );
}

function matchesAudience(
  row: { is_bot: number; traffic_class: string },
  humansOnly: boolean,
): boolean {
  if (!humansOnly) return true;
  return row.traffic_class === "human";
}

function familyLabel(family: string): string {
  if (!family) return "Unclassified bots";
  return FAMILY_LABELS[family] || family.replace(/_/g, " ");
}

function sourceLabel(source: string | null, host: string): string {
  if (source && SOURCE_LABELS[source]) return SOURCE_LABELS[source];
  if (host) return host;
  return "No referring site";
}

function automatedBotName(row: HitRow): string {
  if (row.bot_name?.trim()) return row.bot_name.trim();
  if (hasImpossibleBrowserVersion(row.user_agent, new Date(parseHitTime(row.created_at)))) {
    return "Impossible browser version";
  }
  return "Hosting network";
}

function markBot(row: HitRow, botName: string): HitRow {
  return {
    ...row,
    traffic_class: "suspected_bot",
    is_bot: 1,
    bot_family: row.bot_family || "browser_automation",
    bot_name: botName,
  };
}

function effectiveHit(row: HitRow): HitRow {
  if (row.traffic_class !== "human") return row;
  if (
    !looksAutomatedVisit({
      userAgent: row.user_agent,
      asOrganization: row.as_organization,
      asn: row.asn,
      at: new Date(parseHitTime(row.created_at)),
    })
  ) {
    return row;
  }
  return markBot(row, automatedBotName(row));
}

function applyBurstRule(rows: HitRow[]): HitRow[] {
  const humanIndexes = rows
    .map((row, index) => (row.traffic_class === "human" ? index : -1))
    .filter((index) => index >= 0);
  const flagged = burstIndexes(
    humanIndexes.map((index) => ({
      createdAt: rows[index].created_at,
      path: rows[index].path,
      userAgent: rows[index].user_agent,
      asn: rows[index].asn,
      country: rows[index].country,
      city: rows[index].city,
    })),
  );
  if (flagged.size === 0) return rows;
  const flaggedRows = new Set([...flagged].map((offset) => humanIndexes[offset]));
  return rows.map((row, index) => {
    if (!flaggedRows.has(index)) return row;
    return markBot(row, row.bot_name?.trim() || "Rapid page burst");
  });
}

function applyFanoutRule(rows: HitRow[]): HitRow[] {
  const flagged = fanoutIndexes(
    rows.map((row) => ({
      createdAt: row.created_at,
      path: row.path,
      userAgent: row.user_agent,
      asn: row.asn,
      asOrganization: row.as_organization,
    })),
  );
  if (flagged.size === 0) return rows;
  return rows.map((row, index) => {
    if (!flagged.has(index) || row.traffic_class !== "human") return row;
    return markBot(row, row.bot_name?.trim() || "Distributed page fan-out");
  });
}

function markInternal(row: HitRow): HitRow {
  return {
    ...row,
    traffic_class: "internal_test",
    is_bot: 0,
    bot_family: "",
    bot_name: row.bot_name?.trim() || "Internal test",
    traffic_reason: "internal_setup_check",
  };
}

function markUnidentified(row: HitRow): HitRow {
  return {
    ...row,
    traffic_class: "unknown",
    is_bot: 0,
    bot_family: "",
    bot_name: null,
    traffic_reason: ISOLATED_REASON,
  };
}

function markPerson(row: HitRow): HitRow {
  return {
    ...row,
    traffic_class: "human",
    is_bot: 0,
    bot_family: "",
    bot_name: null,
  };
}

function isAudienceCandidate(row: HitRow): boolean {
  return (
    row.traffic_class === "human" ||
    (row.traffic_class === "unknown" && row.traffic_reason === ISOLATED_REASON)
  );
}

function applyInternalCheckRule(rows: HitRow[]): HitRow[] {
  return rows.map((row) => {
    if (!isAudienceCandidate(row)) return row;
    if (
      !isInternalCheckHit({
        createdAt: row.created_at,
        path: row.path,
        visitorId: row.visitor_id,
        userAgent: row.user_agent,
        asOrganization: row.as_organization,
        city: row.city,
      })
    ) {
      return row;
    }
    return markInternal(row);
  });
}

function applyIsolatedVisitRule(rows: HitRow[]): HitRow[] {
  const candidateIndexes = rows
    .map((row, index) => (isAudienceCandidate(row) ? index : -1))
    .filter((index) => index >= 0);
  const flagged = isolatedIndexes(
    candidateIndexes.map((index) => ({
      createdAt: rows[index].created_at,
      path: rows[index].path,
      visitorId: rows[index].visitor_id,
      referrerSource: rows[index].referrer_source,
      referrerHost: rows[index].referrer_host,
      userAgent: rows[index].user_agent,
      asn: rows[index].asn,
      country: rows[index].country,
      city: rows[index].city,
    })),
  );
  const flaggedRows = new Set([...flagged].map((offset) => candidateIndexes[offset]));
  return rows.map((row, index) => {
    if (!isAudienceCandidate(row)) return row;
    if (flaggedRows.has(index)) return markUnidentified(row);
    if (row.traffic_class === "unknown") return markPerson(row);
    return row;
  });
}

/**
 * Until December 26, 2026 preloaded links were stored as page views, which made
 * ordinary readers look like rapid bursts. Those rows are no longer loaded, so
 * the burst rule decides again from the pages that were really opened.
 */
function reopenBurst(row: HitRow): HitRow {
  return row.traffic_reason === "rapid_page_burst" && row.traffic_class === "suspected_bot"
    ? { ...markPerson(row), traffic_reason: "browser_user_agent" }
    : row;
}

/** Every read-time rule, in order. All reports must count hits after this. */
export function reclassifyHits(rows: HitRow[]): HitRow[] {
  const read = rows.map(reopenBurst).map(effectiveHit);
  return applyIsolatedVisitRule(
    applyInternalCheckRule(applyFanoutRule(applyBurstRule(read))),
  );
}

function clickKindLabel(kind: string): string {
  return CLICK_LABELS[kind] || kind;
}

function topCounts(map: Map<string, number>, limit: number): NamedCount[] {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

function bump(map: Map<string, number>, key: string, amount = 1): void {
  map.set(key, (map.get(key) || 0) + amount);
}

/** Leaves out the site owner's own browsers (see admin.ts). */
const NOT_OWNER =
  "(visitor_id IS NULL OR visitor_id NOT IN (SELECT visitor_id FROM owner_browsers))";

export async function loadHits(
  db: D1Database,
  startUtc: string | null,
  endUtc: string,
  options: { limit?: number; skipConfirmedBots?: boolean } = {},
): Promise<HitRow[]> {
  const sql = `SELECT id, created_at, path, visitor_id, referrer, referrer_source, referrer_host,
              is_ai_referral, traffic_class, is_bot, bot_family, bot_name,
              user_agent, asn, as_organization, country, city, traffic_reason,
              utm_source, utm_campaign
       FROM page_hits
       WHERE ${startUtc ? "created_at >= ? AND " : ""}created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'
         AND path NOT LIKE '/embed/%'
         AND status_code = 200
         AND method <> 'HEAD'
         AND content_type LIKE '%text/html%'
         AND ${NOT_OWNER}
         ${options.skipConfirmedBots ? "AND traffic_class <> 'confirmed_bot'" : ""}
       ORDER BY created_at DESC, id DESC
       ${options.limit ? `LIMIT ${options.limit}` : ""}`;
  const statement = startUtc
    ? db.prepare(sql).bind(startUtc, endUtc)
    : db.prepare(sql).bind(endUtc);
  const result = await statement.all<HitRow>();
  return (result.results ?? []).reverse();
}

export async function loadClicks(
  db: D1Database,
  startUtc: string | null,
  endUtc: string,
): Promise<ClickEventRow[]> {
  const sql = startUtc
    ? `SELECT created_at, event_type, path, target_url, target_host, label,
              traffic_class, is_bot, visitor_id
       FROM click_events
       WHERE created_at >= ? AND created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'
         AND ${NOT_OWNER}`
    : `SELECT created_at, event_type, path, target_url, target_host, label,
              traffic_class, is_bot, visitor_id
       FROM click_events
       WHERE created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'
         AND ${NOT_OWNER}`;
  const statement = startUtc
    ? db.prepare(sql).bind(startUtc, endUtc)
    : db.prepare(sql).bind(endUtc);
  const result = await statement.all<ClickEventRow>();
  return result.results ?? [];
}

function fillSeries(
  days: string[],
  views: Map<string, number>,
  visitors: Map<string, Set<string>>,
): DayPoint[] {
  const keys = days.length > 0 ? days : [...new Set([...views.keys(), ...visitors.keys()])].sort();
  return keys.map((day) => ({
    day,
    pageViews: views.get(day) || 0,
    visitors: visitors.get(day)?.size || 0,
  }));
}

function hitTimeMs(value: string): number {
  return parseUtc(value).getTime();
}

function visitorKey(hit: HitRow): string {
  if (hit.visitor_id) return `id:${hit.visitor_id}`;
  return [
    "anon",
    hit.user_agent || "",
    hit.asn ?? "",
    hit.country || "",
    hit.city || "",
  ].join("|");
}

function visitorTag(visitorId: string | null, fallback: string): string {
  if (visitorId) return visitorId.slice(0, 8);
  return fallback.slice(0, 8) || "unknown";
}

const CLASS_RANK: Record<string, number> = {
  unknown: 0,
  human: 1,
  suspected_bot: 2,
  confirmed_bot: 3,
  internal_test: 4,
};

function strongestHit(group: HitRow[]): HitRow {
  return group.reduce((best, row) =>
    (CLASS_RANK[row.traffic_class] || 0) > (CLASS_RANK[best.traffic_class] || 0)
      ? row
      : best,
  );
}

function classLabel(trafficClass: string): string {
  return CLASS_LABELS[trafficClass] || trafficClass;
}

export function buildVisits(hits: HitRow[], clicks: ClickEventRow[]): VisitRow[] {
  const ordered = [...hits].sort(
    (a, b) => hitTimeMs(a.created_at) - hitTimeMs(b.created_at) || (a.id || 0) - (b.id || 0),
  );
  const open = new Map<string, HitRow[]>();
  const finished: HitRow[][] = [];

  for (const hit of ordered) {
    const key = visitorKey(hit);
    const current = open.get(key);
    if (
      current &&
      hitTimeMs(hit.created_at) - hitTimeMs(current[current.length - 1].created_at) <=
        VISIT_GAP_MS
    ) {
      current.push(hit);
      continue;
    }
    if (current) finished.push(current);
    open.set(key, [hit]);
  }
  for (const group of open.values()) finished.push(group);

  const visitCounts = new Map<string, number>();
  const visits = finished
    .sort((a, b) => hitTimeMs(a[0].created_at) - hitTimeMs(b[0].created_at))
    .map((group, index) => {
      const first = group[0];
      const last = group[group.length - 1];
      const classified = strongestHit(group);
      const key = visitorKey(first);
      const visitNumber = (visitCounts.get(key) || 0) + 1;
      visitCounts.set(key, visitNumber);
      const pages: VisitPage[] = group.map((hit, pageIndex) => {
        const next = group[pageIndex + 1];
        const durationSeconds = next
          ? Math.max(0, Math.round((hitTimeMs(next.created_at) - hitTimeMs(hit.created_at)) / 1000))
          : null;
        return {
          at: hit.created_at,
          path: hit.path || "/",
          durationSeconds,
          referrer: hit.referrer ?? null,
          referrerSource: hit.referrer_source,
          referrerHost: hit.referrer_host,
        };
      });
      const walked: string[] = [];
      for (const page of pages) {
        if (walked.at(-1) !== page.path) walked.push(page.path);
      }
      const start = hitTimeMs(first.created_at);
      const end = hitTimeMs(last.created_at);
      const clickCount = clicks.filter((click) => {
        const at = hitTimeMs(click.created_at);
        if (at < start || at > end + VISIT_GAP_MS) return false;
        if (first.visitor_id && click.visitor_id) {
          return click.visitor_id === first.visitor_id;
        }
        return click.path === first.path || group.some((hit) => hit.path === click.path);
      }).length;
      return {
        id: `${key}:${first.created_at}:${index}`,
        visitorId: first.visitor_id,
        visitorTag: visitorTag(first.visitor_id, key),
        enteredAt: first.created_at,
        lastAt: last.created_at,
        durationSeconds: Math.max(0, Math.round((end - start) / 1000)),
        entryPage: first.path || "/",
        pages,
        path: walked,
        views: group.length,
        source: sourceLabel(first.referrer_source, first.referrer_host),
        referrer: first.referrer ?? (first.referrer_host || null),
        trafficClass: classified.traffic_class,
        trafficReason: classified.traffic_reason,
        botName: classified.bot_name,
        isBot: isBotTraffic(classified),
        country: first.country,
        city: first.city,
        userAgent: first.user_agent,
        visitNumber,
        clicks: clickCount,
        includesHuman: group.some((hit) => hit.traffic_class === "human"),
        referrerSource: first.referrer_source,
        referrerHost: first.referrer_host,
        utmSource: first.utm_source ?? null,
        utmCampaign: first.utm_campaign ?? null,
      } satisfies VisitRow;
    });

  return visits.sort((a, b) => hitTimeMs(b.enteredAt) - hitTimeMs(a.enteredAt));
}

function sourceRows(visits: VisitRow[]): SourceRow[] {
  const map = new Map<string, { visitors: Set<string>; visits: number; pageViews: number }>();
  for (const visit of visits) {
    const current = map.get(visit.source) ?? {
      visitors: new Set<string>(),
      visits: 0,
      pageViews: 0,
    };
    current.visits += 1;
    current.pageViews += visit.views;
    current.visitors.add(visit.visitorId || visit.id);
    map.set(visit.source, current);
  }
  return [...map.entries()]
    .sort((a, b) => b[1].visits - a[1].visits || a[0].localeCompare(b[0]))
    .map(([source, row]) => ({
      source,
      visitors: row.visitors.size,
      visits: row.visits,
      pageViews: row.pageViews,
    }));
}

function qualityRows(
  visits: VisitRow[],
  hits: HitRow[],
  humansOnly: boolean,
): QualityRow[] {
  const order = ["human", "unknown", "suspected_bot", "confirmed_bot", "internal_test"];
  const counts = new Map<string, { visits: number; pageViews: number }>();
  for (const visit of visits) {
    const current = counts.get(visit.trafficClass) ?? { visits: 0, pageViews: 0 };
    current.visits += 1;
    counts.set(visit.trafficClass, current);
  }
  for (const hit of hits) {
    const current = counts.get(hit.traffic_class) ?? { visits: 0, pageViews: 0 };
    current.pageViews += 1;
    counts.set(hit.traffic_class, current);
  }
  return order
    .filter((key) => counts.has(key) || key === "human" || key === "suspected_bot")
    .map((key) => {
      const row = counts.get(key) ?? { visits: 0, pageViews: 0 };
      const included = humansOnly ? key === "human" : true;
      return {
        label: classLabel(key),
        visits: row.visits,
        pageViews: row.pageViews,
        status: included ? "Included" : "Excluded",
      };
    });
}

export function customRangeBounds(
  startDay: string,
  endDay: string,
): { startUtc: string; endUtc: string; days: string[] } {
  const start = startDay <= endDay ? startDay : endDay;
  const end = startDay <= endDay ? endDay : startDay;
  const days: string[] = [];
  for (let day = start; day <= end; day = addDays(day, 1)) days.push(day);
  return {
    startUtc: sqliteUtc(zonedMidnightUtc(start)),
    endUtc: sqliteUtc(zonedMidnightUtc(addDays(end, 1))),
    days,
  };
}

export async function loadDashboard(
  db: D1Database,
  query: DashboardQuery,
  now = new Date(),
): Promise<DashboardData> {
  const custom =
    query.startDay && query.endDay
      ? customRangeBounds(query.startDay, query.endDay)
      : null;
  const bounds = custom ?? rangeBounds(query.range, now);
  const [storedHits, clickRows] = await Promise.all([
    loadHits(db, bounds.startUtc, bounds.endUtc),
    loadClicks(db, bounds.startUtc, bounds.endUtc),
  ]);
  const pageHits = reclassifyHits(storedHits);
  const allHits = pageHits;

  const viewsByDay = new Map<string, number>();
  const visitorsByDay = new Map<string, Set<string>>();
  const allVisitors = new Set<string>();
  const pages = new Map<string, number>();
  const referrers = new Map<string, number>();
  const ai = new Map<string, number>(AI_SOURCES.map((source) => [source, 0]));
  let pageViews = 0;
  let identifiedVisits = 0;

  for (const hit of pageHits) {
    if (!matchesAudience(hit, query.humansOnly)) continue;
    pageViews += 1;
    const day = pacificDay(hit.created_at);
    bump(viewsByDay, day);
    bump(pages, hit.path || "/");
    if (hit.referrer_source !== "internal") {
      bump(referrers, sourceLabel(hit.referrer_source, hit.referrer_host));
    }
    if (hit.is_ai_referral === 1 && hit.referrer_source && ai.has(hit.referrer_source)) {
      bump(ai, hit.referrer_source);
    }
    if (hit.visitor_id) {
      identifiedVisits += 1;
      allVisitors.add(hit.visitor_id);
      const set = visitorsByDay.get(day) ?? new Set<string>();
      set.add(hit.visitor_id);
      visitorsByDay.set(day, set);
    }
  }

  let people = 0;
  let bots = 0;
  let other = 0;
  const families = new Map<string, number>();
  const names = new Map<string, number>();
  for (const hit of allHits) {
    if (hit.traffic_class === "human") people += 1;
    else if (isBotTraffic(hit)) {
      bots += 1;
      bump(families, familyLabel(hit.bot_family));
      bump(names, hit.bot_name?.trim() || "Unnamed bot");
    } else other += 1;
  }

  const filteredClicks = clickRows.filter(
    (row) => row.event_type !== CALCULATOR_USE && matchesAudience(row, query.humansOnly),
  );
  const byKind = new Map<string, number>();
  const fromPages = new Map<string, number>();
  const destinations = new Map<string, number>();
  const clickCombos = new Map<string, ClickRow>();
  for (const click of filteredClicks) {
    bump(byKind, clickKindLabel(click.event_type));
    bump(fromPages, click.path || "/");
    const destination =
      click.target_host ||
      click.target_url ||
      click.label ||
      "Unknown destination";
    bump(destinations, destination);
    const key = [
      click.path,
      destination,
      click.label || "",
      clickKindLabel(click.event_type),
    ].join("\t");
    const existing = clickCombos.get(key);
    if (existing) existing.count += 1;
    else {
      clickCombos.set(key, {
        path: click.path,
        target: destination,
        label: click.label || "",
        kind: clickKindLabel(click.event_type),
        count: 1,
      });
    }
  }

  let seriesDays = bounds.days;
  if (seriesDays.length === 0) {
    const present = [...new Set([...viewsByDay.keys(), ...visitorsByDay.keys()])].sort();
    if (present.length > 0) {
      seriesDays = [];
      for (let day = present[0]; day <= present[present.length - 1]; day = addDays(day, 1)) {
        seriesDays.push(day);
      }
    }
  }

  const allVisits = buildVisits(pageHits, clickRows);
  const visibleVisits = allVisits.filter((visit) =>
    query.humansOnly ? visit.trafficClass === "human" : true,
  );
  const today = pacificDay(now.toISOString());
  const hitDays = pageHits.map((hit) => pacificDay(hit.created_at)).sort();
  const startDay = bounds.days[0] || hitDays[0] || today;
  const endDay = bounds.days.at(-1) || hitDays.at(-1) || today;

  return {
    range: query.range,
    humansOnly: query.humansOnly,
    tab: query.tab ?? "overview",
    traffic: query.traffic ?? (query.humansOnly ? "filtered" : "all"),
    startDay: query.startDay || startDay,
    endDay: query.endDay || endDay,
    timezone: PACIFIC,
    generatedAt: formatPacific(now),
    totals: {
      pageViews,
      visitors: allVisitors.size,
      visits: visibleVisits.length,
      clicks: filteredClicks.length,
      identifiedVisits,
    },
    series: fillSeries(seriesDays, viewsByDay, visitorsByDay),
    audience: { people, bots, other },
    botFamilies: topCounts(families, 12),
    botNames: topCounts(names, 15),
    pages: topCounts(pages, 12),
    referrers: topCounts(referrers, 12),
    aiReferrals: AI_SOURCES.map((source) => ({
      name: SOURCE_LABELS[source],
      count: ai.get(source) || 0,
    })),
    clicks: {
      total: filteredClicks.length,
      byKind: topCounts(byKind, 8),
      fromPages: topCounts(fromPages, 10),
      destinations: topCounts(destinations, 10),
      rows: [...clickCombos.values()]
        .sort((a, b) => b.count - a.count || a.path.localeCompare(b.path))
        .slice(0, 25),
    },
    visits: visibleVisits.slice(0, VISIT_LIST_LIMIT),
    sources: sourceRows(visibleVisits),
    quality: qualityRows(allVisits, pageHits, query.humansOnly),
  };
}
