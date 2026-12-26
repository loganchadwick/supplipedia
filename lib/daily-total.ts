/**
 * The "are you taking too much?" calculator on the vitamin, mineral and
 * melatonin pages. It answers for adults. No catalog data here, so the client
 * bundle can import it. The amounts are the US ones from the NIH fact sheet
 * cited on each page, and daily-total.test.ts checks them against
 * data/nutrients.ts and the pages' charts.
 */

export interface TotalCalculator {
  nutrient: string;
  /** The first unit is the main one. The number converts to the main unit. */
  units: { name: string; toMain: number }[];
  /** At or above this, an adult has enough. Zero if the answer is never "low". */
  enough: number;
  /** The recommended amount in words. */
  needText: string;
  /** Upper limit for adults, where one is set. */
  limit?: number;
  /** The limit counts supplements but not food. */
  supplementOnly?: boolean;
  /** Amounts under the limit that still deserve a warning. */
  watch?: { from: number; headline: string; text: string };
  /** Melatonin only: above this, more did not help in trials. */
  peak?: number;
  /** A headline for amounts from `from` up to, not including, `to`. */
  between?: { from: number; to: number; headline: string };
  /** Replaces the usual headline for a total that is fine, or over the limit. */
  fineHeadline?: string;
  overHeadline?: string;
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
  folate: {
    nutrient: "folate",
    units: [
      { name: "mcg DFE", toMain: 1 },
      { name: "mcg folic acid", toMain: 1.7 },
    ],
    enough: 400,
    needText: "Adults need 400 mcg DFE a day, which is about 240 mcg of folic acid.",
    limit: 1700,
    low: "Most people get the rest from food, because flour has folic acid added.",
    fine: "The upper limit is 1,000 mcg of folic acid, or about 1,700 mcg DFE.",
    high: "The upper limit is 1,000 mcg of folic acid a day, or about 1,700 mcg DFE. More can hide a B12 deficiency. Cut back unless a doctor told you to take this much.",
    note: "If you could become pregnant, take 400 mcg of folic acid a day. You need 600 mcg DFE if you are pregnant and 500 mcg DFE if you are breastfeeding.",
  },
  "vitamin-c": {
    nutrient: "vitamin C",
    units: [{ name: "mg", toMain: 1 }],
    enough: 75,
    needText: "Men need 90 mg a day and women need 75 mg.",
    limit: 2000,
    between: { from: 75, to: 90, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 2,000 mg, counting food.",
    high: "The upper limit is 2,000 mg a day. More can cause diarrhea and stomach cramps. Cut back unless a doctor told you to take this much.",
    note: "Smokers need 35 mg more. You need 85 mg if you are pregnant and 120 mg if you are breastfeeding.",
  },
  "vitamin-e": {
    nutrient: "vitamin E",
    units: [
      { name: "mg", toMain: 1 },
      { name: "IU", toMain: 0.67 },
    ],
    enough: 15,
    needText: "Adults need 15 mg a day.",
    limit: 1000,
    supplementOnly: true,
    watch: {
      from: 180,
      headline: "That is far more than you need",
      text: "In a large trial, men who took 400 IU a day had more prostate cancer. The official upper limit is higher, at 1,000 mg from supplements.",
    },
    low: "Most people do not need a supplement to make up the rest.",
    fine: "The upper limit is 1,000 mg from supplements, but much smaller doses have been linked to harm.",
    high: "The upper limit is 1,000 mg a day from supplements. High doses can cause bleeding. Cut back unless a doctor told you to take this much.",
    note: "You need 19 mg if you are breastfeeding. Ask your doctor before taking vitamin E with a blood thinner.",
  },
  "vitamin-a": {
    nutrient: "vitamin A",
    units: [
      { name: "mcg", toMain: 1 },
      { name: "IU", toMain: 0.3 },
    ],
    enough: 700,
    needText: "Men need 900 mcg a day and women need 700 mcg.",
    limit: 3000,
    between: { from: 700, to: 900, headline: "That is enough for women, but a little low for men" },
    overHeadline: "That is too much, unless it is beta-carotene",
    low: "Most people get the rest from food.",
    fine: "The upper limit is 3,000 mcg of retinol, counting food. Beta-carotene does not count toward it.",
    high: "The upper limit is 3,000 mcg of retinol a day. Labels also call it retinyl palmitate or retinyl acetate. Cut back unless a doctor told you to take this much.",
    note: "Too much retinol in pregnancy can cause birth defects, so ask your doctor before taking any. Smokers should not take beta-carotene.",
  },
  "vitamin-b6": {
    nutrient: "vitamin B6",
    units: [{ name: "mg", toMain: 1 }],
    enough: 1.3,
    needText: "Most adults need 1.3 mg a day.",
    limit: 100,
    watch: {
      from: 12.001,
      headline: "That is far more than you need",
      text: "The US upper limit is 100 mg, but Europe sets it at 12 mg because high doses over a long time can damage nerves.",
    },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 100 mg in the US and 12 mg in Europe.",
    high: "The US upper limit is 100 mg a day. High doses over a long time can damage nerves. Cut back unless a doctor told you to take this much.",
    note: "After age 50, men need 1.7 mg and women need 1.5 mg. You need 1.9 mg if you are pregnant and 2 mg if you are breastfeeding.",
  },
  "vitamin-k2": {
    nutrient: "vitamin K",
    units: [{ name: "mcg", toMain: 1 }],
    enough: 90,
    needText: "Men need 120 mcg of vitamin K a day and women need 90 mcg, counting K1 from vegetables.",
    between: { from: 90, to: 120, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food. There is no official amount for K2 alone.",
    fine: "There is no official amount for K2 alone, and no upper limit has been set.",
    high: "",
    note: "Do not take vitamin K with warfarin unless your doctor is managing the dose.",
  },
  niacin: {
    nutrient: "niacin",
    units: [{ name: "mg", toMain: 1 }],
    enough: 14,
    needText: "Men need 16 mg a day and women need 14 mg.",
    limit: 35,
    supplementOnly: true,
    between: { from: 14, to: 16, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 35 mg from supplements. Food does not count toward it.",
    high: "The upper limit is 35 mg a day from supplements, because more can make your skin flush. Very high doses can harm the liver. Cut back unless a doctor told you to take this much.",
    note: "You need 18 mg if you are pregnant and 17 mg if you are breastfeeding.",
  },
  biotin: {
    nutrient: "biotin",
    units: [
      { name: "mcg", toMain: 1 },
      { name: "mg", toMain: 1000 },
    ],
    enough: 30,
    needText: "Adults need 30 mcg a day.",
    watch: {
      from: 5000,
      headline: "That is enough to throw off blood tests",
      text: "Doses this high can make heart and thyroid tests wrong. Tell your doctor you take it before any blood test. No upper limit has been set.",
    },
    low: "Most people get the rest from food.",
    fine: "No upper limit has been set, but high doses can make some blood tests wrong.",
    high: "",
    note: "You need 35 mcg if you are breastfeeding.",
  },
  "pantothenic-acid": {
    nutrient: "pantothenic acid",
    units: [{ name: "mg", toMain: 1 }],
    enough: 5,
    needText: "Adults need 5 mg a day.",
    low: "Most people get the rest from food.",
    fine: "No upper limit has been set, but very large doses, such as 10,000 mg, can cause diarrhea.",
    high: "",
    note: "You need 6 mg if you are pregnant and 7 mg if you are breastfeeding.",
  },
  "magnesium-glycinate": {
    nutrient: "magnesium",
    units: [{ name: "mg", toMain: 1 }],
    enough: 0,
    needText: "Adults need 310 to 420 mg a day, counting food.",
    limit: 350,
    supplementOnly: true,
    fineHeadline: "That is within the limit for supplements",
    overHeadline: "That is over the limit for supplements",
    low: "",
    fine: "The upper limit from supplements is 350 mg. Food does not count toward it.",
    high: "The upper limit is 350 mg a day from supplements, because more can cause diarrhea. Food does not count toward it. Cut back unless a doctor told you to take this much.",
    note: "Use the magnesium amount in the Supplement Facts box, not the weight of the magnesium glycinate. Ask your doctor first if you have kidney disease.",
  },
  iron: {
    nutrient: "iron",
    units: [{ name: "mg", toMain: 1 }],
    enough: 8,
    needText: "Women need 18 mg a day up to age 50. Men and older women need 8 mg.",
    limit: 45,
    between: { from: 8, to: 18, headline: "That is enough for men and for women over 50, but low for younger women" },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 45 mg, counting food. Iron builds up in the body, so take it only if a blood test shows you are low.",
    high: "The upper limit is 45 mg a day. Doctors often prescribe more to treat low iron. Cut back if yours did not.",
    note: "You need 27 mg if you are pregnant and 9 mg if you are breastfeeding. Keep iron pills away from children, because an overdose can kill them.",
  },
  calcium: {
    nutrient: "calcium",
    units: [{ name: "mg", toMain: 1 }],
    enough: 1000,
    needText: "Most adults need 1,000 mg a day, counting food.",
    limit: 2500,
    watch: {
      from: 1000,
      headline: "That may be too much once you count food",
      text: "Food already gives most adults 800 to 1,100 mg. The upper limit is 2,500 mg, or 2,000 mg after age 50.",
    },
    low: "Food already gives most adults 800 to 1,100 mg, so you may not need more.",
    fine: "",
    high: "The upper limit is 2,500 mg a day, or 2,000 mg after age 50. Cut back unless a doctor told you to take this much.",
    note: "Women over 50 and everyone over 70 need 1,200 mg.",
  },
  selenium: {
    nutrient: "selenium",
    units: [{ name: "mcg", toMain: 1 }],
    enough: 55,
    needText: "Adults need 55 mcg a day.",
    limit: 400,
    low: "Most people get more than enough from food.",
    fine: "The upper limit is 400 mcg, counting food. Most people already get enough from food.",
    high: "The upper limit is 400 mcg a day. More can cause hair loss and nerve damage. Cut back unless a doctor told you to take this much.",
    note: "You need 60 mcg if you are pregnant and 70 mcg if you are breastfeeding.",
  },
  iodine: {
    nutrient: "iodine",
    units: [{ name: "mcg", toMain: 1 }],
    enough: 150,
    needText: "Adults need 150 mcg a day.",
    limit: 1100,
    low: "Iodized salt, dairy, eggs and fish usually supply the rest.",
    fine: "The upper limit is 1,100 mcg, counting food.",
    high: "The upper limit is 1,100 mcg a day. More can make your thyroid work too fast or too slowly. Cut back unless a doctor told you to take this much.",
    note: "You need 220 mcg if you are pregnant and 290 mcg if you are breastfeeding. Ask your doctor first if you have a thyroid problem.",
  },
  copper: {
    nutrient: "copper",
    units: [
      { name: "mg", toMain: 1 },
      { name: "mcg", toMain: 0.001 },
    ],
    enough: 0.9,
    needText: "Adults need 0.9 mg a day.",
    limit: 10,
    low: "Most people get the rest from food.",
    fine: "The upper limit is 10 mg, counting food.",
    high: "The upper limit is 10 mg a day. More can damage your liver. Cut back unless a doctor told you to take this much.",
    note: "You need 1 mg if you are pregnant and 1.3 mg if you are breastfeeding.",
  },
  chromium: {
    nutrient: "chromium",
    units: [{ name: "mcg", toMain: 1 }],
    enough: 25,
    needText: "Men need 35 mcg a day and women need 25 mcg.",
    between: { from: 25, to: 35, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food.",
    fine: "No upper limit has been set. Taking more has not been shown to do much.",
    high: "",
    note: "After age 50, men need 30 mcg and women need 20 mcg. Ask your doctor first if you have kidney or liver disease.",
  },
  manganese: {
    nutrient: "manganese",
    units: [{ name: "mg", toMain: 1 }],
    enough: 1.8,
    needText: "Men need 2.3 mg a day and women need 1.8 mg.",
    limit: 11,
    between: { from: 1.8, to: 2.3, headline: "That is enough for women, but a little low for men" },
    low: "Most people get the rest from food.",
    fine: "The upper limit is 11 mg, counting food.",
    high: "The upper limit is 11 mg a day. Too much can harm the brain and nerves. Cut back unless a doctor told you to take this much.",
    note: "You need 2 mg if you are pregnant and 2.6 mg if you are breastfeeding. Do not take it if you have liver disease, unless your doctor says so.",
  },
  boron: {
    nutrient: "boron",
    units: [{ name: "mg", toMain: 1 }],
    enough: 0,
    needText: "There is no official daily amount for boron, because nobody has shown that people need it.",
    limit: 20,
    fineHeadline: "That is under the limit",
    low: "",
    fine: "The upper limit is 20 mg a day.",
    high: "The upper limit is 20 mg a day. Cut back unless a doctor told you to take this much.",
    note: "This is for adults only.",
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
    return { tone: "over", headline: calc.overHeadline ?? "That is too much", detail: calc.high };
  }
  if (peak !== undefined && total > peak) {
    return {
      tone: "close",
      headline: "That is more than you are likely to need",
      detail: `${calc.needText} ${calc.high}`,
    };
  }
  if (calc.watch && total >= calc.watch.from) {
    return {
      tone: "close",
      headline: calc.watch.headline,
      detail: `${calc.needText} ${calc.watch.text}`,
    };
  }
  if (limit !== undefined && !calc.supplementOnly && total >= limit * CLOSE) {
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
  const usual =
    peak !== undefined
      ? "That is a normal dose"
      : limit === undefined
        ? "That is plenty"
        : "That is enough, and not too much";
  return {
    tone: "fine",
    headline: special ? between.headline : (calc.fineHeadline ?? usual),
    detail: `${calc.needText} ${calc.fine}`,
  };
}
