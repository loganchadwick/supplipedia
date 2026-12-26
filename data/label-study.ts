/**
 * Results of the supplement label study, counted from the NIH Dietary
 * Supplement Label Database file dated January 2026. The product lists behind
 * these numbers are public/data/label-study-*.csv, and
 * lib/label-study.test.ts fails if the two disagree.
 */
import type { Citation, Faq } from "@/lib/types";

export const STUDY_PATH = "/supplement-label-study";
export const STUDY_DATE = "2026-12-26";
export const STUDY_TITLE = "1 in 12 vitamin and mineral supplements goes over the official daily limit";
export const STUDY_DESCRIPTION =
  "We checked 10,025 U.S. supplement labels. At the smallest daily dose on the label, 848 go over the official adult limit for a vitamin or mineral.";

export const CHECKED = 10025;
export const OVER = 848;
/** Products at twice a limit or more. */
export const DOUBLE = 160;
/** Over a limit for something other than magnesium. */
export const OVER_WITHOUT_MAGNESIUM = 587;
/** The total if niacinamide counted toward the niacin limit. */
export const OVER_WITH_NIACINAMIDE = 1269;

export interface NutrientResult {
  /** The name used in the CSV file. */
  key: string;
  name: string;
  limit: string;
  over: number;
  checked: number;
  slug?: string;
}

export const RESULTS: NutrientResult[] = [
  { key: "niacin (nicotinic acid)", name: "Niacin (nicotinic acid form)", limit: "35 mg", over: 30, checked: 162, slug: "niacin" },
  { key: "vitamin d", name: "Vitamin D", limit: "4,000 IU (100 mcg)", over: 311, checked: 3049, slug: "vitamin-d3" },
  { key: "magnesium", name: "Magnesium", limit: "350 mg", over: 288, checked: 2889, slug: "magnesium-glycinate" },
  { key: "zinc", name: "Zinc", limit: "40 mg", over: 99, checked: 2873, slug: "zinc" },
  { key: "iron", name: "Iron", limit: "45 mg", over: 33, checked: 1292, slug: "iron" },
  { key: "vitamin a", name: "Vitamin A (retinol forms)", limit: "3,000 mcg", over: 18, checked: 761, slug: "vitamin-a" },
  { key: "manganese", name: "Manganese", limit: "11 mg", over: 32, checked: 1356, slug: "manganese" },
  { key: "iodine", name: "Iodine", limit: "1,100 mcg", over: 17, checked: 1167, slug: "iodine" },
  { key: "vitamin b6", name: "Vitamin B6", limit: "100 mg", over: 34, checked: 2987, slug: "vitamin-b6" },
  { key: "vitamin c", name: "Vitamin C", limit: "2,000 mg", over: 20, checked: 3766, slug: "vitamin-c" },
  { key: "folic acid", name: "Folic acid", limit: "1,000 mcg", over: 3, checked: 1352, slug: "folate" },
  { key: "calcium", name: "Calcium", limit: "2,500 mg", over: 1, checked: 3205, slug: "calcium" },
];

export interface LabelExample {
  id: number;
  product: string;
  daily: string;
  limit: string;
  labelSays: string;
}

/** Each one was read against the photo of its label in the NIH database. */
export const EXAMPLES: LabelExample[] = [
  {
    id: 310790,
    product: "Priority One Sun-D3 50,000",
    daily: "50,000 IU of vitamin D",
    limit: "4,000 IU",
    labelSays: "One capsule daily. Suggests blood tests above 2,000 IU a day. Sold for professional use.",
  },
  {
    id: 304521,
    product: "Terry Naturally Tri-Iodine 25 mg",
    daily: "25,000 mcg of iodine",
    limit: "1,100 mcg",
    labelSays: "One capsule daily. Says to consult a practitioner for long-term use.",
  },
  {
    id: 303205,
    product: "NaturesPlus Vitamin B6 500 mg",
    daily: "500 mg of vitamin B6",
    limit: "100 mg",
    labelSays: "One tablet daily. Says not to take more without asking a physician.",
  },
  {
    id: 309683,
    product: "Geri-Care Ferric X-150",
    daily: "150 mg of iron",
    limit: "45 mg",
    labelSays: "One capsule daily. Says anemia should be treated under a physician.",
  },
  {
    id: 334878,
    product: "Nutricost Vitamin A 25,000 IU",
    daily: "7,500 mcg of retinol",
    limit: "3,000 mcg",
    labelSays: "One softgel daily. Says it is not for long-term use without medical supervision.",
  },
  {
    id: 308439,
    product: "Swanson Magnesium Citrate Powder",
    daily: "630 mg of magnesium",
    limit: "350 mg",
    labelSays: "One scoop. Says to ask a healthcare provider if you take medicine or have a condition.",
  },
  {
    id: 317362,
    product: "Bronson Basics Zinc 50 mg",
    daily: "50 mg of zinc",
    limit: "40 mg",
    labelSays: "One tablet daily. Says to ask a professional if you take medicine or have a condition.",
  },
];

export const labelUrl = (id: number) => `https://dsld.od.nih.gov/label/${id}`;

/** How 46,704 labels became 10,025 products. */
export const STEPS: [string, string][] = [
  ["Labels added from 2023 to 2025 and listed as on the market", "46,704"],
  ["Products left after merging sizes, flavors and repeat labels", "31,904"],
  ["Removed: no usable amount of a nutrient with an adult limit", "20,829"],
  ["Removed: made for children", "467"],
  ["Removed: made for pregnancy or breastfeeding", "235"],
  ["Removed: not meant to be taken every day", "194"],
  ["Removed: cleanses and other short-term products", "154"],
  ["Products checked", "10,025"],
];

export const STUDY_FAQS: Faq[] = [
  {
    question: "Is it dangerous to go over the limit?",
    answer:
      "Not always. The limit is the highest daily amount that is likely to be safe for almost everyone. The risk grows as you go further over it and the longer you do it. Doctors sometimes prescribe more for a good reason.",
  },
  {
    question: "Is it legal to sell a supplement that goes over the limit?",
    answer:
      "Yes. The FDA says no law or regulation limits the serving size of a supplement, and the company decides how much of each ingredient to put in.",
  },
  {
    question: "How do I check my own supplements?",
    answer:
      "Find the amount per serving in the Supplement Facts box and multiply it by the servings you take in a day. Add up every product that contains the same nutrient, then compare the total with the limit in the table on this page.",
  },
];

export const STUDY_SOURCES: Citation[] = [
  {
    label: "NIH Dietary Supplement Label Database",
    url: "https://dsld.od.nih.gov/",
    supports: "Every label in the study. The data is in the public domain.",
  },
  {
    label: "NIH Office of Dietary Supplements: Vitamin D",
    url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
    supports: "Adult limit of 4,000 IU (100 mcg) a day, and the harms of too much",
  },
  {
    label: "NIH Office of Dietary Supplements: Magnesium",
    url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    supports: "Limit of 350 mg a day, which counts supplements and medicines but not food",
  },
  {
    label: "NIH Office of Dietary Supplements: Niacin",
    url: "https://ods.od.nih.gov/factsheets/Niacin-HealthProfessional/",
    supports: "Limit of 35 mg a day, and the different effects of nicotinic acid and niacinamide",
  },
  {
    label: "NIH Office of Dietary Supplements: fact sheets for every nutrient",
    url: "https://ods.od.nih.gov/factsheets/list-all/",
    supports: "The other adult limits in the table",
  },
  {
    label: "FDA: Questions and Answers on Dietary Supplements",
    url: "https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements",
    supports: "No law limits serving size, and the FDA does not approve supplements before they are sold",
  },
];
