import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SUPPLEMENTS, BY_SLUG, CATEGORY_LABELS } from "@/data/supplements";
import { buyLinks, DISCLOSURE_SHORT } from "@/lib/affiliates";
import { doseSentence, EVIDENCE_LABEL, supplementFaqs } from "@/lib/faqs";
import {
  guidesForSupplement,
  interactionsFor,
  linkedSupplements,
  medicationsFor,
} from "@/lib/related";
import {
  clip,
  EDITORIAL_DATE,
  formatReviewed,
  referenceGraph,
} from "@/lib/seo";
import { EvidenceMeter, SEV_STYLE, SeverityBadge } from "@/components/Severity";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { RichText } from "@/components/RichText";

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
  const title = `${sup.name}: dose, evidence and verdict`;
  const description = clip(sup.verdict);
  return {
    title,
    description,
    alternates: { canonical: `/supplements/${sup.slug}` },
    openGraph: {
      title,
      description: clip(sup.summary, 200),
      url: `/supplements/${sup.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

const FORM_STYLE: Record<string, string> = {
  best: "bg-sev-synergy-bg text-sev-synergy border-sev-synergy/25",
  good: "bg-sev-timing-bg text-sev-timing border-sev-timing/25",
  fine: "bg-sev-info-bg text-sev-info border-sev-info/25",
  poor: "bg-sev-caution-bg text-sev-caution border-sev-caution/25",
  avoid: "bg-sev-avoid-bg text-sev-avoid border-sev-avoid/25",
};

const FOOD_COPY: Record<string, string> = {
  required: "Must be taken with food",
  better: "Better with food",
  either: "With or without food",
  empty: "Best on an empty stomach",
};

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
  const links = buyLinks(sup.name, sup.buyKeys);
  const reviewed = sup.reviewed ?? EDITORIAL_DATE;
  const faqs = supplementFaqs(
    sup,
    interactions.map((r) => r.title),
    medications.map((m) => m.medication),
  );
  const whatIs = sup.longform?.[0];
  const detail = sup.longform && sup.longform.length > 1 ? sup.longform.slice(1) : [];
  const title = `${sup.name}: dose, evidence and verdict`;

  const toc = [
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
    description: sup.summary,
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
    <article className="mx-auto max-w-6xl px-5 py-12">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="text-xs text-ink-3">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/supplements" className="hover:text-accent">
          All supplements
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={`/supplements#${sup.category}`} className="hover:text-accent">
          {CATEGORY_LABELS[sup.category]}
        </Link>
        <span className="mx-1.5">/</span>
        <span>{sup.name}</span>
      </nav>

      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="min-w-0">
          <header>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              {sup.name}
            </h1>
            {sup.aka && (
              <p className="mt-2 text-sm text-ink-3">
                Also sold as {sup.aka.join(", ")}
              </p>
            )}
            <p className="mt-3 text-sm text-ink-3">
              Last reviewed{" "}
              <time dateTime={reviewed}>{formatReviewed(reviewed)}</time>
              <span> · Editorial review, not a clinical review</span>
            </p>
            <p
              id="quick-answer"
              className="mt-5 text-xl leading-relaxed text-ink-2"
            >
              {sup.summary}
            </p>
          </header>

          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
            {toc.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-2 hover:border-accent hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <section
            id="verdict"
            className="mt-8 rounded-xl border border-accent/25 bg-accent-soft p-5"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              The verdict
            </h2>
            <p className="mt-2.5 text-[1.0625rem] leading-relaxed text-ink">
              {sup.verdict}
            </p>
          </section>

          <section className="mt-10" id="what-is">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              What is {sup.name}?
            </h2>
            <div className="prose-entry mt-4">
              <p>{sup.summary}</p>
              {sup.aka && (
                <p>It is also sold as {sup.aka.join(", ")}.</p>
              )}
              {whatIs && <RichText text={whatIs} />}
            </div>
          </section>

          <section className="mt-10" id="benefits">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              Benefits
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-3">
              What the trials support, not the claims on the bottle.
            </p>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {sup.evidenceNote}
            </p>
          </section>

          <section className="mt-10" id="dosage">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              Dosage
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {doseSentence(sup)}
            </p>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">
              {FOOD_COPY[sup.food]}. {sup.timingNote}
            </p>
            {sup.fatSoluble && (
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">
                It is fat-soluble, so the meal needs to contain some fat.
                Taken fasted, much of the dose is wasted.
              </p>
            )}
          </section>

          <section className="mt-10" id="side-effects">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              Side effects
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {sup.sideEffects ??
                "This entry does not list a separate adverse-effect profile beyond the verdict, the interaction rules, and the sources below. Those are the places to check before taking it."}
            </p>
          </section>

          {(interactions.length > 0 || medications.length > 0) && (
            <section className="mt-10" id="interactions">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                Interactions
              </h2>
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
                        className={`rounded-xl border ${s.border} bg-white p-4`}
                      >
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
                          className={`mt-2.5 rounded-lg ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}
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
                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">
                    With prescription medication
                  </p>
                  <ul className="mt-3 space-y-3">
                    {medications.map((m) => {
                      const s = SEV_STYLE[m.severity];
                      return (
                        <li
                          key={m.id}
                          className={`rounded-xl border ${s.border} bg-white p-4`}
                        >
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
                            className={`mt-2.5 rounded-lg ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}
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

          <section className="mt-10" id="evidence">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              Evidence quality
            </h2>
            <div className="mt-3">
              <EvidenceMeter evidence={sup.evidence} showNote />
            </div>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {EVIDENCE_LABEL[sup.evidence]}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-3">
              Grades are defined on{" "}
              <Link href="/how-we-rate" className="underline underline-offset-2 hover:text-accent">
                how we rate evidence
              </Link>
              .
            </p>
          </section>

          {sup.forms && sup.forms.length > 0 && (
            <section className="mt-10" id="forms">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                Which form to buy
              </h2>
              <ul className="mt-4 space-y-2.5">
                {sup.forms.map((f) => (
                  <li
                    key={f.name}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 rounded-lg border border-rule bg-white px-4 py-3"
                  >
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${FORM_STYLE[f.rating]}`}
                    >
                      {f.rating}
                    </span>
                    <span className="font-semibold text-ink">{f.name}</span>
                    <span className="w-full text-sm leading-relaxed text-ink-2 sm:w-auto sm:flex-1">
                      {f.note}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail.length > 0 && (
            <section className="prose-entry mt-10 max-w-none" id="detail">
              <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-ink">
                In more detail
              </h2>
              {detail.map((p) => (
                <RichText key={p.slice(0, 40)} text={p} />
              ))}
            </section>
          )}

          {(guides.length > 0 || siblings.length > 0) && (
            <section className="mt-10" id="related">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                Related reading
              </h2>
              <ul className="mt-4 space-y-3">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guides/${g.slug}`}
                      className="font-medium text-ink underline decoration-rule underline-offset-2 hover:text-accent hover:decoration-accent"
                    >
                      {g.title}
                    </Link>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink-3">
                      {g.summary}
                    </span>
                  </li>
                ))}
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/supplements/${s.slug}`}
                      className="font-medium text-ink underline decoration-rule underline-offset-2 hover:text-accent hover:decoration-accent"
                    >
                      {s.name}
                    </Link>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink-3">
                      {s.summary}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FaqList faqs={faqs} />

          <section className="mt-12 border-t border-rule pt-6" id="sources">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">
              Sources
            </h2>
            <ol className="mt-3 space-y-2.5">
              {sup.citations.map((c, i) => (
                <li key={c.url} className="flex gap-3 text-sm">
                  <span className="shrink-0 tabular-nums text-ink-3">
                    {i + 1}.
                  </span>
                  <span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline underline-offset-2"
                    >
                      {c.label}
                    </a>
                    {c.supports && (
                      <span className="block text-xs leading-relaxed text-ink-3">
                        {c.supports}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <MedicalDisclaimer className="mt-8" />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-xl border border-rule bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              At a glance
            </p>
            <dl className="mt-3.5 space-y-3.5 text-sm">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
                  Usual dose
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums text-ink">
                  {sup.dose.low === sup.dose.high
                    ? `${sup.dose.low} ${sup.dose.unit}`
                    : `${sup.dose.low}–${sup.dose.high} ${sup.dose.unit}`}
                </dd>
                {sup.dose.note && (
                  <dd className="mt-1 text-xs leading-relaxed text-ink-3">
                    {sup.dose.note}
                  </dd>
                )}
              </div>
              <div className="border-t border-rule pt-3.5">
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
                  When
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {FOOD_COPY[sup.food]}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-ink-3">
                  {sup.timingNote}
                </dd>
              </div>
              <div className="border-t border-rule pt-3.5">
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
                  Evidence
                </dt>
                <dd className="mt-1.5">
                  <EvidenceMeter evidence={sup.evidence} />
                </dd>
              </div>
              {sup.fatSoluble && (
                <div className="border-t border-rule pt-3.5">
                  <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
                    Fat-soluble
                  </dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-ink-3">
                    Needs dietary fat in the same meal. Taken fasted, much of
                    the dose is wasted.
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {links.length > 0 && (
            <div className="rounded-xl border border-rule bg-paper-2 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                Where to buy
              </p>
              <div className="mt-3 space-y-2">
                {links.map((l) => (
                  <a
                    key={l.key}
                    href={l.url}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="block rounded-md border border-rule bg-white px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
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
            <div className="rounded-xl border border-rule bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                Comparisons
              </p>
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
        </aside>
      </div>
    </article>
  );
}
