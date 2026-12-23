import assert from "node:assert/strict";
import { describe, it } from "node:test";
import worker from "./index.ts";
import { loadDashboard, pacificDay, rangeBounds } from "./admin-data.ts";
import type { AnalyticsEnv } from "./log.ts";

interface HitSeed {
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
  user_agent?: string | null;
  asn?: number | null;
  as_organization?: string | null;
  country?: string | null;
  city?: string | null;
  traffic_reason?: string | null;
  status_code?: number;
  content_type?: string;
}

interface ClickSeed {
  created_at: string;
  event_type: string;
  path: string;
  target_url: string | null;
  target_host: string | null;
  label: string | null;
  traffic_class: string;
  is_bot: number;
}

function mockEnv(options: {
  password?: string;
  hits?: HitSeed[];
  clicks?: ClickSeed[];
  asset?: Response;
} = {}): AnalyticsEnv {
  const hits = options.hits ?? [];
  const clicks = options.clicks ?? [];
  return {
    ADMIN_PASSWORD: options.password,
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
          bind() {
            return {
              async run() {
                return { success: true };
              },
              async all() {
                if (sql.includes("FROM click_events")) {
                  return { results: clicks };
                }
                if (sql.includes("status_code = 200")) {
                  return {
                    results: hits.filter(
                      (hit) =>
                        (hit.status_code ?? 200) === 200 &&
                        (hit.content_type ?? "text/html").includes("text/html"),
                    ),
                  };
                }
                return { results: hits };
              },
            };
          },
          async run() {
            return { success: true };
          },
        };
      },
    } as unknown as D1Database,
  };
}

function mockCtx(): ExecutionContext {
  return {
    waitUntil() {},
    passThroughOnException() {},
  } as unknown as ExecutionContext;
}

async function loginCookie(password: string): Promise<string> {
  const env = mockEnv({ password });
  const response = await worker.fetch(
    new Request("https://www.supplipedia.com/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `password=${encodeURIComponent(password)}`,
    }),
    env,
    mockCtx(),
  );
  assert.equal(response.status, 303);
  const cookie = response.headers.get("Set-Cookie") || "";
  assert.match(cookie, /sp_admin=/);
  assert.match(cookie, /HttpOnly/);
  return cookie.split(";")[0];
}

describe("admin dashboard access", () => {
  it("asks for a password and does not leak analytics", async () => {
    const env = mockEnv({ password: "correct-horse" });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/admin"),
      env,
      mockCtx(),
    );
    const body = await response.text();
    assert.equal(response.status, 200);
    assert.match(body, /Password/);
    assert.doesNotMatch(body, /Page views/);
    assert.equal(response.headers.get("X-Robots-Tag")?.includes("noindex"), true);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
  });

  it("rejects a wrong password", async () => {
    const env = mockEnv({ password: "correct-horse" });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "password=nope",
      }),
      env,
      mockCtx(),
    );
    assert.equal(response.status, 200);
    assert.match(await response.text(), /did not work/);
    assert.equal(response.headers.get("Set-Cookie"), null);
  });

  it("keeps the summary API private", async () => {
    const env = mockEnv({ password: "correct-horse" });
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/admin/api/summary"),
      env,
      mockCtx(),
    );
    assert.equal(response.status, 401);
  });

  it("opens the dashboard after a signed session cookie", async () => {
    const password = "correct-horse";
    const cookie = await loginCookie(password);
    const env = mockEnv({ password });
    const page = await worker.fetch(
      new Request("https://www.supplipedia.com/admin", {
        headers: { Cookie: cookie },
      }),
      env,
      mockCtx(),
    );
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /Overview/);
    assert.match(html, /Visitors/);
    assert.match(html, /Sources/);
    assert.match(html, /Traffic quality/);
    assert.match(html, /Link clicks/);
    assert.match(html, /Pacific Time/);
    assert.match(html, /Primary traffic/);

    const summary = await worker.fetch(
      new Request(
        "https://www.supplipedia.com/admin/api/summary?range=7d&humans=1",
        { headers: { Cookie: cookie } },
      ),
      env,
      mockCtx(),
    );
    assert.equal(summary.status, 200);
    const data = (await summary.json()) as { humansOnly: boolean };
    assert.equal(data.humansOnly, true);
  });

  it("does not log dashboard visits as public traffic", async () => {
    const recorded: string[] = [];
    const env = mockEnv({ password: "correct-horse" });
    env.DB = {
      prepare(sql: string) {
        return {
          bind() {
            return {
              async run() {
                recorded.push(sql);
                return { success: true };
              },
              async all() {
                return { results: [] };
              },
            };
          },
        };
      },
    } as unknown as D1Database;
    await worker.fetch(
      new Request("https://www.supplipedia.com/admin"),
      env,
      mockCtx(),
    );
    assert.equal(recorded.length, 0);
  });
});

