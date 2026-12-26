import assert from "node:assert/strict";
import { createVerify, generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { AnalyticsEnv } from "./log.ts";
import { syncSearchConsole } from "./search-console.ts";

const NOW = new Date("2026-12-26T12:30:00Z");
const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const realFetch = globalThis.fetch;

let sqlite: DatabaseSync;
let env: AnalyticsEnv;
let windows: string[];
let assertion: string;
let status: number;

const google: Record<string, object[]> = {
  query: [{ keys: ["2026-12-23", "zinc's dose"], clicks: 1, impressions: 10, position: 7.5 }],
  page: [
    { keys: ["2026-12-23", "https://www.supplipedia.com/supplements/zinc"], clicks: 1, impressions: 30, position: 4 },
    { keys: ["2026-12-23", "https://supplipedia.com/supplements/zinc#dose"], clicks: 2, impressions: 10, position: 8 },
  ],
};

beforeEach(() => {
  sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../migrations/0003_search_console.sql", import.meta.url), "utf8"));
  const prepare = (sql: string, args: string[] = []) => ({
    bind: (...values: string[]) => prepare(sql, values),
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
  });
  env = {
    DB: {
      prepare,
      batch: (statements: Array<ReturnType<typeof prepare>>) =>
        Promise.all(statements.map((statement) => statement.all())),
    } as unknown as D1Database,
    ASSETS: {} as Fetcher,
    GSC_SERVICE_ACCOUNT: JSON.stringify({
      client_email: "reader@example.iam.gserviceaccount.com",
      private_key: privateKey.export({ type: "pkcs8", format: "pem" }),
    }),
  };
  windows = [];
  status = 200;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    if (url === "https://oauth2.googleapis.com/token") {
      assertion = (init.body as URLSearchParams).get("assertion") ?? "";
      return Response.json({ access_token: "token" });
    }
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer token");
    const body = JSON.parse(String(init.body));
    windows.push(`${body.startDate} ${body.endDate}`);
    return Response.json({ rows: google[body.dimensions[1]] }, { status });
  }) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = realFetch;
});

const all = (table: string) =>
  sqlite.prepare(`SELECT * FROM ${table}`).all().map((row) => ({ ...row, fetched_at: undefined }));

describe("Search Console sync", () => {
  it("signs in and stores results without duplicating them", async () => {
    await syncSearchConsole(env, NOW);
    await syncSearchConsole(env, NOW);

    const [header, claims, signature] = assertion.split(".");
    assert.ok(
      createVerify("RSA-SHA256").update(`${header}.${claims}`).verify(publicKey, signature, "base64url"),
    );
    assert.equal(
      JSON.parse(Buffer.from(claims, "base64url").toString()).scope,
      "https://www.googleapis.com/auth/webmasters.readonly",
    );
    assert.deepEqual(all("gsc_query_daily"), [
      { day: "2026-12-23", query: "zinc's dose", clicks: 1, impressions: 10, position: 7.5, fetched_at: undefined },
    ]);
    assert.deepEqual(all("gsc_page_daily"), [
      { day: "2026-12-23", path: "/supplements/zinc", clicks: 3, impressions: 40, position: 5, fetched_at: undefined },
    ]);
  });

  it("starts with four weeks, then replaces the last week, and fills gaps", async () => {
    const start = async (latest?: string) => {
      sqlite.exec("DELETE FROM gsc_page_daily");
      if (latest) sqlite.prepare("INSERT INTO gsc_page_daily (day, path) VALUES (?, '/')").run(latest);
      windows = [];
      await syncSearchConsole(env, NOW);
      return windows[0];
    };
    assert.equal(await start(), "2026-11-27 2026-12-24");
    assert.equal(await start("2026-12-23"), "2026-12-18 2026-12-24");
    assert.equal(await start("2026-12-10"), "2026-12-10 2026-12-24");
    assert.equal(await start("2026-10-01"), "2026-11-27 2026-12-24");
  });

  it("fails visibly and keeps stored results when Google refuses", async () => {
    await syncSearchConsole(env, NOW);
    status = 403;
    await assert.rejects(syncSearchConsole(env, NOW), /Search Console returned 403/);
    assert.equal(all("gsc_page_daily").length, 1);
    await assert.rejects(
      syncSearchConsole({ ...env, GSC_SERVICE_ACCOUNT: undefined }, NOW),
      /secret is not set/,
    );
  });
});
