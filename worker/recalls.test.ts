import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, it } from "node:test";
import worker from "./index.ts";
import type { AnalyticsEnv } from "./log.ts";
import { SEARCH_CONSOLE_CRON } from "./search-console.ts";
import {
  fillRecallsPage,
  handleRecallsApi,
  mergeAlerts,
  notesFor,
  plainReason,
  renderRecalls,
  shortProduct,
} from "./recalls-page.ts";
import { parseWarnings, syncRecalls, type FdaAlert } from "./recalls.ts";

const NOW = new Date("2026-12-26T12:30:00Z");
const realFetch = globalThis.fetch;

const announcement = {
  path: "/safety/recalls/osteo",
  field_change_date_2: "11/13/2026",
  field_brand_name: '<a href="/safety/recalls/osteo">OsteoDenx&#039;s</a>',
  field_product_description: "OsteoDenx capsules",
  field_recall_reason_description: "Contain undeclared milk.",
  field_recall_reason: "Milk",
  field_company_name: "bioQuad Life Sciences",
  field_regulated_product_field: "Dietary Supplements",
};
const report = {
  event_id: "100351",
  report_date: "20261125",
  classification: "Class I",
  recalling_firm: "BioQuad LLC",
  product_description: "OsteoDenx's dietary supplement capsules; 30 count",
  reason_for_recall: "Dietary supplement contains undeclared Milk",
};
const row = (cells: string[]) =>
  `<tr class="odd">${cells.map((cell) => `<td style="width:1px;">${cell}</td>`).join("")}</tr>`;
const warningRow = (date: string, name: string, firm: string, area = "Drugs", slug = "x") =>
  row([date, name, firm, "n/a", "ebay.com", "Undeclared sildenafil", `<a href="https://www.fda.gov/drugs/${slug}?utm_source=a&amp;b=c">Public Notification</a>`, area, "&nbsp;"]);

let pages: Record<string, () => Response>;
let kv: Map<string, string>;
let env: AnalyticsEnv;

beforeEach(() => {
  kv = new Map();
  env = {
    DB: {} as D1Database,
    ASSETS: {} as Fetcher,
    RECALLS: {
      get: async (key: string) => JSON.parse(kv.get(key) ?? "null"),
      put: async (key: string, value: string) => void kv.set(key, value),
    } as unknown as KVNamespace,
  };
  pages = {
    "datatables-json": () =>
      Response.json([
        announcement,
        { ...announcement, path: "/old", field_change_date_2: "11/13/2024" },
        { ...announcement, path: "/soup", field_regulated_product_field: "Food & Beverages" },
        { ...announcement, path: "/dog", field_product_description: "Dog supplement", field_regulated_product_field: "Animal & Veterinary" },
      ]),
    enforcement: () => Response.json({ results: [report] }),
    "health-fraud": () => new Response(warningRow("10/28/2026", "Ort-Flx", "n/a")),
  };
  globalThis.fetch = (async (url: string) => {
    const match = Object.keys(pages).find((key) => url.includes(key));
    assert.ok(match, url);
    return pages[match]();
  }) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = realFetch;
});

