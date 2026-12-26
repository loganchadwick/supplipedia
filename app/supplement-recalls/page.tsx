import type { Metadata } from "next";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { RecallList } from "@/components/RecallList";
import { SHARE_IMAGES } from "@/lib/seo";

const PATH = "/supplement-recalls";
const TITLE = "Supplement recalls and FDA warnings";
const DESCRIPTION =
  "Every supplement recall and FDA warning we can find from the last 12 months, in plain English and updated daily. Search for a product you take.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website", images: SHARE_IMAGES },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: SHARE_IMAGES },
};

const LINK = "text-accent underline underline-offset-[3px]";
const H2 = "font-serif text-2xl font-medium text-ink";

export default function SupplementRecalls() {
  return (
    <div>
      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <p className="kicker text-gold">Updated daily from the FDA</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">
            {TITLE}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-on-forest-muted">
            Supplements that were recalled or that the FDA warned about in the
            last 12 months, and products sold like supplements, such as honey
            and chocolate for sexual performance. Each entry links to the FDA.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <section className="mb-10 max-w-3xl border-l-[3px] border-verdict-bar bg-verdict px-5 py-5">
          <h2 className={H2}>If you take something on this list</h2>
          <p className="mt-2 leading-relaxed text-ink">
            Open the FDA link and check that your product and lot number match.
            If they do, do not take any more until you have talked to a doctor
            or pharmacist. Call them right away if the entry names a steroid
            such as dexamethasone, because stopping suddenly can also be
            harmful. If you feel seriously unwell, call 911. You can{" "}
            <a
              className={LINK}
              href="https://www.fda.gov/food/dietary-supplements/how-report-problem-dietary-supplements"
            >
              report a bad reaction to the FDA
            </a>
            .
          </p>
        </section>

        <RecallList />

        <section className="mt-14 max-w-3xl space-y-4 leading-relaxed text-ink-2">
          <h2 className={H2}>What the FDA risk levels mean</h2>
          <p>
            The FDA gives most recalls a class after it reviews them. Class I is
            the most serious: there is a reasonable chance the product will
            cause serious harm or death. Class II products may cause temporary
            harm, or have a small chance of causing serious harm. Class III
            products are not likely to cause harm. These are{" "}
            <a
              className={LINK}
              href="https://www.fda.gov/safety/industry-guidance-recalls/recalls-background-and-definitions"
            >
              the FDA&apos;s definitions
            </a>{" "}
            in shorter words. An entry with no class may not have been reviewed yet.
          </p>
          <h2 className={`${H2} pt-4`}>What this list can miss</h2>
          <p>
            A computer program builds this list from the FDA&apos;s public
            recall notices, recall records and health fraud warnings. The FDA
            says it cannot test every product sold as a supplement, so a product
            that is not here has not been shown to be safe. A company may also
            have fixed the problem since the date shown. The FDA&apos;s own page
            is always the final word.
          </p>
        </section>

        <MedicalDisclaimer className="mt-12 max-w-3xl" />
      </div>
    </div>
  );
}
