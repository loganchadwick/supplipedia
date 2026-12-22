import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  classifyReferrer,
  classifyTraffic,
  type CfMetadata,
} from "./classify.ts";
import { dailyCountKind, shouldLogPageHit } from "./paths.ts";

function request(
  url: string,
  init: RequestInit & { cf?: CfMetadata } = {},
): Request {
  const { cf, ...rest } = init;
  const req = new Request(url, rest);
  if (cf) {
    Object.defineProperty(req, "cf", { value: cf });
  }
  return req;
}

describe("classifyTraffic", () => {
  it("labels GPTBot as an AI crawler", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/supplements/magnesium", {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; GPTBot/1.2)" },
      }),
    );
    assert.equal(evidence.trafficClass, "suspected_bot");
    assert.equal(evidence.botFamily, "ai_crawler");
    assert.equal(evidence.botName, "GPTBot");
    assert.equal(evidence.isBot, true);
  });

  it("labels OAI-SearchBot as AI search", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)" },
      }),
    );
    assert.equal(evidence.botFamily, "ai_search");
    assert.equal(evidence.botName, "OAI-SearchBot");
  });

  it("labels ChatGPT-User as an AI assistant", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: { "User-Agent": "Mozilla/5.0 ChatGPT-User/1.0" },
      }),
    );
    assert.equal(evidence.botFamily, "ai_assistant");
    assert.equal(evidence.botName, "ChatGPT-User");
  });

  it("labels Googlebot as search_or_crawler", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/guides", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
        },
      }),
    );
    assert.equal(evidence.botFamily, "search_or_crawler");
    assert.equal(evidence.botName, "Googlebot");
  });

  it("confirms Cloudflare verified bots", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" },
        cf: { botManagement: { verifiedBot: true, score: 1 } },
      }),
    );
    assert.equal(evidence.trafficClass, "confirmed_bot");
    assert.equal(evidence.verifiedBot, true);
    assert.equal(evidence.botFamily, "search_or_crawler");
  });

  it("labels HeadlessChrome as browser automation", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 HeadlessChrome/120.0.0.0 Safari/537.36",
        },
      }),
    );
    assert.equal(evidence.botFamily, "browser_automation");
    assert.equal(evidence.trafficClass, "suspected_bot");
  });

  it("labels a normal browser as human", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
      }),
    );
    assert.equal(evidence.trafficClass, "human");
    assert.equal(evidence.isBot, false);
    assert.equal(evidence.botFamily, "");
  });

  it("labels the internal test user-agent as internal_test", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36 SupplipediaInternal",
        },
      }),
    );
    assert.equal(evidence.trafficClass, "internal_test");
  });

  it("uses a low Cloudflare bot score as suspected_bot", () => {
    const evidence = classifyTraffic(
      request("https://www.supplipedia.com/", {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        },
        cf: { botManagement: { score: 12 } },
      }),
    );
    assert.equal(evidence.trafficClass, "suspected_bot");
    assert.equal(evidence.trafficReason, "cloudflare_low_score");
  });
});

describe("classifyReferrer", () => {
  it("detects ChatGPT referrals from the Referer host", () => {
    const info = classifyReferrer(
      new URL("https://www.supplipedia.com/supplements/creatine"),
      "https://chatgpt.com/c/abc",
    );
    assert.equal(info.referrerSource, "chatgpt");
    assert.equal(info.isAiReferral, true);
    assert.equal(info.referrerHost, "chatgpt.com");
  });

  it("detects AI referrals from utm_source even without a Referer", () => {
    const info = classifyReferrer(
      new URL(
        "https://www.supplipedia.com/?utm_source=perplexity&utm_medium=ai",
      ),
      null,
    );
    assert.equal(info.referrerSource, "perplexity");
    assert.equal(info.isAiReferral, true);
    assert.equal(info.utmSource, "perplexity");
  });

  it("maps Google and Bing search referrers", () => {
    const google = classifyReferrer(
      new URL("https://www.supplipedia.com/"),
      "https://www.google.com/search?q=magnesium",
    );
    const bing = classifyReferrer(
      new URL("https://www.supplipedia.com/"),
      "https://www.bing.com/search?q=magnesium",
    );
    assert.equal(google.referrerSource, "google");
    assert.equal(google.isAiReferral, false);
    assert.equal(bing.referrerSource, "bing");
  });

  it("treats a missing Referer as direct", () => {
    const info = classifyReferrer(
      new URL("https://www.supplipedia.com/"),
      null,
    );
    assert.equal(info.referrerSource, "direct");
    assert.equal(info.isAiReferral, false);
  });
});

describe("page hit filters", () => {
  it("logs HTML pages and crawler content files", () => {
    const html = new Response("<html></html>", {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
    assert.equal(
      shouldLogPageHit(new Request("https://www.supplipedia.com/"), html),
      true,
    );
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/llms.txt"),
        new Response("ok", { headers: { "content-type": "text/plain" } }),
      ),
      true,
    );
  });

  it("does not log static assets or the event endpoint", () => {
    const js = new Response("console.log(1)", {
      headers: { "content-type": "application/javascript" },
    });
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/_next/static/chunk.js"),
        js,
      ),
      false,
    );
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/og-image.png"),
        new Response("", { headers: { "content-type": "image/png" } }),
      ),
      false,
    );
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/api/event", { method: "POST" }),
        new Response(null, { status: 204 }),
      ),
      false,
    );
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/", { method: "HEAD" }),
        new Response(null, {
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      ),
      true,
    );
  });

  it("counts bot fetches separately from human page hits", () => {
    assert.equal(dailyCountKind(true, "/"), "crawler_fetch");
    assert.equal(dailyCountKind(false, "/"), "page_hit");
    assert.equal(dailyCountKind(false, "/robots.txt"), "crawler_fetch");
  });

  it("does not log private dashboard requests", () => {
    assert.equal(
      shouldLogPageHit(
        new Request("https://www.supplipedia.com/admin"),
        new Response("<html>login</html>", {
          headers: { "content-type": "text/html" },
        }),
      ),
      false,
    );
  });
});
