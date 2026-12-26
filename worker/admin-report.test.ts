import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { beforeEach, describe, it } from "node:test";
import { loadAudience, pageName } from "./admin-audience.ts";
import { createSessionCookie } from "./admin-auth.ts";
import { handleAdmin } from "./admin.ts";
import type { AnalyticsEnv } from "./log.ts";
import { parseReportState, previousBounds, reportBounds } from "./admin-state.ts";
import { dashboardPage } from "./admin-ui.ts";

const NOW = new Date("2026-12-26T20:00:00Z");
const CHROME =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";

let sqlite: DatabaseSync;
let db: D1Database;

function insert(table: string, row: Record<string, string | number | null>): void {
  const keys = Object.keys(row);
  sqlite
    .prepare(`INSERT INTO ${table} (${keys.join(",")}) VALUES (${keys.map(() => "?").join(",")})`)
    .run(...Object.values(row));
}

function hit(at: string, path: string, visitor: string | null, more: object = {}): void {
  insert("page_hits", {
    created_at: at,
    path,
    visitor_id: visitor,
    referrer_source: "direct",
    status_code: 200,
    content_type: "text/html",
    traffic_class: "human",
    traffic_reason: "browser_user_agent",
    user_agent: CHROME,
    asn: 7922,
    as_organization: "Comcast Cable Communications, LLC",
    country: "US",
    ...more,
  });
}

const google = { referrer_source: "google", referrer_host: "www.google.com" };
const state = (query = "") => parseReportState(new URLSearchParams(query), NOW);
const page = async (query = "") => (await dashboardPage(db, state(query))).text();

beforeEach(() => {
  sqlite = new DatabaseSync(":memory:");
  for (const file of ["0001_analytics.sql", "0004_owner_browsers.sql"]) {
    sqlite.exec(readFileSync(new URL(`../migrations/${file}`, import.meta.url), "utf8"));
  }
  db = {
    prepare: (sql: string) => ({
      bind: (...args: Array<string | number | null>) => ({
        all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
        run: async () => sqlite.prepare(sql).run(...args),
      }),
    }),
  } as unknown as D1Database;

  // The week before.
  hit("2026-12-15 18:00:00", "/guides", "old", google);
  // Google, two pages, then a shopping link.
  hit("2026-12-26 17:00:00", "/guides/which-magnesium", "ann", { ...google, user_agent: IPHONE });
  hit("2026-12-26 17:02:00", "/supplement-interaction-checker", "ann", {
    referrer_source: "internal",
    user_agent: IPHONE,
  });
  insert("click_events", {
    created_at: "2026-12-26 17:03:00",
    event_type: "affiliate_click",
    path: "/supplement-interaction-checker",
    target_url: "https://www.iherb.com/x",
    target_host: "www.iherb.com",
    label: "<b>Magnesium</b>",
    traffic_class: "human",
    visitor_id: "ann",
  });
  // An assistant, another site, a returning browser and a lone direct visit.
  hit("2026-12-26 16:00:00", "/supplements/coq10", "bob", {
    referrer_source: "chatgpt",
    referrer_host: "chatgpt.com",
  });
  hit("2026-12-25 16:00:00", "/", "cat", {
    referrer_source: "other",
    referrer_host: "www.example.org",
  });
  hit("2026-12-24 16:00:00", "/guides", "old", google);
  hit("2026-12-24 12:00:00", "/", "dan");
  hit("2026-12-24 13:00:00", "/guides", null, {
    traffic_class: "confirmed_bot",
    traffic_reason: "cloudflare_verified",
    is_bot: 1,
    bot_family: "ai_search",
    bot_name: "OAI-SearchBot",
  });
});

describe("dashboard periods", () => {
  it("keeps links saved from the old dashboard working", () => {
    assert.equal(state("tab=visitors").tab, "journeys");
    assert.equal(state("tab=clicks&range=30d").range, "month");
    assert.equal(state("tab=nonsense&range=toString").tab, "overview");
    assert.equal(state("tab=nonsense&range=toString").range, "week");
  });

  it("compares a running period with the same hours of the one before", () => {
    assert.deepEqual(reportBounds(state()), ["2026-12-20 08:00:00", "2026-12-27 08:00:00"]);
    assert.deepEqual(previousBounds(state()), ["2026-12-13 08:00:00", "2026-12-19 20:00:00"]);
    assert.deepEqual(previousBounds(state("range=24h")), [
      "2026-12-24 20:00:00",
      "2026-12-25 20:00:00",
    ]);
  });

  it("swaps reversed dates and ignores impossible ones", () => {
    const swapped = state("from=2026-12-25&to=2026-12-23");
    assert.deepEqual([swapped.start, swapped.end], ["2026-12-23", "2026-12-25"]);
    assert.equal(state("from=2026-02-31").start, "2026-12-20");
  });
});

