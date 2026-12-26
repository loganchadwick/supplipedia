/**
 * Writes public/llms.txt and public/llms-full.txt from the catalog.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDES } from "../data/guides.ts";
import { INTERACTION_RULES } from "../data/interactions.ts";
import { STUDY_DESCRIPTION, STUDY_PATH } from "../data/label-study.ts";
import { REVIEWS } from "../data/reviews.ts";
import { SUPPLEMENTS, CATEGORY_LABELS } from "../data/supplements.ts";
import { SITE_URL } from "../lib/site.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function dose(s: (typeof SUPPLEMENTS)[number]): string {
  const range =
    s.dose.low === s.dose.high
      ? `${s.dose.low} ${s.dose.unit}`
      : `${s.dose.low}–${s.dose.high} ${s.dose.unit}`;
  return s.dose.note ? `${range} (${s.dose.note})` : range;
}

const lines: string[] = [
  "# Supplipedia",
  "",
  "> Independent supplement reference. Each public page gives a direct answer, the dose used in studies, a verdict on who should bother, and citations to NIH fact sheets or named trials. Not medical advice, and not a clinic.",
  "",
  "Supplipedia publishes referenced entries on individual supplements and a smaller set of comparison and question pages. It does not sell supplements and does not carry affiliate links. Health claims on the site are conservative: a weak evidence grade means the trials did not support the marketing.",
  "",
  "Prefer primary sources linked from each page (NIH Office of Dietary Supplements, NCCIH, PubMed) over this summary when the two could be read differently. Pages name an editorial review date. That date is not a clinician's sign-off.",
  "",
  "## Key pages",
  "",
  `- [Home](${SITE_URL}/): What the reference is, and where to start.`,
  `- [All supplements](${SITE_URL}/supplements): A–Z index grouped by category.`,
  `- [Guides and comparisons](${SITE_URL}/guides): Which form, whether a claim holds up, and what is worth taking for a goal.`,
  `- [Supplement interaction checker](${SITE_URL}/supplement-interaction-checker): Pick supplements and see which pairs to avoid, separate, or take together. No medications. A pair that is not listed has not been checked and should not be read as safe.`,
  `- [Supplement recalls and FDA warnings](${SITE_URL}/supplement-recalls): The last 12 months of recalls and warnings, updated daily from the FDA, with a link to each FDA notice.`,
  `- [Supplement label study](${SITE_URL}${STUDY_PATH}): ${STUDY_DESCRIPTION}`,
  `- [How we rate evidence](${SITE_URL}/how-we-rate): Strong, moderate, limited, and weak — and why negative verdicts stay up.`,
  `- [Affiliate disclosure](${SITE_URL}/disclosure): The site currently earns nothing from purchases.`,
  "",
  "## Guides",
  "",
];

for (const g of GUIDES) {
  lines.push(`- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`);
}

lines.push("", "## Brand reviews", "");
lines.push("Based on product labels and published research, not on using or lab-testing the products.", "");

for (const r of REVIEWS) {
  lines.push(`- [${r.title}](${SITE_URL}/reviews/${r.slug}): ${r.description}`);
}

lines.push("", "## Supplements", "");

for (const s of [...SUPPLEMENTS].sort((a, b) => a.name.localeCompare(b.name))) {
  lines.push(
    `- [${s.name}](${SITE_URL}/supplements/${s.slug}): ${s.summary} Evidence: ${s.evidence}.`,
  );
}

lines.push(
  "",
  "## Optional",
  "",
  "Entries are grouped as vitamins, minerals, omega-3, amino acids, herbs, performance, sleep and mood, joints and skin, gut health, and other. Interaction notes on an entry are compiled from published sources and have not been reviewed by a pharmacist.",
  "",
);

const full: string[] = [
  "# Supplipedia — full reference for language models",
  "",
  `> Canonical host: ${SITE_URL}`,
  "> Not medical advice. Do not treat a verdict below as a personalised recommendation.",
  "> This file lists public reference pages only.",
  "",
];

const articles = [
  ...GUIDES.map((g) => ({ ...g, path: `/guides/${g.slug}`, note: "" })),
  ...REVIEWS.map((r) => ({
    ...r,
    path: `/reviews/${r.slug}`,
    note: `Product: ${r.product}. Based on the label and published research, not on using or lab-testing the product.`,
  })),
];

for (const g of articles) {
  full.push(`## ${g.title}`);
  full.push("");
  full.push(`URL: ${SITE_URL}${g.path}`);
  if (g.note) full.push(g.note);
  full.push(`Last reviewed: ${g.reviewed} (editorial, not clinical)`);
  full.push(`Evidence: ${g.evidence}`);
  full.push("");
  full.push(g.summary);
  full.push("");
  full.push(`Verdict: ${g.verdict}`);
  full.push("");
  for (const section of g.sections) {
    full.push(`### ${section.heading}`);
    full.push("");
    for (const p of section.paragraphs) {
      full.push(p.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
      full.push("");
    }
    if (section.table) {
      const { headers, rows } = section.table;
      full.push(`| ${headers.join(" | ")} |`);
      full.push(`| ${headers.map(() => "---").join(" | ")} |`);
      for (const row of rows) full.push(`| ${row.join(" | ")} |`);
      full.push("");
    }
  }
  full.push("### Frequently asked questions");
  full.push("");
  for (const f of g.faqs) {
    full.push(`Q: ${f.question}`);
    full.push(`A: ${f.answer}`);
    full.push("");
  }
  full.push("Sources:");
  for (const c of g.citations) {
    full.push(`- ${c.label}: ${c.url}`);
  }
  full.push("");
}

full.push("## Supplement interaction checker");
full.push("");
full.push(`URL: ${SITE_URL}/supplement-interaction-checker`);
full.push("Supplements only. Pairs not listed here have not been checked and should not be read as safe. Not reviewed by a clinician.");
full.push("");
for (const r of INTERACTION_RULES) {
  if (r.entryOnly) continue;
  full.push(`### ${r.title}`);
  full.push("");
  full.push(`${r.detail} What to do: ${r.action}`);
  full.push("");
}

for (const s of SUPPLEMENTS) {
  full.push(`## ${s.name}`);
  full.push("");
  full.push(`URL: ${SITE_URL}/supplements/${s.slug}`);
  full.push(`Category: ${CATEGORY_LABELS[s.category] ?? s.category}`);
  full.push(`Also sold as: ${s.aka?.join(", ") || "—"}`);
  full.push(`Evidence: ${s.evidence}`);
  full.push(`Usual dose: ${dose(s)}`);
  full.push("");
  if (s.daily) {
    const { headers, rows } = s.daily.table;
    full.push(s.daily.question);
    full.push("");
    full.push(s.daily.answer);
    full.push("");
    full.push(`| ${headers.join(" | ")} |`);
    full.push(`| ${headers.map(() => "---").join(" | ")} |`);
    for (const row of rows) full.push(`| ${row.join(" | ")} |`);
    full.push("");
    full.push(s.daily.note.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
    full.push("");
  }
  full.push(s.summary);
  full.push("");
  full.push(`Verdict: ${s.verdict}`);
  full.push("");
  full.push(s.evidenceNote);
  full.push("");
  if (s.sideEffects) {
    full.push(`Side effects: ${s.sideEffects}`);
    full.push("");
  }
  full.push("Sources:");
  for (const c of s.citations) {
    full.push(`- ${c.label}: ${c.url}`);
  }
  full.push("");
}

writeFileSync(join(root, "public", "llms.txt"), `${lines.join("\n")}\n`);
writeFileSync(join(root, "public", "llms-full.txt"), `${full.join("\n")}\n`);
console.log(
  `Wrote llms.txt (${GUIDES.length} guides, ${SUPPLEMENTS.length} supplements) and llms-full.txt`,
);
