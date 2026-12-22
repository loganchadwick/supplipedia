import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  hasRealReferringSite,
  isolatedIndexes,
  isIsolatedWithHistory,
} from "./isolated.ts";

const chrome =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

describe("isolated single-page visits", () => {
  it("treats Google and other named sites as real referring sites", () => {
    assert.equal(
      hasRealReferringSite({
        referrerSource: "google",
        referrerHost: "www.google.com",
      }),
      true,
    );
    assert.equal(
      hasRealReferringSite({ referrerSource: "direct", referrerHost: "" }),
      false,
    );
    assert.equal(
      hasRealReferringSite({
        referrerSource: "internal",
        referrerHost: "supplipedia.com",
      }),
      false,
    );
  });

  it("flags a lone page view with no referring site", () => {
    const flagged = isolatedIndexes([
      {
        createdAt: "2026-12-22 06:44:45",
        path: "/",
        visitorId: null,
        referrerSource: "direct",
        referrerHost: "",
        userAgent: chrome,
        asn: 7552,
        country: "VN",
        city: "Hanoi",
      },
    ]);
    assert.equal(flagged.has(0), true);
  });

  it("keeps a single page that arrived from Google", () => {
    const flagged = isolatedIndexes([
      {
        createdAt: "2026-12-22 18:20:00",
        path: "/supplements/fish-oil",
        visitorId: "33333333-3333-4333-8333-333333333333",
        referrerSource: "google",
        referrerHost: "www.google.com",
        userAgent: chrome,
        asn: 7922,
        country: "US",
        city: "Seattle",
      },
    ]);
    assert.equal(flagged.size, 0);
  });

  it("keeps a visit that continues onto other pages", () => {
    const visitorId = "11111111-1111-4111-8111-111111111111";
    const flagged = isolatedIndexes([
      {
        createdAt: "2026-12-22 18:00:00",
        path: "/",
        visitorId,
        referrerSource: "direct",
        referrerHost: "",
        userAgent: chrome,
        asn: 7922,
        country: "US",
        city: "Seattle",
      },
      {
        createdAt: "2026-12-22 18:01:00",
        path: "/guides",
        visitorId,
        referrerSource: "internal",
        referrerHost: "www.supplipedia.com",
        userAgent: chrome,
        asn: 7922,
        country: "US",
        city: "Seattle",
      },
    ]);
    assert.equal(flagged.size, 0);
  });

  it("keeps a continuing visit that has no visitor ID when the pages share a fingerprint", () => {
    const flagged = isolatedIndexes([
      {
        createdAt: "2026-12-22 10:31:58",
        path: "/",
        visitorId: null,
        referrerSource: "direct",
        referrerHost: "",
        userAgent: chrome,
        asn: 22773,
        country: "US",
        city: "Charleston",
      },
      {
        createdAt: "2026-12-22 10:32:20",
        path: "/guides",
        visitorId: null,
        referrerSource: "internal",
        referrerHost: "www.supplipedia.com",
        userAgent: chrome,
        asn: 22773,
        country: "US",
        city: "Charleston",
      },
    ]);
    assert.equal(flagged.size, 0);
  });

  it("treats a first no-referrer page as isolated until another page is logged", () => {
    const current = {
      createdAt: "2026-12-22 18:00:00",
      path: "/",
      visitorId: "22222222-2222-4222-8222-222222222222",
      referrerSource: "direct",
      referrerHost: "",
      userAgent: chrome,
      asn: 7922,
      country: "US",
      city: "Seattle",
    };
    assert.equal(isIsolatedWithHistory(current, []), true);
    assert.equal(
      isIsolatedWithHistory(
        {
          ...current,
          createdAt: "2026-12-22 18:01:00",
          path: "/guides",
          referrerSource: "internal",
          referrerHost: "www.supplipedia.com",
        },
        [current],
      ),
      false,
    );
  });
});
