import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BY_SLUG } from "@/data/supplements";
import { BY_GUIDE, GUIDES } from "@/data/guides";
import { EvidenceMeter } from "@/components/Severity";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { RichText } from "@/components/RichText";
import { clip, formatReviewed, referenceGraph } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = BY_GUIDE[slug];
  if (!guide) return {};
  const description = clip(guide.description);
  return {
    title: guide.metaTitle,
    description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description,
      url: `/guides/${guide.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: guide.metaTitle,
      description,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = BY_GUIDE[slug];
  if (!guide) notFound();

  const supplements = guide.relatedSupplements
    .map((s) => BY_SLUG[s])
    .filter((s) => Boolean(s));
  const related = guide.relatedGuides
    .map((s) => BY_GUIDE[s])
    .filter((g) => Boolean(g));

  const jsonLd = referenceGraph({
    path: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    reviewed: guide.reviewed,
    aboutName: guide.title,
    aboutType: "Thing",
    citations: guide.citations.map((c) => c.url),
    faqs: guide.faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: guide.title, path: `/guides/${guide.slug}` },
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
        <Link href="/guides" className="hover:text-accent">
          Guides
        </Link>
        <span className="mx-1.5">/</span>
        <span>{guide.title}</span>
      </nav>

      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14">
        <div className="min-w-0">
          <header>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-3 text-sm text-ink-3">
              Last reviewed{" "}
              <time dateTime={guide.reviewed}>{formatReviewed(guide.reviewed)}</time>
              <span> · Editorial review, not a clinical review</span>
            </p>
            <p
              id="quick-answer"
              className="mt-5 text-xl leading-relaxed text-ink-2"
            >
              {guide.summary}
            </p>
          </header>

          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
            {guide.sections.map((section) => (
              <a
                key={section.heading}
                href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-2 hover:border-accent hover:text-accent"
              >
                {section.heading}
              </a>
            ))}
            <a
              href="#faq"
              className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-2 hover:border-accent hover:text-accent"
            >
              FAQ
            </a>
            <a
              href="#sources"
              className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-2 hover:border-accent hover:text-accent"
            >
              Sources
            </a>
          </nav>

          <section
            id="verdict"
            className="mt-8 rounded-xl border border-accent/25 bg-accent-soft p-5"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              The verdict
            </h2>
            <p className="mt-2.5 text-[1.0625rem] leading-relaxed text-ink">
              {guide.verdict}
            </p>
          </section>

          {guide.sections.map((section) => {
            const id = section.heading
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            return (
              <section key={section.heading} id={id} className="prose-entry mt-10">
                <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <RichText key={p.slice(0, 48)} text={p} />
                ))}
              </section>
            );
          })}

          {(supplements.length > 0 || related.length > 0) && (
            <section className="mt-10" id="related">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                Related reading
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guides/${g.slug}`}
                      className="font-medium text-ink underline decoration-rule underline-offset-2 hover:text-accent hover:decoration-accent"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
                {supplements.map((s) => (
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

          <FaqList faqs={guide.faqs} />

          <section className="mt-12 border-t border-rule pt-6" id="sources">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">
              Sources
            </h2>
            <ol className="mt-3 space-y-2.5">
              {guide.citations.map((c, i) => (
                <li key={c.url} className="flex gap-3 text-sm">
                  <span className="shrink-0 tabular-nums text-ink-3">{i + 1}.</span>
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
            <div className="mt-3">
              <EvidenceMeter evidence={guide.evidence} showNote />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-3">
              The grade is for the question in the title, not for every
              supplement named on the page.{" "}
              <Link href="/how-we-rate" className="underline underline-offset-2 hover:text-accent">
                How we rate evidence
              </Link>
              .
            </p>
          </div>
          {supplements.length > 0 && (
            <div className="rounded-xl border border-rule bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                Entries mentioned
              </p>
              <ul className="mt-3 space-y-2.5">
                {supplements.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/supplements/${s.slug}`} className="group block">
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
