import { BY_SLUG } from "@/data/supplements";
import { LIMIT_BY_KEY } from "@/data/nutrients";
import {
  INTERACTION_RULES,
  MEDICATION_RULES,
  MEDICATIONS,
} from "@/data/interactions";
import type {
  Finding,
  NutrientKey,
  NutrientTotal,
  ScheduleSlot,
  Severity,
  StackItem,
  StackReport,
  Supplement,
} from "@/lib/types";

const SEVERITY_ORDER: Record<Severity, number> = {
  avoid: 0,
  caution: 1,
  timing: 2,
  synergy: 3,
  info: 4,
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  avoid: "Do not combine",
  caution: "Caution",
  timing: "Timing",
  synergy: "Works together",
  info: "Note",
};

/** Does this supplement satisfy a token, which is a slug or "flag:x"? */
function matches(sup: Supplement, token: string): boolean {
  if (token.startsWith("flag:")) {
    return (sup.flags ?? []).includes(token.slice(5));
  }
  return sup.slug === token;
}

function membersMatching(stack: Supplement[], tokens: string[]): Supplement[] {
  return stack.filter((s) => tokens.some((t) => matches(s, t)));
}

/* ------------------------------------------------------------------ */
/* Nutrient totals                                                      */
/* ------------------------------------------------------------------ */

function nutrientTotals(items: StackItem[]): NutrientTotal[] {
  const acc = new Map<
    NutrientKey,
    { total: number; sources: { slug: string; name: string; amount: number }[] }
  >();

  const add = (key: NutrientKey, amount: number, sup: Supplement) => {
    if (!amount) return;
    const entry = acc.get(key) ?? { total: 0, sources: [] };
    entry.total += amount;
    const existing = entry.sources.find((s) => s.slug === sup.slug);
    if (existing) existing.amount += amount;
    else entry.sources.push({ slug: sup.slug, name: sup.name, amount });
    acc.set(key, entry);
  };

  for (const item of items) {
    const sup = BY_SLUG[item.slug];
    if (!sup) continue;

    if (sup.contributes) {
      for (const [key, factor] of Object.entries(sup.contributes)) {
        add(key as NutrientKey, item.dose * (factor ?? 0), sup);
      }
    }
    if (sup.fixedContribution) {
      for (const [key, amount] of Object.entries(sup.fixedContribution)) {
        // Scaled by servings entered.
        add(key as NutrientKey, (amount ?? 0) * (item.dose || 1), sup);
      }
    }
  }

  const out: NutrientTotal[] = [];
  for (const [key, { total, sources }] of acc) {
    const limit = LIMIT_BY_KEY[key];
    if (!limit) continue;
    const percentOfUl = limit.ul ? (total / limit.ul) * 100 : undefined;
    let status: NutrientTotal["status"] = "ok";
    if (percentOfUl !== undefined) {
      if (percentOfUl > 100) status = "over-limit";
      else if (percentOfUl >= 80) status = "near-limit";
    }
    out.push({
      key,
      name: limit.name,
      unit: limit.unit,
      total: Math.round(total * 100) / 100,
      ul: limit.ul,
      rda: limit.rda,
      percentOfUl: percentOfUl ? Math.round(percentOfUl) : undefined,
      sources,
      status,
    });
  }

  // Over-limit first, then near-limit, then by how many sources contribute.
  const rank = { "over-limit": 0, "near-limit": 1, ok: 2 } as const;
  return out.sort(
    (a, b) =>
      rank[a.status] - rank[b.status] ||
      b.sources.length - a.sources.length ||
      a.name.localeCompare(b.name)
  );
}

/* ------------------------------------------------------------------ */
/* Schedule                                                             */
/* ------------------------------------------------------------------ */

const SLOT_DEFS = [
  { id: "waking", label: "On waking", when: "Empty stomach, 30 min before food" },
  { id: "breakfast", label: "With breakfast", when: "Needs food — ideally containing fat" },
  { id: "preworkout", label: "Before training", when: "60–90 minutes before" },
  { id: "dinner", label: "With your evening meal", when: "Needs food" },
  { id: "bedtime", label: "Before bed", when: "30–60 minutes before sleep" },
  { id: "separate", label: "Keep apart from everything", when: "2 hours after, or 4 hours before, anything else" },
] as const;

