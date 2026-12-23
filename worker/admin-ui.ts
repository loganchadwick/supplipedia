import type {
  AdminTab,
  DashboardData,
  NamedCount,
  TrafficFilter,
  VisitRow,
} from "./admin-data.ts";

const PRIVATE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

const PAGE_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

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

const ADMIN_TABS: Record<AdminTab, string> = {
  overview: "Overview",
  visitors: "Visitors",
  sources: "Sources",
  quality: "Traffic quality",
  clicks: "Link clicks",
};

const TRAFFIC_LABELS: Record<TrafficFilter, string> = {
  filtered: "Primary traffic",
  all: "All recorded traffic",
};

const CLASS_LABELS: Record<string, string> = {
  human: "Human",
  unknown: "Unclassified",
  suspected_bot: "Suspected bot",
  confirmed_bot: "Confirmed bot",
  internal_test: "Internal",
};

const SHARED_CSS = `
  :root {
    color-scheme: light;
    --paper: #f3efe6;
    --surface: #faf7f1;
    --ink: #1a1814;
    --muted: #5c564c;
    --green: #174433;
    --soft: #e4efe8;
    --line: #d3c9b8;
    --gold: #c4a15a;
    --signal: #8a3c32;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font: 15px/1.55 "Source Sans 3", "Segoe UI", sans-serif;
  }
  a { color: var(--green); text-underline-offset: .18em; }
  :focus-visible { outline: 3px solid #174433; outline-offset: 3px; }
  .shell { max-width: 1100px; padding-inline: clamp(16px, 4vw, 40px); margin-inline: auto; }
  .masthead { border-bottom: 3px solid var(--gold); background: #1a1814; color: #f4f0e6; }
  .masthead .shell { padding-block: 17px 12px; }
  .brand { text-decoration: none; color: #f4f0e6; font: 500 1.35rem/1.2 Georgia, "Times New Roman", serif; }
  .tabs { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 10px 22px; margin-top: 14px; }
  .tab-group { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; }
  .tab-group > span {
    color: #d9d0c2; font: 600 11px/1 system-ui; letter-spacing: .09em; text-transform: uppercase;
    padding-right: 4px; border-right: 1px solid #5c564c; margin-right: 2px; align-self: stretch;
    display: flex; align-items: center;
  }
  .tabs a { padding: 7px 10px; border-radius: 4px; color: #d9d0c2; text-decoration: none; font-weight: 600; }
  .tabs a:hover, .tabs a[aria-current] { color: #f4f0e6; background: #2a261f; }
  .tabs a[aria-current] { box-shadow: inset 0 -2px var(--gold); }
  main.shell { padding-block: clamp(25px, 5vw, 50px) 60px; }
  h1, h2 { color: var(--ink); font-family: Georgia, "Times New Roman", serif; font-weight: 400; }
  h1 { font-size: clamp(37px, 6vw, 54px); letter-spacing: -.035em; line-height: 1.1; margin: 0 0 22px; }
  h2 { font-size: clamp(24px, 3vw, 30px); letter-spacing: -.02em; line-height: 1.2; margin: 0; }
  h3 { margin: 17px 0 9px; font-size: 1rem; }
  p { margin: 8px 0 14px; color: var(--muted); }
  main > section, main > .panel { margin-top: 24px; }
  .report-controls, .section-head, .action-panel { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; }
  .report-controls { padding: 14px 0; border-block: 1px solid var(--line); margin-bottom: 24px; }
  .period { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: min(220px, 100%); }
  .period strong { font-size: 15px; color: var(--ink); }
  .period span { color: var(--muted); font-size: 13px; }
  .pills { display: inline-flex; gap: 3px; align-items: center; max-width: 100%; padding: 3px; background: #e9e3d4; border: 1px solid var(--line); border-radius: 6px; }
  .pills a { color: var(--muted); padding: 5px 9px; border-radius: 4px; text-decoration: none; font-size: 13px; font-weight: 650; white-space: nowrap; }
  .pills a:hover, .pills a[aria-current] { background: var(--surface); color: var(--green); }
  .pills a[aria-current] { box-shadow: 0 0 0 1px var(--line); }
  .filters[open] { flex: 1 0 100%; }
  .filters summary { display: list-item; width: max-content; }
  summary { cursor: pointer; color: var(--green); font-weight: 650; }
  .filters form, .signout { display: flex; flex-wrap: wrap; gap: 12px; align-items: end; margin-top: 12px; }
  label { display: grid; gap: 4px; color: var(--muted); font-size: 13px; }
  input, select, button { font: inherit; }
  input, select { min-height: 38px; max-width: 100%; color: var(--ink); background: var(--surface); border: 1px solid var(--line); padding: 6px 9px; border-radius: 4px; }
  button { min-height: 38px; color: #f4f0e6; background: var(--green); border: 1px solid var(--green); border-radius: 4px; padding: 6px 12px; cursor: pointer; font-weight: 650; }
  button.secondary { background: transparent; color: #f4f0e6; border-color: #d9d0c2; }
  .metrics { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; margin: 0; }
  .tile { background: var(--surface); border: 1px solid var(--line); border-radius: 7px; padding: clamp(13px, 3vw, 21px); }
  .tile dt { color: var(--muted); font-weight: 650; line-height: 1.35; }
  .tile dd { color: var(--green); margin: 6px 0 0; font: 400 clamp(34px, 6vw, 54px)/1.08 Georgia, serif; font-variant-numeric: lining-nums tabular-nums; }
  .course-totals { display: flex; flex-wrap: wrap; column-gap: 27px; row-gap: 8px; margin-top: 20px; color: var(--muted); }
  .course-totals div { display: flex; align-items: baseline; gap: 8px; }
  .course-totals dd { margin: 0; color: var(--ink); font-weight: 700; font-variant-numeric: tabular-nums; }
  .panel { border: 1px solid var(--line); background: var(--surface); border-radius: 6px; padding: 13px 15px; }
  .table { max-width: 100%; overflow: auto; background: var(--surface); border: 1px solid var(--line); border-radius: 5px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 9px 12px; text-align: left; border-bottom: 1px solid var(--line); white-space: nowrap; }
  th { color: var(--green); background: var(--soft); font-size: 13px; }
  tbody tr:last-child td { border-bottom: 0; }
  .empty { padding: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 5px; }
  .trend { display: flex; align-items: flex-end; gap: 4px; margin-top: 14px; padding: 12px 14px 10px; background: var(--surface); border: 1px solid var(--line); border-radius: 5px; overflow-x: auto; }
  .trend-day { flex: 1 1 0; min-width: 14px; max-width: 54px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .trend-stack { width: 100%; height: 96px; display: flex; align-items: flex-end; border-bottom: 1px solid var(--ink); }
  .trend-visits { width: 100%; min-height: 2px; background: #d9c48a; display: flex; align-items: flex-end; }
  .trend-board { width: 100%; background: var(--green); }
  .trend-day em { font: 500 11px/1.2 system-ui; color: var(--muted); font-style: normal; white-space: nowrap; min-height: 13px; }
  .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 16px; font-size: 13px; margin-top: 10px; }
  .swatch { display: inline-block; width: 11px; height: 11px; border: 1px solid var(--line); vertical-align: -1px; }
  .swatch-visits { background: #d9c48a; }
  .swatch-board { background: var(--green); }
  .legend-peak { color: var(--muted); margin-left: auto; }
  .sessions { margin-top: 14px; border: 1px solid var(--line); border-radius: 5px; background: var(--surface); overflow: hidden; }
  .session + .session { border-top: 1px solid var(--line); }
  .session > summary { display: grid; grid-template-columns: 13px 114px minmax(110px, 170px) minmax(140px, 1fr) minmax(165px, auto); align-items: baseline; gap: 4px 14px; padding: 11px 14px; color: var(--ink); font-weight: 400; cursor: pointer; list-style: none; }
  .session > summary::-webkit-details-marker { display: none; }
  .session > summary::before { content: '\\25B8'; color: var(--muted); font-size: 14px; line-height: 1.25; }
  .session[open] > summary::before { content: '\\25BE'; color: var(--green); }
  .session > summary:hover, .session[open] > summary { background: var(--soft); }
  .s-when { font-variant-numeric: tabular-nums; font-weight: 650; }
  .s-origin { color: var(--green); font-weight: 650; overflow-wrap: anywhere; }
  .s-path { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 5px; }
  .s-path i { color: var(--muted); font-style: normal; }
  .s-meta { color: var(--muted); font-size: 13px; text-align: right; font-variant-numeric: tabular-nums; }
  code { font: 13px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; background: #e9e3d4; border: 1px solid var(--line); border-radius: 3px; padding: 1px 4px; overflow-wrap: anywhere; }
  .session-detail { padding: 4px 14px 16px; }
  .session-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 9px 20px; margin: 13px 0 4px; }
  .session-facts dt { color: var(--muted); font-size: 12px; font-weight: 650; letter-spacing: .04em; text-transform: uppercase; }
  .session-facts dd { margin: 2px 0 0; overflow-wrap: anywhere; }
  .timeline { list-style: none; margin: 14px 0 0; padding: 0; border-top: 1px solid var(--line); }
  .timeline li { display: grid; grid-template-columns: 110px 84px minmax(150px, 1fr) minmax(90px, auto); align-items: baseline; gap: 3px 14px; padding: 8px 0 8px 11px; border-bottom: 1px solid var(--line); border-left: 3px solid #d9ded2; }
  .at-time { font-variant-numeric: tabular-nums; font-weight: 650; font-size: 13px; }
  .at-offset { color: var(--muted); font-variant-numeric: tabular-nums; font-size: 13px; white-space: nowrap; }
  .masthead-row { display: flex; justify-content: space-between; gap: 16px; align-items: center; }
  .error { background: #f8efd8; color: #7a4b0c; padding: 10px 12px; border-radius: 10px; }
  .login { max-width: 420px; margin: 12vh auto; padding: 0 20px; }
  .login h1 { font-size: 2rem; }
  .login form { display: grid; gap: 12px; margin-top: 20px; }
  @media (max-width: 860px) {
    .session > summary { grid-template-columns: 13px 1fr; }
    .s-meta, .s-path, .s-origin { text-align: left; grid-column: 2 / -1; }
    .timeline li { grid-template-columns: 102px 70px 1fr; }
    .timeline code { grid-column: 1 / -1; }
  }
  @media (max-width: 660px) {
    .metrics { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
  }
`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmt(value: number): string {
  return new Intl.NumberFormat("en-US").format(value || 0);
}

