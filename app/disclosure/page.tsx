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
    <div className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">
        Affiliate disclosure
      </h1>

      <div className="prose-entry mt-6">
        <p>
          <strong>
            Supplipedia earns commission when you buy through some of the links
            on this site.
          </strong>{" "}
          It costs you nothing extra — the retailer pays it out of their margin.
          This is required disclosure under the US Federal Trade
          Commission&rsquo;s endorsement guidelines, and it is on every page
          that carries a commercial link, not buried here.
        </p>

        <h2 className="mb-3 mt-10 font-serif text-2xl font-semibold tracking-tight text-ink">
          Programmes we are in
        </h2>
      </div>

      <ul className="mt-4 space-y-3">
        {PROGRAMS.map((p) => (
          <li
            key={p.key}
            className="rounded-xl border border-rule bg-white px-4 py-3.5"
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
        <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-ink">
          The rules we follow
        </h2>
        <p>
          <strong>Links never decide the verdict.</strong> Entries are written
          first, and the links are attached afterwards to whatever survived.
          Where we conclude a supplement is not worth taking, there are no
          purchase links on that page at all — look at the entries for vitamin
          E, ginkgo or saw palmetto and you will find none.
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

        <h2 className="mb-3 mt-10 font-serif text-2xl font-semibold tracking-tight text-ink">
          Not medical advice
        </h2>
        <p>
          Nothing here is medical advice, diagnosis or treatment, and no part of
          this site establishes a clinical relationship. The stack checker works
          from general published data: it cannot know your kidney function, your
          liver function, your pregnancy status, your blood results or your full
          medication list. Talk to a doctor or pharmacist before you start,
          stop or change anything — and in particular before stopping a
          prescribed medication, which this site will never tell you to do.
        </p>
      </div>
    </div>
  );
}
