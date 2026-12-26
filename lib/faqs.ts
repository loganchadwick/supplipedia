import type { Evidence, Faq, Supplement } from "@/lib/types";

export const EVIDENCE_LABEL: Record<Evidence, string> = {
  strong: "Strong. Multiple large randomised trials agree.",
  moderate: "Moderate. Several trials support it, with meaningful limitations.",
  limited: "Limited. The trials are small or have not replicated well.",
  weak: "Weak. Large or well-designed trials found little or nothing, or the risks outweigh what has been shown.",
};

export function doseSentence(sup: Supplement): string {
  const range =
    sup.dose.low === sup.dose.high
      ? `${sup.dose.low} ${sup.dose.unit}`
      : `${sup.dose.low}–${sup.dose.high} ${sup.dose.unit}`;
  let text = `The usual range on this page is ${range}.`;
  if (sup.dose.low !== sup.dose.high) {
    text += ` A typical amount used here is ${sup.dose.typical} ${sup.dose.unit}.`;
  }
  if (sup.dose.note) {
    text += ` ${sup.dose.note.trim().replace(/\.$/, "")}.`;
  }
  return text;
}

export function supplementTitle(sup: Supplement): string {
  return sup.search?.title ?? `${sup.name}: dosage, benefits and evidence`;
}

/**
 * FAQs are restatements of fields already on the entry, plus any extra
 * questions the entry itself supplies. They do not add new claims.
 */
export function supplementFaqs(
  sup: Supplement,
  interactionTitles: string[],
  medicationNames: string[],
): Faq[] {
  const what = sup.aka?.length
    ? `${sup.summary} It is also sold as ${sup.aka.join(", ")}.`
    : sup.summary;

  const interactionAnswer = interactionTitles.length
    ? `Rules in this reference flag: ${interactionTitles.slice(0, 6).join("; ")}.`
    : "No supplement-to-supplement rule in this reference matches it on its own.";
  const medAnswer = medicationNames.length
    ? ` Medication classes called out on this page include ${medicationNames.slice(0, 8).join(", ")}.`
    : "";

  const side =
    sup.sideEffects ??
    "This page does not add a separate adverse-effect list beyond the verdict, the interaction rules, and the cited sources. Check those, and ask a pharmacist if you take prescription medicine.";

  const generated: Faq[] = [
    ...(sup.daily ? [{ question: sup.daily.question, answer: sup.daily.answer }] : []),
    { question: `What is ${sup.name}?`, answer: what },
    {
      question: `What is the usual dose of ${sup.name}?`,
      answer: `${doseSentence(sup)} ${sup.timingNote}`,
    },
    { question: `Who should consider ${sup.name}?`, answer: sup.verdict },
    {
      question: `How strong is the evidence for ${sup.name}?`,
      answer: `${EVIDENCE_LABEL[sup.evidence]} ${sup.evidenceNote}`,
    },
    { question: `What are the side effects of ${sup.name}?`, answer: side },
    {
      question: `What does ${sup.name} interact with?`,
      answer: `${interactionAnswer}${medAnswer} This is not a complete medication check.`,
    },
  ];

  const custom = sup.faqs ?? [];
  const seen = new Set(custom.map((f) => f.question));
  return [...custom, ...generated.filter((f) => !seen.has(f.question))];
}
