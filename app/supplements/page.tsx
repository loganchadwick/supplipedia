import type { Metadata } from "next";
import Link from "next/link";
import { SUPPLEMENTS, CATEGORY_LABELS } from "@/data/supplements";
import { EvidenceMeter } from "@/components/Severity";
import type { Category } from "@/lib/types";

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
    <div className="mx-auto max-w-6xl px-5 py-14">
      <header className="max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">
          Every supplement, A–Z
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          {SUPPLEMENTS.length} entries. Each one opens with a verdict rather
          than a disclaimer, and names the trial that settled the question where
          one exists. For form-versus-form and “does it work” questions, start
          with the{" "}
          <Link href="/guides" className="text-accent underline underline-offset-2">
            guides
          </Link>
          .
        </p>
      </header>

      <nav
        aria-label="Jump to category"
        className="mt-8 flex flex-wrap gap-2 border-y border-rule py-4"
      >
        {grouped.map((g) => (
          <a
            key={g.cat}
            href={`#${g.cat}`}
            className="rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
          >
            {g.label}
            <span className="ml-1.5 text-ink-3">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="mt-12 space-y-14">
        {grouped.map((g) => (
          <section key={g.cat} id={g.cat} className="scroll-mt-20">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
              {g.label}
            </h2>
            <ul className="mt-5 divide-y divide-rule border-y border-rule">
              {g.items.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/supplements/${s.slug}`}
                    className="group grid gap-x-6 gap-y-2 py-5 transition-colors hover:bg-paper-2 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] sm:items-start"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-accent">
                        {s.name}
                      </h3>
                      {s.aka && (
                        <p className="text-xs text-ink-3">
                          {s.aka.slice(0, 2).join(" · ")}
                        </p>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-ink-2">
                      {s.summary}
                    </p>
                    <div className="sm:pt-1">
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
