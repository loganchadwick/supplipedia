import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { INTERACTION_RULES } from "../data/interactions.ts";
import { BY_SLUG } from "../data/supplements.ts";
import { checkPairs, parseSelection } from "./check-pairs.ts";
import { CHECKER_OPTIONS, CHECKER_RULES } from "./checker.ts";

const check = (...slugs: string[]) => checkPairs(CHECKER_RULES, slugs);
const worst = (...slugs: string[]) => check(...slugs).findings[0]?.rule.severity;
const known = new Set(CHECKER_OPTIONS.map((o) => o.slug));

describe("checker rules", () => {
  it("name only supplements that exist", () => {
    for (const rule of INTERACTION_RULES) {
      for (const token of [...rule.a, ...rule.b]) {
        if (!token.startsWith("flag:")) assert.ok(BY_SLUG[token], `${rule.id}: ${token}`);
      }
    }
  });

  it("each have a source and at least one pair", () => {
    for (const rule of CHECKER_RULES) {
      assert.ok(rule.citations?.length, `${rule.id} has no source`);
      assert.ok(
        rule.a.some((x) => rule.b.some((y) => x !== y)),
        `${rule.id} can never match`,
      );
    }
  });

  it("never call a pair fine when another rule warns about it", () => {
    for (const x of known) {
      for (const y of known) {
        if (x >= y) continue;
        const found = new Set(check(x, y).findings.map((f) => f.rule.severity));
        assert.ok(!(found.has("synergy") && found.size > 1), `${x} + ${y}`);
      }
    }
  });

  it("agree with the chart in the supplements-not-to-take-together guide", () => {
    assert.equal(worst("calcium", "iron"), "timing");
    assert.equal(worst("calcium", "zinc"), "timing");
    assert.equal(worst("iron", "zinc"), "timing");
    assert.equal(worst("st-johns-wort", "5-htp"), "avoid");
    assert.equal(worst("ashwagandha", "kava"), "avoid");
    assert.equal(worst("melatonin", "valerian"), "caution");
    assert.equal(worst("vitamin-d3", "magnesium-glycinate"), "synergy");
    assert.equal(worst("vitamin-d3", "calcium"), "synergy");
    assert.equal(worst("vitamin-c", "iron"), "synergy");
    assert.equal(worst("vitamin-c", "vitamin-b12"), "synergy");
    assert.equal(worst("magnesium-glycinate", "zinc"), "synergy");
  });
});

describe("checkPairs", () => {
  it("reports a pair with no rule as unlisted", () => {
    const result = check("collagen-peptides", "probiotics");
    assert.deepEqual(result.findings, []);
    assert.deepEqual(result.unlisted, [["collagen-peptides", "probiotics"]]);
  });

  it("accounts for every pair in a longer list", () => {
    const result = check("iron", "calcium", "probiotics");
    assert.equal(result.pairCount, 3);
    assert.equal(result.unlisted.length, 2);
    assert.deepEqual(result.findings.map((f) => f.involved), [["iron", "calcium"]]);
  });

  it("gives the same answer in either order and ignores repeats", () => {
    assert.equal(worst("kava", "ashwagandha"), worst("ashwagandha", "kava"));
    assert.equal(check("iron", "iron").pairCount, 0);
  });
});

describe("parseSelection", () => {
  it("reads new links, old links with doses, and encoded commas", () => {
    assert.deepEqual(parseSelection("#s=iron,calcium", known), ["iron", "calcium"]);
    assert.deepEqual(parseSelection("?s=iron:18,calcium:500&m=statin", known), ["iron", "calcium"]);
    assert.deepEqual(parseSelection("?s=iron%3A18%2Ccalcium%3A500", known), ["iron", "calcium"]);
  });

  it("drops unknown and repeated names", () => {
    assert.deepEqual(parseSelection("#s=iron,nope,iron,constructor", known), ["iron"]);
    assert.deepEqual(parseSelection("", known), []);
  });
});