const titles = () =>
  [...JSON.parse(kv.get("list")!).html.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((match) => match[1]);

describe("FDA recall update", () => {
  it("lists this year's supplements, and one recall found in two sources only once", async () => {
    await syncRecalls(env, NOW);
    assert.deepEqual(titles(), ["OsteoDenx's", "Ort-Flx"]);
    assert.match(kv.get("list")!, /FDA risk level: Class I</);
  });

  it("keeps the old entries of a source that fails or comes back empty, and updates the others", async () => {
    await syncRecalls(env, NOW);
    pages["health-fraud"] = () => new Response("<p>New design</p>");
    pages.enforcement = () => new Response("no", { status: 500 });
    pages["datatables-json"] = () =>
      Response.json([{ ...announcement, field_brand_name: "OsteoDenx" }]);
    const later = new Date("2026-12-28T12:45:00Z");
    await assert.rejects(syncRecalls(env, later), /reports: api\.fda\.gov returned 500; warnings: no entries/);
    assert.deepEqual(titles(), ["OsteoDenx", "Ort-Flx"]);
    assert.equal(JSON.parse(kv.get("list")!).checked, "2026-12-26");
  });

  it("does not publish a list while a source has never loaded", async () => {
    pages.enforcement = () => new Response("no", { status: 500 });
    await assert.rejects(syncRecalls(env, NOW));
    assert.equal(kv.has("list"), false);
  });

  it("does not run at the Search Console update's time", async () => {
    const run = (cron: string) =>
      worker.scheduled({ cron, scheduledTime: NOW.getTime() } as ScheduledController, env);
    await assert.rejects(run(SEARCH_CONSOLE_CRON), /GSC_SERVICE_ACCOUNT/);
    assert.equal(kv.size, 0);
    await run("45 12 * * *");
    assert.equal(kv.has("list"), true);
    assert.ok(readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8").includes(`"${SEARCH_CONSOLE_CRON}"`));
  });

  it("never credits one company's product to another, and leaves out cosmetics and other sites", () => {
    const html = [
      warningRow("09/17/2026", "Niwali Capsules", "Global Mix, Inc."),
      warningRow("09/17/2026", "Niwali Pieces", "Global Mix, Inc."),
      warningRow("09/17/2026", "Easy Forte", "Comercializadora"),
      warningRow("09/17/2026", "Rapture", "Tomball, TX", "Foods", "r"),
      warningRow("09/17/2026", "Face cream", "n/a", "Cosmetics, Drugs", "c"),
      warningRow("09/17/2026", "Bad link", "n/a").replace("www.fda.gov", "fda.gov.evil.example"),
    ].join("");
    assert.deepEqual(
      parseWarnings(html, "2025-12-26").map(({ title, firm, url }) => [title, firm, url]),
      [
        ["Niwali Capsules, Niwali Pieces", "Global Mix, Inc.", "https://www.fda.gov/drugs/x"],
        ["Easy Forte", "Comercializadora", "https://www.fda.gov/drugs/x"],
        ["Rapture", "", "https://www.fda.gov/drugs/r"],
      ],
    );
  });
});

const alert = (fields: Partial<FdaAlert>): FdaAlert => ({
  source: "announcements",
  id: "1",
  day: "2026-10-07",
  kind: "recall",
  title: "Babies' Magic Tea",
  detail: "Gripe water",
  firm: "Pacific Health Sciences",
  reason: "Undeclared ethanol",
  recall_class: "",
  url: "https://www.fda.gov/a",
  ...fields,
});

describe("recalls page", () => {
  it("adds the FDA's class only when the company and the brand both match", () => {
    const merged = mergeAlerts([
      alert({}),
      alert({ source: "reports", detail: "Babies' Magic Tea; 4 oz", recall_class: "Class II", url: "r1" }),
      alert({ source: "reports", detail: "Organiccs collagen", recall_class: "Class I", url: "r2" }),
      alert({ source: "warnings", title: "Same notice" }),
    ]);
    assert.deepEqual(merged.map((item) => [item.url, item.recall_class]), [
      ["https://www.fda.gov/a", "Class II"],
      ["r2", "Class I"],
    ]);
  });

  it("rewords only what the FDA said", () => {
    assert.equal(plainReason("Undeclared sildenafil and tadalafil"), "Not listed on the label: sildenafil and tadalafil.");
    assert.equal(plainReason("Potential undeclared wheat"), "Potential undeclared wheat.");
    assert.deepEqual(notesFor("Foreign object"), []);
    assert.equal(shortProduct("Vista MAX; Dietary Supplement, 90 Capsules"), "Vista MAX; Dietary Supplement");
    assert.equal(shortProduct("Chaga Mushroom Herbal Supplement, 1:5 Alcohol, Supports"), "Chaga Mushroom Herbal Supplement");
  });

  it("escapes FDA text and says when the list is old", async () => {
    const list = renderRecalls([alert({ title: "<script>x</script>" })], "2020-12-20");
    kv.set("list", JSON.stringify({ checked: "2020-12-20", html: list }));
    const html = await (await handleRecallsApi(new Request("https://x.test/api/recalls"), env)).text();
    assert.ok(!html.includes("<script>"));
    assert.match(html, /Last updated from the FDA on December 20, 2020/);
    assert.match(html, /may be out of date/);
  });

  it("puts the list in the page, without the headers that would hide an update", async () => {
    await syncRecalls(env, new Date());
    const page = `<body><p data-recalls-pending class="a">Loading</p><script>"data-recalls-pending"</script></body>`;
    let sent: Request | undefined;
    env.ASSETS = {
      fetch: async (request: Request) => {
        sent = request;
        return new Response(page, { headers: { "Content-Type": "text/html", ETag: '"1"' } });
      },
    } as unknown as Fetcher;
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/supplement-recalls", {
        headers: { "If-None-Match": '"1"', "User-Agent": "Googlebot/2.1" },
      }),
      env,
      { waitUntil() {}, passThroughOnException() {} } as unknown as ExecutionContext,
    );
    const html = await response.text();
    assert.equal(sent!.headers.get("If-None-Match"), null);
    assert.equal(response.headers.get("ETag"), null);
    assert.match(html, /data-recalls>/);
    assert.ok(!html.includes("Loading"));
  });

  it("still shows the page when the database has nothing", async () => {
    const page = await fillRecallsPage(new Response("<p data-recalls-pending>Loading</p>"), env);
    assert.match(await page.text(), /Loading/);
    assert.equal((await handleRecallsApi(new Request("https://x.test/api/recalls"), env)).status, 503);
  });
});
