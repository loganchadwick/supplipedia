import { INTERACTION_RULES } from "../data/interactions.ts";
import { BY_SLUG, SUPPLEMENTS } from "../data/supplements.ts";
import type { SlugRule } from "./check-pairs.ts";

export const CHECKER_PATH = "/supplement-interaction-checker";

/** Editorial date of the pair list. Not a clinical review. */
export const CHECKER_REVIEWED = "2026-12-23";

/** Everyday names for entries whose title names one form of the supplement. */
const DISPLAY_NAMES: Record<string, string> = {
  "magnesium-glycinate": "Magnesium",
  "vitamin-d3": "Vitamin D",
  curcumin: "Turmeric / curcumin",
  creatine: "Creatine",
};

const EXTRA_SEARCH_TERMS: Record<string, string[]> = {
  "magnesium-glycinate": ["Magnesium citrate", "Magnesium oxide"],
};

export function checkerName(slug: string): string {
  return DISPLAY_NAMES[slug] ?? BY_SLUG[slug]?.name ?? slug;
}

export interface CheckerOption {
  slug: string;
  name: string;
  /** Other names people search for. */
  terms: string[];
}

export const CHECKER_OPTIONS: CheckerOption[] = SUPPLEMENTS.map((s) => ({
  slug: s.slug,
  name: checkerName(s.slug),
  terms: [s.name, ...(s.aka ?? []), ...(EXTRA_SEARCH_TERMS[s.slug] ?? [])],
})).sort((a, b) => a.name.localeCompare(b.name));

/** Turns "flag:x" tokens into the slugs that carry the flag. */
function expand(tokens: string[]): string[] {
  const slugs = tokens.flatMap((token) =>
    token.startsWith("flag:")
      ? SUPPLEMENTS.filter((s) => s.flags?.includes(token.slice(5))).map(
          (s) => s.slug,
        )
      : [token],
  );
  return [...new Set(slugs)];
}

/** Every supplement-to-supplement rule, for the entry pages. */
export const SLUG_RULES: SlugRule[] = INTERACTION_RULES.map((r) => ({
  ...r,
  a: expand(r.a),
  b: expand(r.b),
}));

/** The rules the checker uses. Each one has a source. */
export const CHECKER_RULES: SlugRule[] = SLUG_RULES.filter((r) => !r.entryOnly);
