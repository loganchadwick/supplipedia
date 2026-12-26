import { GUIDES } from "@/data/guides";
import { REVIEWS } from "@/data/reviews";
import { SUPPLEMENTS, BY_SLUG } from "@/data/supplements";
import {
  MEDICATION_RULES,
  MEDICATIONS,
} from "@/data/interactions";
import { ruleCovers } from "@/lib/check-pairs";
import { SLUG_RULES } from "@/lib/checker";
import type { Severity, Supplement } from "@/lib/types";


function matches(sup: Supplement, token: string): boolean {
  if (token.startsWith("flag:")) return (sup.flags ?? []).includes(token.slice(5));
  return sup.slug === token;
}

export interface RelatedInteraction {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  action: string;
  /** The other supplements this rule pairs it with. */
  partners: { slug: string; name: string }[];
}

export interface RelatedMedication {
  id: string;
  severity: Severity;
  medication: string;
  title: string;
  detail: string;
  action: string;
}

const SEV_RANK: Record<Severity, number> = {
  avoid: 0,
  caution: 1,
  timing: 2,
  synergy: 3,
  info: 4,
};

/** Every supplement-to-supplement rule that can involve this supplement. */
export function interactionsFor(slug: string): RelatedInteraction[] {
  const sup = BY_SLUG[slug];
  if (!sup) return [];
  const out: RelatedInteraction[] = [];

  for (const rule of SLUG_RULES) {
    const partners = SUPPLEMENTS.filter((other) =>
      ruleCovers(rule, slug, other.slug),
    ).map((p) => ({ slug: p.slug, name: p.name }));

    if (!partners.length) continue;
    if (out.some((o) => o.id === rule.id)) continue;

    out.push({
      id: rule.id,
      severity: rule.severity,
      title: rule.title,
      detail: rule.detail,
      action: rule.action,
      partners,
    });
  }

  return out.sort((a, b) => SEV_RANK[a.severity] - SEV_RANK[b.severity]);
}

/** Every medication rule that can involve this supplement. */
export function medicationsFor(slug: string): RelatedMedication[] {
  const sup = BY_SLUG[slug];
  if (!sup) return [];
  return MEDICATION_RULES.filter((r) =>
    r.conflicts.some((t) => matches(sup, t))
  )
    .map((r) => ({
      id: r.id,
      severity: r.severity,
      medication:
        MEDICATIONS.find((m) => m.slug === r.medication)?.name ?? r.medication,
      title: r.title,
      detail: r.detail,
      action: r.action,
    }))
    .sort((a, b) => SEV_RANK[a.severity] - SEV_RANK[b.severity]);
}

/** Same-category entries, for onward navigation. */
export function siblingsOf(slug: string, limit = 4) {
  const sup = BY_SLUG[slug];
  if (!sup) return [];
  return SUPPLEMENTS.filter(
    (s) => s.slug !== slug && s.category === sup.category
  ).slice(0, limit);
}

/**
 * Explicit `related` slugs first, then same-category neighbours.
 * Skips any slug that is not a real entry.
 */
export function linkedSupplements(slug: string, limit = 4): Supplement[] {
  const sup = BY_SLUG[slug];
  if (!sup) return [];
  const explicit = (sup.related ?? [])
    .map((s) => BY_SLUG[s])
    .filter((s): s is Supplement => Boolean(s));
  const rest = SUPPLEMENTS.filter(
    (s) =>
      s.slug !== slug &&
      s.category === sup.category &&
      !explicit.some((e) => e.slug === s.slug),
  );
  return [...explicit, ...rest].slice(0, limit);
}

/** Guides that name this supplement. Public pages only. */
export function guidesForSupplement(slug: string) {
  return GUIDES.filter((g) => g.relatedSupplements.includes(slug));
}

/** Brand reviews that name this supplement. */
export function reviewsForSupplement(slug: string) {
  return REVIEWS.filter((r) => r.relatedSupplements.includes(slug));
}
