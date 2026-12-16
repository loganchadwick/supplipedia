import { MEDICAL_DISCLAIMER } from "@/lib/seo";

export function MedicalDisclaimer({ className = "" }: { className?: string }) {
  return (
    <aside
      role="note"
      id="disclaimer"
      className={`rounded-xl border border-rule bg-paper-2 px-4 py-3.5 ${className}`}
    >
      <p className="text-sm leading-relaxed text-ink-2">
        <strong className="font-semibold text-ink">Not medical advice. </strong>
        {MEDICAL_DISCLAIMER}
      </p>
    </aside>
  );
}
