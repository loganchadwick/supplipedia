import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  burstIndexes,
  isBurstWithHistory,
  type BurstHit,
} from "./burst.ts";

const COX_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";
const PK_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36";

function hit(
  createdAt: string,
  path: string,
  extras: Partial<BurstHit> = {},
): BurstHit {
  return {
    createdAt,
    path,
    userAgent: extras.userAgent ?? COX_UA,
    asn: extras.asn ?? 22773,
    country: extras.country ?? "US",
    city: extras.city ?? "Charleston",
  };
}

describe("burst detection", () => {
  it("flags the stored Cox burst of nine pages in two seconds", () => {
    const hits = [
      hit("2026-12-22 10:31:58", "/"),
      hit("2026-12-22 10:32:00", "/"),
      hit("2026-12-22 10:32:00", "/supplements"),
      hit("2026-12-22 10:32:00", "/guides"),
      hit("2026-12-22 10:32:00", "/how-we-rate"),
      hit("2026-12-22 10:32:00", "/disclosure"),
      hit("2026-12-22 10:32:00", "/supplements/creatine"),
      hit("2026-12-22 10:32:00", "/supplements/vitamin-d3"),
      hit("2026-12-22 10:32:00", "/supplements/magnesium-glycinate"),
    ];
    assert.equal(burstIndexes(hits).size, 9);
  });

  it("flags five different pages from Pakistan within five seconds", () => {
    const extras = {
      userAgent: PK_UA,
      asn: 139879,
      country: "PK",
      city: "Karachi",
    };
    const hits = [
      hit("2026-12-22 05:45:01", "/supplements/vitamin-b12", extras),
      hit("2026-12-22 05:45:05", "/guides", extras),
      hit("2026-12-22 05:45:05", "/how-we-rate", extras),
      hit("2026-12-22 05:45:05", "/supplements", extras),
      hit("2026-12-22 05:45:06", "/", extras),
    ];
    assert.equal(burstIndexes(hits).size, 5);
  });

  it("leaves ordinary browsing of a few pages as people", () => {
    const hits = [
      hit("2026-12-22 18:00:00", "/"),
      hit("2026-12-22 18:00:04", "/supplements/magnesium"),
      hit("2026-12-22 18:00:08", "/guides/which-magnesium"),
      hit("2026-12-22 18:01:10", "/disclosure"),
    ];
    assert.equal(burstIndexes(hits).size, 0);
  });

  it("does not flag four different pages in five seconds", () => {
    const hits = [
      hit("2026-12-22 18:00:00", "/"),
      hit("2026-12-22 18:00:01", "/guides"),
      hit("2026-12-22 18:00:02", "/supplements"),
      hit("2026-12-22 18:00:03", "/how-we-rate"),
    ];
    assert.equal(burstIndexes(hits).size, 0);
  });

  it("does not flag five views of the same page", () => {
    const hits = [
      hit("2026-12-22 18:00:00", "/"),
      hit("2026-12-22 18:00:01", "/"),
      hit("2026-12-22 18:00:02", "/"),
      hit("2026-12-22 18:00:03", "/"),
      hit("2026-12-22 18:00:04", "/"),
    ];
    assert.equal(burstIndexes(hits).size, 0);
  });

  it("flags the China Mobile burst of six pages in four seconds", () => {
    const extras = {
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36",
      asn: 9808,
      country: "CN",
      city: "Zhengzhou",
    };
    const hits = [
      hit("2026-12-22 14:40:58", "/supplements/beetroot-nitrate", extras),
      hit("2026-12-22 14:41:01", "/", extras),
      hit("2026-12-22 14:41:01", "/how-we-rate", extras),
      hit("2026-12-22 14:41:01", "/guides", extras),
      hit("2026-12-22 14:41:01", "/supplements", extras),
      hit("2026-12-22 14:41:02", "/disclosure", extras),
    ];
    assert.equal(burstIndexes(hits).size, 6);
  });

  it("treats a fifth distinct path in the write-time window as a burst", () => {
    const recent = [
      hit("2026-12-22 10:32:00", "/"),
      hit("2026-12-22 10:32:00", "/supplements"),
      hit("2026-12-22 10:32:00", "/guides"),
      hit("2026-12-22 10:32:00", "/how-we-rate"),
    ];
    assert.equal(
      isBurstWithHistory(hit("2026-12-22 10:32:01", "/disclosure"), recent),
      true,
    );
    assert.equal(
      isBurstWithHistory(hit("2026-12-22 10:32:01", "/"), recent),
      false,
    );
  });
});
