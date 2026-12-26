import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SUPPLEMENTS, BY_SLUG, CATEGORY_LABELS } from "@/data/supplements";
import { buyLinks, DISCLOSURE_SHORT } from "@/lib/affiliates";
import { doseSentence, EVIDENCE_LABEL, supplementFaqs, supplementTitle } from "@/lib/faqs";
import {
  guidesForSupplement,
  interactionsFor,
  linkedSupplements,
  medicationsFor,
  reviewsForSupplement,
} from "@/lib/related";
import {
  clip,
  EDITORIAL_DATE,
  formatReviewed,
  referenceGraph,
  SHARE_IMAGES,
} from "@/lib/seo";
import { CATEGORY_STYLE, CategoryMark } from "@/components/CategoryMark";
import { DataTable } from "@/components/DataTable";
import { EvidenceMeter, SEV_STYLE, SeverityBadge } from "@/components/Severity";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { OnThisPage } from "@/components/OnThisPage";
import { RichText } from "@/components/RichText";
import { SourceList } from "@/components/SourceList";
import { TotalCalculator } from "@/components/TotalCalculator";
import { Verdict } from "@/components/Verdict";
import { TOTAL_CALCULATORS } from "@/lib/daily-total";

export function generateStaticParams() {
  return SUPPLEMENTS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sup = BY_SLUG[slug];
  if (!sup) return {};
  const title = supplementTitle(sup);
  const description = clip(sup.search?.description ?? sup.verdict);
  return {
    title,
    description,
    alternates: { canonical: `/supplements/${sup.slug}` },
    openGraph: {
      title,
      description: clip(sup.search?.description ?? sup.summary, 200),
      url: `/supplements/${sup.slug}`,
      type: "article",
      images: SHARE_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: SHARE_IMAGES,
    },
  };
}

const FORM_STYLE: Record<string, string> = {
  best: "bg-sev-synergy-bg text-sev-synergy border-sev-synergy/30",
  good: "bg-sev-timing-bg text-sev-timing border-sev-timing/30",
  fine: "bg-sev-info-bg text-sev-info border-sev-info/30",
  poor: "bg-sev-caution-bg text-sev-caution border-sev-caution/30",
  avoid: "bg-sev-avoid-bg text-sev-avoid border-sev-avoid/30",
};

const FOOD_COPY: Record<string, string> = {
  required: "Must be taken with food",
  better: "Better with food",
  either: "With or without food",
  empty: "Best on an empty stomach",
};

const H2 = "font-serif text-2xl font-medium tracking-tight text-ink";

function doseLabel(low: number, high: number, unit: string) {
  return low === high ? `${low} ${unit}` : `${low}–${high} ${unit}`;
}

