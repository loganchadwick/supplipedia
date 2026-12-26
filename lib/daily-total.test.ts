import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LIMIT_BY_KEY } from "../data/nutrients.ts";
import { BY_SLUG } from "../data/supplements.ts";
import type { NutrientKey } from "./types.ts";
import { formatAmount, judgeTotal, parseAmount, TOTAL_CALCULATORS, totalPerDay } from "./daily-total.ts";

const D = TOTAL_CALCULATORS["vitamin-d3"];
const B12 = TOTAL_CALCULATORS["vitamin-b12"];
const ZINC = TOTAL_CALCULATORS.zinc;
const MELATONIN = TOTAL_CALCULATORS.melatonin;
const chart = (slug: string, age: string) =>
  BY_SLUG[slug].daily!.table.rows.find((r) => r[0] === age);

describe("calculator amounts", () => {
  it("match the chart on the same page", () => {
    assert.deepEqual(chart("vitamin-d3", "19–70 years"), ["19–70 years", "600 IU (15 mcg)", "4,000 IU"]);
    assert.equal(chart("vitamin-d3", "71 and older")?.[1], "800 IU (20 mcg)");
    assert.deepEqual([D.enough, D.limit], [600, 4000]);

    assert.equal(chart("vitamin-b12", "14 and older")?.[1], "2.4 mcg");
    assert.equal(chart("vitamin-b12", "Pregnant")?.[1], "2.6 mcg");
    assert.equal(chart("vitamin-b12", "Breastfeeding")?.[1], "2.8 mcg");
    assert.deepEqual([B12.enough, B12.limit], [2.4, undefined]);

    assert.deepEqual(chart("zinc", "19 and older"), ["19 and older", "11 mg (men), 8 mg (women)", "40 mg"]);
    assert.equal(chart("zinc", "Pregnant, 19 and older")?.[1], "11 mg");
    assert.equal(chart("zinc", "Breastfeeding, 19 and older")?.[1], "12 mg");
    assert.deepEqual([ZINC.enough, ZINC.limit], [8, 40]);

    const { low, high } = BY_SLUG.melatonin.dose;
    assert.equal(MELATONIN.enough, low);
    assert.equal(MELATONIN.needText, `The usual adult dose is ${low} to ${high} mg.`);
    assert.match(BY_SLUG.melatonin.daily!.answer, /peaked at 4 mg a day/);
  });
});

describe("every calculator", () => {
  // These are in other units, or are not in data/nutrients.ts.
  const LIMITS: Record<string, number> = { folate: 1700, boron: 20 };

  for (const [slug, calc] of Object.entries(TOTAL_CALCULATORS)) {
    it(`${slug} uses the site's limit and says it in words`, () => {
      const sup = BY_SLUG[slug];
      const key = Object.keys(sup.contributes ?? {})[0] as NutrientKey | undefined;
      assert.equal(calc.limit, LIMITS[slug] ?? (key && LIMIT_BY_KEY[key].ul));
      if (calc.limit === undefined) return;
      const words = formatAmount(calc.limit, calc.units[0].name);
      assert.ok(calc.high.includes(words), `${slug}: ${words}`);
      assert.equal(judgeTotal(calc, calc.limit * 1.001).tone, "over");
      assert.notEqual(judgeTotal(calc, calc.limit).tone, "over");
    });

    it(`${slug} has words for every amount`, () => {
      const top = (calc.limit ?? 5000) * 2;
      for (let n = top / 2000; n <= top; n += top / 2000) {
        const { headline, detail } = judgeTotal(calc, n);
        assert.ok(headline);
        assert.doesNotMatch(detail, /undefined|^\s*$|\s$/, `${slug} at ${n}`);
      }
    });
  }

  it("covers every vitamin and mineral page with an official amount", () => {
    // Potassium pills hold 99 mg at most, and the two mixes have no one dose.
    const skipped = new Set(["potassium", "multivitamin", "b-complex"]);
    for (const sup of Object.values(BY_SLUG)) {
      if (sup.category !== "vitamin" && sup.category !== "mineral") continue;
      assert.equal(sup.slug in TOTAL_CALCULATORS, !skipped.has(sup.slug), sup.slug);
    }
  });
});

describe("parseAmount", () => {
  it("reads the ways people type a number", () => {
    assert.equal(parseAmount("1,000"), 1000);
    assert.equal(parseAmount(" 50000 "), 50000);
    assert.equal(parseAmount("2.5"), 2.5);
    assert.equal(parseAmount("0,5"), 0.5);
    assert.equal(parseAmount(".5"), 0.5);
  });
  it("rejects anything else", () => {
    for (const t of ["", "-5", "10 mg", "1e9", "abc", "."]) assert.equal(parseAmount(t), null, t);
  });
});

describe("judgeTotal", () => {
  const tone = (calc: typeof D, total: number) => judgeTotal(calc, total).tone;

  it("adds amounts in different units", () => {
    const rows = [{ amount: "25", unit: "mcg" }, { amount: "2,000", unit: "IU" }, { amount: "", unit: "IU" }];
    assert.equal(totalPerDay(D, rows), 3000);
  });
  it("warns only above the limit", () => {
    assert.equal(tone(D, 4001), "over");
    assert.equal(tone(D, 4000), "close");
    assert.equal(tone(D, 2999), "fine");
    assert.equal(tone(D, 599), "low");
    assert.equal(tone(ZINC, 41), "over");
  });
  it("does not tell men that 9 mg of zinc is enough", () => {
    assert.match(judgeTotal(ZINC, 9).headline, /low for men/);
    assert.match(judgeTotal(ZINC, 11).headline, /enough, and not too much/);
  });
  it("calls melatonin normal only within the usual range", () => {
    assert.match(judgeTotal(MELATONIN, 3).headline, /normal dose/);
    assert.match(judgeTotal(MELATONIN, 4).headline, /more than the usual/);
  });
  it("handles labels with two units", () => {
    const one = (calc: typeof D, amount: string, unit: string) =>
      tone(calc, totalPerDay(calc, [{ amount, unit }]));
    const { folate, biotin } = TOTAL_CALCULATORS;
    assert.equal(one(folate, "1000", "mcg folic acid"), "close");
    assert.equal(one(folate, "1001", "mcg folic acid"), "over");
    assert.equal(one(folate, "400", "mcg folic acid"), "fine");
    assert.equal(one(TOTAL_CALCULATORS["vitamin-a"], "10,000", "IU"), "close");
    assert.equal(one(TOTAL_CALCULATORS["vitamin-a"], "25,000", "IU"), "over");
    assert.equal(one(TOTAL_CALCULATORS["vitamin-e"], "400", "IU"), "close");
    assert.equal(one(biotin, "10", "mg"), "close");
    assert.equal(one(TOTAL_CALCULATORS.copper, "900", "mcg"), "fine");
  });
  it("leaves out food when the limit covers supplements only", () => {
    const mg = TOTAL_CALCULATORS["magnesium-glycinate"];
    assert.equal(tone(mg, 50), "fine");
    assert.equal(tone(mg, 350), "fine");
    assert.equal(tone(mg, 351), "over");
    assert.equal(tone(TOTAL_CALCULATORS.niacin, 35), "fine");
  });
  it("never reports a limit where none is set", () => {
    assert.equal(tone(B12, 5000), "fine");
    for (const n of [0.1, 0.3, 3.5, 8, 60]) {
      const result = judgeTotal(MELATONIN, n);
      assert.notEqual(result.tone, "over");
      assert.match(result.detail, /no official upper limit/);
    }
  });
});