function slotFor(sup: Supplement, stack: Supplement[]): string {
  const has = (token: string) =>
    stack.some((s) =>
      token.startsWith("flag:")
        ? (s.flags ?? []).includes(token.slice(5))
        : s.slug === token
    );

  if ((sup.flags ?? []).includes("absorption-blocker")) return "separate";
  if (sup.slug === "iron") return "waking";
  if (sup.slug === "alpha-lipoic-acid") return "waking";
  if (sup.slug === "calcium") return "dinner";

  // Zinc moves to the evening meal when iron or calcium needs the morning —
  // including iron or calcium hidden inside a multivitamin.
  if (sup.slug === "zinc") {
    return has("flag:contains-iron") || has("flag:contains-calcium")
      ? "dinner"
      : "breakfast";
  }

  if ((sup.flags ?? []).includes("performance") && sup.timing === "morning") {
    return "preworkout";
  }

  switch (sup.timing) {
    case "morning":
      return sup.food === "empty" ? "waking" : "breakfast";
    case "evening":
      return sup.slug === "melatonin" || (sup.flags ?? []).includes("sedative")
        ? "bedtime"
        : "dinner";
    case "with-meal":
      return "breakfast";
    case "empty-stomach":
      return "waking";
    case "split":
      return "breakfast";
    case "anytime":
    default:
      return sup.food === "required" || sup.food === "better"
        ? "breakfast"
        : "breakfast";
  }
}

function whyForSlot(sup: Supplement, slot: string): string {
  if (slot === "separate") return "Binds other supplements — keep it isolated";
  if (sup.fatSoluble) return "Fat-soluble — absorption roughly doubles with a meal";
  if (sup.slug === "iron") return "Best absorbed fasted; keep coffee and calcium 2 h away";
  if (sup.slug === "zinc") return "With food to avoid nausea, and away from iron and calcium";
  if (sup.slug === "calcium") return "Away from iron, zinc and thyroid medication";
  if (slot === "bedtime") return sup.timingNote.split(".")[0];
  if (slot === "preworkout") return sup.timingNote.split(".")[0];
  return sup.timingNote.split(".")[0];
}

function buildSchedule(items: StackItem[]): ScheduleSlot[] {
  const stack = items.map((i) => BY_SLUG[i.slug]).filter(Boolean);
  const bySlot = new Map<string, ScheduleSlot["items"]>();

  for (const item of items) {
    const sup = BY_SLUG[item.slug];
    if (!sup) continue;
    const slot = slotFor(sup, stack);
    const list = bySlot.get(slot) ?? [];

    // Split-dose items are shown once, as a divided dose, rather than as two
    // separate rows — which previously put calcium in the same slot twice.
    const splits = sup.timing === "split" && slot !== "separate";
    const half = Math.round((item.dose / 2) * 100) / 100;

    list.push({
      slug: sup.slug,
      name: sup.name,
      dose: splits
        ? `${half} ${sup.dose.unit} × 2`
        : `${item.dose} ${sup.dose.unit}`,
      why: splits
        ? `Split across two meals — ${whyForSlot(sup, slot).toLowerCase()}`
        : whyForSlot(sup, slot),
    });
    bySlot.set(slot, list);
  }

  return SLOT_DEFS.filter((d) => (bySlot.get(d.id) ?? []).length > 0).map(
    (d) => ({
      id: d.id,
      label: d.label,
      when: d.when,
      items: bySlot.get(d.id) ?? [],
    })
  );
}

/* ------------------------------------------------------------------ */
/* Findings                                                             */
/* ------------------------------------------------------------------ */

function interactionFindings(stack: Supplement[]): Finding[] {
  const findings: Finding[] = [];

  for (const rule of INTERACTION_RULES) {
    const aHits = membersMatching(stack, rule.a);
    const bHits = membersMatching(stack, rule.b);
    if (!aHits.length || !bHits.length) continue;

    // A pair rule needs two distinct products. One product matching both
    // sides — a multivitamin holding both calcium and iron, say — is a
    // formulation question, not something the user can re-time.
    const involved = Array.from(
      new Set([...aHits, ...bHits].map((s) => s.slug))
    );
    if (involved.length < 2) continue;

    findings.push({
      id: rule.id,
      severity: rule.severity,
      title: rule.title,
      detail: rule.detail,
      action: rule.action,
      involved,
      citations: rule.citations,
    });
  }

  return findings;
}

function medicationFindings(
  stack: Supplement[],
  medSlugs: string[]
): Finding[] {
  const findings: Finding[] = [];
  for (const rule of MEDICATION_RULES) {
    if (!medSlugs.includes(rule.medication)) continue;
    const hits = membersMatching(stack, rule.conflicts);
    if (!hits.length) continue;
    const med = MEDICATIONS.find((m) => m.slug === rule.medication);
    findings.push({
      id: `med-${rule.id}`,
      severity: rule.severity,
      title: `${rule.title}${med ? ` — ${med.name}` : ""}`,
      detail: rule.detail,
      action: rule.action,
      involved: hits.map((h) => h.slug),
    });
  }
  return findings;
}

