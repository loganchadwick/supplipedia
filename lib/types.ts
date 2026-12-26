export type Evidence = "strong" | "moderate" | "limited" | "weak";

export type Severity = "avoid" | "caution" | "timing" | "synergy" | "info";

export type Timing =
  | "morning"
  | "evening"
  | "with-meal"
  | "empty-stomach"
  | "anytime"
  | "split";

export type FoodRule = "required" | "better" | "either" | "empty";

/** Canonical nutrient keys used for dose summation against upper limits. */
export type NutrientKey =
  | "vitamin-a-retinol"
  | "beta-carotene"
  | "vitamin-d"
  | "vitamin-e"
  | "vitamin-k"
  | "vitamin-c"
  | "thiamin"
  | "riboflavin"
  | "niacin"
  | "vitamin-b6"
  | "folate"
  | "vitamin-b12"
  | "biotin"
  | "pantothenic-acid"
  | "choline"
  | "calcium"
  | "iron"
  | "magnesium"
  | "zinc"
  | "copper"
  | "manganese"
  | "selenium"
  | "iodine"
  | "chromium"
  | "molybdenum"
  | "potassium"
  | "phosphorus"
  | "caffeine"
  | "epa-dha"
  | "melatonin";

export interface Citation {
  label: string;
  url: string;
  /** Short note on what this source supports. */
  supports?: string;
}

export interface Form {
  name: string;
  note: string;
  /** Relative, not absolute: "best", "good", "poor", "avoid". */
  rating: "best" | "good" | "fine" | "poor" | "avoid";
}

export interface DoseRange {
  low: number;
  high: number;
  unit: string;
  /** What the typical effective dose is, used to prefill the checker. */
  typical: number;
  note?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface DailyAmount {
  question: string;
  /** Written to be quoted on its own. */
  answer: string;
  table: { headers: string[]; rows: string[][] };
  /** Explains how the chart relates to the supplement dose on the page. */
  note: string;
}

export interface Supplement {
  slug: string;
  name: string;
  aka?: string[];
  category: Category;
  /** One sentence, plain language, for cards and search results. */
  summary: string;
  /** Honest verdict: who should actually bother. */
  verdict: string;
  evidence: Evidence;
  /** What the evidence actually shows, 2-4 sentences. */
  evidenceNote: string;
  /** Sourced adverse effects and reasons to skip. Omit rather than invent. */
  sideEffects?: string;
  /** Extra questions. The page also builds FAQs from the fields above. */
  faqs?: Faq[];
  /** ISO date (YYYY-MM-DD) if this entry was editorially checked on its own. */
  reviewed?: string;
  /** Slugs to link before same-category neighbours. */
  related?: string[];
  /** Title and description for search results, for pages with known searches. */
  search?: { title: string; description: string };
  /** Direct answer to "how much per day?", shown first on the page. */
  daily?: DailyAmount;
  dose: DoseRange;
  timing: Timing;
  timingNote: string;
  food: FoodRule;
  fatSoluble?: boolean;
  forms?: Form[];
  /**
   * Nutrient contribution per unit of the user's entered dose.
   * For a single nutrient this is usually { key: 1 } meaning 1 unit of
   * entered dose = 1 unit of that nutrient.
   */
  contributes?: Partial<Record<NutrientKey, number>>;
  /** Fixed contribution regardless of entered dose (blends, multivitamins). */
  fixedContribution?: Partial<Record<NutrientKey, number>>;
  /** Flags for rule matching: "antiplatelet", "serotonergic", etc. */
  flags?: string[];
  citations: Citation[];
  /** Affiliate programs worth linking for this item. */
  buyKeys?: string[];
  longform?: string[];
}

export type Category =
  | "vitamin"
  | "mineral"
  | "omega"
  | "amino-acid"
  | "herb"
  | "performance"
  | "sleep"
  | "joint"
  | "gut"
  | "other";

export interface InteractionRule {
  id: string;
  /** Matches when every group has at least one member in the stack. */
  a: string[];
  b: string[];
  severity: Severity;
  title: string;
  detail: string;
  action: string;
  citations?: Citation[];
  /** Shown on supplement entries, but not used by the interaction checker. */
  entryOnly?: boolean;
}

export interface MedicationRule {
  id: string;
  medication: string;
  /** Supplement slugs or flags (prefixed "flag:") that conflict. */
  conflicts: string[];
  severity: Severity;
  title: string;
  detail: string;
  action: string;
}

export interface Medication {
  slug: string;
  name: string;
  aka?: string[];
  note: string;
}

export interface NutrientLimit {
  key: NutrientKey;
  name: string;
  unit: string;
  /** Tolerable Upper Intake Level for adults, where one is set. */
  ul?: number;
  /** What the UL actually guards against. */
  ulNote?: string;
  /** Typical adult daily requirement, for context. */
  rda?: number;
  source?: Citation;
}

/* ---------- engine output ---------- */

export interface StackItem {
  slug: string;
  dose: number;
}

export interface Finding {
  id: string;
  severity: Severity;
  /** Overrides the default badge text for this severity. */
  badge?: string;
  title: string;
  detail: string;
  action: string;
  /** Slugs involved, for highlighting rows. */
  involved: string[];
  citations?: Citation[];
}

export interface NutrientTotal {
  key: NutrientKey;
  name: string;
  unit: string;
  total: number;
  ul?: number;
  rda?: number;
  percentOfUl?: number;
  sources: { slug: string; name: string; amount: number }[];
  status: "ok" | "near-limit" | "over-limit";
}

export interface ScheduleSlot {
  id: string;
  label: string;
  when: string;
  items: { slug: string; name: string; dose: string; why: string }[];
}

export interface StackReport {
  findings: Finding[];
  nutrients: NutrientTotal[];
  schedule: ScheduleSlot[];
  counts: Record<Severity, number>;
}

export interface GuideSection {
  heading: string;
  /** Paragraphs may contain internal links as [label](/path). */
  paragraphs: string[];
  /** Optional chart, shown after the paragraphs. Cells are plain text. */
  table?: { headers: string[]; rows: string[][] };
}

/** Comparison, goal, and question pages. Not supplements, and not in the checker. */
export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** One direct answer, written to be quoted. */
  summary: string;
  verdict: string;
  evidence: Evidence;
  /** ISO date (YYYY-MM-DD). */
  reviewed: string;
  sections: GuideSection[];
  faqs: Faq[];
  citations: Citation[];
  relatedSupplements: string[];
  relatedGuides: string[];
}

/**
 * Review of one branded product, from its label and published research only.
 * Nobody here has used or lab-tested the product, and pages must not imply it.
 */
export interface Review extends Omit<Guide, "relatedGuides"> {
  /** Product name as sold. */
  product: string;
  company: string;
  /** Short facts from the label and the seller's page, as [name, value]. */
  facts: [string, string][];
  /** What the evidence grade refers to. */
  gradeFor: string;
}
