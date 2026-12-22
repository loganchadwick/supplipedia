import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fanoutIndexes,
  isFanoutWithHistory,
  type FanoutHit,
} from "./fanout.ts";

function hit(
  path: string,
  asn: number,
  userAgent: string,
  extras: Partial<FanoutHit> = {},
): FanoutHit {
  return {
    createdAt: extras.createdAt ?? "2026-12-22 14:18:43",
    path,
    userAgent,
    asn,
    asOrganization: extras.asOrganization ?? null,
  };
}

const CHROME_158 =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";
const CHROME_159 =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36";
const EDGE_159 =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0";
const SAFARI_27 =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15";

describe("distributed page fan-out", () => {
  it("flags the same-second l-theanine wave from rotating networks", () => {
    const hits = [
      hit("/supplements/l-theanine", 213541, SAFARI_27),
      hit("/supplements/l-theanine", 25697, EDGE_159),
      hit("/supplements/l-theanine", 7849, EDGE_159),
      hit("/supplements/l-theanine", 25697, CHROME_159),
      hit("/supplements/l-theanine", 20473, CHROME_159),
      hit("/supplements/l-theanine", 14061, SAFARI_27),
      hit("/supplements/l-theanine", 213541, CHROME_159),
      hit("/supplements/l-theanine", 203020, SAFARI_27),
      hit("/supplements/l-theanine", 207990, CHROME_158),
      hit("/supplements/l-theanine", 6079, CHROME_159),
    ];
    assert.equal(fanoutIndexes(hits).size, hits.length);
  });

  it("leaves a few people opening the same page in one second as people", () => {
    const hits = [
      hit("/", 7922, CHROME_159),
      hit("/", 22773, SAFARI_27),
      hit("/", 20115, CHROME_158),
    ];
    assert.equal(fanoutIndexes(hits).size, 0);
  });

  it("does not flag many hits from one network", () => {
    const hits = [
      hit("/guides", 7922, CHROME_159),
      hit("/guides", 7922, CHROME_158),
      hit("/guides", 7922, SAFARI_27),
      hit("/guides", 7922, EDGE_159),
      hit("/guides", 7922, CHROME_159),
    ];
    assert.equal(fanoutIndexes(hits).size, 0);
  });

  it("treats a fifth same-second hit as fan-out at write time", () => {
    const recent = [
      hit("/supplements/l-theanine", 213541, SAFARI_27),
      hit("/supplements/l-theanine", 25697, EDGE_159),
      hit("/supplements/l-theanine", 7849, EDGE_159),
      hit("/supplements/l-theanine", 203020, CHROME_159),
    ];
    assert.equal(
      isFanoutWithHistory(
        hit("/supplements/l-theanine", 6079, CHROME_158),
        recent,
      ),
      true,
    );
  });
});
