import type { Severity } from "@/lib/types";

export const SEV_STYLE: Record<
  Severity,
  { bg: string; fg: string; border: string; label: string; dot: string }
> = {
  avoid: {
    bg: "bg-sev-avoid-bg",
    fg: "text-sev-avoid",
    border: "border-sev-avoid/30",
    label: "Do not combine",
    dot: "bg-sev-avoid",
  },
  caution: {
    bg: "bg-sev-caution-bg",
    fg: "text-sev-caution",
    border: "border-sev-caution/30",
    label: "Caution",
    dot: "bg-sev-caution",
  },
  timing: {
    bg: "bg-sev-timing-bg",
    fg: "text-sev-timing",
    border: "border-sev-timing/30",
    label: "Timing",
    dot: "bg-sev-timing",
  },
  synergy: {
    bg: "bg-sev-synergy-bg",
    fg: "text-sev-synergy",
    border: "border-sev-synergy/30",
    label: "Works together",
    dot: "bg-sev-synergy",
  },
  info: {
    bg: "bg-sev-info-bg",
    fg: "text-sev-info",
    border: "border-sev-info/30",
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
      className={`inline-flex shrink-0 items-center gap-1.5 border ${s.border} ${s.bg} px-2 py-0.5 text-xs font-semibold ${s.fg} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

const EVIDENCE_COPY: Record<
  string,
  { label: string; bars: number; note: string; fill: string; text: string }
> = {
  strong: {
    label: "Strong evidence",
    bars: 4,
    note: "Multiple large randomised trials agree",
    fill: "bg-grade-strong",
    text: "text-grade-strong",
  },
  moderate: {
    label: "Moderate evidence",
    bars: 3,
    note: "Several trials, some disagreement or limitations",
    fill: "bg-grade-moderate",
    text: "text-grade-moderate",
  },
  limited: {
    label: "Limited evidence",
    bars: 2,
    note: "Small trials, or results that have not replicated well",
    fill: "bg-grade-limited",
    text: "text-grade-limited",
  },
  weak: {
    label: "Weak or negative evidence",
    bars: 1,
    note: "Large trials found little or no effect",
    fill: "bg-grade-weak",
    text: "text-grade-weak",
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
      <div className="flex gap-[3px]" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-2 w-3.5 ${i <= e.bars ? e.fill : "bg-paper-3"}`}
          />
        ))}
      </div>
      <div className="min-w-0 leading-tight">
        <span className={`text-xs font-semibold ${e.text}`}>{e.label}</span>
        {showNote && (
          <span className="mt-0.5 block text-xs font-normal text-ink-3">
            {e.note}
          </span>
        )}
      </div>
    </div>
  );
}