describe("dashboard audience", () => {
  it("leaves out checkers shown on other sites", async () => {
    const before = (await loadAudience(db, state("traffic=all"))).everyVisit.length;
    hit("2026-12-26 18:00:00", "/embed/interaction-checker", null, {
      referrer_source: "other",
      referrer_host: "health.example",
    });
    const after = await loadAudience(db, state("traffic=all"));
    assert.equal(after.everyVisit.length, before);
  });

  it("counts people, names their sources and matches clicks to visits", async () => {
    const data = await loadAudience(db, state());
    assert.deepEqual(
      data.now.visits.map((visit) => visit.sourceName),
      ["Google search", "ChatGPT", "example.org", "Google search"],
    );
    const [ann] = data.now.visits;
    assert.equal(ann.device, "Phone");
    assert.equal(ann.clickList.length, 1);
    assert.equal(ann.returning, false);
    assert.equal(data.now.visits[3].returning, true);
    assert.equal(data.confirmedBotPages, 1);
    assert.equal(data.everyVisit.filter((visit) => visit.trafficClass === "unknown").length, 1);
  });

  it("leaves out a browser's visits and clicks once it has opened the dashboard", async () => {
    const ann = "11111111-1111-4111-8111-111111111111";
    sqlite.exec(`UPDATE page_hits SET visitor_id = '${ann}' WHERE visitor_id = 'ann';
      UPDATE click_events SET visitor_id = '${ann}' WHERE visitor_id = 'ann'`);
    const password = "correct-horse";
    const env = { DB: db, ADMIN_PASSWORD: password } as AnalyticsEnv;
    const open = (cookie: string) =>
      handleAdmin(new Request("https://www.supplipedia.com/admin", { headers: { Cookie: cookie } }), env);
    const count = async () => {
      const { now } = await loadAudience(db, state());
      return [now.visits.length, now.clicks.length];
    };

    await open(`sp_vid=${ann}`);
    assert.deepEqual(await count(), [4, 1], "a visitor who is not signed in still counts");

    const session = (await createSessionCookie(password, true)).split(";")[0];
    const known = await open(`${session}; sp_vid=${ann}`);
    assert.equal(known.headers.get("Set-Cookie"), null);
    assert.deepEqual(await count(), [3, 0]);

    // A browser that has never opened the site is given an ID to remember.
    const cookie = (await open(session)).headers.get("Set-Cookie") ?? "";
    const id = /sp_vid=([^;]+)/.exec(cookie)?.[1] ?? "";
    hit("2026-12-26 18:00:00", "/guides", id, google);
    assert.deepEqual(await count(), [3, 0]);
  });

  it("ignores preloaded links, and the bursts they caused", async () => {
    const burst = { traffic_class: "suspected_bot", traffic_reason: "rapid_page_burst", is_bot: 1 };
    hit("2026-12-25 18:00:00", "/supplements/zinc", "fay", { ...google, ...burst });
    for (const path of ["/", "/guides", "/supplements", "/how-we-rate", "/disclosure"]) {
      hit("2026-12-25 18:00:01", path, "fay", { ...burst, method: "HEAD" });
    }
    const data = await loadAudience(db, state());
    const fay = data.now.visits.find((visit) => visit.visitorId === "fay");
    assert.deepEqual(fay?.steps, ["/supplements/zinc"]);
  });

  it("only compares once tracking covers the earlier period", async () => {
    assert.equal((await loadAudience(db, state())).compare, false);
    hit("2026-12-10 18:00:00", "/", "eve", google);
    const data = await loadAudience(db, state());
    assert.equal(data.compare, true);
    assert.equal(data.before.visits.length, 1);
    assert.match(await page(), /4 visits by real people, up from 1/);
  });

  it("adds unclassified visits, then bots, when asked", async () => {
    assert.equal((await loadAudience(db, state("traffic=filtered"))).now.visits.length, 5);
    assert.equal((await loadAudience(db, state("traffic=all"))).now.visits.length, 6);
  });
});

