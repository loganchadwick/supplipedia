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
    label: "Take separately",
    dot: "bg-sev-timing",
  },
  synergy: {
    bg: "bg-sev-synergy-bg",
    fg: "text-sev-synergy",
    border: "border-sev-synergy/30",
    label: "Fine together",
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

const LIT_FILL: Record<string, string> = {
  strong: "bg-grade-strong-lit",
  moderate: "bg-grade-moderate-lit",
  limited: "bg-grade-limited-lit",
  weak: "bg-grade-weak-lit",
};

const LIT_TEXT: Record<string, string> = {
  strong: "text-grade-strong-lit",
  moderate: "text-grade-moderate-lit",
  limited: "text-grade-limited-lit",
  weak: "text-grade-weak-lit",
};

export function EvidenceMeter({
  evidence,
  showNote = false,
  onDark = false,
}: {
  evidence: string;
  showNote?: boolean;
  /** Use the light-on-dark grade colors. For forest sections in either scheme. */
  onDark?: boolean;
}) {
  const e = EVIDENCE_COPY[evidence] ?? EVIDENCE_COPY.limited;
  const fill = onDark ? (LIT_FILL[evidence] ?? LIT_FILL.limited) : e.fill;
  const text = onDark ? (LIT_TEXT[evidence] ?? LIT_TEXT.limited) : e.text;
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex shrink-0 gap-[3px]" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-2 w-3.5 ${i <= e.bars ? fill : onDark ? "bg-on-forest/20" : "bg-paper-3"}`}
          />
        ))}
      </div>
      <div className="min-w-0 leading-tight">
        <span className={`text-xs font-semibold ${text}`}>{e.label}</span>
        {showNote && (
          <span className={`mt-0.5 block text-xs font-normal ${onDark ? "text-on-forest-muted" : "text-ink-3"}`}>
            {e.note}
          </span>
        )}
      </div>
    </div>
  );
}
