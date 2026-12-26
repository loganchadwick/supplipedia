import type { Metadata } from "next";
import Link from "next/link";
import {
  CHECKED,
  DOUBLE,
  EXAMPLES,
  labelUrl,
  OVER,
  OVER_WITH_NIACINAMIDE,
  OVER_WITHOUT_MAGNESIUM,
  RESULTS,
  STEPS,
  STUDY_DATE,
  STUDY_DESCRIPTION,
  STUDY_FAQS,
  STUDY_PATH,
  STUDY_SOURCES,
  STUDY_TITLE,
} from "@/data/label-study";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { OnThisPage } from "@/components/OnThisPage";
import { SourceList } from "@/components/SourceList";
import { absoluteUrl, formatReviewed, ORG_ID, referenceGraph, SHARE_IMAGES } from "@/lib/seo";

const metaTitle = "1 in 12 supplements goes over the daily limit: label study";

export const metadata: Metadata = {
  title: metaTitle,
  description: STUDY_DESCRIPTION,
  alternates: { canonical: STUDY_PATH },
  openGraph: {
    title: STUDY_TITLE,
    description: STUDY_DESCRIPTION,
    url: STUDY_PATH,
    type: "article",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: STUDY_TITLE,
    description: STUDY_DESCRIPTION,
    images: SHARE_IMAGES,
  },
};

const n = (x: number) => x.toLocaleString("en-US");
const share = (over: number, checked: number) => (100 * over) / checked;
const percent = (p: number) => (p < 0.1 ? "under 0.1%" : `${p.toFixed(1)}%`);
const MAX_SHARE = Math.max(...RESULTS.map((r) => share(r.over, r.checked)));

const OVER_FILE = "/data/label-study-over-limit.csv";
const ALL_FILE = "/data/label-study-all-products.csv";

const H2 = "mb-4 font-serif text-2xl font-medium tracking-tight text-ink";
const SECTION = "mt-12 border-t border-rule pt-8";

