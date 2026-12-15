/**
 * Shown wherever the stack checker appears, before anyone uses it.
 *
 * The site's citations and typography make it look vetted. It is not: the
 * interaction rules were compiled from published sources but no clinician
 * has reviewed them. Closing that gap is the point of this component —
 * remove it once `data/interactions.ts` has actually been reviewed, and say
 * who reviewed it instead.
 */
export function ReviewNotice() {
  return (
    <aside
      role="note"
      className="flex gap-3 rounded-xl border border-sev-caution/30 bg-sev-caution-bg px-4 py-3.5"
    >
      <svg
        className="mt-0.5 h-4 w-4 shrink-0 text-sev-caution"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <circle cx="10" cy="10" r="7.5" />
        <path d="M10 6v4.5M10 13.5v.01" strokeLinecap="round" />
      </svg>
      <p className="text-sm leading-relaxed text-ink-2">
        <strong className="font-semibold text-sev-caution">
          Not clinically reviewed.
        </strong>{" "}
        Every rule here is sourced to the NIH Office of Dietary Supplements,
        NCCIH or a named trial, but no pharmacist or clinician has checked
        them. Use it to find questions worth asking, not to make a decision on
        your own.
      </p>
    </aside>
  );
}
