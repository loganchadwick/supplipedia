import { burstIndexes, parseHitTime } from "./burst.ts";
import { hasImpossibleBrowserVersion } from "./browser.ts";
import { fanoutIndexes } from "./fanout.ts";
import { looksAutomatedVisit } from "./hosting.ts";
import { isolatedIndexes, ISOLATED_REASON } from "./isolated.ts";
import { isInternalCheckHit } from "./internal-checks.ts";

export type DateRange = "today" | "7d" | "30d" | "all";

export interface DashboardQuery {
  range: DateRange;
  humansOnly: boolean;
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

export interface DashboardData {
  range: DateRange;
  humansOnly: boolean;
  timezone: "America/Los_Angeles";
  generatedAt: string;
  totals: {
    pageViews: number;
    visitors: number;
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
}

const PACIFIC = "America/Los_Angeles";
const AI_SOURCES = ["chatgpt", "perplexity", "claude", "gemini", "copilot"] as const;

const FAMILY_LABELS: Record<string, string> = {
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

interface HitRow {
  created_at: string;
  path: string;
  visitor_id: string | null;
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
}

interface ClickEventRow {
  created_at: string;
  event_type: string;
  path: string;
  target_url: string | null;
  target_host: string | null;
  label: string | null;
  traffic_class: string;
  is_bot: number;
}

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

function pacificParts(date: Date): {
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

function parseUtc(value: string): Date {
  if (value.includes("T")) {
    return new Date(value.endsWith("Z") ? value : `${value}Z`);
  }
  return new Date(`${value.replace(" ", "T")}Z`);
}

function zonedMidnightUtc(day: string): Date {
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

function addDays(day: string, amount: number): string {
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

function sqliteUtc(date: Date): string {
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
  return rows.map((row, index) => {
    const humanOffset = humanIndexes.indexOf(index);
    if (humanOffset === -1 || !flagged.has(humanOffset)) return row;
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
  return rows.map((row, index) => {
    const candidateOffset = candidateIndexes.indexOf(index);
    if (candidateOffset === -1) return row;
    if (flagged.has(candidateOffset)) return markUnidentified(row);
    if (row.traffic_class === "unknown") return markPerson(row);
    return row;
  });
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

async function loadHits(
  db: D1Database,
  startUtc: string | null,
  endUtc: string,
): Promise<HitRow[]> {
  const sql = startUtc
    ? `SELECT created_at, path, visitor_id, referrer_source, referrer_host,
              is_ai_referral, traffic_class, is_bot, bot_family, bot_name,
              user_agent, asn, as_organization, country, city, traffic_reason
       FROM page_hits
       WHERE created_at >= ? AND created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'
         AND status_code = 200
         AND content_type LIKE '%text/html%'`
    : `SELECT created_at, path, visitor_id, referrer_source, referrer_host,
              is_ai_referral, traffic_class, is_bot, bot_family, bot_name,
              user_agent, asn, as_organization, country, city, traffic_reason
       FROM page_hits
       WHERE created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'
         AND status_code = 200
         AND content_type LIKE '%text/html%'`;
  const statement = startUtc
    ? db.prepare(sql).bind(startUtc, endUtc)
    : db.prepare(sql).bind(endUtc);
  const result = await statement.all<HitRow>();
  return result.results ?? [];
}

async function loadClicks(
  db: D1Database,
  startUtc: string | null,
  endUtc: string,
): Promise<ClickEventRow[]> {
  const sql = startUtc
    ? `SELECT created_at, event_type, path, target_url, target_host, label,
              traffic_class, is_bot
       FROM click_events
       WHERE created_at >= ? AND created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'`
    : `SELECT created_at, event_type, path, target_url, target_host, label,
              traffic_class, is_bot
       FROM click_events
       WHERE created_at < ?
         AND path NOT LIKE '/admin%'
         AND path NOT LIKE '/stack-checker%'`;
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

export async function loadDashboard(
  db: D1Database,
  query: DashboardQuery,
  now = new Date(),
): Promise<DashboardData> {
  const bounds = rangeBounds(query.range, now);
  const [storedHits, clickRows] = await Promise.all([
    loadHits(db, bounds.startUtc, bounds.endUtc),
    loadClicks(db, bounds.startUtc, bounds.endUtc),
  ]);
  const pageHits = applyIsolatedVisitRule(
    applyInternalCheckRule(
      applyFanoutRule(applyBurstRule(storedHits.map(effectiveHit))),
    ),
  );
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

  const filteredClicks = clickRows.filter((row) =>
    matchesAudience(row, query.humansOnly),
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

  return {
    range: query.range,
    humansOnly: query.humansOnly,
    timezone: PACIFIC,
    generatedAt: formatPacific(now),
    totals: {
      pageViews,
      visitors: allVisitors.size,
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
  };
}
