import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { SUPPLEMENTS, CATEGORY_LABELS } from "@/data/supplements";
import { EvidenceMeter } from "@/components/Severity";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const FEATURED_GUIDES = [
  "which-magnesium",
  "does-creatine-cause-hair-loss",
  "best-supplements-for-sleep",
  "fish-oil-vs-krill-vs-algae",
  "how-much-melatonin",
  "berberine-for-blood-sugar",
];

const PRINCIPLES = [
  {
    heading: "A verdict, not a hedge",
    body: "Every entry opens by saying who should actually bother and who should not. No supplement gets a paragraph of 'some studies suggest' in place of an answer.",
  },
  {
    heading: "The trial that settled it, by name",
    body: "Where a large trial has tested the actual claim, we name it and say what it found — including when it found nothing. SELECT, GAIT, VITAL, CAMUS, the Ginkgo Evaluation of Memory study.",
  },
  {
    heading: "Which form, and which to avoid",
    body: "Magnesium oxide is absorbed at roughly four percent. Plain turmeric is barely absorbed at all. The form on the label often matters more than the dose.",
  },
  {
    heading: "Nothing to sell you",
    body: "No purchase links, no commission, no house brand. Telling you to skip something costs us nothing, which is the only thing that makes it worth reading.",
  },
];

const ORDER: Category[] = [
  "vitamin",
  "mineral",
  "omega",
  "performance",
  "sleep",
  "herb",
  "amino-acid",
  "joint",
  "gut",
  "other",
];

export default function Home() {
  const featured = [
    "creatine",
    "vitamin-d3",
    "magnesium-glycinate",
    "fish-oil",
    "melatonin",
    "ashwagandha",
  ]
    .map((s) => SUPPLEMENTS.find((x) => x.slug === s)!)
    .filter(Boolean);

  const negative = SUPPLEMENTS.filter((s) => s.evidence === "weak");
  const guides = FEATURED_GUIDES.map((slug) => GUIDES.find((g) => g.slug === slug)!).filter(
    Boolean,
  );

  const categories = ORDER.map((cat) => ({
    cat,
    label: CATEGORY_LABELS[cat],
    count: SUPPLEMENTS.filter((s) => s.category === cat).length,
  })).filter((c) => c.count > 0);

  return (
    <>
      {/* hero */}
      <section className="border-b border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              An independent supplement reference
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-display">
              What actually works,
              <span className="block text-ink-3">and what to skip.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
              {SUPPLEMENTS.length} supplements, each with a straight verdict,
              the dose that was actually studied, which form to buy, and what
              it clashes with. Every claim cited to the NIH Office of Dietary
              Supplements, NCCIH, or a named clinical trial.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/supplements"
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-2"
              >
                Browse all {SUPPLEMENTS.length} entries
              </Link>
              <Link
                href="/how-we-rate"
                className="rounded-md border border-rule bg-white px-5 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
              >
                How we rate evidence
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* featured */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
          Start here
        </h2>
        <p className="mt-3 max-w-2xl text-ink-2">
          The six people ask about most — two of which we recommend, and one of
          which has a growing file of liver injury reports.
        </p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <Link
              key={s.slug}
              href={`/supplements/${s.slug}`}
              className="group flex flex-col rounded-xl border border-rule bg-white p-5 transition-colors hover:border-accent"
            >
              <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-accent">
                {s.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">
                {s.summary}
              </p>
              <div className="mt-4 border-t border-rule pt-3">
                <EvidenceMeter evidence={s.evidence} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* principles */}
      <section className="border-y border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
            How this is different
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <div key={p.heading} className="flex gap-5">
                <span className="shrink-0 font-serif text-2xl font-semibold tabular-nums text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{p.heading}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
            Comparisons and common questions
          </h2>
          <Link href="/guides" className="text-sm font-medium text-accent hover:underline">
            All {GUIDES.length} guides
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-ink-2">
          Direct answers for the questions a single entry cannot settle: which
          form to buy, whether a claim holds up, and what is worth taking for
          a specific goal.
        </p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col rounded-xl border border-rule bg-white p-5 transition-colors hover:border-accent"
            >
              <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-accent">
                {g.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">
                {g.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* browse by category */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
          Browse by category
        </h2>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <Link
              key={c.cat}
              href={`/supplements#${c.cat}`}
              className="rounded-full border border-rule bg-white px-4 py-2 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
            >
              {c.label}
              <span className="ml-2 text-ink-3">{c.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* negative findings */}
      <section className="border-t border-rule bg-accent">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-white">
            We will tell you to skip things
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            {negative.length} of the {SUPPLEMENTS.length} entries here conclude
            that the evidence is weak or that large trials found nothing. A
            reference that recommends everything is a catalogue, and a
            catalogue is not worth your trust.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {negative.slice(0, 8).map((s) => (
              <Link
                key={s.slug}
                href={`/supplements/${s.slug}`}
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/20"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
