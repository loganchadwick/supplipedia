import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { EvidenceMeter } from "@/components/Severity";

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
  },
};

export default function GuidesIndex() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <header className="max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">
          Guides and comparisons
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          {GUIDES.length} pages for questions a single supplement entry cannot
          answer: which form, whether a claim is true, and what is worth taking
          for a specific goal. Each one opens with a direct answer and cites
          the trials it relies on.
        </p>
      </header>

      <ul className="mt-10 divide-y divide-rule border-y border-rule">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/guides/${g.slug}`}
              className="group grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start"
            >
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink group-hover:text-accent">
                  {g.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                  {g.summary}
                </p>
              </div>
              <div className="sm:pt-1">
                <EvidenceMeter evidence={g.evidence} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
