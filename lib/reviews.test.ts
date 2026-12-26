import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GUIDES } from "../data/guides.ts";
import { REVIEWS } from "../data/reviews.ts";
import { BY_SLUG } from "../data/supplements.ts";

describe("brand reviews", () => {
  const paths = new Set([
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...REVIEWS.map((r) => `/reviews/${r.slug}`),
    ...Object.keys(BY_SLUG).map((s) => `/supplements/${s}`),
  ]);

  for (const r of REVIEWS) {
    it(`${r.slug} has sources, working links and a title that fits`, () => {
      assert.ok(r.citations.some((c) => c.url.includes("pubmed")), "no study cited");
      assert.ok(r.citations.some((c) => !c.url.includes("pubmed")), "no product source");
      assert.equal(new Set(r.citations.map((c) => c.url)).size, r.citations.length);
      assert.ok(r.metaTitle.length <= 48, `title is ${r.metaTitle.length} characters`);
      assert.ok(r.description.length <= 160, `description is ${r.description.length}`);
      for (const s of r.relatedSupplements) assert.ok(BY_SLUG[s], s);
      for (const p of r.sections.flatMap((s) => s.paragraphs)) {
        for (const [, href] of p.matchAll(/\]\((\/[^)]+)\)/g)) assert.ok(paths.has(href), href);
      }
    });
  }
});
