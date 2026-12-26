import type { Metadata } from "next";
import Link from "next/link";
import { CopyCode } from "@/components/CopyCode";
import { CHECKER_OPTIONS, CHECKER_PATH, EMBED_PAGE_PATH, EMBED_PATH } from "@/lib/checker";
import { absoluteUrl, SHARE_IMAGES } from "@/lib/seo";

const TITLE = "Add the supplement checker to your site";
const DESCRIPTION =
  "Put a free supplement interaction checker on your own website. Copy a few lines of code. No account, no ads and no cookies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: EMBED_PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: EMBED_PAGE_PATH,
    type: "website",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: SHARE_IMAGES,
  },
};

// Google treats credit links in widgets as spam unless they are nofollow.
const CODE = `<iframe src="${absoluteUrl(EMBED_PATH)}" title="Supplement interaction checker" width="100%" height="700" style="border:0" loading="lazy"></iframe>
<p>Checker by <a href="${absoluteUrl("/")}" rel="nofollow">Supplipedia</a></p>`;

const H2 = "font-serif text-2xl font-medium tracking-tight text-ink";

export default function AddToYourSitePage() {
  return (
    <article>
      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-4xl px-5 py-8 sm:py-10">
          <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            {TITLE}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-snug sm:text-xl">
            Your readers can check {CHECKER_OPTIONS.length} supplements against each
            other without leaving your page. It is free, and there is no account
            to create.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-5 pb-6">
        <section className="mt-8">
          <h2 className={H2}>Copy this code</h2>
          <p className="mt-3 leading-relaxed text-ink-2">
            Paste it where you want the checker to appear. In WordPress, add a
            Custom HTML block and paste it there.
          </p>
          <CopyCode code={CODE} />
          <p className="mt-3 text-sm leading-relaxed text-ink-2">
            To make the box taller or shorter, change the number after{" "}
            <code>height</code>. You can remove the credit line if you prefer.
          </p>
        </section>

        <section className="mt-12 border-t border-rule pt-8">
          <h2 className={H2}>What your readers will see</h2>
          <iframe
            src={EMBED_PATH}
            title="Supplement interaction checker"
            width="100%"
            height={700}
            loading="lazy"
            className="mt-4"
          />
        </section>

        <section className="mt-12 border-t border-rule pt-8">
          <h2 className={H2}>Before you add it</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-2">
            <li>
              It checks supplements against other supplements. It does not check
              medicines.
            </li>
            <li>
              It is compiled from NIH pages and published studies. No pharmacist
              or doctor has reviewed it.
            </li>
            <li>
              It updates by itself when we change{" "}
              <Link
                href={CHECKER_PATH}
                className="text-accent underline underline-offset-[3px]"
              >
                the main checker
              </Link>
              .
            </li>
            <li>
              It sets no cookies and shows no ads. We count how often it loads
              and which site it loads on. The list a reader picks stays in their
              browser.
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
