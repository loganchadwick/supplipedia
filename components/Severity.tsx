import type { Severity } from "@/lib/types";

export const SEV_STYLE: Record<
  Severity,
  { bg: string; fg: string; border: string; label: string; dot: string }
> = {
  avoid: {
    bg: "bg-sev-avoid-bg",
    fg: "text-sev-avoid",
    border: "border-sev-avoid/25",
    label: "Do not combine",
    dot: "bg-sev-avoid",
  },
  caution: {
    bg: "bg-sev-caution-bg",
    fg: "text-sev-caution",
    border: "border-sev-caution/25",
    label: "Caution",
    dot: "bg-sev-caution",
  },
  timing: {
    bg: "bg-sev-timing-bg",
    fg: "text-sev-timing",
    border: "border-sev-timing/25",
    label: "Timing",
    dot: "bg-sev-timing",
  },
  synergy: {
    bg: "bg-sev-synergy-bg",
    fg: "text-sev-synergy",
    border: "border-sev-synergy/25",
    label: "Works together",
    dot: "bg-sev-synergy",
  },
  info: {
    bg: "bg-sev-info-bg",
    fg: "text-sev-info",
    border: "border-sev-info/25",
    label: "Note",
    dot: "bg-sev-info",
  },
};

export function SeverityBadge({
  severity,
  label,
  className = "",
}: {
  severity: Severity;
  /** Overrides the default wording for this severity. */
  label?: string;
  className?: string;
}) {
  const s = SEV_STYLE[severity];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border ${s.border} ${s.bg} px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${s.fg} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

const EVIDENCE_COPY: Record<string, { label: string; bars: number; note: string }> = {
  strong: {
    label: "Strong evidence",
    bars: 4,
    note: "Multiple large randomised trials agree",
  },
  moderate: {
    label: "Moderate evidence",
    bars: 3,
    note: "Several trials, some disagreement or limitations",
  },
  limited: {
    label: "Limited evidence",
    bars: 2,
    note: "Small trials, or results that have not replicated well",
  },
  weak: {
    label: "Weak or negative evidence",
    bars: 1,
    note: "Large trials found little or no effect",
  },
};

export function EvidenceMeter({
  evidence,
  showNote = false,
}: {
  evidence: string;
  showNote?: boolean;
}) {
  const e = EVIDENCE_COPY[evidence] ?? EVIDENCE_COPY.limited;
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="flex items-end gap-[3px]"
        role="img"
        aria-label={`${e.label}: ${e.bars} of 4`}
      >
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`w-1.5 rounded-sm ${
              i <= e.bars ? "bg-accent" : "bg-paper-3"
            }`}
            style={{ height: `${5 + i * 3}px` }}
          />
        ))}
      </div>
      <div className="leading-tight">
        <span className="text-xs font-semibold text-ink">{e.label}</span>
        {showNote && (
          <span className="block text-xs text-ink-3">{e.note}</span>
        )}
      </div>
    </div>
  );
}
