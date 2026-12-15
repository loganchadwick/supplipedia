import type { Metadata } from "next";
import { Suspense } from "react";
import StackChecker from "@/components/StackChecker";
import { ReviewNotice } from "@/components/ReviewNotice";
import { SUPPLEMENTS } from "@/data/supplements";
import { INTERACTION_RULES, MEDICATION_RULES } from "@/data/interactions";

export const metadata: Metadata = {
  title: "Supplement stack checker — interactions, doses and timing",
  description:
    "Add your supplements and medications and see interactions, duplicate dosing against upper limits, timing conflicts and a schedule. Free, no account, nothing leaves your browser.",
  alternates: { canonical: "/stack-checker" },
  // Unlisted, not deleted. The tool still works for anyone with the link,
  // but it stays out of search until the interaction rules behind it have
  // been reviewed by a clinician. Remove this override and the matching
  // disallow in app/robots.ts together.
  robots: { index: false, follow: false },
};

export default function StackCheckerPage() {
  const ruleCount = INTERACTION_RULES.length + MEDICATION_RULES.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Supplipedia Stack Checker",
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Checks supplement stacks for interactions, duplicate dosing against upper intake limits, and timing conflicts with medication.",
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-ink">
          Supplement stack checker
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          Add what you take. We check it against {ruleCount} interaction rules
          and the published upper intake limits, then tell you what to do about
          anything we find.
        </p>
        <dl className="mt-7 grid gap-4 border-y border-rule py-5 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
              Covered
            </dt>
            <dd className="mt-1 text-sm text-ink-2">
              {SUPPLEMENTS.length} supplements, 23 medication classes
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
              Privacy
            </dt>
            <dd className="mt-1 text-sm text-ink-2">
              Runs entirely in your browser. No account, no email, no server.
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-ink-3">
              Sources
            </dt>
            <dd className="mt-1 text-sm text-ink-2">
              NIH Office of Dietary Supplements, NCCIH, and named trials
            </dd>
          </div>
        </dl>
      </header>

      <div className="mt-8">
        <ReviewNotice />
      </div>

      <div className="mt-10">
        <Suspense fallback={<div className="h-96" />}>
          <StackChecker />
        </Suspense>
      </div>

      <section className="mt-20 max-w-3xl border-t border-rule pt-10">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
          How the check works
        </h2>
        <div className="prose-entry mt-4">
          <p>
            Four separate passes run over whatever you enter. The first adds up
            every nutrient across every product and compares the total against
            the Tolerable Upper Intake Level set by the Food and Nutrition
            Board. This is the pass that catches the multivitamin problem: a
            one-a-day contributes fifteen or twenty nutrients, and nobody reads
            that panel before adding a standalone zinc tablet.
          </p>
          <p>
            The second pass matches your items against interaction rules — some
            keyed to specific supplements, most keyed to shared properties like
            antiplatelet activity or serotonin effects, which is how the tool
            catches combinations it has no specific rule for.
          </p>
          <p>
            The third pass checks your medications. This is where the genuinely
            serious findings live. St John&rsquo;s Wort causing contraceptive
            failure, minerals blocking a thyroid tablet, potassium on an ACE
            inhibitor — these are the interactions that put people in hospital,
            and they are invisible unless someone sees the whole list.
          </p>
          <p>
            The fourth builds a schedule, separating the things that block each
            other. Iron needs an empty stomach and nothing calcium-containing
            within two hours. Fat-soluble vitamins need a meal with fat in it.
            Getting the timing right is free, and it does more for absorption
            than paying extra for a premium brand.
          </p>
          <p>
            <strong>What it cannot do:</strong> it does not know your kidney
            function, your liver function, whether you are pregnant, or what
            your blood tests say. It does not cover every medication or every
            supplement on the market. Treat a flag as a reason to ask a
            pharmacist, who can do this properly and will do it for nothing.
          </p>
        </div>
      </section>
    </div>
  );
}
