import type { Metadata } from "next";
import { PROGRAMS } from "@/lib/affiliates";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description:
    "How Supplipedia makes money, which programmes we are in, and the rules we follow about commercial links.",
  alternates: { canonical: "/disclosure" },
};

export default function Disclosure() {
  return (
    <div>
      <header className="bg-forest text-on-forest">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:py-14">
      <p className="kicker text-gold">Money</p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
        Affiliate disclosure
      </h1>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-5 py-10">

      <div className="prose-entry mt-6">
        <p>
          <strong>
            Right now, Supplipedia carries no affiliate links and earns no
            money.
          </strong>{" "}
          There is nothing on this site that pays us if you buy something. No
          purchase buttons, no tracking codes, no commission.
        </p>
        <p>
          That is a deliberate choice rather than an oversight. A reference
          site that earns money when you buy supplements has an interest in
          you buying supplements, and this one is built largely around telling
          people which ones to skip. Until there is a way to fund it that does
          not pull against that, it is funded by nobody.
        </p>
        <p>
          If that changes, this page changes first, and every commercial link
          will be labelled on the page it appears on — not disclosed only
          here. The plumbing below is switched off; it is listed so you can see
          exactly what would be turned on, and what it would pay us.
        </p>

        <h2 className="mb-3 mt-10 font-serif text-2xl font-medium tracking-tight text-ink">
          Programmes, all currently disabled
        </h2>
      </div>

      <ul className="mt-4 space-y-3">
        {PROGRAMS.map((p) => (
          <li
            key={p.key}
            className="border border-rule bg-surface px-4 py-3.5"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-ink">{p.name}</span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider ${
                  p.enabled
                    ? "border-sev-synergy/25 bg-sev-synergy-bg text-sev-synergy"
                    : "border-sev-info/25 bg-sev-info-bg text-sev-info"
                }`}
              >
                {p.enabled ? "Active" : "Not active"}
              </span>
            </div>
            {p.note && (
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                {p.note}
              </p>
            )}
          </li>
        ))}
      </ul>

      <div className="prose-entry mt-10">
        <h2 className="mb-3 font-serif text-2xl font-medium tracking-tight text-ink">
          The rules we follow
        </h2>
        <p>
          <strong>Links never decide the verdict.</strong> Entries are written
          first. If links are ever added, they attach afterwards to whatever
          survived — and never to an entry that concludes a supplement is not
          worth taking.
        </p>
        <p>
          <strong>We do not take payment for coverage.</strong> No brand has
          paid to appear here, to be reviewed, or to be ranked. If that ever
          changes it will be labelled on the page itself, in the same size type
          as everything else.
        </p>
        <p>
          <strong>Links are marked for machines too.</strong> Every commercial
          link carries <code>rel=&quot;sponsored nofollow&quot;</code>, which is
          what Google asks for and what an honest site does whether or not
          anyone checks.
        </p>
        <p>
          <strong>We do not run a store.</strong> Supplipedia does not sell
          supplements, does not have a house brand, and is not building toward
          one. The moment a reference site has its own product line, its
          recommendations stop meaning anything.
        </p>

        <h2 className="mb-3 mt-10 font-serif text-2xl font-medium tracking-tight text-ink">
          Not medical advice
        </h2>
        <p>
          Nothing here is medical advice, diagnosis or treatment, and no part of
          this site establishes a clinical relationship. The entries are
          compiled from general published data: they cannot know your kidney
          function, your liver function, your pregnancy status, your blood
          results or your full medication list. Talk to a doctor or pharmacist
          before you start, stop or change anything — and in particular before
          stopping a prescribed medication, which this site will never tell you
          to do.
        </p>
      </div>
      </div>
    </div>
  );
}