function durationLabel(seconds: number | null): string {
  if (seconds == null) return "—";
  if (seconds <= 0) return "<1s";
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  return minutes < 60
    ? `${minutes}m ${seconds % 60}s`
    : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function pathLabel(path: string): string {
  return path === "/" ? "Home (/)" : path;
}

function whenLabel(value: string): string {
  const iso = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(iso.endsWith("Z") ? iso : `${iso}Z`);
  if (!Number.isFinite(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(date);
}

function timeLabel(value: string): string {
  const iso = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(iso.endsWith("Z") ? iso : `${iso}Z`);
  if (!Number.isFinite(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(date);
}

function prettyDay(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function adminLink(
  data: Pick<DashboardData, "tab" | "range" | "traffic" | "startDay" | "endDay">,
  changes: Partial<Pick<DashboardData, "tab" | "range" | "traffic" | "startDay" | "endDay">> = {},
): string {
  const view = { ...data, ...changes };
  const query = new URLSearchParams();
  if (view.tab !== "overview") query.set("tab", view.tab);
  if (view.range !== "7d") query.set("range", view.range);
  if (view.traffic !== "filtered") query.set("traffic", view.traffic);
  const encoded = query.toString();
  return encoded ? `/admin?${encoded}` : "/admin";
}

function table(columns: string[], rows: string[][], label: string): string {
  if (!rows.length) return `<p class="empty">No records for this view.</p>`;
  return `<div class="table" role="region" tabindex="0" aria-label="${escapeHtml(label)}"><table>
    <thead><tr>${columns.map((heading) => `<th scope="col">${escapeHtml(heading)}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
      .join("")}</tbody>
  </table></div>`;
}

function namedTable(rows: NamedCount[], label: string): string {
  return table(
    ["Name", "Count"],
    rows.map((row) => [escapeHtml(row.name), fmt(row.count)]),
    label,
  );
}

function filters(data: DashboardData): string {
  const presets: Array<[DashboardData["range"], string]> = [
    ["today", "Today"],
    ["7d", "7 days"],
    ["30d", "30 days"],
    ["all", "All time"],
  ];
  const presetLinks = presets
    .map(
      ([range, label]) =>
        `<a href="${escapeHtml(adminLink(data, { range, startDay: "", endDay: "" }))}"${
          data.range === range ? ' aria-current="true"' : ""
        }>${label}</a>`,
    )
    .join("");
  const trafficOptions = (Object.entries(TRAFFIC_LABELS) as Array<[TrafficFilter, string]>)
    .map(
      ([value, label]) =>
        `<option value="${value}"${value === data.traffic ? " selected" : ""}>${escapeHtml(label)}</option>`,
    )
    .join("");
  return `<div class="report-controls">
    <div class="period"><strong>${escapeHtml(prettyDay(data.startDay))} – ${escapeHtml(prettyDay(data.endDay))}</strong>
      <span>Pacific Time · ${escapeHtml(TRAFFIC_LABELS[data.traffic])}</span></div>
    <nav class="pills" aria-label="Date presets">${presetLinks}</nav>
    <details class="filters">
      <summary>Filters</summary>
      <form method="get" action="/admin">
        ${data.tab !== "overview" ? `<input type="hidden" name="tab" value="${escapeHtml(data.tab)}">` : ""}
        <label>From <input type="date" name="from" value="${escapeHtml(data.startDay)}"></label>
        <label>Through <input type="date" name="to" value="${escapeHtml(data.endDay)}"></label>
        <label>Traffic <select name="traffic">${trafficOptions}</select></label>
        <button type="submit">Apply filters</button>
      </form>
    </details>
  </div>`;
}

function overview(data: DashboardData): string {
  const peak = Math.max(1, ...data.series.map((point) => point.pageViews));
  const every = data.series.length > 14 ? Math.ceil(data.series.length / 6) : 1;
  const trend = data.series.length
    ? `<section><h2>By day</h2><p>Page views per day, with the share that came from identified browsers.</p>
      <div class="trend" role="img" aria-label="${escapeHtml(
        data.series
          .map((point) => `${prettyDay(point.day)}: ${point.pageViews} page views, ${point.visitors} visitors`)
          .join(". "),
      )}">${data.series
        .map((point, index) => {
          const visitorShare = point.pageViews
            ? Math.min(100, (100 * point.visitors) / point.pageViews)
            : 0;
          return `<div class="trend-day"><div class="trend-stack"><span class="trend-visits" style="height:${(
            (100 * point.pageViews) /
            peak
          ).toFixed(1)}%"><span class="trend-board" style="height:${visitorShare.toFixed(
            1,
          )}%"></span></span></div><em>${
            index % every === 0 || index === data.series.length - 1
              ? escapeHtml(prettyDay(point.day))
              : ""
          }</em></div>`;
        })
        .join("")}</div>
      <p class="legend"><span class="swatch swatch-visits"></span> Page views
        <span class="swatch swatch-board"></span> Identified visitors
        <span class="legend-peak">Tallest column: ${fmt(peak)} page view${peak === 1 ? "" : "s"}</span></p></section>`
    : "";

  return `<section>
      <h2>What happened</h2>
      <p>These totals follow the period and traffic filter above. Visitor identity uses the private browser ID stored with each page hit.</p>
      <dl class="metrics">
        <div class="tile"><dt>Page views</dt><dd>${fmt(data.totals.pageViews)}</dd></div>
        <div class="tile"><dt>Visits</dt><dd>${fmt(data.totals.visits)}</dd></div>
        <div class="tile"><dt>Visitors</dt><dd>${fmt(data.totals.visitors)}</dd></div>
        <div class="tile"><dt>Link clicks</dt><dd>${fmt(data.totals.clicks)}</dd></div>
      </dl>
    </section>
    ${trend}
    <section>
      <h2>Most viewed pages</h2>
      ${namedTable(data.pages, "Most viewed pages")}
    </section>
    <section>
      <h2>Where visits came from</h2>
      ${namedTable(data.referrers, "Where visits came from")}
    </section>
    <section>
      <h2>Recent visits</h2>
      <p>Open <a href="${escapeHtml(adminLink(data, { tab: "visitors" }))}">Visitors</a> for the page-by-page path, time on each page, bot status, and source.</p>
      ${visitList(data.visits.slice(0, 8), data)}
    </section>`;
}

function visitList(visits: VisitRow[], data: DashboardData): string {
  if (!visits.length) {
    return `<p class="empty">No visits recorded for this period and traffic filter. Widen the period, or switch the traffic filter to All recorded traffic.</p>`;
  }
  return `<div class="sessions">${visits.map((visit) => sessionBlock(visit)).join("")}</div>`;
}

function sessionBlock(visit: VisitRow): string {
  const path = visit.path
    .map((page) => `<code>${escapeHtml(pathLabel(page))}</code>`)
    .join('<i aria-hidden="true">→</i>');
  const detail = `<ol class="timeline">${visit.pages
    .map((page) => {
      return `<li><span class="at-time">${escapeHtml(timeLabel(page.at))}</span>
        <span class="at-offset">${escapeHtml(durationLabel(page.durationSeconds))}</span>
        <span class="at-what">${
          page.durationSeconds == null
            ? "Viewed the page"
            : `Viewed the page · ${escapeHtml(durationLabel(page.durationSeconds))} on this page`
        }</span>
        <code>${escapeHtml(pathLabel(page.path))}</code></li>`;
    })
    .join("")}</ol>`;
  const place = [visit.city, visit.country].filter(Boolean).join(", ") || "—";
  return `<details class="session"><summary>
      <span class="s-when">${escapeHtml(whenLabel(visit.enteredAt))}</span>
      <span class="s-origin">${escapeHtml(visit.source)}</span>
      <span class="s-path">${path}</span>
      <span class="s-meta">${fmt(visit.views)} view${visit.views === 1 ? "" : "s"}
        · ${escapeHtml(durationLabel(visit.durationSeconds))}
        · ${escapeHtml(CLASS_LABELS[visit.trafficClass] || visit.trafficClass)}
        ${visit.visitNumber > 1 ? ` · visit ${visit.visitNumber}` : ""}
      </span></summary>
    <div class="session-detail"><dl class="session-facts">${[
      ["Visitor", visit.visitorId || "No browser ID"],
      ["Browser tag", `${visit.visitorTag}${visit.visitNumber > 1 ? ` · visit ${visit.visitNumber}` : ""}`],
      ["Landed on", pathLabel(visit.entryPage)],
      ["Came from", visit.source],
      ["Referrer", visit.referrer || "none sent (direct, or stripped)"],
      ["Bot status", `${CLASS_LABELS[visit.trafficClass] || visit.trafficClass}${visit.isBot ? " · bot" : " · not a bot"}${visit.botName ? ` · ${visit.botName}` : ""}`],
      ["Classification reason", visit.trafficReason ? visit.trafficReason.replace(/_/g, " ") : "—"],
      ["Place", place],
      ["User agent", visit.userAgent || "—"],
      ["Time on visit", durationLabel(visit.durationSeconds)],
    ]
      .map(
        ([label, value]) =>
          `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`,
      )
      .join("")}</dl>${detail}</div></details>`;
}

function visitors(data: DashboardData): string {
  const returning = data.visits.filter((visit) => visit.visitNumber > 1).length;
  return `<section><h2>Visits</h2>
    <p>One row per visit, newest first, for the period and traffic filter above. Open a row for who the visitor is, whether the visit is a bot, where they came from, and how long they stayed on each page. A visit is a browser, not a person.</p>
    <dl class="course-totals">
      <div><dt>Visits listed</dt><dd>${fmt(data.visits.length)}${data.visits.length >= 120 ? " <small>(newest 120)</small>" : ""}</dd></div>
      <div><dt>Repeat visits</dt><dd>${fmt(returning)}</dd></div>
      <div><dt>Page views with a browser ID</dt><dd>${fmt(data.totals.identifiedVisits)}</dd></div>
    </dl>
    ${visitList(data.visits, data)}
  </section>`;
}

function sources(data: DashboardData): string {
  return `<section>
    <h2>Sources and campaigns</h2>
    <p>Where visits came from in this period. Direct or missing referrers are listed as no referring site.</p>
    ${table(
      ["Source", "Visitors", "Visits", "Page views"],
      data.sources.map((row) => [
        escapeHtml(row.source),
        fmt(row.visitors),
        fmt(row.visits),
        fmt(row.pageViews),
      ]),
      "Sources",
    )}
  </section>
  <section>
    <h2>Visits from AI tools</h2>
    ${namedTable(data.aiReferrals, "AI referrals")}
  </section>`;
}

function quality(data: DashboardData): string {
  return `<section>
    <h2>Included and excluded traffic</h2>
    <p>Primary traffic keeps visits classified as people. All recorded traffic also shows bots, unidentified visits, and internal tests. Existing visit rows are never deleted.</p>
    ${table(
      ["Classification", "Visits", "Page views", "This view"],
      data.quality.map((row) => [
        escapeHtml(row.label),
        fmt(row.visits),
        fmt(row.pageViews),
        escapeHtml(row.status),
      ]),
      "Traffic classifications",
    )}
  </section>
  <section>
    <h2>People and bots</h2>
    ${table(
      ["Audience", "Page views"],
      [
        ["People", fmt(data.audience.people)],
        ["Bots", fmt(data.audience.bots)],
        ["Unidentified or internal", fmt(data.audience.other)],
      ],
      "People and bots",
    )}
  </section>
  <details class="panel"><summary>Bots by type</summary>${namedTable(data.botFamilies, "Bots by type")}</details>
  <details class="panel"><summary>Bots by name</summary>${namedTable(data.botNames, "Bots by name")}</details>`;
}

function clicks(data: DashboardData): string {
  return `<section>
    <h2>Link clicks</h2>
    <p>One row per page, destination, and click kind.</p>
    ${table(
      ["Page", "Went to", "Kind", "Clicks"],
      data.clicks.rows.map((row) => [
        escapeHtml(row.path),
        escapeHtml(row.label ? `${row.label} · ${row.target}` : row.target),
        escapeHtml(row.kind),
        fmt(row.count),
      ]),
      "Link clicks",
    )}
  </section>
  <section>
    <h2>Kinds of clicks</h2>
    ${namedTable(data.clicks.byKind, "Kinds of clicks")}
  </section>
  <section>
    <h2>Where the clicks went</h2>
    ${namedTable(data.clicks.destinations, "Click destinations")}
  </section>`;
}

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
  <title>Supplipedia dashboard</title>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <main class="login">
    <div class="panel">
      <h1>Supplipedia dashboard</h1>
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

export function dashboardPage(data: DashboardData): Response {
  const title = ADMIN_TABS[data.tab];
  const nav = `<div class="tab-group"><span>Audience</span>${(
    Object.entries(ADMIN_TABS) as Array<[AdminTab, string]>
  )
    .map(
      ([tab, label]) =>
        `<a href="${escapeHtml(adminLink(data, { tab }))}"${
          data.tab === tab ? ' aria-current="page"' : ""
        }>${escapeHtml(label)}</a>`,
    )
    .join("")}</div>`;
  const content =
    data.tab === "visitors"
      ? visitors(data)
      : data.tab === "sources"
        ? sources(data)
        : data.tab === "quality"
          ? quality(data)
          : data.tab === "clicks"
            ? clicks(data)
            : overview(data);
  const body = `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>${escapeHtml(title)} | Supplipedia</title>
  <style>${SHARED_CSS}</style>
</head>
<body>
<header class="masthead"><div class="shell">
  <div class="masthead-row">
    <a class="brand" href="${escapeHtml(adminLink(data, { tab: "overview" }))}">Supplipedia</a>
    <form method="post" action="/admin/logout"><button class="secondary" type="submit">Sign out</button></form>
  </div>
  <nav class="tabs" aria-label="Dashboard">${nav}</nav>
</div></header>
<main class="shell"><h1>${escapeHtml(title)}</h1>${filters(data)}${content}
<p>Updated ${escapeHtml(data.generatedAt)}. Times are Pacific Time. This page is private.</p>
</main></body></html>`;
  return htmlResponse(body);
}
