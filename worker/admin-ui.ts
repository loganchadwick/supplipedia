import {
  countBy,
  groupBy,
  leavesSite,
  loadAiReads,
  loadAudience,
  loadCrawlers,
  loadSearch,
  median,
  movedOn,
  openedChecker,
  pageKind,
  pageName,
  readEntry,
  reasonText,
  transitions,
  usedCalculator,
  type AiRead,
  type Audience,
  type Bar,
  type Click,
  type SearchResults,
  type SearchRow,
  type SourceGroup,
  type Visit,
} from "./admin-audience.ts";
import { addDays, FAMILY_LABELS, pacificDay, zonedMidnightUtc } from "./admin-data.ts";
import {
  dayCount,
  RANGES,
  reportLink,
  TABS,
  TRAFFIC,
  type ReportRange,
  type ReportState,
  type ReportTab,
  type ReportTraffic,
} from "./admin-state.ts";
import { ADMIN_STYLES } from "./admin-styles.ts";
import { parseHitTime } from "./burst.ts";
import { CALCULATOR_RESULTS } from "./calculator.ts";
import { CHECKER_PATH } from "./paths.ts";

const SITE = "https://www.supplipedia.com";

const PRIVATE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

const PAGE_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

function htmlResponse(body: string, status = 200, extra?: HeadersInit): Response {
  const headers = new Headers({
    ...PRIVATE_HEADERS,
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": PAGE_CSP,
  });
  if (extra) {
    const more = new Headers(extra);
    more.forEach((value, key) => headers.append(key, value));
  }
  return new Response(body, { status, headers });
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...PRIVATE_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

export function redirectResponse(location: string, extra?: HeadersInit): Response {
  const headers = new Headers({
    ...PRIVATE_HEADERS,
    Location: location,
  });
  if (extra) {
    const more = new Headers(extra);
    more.forEach((value, key) => headers.append(key, value));
  }
  return new Response(null, { status: 303, headers });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- Words and numbers -----------------------------------------------------

const PACIFIC = "America/Los_Angeles";
const HOUR_MS = 3_600_000;

const formatter = (options: Intl.DateTimeFormatOptions, timeZone = PACIFIC) =>
  new Intl.DateTimeFormat("en-US", { timeZone, ...options });
const fullTime = formatter({
  month: "short", day: "numeric", year: "numeric",
  hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short",
});
const clockTime = formatter({
  hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short",
});
const shortTime = formatter({
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
});
const hourOnly = formatter({ hour: "numeric" });
const hourAndDay = formatter({ month: "short", day: "numeric", hour: "numeric" });
const calendarDay = formatter({ month: "short", day: "numeric" }, "UTC");
const regions = new Intl.DisplayNames(["en"], { type: "region", fallback: "code" });

const when = (utc: string, style = fullTime) => style.format(parseHitTime(utc));
const utcDay = (day: string) => new Date(`${day}T00:00:00Z`);

function fmt(value: number): string {
  return new Intl.NumberFormat("en-US").format(value || 0);
}

function plural(count: number, one: string, many = `${one}s`): string {
  return `${fmt(count)} ${count === 1 ? one : many}`;
}

function share(part: number, whole: number): string {
  const percent = whole >= 20 ? ` (${Math.round((100 * part) / whole)}%)` : "";
  return `${fmt(part)} of ${fmt(whole)}${percent}`;
}

function duration(seconds: number | null): string {
  if (seconds === null) return "—";
  if (seconds <= 0) return "under 1s";
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

function country(code: string | null): string {
  if (!code || code === "XX") return "Not recorded";
  if (code === "T1") return "Tor";
  try {
    return regions.of(code) || code;
  } catch {
    return code;
  }
}

function dayRange(start: string, end: string, state: ReportState): string {
  const thisYear = pacificDay(new Date(state.until).toISOString()).slice(0, 4);
  return formatter(
    {
      month: "long",
      day: "numeric",
      ...(start.slice(0, 4) === thisYear ? {} : { year: "numeric" }),
    },
    "UTC",
  ).formatRange(utcDay(start), utcDay(end));
}

const CLASS_LABELS: Record<string, string> = {
  human: "Human",
  unknown: "Unclassified",
  suspected_bot: "Suspected bot",
  confirmed_bot: "Confirmed bot",
  internal_test: "Internal",
};

const isShort = (state: ReportState) => state.since !== null || state.start === state.end;

// --- Shared pieces ---------------------------------------------------------

interface Column<T> {
  heading: string;
  value: (row: T) => string | number;
}

function table<T>(columns: Column<T>[], rows: T[], label: string): string {
  if (!rows.length) return `<p class="empty">No records for this view.</p>`;
  return `<div class="table" role="region" tabindex="0" aria-label="${escapeHtml(label)}"><table>
    <thead><tr>${columns.map(({ heading }) => `<th scope="col">${escapeHtml(heading)}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map(
        (row) =>
          `<tr>${columns
            .map(({ value }) => {
              const cell = value(row);
              return `<td>${escapeHtml(typeof cell === "number" ? fmt(cell) : cell)}</td>`;
            })
            .join("")}</tr>`,
      )
      .join("")}</tbody></table></div>`;
}

/** Rows with a bar behind the number. Every bar in one list shares a scale. */
function bars(rows: Bar[], empty = "Nothing recorded in this period."): string {
  if (!rows.length) return `<p class="empty">${escapeHtml(empty)}</p>`;
  const peak = Math.max(1, ...rows.map((row) => row.count));
  return `<ol class="bars">${rows
    .map(
      ({ label, count, note }) =>
        `<li><span class="bar-label">${escapeHtml(label)}${
          note ? ` <small>${escapeHtml(note)}</small>` : ""
        }</span><b>${fmt(count)}</b><span class="bar" aria-hidden="true"><i style="width:${(
          (100 * count) /
          peak
        ).toFixed(1)}%"></i></span></li>`,
    )
    .join("")}</ol>`;
}

function filters(state: ReportState): string {
  const rolling = state.since !== null;
  const presets = (Object.keys(RANGES) as ReportRange[])
    .map(
      (range) =>
        `<a href="${escapeHtml(reportLink(state, { range }))}"${
          state.range === range ? ' aria-current="true"' : ""
        }>${RANGES[range][0]}</a>`,
    )
    .join("");
  const options = (Object.keys(TRAFFIC) as ReportTraffic[])
    .map(
      (value) =>
        `<option value="${value}"${value === state.traffic ? " selected" : ""}>${TRAFFIC[value]}</option>`,
    )
    .join("");
  return `<div class="controls">
      <nav class="pills" aria-label="Date presets">${presets}</nav>
      <details class="filters">
        <summary>Other dates and traffic</summary>
        <form method="get" action="/admin">
          <input type="hidden" name="tab" value="${state.tab}">
          ${rolling ? '<input type="hidden" name="range" value="24h">' : ""}
          <label>From <input type="date" name="from" value="${rolling ? "" : state.start}"></label>
          <label>Through <input type="date" name="to" value="${rolling ? "" : state.end}"></label>
          <label>Count <select name="traffic">${options}</select></label>
          <button type="submit">Show</button>
        </form>
      </details>
    </div>`;
}

function periodText(state: ReportState, compare: boolean): string {
  const counted =
    state.traffic === "human" ? "" : ` Counting ${TRAFFIC[state.traffic].toLowerCase()}.`;
  if (state.since !== null) {
    return `Past 24 hours to ${shortTime.format(state.until)}, Pacific Time${
      compare ? ", compared with the 24 hours before" : ""
    }.${counted}`;
  }
  const today = pacificDay(new Date(state.until).toISOString());
  const running = state.start <= today && state.end >= today;
  const earlier = dayRange(
    addDays(state.start, -dayCount(state)),
    addDays(state.start, -1),
    state,
  );
  return `${dayRange(state.start, state.end, state)}${running ? " so far" : ""}, Pacific Time${
    compare ? `, compared with ${earlier}${running ? " up to the same hour" : ""}` : ""
  }.${counted}`;
}

function partialNote(data: Audience): string {
  return data.partial
    ? `<p class="left-out"><strong>This period is too busy to load in full.</strong> The oldest visits are missing. Choose a shorter period for exact counts.</p>`
    : "";
}

function leftOut(data: Audience, state: ReportState): string {
  const count = (trafficClass: string) =>
    data.everyVisit.filter((visit) => visit.trafficClass === trafficClass).length;
  const unknown = data.everyVisit.filter((visit) => visit.trafficClass === "unknown");
  const single = unknown.filter((visit) => visit.trafficReason === "isolated_single_page").length;
  const other = unknown.length - single;
  const suspected = count("suspected_bot");
  const internal = count("internal_test");
  const parts = [
    state.traffic === "human" && single
      ? `${plural(single, "visit")} that opened one page and came from no other site`
      : "",
    state.traffic === "human" && other
      ? `${plural(other, "visit")} from an unrecognized browser`
      : "",
    state.traffic !== "all" && suspected
      ? plural(suspected, "visit by a suspected bot", "visits by suspected bots")
      : "",
    state.traffic !== "all" && data.confirmedBotPages
      ? `${plural(data.confirmedBotPages, "page")} opened by confirmed bots`
      : "",
    state.traffic !== "all" && internal ? `${plural(internal, "visit")} of your own` : "",
  ].filter(Boolean);
  if (!parts.length) return "";
  return `<p class="left-out"><strong>Left out of these counts:</strong> ${escapeHtml(
    new Intl.ListFormat("en-US").format(parts),
  )}. <a href="${escapeHtml(reportLink(state, { tab: "quality" }))}">See what was left out</a></p>`;
}

const GROUPS: Array<[SourceGroup, string]> = [
  ["google", "Google search"],
  ["direct", "Direct"],
  ["ai", "AI assistants"],
  ["other", "Everything else"],
];

interface Slot extends Record<SourceGroup, number> {
  key: string;
  past: boolean;
  total: number;
}

function trend(data: Audience, state: ReportState): string {
  const hourly = isShort(state);
  const slots = new Map<string, Slot>();
  const add = (key: string, past: boolean) =>
    slots.set(key, { key, past, total: 0, google: 0, direct: 0, ai: 0, other: 0 });
  const hourKey = (at: number) => new Date(Math.floor(at / HOUR_MS) * HOUR_MS).toISOString();
  let step = 1;
  let slotOf: (visit: Visit) => string;
  if (hourly) {
    const from = state.since ?? zonedMidnightUtc(state.start).getTime();
    const until = Math.min(state.until, zonedMidnightUtc(addDays(state.end, 1)).getTime() - 1);
    for (let at = Date.parse(hourKey(from)); at <= until; at += HOUR_MS) add(hourKey(at), false);
    slotOf = (visit) => hourKey(parseHitTime(visit.enteredAt));
  } else {
    // Long periods are drawn by week, short ones beside the period before.
    const days = dayCount(state);
    step = days > 92 ? 7 : 1;
    const back = data.compare && days <= 7 ? days : 0;
    for (let i = -back; i < days; i += step) add(addDays(state.start, i), i < 0);
    slotOf = (visit) => {
      const day = pacificDay(visit.enteredAt);
      if (step === 1) return day;
      const offset = Math.round((Date.parse(day) - Date.parse(state.start)) / 86_400_000);
      return addDays(state.start, Math.floor(offset / 7) * 7);
    };
  }
  for (const visit of hourly ? data.now.visits : data.visits) {
    const slot = slots.get(slotOf(visit));
    if (!slot) continue;
    slot.total++;
    slot[visit.group]++;
  }
  const columns = [...slots.values()];
  const peak = Math.max(1, ...columns.map((column) => column.total));
  const every = columns.length > 14 ? Math.ceil(columns.length / 6) : 1;
  const used = GROUPS.filter(([key]) => columns.some((column) => column[key]));
  const name = (key: string) =>
    hourly ? hourAndDay.format(Date.parse(key)) : calendarDay.format(utcDay(key));
  const axis = (key: string) => {
    if (hourly) return hourOnly.format(Date.parse(key));
    // Two weeks of columns only have room for the day of the month.
    return columns.length > 8 && columns.length <= 14 ? String(Number(key.slice(8))) : name(key);
  };
  const describe = (column: Slot) => {
    const split = used
      .filter(([key]) => column[key])
      .map(([key, label]) => `${label} ${column[key]}`)
      .join(", ");
    return `${name(column.key)}: ${plural(column.total, "visit")}${split ? ` (${split})` : ""}`;
  };
  return `<section><h2>Visits by ${hourly ? "hour" : step > 1 ? "week" : "day"} and source</h2>
    <p class="legend">${used
      .map(([key, label]) => `<span><i class="s-${key}"></i>${label}</span>`)
      .join("")}</p>
    <div class="trend" role="img" aria-label="${escapeHtml(columns.map(describe).join(". "))}">${columns
      .map(
        (column, index) =>
          `<div class="trend-day${column.past ? " past" : ""}" title="${escapeHtml(describe(column))}"><div class="trend-stack"><b>${
            column.total && columns.length <= 31 ? fmt(column.total) : ""
          }</b>${[...GROUPS]
            .reverse()
            .filter(([key]) => column[key])
            .map(
              ([key]) =>
                `<span class="s-${key}" style="height:${((82 * column[key]) / peak).toFixed(2)}%"></span>`,
            )
            .join("")}</div><em>${index % every === 0 ? escapeHtml(axis(column.key)) : ""}</em></div>`,
      )
      .join("")}</div>
    ${columns.some((column) => column.past) ? '<p class="hint">Faded columns are the period before.</p>' : ""}
    ${state.since !== null ? '<p class="hint">The first and last columns are part hours.</p>' : ""}
  </section>`;
}

/** Menu, footer and homepage links are labelled like "nav:Guides". */
const PLACED_LABEL = /^(nav|footer|home):(.+)$/;

const clickTarget = (click: Pick<Click, "label" | "target_host" | "target_url">) =>
  click.label?.replace(PLACED_LABEL, "$2") || click.target_host || click.target_url || "Link not recorded";

const calculatorResult = (use: Pick<Click, "label">) =>
  (CALCULATOR_RESULTS[use.label || ""] || "Answer not recorded").toLowerCase();

/** One expandable row per visit, newest first, with every page behind it. */
function visitList(visits: Visit[], limit: number): string {
  if (!visits.length) return `<p class="empty">No visits in this period.</p>`;
  return `<div class="sessions">${visits.slice(0, limit).map(visitRow).join("")}</div>`;
}

function visitRow(visit: Visit): string {
  const timeline = [
    ...visit.pages.map((page) => ({
      at: page.at,
      kind: "page",
      what: `Opened ${pageName(page.path)}`,
      detail:
        page.durationSeconds === null
          ? ""
          : `next page opened after ${duration(page.durationSeconds)}`,
      path: page.path,
    })),
    ...visit.clickList.map((click) => ({
      at: click.created_at,
      kind: "click",
      what: `${click.event_type === "affiliate_click" ? "Clicked a shopping link" : "Clicked a link"}: ${clickTarget(click)}`,
      detail: click.target_host || "",
      path: click.path,
    })),
    ...[...visit.calculatorUses.values()].map((use) => ({
      at: use.created_at,
      kind: "click",
      what: `Used the calculator: ${calculatorResult(use)}`,
      detail: "",
      path: use.path,
    })),
  ].sort((a, b) => a.at.localeCompare(b.at));
  const hidden = visit.steps.length - 6;
  const shown = (
    hidden > 0
      ? [
          ...visit.steps.slice(0, 5).map(pageName),
          `${hidden} more`,
          pageName(visit.steps[visit.steps.length - 1]),
        ]
      : visit.steps.map(pageName)
  )
    .map((name) => `<span>${escapeHtml(name)}</span>`)
    .join('<i aria-hidden="true">→</i>');
  const shopping = visit.clickList.filter((click) => click.event_type === "affiliate_click").length;
  const outbound = visit.clickList.filter((click) => click.event_type === "outbound_click").length;
  const times = (count: number) => (count > 1 ? ` ×${count}` : "");
  const marks = `${shopping ? `<span class="mark mark-shop">Shopping link${times(shopping)}</span>` : ""}${
    outbound ? `<span class="mark mark-out">Clicked a link${times(outbound)}</span>` : ""
  }${usedCalculator(visit) ? `<span class="mark mark-out">Used the calculator${times(visit.calculatorUses.size)}</span>` : ""}`;
  const facts: Array<[string, string]> = [
    ["Started", when(visit.enteredAt)],
    ["Landed on", visit.entryPage],
    ["Source", visit.sourceName + (visit.utmCampaign ? `, campaign ${visit.utmCampaign}` : "")],
    ["Referrer", visit.referrer || "None sent"],
    ["Device", visit.device],
    ["Place", [visit.city, country(visit.country)].filter(Boolean).join(", ")],
    ["Browser", `${visit.visitorId ? visit.visitorTag : "No ID"}, ${visit.returning ? "seen before" : "first visit"}`],
    ["Classified as", `${CLASS_LABELS[visit.trafficClass] || visit.trafficClass}${
      visit.trafficClass === "human" ? "" : ` (${reasonText(visit)})`
    }`],
    ["User agent", visit.userAgent || "None sent"],
  ];
  const meta = [
    movedOn(visit) ? duration(visit.durationSeconds) : "",
    visit.returning ? "returning" : "",
    visit.trafficClass === "human" ? "" : CLASS_LABELS[visit.trafficClass] || "",
  ];
  return `<details class="session"><summary><span class="s-when">${escapeHtml(when(visit.enteredAt, shortTime))}</span><span class="s-origin">${escapeHtml(
    visit.sourceName,
  )}</span><span class="s-path">${shown}${marks}</span><span class="s-meta">${escapeHtml(
    meta.filter(Boolean).join(", "),
  )}</span></summary><div class="session-detail"><dl class="session-facts">${facts
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`)
    .join("")}</dl><ol class="timeline">${timeline
    .map(
      (entry) =>
        `<li class="event-${entry.kind}"><time>${escapeHtml(when(entry.at, clockTime))}</time><span>${escapeHtml(entry.what)}${
          entry.detail ? `<small>${escapeHtml(entry.detail)}</small>` : ""
        }</span><code>${escapeHtml(entry.path)}</code></li>`,
    )
    .join("")}</ol></div></details>`;
}

interface Report {
  title: string;
  content: string;
  compare: boolean;
}

// --- Google Search Console -------------------------------------------------

const position = (value: number | null | undefined) => (value == null ? "—" : value.toFixed(1));

const searchDays = (search: SearchResults, state: ReportState) =>
  search.days ? dayRange(...search.days, state) : "";

/** Within reach of the top results, but clicked by under 1 in 20 who saw it. */
function missedClicks(rows: SearchRow[], minimumShown: number): SearchRow | undefined {
  const missed = (row: SearchRow) => row.shown * 0.05 - row.clicks;
  return rows
    .filter(
      (row) =>
        row.shown >= minimumShown &&
        row.position !== null &&
        row.position > 3 &&
        row.position <= 20 &&
        missed(row) > 0,
    )
    .sort((a, b) => missed(b) - missed(a))[0];
}

// --- Overview --------------------------------------------------------------

/**
 * Rules, not guesses: each suggestion needs enough visits behind it, and
 * states the numbers that triggered it.
 */
function nextSteps(
  data: Audience,
  reads: AiRead[],
  search: { pages: SearchResults; queries: SearchResults },
  state: ReportState,
): Array<[string, string]> {
  const { now, before } = data;
  const total = now.visits.length;
  const steps: Array<[string, string]> = [];

  const page = missedClicks(search.pages.rows, 30);
  if (page) {
    steps.push([
      `Win more clicks for “${pageName(page.name)}”`,
      `Google showed it ${plural(page.shown, "time")} at average position ${position(page.position)}, and it got ${plural(page.clicks, "click")} (${searchDays(search.pages, state)}). Rewrite its title and first paragraph around what people searched.`,
    ]);
  }
  const query = missedClicks(search.queries.rows, 20);
  if (query) {
    steps.push([
      `Answer “${query.name}” better`,
      `People saw the site ${plural(query.shown, "time")} for this search at average position ${position(query.position)} and clicked ${plural(query.clicks, "time")} (${searchDays(search.queries, state)}). Give the page that ranks for it a direct answer near the top.`,
    ]);
  }

  const leak = [...groupBy(now.visits, (visit) => visit.entryPage)]
    .map(([path, group]) => ({
      path,
      count: group.length,
      left: group.filter((visit) => !movedOn(visit)).length,
    }))
    .filter((row) => row.left >= 4 && row.left / row.count >= 0.5)
    .sort((a, b) => b.left - a.left)[0];
  if (leak) {
    const next = transitions(now.visits).find((move) => move.from === leak.path && move.to !== "/");
    steps.push([
      `Give readers of “${pageName(leak.path)}” somewhere to go`,
      `${fmt(leak.left)} of ${plural(leak.count, "visit")} that started there left without opening a second page.${
        next
          ? ` Those who stayed mostly went to “${pageName(next.to)}”, so make that link easier to see.`
          : " Add a clear link to the interaction checker or a related guide."
      }`,
    ]);
  }

  const checker = now.visits.filter(openedChecker).length;
  if (total >= 30 && checker / total < 0.1) {
    steps.push([
      "Send more people to the interaction checker",
      `${fmt(checker)} of ${plural(total, "visit")} opened it. Link to it near the top of the pages people start on.`,
    ]);
  }

  if (data.compare) {
    const rising = GROUPS.filter(([key]) => key !== "direct" && key !== "other")
      .map(([key, label]) => ({
        label,
        now: now.visits.filter((visit) => visit.group === key),
        was: before.visits.filter((visit) => visit.group === key).length,
      }))
      .filter((row) => row.now.length >= 5 && row.now.length >= row.was * 1.4)
      .sort((a, b) => b.now.length - b.was - (a.now.length - a.was))[0];
    if (rising) {
      const top = countBy(rising.now, (visit) => visit.entryPage)[0];
      steps.push([
        `Build on the visits from ${rising.label}`,
        `${plural(rising.now.length, "visit")} came from there, up from ${fmt(rising.was)}. Most landed on “${pageName(top.label)}” (${top.count}), so write more on related topics.`,
      ]);
    }
  }

  const opened = reads
    .filter((read) => read.bot_family !== "ai_crawler")
    .reduce((sum, read) => sum + read.requests, 0);
  const sent = now.visits.filter((visit) => visit.group === "ai").length;
  if (opened >= 20 && sent < opened / 10) {
    steps.push([
      "Give AI assistants a reason to send people here",
      `They opened pages ${plural(opened, "time")} for search or to answer a question, and sent ${plural(sent, "visit")}. Put a short, sourced answer high on the pages they open most, which are listed under Sources.`,
    ]);
  }

  const left = now.clicks.filter(leavesSite).length;
  if (total >= 30 && !left) {
    steps.push([
      "Check that links to other sites are easy to find",
      `None of ${plural(total, "visit")} clicked a source or a shopping link.`,
    ]);
  }
  return steps.slice(0, 3);
}

async function overview(db: D1Database, state: ReportState): Promise<Report> {
  const [data, reads, searchedPages, queries] = await Promise.all([
    loadAudience(db, state),
    loadAiReads(db, state),
    loadSearch(db, state, "path"),
    loadSearch(db, state, "query"),
  ]);
  const { now, before, compare } = data;
  const was = (value: number) => (compare ? `was ${fmt(value)}` : "");
  const tile = (label: string, test: (visit: Visit) => boolean): [string, number, string] => [
    label,
    now.visits.filter(test).length,
    was(before.visits.filter(test).length),
  ];
  const left = now.clicks.filter(leavesSite);
  const shopping = left.filter((click) => click.event_type === "affiliate_click").length;
  const tiles: Array<[string, number, string]> = [
    tile(state.traffic === "human" ? "Visits by people" : "Visits", () => true),
    tile("From Google search", (visit) => visit.group === "google"),
    tile("From AI assistants", (visit) => visit.group === "ai"),
    tile("Opened a second page", movedOn),
    tile("Opened the checker", openedChecker),
    tile("Used a calculator", usedCalculator),
    [
      "Clicks to other sites",
      left.length,
      [
        shopping ? plural(shopping, "shopping link") : "",
        was(before.clicks.filter(leavesSite).length),
      ]
        .filter(Boolean)
        .join(", "),
    ],
  ];
  const steps = nextSteps(data, reads, { pages: searchedPages, queries }, state);
  const short = isShort(state);
  const limit = short ? 60 : 8;
  const total = now.visits.length;
  const list = `<section><h2>${short ? "Every visit, step by step" : "Latest visits, step by step"}</h2>
    <p>Open a row for each page, time and click.</p>${visitList(now.visits, limit)}${
      total > limit
        ? `<p><a href="${escapeHtml(reportLink(state, { tab: "journeys" }))}#visits">See all ${plural(total, "visit")}</a></p>`
        : ""
    }</section>`;
  const columns = `<div class="columns">${trend(data, state)}<section><h2>What to do next</h2>${
    steps.length
      ? `<ol class="next">${steps
          .map(([title, why]) => `<li><strong>${escapeHtml(title)}</strong><p>${escapeHtml(why)}</p></li>`)
          .join("")}</ol>`
      : `<p class="empty">${
          total < 30
            ? "Not enough visits in this period to suggest anything. Try 7 or 30 days."
            : "Nothing stands out in this period."
        }</p>`
  }</section></div>`;
  const past = before.visits.length;
  const change = !compare
    ? ""
    : total > past
      ? `, up from ${fmt(past)}`
      : total < past
        ? `, down from ${fmt(past)}`
        : ", the same as before";
  return {
    compare,
    title:
      (state.traffic === "human"
        ? plural(total, "visit by a real person", "visits by real people")
        : plural(total, "visit")) + change,
    content: `${partialNote(data)}<dl class="tiles">${tiles
      .map(
        ([label, value, note]) =>
          `<div><dt>${label}</dt><dd>${fmt(value)}</dd><dd class="note">${escapeHtml(note)}</dd></div>`,
      )
      .join("")}</dl>${short ? list + columns : columns + list}${leftOut(data, state)}`,
  };
}

// --- Sources ---------------------------------------------------------------

const AI_FAMILIES: Record<string, string> = {
  ai_assistant: "To answer someone’s question",
  ai_search: "To build AI search results",
  ai_crawler: "To train or refresh a model",
};

async function sources(db: D1Database, state: ReportState): Promise<Report> {
  const [data, reads, queries] = await Promise.all([
    loadAudience(db, state),
    loadAiReads(db, state),
    loadSearch(db, state, "query"),
  ]);
  const { now, before, compare } = data;
  const nowBy = groupBy(now.visits, (visit) => visit.sourceName);
  const beforeBy = groupBy(before.visits, (visit) => visit.sourceName);
  const rows = [...new Set([...nowBy.keys(), ...(compare ? beforeBy.keys() : [])])]
    .map((name) => {
      const visits = nowBy.get(name) ?? [];
      return {
        name,
        visits: visits.length,
        before: beforeBy.get(name)?.length ?? 0,
        second: visits.filter(movedOn).length,
        checker: visits.filter(openedChecker).length,
        left: visits.reduce((sum, visit) => sum + visit.clickList.filter(leavesSite).length, 0),
      };
    })
    .sort((a, b) => b.visits - a.visits || b.before - a.before || a.name.localeCompare(b.name));
  type Row = (typeof rows)[number];
  const campaigns = [
    ...groupBy(
      now.visits.filter((visit) => visit.utmCampaign),
      (visit) => `${visit.sourceName}\n${visit.utmCampaign}`,
    ).values(),
  ].sort((a, b) => b.length - a.length);
  const sum = (key: (read: AiRead) => string): Bar[] =>
    [...groupBy(reads, key)]
      .map(([label, group]) => ({
        label,
        count: group.reduce((total, read) => total + read.requests, 0),
        note: [...new Set(group.map((read) => read.bot_name).filter(Boolean))].sort().join(", "),
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const kind = (title: string, list: Bar[]) =>
    `<div><h3>${title}</h3>${bars(list.slice(0, 8))}</div>`;
  const byClass: Bar[] = countBy(
    data.everyVisit.filter((visit) => visit.trafficClass !== "confirmed_bot"),
    (visit) => CLASS_LABELS[visit.trafficClass] || visit.trafficClass,
  );
  const top = rows.find((row) => row.visits);
  return {
    compare,
    title: top
      ? `${top.name} sent the most visits: ${fmt(top.visits)} of ${fmt(now.visits.length)}`
      : "No visits in this period",
    content: `${partialNote(data)}<section><h2>Where visits come from</h2>
      <p>“Direct” means the browser named no source: a typed address, a bookmark, a page left open, or a link in an app or message.</p>
      ${table<Row>(
        [
          { heading: "Source", value: (row) => row.name },
          { heading: "Visits", value: (row) => row.visits },
          ...(compare ? [{ heading: "Before", value: (row: Row) => row.before }] : []),
          { heading: "Opened a second page", value: (row) => row.second },
          { heading: "Opened the checker", value: (row) => row.checker },
          { heading: "Clicks to other sites", value: (row) => row.left },
        ],
        rows,
        "Visits by source",
      )}
      ${
        campaigns.length
          ? `<h3>Campaigns</h3>${table<Visit[]>(
              [
                { heading: "Source", value: (group) => group[0].sourceName },
                { heading: "Campaign", value: (group) => group[0].utmCampaign || "" },
                { heading: "Visits", value: (group) => group.length },
              ],
              campaigns,
              "Campaigns",
            )}`
          : `<p class="hint">No visit came from a link tagged with a campaign. Add ?utm_source=reddit&amp;utm_campaign=name to links you post to see each one here.</p>`
      }</section>
      <section><h2>What kind of visitor</h2><div class="quad">
      ${kind("New or returning", countBy(now.visits, (visit) => (visit.returning ? "Returning" : "First visit")))}
      ${kind("Device", countBy(now.visits, (visit) => visit.device))}
      ${kind("Country", countBy(now.visits, (visit) => country(visit.country)))}
      ${kind("Person or bot, all traffic", byClass)}
      </div></section>
      <section><h2>What people search on Google</h2>${
        queries.rows.length
          ? `<p>${searchDays(queries, state)}. Google reports about three days late and hides rare searches.</p>${table<SearchRow>(
              [
                { heading: "Search", value: (row) => row.name },
                { heading: "Shown", value: (row) => row.shown },
                { heading: "Clicked", value: (row) => row.clicks },
                { heading: "Average position", value: (row) => position(row.position) },
              ],
              queries.rows.slice(0, 25),
              "Google searches",
            )}`
          : `<p class="empty">No Search Console results loaded for this period.</p>`
      }</section>
      <section><h2>AI assistants</h2><p>What they read here, against the people they sent.</p><div class="columns">
      <div><h3>Pages they opened</h3>${bars(sum((read) => AI_FAMILIES[read.bot_family] || read.bot_family))}
      ${reads.length ? `<h3>Most read</h3>${bars(sum((read) => pageName(read.path)).slice(0, 12))}` : ""}</div>
      <div><h3>Visits they sent</h3>${bars(
        countBy(
          now.visits.filter((visit) => visit.group === "ai"),
          (visit) => visit.sourceName,
        ),
        "None in this period.",
      )}</div></div></section>${leftOut(data, state)}`,
  };
}

// --- Pages -----------------------------------------------------------------

async function pages(db: D1Database, state: ReportState): Promise<Report> {
  const [data, search] = await Promise.all([
    loadAudience(db, state),
    loadSearch(db, state, "path"),
  ]);
  const { now, before, compare } = data;
  const visits = now.visits;
  const blank = () => ({
    visits: 0,
    before: 0,
    started: 0,
    ended: 0,
    left: 0,
    seconds: [] as number[],
    next: new Map<string, number>(),
    google: null as SearchRow | null,
  });
  const stats = new Map<string, ReturnType<typeof blank>>();
  const page = (path: string) => {
    const row = stats.get(path) ?? blank();
    stats.set(path, row);
    return row;
  };
  for (const visit of visits) {
    for (const path of new Set(visit.steps)) page(path).visits++;
    page(visit.steps[0]).started++;
    page(visit.steps[visit.steps.length - 1]).ended++;
    for (const view of visit.pages) {
      if (view.durationSeconds !== null) page(view.path).seconds.push(view.durationSeconds);
    }
    visit.steps.slice(1).forEach((to, index) => {
      const { next } = page(visit.steps[index]);
      next.set(to, (next.get(to) ?? 0) + 1);
    });
  }
  for (const visit of before.visits) {
    for (const path of new Set(visit.steps)) {
      const row = stats.get(path);
      if (row) row.before++;
    }
  }
  for (const click of now.clicks.filter(leavesSite)) {
    const row = stats.get(click.path);
    if (row) row.left++;
  }
  for (const row of search.rows) {
    if (stats.has(row.name) || row.shown >= 5) page(row.name).google = row;
  }
  const rows = [...stats].sort(
    ([a, x], [b, y]) =>
      y.visits - x.visits ||
      (y.google?.shown ?? 0) - (x.google?.shown ?? 0) ||
      a.localeCompare(b),
  );
  const kinds = countBy(
    visits.flatMap((visit) => [...new Set(visit.steps.map(pageKind))]),
    (kind) => kind,
  );
  const headings = [
    "Visits",
    ...(compare ? ["Before"] : []),
    "Started here",
    "Ended here",
    "Time on page",
    "Clicks to other sites",
  ];
  const body = rows
    .slice(0, 80)
    .map(([path, row]) => {
      const next = [...row.next].sort((a, b) => b[1] - a[1])[0];
      const cells = [
        fmt(row.visits),
        ...(compare ? [fmt(row.before)] : []),
        fmt(row.started),
        fmt(row.ended),
        duration(median(row.seconds)),
        fmt(row.left),
      ];
      return `<tr><th scope="row"><a href="${escapeHtml(SITE + path)}" rel="noreferrer">${escapeHtml(pageName(path))}</a></th>${cells
        .map((cell) => `<td>${cell}</td>`)
        .join("")}<td class="text">${next ? `${escapeHtml(pageName(next[0]))} (${next[1]})` : "—"}</td>${[
        row.google ? fmt(row.google.shown) : "—",
        row.google ? fmt(row.google.clicks) : "—",
        position(row.google?.position),
      ]
        .map((cell) => `<td>${cell}</td>`)
        .join("")}</tr>`;
    })
    .join("");
  const top = rows[0]?.[1].visits ? rows[0] : null;
  return {
    compare,
    title: top
      ? `${pageName(top[0])} is the most visited page: ${fmt(top[1].visits)} of ${plural(visits.length, "visit")}`
      : "No visits in this period",
    content: `${partialNote(data)}<section><h2>Kinds of pages people open</h2>
      <p>Visits that opened at least one page of each kind.</p>${bars(kinds)}</section>
      <section><h2>Every page</h2><p>Time on page is the middle visitor’s, measured until they opened the next page. The last page of a visit has no time. Moves between pages were only partly recorded before December 26. ${
        search.days
          ? `Google columns cover ${searchDays(search, state)}.`
          : "Google columns fill in once Search Console results are loaded."
      }</p>
      ${
        rows.length
          ? `<div class="table" role="region" tabindex="0" aria-label="Every page"><table class="numbers"><thead><tr><th scope="col">Page</th>${headings
              .map((heading) => `<th scope="col">${heading}</th>`)
              .join("")}<th scope="col" class="text">Most went next to</th><th scope="col">Shown on Google</th><th scope="col">Google clicks</th><th scope="col">Google position</th></tr></thead><tbody>${body}</tbody></table></div>`
          : `<p class="empty">No pages in this period.</p>`
      }
      ${rows.length > 80 ? `<p class="hint">Showing the first 80 of ${rows.length} pages.</p>` : ""}</section>${leftOut(data, state)}`,
  };
}

// --- Journeys --------------------------------------------------------------

function linkPlace(click: Click): Bar {
  const area = PLACED_LABEL.exec(click.label || "")?.[1];
  // The address came from a browser, so it may not be a valid one.
  const target =
    click.event_type === "internal_click" && click.target_url
      ? URL.parse(click.target_url, SITE)
      : null;
  const label = target ? pageName(target.pathname) : clickTarget(click);
  const place = area === "nav" ? "in the menu" : area === "footer" ? "in the footer" : "on the page";
  return { label, note: `${place}, from ${pageName(click.path)}`, count: 1 };
}

/** Who typed an amount, and the answer they saw. The amounts are never stored. */
function calculatorSection(visits: Visit[]): string {
  const uses = visits.flatMap((visit) => [...visit.calculatorUses.values()]);
  const pages = [...groupBy(uses, (use) => use.path)]
    .map(([path, group]) => ({
      path,
      group,
      opened: visits.filter((visit) => visit.steps.includes(path)).length,
    }))
    .sort((a, b) => b.group.length - a.group.length || a.path.localeCompare(b.path));
  return `<section><h2>Calculator use</h2>
      <p>Each visit counts once per supplement, with the last answer it saw. The amounts people type are never stored.</p>${
        uses.length
          ? table<(typeof pages)[number]>(
              [
                { heading: "Supplement", value: (row) => pageName(row.path) },
                { heading: "Opened the page", value: (row) => row.opened },
                { heading: "Used the calculator", value: (row) => row.group.length },
                ...Object.entries(CALCULATOR_RESULTS).map(([result, heading]) => ({
                  heading,
                  value: (row: (typeof pages)[number]) =>
                    row.group.filter((use) => use.label === result).length,
                })),
              ],
              pages,
              "Calculator use",
            )
          : `<p class="empty">Nobody used a calculator in this period.</p>`
      }</section>`;
}

async function journeys(db: D1Database, state: ReportState): Promise<Report> {
  const data = await loadAudience(db, state);
  const { visits, clicks } = data.now;
  const total = visits.length;
  const count = (test: (visit: Visit) => boolean) => visits.filter(test).length;
  const left = clicks.filter(leavesSite);
  const clickedOut = (visit: Visit) => visit.clickList.some(leavesSite);
  const funnel: Array<[string, string, number]> = [
    ["Visits", "Opened any page", total],
    ["Read a supplement or guide", "Opened at least one of those pages", count(readEntry)],
    ["Opened a second page", "Went on to another page", count(movedOn)],
    ["Opened the checker", "Reached the interaction checker", count(openedChecker)],
    ["Used a calculator", "Typed an amount on a supplement page", count(usedCalculator)],
    ["Clicked to another site", `Followed a source or shopping link. ${plural(left.length, "click")} in all`, count(clickedOut)],
  ];
  const moves = transitions(visits)
    .slice(0, 8)
    .map((move) => ({ label: `${pageName(move.from)} → ${pageName(move.to)}`, count: move.count }));
  const ends = countBy(visits, (visit) => pageName(visit.steps[visit.steps.length - 1])).slice(0, 8);
  const links = [...groupBy(clicks.map(linkPlace), (row) => `${row.label}\n${row.note}`).values()]
    .map((group) => ({ ...group[0], count: group.length }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, 8);
  const looked = countBy(
    visits.flatMap((visit) =>
      [...new Set(visit.steps)].filter((path) => pageKind(path) === "Supplement pages"),
    ),
    pageName,
  ).slice(0, 12);
  const home = visits.filter((visit) => visit.entryPage === "/");
  const guides = visits.filter((visit) => pageKind(visit.entryPage) === "Guides");
  const browsers = new Set(visits.map((visit) => visit.visitorId || visit.id)).size;
  const rates: Array<[string, string]> = [
    ["Different browsers", fmt(browsers)],
    ["Homepage visits that opened the checker", share(home.filter(openedChecker).length, home.length)],
    ["Visits that started on a guide and opened a second page", share(guides.filter(movedOn).length, guides.length)],
    ["Visits that clicked to another site", share(count(clickedOut), total)],
  ];
  return {
    compare: data.compare,
    title: total
      ? `${fmt(count(movedOn))} of ${plural(total, "visit")} opened a second page`
      : "No visits in this period",
    content: `${partialNote(data)}<section><h2>What visits do</h2><ol class="funnel">${funnel
      .map(
        ([label, note, value]) =>
          `<li><div class="funnel-head"><strong>${label}</strong><span>${escapeHtml(note)}</span></div><div class="funnel-bar"><span style="width:${(total
            ? (100 * value) / total
            : 0
          ).toFixed(1)}%"></span></div><div class="funnel-count">${fmt(value)}</div></li>`,
      )
      .join("")}</ol></section>
      <div class="columns"><section><h2>From page to page</h2><p>The most common moves.</p>${bars(moves, "No visit opened a second page.")}</section>
      <section><h2>Where visits end</h2><p>The last page opened.</p>${bars(ends)}</section></div>
      <div class="columns"><section><h2>Links people click</h2><p>Menu, footer and homepage links, and links to other sites.</p>${bars(links, "No link clicks recorded in this period.")}</section>
      <section><h2>Supplements people look up</h2><p>Visits that opened each supplement’s page.</p>${bars(looked, "No supplement pages opened in this period.")}</section></div>
      ${calculatorSection(visits)}
      <section><h2>Who clicked to another site</h2>${
        left.length
          ? `<p>One row per click, newest first.</p>${table<Click>(
              [
                { heading: "When", value: (click) => when(click.created_at) },
                { heading: "Link", value: (click) => clickTarget(click).slice(0, 80) },
                { heading: "Went to", value: (click) => click.target_host || "—" },
                { heading: "Kind", value: (click) => (click.event_type === "affiliate_click" ? "Shopping" : "Source or other site") },
                { heading: "On page", value: (click) => pageName(click.path) },
                { heading: "Came from", value: (click) => click.visit?.sourceName ?? "Not recorded" },
              ],
              left.slice(0, 60),
              "Who clicked to another site",
            )}`
          : `<p class="empty">No clicks to other sites in this period.</p>`
      }</section>
      <details class="panel"><summary>Rates</summary><dl class="rates">${rates
        .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
        .join("")}</dl></details>
      <section id="visits"><h2>Every visit, step by step</h2><p>Newest first. Open a row for each page, time and click. One person on a phone and a laptop counts as two browsers.${
        total > 120 ? ` Showing the newest 120 of ${fmt(total)}.` : ""
      }</p>${visitList(visits, 120)}</section>${leftOut(data, state)}`,
  };
}

// --- Left-out traffic ------------------------------------------------------

async function quality(db: D1Database, state: ReportState): Promise<Report> {
  const [data, crawlers] = await Promise.all([loadAudience(db, state), loadCrawlers(db, state)]);
  const visits = data.everyVisit.filter((visit) => visit.trafficClass !== "confirmed_bot");
  const included = (trafficClass: string) =>
    state.traffic === "all" ||
    trafficClass === "human" ||
    (state.traffic === "filtered" && trafficClass === "unknown");
  const rows = ["human", "unknown", "suspected_bot", "internal_test"].map((trafficClass) => {
    const group = visits.filter((visit) => visit.trafficClass === trafficClass);
    return {
      label: CLASS_LABELS[trafficClass],
      visits: fmt(group.length),
      pages: group.reduce((sum, visit) => sum + visit.views, 0),
      status: included(trafficClass) ? "Counted" : "Left out",
    };
  });
  rows.push({
    label: CLASS_LABELS.confirmed_bot,
    visits: "—",
    pages: data.confirmedBotPages,
    status: included("confirmed_bot") ? "Counted" : "Left out",
  });
  const out = visits.filter((visit) => visit.trafficClass !== "human");
  return {
    compare: false,
    title: `${plural(out.length, "visit")} did not look like a person`,
    content: `${partialNote(data)}<section><h2>Counted and left out</h2>
      <p>A visit counts as a person when it uses an ordinary browser on a home, office or phone network, and either came from another site or opened more than one page.</p>
      <p class="hint">Your own visits never appear in any report. A browser is treated as yours once you have opened this dashboard in it.</p>
      ${table<(typeof rows)[number]>(
        [
          { heading: "Classification", value: (row) => row.label },
          { heading: "Visits", value: (row) => row.visits },
          { heading: "Pages opened", value: (row) => row.pages },
          { heading: "This view", value: (row) => row.status },
        ],
        rows,
        "Traffic classifications",
      )}
      <p class="hint"><a href="${escapeHtml(reportLink(state, { tab: "journeys", traffic: "filtered" }))}">List visits with the unclassified ones included</a> to check them.</p></section>
      <section><h2>Why visits were left out</h2>${bars(countBy(out, reasonText).slice(0, 12))}</section>
      <details class="panel"><summary>Bots by name</summary><p>Every successful request by a bot, including files such as llms.txt.</p>${table(
        [
          { heading: "Bot", value: (row) => row.bot_name || "Name not recorded" },
          { heading: "Type", value: (row) => FAMILY_LABELS[row.bot_family] || "Not recorded" },
          { heading: "Requests", value: (row) => row.requests },
        ],
        crawlers,
        "Bots by name",
      )}</details>`,
  };
}

const REPORTS: Record<ReportTab, (db: D1Database, state: ReportState) => Promise<Report>> = {
  overview,
  sources,
  pages,
  journeys,
  quality,
};

export function loginPage(options: {
  error?: string;
  configured: boolean;
}): Response {
  const message = !options.configured
    ? "This dashboard is locked until a password is added in Cloudflare."
    : options.error || "";
  const body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>Supplipedia admin</title>
  <style>${ADMIN_STYLES}</style>
</head>
<body>
  <main class="login">
    <div>
      <h1>Supplipedia admin</h1>
      <p>Private traffic report for the site owner.</p>
      ${message ? `<p class="error">${escapeHtml(message)}</p>` : ""}
      ${
        options.configured
          ? `<form method="post" action="/admin/login">
        <label>Password
          <input type="password" name="password" autocomplete="current-password" required>
        </label>
        <button type="submit">Open dashboard</button>
      </form>`
          : ""
      }
    </div>
  </main>
</body>
</html>`;
  return htmlResponse(body, options.configured ? 200 : 503);
}

export async function dashboardPage(db: D1Database, state: ReportState): Promise<Response> {
  const report = await REPORTS[state.tab](db, state);
  const tabs = (Object.keys(TABS) as ReportTab[])
    .map(
      (tab) =>
        `<a href="${escapeHtml(reportLink(state, { tab }))}"${tab === "quality" ? ' class="ops"' : ""}${
          state.tab === tab ? ' aria-current="page"' : ""
        }>${TABS[tab]}</a>`,
    )
    .join("");
  return htmlResponse(`<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>${TABS[state.tab]} | Supplipedia admin</title>
  <style>${ADMIN_STYLES}</style>
</head><body>
<header class="masthead"><div class="shell">
  <a class="brand" href="${escapeHtml(reportLink(state, { tab: "overview" }))}">Supplipedia admin</a>
  <nav class="tabs" aria-label="Dashboard">${tabs}</nav>
</div></header>
<main class="shell"><div class="page-head"><div><h1>${escapeHtml(report.title)}</h1>
  <p>${escapeHtml(periodText(state, report.compare))}</p></div>${filters(state)}</div>
${report.content}
<form class="signout" method="post" action="/admin/logout"><p>Updated ${escapeHtml(fullTime.format(state.until))}.</p><button type="submit">Sign out</button></form>
</main></body></html>`);
}
