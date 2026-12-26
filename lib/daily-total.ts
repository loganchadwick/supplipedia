/**
 * The "are you taking too much?" calculator on four supplement pages. It
 * answers for adults. No catalog data here, so the client bundle can import
 * it. daily-total.test.ts fails if these amounts differ from the page's chart.
 */

export interface TotalCalculator {
  nutrient: string;
  /** The first unit is the main one. The number converts to the main unit. */
  units: { name: string; toMain: number }[];
  /** At or above this, an adult has enough. */
  enough: number;
  /** The recommended amount in words. */
  needText: string;
  /** Upper limit for adults, where one is set. */
  limit?: number;
  /** Melatonin only: above this, more did not help in trials. */
  peak?: number;
  /** A headline for amounts from `from` up to, not including, `to`. */
  between?: { from: number; to: number; headline: string };
  low: string;
  fine: string;
  /** Used above `limit`, or above `peak` when there is no limit. */
  high: string;
  /** Who the answer is different for. */
  note: string;
}

export type TotalTone = "low" | "fine" | "close" | "over";

export const TOTAL_CALCULATORS: Record<string, TotalCalculator> = {
  "vitamin-d3": {
    nutrient: "vitamin D",
    units: [
      { name: "IU", toMain: 1 },
      { name: "mcg", toMain: 40 },
    ],
    enough: 600,
    needText: "Adults need 600 IU a day.",
    limit: 4000,
    low: "Food and sunlight add some. A blood test can tell you if you are low.",
    fine: "The upper limit is 4,000 IU.",
    high: "The upper limit is 4,000 IU a day. Cut back unless a doctor told you to take this much.",
    note: "After age 70, you need 800 IU. Children under 9 have a lower limit.",
  },
  "vitamin-b12": {
    nutrient: "vitamin B12",
    units: [{ name: "mcg", toMain: 1 }],
    enough: 2.4,
    needText: "Adults need 2.4 mcg a day.",
    low: "Most people who eat meat, fish, eggs or dairy get the rest from food.",
    fine: "There is no upper limit, because high doses have not been shown to cause harm.",
    high: "",
    note: "You need 2.6 mcg if you are pregnant and 2.8 mcg if you are breastfeeding.",
  },
  zinc: {
    nutrient: "zinc",
    units: [{ name: "mg", toMain: 1 }],
    enough: 8,
    needText: "Men need 11 mg a day and women need 8 mg.",
    limit: 40,
    between: { from: 8, to: 11, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 40 mg, counting food.",
    high: "The upper limit is 40 mg a day. Cut back unless a doctor told you to take this much, or you are using zinc lozenges for a few days for a cold.",
    note: "You need 11 mg if you are pregnant and 12 mg if you are breastfeeding. Children have a much lower limit.",
  },
  melatonin: {
    nutrient: "melatonin",
    units: [{ name: "mg", toMain: 1 }],
    enough: 0.3,
    needText: "The usual adult dose is 0.3 to 3 mg.",
    peak: 4,
    between: { from: 3.001, to: 4.001, headline: "That is a little more than the usual dose" },
    low: "There is no official upper limit.",
    fine: "Most adults should start with 0.5 to 1 mg. There is no official upper limit.",
    high: "In a review of 26 trials, more than 4 mg did not work better, and it can leave you groggy. There is no official upper limit.",
    note: "This is for adults only.",
  },
};

export interface TotalRow {
  amount: string;
  unit: string;
}

/** Reads "1,000", "1000", "2.5" and "0,5". Returns null if it is not an amount. */
export function parseAmount(text: string): number | null {
  const t = text.trim();
  if (/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(t)) return Number(t.replace(/,/g, ""));
  if (/^(\d+([.,]\d*)?|[.,]\d+)$/.test(t)) return Number(t.replace(",", "."));
  return null;
}

export function totalPerDay(calc: TotalCalculator, rows: TotalRow[]): number {
  const sum = rows.reduce((total, row) => {
    const unit = calc.units.find((u) => u.name === row.unit) ?? calc.units[0];
    return total + (parseAmount(row.amount) ?? 0) * unit.toMain;
  }, 0);
  // Drops floating point noise, so 0.1 + 0.2 is not more than 0.3.
  return Number(sum.toPrecision(10));
}

export function formatAmount(n: number, unit: string): string {
  return `${n.toLocaleString("en-US", { maximumFractionDigits: n >= 100 ? 0 : 2 })} ${unit}`;
}

/** From this share of the limit, there is little room left for food. */
const CLOSE = 0.75;

export function judgeTotal(
  calc: TotalCalculator,
  total: number,
): { tone: TotalTone; headline: string; detail: string } {
  const { limit, peak } = calc;
  if (limit !== undefined && total > limit) {
    return { tone: "over", headline: "That is too much", detail: calc.high };
  }
  if (peak !== undefined && total > peak) {
    return {
      tone: "close",
      headline: "That is more than you are likely to need",
      detail: `${calc.needText} ${calc.high}`,
    };
  }
  if (limit !== undefined && total >= limit * CLOSE) {
    return {
      tone: "close",
      headline: total === limit ? "That is right at the limit" : "That is close to the limit",
      detail: `${calc.needText} ${calc.fine}`,
    };
  }
  if (total < calc.enough) {
    return {
      tone: "low",
      headline: peak === undefined ? "That is less than you need in a day" : "That is a very small dose",
      detail: `${calc.needText} ${calc.low}`,
    };
  }
  const { between } = calc;
  const special = between && total >= between.from && total < between.to;
  return {
    tone: "fine",
    headline: special
      ? between.headline
      : peak !== undefined
        ? "That is a normal dose"
        : limit === undefined
          ? "That is plenty"
          : "That is enough, and not too much",
    detail: `${calc.needText} ${calc.fine}`,
  };
}
