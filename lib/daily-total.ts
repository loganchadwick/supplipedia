/**
 * The "how much are you really taking?" calculator on four supplement pages.
 * No catalog data here, so the client bundle can import it. The daily amounts
 * and limits repeat the chart on each page, and daily-total.test.ts fails if
 * the two ever disagree.
 */

export interface TotalProfile {
  label: string;
  /** Recommended daily amount, in the calculator's main unit. */
  need: number;
  /** Upper limit, where one is set. */
  limit?: number;
}

export interface TotalCalculator {
  /** Used in sentences: "Your total is 25 mg of zinc a day." */
  nutrient: string;
  heading: string;
  /** The first unit is the main one. The number converts to the main unit. */
  units: { name: string; toMain: number }[];
  /** Where to find the right number on the bottle. */
  labelTip: string;
  /** Said when the total is below the daily amount. */
  belowNote?: string;
  /** Added when the total is over the limit. */
  overNote?: string;
  /** Missing for melatonin, which has no recommended amount. */
  profiles?: TotalProfile[];
  /** Used only when there are no profiles. */
  usual?: { low: number; high: number; peak: number };
  placeholders: [string, string];
  example: TotalRow[];
}

export interface TotalRow {
  name: string;
  amount: string;
  unit: string;
  often: string;
}

export type TotalTone = "low" | "fine" | "close" | "over" | "none";

export interface TotalResult {
  tone: TotalTone;
  headline: string;
  detail: string;
}

export const FREQUENCIES: { id: string; label: string; perDay: number }[] = [
  { id: "1", label: "Once a day", perDay: 1 },
  { id: "2", label: "2 times a day", perDay: 2 },
  { id: "3", label: "3 times a day", perDay: 3 },
  { id: "4", label: "4 times a day", perDay: 4 },
  { id: "6", label: "6 times a day", perDay: 6 },
  { id: "8", label: "8 times a day", perDay: 8 },
  { id: "alternate", label: "Every other day", perDay: 1 / 2 },
  { id: "weekly", label: "Once a week", perDay: 1 / 7 },
  { id: "monthly", label: "Once a month", perDay: 12 / 365 },
];

export const TOTAL_CALCULATORS: Record<string, TotalCalculator> = {
  "vitamin-d3": {
    nutrient: "vitamin D",
    heading: "How much vitamin D are you really taking?",
    units: [
      { name: "IU", toMain: 1 },
      { name: "mcg", toMain: 40 },
    ],
    labelTip:
      "Use the vitamin D line in the Supplement Facts box. Multivitamins, calcium pills and cod liver oil often contain it too. D2 and D3 both count.",
    belowNote:
      "Food adds only about 150 to 300 IU for most adults, and sunlight adds some. A blood test can tell you if you are low. For a baby or child, ask their doctor.",
    profiles: [
      { label: "9–70 years", need: 600, limit: 4000 },
      { label: "71 and older", need: 800, limit: 4000 },
      { label: "Pregnant or breastfeeding", need: 600, limit: 4000 },
      { label: "4–8 years", need: 600, limit: 3000 },
      { label: "1–3 years", need: 600, limit: 2500 },
      { label: "7–12 months", need: 400, limit: 1500 },
      { label: "0–6 months", need: 400, limit: 1000 },
    ],
    placeholders: ["Multivitamin", "D3 pill"],
    example: [
      { name: "Multivitamin", amount: "1,000", unit: "IU", often: "1" },
      { name: "D3 pill", amount: "5,000", unit: "IU", often: "1" },
    ],
  },
  "vitamin-b12": {
    nutrient: "vitamin B12",
    heading: "How much vitamin B12 are you really taking?",
    units: [
      { name: "mcg", toMain: 1 },
      { name: "mg", toMain: 1000 },
    ],
    labelTip:
      "Use the vitamin B12 line in the Supplement Facts box. Multivitamins, B-complex pills and energy drinks often contain it too.",
    belowNote:
      "Most people who eat meat, fish, eggs or dairy get the rest from food. Vegans usually need a supplement or fortified food.",
    profiles: [
      { label: "14 and older", need: 2.4 },
      { label: "Pregnant", need: 2.6 },
      { label: "Breastfeeding", need: 2.8 },
      { label: "9–13 years", need: 1.8 },
      { label: "4–8 years", need: 1.2 },
      { label: "1–3 years", need: 0.9 },
      { label: "7–12 months", need: 0.5 },
      { label: "0–6 months", need: 0.4 },
    ],
    placeholders: ["B-complex", "B12 pill"],
    example: [
      { name: "Multivitamin", amount: "6", unit: "mcg", often: "1" },
      { name: "B12 pill", amount: "1,000", unit: "mcg", often: "1" },
    ],
  },
  zinc: {
    nutrient: "zinc",
    heading: "How much zinc are you really taking?",
    units: [{ name: "mg", toMain: 1 }],
    labelTip:
      "Use the zinc line in the Supplement Facts box. It counts the zinc itself, not the full weight of zinc gluconate or picolinate. Multivitamins and cold lozenges often contain it too.",
    belowNote:
      "Most people get the rest from food, so this does not mean you need another pill.",
    overNote:
      "Zinc lozenges for a cold go over it on purpose, but only for less than a week.",
    profiles: [
      { label: "Men, 19 and older", need: 11, limit: 40 },
      { label: "Women, 19 and older", need: 8, limit: 40 },
      { label: "Pregnant, 19 and older", need: 11, limit: 40 },
      { label: "Breastfeeding, 19 and older", need: 12, limit: 40 },
      { label: "Boys, 14–18 years", need: 11, limit: 34 },
      { label: "Girls, 14–18 years", need: 9, limit: 34 },
      { label: "9–13 years", need: 8, limit: 23 },
      { label: "4–8 years", need: 5, limit: 12 },
      { label: "1–3 years", need: 3, limit: 7 },
      { label: "7–12 months", need: 3, limit: 5 },
      { label: "0–6 months", need: 2, limit: 4 },
    ],
    placeholders: ["Multivitamin", "Zinc pill"],
    example: [
      { name: "Multivitamin", amount: "11", unit: "mg", often: "1" },
      { name: "Zinc pill", amount: "50", unit: "mg", often: "1" },
    ],
  },
  melatonin: {
    nutrient: "melatonin",
    heading: "How much melatonin are you really taking?",
    units: [
      { name: "mg", toMain: 1 },
      { name: "mcg", toMain: 0.001 },
    ],
    labelTip:
      "Count everything you take on the same day, including sleep gummies and night-time blends. This is for adults only. Gummies often contain more or less melatonin than the label says, so treat the total as an estimate.",
    usual: { low: 0.3, high: 3, peak: 4 },
    placeholders: ["Sleep gummy", "Melatonin pill"],
    example: [
      { name: "Sleep gummy", amount: "3", unit: "mg", often: "1" },
      { name: "Melatonin pill", amount: "5", unit: "mg", often: "1" },
    ],
  },
};

