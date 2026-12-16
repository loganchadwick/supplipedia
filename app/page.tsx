import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { SUPPLEMENTS, CATEGORY_LABELS } from "@/data/supplements";
import { EvidenceMeter } from "@/components/Severity";
import type { Category, Evidence } from "@/lib/types";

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

const GRADE_ORDER: Evidence[] = ["strong", "moderate", "limited", "weak"];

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
  const [lead, ...rest] = featured;

  const categories = ORDER.map((cat) => ({
    cat,
    label: CATEGORY_LABELS[cat],
    count: SUPPLEMENTS.filter((s) => s.category === cat).length,
  })).filter((c) => c.count > 0);

  const grades = GRADE_ORDER.map((key) => ({
    key,
    count: SUPPLEMENTS.filter((s) => s.evidence === key).length,
  }));

  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,20rem)] lg:gap-16 lg:py-24">
          <div>
            <p className="kicker text-accent">An independent supplement reference</p>
            <h1 className="mt-4 font-serif text-[2.65rem] font-medium leading-[1.04] tracking-[-0.03em] text-ink sm:text-display">
              What actually works,
              <span className="mt-1 block text-ink-3">and what to skip.</span>
            </h1>
            <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-ink-2 sm:text-xl">
              {SUPPLEMENTS.length} supplements, each with a straight verdict,
              the dose that was actually studied, which form to buy, and what
              it clashes with. Every claim cited to the NIH Office of Dietary
              Supplements, NCCIH, or a named clinical trial.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/supplements"
                className="inline-flex h-12 items-center justify-center bg-accent-fill px-5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-fill-hover"
              >
                Browse all {SUPPLEMENTS.length} entries
              </Link>
              <Link
                href="/how-we-rate"
                className="inline-flex h-12 items-center justify-center border border-rule bg-surface px-5 text-sm font-medium text-ink-2 transition-colors hover:border-ink hover:text-ink"
              >
                How we rate evidence
              </Link>
            </div>
          </div>

          <aside className="border border-rule bg-surface px-5 py-5 sm:px-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-4">
              <p className="kicker text-ink-3">The catalog</p>
              <p className="font-serif text-4xl font-medium tabular-nums leading-none tracking-tight text-ink">
                {SUPPLEMENTS.length}
              </p>
            </div>
            <ul className="mt-4 space-y-3.5">
              {grades.map((g) => (
                <li key={g.key} className="flex items-center justify-between gap-4">
                  <EvidenceMeter evidence={g.key} />
                  <span className="font-serif text-lg tabular-nums text-ink">
                    {g.count}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/how-we-rate"
              className="mt-5 inline-flex text-sm font-medium text-accent underline decoration-accent/30 underline-offset-[3px] hover:decoration-accent"
            >
              How the grades are decided
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Start here
        </h2>
        <p className="mt-3 max-w-2xl text-ink-2">
          The six people ask about most — two of which we recommend, and one of
          which has a growing file of liver injury reports.
        </p>
        {lead && (
          <div className="mt-10">
            <Link
              href={`/supplements/${lead.slug}`}
              className="group block border-t border-ink py-6"
            >
              <EvidenceMeter evidence={lead.evidence} />
              <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink group-hover:text-accent sm:text-4xl">
                {lead.name}
              </h3>
              <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-ink-2">
                {lead.summary}
              </p>
            </Link>
            <ul className="border-t border-rule">
              {rest.map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link
                    href={`/supplements/${s.slug}`}
                    className="group grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8"
                  >
                    <span>
                      <span className="block font-serif text-lg font-medium text-ink group-hover:text-accent">
                        {s.name}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-2">
                        {s.summary}
                      </span>
                    </span>
                    <span className="sm:justify-self-end">
                      <EvidenceMeter evidence={s.evidence} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="border-y border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            How this is different
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 sm:gap-x-16">
            {PRINCIPLES.map((p, i) => (
              <div key={p.heading} className="border-t border-rule py-6">
                <span className="font-serif text-sm tabular-nums text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink">
                  {p.heading}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-2">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Comparisons and common questions
          </h2>
          <Link
            href="/guides"
            className="text-sm font-medium text-accent underline decoration-accent/30 underline-offset-[3px] hover:decoration-accent"
          >
            All {GUIDES.length} guides
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-ink-2">
          Direct answers for the questions a single entry cannot settle: which
          form to buy, whether a claim holds up, and what is worth taking for
          a specific goal.
        </p>
        <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="border-t border-rule">
              <Link href={`/guides/${g.slug}`} className="group block py-5">
                <h3 className="font-serif text-xl font-medium text-ink group-hover:text-accent">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                  {g.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Browse by category
          </h2>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <li key={c.cat} className="border-t border-rule">
                <Link
                  href={`/supplements#${c.cat}`}
                  className="group flex items-baseline justify-between gap-4 py-4 pr-4"
                >
                  <span className="font-serif text-lg font-medium text-ink group-hover:text-accent">
                    {c.label}
                  </span>
                  <span className="tabular-nums text-sm text-ink-3">{c.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-band text-on-band">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              We will tell you to skip things
            </h2>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-on-band-muted">
              {negative.length} of the {SUPPLEMENTS.length} entries here conclude
              that the evidence is weak or that large trials found nothing. A
              reference that recommends everything is a catalogue, and a
              catalogue is not worth your trust.
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {negative.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/supplements/${s.slug}`}
                  className="inline-flex h-10 items-center border border-on-band/25 px-3.5 text-sm text-on-band transition-colors hover:border-on-band hover:bg-on-band/10"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
