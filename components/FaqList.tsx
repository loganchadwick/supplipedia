import type { Faq } from "@/lib/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-12" id="faq">
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
        Frequently asked questions
      </h2>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {faqs.map((faq) => (
          <li key={faq.question} className="py-4">
            <h3 className="font-semibold leading-snug text-ink">{faq.question}</h3>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-2">
              {faq.answer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
