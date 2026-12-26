import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BY_SLUG } from "@/data/supplements";
import { BY_REVIEW, REVIEWS } from "@/data/reviews";
import { DataTable } from "@/components/DataTable";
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
  return REVIEWS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const review = BY_REVIEW[slug];
  if (!review) return {};
  const description = clip(review.description);
  return {
    title: review.metaTitle,
    description,
    alternates: { canonical: `/reviews/${review.slug}` },
    openGraph: {
      title: review.metaTitle,
      description,
      url: `/reviews/${review.slug}`,
      type: "article",
      images: SHARE_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: review.metaTitle,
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

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const review = BY_REVIEW[slug];
  if (!review) notFound();

  const supplements = review.relatedSupplements
    .map((s) => BY_SLUG[s])
    .filter((s) => Boolean(s));
  const others = REVIEWS.filter((r) => r.slug !== review.slug);

  const toc = [
    ...review.sections.map((section) => ({
      href: `#${sectionId(section.heading)}`,
      label: section.heading,
    })),
    { href: "#faq", label: "FAQ" },
    { href: "#sources", label: "Sources" },
  ];

  const jsonLd = referenceGraph({
    path: `/reviews/${review.slug}`,
    title: review.title,
    description: review.description,
    reviewed: review.reviewed,
    aboutName: review.product,
    citations: review.citations.map((c) => c.url),
    faqs: review.faqs,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Brand reviews", path: "/reviews" },
      { name: review.title, path: `/reviews/${review.slug}` },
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
            <Link href="/reviews" className="hover:text-gold">
              Brand reviews
            </Link>
            <span aria-hidden>/</span>
            <span>{review.product}</span>
          </nav>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="kicker text-gold">Brand review</p>
            <ScaleArt className="h-10 w-10 shrink-0 text-on-cat opacity-80 lg:hidden" />
          </div>
          <h1 className="mt-2 max-w-4xl font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {review.title}
          </h1>
          <p className="mt-3 text-sm text-on-cat">
            Label, price and studies checked{" "}
            <time dateTime={review.reviewed}>{formatReviewed(review.reviewed)}</time>
            <span> · Editorial review, not a clinical review</span>
          </p>
          <p
            id="quick-answer"
            className="mt-5 max-w-3xl font-serif text-xl leading-snug sm:text-2xl sm:leading-snug"
          >
            {review.summary}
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
                <EvidenceMeter evidence={review.evidence} showNote />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-3">
                The grade is for {review.gradeFor}.{" "}
                <Link
                  href="/how-we-rate"
                  className="underline underline-offset-2 hover:text-accent"
                >
                  How we rate evidence
                </Link>
                .
              </p>
              <dl className="mt-4 border-t border-rule">
                {review.facts.map(([name, value]) => (
                  <div key={name} className="border-b border-rule py-2.5 text-sm">
                    <dt className="text-xs text-ink-3">{name}</dt>
                    <dd className="mt-0.5 text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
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
          <Verdict>{review.verdict}</Verdict>
          <aside
            role="note"
            className="mt-5 border-l-[3px] border-gold bg-surface px-4 py-3.5 text-sm leading-relaxed text-ink-2"
          >
            <strong className="font-semibold text-ink">How we reviewed it.</strong>{" "}
            We read the product&rsquo;s label information and the published
            research. We have not taken {review.product} or tested it in a lab.{" "}
            {review.company} did not pay for this page, and we earn nothing if
            you buy it. Formulas and prices change, so check the bottle.
          </aside>

          {review.sections.map((section) => (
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
              {section.table && <DataTable {...section.table} />}
            </section>
          ))}

          {(supplements.length > 0 || others.length > 0) && (
            <section className="mt-12 border-t border-rule pt-8" id="related">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
                Related reading
              </h2>
              <ul className="mt-4 border-t border-rule">
                {others.map((g) => (
                  <li key={g.slug} className="border-b border-rule py-4">
                    <Link
                      href={`/reviews/${g.slug}`}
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

          <FaqList faqs={review.faqs} />
          <SourceList citations={review.citations} />
          <MedicalDisclaimer className="mt-8" />
        </div>
      </div>
      </div>
    </article>
  );
}
