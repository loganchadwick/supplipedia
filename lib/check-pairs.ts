/**
 * The checking logic, with no catalog data in it, so the client bundle only
 * carries what the page passes in.
 */
import type { InteractionRule, Severity } from "./types.ts";

export const SEVERITY_ORDER: Severity[] = [
  "avoid",
  "caution",
  "timing",
  "info",
  "synergy",
];

/** A rule whose `a` and `b` hold slugs only, with every flag expanded. */
export type SlugRule = InteractionRule;

/** True when the rule is about these two different supplements, in either order. */
export function ruleCovers(rule: SlugRule, x: string, y: string): boolean {
  if (x === y) return false;
  return (
    (rule.a.includes(x) && rule.b.includes(y)) ||
    (rule.a.includes(y) && rule.b.includes(x))
  );
}

export interface CheckFinding {
  rule: SlugRule;
  /** Chosen supplements that this rule covers. */
  involved: string[];
}

export interface CheckResult {
  findings: CheckFinding[];
  /** Pairs with no rule. Unknown, which is not the same as safe. */
  unlisted: [string, string][];
  pairCount: number;
}

export function checkPairs(rules: SlugRule[], slugs: string[]): CheckResult {
  const chosen = [...new Set(slugs)];
  const involved = new Map<SlugRule, Set<string>>();
  const unlisted: [string, string][] = [];
  let pairCount = 0;

  chosen.forEach((x, i) => {
    for (const y of chosen.slice(i + 1)) {
      pairCount += 1;
      const hits = rules.filter((r) => ruleCovers(r, x, y));
      if (!hits.length) unlisted.push([x, y]);
      for (const rule of hits) {
        const set = involved.get(rule) ?? new Set<string>();
        set.add(x).add(y);
        involved.set(rule, set);
      }
    }
  });

  const findings = [...involved]
    .map(([rule, set]) => ({ rule, involved: [...set] }))
    .sort(
      (p, q) =>
        SEVERITY_ORDER.indexOf(p.rule.severity) -
          SEVERITY_ORDER.indexOf(q.rule.severity) ||
        rules.indexOf(p.rule) - rules.indexOf(q.rule),
    );

  return { findings, unlisted, pairCount };
}

/** Reads `#s=iron,calcium`, and the `?s=iron:18,calcium:500` form of old links. */
export function parseSelection(location: string, known: Set<string>): string[] {
  const match = /[#?&]s=([^&#]*)/.exec(location);
  if (!match) return [];
  const slugs = match[1]
    .replace(/%2C/gi, ",")
    .replace(/%3A/gi, ":")
    .split(",")
    .map((chunk) => chunk.split(":")[0])
    .filter((slug) => known.has(slug));
  return [...new Set(slugs)];
}
