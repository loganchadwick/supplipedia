import assert from "node:assert/strict";
import { describe, it } from "node:test";
import worker from "./index.ts";
import type { AnalyticsEnv } from "./log.ts";

interface Recorded {
  sql: string;
  args: unknown[];
}

function mockEnv(options: {
  asset?: Response;
  failDb?: boolean;
} = {}): { env: AnalyticsEnv; recorded: Recorded[]; waits: Promise<unknown>[] } {
  const recorded: Recorded[] = [];
  const waits: Promise<unknown>[] = [];
  const env: AnalyticsEnv = {
    ASSETS: {
      fetch: async () =>
        options.asset ??
        new Response("<html>ok</html>", {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
    } as unknown as Fetcher,
    DB: {
      prepare(sql: string) {
        return {
          bind(...args: unknown[]) {
            return {
              async run() {
                if (options.failDb) throw new Error("d1 unavailable");
                recorded.push({ sql, args });
                return { success: true };
              },
              async all() {
                if (options.failDb) throw new Error("d1 unavailable");
                return { results: [] };
              },
            };
          },
        };
      },
    } as unknown as D1Database,
  };
  return { env, recorded, waits };
}

function mockCtx(waits: Promise<unknown>[]): ExecutionContext {
  return {
    waitUntil(promise: Promise<unknown>) {
      waits.push(promise);
    },
    passThroughOnException() {},
  } as unknown as ExecutionContext;
}

async function flush(waits: Promise<unknown>[]): Promise<void> {
  await Promise.all(waits);
}

describe("worker fetch", () => {
  it("returns the asset response and logs HTML page hits", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/supplements/magnesium", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://chatgpt.com/",
        },
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "<html>ok</html>");
    await flush(waits);
    assert.equal(recorded.length, 1);
    assert.match(recorded[0].sql, /INSERT INTO page_hits/);
    assert.equal(recorded[0].args[1], "/supplements/magnesium");
    assert.equal(recorded[0].args[7], "chatgpt");
    assert.equal(recorded[0].args[8], 1);
    assert.equal(recorded[0].args[16], "human");
    assert.equal(recorded[0].args.length, 28);
  });

  it("stores a first no-referrer page as unidentified until the visit continues", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        },
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 200);
    await flush(waits);
    const insert = recorded.find((row) => row.sql.includes("INSERT INTO page_hits"));
    assert.ok(insert);
    assert.equal(insert?.args[13], 0);
    assert.equal(insert?.args[16], "unknown");
    assert.equal(insert?.args[17], "isolated_single_page");
  });

  it("stores a later page from the same visitor as a person", async () => {
    const recorded: Recorded[] = [];
    const waits: Promise<unknown>[] = [];
    const visitorId = "22222222-2222-4222-8222-222222222222";
    const env: AnalyticsEnv = {
      ASSETS: {
        fetch: async () =>
          new Response("<html>ok</html>", {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      } as unknown as Fetcher,
      DB: {
        prepare(sql: string) {
          return {
            bind(...args: unknown[]) {
              return {
                async run() {
                  recorded.push({ sql, args });
                  return { success: true };
                },
                async all() {
                  if (sql.includes("visitor_id = ?")) {
                    return {
                      results: [
                        {
                          created_at: "2026-12-22 18:00:00",
                          path: "/",
                          visitor_id: visitorId,
                          referrer_source: "direct",
                          referrer_host: "",
                          user_agent:
                            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
                          asn: 7922,
                          country: "US",
                          city: "Seattle",
                        },
                      ],
                    };
                  }
                  return { results: [] };
                },
              };
            },
          };
        },
      } as unknown as D1Database,
    };
    const request = new Request("https://www.supplipedia.com/guides", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        Cookie: `sp_vid=${visitorId}`,
        Referer: "https://www.supplipedia.com/",
      },
    });
    Object.defineProperty(request, "cf", {
      value: { asn: 7922, country: "US", city: "Seattle" },
    });
    const response = await worker.fetch(request, env, mockCtx(waits));
    assert.equal(response.status, 200);
    await flush(waits);
    const insert = recorded.find((row) => row.sql.includes("INSERT INTO page_hits"));
    assert.ok(insert);
    assert.equal(insert?.args[16], "human");
  });

  it("does not log Next.js static assets", async () => {
    const { env, recorded, waits } = mockEnv({
      asset: new Response("body{}", {
        headers: { "content-type": "text/css" },
      }),
    });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/_next/static/app.css"),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 200);
    await flush(waits);
    assert.equal(recorded.length, 0);
  });

  it("stores a rapid multi-page burst as a suspected bot", async () => {
    const recorded: Recorded[] = [];
    const waits: Promise<unknown>[] = [];
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    const recent = [
      "/",
      "/supplements",
      "/guides",
      "/how-we-rate",
    ].map((path) => ({
      created_at: now,
      path,
      user_agent:
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
      asn: 22773,
      country: "US",
      city: "Charleston",
    }));
    const env: AnalyticsEnv = {
      ASSETS: {
        fetch: async () =>
          new Response("<html>ok</html>", {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      } as unknown as Fetcher,
      DB: {
        prepare(sql: string) {
          return {
            bind(...args: unknown[]) {
              return {
                async run() {
                  recorded.push({ sql, args });
                  return { success: true };
                },
                async all() {
                  if (sql.includes("user_agent = ?")) return { results: recent };
                  return { results: [] };
                },
              };
            },
          };
        },
      } as unknown as D1Database,
    };
    const request = new Request("https://www.supplipedia.com/disclosure", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
      },
    });
    Object.defineProperty(request, "cf", {
      value: { asn: 22773, country: "US", city: "Charleston" },
    });
    const response = await worker.fetch(request, env, mockCtx(waits));
    assert.equal(response.status, 200);
    await flush(waits);
    const insert = recorded.find((row) => row.sql.includes("INSERT INTO page_hits"));
    assert.ok(insert);
    assert.equal(insert?.args[13], 1);
    assert.equal(insert?.args[16], "suspected_bot");
    assert.equal(insert?.args[17], "rapid_page_burst");
  });

  it("stores a same-second distributed fan-out as a suspected bot", async () => {
    const recorded: Recorded[] = [];
    const waits: Promise<unknown>[] = [];
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    const recent = [
      [213541, "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15"],
      [25697, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0"],
      [7849, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"],
      [203020, "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15"],
    ].map(([asn, userAgent]) => ({
      created_at: now,
      path: "/supplements/l-theanine",
      user_agent: userAgent,
      asn,
      as_organization: null,
    }));
    const env: AnalyticsEnv = {
      ASSETS: {
        fetch: async () =>
          new Response("<html>ok</html>", {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          }),
      } as unknown as Fetcher,
      DB: {
        prepare(sql: string) {
          return {
            bind(...args: unknown[]) {
              return {
                async run() {
                  recorded.push({ sql, args });
                  return { success: true };
                },
                async all() {
                  if (sql.includes("AND path = ?")) return { results: recent };
                  return { results: [] };
                },
              };
            },
          };
        },
      } as unknown as D1Database,
    };
    const request = new Request(
      "https://www.supplipedia.com/supplements/l-theanine",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36",
        },
      },
    );
    Object.defineProperty(request, "cf", {
      value: {
        asn: 7849,
        asOrganization: "CROCKER COMMUNICATIONS, INCORPORATED",
        country: "US",
        city: "Springfield",
      },
    });
    const response = await worker.fetch(request, env, mockCtx(waits));
    assert.equal(response.status, 200);
    await flush(waits);
    const insert = recorded.find((row) => row.sql.includes("INSERT INTO page_hits"));
    assert.ok(insert);
    assert.equal(insert?.args[13], 1);
    assert.equal(insert?.args[16], "suspected_bot");
    assert.equal(insert?.args[17], "distributed_page_fanout");
  });

  it("still returns the page when D1 logging fails", async () => {
    const { env, waits } = mockEnv({ failDb: true });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        },
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 200);
    await flush(waits);
  });

  it("preserves asset 404 status codes", async () => {
    const { env, waits } = mockEnv({
      asset: new Response("missing", {
        status: 404,
        headers: { "content-type": "text/html" },
      }),
    });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/no-such-page"),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 404);
    await flush(waits);
  });
});

