import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BY_SLUG } from "@/data/supplements";
import { BY_GUIDE, GUIDES } from "@/data/guides";
import { ScaleArt } from "@/components/HeroArt";
import { EvidenceMeter } from "@/components/Severity";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { OnThisPage } from "@/components/OnThisPage";
import { RichText } from "@/components/RichText";
import { SourceList } from "@/components/SourceList";
import { Verdict } from "@/components/Verdict";
import { clip, formatReviewed, referenceGraph, SHARE_IMAGES } from "@/lib/seo";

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
      images: SHARE_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description,
      images: SHARE_IMAGES,
    },
  };
}

function sectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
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

  const toc = [
    ...guide.sections.map((section) => ({
      href: `#${sectionId(section.heading)}`,
      label: section.heading,
    })),
    { href: "#faq", label: "FAQ" },
    { href: "#sources", label: "Sources" },
  ];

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
    <article>
      <JsonLd data={jsonLd} />

      <header className="relative overflow-hidden bg-guide-band text-on-cat">
        <ScaleArt className="pointer-events-none absolute top-8 right-10 hidden h-32 w-32 text-on-cat opacity-35 lg:block" />
        <div className="relative mx-auto max-w-6xl px-5 py-8 sm:py-12 lg:pr-[22rem]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-cat">
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <span aria-hidden>/</span>
            <Link href="/guides" className="hover:text-gold">
              Guides
            </Link>
            <span aria-hidden>/</span>
            <span>{guide.title}</span>
          </nav>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="kicker text-gold">Guide</p>
            <ScaleArt className="h-10 w-10 shrink-0 text-on-cat opacity-80 lg:hidden" />
          </div>
          <h1 className="mt-2 max-w-4xl font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-on-cat">
            Last reviewed{" "}
            <time dateTime={guide.reviewed}>{formatReviewed(guide.reviewed)}</time>
            <span> · Editorial review, not a clinical review</span>
          </p>
          <p
            id="quick-answer"
            className="mt-5 max-w-3xl font-serif text-xl leading-snug sm:text-2xl sm:leading-snug"
          >
            {guide.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-x-14">
        <aside className="relative z-10 mt-4 lg:col-start-2 lg:row-start-1 lg:-mt-16">
          <div className="space-y-5 lg:sticky lg:top-20">
            <div className="overflow-hidden border border-rule bg-surface shadow-[0_18px_40px_-28px_rgba(28,42,74,0.45)]">
              <div className="h-1.5 bg-gold" />
              <div className="p-5">
              <p className="kicker text-ink-3">At a glance</p>
              <div className="mt-4">
                <EvidenceMeter evidence={guide.evidence} showNote />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-3">
                The grade is for the question in the title, not for every
                supplement named on the page.{" "}
                <Link
                  href="/how-we-rate"
                  className="underline underline-offset-2 hover:text-accent"
                >
                  How we rate evidence
                </Link>
                .
              </p>
              </div>
            </div>
            {supplements.length > 0 && (
              <div className="hidden border border-rule bg-surface p-5 lg:block">
                <p className="kicker text-ink-3">Entries mentioned</p>
                <ul className="mt-3 space-y-3">
                  {supplements.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/supplements/${s.slug}`} className="group block">
                        <span className="text-sm font-medium text-ink group-hover:text-accent">
                          {s.name}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-ink-3">
                          {s.summary}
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
          <Verdict>{guide.verdict}</Verdict>

          {guide.sections.map((section) => (
            <section
              key={section.heading}
              id={sectionId(section.heading)}
              className="prose-entry mt-12 border-t border-rule pt-8"
            >
              <h2 className="mb-4 font-serif text-2xl font-medium tracking-tight text-ink">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <RichText key={p.slice(0, 48)} text={p} />
              ))}
              {section.table && (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm leading-relaxed">
                    <thead>
                      <tr className="border-b-2 border-rule">
                        {section.table.headers.map((h) => (
                          <th key={h} scope="col" className="py-2 pr-4 font-medium text-ink">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-rule align-top">
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row" className="py-2.5 pr-3 font-medium text-ink">
                                {cell}
                              </th>
                            ) : (
                              <td key={i} className="py-2.5 pr-3 text-ink-2">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {(supplements.length > 0 || related.length > 0) && (
            <section className="mt-12 border-t border-rule pt-8" id="related">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
                Related reading
              </h2>
              <ul className="mt-4 border-t border-rule">
                {related.map((g) => (
                  <li key={g.slug} className="border-b border-rule py-4">
                    <Link
                      href={`/guides/${g.slug}`}
                      className="font-serif text-lg font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
                {supplements.map((s) => (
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

          <FaqList faqs={guide.faqs} />
          <SourceList citations={guide.citations} />
          <MedicalDisclaimer className="mt-8" />
        </div>
      </div>
      </div>
    </article>
  );
}
