import type { Metadata } from "next";
import Link from "next/link";
import InteractionChecker from "@/components/InteractionChecker";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { SourceList } from "@/components/SourceList";
import { SEVERITY_ORDER } from "@/lib/check-pairs";
import {
  CHECKER_OPTIONS,
  CHECKER_PATH,
  CHECKER_REVIEWED,
  CHECKER_RULES,
  EMBED_PAGE_PATH,
  checkerName,
} from "@/lib/checker";
import { absoluteUrl, formatReviewed, referenceGraph, SHARE_IMAGES } from "@/lib/seo";
import type { Citation, Faq, InteractionRule, Severity } from "@/lib/types";

const TITLE = "Supplement interaction checker";
const META_TITLE = "Supplement interaction checker: what not to combine";
const DESCRIPTION =
  "Pick your vitamins and supplements to see which ones to avoid together, which to take at different times, and which are fine. Free, with sources.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CHECKER_PATH },
  openGraph: {
    title: META_TITLE,
    description: DESCRIPTION,
    url: CHECKER_PATH,
    type: "website",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: DESCRIPTION,
    images: SHARE_IMAGES,
  },
};

const FAQS: Faq[] = [
  {
    question: "Which supplements should not be taken together?",
    answer:
      "Do not combine 5-HTP, St. John's wort, or SAMe with each other. Do not combine yohimbine with caffeine. Do not combine kava with ashwagandha, green tea extract, or other supplements linked to liver injury, or with sleep aids such as melatonin and valerian. Take calcium at a different meal from iron and zinc.",
  },
  {
    question: "Which vitamins and minerals should I take at different times?",
    answer:
      "Take calcium apart from iron and from zinc. Take iron apart from zinc if your iron dose is 25 mg or more. Keep iron away from tea, coffee, green tea extract, turmeric, and psyllium. No study has set an exact number of hours for the mineral pairs, so different meals is a practical rule.",
  },
  {
    question: "What does it mean if a pair is not in the list?",
    answer:
      "It means we have not checked that pair. It does not mean the pair is safe. Most supplement combinations have never been studied together.",
  },
  {
    question: "Does this check medications?",
    answer:
      "No. It only checks supplements against other supplements. Some supplements, St. John's wort in particular, interact with many medicines. If you take any medicine, show a pharmacist everything you take.",
  },
];

const GROUPS: Record<Severity, string> = {
  avoid: "Do not combine",
  caution: "Be careful",
  timing: "Take at different times",
  info: "Not settled",
  synergy: "Fine together at normal doses",
};

function sameMembers(rule: InteractionRule) {
  return rule.a.length === rule.b.length && rule.a.every((s) => rule.b.includes(s));
}

function Names({ slugs }: { slugs: string[] }) {
  return slugs.map((slug, i) => (
    <span key={slug}>
      {i > 0 && (i === slugs.length - 1 ? " or " : ", ")}
      <Link
        href={`/supplements/${slug}`}
        className="underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
      >
        {checkerName(slug)}
      </Link>
    </span>
  ));
}

function Pairing({ rule }: { rule: InteractionRule }) {
  if (sameMembers(rule)) {
    return (
      <>
        Any two of: <Names slugs={rule.a} />
      </>
    );
  }
  return (
    <>
      <Names slugs={rule.a} /> with <Names slugs={rule.b} />
    </>
  );
}

function uniqueCitations(): Citation[] {
  const seen = new Map<string, Citation>();
  for (const c of CHECKER_RULES.flatMap((r) => r.citations ?? [])) {
    if (!seen.has(c.url)) seen.set(c.url, { label: c.label, url: c.url });
  }
  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}

export default function InteractionCheckerPage() {
  const citations = uniqueCitations();
  const graph = referenceGraph({
    path: CHECKER_PATH,
    title: TITLE,
    description: DESCRIPTION,
    reviewed: CHECKER_REVIEWED,
    aboutName: "Interactions between dietary supplements",
    aboutType: "Thing",
    citations: citations.map((c) => c.url),
    faqs: FAQS,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: TITLE, path: CHECKER_PATH },
    ],
  });

  return (
    <article>
      <JsonLd data={graph} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: TITLE,
          url: absoluteUrl(CHECKER_PATH),
          description: DESCRIPTION,
          applicationCategory: "HealthApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />

      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-4xl px-5 py-8 sm:py-10">
          <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {TITLE}
          </h1>
          <p id="quick-answer" className="mt-4 max-w-2xl font-serif text-lg leading-snug sm:text-xl">
            Pick the supplements you take. You will see which ones to avoid
            together, which to take at different times, and which are fine.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pb-6">
        <div className="mt-6 sm:mt-8">
          <InteractionChecker options={CHECKER_OPTIONS} rules={CHECKER_RULES} />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-2">
          Last updated{" "}
          <time dateTime={CHECKER_REVIEWED}>{formatReviewed(CHECKER_REVIEWED)}</time>.
          Compiled from NIH pages and published studies. No pharmacist or
          doctor has reviewed it.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          Do you run a website?{" "}
          <Link
            href={EMBED_PAGE_PATH}
            className="text-accent underline underline-offset-[3px]"
          >
            Add this checker to your own site for free
          </Link>
          .
        </p>

        <section className="mt-12 border-t border-rule pt-8" id="chart">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
            Every combination in the checker
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            For the reasoning behind the vitamin and mineral pairs, read{" "}
            <Link
              href="/guides/supplements-not-to-take-together"
              className="text-accent underline underline-offset-[3px]"
            >
              what vitamins and supplements should not be taken together
            </Link>
            .
          </p>

          {SEVERITY_ORDER.map((severity) => {
            const rules = CHECKER_RULES.filter((r) => r.severity === severity);
            if (!rules.length) return null;
            return (
              <section key={severity} className="mt-9">
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {GROUPS[severity]}
                </h3>
                <ul className="mt-3 border-t border-rule">
                  {rules.map((rule) => (
                    <li
                      key={rule.id}
                      className="grid gap-x-8 gap-y-1.5 border-b border-rule py-4 sm:grid-cols-2"
                    >
                      <div>
                        <h4 className="font-semibold text-ink">{rule.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-ink-2">
                          <Pairing rule={rule} />
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-2">{rule.action}</p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </section>

        <FaqList faqs={FAQS} />
        <SourceList citations={citations} />
        <MedicalDisclaimer className="mt-8" />
      </div>
    </article>
  );
}
