import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BY_SLUG } from "../data/supplements.ts";
import {
  formatAmount,
  judgeTotal,
  parseAmount,
  TOTAL_CALCULATORS,
  totalPerDay,
  type TotalRow,
} from "./daily-total.ts";

const row = (amount: string, unit: string, often = "1"): TotalRow => ({
  name: "",
  amount,
  unit,
  often,
});
const D = TOTAL_CALCULATORS["vitamin-d3"];
const B12 = TOTAL_CALCULATORS["vitamin-b12"];
const ZINC = TOTAL_CALCULATORS.zinc;
const MELATONIN = TOTAL_CALCULATORS.melatonin;
const tone = (calc: typeof D, total: number) =>
  judgeTotal(calc, total, calc.profiles?.[0]).tone;

describe("calculator amounts", () => {
  it("match the chart on the same page", () => {
    for (const [slug, calc] of Object.entries(TOTAL_CALCULATORS)) {
      const rows = BY_SLUG[slug].daily!.table.rows;
      const unit = calc.units[0].name;
      // The zinc chart puts both sexes in one row: "11 mg (men), 8 mg (women)".
      const SPLIT = /^(Men|Women|Boys|Girls), (.+)$/;
      const covered = new Set<string>();
      for (const p of calc.profiles ?? []) {
        const split = p.label.match(SPLIT);
        const age = split ? split[2] : p.label;
        const chart = rows.find((r) => r[0] === age);
        assert.ok(chart, `${slug}: ${p.label} is not in the chart`);
        covered.add(age);
        const need = formatAmount(p.need, unit);
        const expected = split ? `${need} (${split[1].toLowerCase()})` : need;
        assert.ok(
          split ? chart[1].includes(expected) : chart[1].split(" (")[0] === expected,
          `${slug}: ${p.label} needs ${chart[1]}`,
        );
        assert.equal(p.limit && formatAmount(p.limit, unit), chart[2], `${slug}: ${p.label}`);
      }
      if (calc.profiles) assert.equal(covered.size, rows.length, slug);
    }
  });

  it("use the melatonin range on the page", () => {
    const { low, high } = BY_SLUG.melatonin.dose;
    assert.equal(MELATONIN.usual?.low, low);
    assert.equal(MELATONIN.usual?.high, high);
    assert.match(BY_SLUG.melatonin.daily!.answer, /peaked at 4 mg a day/);
  });
});

describe("parseAmount", () => {
  it("reads the ways people type a number", () => {
    assert.equal(parseAmount("1,000"), 1000);
    assert.equal(parseAmount(" 50000 "), 50000);
    assert.equal(parseAmount("50,000"), 50000);
    assert.equal(parseAmount("2.5"), 2.5);
    assert.equal(parseAmount("0,5"), 0.5);
    assert.equal(parseAmount(".5"), 0.5);
  });
  it("rejects anything else", () => {
    for (const t of ["", "-5", "10 mg", "1e9", "abc", "."]) assert.equal(parseAmount(t), null, t);
  });
});

describe("totalPerDay", () => {
  it("adds different units and schedules", () => {
    assert.equal(totalPerDay(D, [row("25", "mcg"), row("1,000", "IU", "2")]), 3000);
    assert.equal(totalPerDay(D, [row("7,000", "IU", "weekly")]), 1000);
    assert.equal(totalPerDay(B12, [row("1", "mg"), row("6", "mcg")]), 1006);
    assert.equal(totalPerDay(MELATONIN, [row("300", "mcg")]), 0.3);
    assert.equal(totalPerDay(ZINC, [row("30", "mg", "alternate"), row("", "mg")]), 15);
  });
});

describe("judgeTotal", () => {
  it("warns only above the limit", () => {
    assert.equal(tone(D, 4001), "over");
    assert.equal(tone(D, 4000), "close");
    assert.equal(tone(D, 2999), "fine");
    assert.equal(tone(D, 600), "fine");
    assert.equal(tone(D, 599), "low");
    assert.equal(tone(ZINC, 61), "over");
  });
  it("never reports a limit where none is set", () => {
    for (const n of [1, 1000, 100000]) assert.notEqual(tone(B12, n), "over");
    for (const n of [0.1, 0.3, 3.5, 8, 60]) {
      const r = judgeTotal(MELATONIN, n);
      assert.notEqual(r.tone, "over");
      assert.match(r.detail, /no official upper limit/);
    }
    assert.equal(judgeTotal(MELATONIN, 0.3).tone, "fine");
  });
});
