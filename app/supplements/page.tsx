import type { Metadata } from "next";
import Link from "next/link";
import { SUPPLEMENTS, CATEGORY_LABELS } from "@/data/supplements";
import { CATEGORY_STYLE, CategoryMark } from "@/components/CategoryMark";
import { EvidenceMeter } from "@/components/Severity";
import type { Category } from "@/lib/types";
import { SHARE_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Every supplement, A–Z",
  description:
    "Plain verdicts on every supplement we cover — what the trials found, which form to buy, what it interacts with, and whether it is worth your money.",
  alternates: { canonical: "/supplements" },
  openGraph: {
    title: "Every supplement, A–Z",
    description:
      "Plain verdicts on every supplement we cover — what the trials found, which form to buy, and whether it is worth taking.",
    url: "/supplements",
    type: "website",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    images: SHARE_IMAGES,
  },
};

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

export default function SupplementsIndex() {
  const grouped = ORDER.map((cat) => ({
    cat,
    label: CATEGORY_LABELS[cat],
    items: SUPPLEMENTS.filter((s) => s.category === cat).sort((a, b) =>
      a.name.localeCompare(b.name)
    ),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <header className="max-w-3xl border-l-4 border-accent pl-5">
        <p className="kicker text-accent">The reference</p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          Every supplement, A–Z
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-2">
          {SUPPLEMENTS.length} entries. Each one opens with a verdict rather
          than a disclaimer, and names the trial that settled the question where
          one exists. For form-versus-form and “does it work” questions, start
          with the{" "}
          <Link href="/guides" className="text-accent underline underline-offset-[3px]">
            guides
          </Link>
          .
        </p>
      </header>

      <nav
        aria-label="Jump to category"
        className="scroll-row sticky top-[6.5rem] z-30 -mx-5 mt-8 flex gap-2 overflow-x-auto border-y border-rule bg-paper/95 px-5 py-3 backdrop-blur-sm sm:top-16 sm:flex-wrap"
      >
        {grouped.map((g) => (
          <a
            key={g.cat}
            href={`#${g.cat}`}
            className="inline-flex h-10 shrink-0 items-center border border-rule bg-surface px-3 text-sm font-medium text-ink-2 transition-colors hover:border-ink hover:text-ink"
          >
            {g.label}
            <span className="ml-2 tabular-nums text-ink-3">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-16">
        {grouped.map((g) => (
          <section key={g.cat} id={g.cat}>
            <div className={`flex items-center gap-3 px-4 py-3 ${CATEGORY_STYLE[g.cat].soft}`}>
              <CategoryMark category={g.cat} className="h-8 w-8 shrink-0" />
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
                {g.label}
              </h2>
              <span className={`ml-auto text-sm font-semibold tabular-nums ${CATEGORY_STYLE[g.cat].mark}`}>
                {g.items.length}
              </span>
            </div>
            <ul>
              {g.items.map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link
                    href={`/supplements/${s.slug}`}
                    className="group grid gap-2 py-5 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] sm:items-start sm:gap-x-8"
                  >
                    <div className="order-1">
                      <h3 className="font-serif text-lg font-medium text-ink group-hover:text-accent">
                        {s.name}
                      </h3>
                      {s.aka && (
                        <p className="mt-0.5 text-xs text-ink-3">
                          {s.aka.slice(0, 2).join(" · ")}
                        </p>
                      )}
                    </div>
                    <p className="order-3 text-sm leading-relaxed text-ink-2 sm:order-2">
                      {s.summary}
                    </p>
                    <div className="order-2 sm:order-3 sm:pt-1 sm:justify-self-end">
                      <EvidenceMeter evidence={s.evidence} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
