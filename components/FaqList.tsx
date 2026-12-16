import type { Faq } from "@/lib/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-12 border-t border-rule pt-8" id="faq">
      <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">
        Frequently asked questions
      </h2>
      <ul className="mt-2">
        {faqs.map((faq) => (
          <li key={faq.question} className="border-b border-rule py-5">
            <h3 className="font-serif text-lg font-medium leading-snug text-ink">
              {faq.question}
            </h3>
            <p className="mt-2 font-serif text-[1.0625rem] leading-relaxed text-ink-2">
              {faq.answer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