describe("dashboard numbers", () => {
  const hits: HitSeed[] = [
    {
      created_at: "2026-12-22 18:00:00",
      path: "/supplements/magnesium",
      visitor_id: "11111111-1111-4111-8111-111111111111",
      referrer_source: "chatgpt",
      referrer_host: "chatgpt.com",
      is_ai_referral: 1,
      traffic_class: "human",
      is_bot: 0,
      bot_family: "",
      bot_name: null,
    },
    {
      created_at: "2026-12-22 18:05:00",
      path: "/supplements/magnesium",
      visitor_id: "11111111-1111-4111-8111-111111111111",
      referrer_source: "direct",
      referrer_host: "",
      is_ai_referral: 0,
      traffic_class: "human",
      is_bot: 0,
      bot_family: "",
      bot_name: null,
    },
    {
      created_at: "2026-12-22 18:06:00",
      path: "/",
      visitor_id: null,
      referrer_source: "direct",
      referrer_host: "",
      is_ai_referral: 0,
      traffic_class: "confirmed_bot",
      is_bot: 1,
      bot_family: "ai_search",
      bot_name: "OAI-SearchBot",
    },
  ];
  const clicks: ClickSeed[] = [
    {
      created_at: "2026-12-22 18:07:00",
      event_type: "outbound_click",
      path: "/supplements/magnesium",
      target_url: "https://ods.od.nih.gov/",
      target_host: "ods.od.nih.gov",
      label: "NIH",
      traffic_class: "human",
      is_bot: 0,
    },
    {
      created_at: "2026-12-22 18:08:00",
      event_type: "outbound_click",
      path: "/",
      target_url: "https://example.com/",
      target_host: "example.com",
      label: "bot",
      traffic_class: "suspected_bot",
      is_bot: 1,
    },
  ];

  it("defaults to people-only totals and still reports bots", async () => {
    const env = mockEnv({ hits, clicks });
    const data = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(data.totals.pageViews, 2);
    assert.equal(data.totals.visitors, 1);
    assert.equal(data.totals.clicks, 1);
    assert.equal(data.audience.bots, 1);
    assert.equal(data.botNames[0]?.name, "OAI-SearchBot");
    assert.equal(data.aiReferrals.find((row) => row.name === "ChatGPT")?.count, 1);
    assert.equal(data.clicks.rows[0]?.target, "ods.od.nih.gov");
    assert.equal(
      data.referrers.find((row) => row.name === "No referring site")?.count,
      1,
    );
    assert.equal(
      data.referrers.some((row) => row.name === "Direct or unknown"),
      false,
    );
    assert.equal(data.visits.length, 1);
    assert.equal(data.visits[0]?.visitorId, "11111111-1111-4111-8111-111111111111");
    assert.equal(data.visits[0]?.source, "ChatGPT");
    assert.equal(data.visits[0]?.pages[0]?.durationSeconds, 300);
    assert.equal(data.visits[0]?.isBot, false);
  });

  it("reclassifies stored hosting-network hits at read time", async () => {
    const env = mockEnv({
      hits: [
        ...hits,
        {
          created_at: "2026-12-22 18:09:00",
          path: "/guides",
          visitor_id: null,
          referrer_source: "direct",
          referrer_host: "",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
          asn: 47007,
          as_organization: "code200 UAB",
        },
        {
          created_at: "2026-12-22 18:10:00",
          path: "/",
          visitor_id: "22222222-2222-4222-8222-222222222222",
          referrer_source: "google",
          referrer_host: "www.google.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
        },
      ],
      clicks,
    });
    const people = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    const everyone = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: false },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(people.totals.pageViews, 3);
    assert.equal(people.audience.people, 3);
    assert.equal(people.audience.bots, 2);
    assert.equal(everyone.totals.pageViews, 5);
    assert.equal(
      people.botNames.some((row) => row.name === "Hosting network"),
      true,
    );
  });

  it("reclassifies stored rapid page bursts on a home ISP", async () => {
    const coxUa =
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";
    const burstPaths = [
      "/",
      "/supplements",
      "/guides",
      "/how-we-rate",
      "/disclosure",
      "/supplements/creatine",
      "/supplements/vitamin-d3",
      "/supplements/magnesium-glycinate",
    ];
    const env = mockEnv({
      hits: [
        ...hits,
        {
          created_at: "2026-12-22 18:20:00",
          path: "/supplements/fish-oil",
          visitor_id: "33333333-3333-4333-8333-333333333333",
          referrer_source: "google",
          referrer_host: "www.google.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
          country: "US",
          city: "Seattle",
        },
        ...burstPaths.map((path, index) => ({
          created_at: index === 0 ? "2026-12-22 18:31:58" : "2026-12-22 18:32:00",
          path,
          visitor_id: null,
          referrer_source: index === 0 ? "direct" : "internal",
          referrer_host: index === 0 ? "" : "www.supplipedia.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent: coxUa,
          asn: 22773,
          as_organization: "TODAY Communication Co., Ltd",
          country: "US",
          city: "Charleston",
        })),
      ],
      clicks,
    });
    const people = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(people.totals.pageViews, 3);
    assert.equal(people.audience.people, 3);
    assert.equal(
      people.botNames.some((row) => row.name === "Rapid page burst"),
      true,
    );
    assert.equal(
      people.referrers.some((row) => row.name === "No referring site"),
      true,
    );
    assert.equal(people.totals.clicks, 1);
  });

  it("reclassifies stored same-second fan-out and missed hosting networks", async () => {
    const fanoutHits = [
      [213541, "SIA Singularity Telecom", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15"],
      [25697, "UpCloud Cloud Servers", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0"],
      [7849, "CROCKER COMMUNICATIONS, INCORPORATED", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0"],
      [203020, "NTT America, Inc.", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"],
      [207990, "HostRoyale Technologies Pvt Ltd", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"],
      [6079, "Wookra, LLC", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"],
    ] as const;
    const env = mockEnv({
      hits: [
        ...hits,
        {
          created_at: "2026-12-22 18:20:00",
          path: "/supplements/fish-oil",
          visitor_id: "33333333-3333-4333-8333-333333333333",
          referrer_source: "google",
          referrer_host: "www.google.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
          country: "US",
          city: "Seattle",
        },
        ...fanoutHits.map(([asn, org, userAgent]) => ({
          created_at: "2026-12-22 18:18:43",
          path: "/supplements/l-theanine",
          visitor_id: null,
          referrer_source: "direct",
          referrer_host: "",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent: userAgent,
          asn,
          as_organization: org,
          country: "US",
          city: "Newark",
        })),
      ],
      clicks,
    });
    const people = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(people.totals.pageViews, 3);
    assert.equal(people.audience.people, 3);
    assert.equal(
      people.botNames.some(
        (row) =>
          row.name === "Hosting network" || row.name === "Distributed page fan-out",
      ),
      true,
    );
    assert.equal(people.totals.clicks, 1);
  });

  it("counts stored setup checks as internal tests, not people", async () => {
    const env = mockEnv({
      hits: [
        ...hits,
        {
          created_at: "2026-12-22 13:48:02",
          path: "/",
          visitor_id: "49631bef-d134-4ba9-958d-5fe5439839d2",
          referrer_source: "direct",
          referrer_host: "",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 13335,
          as_organization: "SpaceX Services, Inc.",
          country: "US",
          city: "San Francisco",
        },
        {
          created_at: "2026-12-22 18:40:00",
          path: "/supplements/magnesium",
          visitor_id: "44444444-4444-4444-8444-444444444444",
          referrer_source: "google",
          referrer_host: "www.google.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 14593,
          as_organization: "SpaceX Services, Inc.",
          country: "US",
          city: "San Francisco",
        },
      ],
      clicks,
    });
    const people = await loadDashboard(
      env.DB,
      { range: "all", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    const everyone = await loadDashboard(
      env.DB,
      { range: "all", humansOnly: false },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(people.totals.pageViews, 3);
    assert.equal(people.audience.people, 3);
    assert.equal(people.audience.other, 1);
    assert.equal(everyone.totals.pageViews, 5);
  });

  it("moves isolated single-page visits with no referring site out of people", async () => {
    const env = mockEnv({
      hits: [
        ...hits,
        {
          created_at: "2026-12-22 18:44:45",
          path: "/",
          visitor_id: null,
          referrer_source: "direct",
          referrer_host: "",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          asn: 7552,
          as_organization: "Viettel Group",
          country: "VN",
          city: "Hanoi",
        },
        {
          created_at: "2026-12-22 18:42:09",
          path: "/",
          visitor_id: null,
          referrer_source: "internal",
          referrer_host: "supplipedia.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
          asn: 212238,
          as_organization: "VPN Consumer Berlin, Germany",
          country: "DE",
          city: "Berlin",
        },
        {
          created_at: "2026-12-22 18:20:00",
          path: "/supplements/fish-oil",
          visitor_id: "33333333-3333-4333-8333-333333333333",
          referrer_source: "google",
          referrer_host: "www.google.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
          country: "US",
          city: "Seattle",
        },
        {
          created_at: "2026-12-22 18:50:00",
          path: "/",
          visitor_id: "55555555-5555-4555-8555-555555555555",
          referrer_source: "direct",
          referrer_host: "",
          is_ai_referral: 0,
          traffic_class: "unknown",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          traffic_reason: "isolated_single_page",
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
          country: "US",
          city: "Portland",
        },
        {
          created_at: "2026-12-22 18:51:00",
          path: "/guides",
          visitor_id: "55555555-5555-4555-8555-555555555555",
          referrer_source: "internal",
          referrer_host: "www.supplipedia.com",
          is_ai_referral: 0,
          traffic_class: "human",
          is_bot: 0,
          bot_family: "",
          bot_name: null,
          user_agent:
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          asn: 7922,
          as_organization: "Comcast Cable Communications, LLC",
          country: "US",
          city: "Portland",
        },
      ],
      clicks,
    });
    const people = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: true },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(people.totals.pageViews, 5);
    assert.equal(people.audience.people, 5);
    assert.equal(people.audience.other, 2);
    assert.equal(
      people.referrers.some((row) => row.name === "Google"),
      true,
    );
  });

  it("can include bots in traffic and clicks", async () => {
    const env = mockEnv({ hits, clicks });
    const data = await loadDashboard(
      env.DB,
      { range: "today", humansOnly: false },
      new Date("2026-12-22T20:00:00Z"),
    );
    assert.equal(data.totals.pageViews, 3);
    assert.equal(data.totals.clicks, 2);
  });

  it("groups days in Pacific time", () => {
    assert.equal(pacificDay("2026-12-22 07:30:00"), "2026-12-21");
    assert.equal(pacificDay("2026-12-22 08:30:00"), "2026-12-22");
    const bounds = rangeBounds("today", new Date("2026-12-22T20:00:00Z"));
    assert.equal(bounds.days[0], "2026-12-22");
    assert.equal(bounds.startUtc, "2026-12-22 08:00:00");
  });
});

describe("visitor cookie", () => {
  it("sets a private visitor id on a successful human page view", async () => {
    const env = mockEnv();
    const waits: Promise<unknown>[] = [];
    const ctx = {
      waitUntil(promise: Promise<unknown>) {
        waits.push(promise);
      },
      passThroughOnException() {},
    } as unknown as ExecutionContext;
    const response = await worker.fetch(
      new Request("https://www.supplipedia.com/supplements/magnesium", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        },
      }),
      env,
      ctx,
    );
    await Promise.all(waits);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("Set-Cookie") || "", /sp_vid=/);
    assert.match(response.headers.get("Set-Cookie") || "", /HttpOnly/);
  });
});
