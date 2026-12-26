import {
  addDays,
  pacificDay,
  parseDay,
  sqliteUtc,
  zonedMidnightUtc,
} from "./admin-data.ts";

export const TABS = {
  overview: "Overview",
  sources: "Sources",
  pages: "Pages",
  journeys: "Journeys",
  quality: "Left-out traffic",
} as const;
export type ReportTab = keyof typeof TABS;

/** "24h" is a rolling window that ends now. The others are whole Pacific days. */
export const RANGES = {
  "24h": ["24 hours", 0],
  today: ["Today", 0],
  week: ["7 days", 6],
  month: ["30 days", 29],
} as const;
export type ReportRange = keyof typeof RANGES;

export const TRAFFIC = {
  human: "People only",
  filtered: "People and unclassified visits",
  all: "Everything, including bots",
} as const;
export type ReportTraffic = keyof typeof TRAFFIC;

/** Names from before the redesign, kept so saved links still open. */
const TAB_ALIASES: Record<string, ReportTab> = {
  visitors: "journeys",
  clicks: "journeys",
};
const RANGE_ALIASES: Record<string, ReportRange> = {
  "7d": "week",
  "30d": "month",
  all: "month",
};

const DAY_MS = 86_400_000;

export interface ReportState {
  tab: ReportTab;
  start: string;
  end: string;
  /** Start of the rolling 24 hours, or null for whole days. */
  since: number | null;
  until: number;
  /** Undefined when the dates were typed in and match no preset. */
  range: ReportRange | undefined;
  traffic: ReportTraffic;
}

function pick<T extends object>(
  options: T,
  value: string | null,
  aliases: Record<string, keyof T> = {},
): keyof T | undefined {
  if (!value) return undefined;
  if (Object.hasOwn(options, value)) return value as keyof T;
  return Object.hasOwn(aliases, value) ? aliases[value] : undefined;
}

function realDay(value: string | null): string | undefined {
  const day = parseDay(value);
  if (!day) return undefined;
  const at = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(at.getTime()) && at.toISOString().startsWith(day)
    ? day
    : undefined;
}

export function parseReportState(
  query: URLSearchParams,
  now = new Date(),
): ReportState {
  const until = now.getTime();
  const today = pacificDay(now.toISOString());
  const range = pick(RANGES, query.get("range"), RANGE_ALIASES) ?? "week";
  const givenFrom = realDay(query.get("from"));
  const givenTo = realDay(query.get("to"));
  // Dates typed into the form win over a rolling window.
  const rolling = range === "24h" && !givenFrom && !givenTo;
  const since = rolling ? until - DAY_MS : null;
  const from =
    since !== null
      ? pacificDay(new Date(since).toISOString())
      : (givenFrom ?? addDays(today, -(range === "24h" ? 6 : RANGES[range][1])));
  const to = givenTo ?? today;
  const [start, end] = from <= to ? [from, to] : [to, from];
  const presets = Object.keys(RANGES) as ReportRange[];
  return {
    tab: pick(TABS, query.get("tab"), TAB_ALIASES) ?? "overview",
    start,
    end,
    since,
    until,
    range: rolling
      ? "24h"
      : presets.find(
          (key) =>
            key !== "24h" && end === today && start === addDays(today, -RANGES[key][1]),
        ),
    traffic: pick(TRAFFIC, query.get("traffic")) ?? "human",
  };
}

export function reportLink(
  state: ReportState,
  changes: Partial<ReportState> = {},
): string {
  const view = { ...state, ...changes };
  const query = new URLSearchParams();
  if (view.tab !== "overview") query.set("tab", view.tab);
  if (!view.range) {
    query.set("from", view.start);
    query.set("to", view.end);
  } else if (view.range !== "week") query.set("range", view.range);
  if (view.traffic !== "human") query.set("traffic", view.traffic);
  const text = query.toString();
  return text ? `/admin?${text}` : "/admin";
}

export function dayCount(state: ReportState): number {
  return Math.round((Date.parse(state.end) - Date.parse(state.start)) / DAY_MS) + 1;
}

const dayStart = (day: string) => sqliteUtc(zonedMidnightUtc(day));
const instant = (utc: string) => Date.parse(`${utc.replace(" ", "T")}Z`);

/** Start inclusive, end exclusive, in the stored UTC format. */
export function reportBounds(state: ReportState): [string, string] {
  // Stored times are whole seconds, so end one second ahead to keep "just now".
  return state.since === null
    ? [dayStart(state.start), dayStart(addDays(state.end, 1))]
    : [sqliteUtc(new Date(state.since)), sqliteUtc(new Date(state.until + 1000))];
}

/**
 * The equal stretch of time before this one. A period still running is
 * compared with the same number of hours of the earlier one.
 */
export function previousBounds(state: ReportState): [string, string] {
  if (state.since !== null) {
    return [
      sqliteUtc(new Date(state.since - DAY_MS)),
      sqliteUtc(new Date(state.since)),
    ];
  }
  const start = dayStart(addDays(state.start, -dayCount(state)));
  const [end, finish] = reportBounds(state);
  const elapsed = state.until - instant(end);
  if (elapsed <= 0 || state.until >= instant(finish)) return [start, end];
  const sameHour = sqliteUtc(new Date(instant(start) + elapsed));
  return [start, sameHour < end ? sameHour : end];
}
