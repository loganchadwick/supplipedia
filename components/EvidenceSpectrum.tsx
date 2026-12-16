import type { Evidence } from "@/lib/types";

const LIT: Record<Evidence, { bar: string; text: string; label: string }> = {
  strong: { bar: "bg-grade-strong-lit", text: "text-grade-strong-lit", label: "Strong" },
  moderate: { bar: "bg-grade-moderate-lit", text: "text-grade-moderate-lit", label: "Moderate" },
  limited: { bar: "bg-grade-limited-lit", text: "text-grade-limited-lit", label: "Limited" },
  weak: { bar: "bg-grade-weak-lit", text: "text-grade-weak-lit", label: "Weak" },
};

/** Proportional bar of the catalog's evidence grades. Meant for a dark field. */
export function EvidenceSpectrum({
  counts,
}: {
  counts: { key: Evidence; count: number }[];
}) {
  const total = counts.reduce((sum, c) => sum + c.count, 0) || 1;
  const summary = counts
    .map((c) => `${c.count} ${LIT[c.key].label.toLowerCase()}`)
    .join(", ");

  return (
    <div>
      <div
        className="flex h-3 overflow-hidden bg-on-forest/15"
        role="img"
        aria-label={`Evidence across the catalog: ${summary}`}
      >
        {counts.map((c) => (
          <span
            key={c.key}
            className={LIT[c.key].bar}
            style={{ width: `${(c.count / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {counts.map((c) => (
          <li key={c.key} className="min-w-0">
            <span className={`flex items-center gap-2 text-xs font-semibold ${LIT[c.key].text}`}>
              <span className={`h-2 w-2 ${LIT[c.key].bar}`} aria-hidden />
              {LIT[c.key].label}
            </span>
            <span className="mt-1 block font-serif text-2xl tabular-nums leading-none text-on-forest">
              {c.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