function doseFindings(items: StackItem[]): Finding[] {
  const findings: Finding[] = [];
  for (const item of items) {
    const sup = BY_SLUG[item.slug];
    if (!sup) continue;
    if (item.dose > sup.dose.high) {
      findings.push({
        id: `dose-high-${sup.slug}`,
        severity: "caution",
        title: `${sup.name} dose is above the usual range`,
        detail: `You entered ${item.dose} ${sup.dose.unit}. The commonly used range is ${sup.dose.low}–${sup.dose.high} ${sup.dose.unit}.${sup.dose.note ? ` ${sup.dose.note}.` : ""}`,
        action: `Check your label — this may be a per-bottle or per-compound figure rather than the elemental or active amount.`,
        involved: [sup.slug],
      });
    } else if (item.dose > 0 && item.dose < sup.dose.low) {
      findings.push({
        id: `dose-low-${sup.slug}`,
        severity: "info",
        title: `${sup.name} dose may be too low to do anything`,
        detail: `You entered ${item.dose} ${sup.dose.unit}; trials generally use ${sup.dose.low}–${sup.dose.high} ${sup.dose.unit}.`,
        action: `Either raise it into the studied range or drop it — underdosing is the most common reason a supplement "does nothing".`,
        involved: [sup.slug],
      });
    }
  }
  return findings;
}

function limitFindings(nutrients: NutrientTotal[]): Finding[] {
  const findings: Finding[] = [];
  for (const n of nutrients) {
    if (n.status === "ok") continue;
    const limit = LIMIT_BY_KEY[n.key];
    const sourceList = n.sources
      .map((s) => `${s.name} (${Math.round(s.amount * 100) / 100} ${n.unit})`)
      .join(" + ");
    findings.push({
      id: `limit-${n.key}`,
      severity: n.status === "over-limit" ? "avoid" : "caution",
      badge: n.status === "over-limit" ? "Over limit" : "Near limit",
      title:
        n.status === "over-limit"
          ? `Over the upper limit for ${n.name}`
          : `Close to the upper limit for ${n.name}`,
      detail: `Your stack totals ${n.total} ${n.unit} per day against an upper limit of ${n.ul} ${n.unit} — ${n.percentOfUl}% of it. Coming from: ${sourceList}.${limit?.ulNote ? ` ${limit.ulNote}` : ""}`,
      action:
        n.sources.length > 1
          ? "This is a stacking problem rather than one bad product — drop or reduce one of the overlapping sources."
          : "Reduce the dose, or check whether the label figure is the elemental amount.",
      involved: n.sources.map((s) => s.slug),
      citations: limit?.source ? [limit.source] : undefined,
    });
  }
  return findings;
}

function duplicateFindings(nutrients: NutrientTotal[]): Finding[] {
  const dupes = nutrients.filter(
    (n) => n.sources.length > 1 && n.status === "ok"
  );
  if (!dupes.length) return [];
  const names = dupes.slice(0, 6).map((d) => d.name.replace(/\s*\(.*\)/, ""));
  return [
    {
      id: "duplicate-nutrients",
      severity: "info",
      title: `${dupes.length} nutrient${dupes.length === 1 ? "" : "s"} coming from more than one product`,
      detail: `You are getting ${names.join(", ")}${dupes.length > 6 ? " and others" : ""} from two or more items. All are still within safe limits, but you may be paying twice for the same thing.`,
      action:
        "Worth a look at whether the standalone products are earning their place alongside the multivitamin.",
      involved: Array.from(
        new Set(dupes.flatMap((d) => d.sources.map((s) => s.slug)))
      ),
    },
  ];
}

function fastedFatSolubleFindings(items: StackItem[]): Finding[] {
  const stack = items.map((i) => BY_SLUG[i.slug]).filter(Boolean);
  const fatSoluble = stack.filter((s) => s.fatSoluble);
  if (fatSoluble.length < 2) return [];
  return [
    {
      id: "fat-soluble-group",
      severity: "timing",
      title: `${fatSoluble.length} fat-soluble items — take them in the same meal`,
      detail:
        "Vitamins A, D, E and K, CoQ10, curcumin and fish oil all need dietary fat to be absorbed. Taken with coffee or on an empty stomach, a large share of what you paid for passes straight through.",
      action:
        "Group them into your largest meal of the day. That one change does more for absorption than upgrading to a premium brand.",
      involved: fatSoluble.map((s) => s.slug),
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Public entry point                                                   */
/* ------------------------------------------------------------------ */

export function analyseStack(
  items: StackItem[],
  medSlugs: string[] = []
): StackReport {
  const valid = items.filter((i) => BY_SLUG[i.slug]);
  const stack = valid.map((i) => BY_SLUG[i.slug]);
  const nutrients = nutrientTotals(valid);

  const findings = [
    ...limitFindings(nutrients),
    ...medicationFindings(stack, medSlugs),
    ...interactionFindings(stack),
    ...doseFindings(valid),
    ...fastedFatSolubleFindings(valid),
    ...duplicateFindings(nutrients),
  ].sort(
    (a, b) =>
      SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] ||
      a.title.localeCompare(b.title)
  );

  const counts: Record<Severity, number> = {
    avoid: 0,
    caution: 0,
    timing: 0,
    synergy: 0,
    info: 0,
  };
  for (const f of findings) counts[f.severity]++;

  return {
    findings,
    nutrients,
    schedule: buildSchedule(valid),
    counts,
  };
}
