import type { NutrientLimit, NutrientKey } from "@/lib/types";

const ODS = (slug: string, label: string): NutrientLimit["source"] => ({
  label,
  url: `https://ods.od.nih.gov/factsheets/${slug}-HealthProfessional/`,
  supports: "Upper intake level and adult requirement",
});

/**
 * Tolerable Upper Intake Levels (UL) for adults 19+, from the Food and
 * Nutrition Board / NIH Office of Dietary Supplements. A UL is the highest
 * daily intake likely to pose no risk — it is not a target, and exceeding it
 * briefly is usually not an emergency. Where no UL is set, that generally
 * means there is not enough data, not that any amount is safe.
 */
export const NUTRIENT_LIMITS: NutrientLimit[] = [
  {
    key: "vitamin-a-retinol",
    name: "Vitamin A (preformed / retinol)",
    unit: "mcg RAE",
    ul: 3000,
    rda: 900,
    ulNote:
      "Liver toxicity and, in pregnancy, birth defects. Applies to retinol and retinyl esters only — not to beta-carotene.",
    source: ODS("VitaminA", "NIH ODS — Vitamin A"),
  },
  {
    key: "beta-carotene",
    name: "Beta-carotene",
    unit: "mg",
    ulNote:
      "No UL set, but supplemental beta-carotene raised lung cancer rates in smokers and asbestos-exposed workers in two large trials.",
    source: ODS("VitaminA", "NIH ODS — Vitamin A"),
  },
  {
    key: "vitamin-d",
    name: "Vitamin D",
    unit: "IU",
    ul: 4000,
    rda: 600,
    ulNote:
      "Hypercalcaemia. Higher doses are used clinically with blood monitoring, but 4,000 IU/day is the no-monitoring ceiling.",
    source: ODS("VitaminD", "NIH ODS — Vitamin D"),
  },
  {
    key: "vitamin-e",
    name: "Vitamin E",
    unit: "mg",
    ul: 1000,
    rda: 15,
    ulNote:
      "Bleeding risk. 1,000 mg is roughly 1,500 IU natural / 1,100 IU synthetic.",
    source: ODS("VitaminE", "NIH ODS — Vitamin E"),
  },
  {
    key: "vitamin-k",
    name: "Vitamin K",
    unit: "mcg",
    rda: 110,
    ulNote:
      "No UL set. The real issue is not toxicity but interference with warfarin.",
    source: ODS("VitaminK", "NIH ODS — Vitamin K"),
  },
  {
    key: "vitamin-c",
    name: "Vitamin C",
    unit: "mg",
    ul: 2000,
    rda: 90,
    ulNote: "Diarrhoea and GI upset; kidney stone risk in susceptible people.",
    source: ODS("VitaminC", "NIH ODS — Vitamin C"),
  },
  {
    key: "thiamin",
    name: "Thiamin (B1)",
    unit: "mg",
    rda: 1.2,
    ulNote: "No UL set; excess is excreted.",
    source: ODS("Thiamin", "NIH ODS — Thiamin"),
  },
  {
    key: "riboflavin",
    name: "Riboflavin (B2)",
    unit: "mg",
    rda: 1.3,
    ulNote: "No UL set. Turns urine bright yellow, which is harmless.",
    source: ODS("Riboflavin", "NIH ODS — Riboflavin"),
  },
  {
    key: "niacin",
    name: "Niacin (B3)",
    unit: "mg",
    ul: 35,
    rda: 16,
    ulNote:
      "Flushing, and at gram doses liver injury. The 35 mg UL applies to supplemental nicotinic acid, not niacin from food.",
    source: ODS("Niacin", "NIH ODS — Niacin"),
  },
  {
    key: "vitamin-b6",
    name: "Vitamin B6",
    unit: "mg",
    ul: 100,
    rda: 1.3,
    ulNote:
      "Peripheral nerve damage, which can be irreversible. Cases are reported well below 100 mg with long-term use.",
    source: ODS("VitaminB6", "NIH ODS — Vitamin B6"),
  },
  {
    key: "folate",
    name: "Folate (supplemental folic acid)",
    unit: "mcg",
    ul: 1000,
    rda: 400,
    ulNote:
      "Masks B12 deficiency, letting nerve damage progress undetected. Applies to folic acid from supplements and fortified food.",
    source: ODS("Folate", "NIH ODS — Folate"),
  },
  {
    key: "vitamin-b12",
    name: "Vitamin B12",
    unit: "mcg",
    rda: 2.4,
    ulNote: "No UL set; absorption is self-limiting at high oral doses.",
    source: ODS("VitaminB12", "NIH ODS — Vitamin B12"),
  },
  {
    key: "biotin",
    name: "Biotin (B7)",
    unit: "mcg",
    rda: 30,
    ulNote:
      "No UL set, but doses above ~5,000 mcg distort troponin, thyroid and other immunoassays — which has caused missed heart attacks.",
    source: ODS("Biotin", "NIH ODS — Biotin"),
  },
  {
    key: "pantothenic-acid",
    name: "Pantothenic acid (B5)",
    unit: "mg",
    rda: 5,
    ulNote: "No UL set.",
    source: ODS("PantothenicAcid", "NIH ODS — Pantothenic Acid"),
  },
  {
    key: "choline",
    name: "Choline",
    unit: "mg",
    ul: 3500,
    rda: 500,
    ulNote: "Fishy body odour, low blood pressure, sweating.",
    source: ODS("Choline", "NIH ODS — Choline"),
  },
  {
    key: "calcium",
    name: "Calcium",
    unit: "mg",
    ul: 2500,
    rda: 1000,
    ulNote:
      "Kidney stones and possibly vascular calcification. UL drops to 2,000 mg at age 51+.",
    source: ODS("Calcium", "NIH ODS — Calcium"),
  },
  {
    key: "iron",
    name: "Iron",
    unit: "mg",
    ul: 45,
    rda: 8,
    ulNote:
      "GI distress. Iron is genuinely dangerous in overdose and should not be supplemented without a measured deficiency.",
    source: ODS("Iron", "NIH ODS — Iron"),
  },
  {
    key: "magnesium",
    name: "Magnesium (supplemental)",
    unit: "mg",
    ul: 350,
    rda: 400,
    ulNote:
      "Diarrhoea only. This UL applies to supplements alone, not food, and the RDA is deliberately higher than the UL for that reason.",
    source: ODS("Magnesium", "NIH ODS — Magnesium"),
  },
  {
    key: "zinc",
    name: "Zinc",
    unit: "mg",
    ul: 40,
    rda: 11,
    ulNote:
      "Copper deficiency, which can cause anaemia and nerve damage over months.",
    source: ODS("Zinc", "NIH ODS — Zinc"),
  },
  {
    key: "copper",
    name: "Copper",
    unit: "mg",
    ul: 10,
    rda: 0.9,
    ulNote: "Liver damage.",
    source: ODS("Copper", "NIH ODS — Copper"),
  },
  {
    key: "manganese",
    name: "Manganese",
    unit: "mg",
    ul: 11,
    rda: 2.3,
    ulNote: "Neurological effects.",
    source: ODS("Manganese", "NIH ODS — Manganese"),
  },
  {
    key: "selenium",
    name: "Selenium",
    unit: "mcg",
    ul: 400,
    rda: 55,
    ulNote: "Hair and nail loss, garlic breath, nerve damage.",
    source: ODS("Selenium", "NIH ODS — Selenium"),
  },
  {
    key: "iodine",
    name: "Iodine",
    unit: "mcg",
    ul: 1100,
    rda: 150,
    ulNote:
      "Thyroid dysfunction — both over- and underactive, which is why kelp is a common cause of thyroid trouble.",
    source: ODS("Iodine", "NIH ODS — Iodine"),
  },
  {
    key: "chromium",
    name: "Chromium",
    unit: "mcg",
    rda: 35,
    ulNote: "No UL set.",
    source: ODS("Chromium", "NIH ODS — Chromium"),
  },
  {
    key: "molybdenum",
    name: "Molybdenum",
    unit: "mcg",
    ul: 2000,
    rda: 45,
    source: ODS("Molybdenum", "NIH ODS — Molybdenum"),
  },
  {
    key: "potassium",
    name: "Potassium (supplemental)",
    unit: "mg",
    rda: 3400,
    ulNote:
      "No UL set, but supplemental potassium is capped at 99 mg per tablet in the US because higher doses can cause dangerous heart rhythms in anyone with reduced kidney function.",
    source: ODS("Potassium", "NIH ODS — Potassium"),
  },
  {
    key: "phosphorus",
    name: "Phosphorus",
    unit: "mg",
    ul: 4000,
    rda: 700,
    source: ODS("Phosphorus", "NIH ODS — Phosphorus"),
  },
  {
    key: "caffeine",
    name: "Caffeine",
    unit: "mg",
    ul: 400,
    ulNote:
      "The FDA's general guidance for healthy adults, not a formal UL. Single doses above 200 mg are where side effects cluster.",
    source: {
      label: "FDA — Spilling the Beans: How Much Caffeine is Too Much",
      url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
      supports: "400 mg/day general guidance for healthy adults",
    },
  },
  {
    key: "epa-dha",
    name: "EPA + DHA",
    unit: "mg",
    ulNote:
      "No UL set. The EFSA considers up to 5,000 mg/day of combined EPA and DHA safe; above ~3,000 mg bleeding time lengthens measurably.",
    source: ODS("Omega3FattyAcids", "NIH ODS — Omega-3 Fatty Acids"),
  },
  {
    key: "melatonin",
    name: "Melatonin",
    unit: "mg",
    ulNote:
      "No UL set. Effective doses for sleep onset are 0.5–3 mg; the 5–10 mg products are above the dose used in most positive trials.",
    source: {
      label: "NCCIH — Melatonin: What You Need To Know",
      url: "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know",
      supports: "Dosing and safety overview",
    },
  },
];

export const LIMIT_BY_KEY: Record<NutrientKey, NutrientLimit> =
  Object.fromEntries(NUTRIENT_LIMITS.map((n) => [n.key, n])) as Record<
    NutrientKey,
    NutrientLimit
  >;
