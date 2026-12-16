import type { Metadata } from "next";
import Link from "next/link";
import { SUPPLEMENTS } from "@/data/supplements";
import { EvidenceMeter } from "@/components/Severity";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";

export const metadata: Metadata = {
  title: "How we rate evidence",
  description:
    "The four evidence grades used across Supplipedia, what each one means, and how we decide — including why we say to skip things.",
  alternates: { canonical: "/how-we-rate" },
};

const GRADES = [
  {
    key: "strong",
    when: "Multiple large randomised trials point the same way, and the mechanism is understood.",
    examples: ["creatine", "vitamin-d3", "psyllium"],
  },
  {
    key: "moderate",
    when: "Several trials support it, but with meaningful limitations — small samples, soft endpoints, industry funding, or a large trial that disagreed.",
    examples: ["fish-oil", "zinc", "magnesium-glycinate"],
  },
  {
    key: "limited",
    when: "The evidence is small-scale or has not replicated well. Plausible, unproven.",
    examples: ["l-theanine", "coq10", "collagen-peptides"],
  },
  {
    key: "weak",
    when: "Large or well-designed trials found little or nothing, or the risks outweigh what has been shown.",
    examples: ["ginkgo", "saw-palmetto", "vitamin-e"],
  },
];

export default function HowWeRate() {
  const counts = GRADES.map((g) => ({
    ...g,
    count: SUPPLEMENTS.filter((s) => s.evidence === g.key).length,
  }));

  return (
    <div>
      <header className="bg-forest text-on-forest">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <p className="kicker text-gold">Method</p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
        How we rate evidence
      </h1>
      <p className="mt-4 font-serif text-lg leading-relaxed text-on-forest-muted sm:text-xl">
        Four grades, applied to the question &ldquo;does this do the thing it is
        sold for?&rdquo; — not to whether it is safe, and not to whether it is
        popular.
      </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5">
      <div className="mt-10 border-t border-ink">
        {counts.map((g) => (
          <div key={g.key} className="border-b border-rule py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <EvidenceMeter evidence={g.key} showNote />
              <span className="text-sm tabular-nums text-ink-3">
                {g.count} of {SUPPLEMENTS.length} entries
              </span>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-2">
              {g.when}
            </p>
            <p className="mt-3 text-xs text-ink-3">
              For example:{" "}
              {g.examples.map((slug, i) => {
                const s = SUPPLEMENTS.find((x) => x.slug === slug);
                if (!s) return null;
                return (
                  <span key={slug}>
                    {i > 0 && ", "}
                    <Link
                      href={`/supplements/${slug}`}
                      className="underline underline-offset-2 hover:text-accent"
                    >
                      {s.name}
                    </Link>
                  </span>
                );
              })}
            </p>
          </div>
        ))}
      </div>

      <section className="prose-entry mt-14">
        <h2 className="mb-3 font-serif text-2xl font-medium tracking-tight text-ink">
          The rules we hold ourselves to
        </h2>
        <p>
          <strong>A named trial beats a mechanism.</strong> Plenty of
          supplements have a beautiful story about what they do in a petri dish
          and no effect in a person. Where a large trial has tested the actual
          claim, that trial decides the grade, whichever way it went.
        </p>
        <p>
          <strong>Who paid matters.</strong> Where the positive trials are
          funded by the manufacturer and the independent ones are null, we say
          so in the entry. That pattern appears more than once on this site.
        </p>
        <p>
          <strong>A negative verdict is a finding, not a gap.</strong> We would
          rather tell you to keep your money — and it costs us nothing to say
          so, because this site carries no purchase links and earns nothing
          from what you decide to take.
        </p>
        <p>
          <strong>Every factual claim is sourced.</strong> Upper limits and
          requirements come from the NIH Office of Dietary Supplements. Trial
          results link to the paper. If an entry asserts something with no
          citation, that is a defect — tell us.
        </p>
        <p>
          <strong>We are not clinicians.</strong> This is a reference, compiled
          from published sources. It is not a consultation, and it does not know
          anything about you. Where a finding matters, the entry says to ask a
          pharmacist, because a pharmacist will check your actual medication list
          against your actual supplements for free.
        </p>
        <p>
          Comparison pages — which form, which goal, whether a popular claim
          holds up — use the same grades. They live in the{" "}
          <Link href="/guides">guides</Link>.
        </p>
      </section>
      <MedicalDisclaimer className="mt-10" />
      </div>
    </div>
  );
}
