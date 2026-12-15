import { Suspense } from "react";
import Link from "next/link";
import StackChecker from "@/components/StackChecker";
import { ReviewNotice } from "@/components/ReviewNotice";
import { SUPPLEMENTS } from "@/data/supplements";
import { EvidenceMeter } from "@/components/Severity";

const CATCHES = [
  {
    stat: "40 mg",
    title: "Duplicate dosing",
    body: "Your multivitamin has 15 mg of zinc in it. Your zinc tablet has 50. Together you are over the upper limit, and chronic excess zinc depletes copper.",
  },
  {
    stat: "4 h",
    title: "Timing conflicts",
    body: "Calcium, iron and magnesium bind levothyroxine in the gut. Taken in the same hour, your thyroid dose is not the dose you think it is.",
  },
  {
    stat: "100×",
    title: "Hidden drug duplication",
    body: "Red yeast rice is lovastatin under another name. Taken with a prescription statin it is double-dosing, and monacolin content varies up to a hundredfold between products.",
  },
  {
    stat: "½",
    title: "Wasted absorption",
    body: "Vitamins A, D, E, K, CoQ10 and fish oil all need dietary fat. Swallowed with morning coffee, a large share of what you paid for goes straight through.",
  },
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

  const negativeCount = SUPPLEMENTS.filter((s) => s.evidence === "weak").length;

  return (
    <>
      {/* hero */}
      <section className="border-b border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Free · nothing leaves your browser
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-display">
              Check your supplement stack
              <span className="block text-ink-3">before you buy more.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
              Most people taking five supplements are doubling up on two of
              them, cancelling out a third, and wasting the money they spent on
              a fourth. Add what you take — we flag the interactions, the
              duplicate dosing and the timing conflicts, and tell you what to do
              about each one.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-3">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sev-synergy" aria-hidden />
                {SUPPLEMENTS.length} supplements
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sev-synergy" aria-hidden />
                23 medication classes
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sev-synergy" aria-hidden />
                Every claim cited
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sev-synergy" aria-hidden />
                No account, no email
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* the tool */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-8">
          <ReviewNotice />
        </div>
        <Suspense fallback={<div className="h-96" />}>
          <StackChecker />
        </Suspense>
      </section>

      {/* what it catches */}
      <section className="border-y border-rule bg-paper-2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
            What it catches
          </h2>
          <p className="mt-3 max-w-2xl text-ink-2">
            None of these are exotic. They are the four things that go wrong in
            almost every stack of more than three products.
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {CATCHES.map((c) => (
              <div key={c.title} className="flex gap-5">
                <span className="shrink-0 font-serif text-3xl font-semibold tabular-nums text-accent">
                  {c.stat}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                    {c.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* featured entries */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
              Straight answers, one supplement at a time
            </h2>
            <p className="mt-3 max-w-2xl text-ink-2">
              Every entry leads with a verdict, not a hedge: who should actually
              bother, what the trials found, which form to buy and what it
              clashes with.
            </p>
          </div>
          <Link
            href="/supplements"
            className="shrink-0 rounded-md border border-rule bg-white px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
          >
            All {SUPPLEMENTS.length} entries →
          </Link>
        </div>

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

      {/* positioning */}
      <section className="border-t border-rule bg-accent">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-white">
            We will tell you to skip things
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            {negativeCount} of the {SUPPLEMENTS.length} entries here conclude
            that the evidence is weak or that large trials found nothing. That
            is the point. A reference that recommends everything is a catalogue,
            and a catalogue is not worth your trust.
          </p>
          <Link
            href="/how-we-rate"
            className="mt-7 inline-block rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-paper-2"
          >
            How we rate evidence
          </Link>
        </div>
      </section>
    </>
  );
}