export default async function SupplementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sup = BY_SLUG[slug];
  if (!sup) notFound();

  const interactions = interactionsFor(slug);
  const medications = medicationsFor(slug);
  const siblings = linkedSupplements(slug);
  const guides = guidesForSupplement(slug);
  const reviews = reviewsForSupplement(slug);
  const links = buyLinks(sup.name, sup.buyKeys);
  const reviewed = sup.reviewed ?? EDITORIAL_DATE;
  const faqs = supplementFaqs(
    sup,
    interactions.map((r) => r.title),
    medications.map((m) => m.medication),
  );
  const whatIs = sup.longform?.[0];
  const detail = sup.longform && sup.longform.length > 1 ? sup.longform.slice(1) : [];
  const title = supplementTitle(sup);
  const cat = CATEGORY_STYLE[sup.category];
  const calculator = TOTAL_CALCULATORS[slug];

  const toc = [
    ...(calculator ? [{ href: "#calculator", label: "Add up yours" }] : []),
    ...(sup.daily ? [{ href: "#daily-amount", label: "How much per day" }] : []),
    { href: "#what-is", label: "What it is" },
    { href: "#benefits", label: "Benefits" },
    { href: "#dosage", label: "Dosage" },
    { href: "#side-effects", label: "Side effects" },
    ...(interactions.length > 0 || medications.length > 0
      ? [{ href: "#interactions", label: "Interactions" }]
      : []),
    { href: "#evidence", label: "Evidence" },
    ...(sup.forms && sup.forms.length > 0
      ? [{ href: "#forms", label: "Which form" }]
      : []),
    { href: "#faq", label: "FAQ" },
    { href: "#sources", label: "Sources" },
  ];

  const jsonLd = referenceGraph({
    path: `/supplements/${sup.slug}`,
    title,
    description: sup.search?.description ?? sup.summary,
    reviewed,
    aboutName: sup.name,
    citations: sup.citations.map((c) => c.url),
    faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Supplements", path: "/supplements" },
      { name: sup.name, path: `/supplements/${sup.slug}` },
    ],
  });

  return (
    <article>
      <JsonLd data={jsonLd} />

      <header className={`relative overflow-hidden ${cat.band}`}>
        <CategoryMark
          category={sup.category}
          className="pointer-events-none absolute top-8 right-10 hidden h-32 w-32 opacity-30 lg:block"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-8 sm:py-12 lg:pr-[22rem]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-cat">
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <span aria-hidden>/</span>
            <Link href="/supplements" className="hover:text-gold">
              All supplements
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/supplements#${sup.category}`} className="hover:text-gold">
              {CATEGORY_LABELS[sup.category]}
            </Link>
            <span aria-hidden>/</span>
            <span>{sup.name}</span>
          </nav>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="kicker text-gold">{CATEGORY_LABELS[sup.category]}</p>
            <CategoryMark category={sup.category} className="h-10 w-10 shrink-0 opacity-80 lg:hidden" />
          </div>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {sup.name}
          </h1>
          {sup.aka && (
            <p className="mt-2 text-sm text-on-cat">
              Also sold as {sup.aka.join(", ")}
            </p>
          )}
          <p className="mt-3 text-sm text-on-cat">
            Last reviewed{" "}
            <time dateTime={reviewed}>{formatReviewed(reviewed)}</time>
            <span> · Editorial review, not a clinical review</span>
          </p>
          <p
            id="quick-answer"
            className="mt-5 max-w-3xl font-serif text-xl leading-snug sm:text-2xl sm:leading-snug"
          >
            {sup.daily?.answer ?? sup.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-x-14">
        <aside className="relative z-10 mt-4 lg:col-start-2 lg:row-start-1 lg:-mt-16">
          <div className="space-y-5 lg:sticky lg:top-20">
            <div className="overflow-hidden border border-rule bg-surface shadow-[0_18px_40px_-28px_rgba(12,59,46,0.55)]">
              <div className={`h-1.5 ${cat.bar}`} />
              <div className="p-5">
              <p className="kicker text-ink-3">At a glance</p>
              <dl className="mt-4 divide-y divide-rule">
                <div className="pb-4">
                  <dt className="kicker text-ink-3">
                    {sup.daily ? "Usual supplement dose" : "Usual dose"}
                  </dt>
                  <dd className="mt-1 font-serif text-[1.65rem] font-medium leading-tight tabular-nums tracking-tight text-ink">
                    {doseLabel(sup.dose.low, sup.dose.high, sup.dose.unit)}
                  </dd>
                  {sup.dose.note && (
                    <dd className="mt-1.5 text-xs leading-relaxed text-ink-3">
                      {sup.dose.note}
                    </dd>
                  )}
                </div>
                <div className="py-4">
                  <dt className="kicker text-ink-3">Evidence</dt>
                  <dd className="mt-2">
                    <EvidenceMeter evidence={sup.evidence} showNote />
                  </dd>
                </div>
                <div className={sup.fatSoluble ? "py-4" : "pt-4"}>
                  <dt className="kicker text-ink-3">When</dt>
                  <dd className="mt-1 font-medium text-ink">{FOOD_COPY[sup.food]}</dd>
                  <dd className="mt-1 text-xs leading-relaxed text-ink-3">
                    {sup.timingNote}
                  </dd>
                </div>
                {sup.fatSoluble && (
                  <div className="pt-4">
                    <dt className="kicker text-ink-3">Fat-soluble</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink-3">
                      Needs dietary fat in the same meal. Taken fasted, much of
                      the dose is wasted.
                    </dd>
                  </div>
                )}
              </dl>
              </div>
            </div>

            {links.length > 0 && (
              <div className="hidden border border-rule bg-paper-2 p-5 lg:block">
                <p className="kicker text-ink-3">Where to buy</p>
                <div className="mt-3 space-y-2">
                  {links.map((l) => (
                    <a
                      key={l.key}
                      href={l.url}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      className="block border border-rule bg-surface px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
                <p className="mt-3 text-[0.7rem] leading-relaxed text-ink-3">
                  {DISCLOSURE_SHORT}
                </p>
              </div>
            )}

            {guides.length > 0 && (
              <div className="hidden border border-rule bg-surface p-5 lg:block">
                <p className="kicker text-ink-3">Comparisons</p>
                <ul className="mt-3 space-y-2.5">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="group block">
                        <span className="text-sm font-medium text-ink group-hover:text-accent">
                          {g.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <OnThisPage items={toc} />
          <Verdict>{sup.verdict}</Verdict>

          {calculator && (
            <section className="mt-12 border-t border-rule pt-8" id="calculator">
              <h2 className={H2}>{calculator.heading}</h2>
              <p className="mt-2 leading-relaxed text-ink-2">
                Add every product you take that contains {calculator.nutrient},
                and see what it comes to per day.
              </p>
              <TotalCalculator slug={slug} />
            </section>
          )}

          {sup.daily && (
            <section className="mt-12 border-t border-rule pt-8" id="daily-amount">
              <h2 className={H2}>{sup.daily.question}</h2>
              <DataTable {...sup.daily.table} />
              <div className="prose-entry mt-4">
                <RichText text={sup.daily.note} />
              </div>
            </section>
          )}

          <section className="mt-12 border-t border-rule pt-8" id="what-is">
            <h2 className={H2}>What is {sup.name}?</h2>
            <div className="prose-entry mt-4">
              <p>{sup.summary}</p>
              {sup.aka && <p>It is also sold as {sup.aka.join(", ")}.</p>}
              {whatIs && <RichText text={whatIs} />}
            </div>
          </section>

          <section className="mt-12 border-t border-rule pt-8" id="benefits">
            <h2 className={H2}>Benefits</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-3">
              What the trials support, not the claims on the bottle.
            </p>
            <div className="prose-entry mt-4">
              <p>{sup.evidenceNote}</p>
            </div>
          </section>

          <section className="mt-12 border-t border-rule pt-8" id="dosage">
            <h2 className={H2}>Dosage</h2>
            <div className="prose-entry mt-4">
              <p>{doseSentence(sup)}</p>
              <p>
                {FOOD_COPY[sup.food]}. {sup.timingNote}
              </p>
              {sup.fatSoluble && (
                <p>
                  It is fat-soluble, so the meal needs to contain some fat.
                  Taken fasted, much of the dose is wasted.
                </p>
              )}
            </div>
          </section>

          <section className="mt-12 border-t border-rule pt-8" id="side-effects">
            <h2 className={H2}>Side effects</h2>
            <div className="prose-entry mt-4">
              <p>
                {sup.sideEffects ??
                  "This entry does not list a separate adverse-effect profile beyond the verdict, the interaction rules, and the sources below. Those are the places to check before taking it."}
              </p>
            </div>
          </section>

          {(interactions.length > 0 || medications.length > 0) && (
            <section className="mt-12 border-t border-rule pt-8" id="interactions">
              <h2 className={H2}>Interactions</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">
                Compiled from the sources listed at the foot of this page.
                Not reviewed by a pharmacist — use it to find the question
                worth asking, then ask someone who can see your full
                medication list.
              </p>

              {interactions.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {interactions.map((r) => {
                    const s = SEV_STYLE[r.severity];
                    return (
                      <li
                        key={r.id}
                        className="relative border border-rule bg-surface py-4 pr-4 pl-5"
                      >
                        <span
                          className={`absolute inset-y-0 left-0 w-[3px] ${s.dot}`}
                          aria-hidden
                        />
                        <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
                          <SeverityBadge severity={r.severity} />
                          <h3 className="flex-1 font-semibold leading-snug text-ink">
                            {r.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                          {r.detail}
                        </p>
                        <p
                          className={`mt-2.5 ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}
                        >
                          <strong className="font-semibold">What to do: </strong>
                          {r.action}
                        </p>
                        <p className="mt-2.5 text-xs text-ink-3">
                          Applies with:{" "}
                          {r.partners.map((p, i) => (
                            <span key={p.slug}>
                              {i > 0 && ", "}
                              <Link
                                href={`/supplements/${p.slug}`}
                                className="underline underline-offset-2 hover:text-accent"
                              >
                                {p.name}
                              </Link>
                            </span>
                          ))}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}

              {medications.length > 0 && (
                <>
                  <p className="kicker mt-8 text-ink-3">
                    With prescription medication
                  </p>
                  <ul className="mt-3 space-y-3">
                    {medications.map((m) => {
                      const s = SEV_STYLE[m.severity];
                      return (
                        <li
                          key={m.id}
                          className="relative border border-rule bg-surface py-4 pr-4 pl-5"
                        >
                          <span
                            className={`absolute inset-y-0 left-0 w-[3px] ${s.dot}`}
                            aria-hidden
                          />
                          <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
                            <SeverityBadge severity={m.severity} />
                            <h3 className="flex-1 font-semibold leading-snug text-ink">
                              {m.medication}
                            </h3>
                          </div>
                          <p className="mt-2 text-sm font-medium text-ink-2">
                            {m.title}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                            {m.detail}
                          </p>
                          <p
                            className={`mt-2.5 ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}
                          >
                            <strong className="font-semibold">
                              What to do:{" "}
                            </strong>
                            {m.action}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </section>
          )}

          <section className="mt-12 border-t border-rule pt-8" id="evidence">
            <h2 className={H2}>Evidence quality</h2>
            <div className="mt-4">
              <EvidenceMeter evidence={sup.evidence} showNote />
            </div>
            <div className="prose-entry mt-4">
              <p>{EVIDENCE_LABEL[sup.evidence]}</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-3">
              Grades are defined on{" "}
              <Link
                href="/how-we-rate"
                className="underline underline-offset-2 hover:text-accent"
              >
                how we rate evidence
              </Link>
              .
            </p>
          </section>

          {sup.forms && sup.forms.length > 0 && (
            <section className="mt-12 border-t border-rule pt-8" id="forms">
              <h2 className={H2}>Which form to buy</h2>
              <ul className="mt-4 border-t border-rule">
                {sup.forms.map((f) => (
                  <li
                    key={f.name}
                    className="grid gap-x-4 gap-y-1.5 border-b border-rule py-3.5 sm:grid-cols-[5.5rem_minmax(0,12rem)_minmax(0,1fr)] sm:items-baseline"
                  >
                    <span
                      className={`w-fit border px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider ${FORM_STYLE[f.rating]}`}
                    >
                      {f.rating}
                    </span>
                    <span className="font-semibold text-ink">{f.name}</span>
                    <span className="text-sm leading-relaxed text-ink-2">
                      {f.note}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail.length > 0 && (
            <section className="prose-entry mt-12 border-t border-rule pt-8" id="detail">
              <h2 className={`mb-4 ${H2}`}>In more detail</h2>
              {detail.map((p) => (
                <RichText key={p.slice(0, 40)} text={p} />
              ))}
            </section>
          )}

          {(guides.length > 0 || reviews.length > 0 || siblings.length > 0) && (
            <section className="mt-12 border-t border-rule pt-8" id="related">
              <h2 className={H2}>Related reading</h2>
              <ul className="mt-4 border-t border-rule">
                {guides.map((g) => (
                  <li key={g.slug} className="border-b border-rule py-4">
                    <Link
                      href={`/guides/${g.slug}`}
                      className="font-serif text-lg font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                    >
                      {g.title}
                    </Link>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-3">
                      {g.summary}
                    </span>
                  </li>
                ))}
                {reviews.map((r) => (
                  <li key={r.slug} className="border-b border-rule py-4">
                    <Link
                      href={`/reviews/${r.slug}`}
                      className="font-serif text-lg font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                    >
                      {r.title}
                    </Link>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-3">
                      {r.summary}
                    </span>
                  </li>
                ))}
                {siblings.map((s) => (
                  <li key={s.slug} className="border-b border-rule py-4">
                    <Link
                      href={`/supplements/${s.slug}`}
                      className="font-serif text-lg font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                    >
                      {s.name}
                    </Link>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-3">
                      {s.summary}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FaqList faqs={faqs} />
          <SourceList citations={sup.citations} />
          <MedicalDisclaimer className="mt-8" />
        </div>
      </div>
      </div>
    </article>
  );
}
