import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { EvidenceMeter } from "@/components/Severity";
import { SHARE_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guides and comparisons",
  description:
    "Straight answers to the supplement questions people actually search: which form to buy, what the trials found, and what to skip. Every claim cited.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides and comparisons",
    description:
      "Which magnesium, fish oil versus algae, melatonin dose, creatine and hair loss, and other cited comparisons.",
    url: "/guides",
    type: "website",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    images: SHARE_IMAGES,
  },
};

export default function GuidesIndex() {
  return (
    <div>
      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <p className="kicker text-gold">Questions</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          Guides and comparisons
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-on-forest-muted">
          {GUIDES.length} pages for questions a single supplement entry cannot
          answer: which form, whether a claim is true, and what is worth taking
          for a specific goal. Each one opens with a direct answer and cites
          the trials it relies on.
        </p>
        </div>
      </header>

      <ul className="mx-auto mt-0 max-w-6xl border-t border-transparent px-5">
        {GUIDES.map((g) => (
          <li key={g.slug} className="border-b border-rule">
            <Link
              href={`/guides/${g.slug}`}
              className="group grid gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-10"
            >
              <span>
                <h2 className="font-serif text-2xl font-medium text-ink group-hover:text-accent">
                  {g.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">
                  {g.summary}
                </p>
              </span>
              <span className="sm:pt-1.5">
                <EvidenceMeter evidence={g.evidence} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
