import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SUPPLEMENTS, BY_SLUG, CATEGORY_LABELS } from "@/data/supplements";
import { buyLinks, DISCLOSURE_SHORT } from "@/lib/affiliates";
import { interactionsFor, medicationsFor, siblingsOf } from "@/lib/related";
import { EvidenceMeter, SEV_STYLE, SeverityBadge } from "@/components/Severity";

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
  return {
    title: `${sup.name}: dose, timing, interactions and whether it is worth it`,
    description: sup.verdict.slice(0, 155),
    alternates: { canonical: `/supplements/${sup.slug}` },
    openGraph: {
      title: `${sup.name} — Supplipedia`,
      description: sup.summary,
      type: "article",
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
  const siblings = siblingsOf(slug);
  const links = buyLinks(sup.name, sup.buyKeys);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${sup.name}: dose, timing, interactions and whether it is worth it`,
    description: sup.summary,
    about: { "@type": "Substance", name: sup.name },
    citation: sup.citations.map((c) => c.url),
    publisher: { "@type": "Organization", name: "Supplipedia" },
  };

  return (
    <article className="mx-auto max-w-6xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-xs text-ink-3">
        <Link href="/supplements" className="hover:text-accent">
          All supplements
        </Link>
        <span className="mx-1.5">/</span>
        <span>{CATEGORY_LABELS[sup.category]}</span>
      </nav>

      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        {/* ----------------------------- main ----------------------------- */}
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
            <p className="mt-5 text-xl leading-relaxed text-ink-2">
              {sup.summary}
            </p>
          </header>

          {/* verdict */}
          <section className="mt-8 rounded-xl border border-accent/25 bg-accent-soft p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              The verdict
            </h2>
            <p className="mt-2.5 text-[1.0625rem] leading-relaxed text-ink">
              {sup.verdict}
            </p>
          </section>

          {/* evidence */}
          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              What the evidence actually shows
            </h2>
            <div className="mt-3">
              <EvidenceMeter evidence={sup.evidence} showNote />
            </div>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {sup.evidenceNote}
            </p>
          </section>

          {/* longform */}
          {sup.longform && sup.longform.length > 0 && (
            <section className="prose-entry mt-10 max-w-none">
              <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-ink">
                In more detail
              </h2>
              {sup.longform.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* forms */}
          {sup.forms && sup.forms.length > 0 && (
            <section className="mt-10">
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

          {/* interactions */}
          {(interactions.length > 0 || medications.length > 0) && (
            <section className="mt-10">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                What it interacts with
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-3">
                Run your whole stack through the{" "}
                <Link
                  href={`/stack-checker?s=${sup.slug}:${sup.dose.typical}`}
                  className="text-accent underline underline-offset-2"
                >
                  checker
                </Link>{" "}
                to see which of these actually apply to you.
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
                        <p className={`mt-2.5 rounded-lg ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}>
                          <strong className="font-semibold">
                            What to do:{" "}
                          </strong>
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
                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">
                    With prescription medication
                  </h3>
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
                            <h4 className="flex-1 font-semibold leading-snug text-ink">
                              {m.medication}
                            </h4>
                          </div>
                          <p className="mt-2 text-sm font-medium text-ink-2">
                            {m.title}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                            {m.detail}
                          </p>
                          <p className={`mt-2.5 rounded-lg ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}>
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

          {/* citations */}
          <section className="mt-12 border-t border-rule pt-6">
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
        </div>

        {/* ---------------------------- sidebar ---------------------------- */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          {/* at a glance */}
          <div className="rounded-xl border border-rule bg-white p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              At a glance
            </h2>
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
            <Link
              href={`/stack-checker?s=${sup.slug}:${sup.dose.typical}`}
              className="mt-5 block rounded-md bg-accent px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-accent-2"
            >
              Check this against your stack
            </Link>
          </div>

          {/* buy */}
          {links.length > 0 && (
            <div className="rounded-xl border border-rule bg-paper-2 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                Where to buy
              </h2>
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

          {/* siblings */}
          {siblings.length > 0 && (
            <div className="rounded-xl border border-rule bg-white p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                More {CATEGORY_LABELS[sup.category].toLowerCase()}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/supplements/${s.slug}`}
                      className="group block"
                    >
                      <span className="text-sm font-medium text-ink group-hover:text-accent">
                        {s.name}
                      </span>
                      <span className="block text-xs leading-snug text-ink-3">
                        {s.summary}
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