/** Reads "1,000", "1000", "2.5" and "0,5". Returns null if it is not an amount. */
export function parseAmount(text: string): number | null {
  const t = text.trim();
  if (/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(t)) return Number(t.replace(/,/g, ""));
  if (/^(\d+([.,]\d*)?|[.,]\d+)$/.test(t)) return Number(t.replace(",", "."));
  return null;
}

/** What one row adds per day, in the main unit. Null if it has no amount yet. */
export function rowPerDay(calc: TotalCalculator, row: TotalRow): number | null {
  const amount = parseAmount(row.amount);
  const unit = calc.units.find((u) => u.name === row.unit);
  const often = FREQUENCIES.find((f) => f.id === row.often);
  if (!amount || !unit || !often) return null;
  return amount * unit.toMain * often.perDay;
}

export function totalPerDay(calc: TotalCalculator, rows: TotalRow[]): number {
  const sum = rows.reduce((t, r) => t + (rowPerDay(calc, r) ?? 0), 0);
  // Drops floating point noise, so 0.1 + 0.2 is not over a limit of 0.3.
  return Number(sum.toPrecision(10));
}

export function formatAmount(n: number, unit: string): string {
  const digits = n >= 100 ? 0 : n >= 10 ? 1 : n >= 0.1 ? 2 : 4;
  return `${n.toLocaleString("en-US", { maximumFractionDigits: digits })} ${unit}`;
}

/** From this share of the limit, there is little room left for food. */
const CLOSE = 0.75;

export function judgeTotal(
  calc: TotalCalculator,
  total: number,
  profile?: TotalProfile,
): TotalResult {
  const unit = calc.units[0].name;
  const show = (n: number) => formatAmount(n, unit);

  if (calc.usual) {
    const { low, high, peak } = calc.usual;
    const noLimit = "There is no official upper limit for melatonin.";
    if (total > peak) {
      return {
        tone: "close",
        headline: "More than you are likely to need",
        detail: `The usual adult range is ${low} to ${show(high)}. In a 2024 analysis of 26 trials, the effect on sleep peaked at ${show(peak)} a day, so the extra is unlikely to help and may leave you groggy the next day. ${noLimit}`,
      };
    }
    if (total > high) {
      return {
        tone: "none",
        headline: "A little above the usual range",
        detail: `The usual adult range is ${low} to ${show(high)}, and many people do well at the low end. ${noLimit}`,
      };
    }
    if (total < low) {
      return {
        tone: "low",
        headline: "Below the usual range",
        detail: `The usual adult range is ${low} to ${show(high)}. ${noLimit}`,
      };
    }
    return {
      tone: "fine",
      headline: "Within the usual range",
      detail: `The usual adult range is ${low} to ${show(high)}. Most adults should start with 0.5 to 1 mg. ${noLimit}`,
    };
  }

  if (!profile) throw new Error("This calculator needs an age group");
  const { need, limit } = profile;

  if (limit !== undefined && total > limit) {
    return {
      tone: "over",
      headline: "Over the upper limit",
      detail: `The upper limit is ${show(limit)} a day, and you are ${show(total - limit)} over it before counting food. Unless a doctor told you to take this much, cut back or ask a pharmacist which bottle to drop.${calc.overNote ? ` ${calc.overNote}` : ""}`,
    };
  }
  if (limit !== undefined && total >= limit * CLOSE) {
    const room = limit - total;
    return {
      tone: "close",
      headline: room > 0 ? "Close to the upper limit" : "Right at the upper limit",
      detail: `The upper limit is ${show(limit)} a day, counting food. ${
        room > 0
          ? `That leaves ${show(room)} for food and anything else you add.`
          : "That leaves no room for food or anything else you add."
      }`,
    };
  }
  if (total < need) {
    return {
      tone: "low",
      headline: "Below the daily amount, before food",
      detail: `The recommended amount is ${show(need)} a day from food and supplements together. ${calc.belowNote}`,
    };
  }
  if (limit === undefined) {
    return {
      tone: "fine",
      headline: "You have the daily amount covered",
      detail: `The recommended amount is ${show(need)} a day. No upper limit has been set for ${calc.nutrient}, because high doses have not been shown to cause harm. Your body absorbs only a small share of a large dose.`,
    };
  }
  return {
    tone: "fine",
    headline: "Enough, and under the upper limit",
    detail: `The recommended amount is ${show(need)} a day, and the upper limit is ${show(limit)}, counting food.`,
  };
}
