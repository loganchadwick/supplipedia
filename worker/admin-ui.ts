const PRIVATE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

const PAGE_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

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

const SHARED_CSS = `
  :root {
    --paper: #f3efe6;
    --surface: #faf7f1;
    --ink: #1a1814;
    --ink-2: #3e3932;
    --ink-3: #5c564c;
    --rule: #d3c9b8;
    --accent: #174433;
    --accent-2: #226048;
    --gold: #c4a15a;
    --on-accent: #f4f0e6;
    --warn: #7a4b0c;
    --warn-bg: #f8efd8;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    font: 16px/1.5 "Source Sans 3", "Segoe UI", sans-serif;
  }
  a { color: var(--accent); }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 24px 20px 64px; }
  header.top {
    background: #1a1814;
    color: var(--on-accent);
    border-bottom: 3px solid var(--gold);
  }
  header.top .wrap { display: flex; justify-content: space-between; gap: 16px; align-items: center; padding-top: 18px; padding-bottom: 18px; }
  header.top h1 { margin: 0; font: 500 1.6rem/1.2 Georgia, "Times New Roman", serif; }
  header.top p { margin: 4px 0 0; color: #d9d0c2; font-size: 0.95rem; }
  .card {
    background: var(--surface);
    border: 1px solid var(--rule);
    border-radius: 16px;
    padding: 18px 18px 16px;
  }
  .muted { color: var(--ink-3); }
  button, .btn {
    appearance: none;
    border: 0;
    border-radius: 999px;
    background: var(--accent);
    color: var(--on-accent);
    padding: 10px 16px;
    font: inherit;
    cursor: pointer;
  }
  button.secondary, .btn.secondary {
    background: transparent;
    color: var(--on-accent);
    border: 1px solid #d9d0c2;
  }
  input[type="password"] {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid var(--rule);
    border-radius: 10px;
    font: inherit;
    background: white;
  }
`;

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
  <style>
    ${SHARED_CSS}
    main { max-width: 420px; margin: 12vh auto; padding: 0 20px; }
    h1 { font: 500 2rem/1.2 Georgia, serif; margin: 0 0 8px; }
    form { display: grid; gap: 12px; margin-top: 20px; }
    .error { background: var(--warn-bg); color: var(--warn); padding: 10px 12px; border-radius: 10px; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Supplipedia dashboard</h1>
    <p class="muted">Private traffic summary for the site owner.</p>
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
  </main>
</body>
</html>`;
  return htmlResponse(body, options.configured ? 200 : 503);
}

export function dashboardPage(): Response {
  const body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>Supplipedia dashboard</title>
  <style>
    ${SHARED_CSS}
    .toolbar { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; margin: 20px 0; }
    .ranges { display: flex; flex-wrap: wrap; gap: 8px; }
    .ranges button { background: var(--surface); color: var(--ink); border: 1px solid var(--rule); }
    .ranges button.active { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
    .toggle {
      display: flex; align-items: center; gap: 10px;
      background: #e4efe8; border: 2px solid var(--accent); border-radius: 14px;
      padding: 10px 14px; font-weight: 600;
    }
    .toggle input { width: 20px; height: 20px; accent-color: var(--accent); }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .stat .label { color: var(--ink-3); font-size: 0.95rem; }
    .stat .value { font: 500 2.4rem/1.1 Georgia, serif; margin-top: 6px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
    h2 { font: 500 1.25rem/1.2 Georgia, serif; margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 8px 12px 8px 0; border-bottom: 1px solid var(--rule); vertical-align: top; word-break: break-word; }
    td.num, th.num { text-align: right; padding-right: 0; }
    .bars { display: grid; gap: 8px; }
    .bar-row { display: grid; grid-template-columns: minmax(0, 140px) 1fr 48px; gap: 8px; align-items: center; }
    .bar-row > div:first-child { overflow-wrap: anywhere; }
    .track { background: #e9e3d4; border-radius: 999px; height: 10px; overflow: hidden; }
    .fill { background: var(--accent-2); height: 100%; }
    .chart { width: 100%; height: 240px; }
    .note { margin-top: 8px; font-size: 0.92rem; }
    .empty { color: var(--ink-3); }
    @media (max-width: 800px) {
      .stats, .grid { grid-template-columns: 1fr; }
      .bar-row { grid-template-columns: 1fr; }
      header.top .wrap { flex-direction: column; align-items: flex-start; }
      table, thead, tbody, th, td, tr { display: block; width: 100%; }
      thead { display: none; }
      tr { padding: 10px 0; border-bottom: 1px solid var(--rule); }
      td { border: 0; padding: 2px 0; }
      td.num { text-align: left; font-weight: 600; }
    }
  </style>
</head>
<body>
  <header class="top">
    <div class="wrap">
      <div>
        <h1>Supplipedia dashboard</h1>
        <p>Times are Pacific Time. This page is private.</p>
      </div>
      <form method="post" action="/admin/logout">
        <button class="secondary" type="submit">Sign out</button>
      </form>
    </div>
  </header>
  <div class="wrap">
    <div class="toolbar">
      <div class="ranges" id="ranges">
        <button type="button" data-range="today">Today</button>
        <button type="button" data-range="7d" class="active">Last 7 days</button>
        <button type="button" data-range="30d">Last 30 days</button>
        <button type="button" data-range="all">All time</button>
      </div>
      <label class="toggle">
        <input type="checkbox" id="humansOnly" checked>
        Show people only
      </label>
    </div>
    <p class="muted" id="status">Loading the latest numbers…</p>
    <div class="stats">
      <div class="card stat"><div class="label">Page views</div><div class="value" id="pageViews">—</div></div>
      <div class="card stat"><div class="label">Visitors</div><div class="value" id="visitors">—</div></div>
      <div class="card stat"><div class="label">Link clicks</div><div class="value" id="clicks">—</div></div>
    </div>
    <p class="muted note" id="visitorNote"></p>
    <div class="card" style="margin-top:12px">
      <h2>Traffic over time</h2>
      <svg class="chart" id="chart" viewBox="0 0 800 240" role="img" aria-label="Traffic over time"></svg>
    </div>
    <div class="grid">
      <div class="card">
        <h2>People and bots</h2>
        <p class="muted note">This split always includes bots and unidentified visits, even when the totals above show people only.</p>
        <div class="bars" id="audience"></div>
      </div>
      <div class="card">
        <h2>Bots by type</h2>
        <div class="bars" id="botFamilies"></div>
      </div>
      <div class="card">
        <h2>Bots by name</h2>
        <div class="bars" id="botNames"></div>
      </div>
      <div class="card">
        <h2>Most viewed pages</h2>
        <div class="bars" id="pages"></div>
      </div>
      <div class="card">
        <h2>Where visits came from</h2>
        <div class="bars" id="referrers"></div>
      </div>
      <div class="card">
        <h2>Visits from AI tools</h2>
        <div class="bars" id="aiReferrals"></div>
      </div>
    </div>
    <div class="card" style="margin-top:12px">
      <h2>Link clicks</h2>
      <div class="grid" style="margin-top:0">
        <div>
          <h2>Kinds of clicks</h2>
          <div class="bars" id="clickKinds"></div>
        </div>
        <div>
          <h2>Where the clicks went</h2>
          <div class="bars" id="clickDestinations"></div>
        </div>
      </div>
      <h2 style="margin-top:18px">Clicks by page</h2>
      <div id="clickTable"></div>
    </div>
  </div>
  <script>
    const state = { range: "7d", humansOnly: true };
    const ranges = document.getElementById("ranges");
    const humansOnly = document.getElementById("humansOnly");
    const status = document.getElementById("status");

    function fmt(n) { return new Intl.NumberFormat("en-US").format(n || 0); }

    function bars(el, rows) {
      if (!rows || !rows.length || rows.every(r => !r.count)) {
        el.innerHTML = '<p class="empty">Nothing to show for this period.</p>';
        return;
      }
      const max = Math.max(...rows.map(r => r.count), 1);
      el.innerHTML = rows.map(r =>
        '<div class="bar-row"><div>' + escapeHtml(r.name) + '</div><div class="track"><div class="fill" style="width:' +
        Math.max(4, Math.round((r.count / max) * 100)) + '%"></div></div><div>' + fmt(r.count) + '</div></div>'
      ).join("");
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[ch]));
    }

    function prettyDay(day) {
      const date = new Date(day + "T12:00:00Z");
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
    }

    function drawChart(series) {
      const svg = document.getElementById("chart");
      const w = 800, h = 240, padX = 28, padTop = 36, padBottom = 36;
      if (!series.length) {
        svg.innerHTML = "";
        return;
      }
      const max = Math.max(...series.map(p => Math.max(p.pageViews, p.visitors)), 1);
      const slot = (w - padX * 2) / series.length;
      const barW = Math.max(4, Math.min(18, slot * 0.32));
      const y = v => padTop + (1 - v / max) * (h - padTop - padBottom);
      const bars = series.map((p, i) => {
        const cx = padX + slot * i + slot / 2;
        const viewsH = Math.max(0, h - padBottom - y(p.pageViews));
        const visitorsH = Math.max(0, h - padBottom - y(p.visitors));
        const showLabel = series.length <= 10 || i % Math.ceil(series.length / 8) === 0 || i === series.length - 1;
        return '<rect x="' + (cx - barW - 1) + '" y="' + y(p.pageViews) + '" width="' + barW + '" height="' + viewsH + '" fill="#174433"></rect>' +
          '<rect x="' + (cx + 1) + '" y="' + y(p.visitors) + '" width="' + barW + '" height="' + visitorsH + '" fill="#c4a15a"></rect>' +
          (showLabel ? '<text x="' + cx + '" y="' + (h - 10) + '" text-anchor="middle" font-size="13" fill="#5c564c">' + prettyDay(p.day) + "</text>" : "");
      }).join("");
      svg.innerHTML =
        bars +
        '<rect x="28" y="12" width="12" height="12" fill="#174433"></rect>' +
        '<text x="46" y="23" font-size="14" fill="#174433">Page views</text>' +
        '<rect x="140" y="12" width="12" height="12" fill="#c4a15a"></rect>' +
        '<text x="158" y="23" font-size="14" fill="#8a6a2f">Visitors</text>';
    }

    function clickTable(rows) {
      const el = document.getElementById("clickTable");
      if (!rows.length) {
        el.innerHTML = '<p class="empty">No link clicks in this period.</p>';
        return;
      }
      const mobile = window.innerWidth <= 800;
      el.innerHTML = '<table><thead><tr><th>Page</th><th>Went to</th><th>Kind</th><th class="num">Clicks</th></tr></thead><tbody>' +
        rows.map(r => {
          const dest = r.label ? r.label + " · " + r.target : r.target;
          const countLabel = fmt(r.count) + (r.count === 1 ? " click" : " clicks");
          if (mobile) {
            return '<tr><td><strong>Page:</strong> ' + escapeHtml(r.path) + '</td><td><strong>Went to:</strong> ' +
              escapeHtml(dest) + '</td><td><strong>Kind:</strong> ' + escapeHtml(r.kind) +
              '</td><td class="num">' + countLabel + '</td></tr>';
          }
          return '<tr><td>' + escapeHtml(r.path) + '</td><td>' + escapeHtml(dest) +
            '</td><td>' + escapeHtml(r.kind) + '</td><td class="num">' + fmt(r.count) + '</td></tr>';
        }).join("") +
        "</tbody></table>";
    }

    async function load() {
      status.textContent = "Loading the latest numbers…";
      const params = new URLSearchParams({
        range: state.range,
        humans: state.humansOnly ? "1" : "0",
      });
      const response = await fetch("/admin/api/summary?" + params.toString(), { credentials: "same-origin" });
      if (response.status === 401) {
        location.href = "/admin";
        return;
      }
      if (!response.ok) {
        status.textContent = "The numbers could not be loaded. Try again in a moment.";
        return;
      }
      const data = await response.json();
      document.getElementById("pageViews").textContent = fmt(data.totals.pageViews);
      document.getElementById("visitors").textContent = fmt(data.totals.visitors);
      document.getElementById("clicks").textContent = fmt(data.totals.clicks);
      const note = document.getElementById("visitorNote");
      if (data.totals.pageViews > 0 && data.totals.identifiedVisits < data.totals.pageViews) {
        note.textContent = "Visitor counts use a private browser ID. Older visits without that ID still count as page views.";
      } else {
        note.textContent = data.humansOnly
          ? "These totals count visits that came from another site, or that continued onto other pages. Isolated single-page visits with no referring site, internal tests, and bots are left out."
          : "These totals include people, unidentified visits, internal tests, and bots.";
      }
      status.textContent = "Updated " + data.generatedAt + (data.humansOnly ? " · showing people only" : " · showing everyone");
      drawChart(data.series);
      bars(document.getElementById("audience"), [
        { name: "People", count: data.audience.people },
        { name: "Bots", count: data.audience.bots },
        { name: "Unidentified or internal", count: data.audience.other },
      ]);
      bars(document.getElementById("botFamilies"), data.botFamilies);
      bars(document.getElementById("botNames"), data.botNames);
      bars(document.getElementById("pages"), data.pages);
      bars(document.getElementById("referrers"), data.referrers);
      bars(document.getElementById("aiReferrals"), data.aiReferrals);
      bars(document.getElementById("clickKinds"), data.clicks.byKind);
      bars(document.getElementById("clickDestinations"), data.clicks.destinations);
      clickTable(data.clicks.rows);
    }

    ranges.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      state.range = button.dataset.range;
      for (const item of ranges.querySelectorAll("button")) item.classList.toggle("active", item === button);
      load();
    });
    humansOnly.addEventListener("change", () => {
      state.humansOnly = humansOnly.checked;
      load();
    });
    load();
  </script>
</body>
</html>`;
  return htmlResponse(body);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