describe("dashboard pages", () => {
  it("puts the main finding of each report in its headline", async () => {
    assert.match(await page(), /<h1>4 visits by real people<\/h1>/);
    assert.match(await page("tab=sources"), /<h1>Google search sent the most visits: 2 of 4<\/h1>/);
    assert.match(await page("tab=journeys"), /<h1>1 of 4 visits opened a second page<\/h1>/);
    assert.match(await page("tab=pages"), /is the most visited page: 1 of 4 visits/);
    assert.match(await page("tab=quality"), /<h1>1 visit did not look like a person<\/h1>/);
  });

  it("shows Google searches, and opens before their tables exist", async () => {
    assert.match(await page("tab=sources"), /No Search Console results loaded/);
    sqlite.exec(
      readFileSync(new URL("../migrations/0003_search_console.sql", import.meta.url), "utf8"),
    );
    const search = (day: string, query: string, shown: number, clicks: number, at: number) =>
      insert("gsc_query_daily", { day, query, impressions: shown, clicks, position: at });
    search("2026-12-22", "<i>magnesium", 30, 1, 10);
    search("2026-12-23", "<i>magnesium", 10, 0, 6);
    search("2026-12-10", "too old", 99, 0, 6);
    insert("gsc_page_daily", {
      day: "2026-12-23", path: "/guides/zinc-for-colds", impressions: 200, clicks: 1, position: 8.4,
    });

    const sources = await page("tab=sources");
    assert.match(
      sources,
      /<td>&lt;i&gt;magnesium<\/td><td>40<\/td><td>1<\/td><td>9\.0<\/td>/,
    );
    assert.doesNotMatch(sources, /too old/);
    assert.match(await page("tab=pages"), /Zinc for colds.*<td>200<\/td><td>1<\/td><td>8\.4<\/td>/);
    const overview = await page();
    assert.match(overview, /Win more clicks for “Guide, Zinc for colds”/);
    assert.match(overview, /Answer “&lt;i&gt;magnesium” better/);
    // Google has nothing for today yet, so the latest week stands in.
    assert.match(await page("tab=sources&range=today"), /December 17\s–\s23\. Google reports/);
  });

  it("escapes what browsers send", async () => {
    for (const tab of ["overview", "sources", "pages", "journeys", "quality"]) {
      assert.doesNotMatch(await page(`tab=${tab}`), /<b>Magnesium/);
    }
    assert.match(await page("tab=journeys"), /&lt;b&gt;Magnesium/);
  });

  it("opens with no data and with a broken click address", async () => {
    insert("click_events", {
      created_at: "2026-12-26 17:04:00",
      event_type: "internal_click",
      path: "/",
      target_url: "http://[",
      traffic_class: "human",
    });
    assert.match(await page("tab=journeys"), /Links people click/);
    sqlite.exec("DELETE FROM page_hits; DELETE FROM click_events");
    for (const tab of ["overview", "sources", "pages", "journeys", "quality"]) {
      for (const range of ["24h", "today", "week", "month"]) {
        assert.match(await page(`tab=${tab}&range=${range}`), /<\/html>/);
      }
    }
  });

  it("writes supplement names the way people do", () => {
    assert.equal(pageName("/supplements/coq10"), "CoQ10");
    assert.equal(pageName("/supplements/vitamin-d3"), "Vitamin D3");
    assert.equal(pageName("/guides/vitamin-d-and-k2"), "Guide, Vitamin D and K2");
    assert.equal(pageName("/bad%5"), "Bad%5");
  });
});

describe("calculator use", () => {
  const use = (at: string, visitor: string, path: string, label: string) =>
    insert("click_events", {
      created_at: at,
      event_type: "calculator_use",
      path,
      label,
      traffic_class: "human",
      visitor_id: visitor,
    });

  it("counts one use per visit and page, with the last answer", async () => {
    use("2026-12-26 16:01:00", "bob", "/supplements/coq10", "over");
    use("2026-12-26 16:00:30", "bob", "/supplements/coq10", "low");
    const { now } = await loadAudience(db, state());
    const bob = now.visits.find((visit) => visit.visitorId === "bob");
    assert.deepEqual([...bob!.calculatorUses.values()].map((row) => row.label), ["over"]);
    assert.equal(now.clicks.length, 1, "a calculator use is not a link click");

    assert.match(await page(), /Used a calculator<\/dt><dd>1</);
    const journeys = await page("tab=journeys");
    assert.match(journeys, /Used the calculator: too much/);
    assert.doesNotMatch(journeys, /Used the calculator: not enough/);
  });

  it("leaves out bots, the owner and browsers with no visit", async () => {
    insert("owner_browsers", { visitor_id: "cat" });
    hit("2026-12-26 15:00:00", "/supplements/zinc", "bot", {
      traffic_class: "suspected_bot",
      is_bot: 1,
    });
    for (const visitor of ["cat", "bot", "nobody"]) {
      use("2026-12-26 15:00:10", visitor, "/supplements/zinc", "fine");
    }
    assert.match(await page(), /Used a calculator<\/dt><dd>0</);
    assert.match(await page("tab=journeys"), /Nobody used a calculator in this period/);
  });
});
