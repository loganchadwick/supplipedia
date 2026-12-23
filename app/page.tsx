import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { SUPPLEMENTS, CATEGORY_LABELS } from "@/data/supplements";
import { CATEGORY_STYLE, CategoryMark } from "@/components/CategoryMark";
import { EvidenceSpectrum } from "@/components/EvidenceSpectrum";
import { HeroArt } from "@/components/HeroArt";
import { EvidenceMeter } from "@/components/Severity";
import type { Category, Evidence } from "@/lib/types";
import { CHECKER_PATH } from "@/lib/checker";
import { SHARE_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Supplipedia",
    locale: "en_US",
    url: "/",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    images: SHARE_IMAGES,
  },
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
      <section className="relative overflow-hidden bg-forest text-on-forest">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 85% 20%, rgba(230,197,106,0.16), transparent 55%), radial-gradient(ellipse 50% 60% at 10% 90%, rgba(20,92,56,0.45), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.8fr)] lg:gap-4">
            <div className="lg:col-start-1">
              <p className="kicker text-gold">An independent supplement reference</p>
              <h1 className="mt-4 max-w-[12ch] font-serif text-[2.75rem] font-medium leading-[0.98] tracking-[-0.03em] sm:text-display">
                What actually works,
                <span className="mt-1 block text-gold">and what to skip.</span>
              </h1>
            </div>
            <HeroArt className="mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-80 lg:w-80 lg:justify-self-end" />
            <div className="max-w-xl lg:col-start-1">
              <p className="font-serif text-lg leading-relaxed text-on-forest-muted sm:text-xl">
                {SUPPLEMENTS.length} supplements, each with a straight verdict,
                the dose that was actually studied, which form to buy, and what
                it clashes with. Every claim cited to the NIH Office of Dietary
                Supplements, NCCIH, or a named clinical trial.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/supplements"
                  className="inline-flex h-12 items-center justify-center bg-gold px-5 text-sm font-semibold text-on-gold transition-colors hover:bg-[#f0d48a]"
                >
                  Browse all {SUPPLEMENTS.length} entries
                </Link>
                <Link
                  href={CHECKER_PATH}
                  data-track-click="home:checker"
                  className="inline-flex h-12 items-center justify-center border border-on-forest/40 px-5 text-sm font-semibold text-on-forest transition-colors hover:border-on-forest"
                >
                  Check what you take together
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-on-forest/20 pt-6 lg:mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="kicker text-gold">Evidence across the catalog</p>
              <p className="font-serif text-3xl tabular-nums leading-none">{SUPPLEMENTS.length}</p>
            </div>
            <div className="mt-4">
              <EvidenceSpectrum counts={grades} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Start here
        </h2>
        <p className="mt-3 max-w-2xl text-ink-2">
          The six people ask about most — two of which we recommend, and one of
          which has a growing file of liver injury reports.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => {
            const style = CATEGORY_STYLE[s.category];
            return (
              <li key={s.slug}>
                <Link
                  href={`/supplements/${s.slug}`}
                  className="lift group flex h-full flex-col overflow-hidden border border-rule bg-surface"
                >
                  <div className={`flex items-center justify-between gap-3 px-4 py-3 ${style.soft}`}>
                    <CategoryMark category={s.category} className="h-9 w-9" />
                    <span className="kicker">{CATEGORY_LABELS[s.category]}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-ink group-hover:text-accent">
                      {s.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{s.summary}</p>
                    <div className="mt-4 border-t border-rule pt-3">
                      <EvidenceMeter evidence={s.evidence} />
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-cat-vitamin-soft">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            How this is different
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <div key={p.heading} className="border border-cat-vitamin/25 bg-surface/80 p-5">
                <span className="font-serif text-3xl font-medium tabular-nums text-cat-vitamin">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-xl font-medium text-ink">{p.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              Comparisons and common questions
            </h2>
            <Link
              href="/guides"
              className="text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-[3px] hover:decoration-gold"
            >
              All {GUIDES.length} guides
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-on-forest-muted">
            Direct answers for the questions a single entry cannot settle: which
            form to buy, whether a claim holds up, and what is worth taking for
            a specific goal.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="lift group flex h-full flex-col border border-on-cat/15 bg-on-cat/5 p-5 hover:bg-on-cat/10"
                >
                  <span className="font-serif text-sm tabular-nums text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug group-hover:text-gold">
                    {g.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-on-forest-muted">
                    {g.description}
                  </p>
                  <div className="mt-4">
                    <EvidenceMeter evidence={g.evidence} onDark />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Browse by category
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => {
            const style = CATEGORY_STYLE[c.cat];
            return (
              <li key={c.cat}>
                <Link
                  href={`/supplements#${c.cat}`}
                  className={`lift flex h-full min-h-32 flex-col justify-between p-4 ${style.soft}`}
                >
                  <CategoryMark category={c.cat} className="h-8 w-8" />
                  <span>
                    <span className="mt-4 block font-serif text-lg font-medium leading-tight text-ink">
                      {c.label}
                    </span>
                    <span className={`mt-1 block text-sm tabular-nums font-semibold ${style.mark}`}>
                      {c.count}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-clay text-on-cat">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              We will tell you to skip things
            </h2>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-on-forest-muted">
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
                  className="inline-flex h-10 items-center border border-on-cat/30 px-3.5 text-sm text-on-cat transition-colors hover:border-gold hover:text-gold"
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