export default function LabelStudyPage() {
  const reference = referenceGraph({
    path: STUDY_PATH,
    title: STUDY_TITLE,
    description: STUDY_DESCRIPTION,
    reviewed: STUDY_DATE,
    aboutName: "Vitamin and mineral supplements",
    citations: STUDY_SOURCES.map((c) => c.url),
    faqs: STUDY_FAQS,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Supplement label study", path: STUDY_PATH },
    ],
  });
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Supplement labels over the adult daily limit",
    description: STUDY_DESCRIPTION,
    url: absoluteUrl(STUDY_PATH),
    datePublished: STUDY_DATE,
    creator: { "@id": ORG_ID },
    isBasedOn: "https://dsld.od.nih.gov/",
    license: "https://creativecommons.org/publicdomain/zero/1.0/",
    isAccessibleForFree: true,
    distribution: [OVER_FILE, ALL_FILE].map((path) => ({
      "@type": "DataDownload",
      encodingFormat: "text/csv",
      contentUrl: absoluteUrl(path),
    })),
  };

  return (
    <article>
      <JsonLd data={reference} />
      <JsonLd data={dataset} />

      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
          <p className="kicker text-gold">Supplipedia label study</p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {STUDY_TITLE}
          </h1>
          <p className="mt-3 text-sm">
            Published <time dateTime={STUDY_DATE}>{formatReviewed(STUDY_DATE)}</time>
          </p>
          <p id="quick-answer" className="mt-5 max-w-3xl font-serif text-xl leading-snug sm:text-2xl sm:leading-snug">
            We checked {n(CHECKED)} supplement labels in a U.S. government
            database. If you take the smallest daily dose on the label, {OVER} of
            them ({percent(share(OVER, CHECKED))}) give you more of a vitamin or
            mineral than the official adult limit. That is before you count food
            or anything else you take.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pb-6">
        <OnThisPage
          items={[
            { href: "#results", label: "Results" },
            { href: "#meaning", label: "What it means" },
            { href: "#examples", label: "Examples" },
            { href: "#method", label: "How we did it" },
            { href: "#data", label: "Data" },
            { href: "#faq", label: "FAQ" },
            { href: "#sources", label: "Sources" },
          ]}
        />

        <section id="results" className="mt-10">
          <h2 className={H2}>Which nutrients go over</h2>
          <div className="prose-entry">
            <p>
              Vitamin D and magnesium account for most of it. About 1 in 10
              products with either one goes over. For vitamin D, the usual reason
              is a 5,000 IU pill, because the limit is 4,000 IU.
            </p>
            <p>
              {DOUBLE} products have at least twice the limit. Without magnesium,
              whose limit is there mainly to prevent diarrhea,{" "}
              {OVER_WITHOUT_MAGNESIUM} products (
              {percent(share(OVER_WITHOUT_MAGNESIUM, CHECKED))}) still go over.
            </p>
          </div>
          <table className="mt-6 w-full border-collapse text-left text-sm">
            <caption className="pb-3 text-left font-medium text-ink">
              Share of products with each nutrient that go over its adult limit
            </caption>
            <thead>
              <tr className="border-b-2 border-rule text-ink">
                <th scope="col" className="py-2 pr-4 font-medium">Nutrient and daily limit</th>
                <th scope="col" className="w-[42%] py-2 pr-4 font-medium sm:w-1/2">Share over the limit</th>
                <th scope="col" className="py-2 text-right font-medium">Products</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((r) => {
                const p = share(r.over, r.checked);
                return (
                  <tr key={r.key} className="border-b border-rule">
                    <th scope="row" className="py-2.5 pr-4 font-medium text-ink">
                      {r.slug ? (
                        <Link
                          href={`/supplements/${r.slug}`}
                          className="underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                        >
                          {r.name}
                        </Link>
                      ) : (
                        r.name
                      )}
                      <span className="block text-xs font-normal text-ink-3">{r.limit}</span>
                    </th>
                    <td className="py-2.5 pr-4">
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden
                          className="h-3.5 min-w-0.5 shrink-0 rounded-r-[4px] bg-accent-fill"
                          style={{ width: `${((p / MAX_SHARE) * 62).toFixed(2)}%` }}
                        />
                        <span className="tabular-nums text-ink">{percent(p)}</span>
                      </span>
                    </td>
                    <td className="py-2.5 text-right tabular-nums text-ink-2">
                      {n(r.over)} of {n(r.checked)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-3 text-sm leading-relaxed text-ink-3">
            A product can be over for more than one nutrient. By our rules, no
            product was over
            for vitamin E, selenium, copper, choline, molybdenum or phosphorus.
          </p>
        </section>

        <section id="meaning" className={`prose-entry ${SECTION}`}>
          <h2 className={H2}>What this does and does not mean</h2>
          <p>
            The limit is called the tolerable upper intake level. It is the most
            you can take every day with a low risk of harm. Going a little over it
            does not mean a product will hurt you, and doctors sometimes
            recommend more. It does mean you should have a reason, and that you
            should not add a second product with the same nutrient.
          </p>
          <p>
            These products are legal. The FDA says no law limits the serving size
            of a supplement, and it does not approve supplements before they are
            sold.
          </p>
          <p>
            We read labels. We did not test what is in the bottles, and we do not
            know how many people buy each product, so this is a share of products
            and not a share of sales.
          </p>
        </section>

        <section id="examples" className={SECTION}>
          <h2 className={H2}>Examples</h2>
          <p className="prose-entry text-ink-2">
            We chose one product for each of seven nutrients to show the range,
            from far over to slightly over. We checked each one against the photo
            of its label. Formulas change, so check the bottle.
          </p>
          <ul className="mt-5 border-t border-rule">
            {EXAMPLES.map((e) => (
              <li key={e.id} className="border-b border-rule py-4 text-sm leading-relaxed text-ink-2">
                <a
                  href={labelUrl(e.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-lg font-medium text-ink underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                >
                  {e.product}
                </a>
                <span className="block text-ink">
                  {e.daily} a day. The limit is {e.limit}.
                </span>
                <span className="block">What the label says: {e.labelSays}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="method" className={SECTION}>
          <h2 className={H2}>How we did it</h2>
          <div className="prose-entry">
            <p>
              <strong>Where the labels come from.</strong> The National
              Institutes of Health keeps a free database of U.S. supplement
              labels. Most are sent in by manufacturers, so it is large but it is
              not every product. We used the full file dated January 2026, which
              was still the current one when we checked on{" "}
              {formatReviewed(STUDY_DATE)}. We did not pick a sample. We used
              every label that met the rules below.
            </p>
          </div>
          <table className="mt-4 w-full border-collapse text-left text-sm">
            <caption className="sr-only">How we got from all labels to the products checked</caption>
            <tbody>
              {STEPS.map(([label, count]) => (
                <tr key={label} className="border-b border-rule">
                  <th scope="row" className="py-2 pr-4 font-normal text-ink-2">{label}</th>
                  <td className="py-2 text-right font-medium tabular-nums text-ink">{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="prose-entry mt-6">
            <p>
              <strong>Products no longer sold.</strong> We left out every label
              the database marks as off the market. We also left out labels added
              before 2023, because old entries are more likely to be out of date.
              Some products may still have been changed or dropped since.
            </p>
            <p>
              <strong>The daily amount.</strong> We multiplied the amount per
              serving by the fewest servings a day in the directions. If a label
              says to take 1 to 3 capsules, we counted 1. If there were no
              directions, we counted one serving. If the directions said only
              &ldquo;up to&rdquo; an amount, we did not count the product as over.
              Where the serving size and the directions did not clearly match, we
              read the directions one label at a time.
            </p>
            <p>
              <strong>The limits.</strong> We used the adult limits published by
              the NIH. For calcium, we used the higher limit for adults under 51.
              Exactly at the limit does not count as over.
            </p>
            <p>
              <strong>Limits that cover only some forms.</strong> For magnesium,
              we counted elemental magnesium, not the weight of the whole
              compound. For vitamin A, we counted only retinol forms and left out
              beta-carotene. When a label did not say how much was retinol, we
              did not count it as over. For folate, we counted only folic acid,
              not methylfolate or labels that do not name the form.
            </p>
            <p>
              <strong>Niacin is the biggest judgment call.</strong> The official
              35 mg limit covers all niacin supplements, but it is based on
              flushing, which niacinamide does not cause. We counted only
              products that name nicotinic acid or niacin as the form. If you
              count niacinamide too, the total rises to{" "}
              {n(OVER_WITH_NIACINAMIDE)} products, or{" "}
              {percent(share(OVER_WITH_NIACINAMIDE, CHECKED))}.
            </p>
            <p>
              <strong>Typing errors.</strong> The database has some, such as mg in
              place of mcg. We counted a product as over only when the amount
              matched the percent Daily Value listed for it. Boron has no Daily
              Value, so we left it out.
            </p>
            <p>
              <strong>Checking our work.</strong> We picked 100 of the {OVER}{" "}
              products at random and compared the amount and percent in our data
              with the photo of the label. All 100 matched. We used AI tools to
              sort the labels, read the directions and check the photos.
            </p>
            <p>
              Most of these rules lower the count, so the true share is more
              likely to be higher than ours than lower.
            </p>
          </div>
        </section>

        <section id="data" className={`prose-entry ${SECTION}`}>
          <h2 className={H2}>Get the data</h2>
          <p>
            You can use these numbers and files for free. Please credit
            Supplipedia and link to this page. The files list each product by its
            NIH label number, and you can look up any of them at{" "}
            <a href="https://dsld.od.nih.gov/" target="_blank" rel="noopener noreferrer">
              the NIH database
            </a>
            . Apart from the 100 we checked and the examples above, we have not
            compared the products in the files with their label photos.
          </p>
          <p>
            <a href={OVER_FILE} download data-track-click="label-study:over-csv">
              The {OVER} products over a limit (CSV)
            </a>
            <br />
            <a href={ALL_FILE} download data-track-click="label-study:all-csv">
              All {n(CHECKED)} products checked (CSV)
            </a>
          </p>
        </section>

        <FaqList faqs={STUDY_FAQS} />
        <SourceList citations={STUDY_SOURCES} />
        <MedicalDisclaimer className="mt-8" />
      </div>
    </article>
  );
}