describe("POST /api/event", () => {
  const humanHeaders = {
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    Origin: "https://www.supplipedia.com",
    "Content-Type": "application/json",
  };

  it("records a same-origin outbound click", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: humanHeaders,
        body: JSON.stringify({
          event_type: "outbound_click",
          path: "/supplements/magnesium",
          target_url: "https://ods.od.nih.gov/",
          target_host: "ods.od.nih.gov",
          label: "NIH",
          visitor_id: "visitor-1",
          visit_id: "visit-1",
        }),
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 204);
    await flush(waits);
    assert.equal(recorded.length, 1);
    assert.match(recorded[0].sql, /INSERT INTO click_events/);
    assert.equal(recorded[0].args[0], "outbound_click");
    assert.equal(recorded[0].args[14], "visitor-1");
    assert.equal(recorded[0].args[15], "visit-1");
  });

  it("stores a click under the same visitor ID as the page views", async () => {
    const { env, recorded, waits } = mockEnv();
    const visitorId = "22222222-2222-4222-8222-222222222222";
    await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: { ...humanHeaders, Cookie: `sp_vid=${visitorId}` },
        body: JSON.stringify({
          event_type: "outbound_click",
          path: "/supplements/magnesium",
          visitor_id: "from-the-page-script",
        }),
      }),
      env,
      mockCtx(waits),
    );
    await flush(waits);
    assert.equal(recorded[0].args[14], visitorId);
  });

  it("stores the calculator's answer and never the amount typed", async () => {
    const { env, recorded, waits } = mockEnv();
    const send = (body: object) =>
      worker.fetch(
        new Request("https://www.supplipedia.com/api/event", {
          method: "POST",
          headers: humanHeaders,
          body: JSON.stringify({
            event_type: "calculator_use",
            path: "/supplements/zinc",
            label: "over",
            visitor_id: "visitor-1",
            ...body,
          }),
        }),
        env,
        mockCtx(waits),
      );
    const extras = { target_url: "https://x.example/98765", target_host: "98765", amount: "98765" };
    assert.equal((await send(extras)).status, 204);
    assert.equal((await send({ label: "98765 mg" })).status, 400);
    assert.equal((await send({ label: "constructor" })).status, 400);
    assert.equal((await send({ path: "/supplements/zinc?amount=98765" })).status, 400);
    await flush(waits);
    assert.equal(recorded.length, 1);
    assert.equal(recorded[0].args[0], "calculator_use");
    assert.equal(recorded[0].args[1], "/supplements/zinc");
    assert.equal(recorded[0].args[4], "over");
    assert.doesNotMatch(JSON.stringify(recorded), /98765/);
  });

  it("records a page opened by a link inside the site as a page view", async () => {
    const { env, recorded, waits } = mockEnv();
    const visitorId = "22222222-2222-4222-8222-222222222222";
    await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: {
          ...humanHeaders,
          Cookie: `sp_vid=${visitorId}`,
          Referer: "https://www.supplipedia.com/guides",
        },
        body: JSON.stringify({ event_type: "page_view", path: "/supplements/zinc?x=1" }),
      }),
      env,
      mockCtx(waits),
    );
    await flush(waits);
    const inserts = recorded.filter((entry) => entry.sql.includes("INSERT"));
    assert.equal(inserts.length, 1);
    assert.match(inserts[0].sql, /INSERT INTO page_hits/);
    assert.equal(inserts[0].args[1], "/supplements/zinc");
    assert.equal(inserts[0].args[4], 200);
    assert.equal(inserts[0].args[7], "internal");
    assert.ok(inserts[0].args.includes(visitorId));
  });

  it("rejects cross-origin posts", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: {
          ...humanHeaders,
          Origin: "https://evil.example",
        },
        body: JSON.stringify({
          event_type: "outbound_click",
          path: "/",
        }),
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 403);
    await flush(waits);
    assert.equal(recorded.length, 0);
  });

  it("skips logging when DNT or GPC is set", async () => {
    const { env, recorded, waits } = mockEnv();
    const dnt = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: { ...humanHeaders, DNT: "1" },
        body: JSON.stringify({ event_type: "outbound_click", path: "/" }),
      }),
      env,
      mockCtx(waits),
    );
    const gpc = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: { ...humanHeaders, "Sec-GPC": "1" },
        body: JSON.stringify({ event_type: "outbound_click", path: "/" }),
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(dnt.status, 204);
    assert.equal(gpc.status, 204);
    await flush(waits);
    assert.equal(recorded.length, 0);
  });

  it("allows workers.dev preview origins", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://supplipedia.example.workers.dev/api/event", {
        method: "POST",
        headers: {
          ...humanHeaders,
          Origin: "https://supplipedia.example.workers.dev",
        },
        body: JSON.stringify({
          event_type: "internal_click",
          path: "/",
          target_url: "https://supplipedia.example.workers.dev/guides",
          target_host: "supplipedia.example.workers.dev",
        }),
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 204);
    await flush(waits);
    assert.equal(recorded.length, 1);
  });

  it("rejects oversized or invalid payloads", async () => {
    const { env, waits } = mockEnv();
    const invalid = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: humanHeaders,
        body: JSON.stringify({ event_type: "nope", path: "/" }),
      }),
      env,
      mockCtx(waits),
    );
    const huge = await worker.fetch(
      new Request("https://www.supplipedia.com/api/event", {
        method: "POST",
        headers: {
          ...humanHeaders,
          "Content-Length": "9000",
        },
        body: JSON.stringify({ event_type: "custom", path: "/" }),
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(invalid.status, 400);
    assert.equal(huge.status, 413);
  });
});

describe("old checker address", () => {
  it("redirects to the new page, keeps supplements, and drops medications", async () => {
    const { env, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://supplipedia.com/stack-checker?s=iron:18,zinc:15&m=statin"),
      env,
      mockCtx(waits),
    );
    assert.equal(response.status, 301);
    assert.equal(
      response.headers.get("location"),
      "https://supplipedia.com/supplement-interaction-checker?s=iron%3A18%2Czinc%3A15",
    );
  });
});

describe("checker shown on other sites", () => {
  it("sets no cookie and records which site it is on without a visitor", async () => {
    const { env, recorded, waits } = mockEnv();
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/embed/interaction-checker", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
          Referer: "https://health.example/",
          Cookie: "sp_vid=6f1c2a34-5b6d-4e7f-8a9b-0c1d2e3f4a5b",
        },
      }),
      env,
      mockCtx(waits),
    );
    assert.equal(response.headers.get("set-cookie"), null);
    await flush(waits);
    assert.equal(recorded[0].args[1], "/embed/interaction-checker");
    assert.equal(recorded[0].args[6], "health.example");
    assert.equal(recorded[0].args[26], null);
  });
});
