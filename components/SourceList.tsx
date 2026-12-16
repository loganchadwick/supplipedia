import type { Citation } from "@/lib/types";

export function SourceList({ citations }: { citations: Citation[] }) {
  return (
    <section className="mt-12 border-t border-rule pt-8" id="sources">
      <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
        Sources
      </h2>
      <ol className="mt-5 space-y-4">
        {citations.map((c, i) => (
          <li
            key={c.url}
            className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 text-sm"
          >
            <span className="font-serif text-base tabular-nums text-accent">
              {i + 1}
            </span>
            <span className="min-w-0">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
              >
                {c.label}
              </a>
              {c.supports && (
                <span className="mt-1 block text-sm leading-relaxed text-ink-3">
                  {c.supports}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
