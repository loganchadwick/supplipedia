import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  CHECKED,
  DOUBLE,
  EXAMPLES,
  OVER,
  OVER_WITHOUT_MAGNESIUM,
  RESULTS,
  STEPS,
} from "../data/label-study.ts";

const read = (name: string) =>
  readFileSync(new URL(`../public/data/${name}`, import.meta.url), "utf8")
    .trim()
    .split("\n")
    .slice(1)
    .map((line) => line.split(","));

const over = read("label-study-over-limit.csv");
const all = read("label-study-all-products.csv");
const products = (rows: string[][]) => new Set(rows.map((r) => r[0])).size;

test("the headline numbers match the published files", () => {
  assert.equal(all.length, CHECKED);
  assert.equal(products(all), CHECKED);
  assert.equal(products(over), OVER);
  assert.equal(all.filter((r) => r[1] === "yes").length, OVER);
  assert.equal(products(over.filter((r) => Number(r[9]) >= 2)), DOUBLE);
  assert.equal(products(over.filter((r) => r[2] !== "magnesium")), OVER_WITHOUT_MAGNESIUM);
  assert.equal(Math.round(CHECKED / OVER), 12);
});

test("each nutrient's count matches the published file", () => {
  for (const r of RESULTS) {
    assert.equal(over.filter((row) => row[2] === r.key).length, r.over, r.name);
  }
  assert.equal(RESULTS.reduce((sum, r) => sum + r.over, 0), over.length);
});

test("every listed product is over its limit, and every example is listed", () => {
  for (const row of over) assert.ok(Number(row[6]) > Number(row[7]), row.join(","));
  for (const e of EXAMPLES) assert.ok(over.some((row) => row[0] === String(e.id)), e.product);
});

test("the exclusion steps add up", () => {
  const counts = STEPS.map(([, count]) => Number(count.replace(",", "")));
  const removed = counts.slice(2, -1).reduce((a, b) => a + b, 0);
  assert.equal(counts[1] - removed, counts.at(-1));
  assert.equal(counts.at(-1), CHECKED);
});
