"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SUPPLEMENTS, BY_SLUG, CATEGORY_LABELS } from "@/data/supplements";
import { MEDICATIONS } from "@/data/interactions";
import { analyseStack } from "@/lib/engine";
import type { StackItem } from "@/lib/types";
import { SEV_STYLE, SeverityBadge } from "@/components/Severity";

const PRESETS: { name: string; blurb: string; items: StackItem[]; meds: string[] }[] =
  [
    {
      name: "The standard wellness shelf",
      blurb: "Multivitamin, D, fish oil, magnesium — and three hidden problems",
      items: [
        { slug: "multivitamin", dose: 1 },
        { slug: "vitamin-d3", dose: 5000 },
        { slug: "fish-oil", dose: 1000 },
        { slug: "magnesium-glycinate", dose: 200 },
        { slug: "zinc", dose: 50 },
      ],
      meds: [],
    },
    {
      name: "Lifting stack",
      blurb: "Creatine, caffeine, beta-alanine, whey",
      items: [
        { slug: "creatine", dose: 5 },
        { slug: "caffeine", dose: 200 },
        { slug: "beta-alanine", dose: 4 },
        { slug: "whey-protein", dose: 25 },
        { slug: "citrulline", dose: 8 },
      ],
      meds: [],
    },
    {
      name: "Sleep and stress",
      blurb: "Melatonin, ashwagandha, magnesium, valerian",
      items: [
        { slug: "melatonin", dose: 10 },
        { slug: "ashwagandha", dose: 600 },
        { slug: "magnesium-glycinate", dose: 400 },
        { slug: "valerian", dose: 450 },
        { slug: "l-theanine", dose: 200 },
      ],
      meds: [],
    },
    {
      name: "Over 60, on medication",
      blurb: "A realistic stack alongside a statin and levothyroxine",
      items: [
        { slug: "multivitamin", dose: 1 },
        { slug: "calcium", dose: 600 },
        { slug: "vitamin-d3", dose: 2000 },
        { slug: "fish-oil", dose: 1200 },
        { slug: "red-yeast-rice", dose: 1200 },
        { slug: "coq10", dose: 100 },
      ],
      meds: ["statin", "levothyroxine"],
    },
  ];

/* ------------------------------------------------------------------ */

function encode(items: StackItem[], meds: string[]): string {
  const p = new URLSearchParams();
  if (items.length)
    p.set("s", items.map((i) => `${i.slug}:${i.dose}`).join(","));
  if (meds.length) p.set("m", meds.join(","));
  return p.toString();
}

function decode(search: string): { items: StackItem[]; meds: string[] } {
  const p = new URLSearchParams(search);
  const items = (p.get("s") ?? "")
    .split(",")
    .filter(Boolean)
    .map((chunk) => {
      const [slug, dose] = chunk.split(":");
      return { slug, dose: Number(dose) || 0 };
    })
    .filter((i) => BY_SLUG[i.slug]);
  const meds = (p.get("m") ?? "")
    .split(",")
    .filter((m) => MEDICATIONS.some((x) => x.slug === m));
  return { items, meds };
}

/* ------------------------------------------------------------------ */

function AddSupplement({
  onAdd,
  chosen,
}: {
  onAdd: (slug: string) => void;
  chosen: Set<string>;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const pool = SUPPLEMENTS.filter((s) => !chosen.has(s.slug));
    if (!needle) return pool.slice(0, 8);
    return pool
      .filter(
        (s) =>
          s.name.toLowerCase().includes(needle) ||
          (s.aka ?? []).some((a) => a.toLowerCase().includes(needle)) ||
          s.category.includes(needle)
      )
      .slice(0, 10);
  }, [q, chosen]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // Clamp rather than reset-in-effect: results shrink as the query narrows.
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  const pick = (slug: string) => {
    onAdd(slug);
    setQ("");
    setOpen(false);
  };

  return (
    <div ref={boxRef} className="relative">
      <label htmlFor="add-supp" className="sr-only">
        Search supplements to add
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-rule bg-surface px-3 py-2.5 shadow-sm focus-within:border-accent">
        <svg
          className="h-4 w-4 shrink-0 text-ink-3"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden
        >
          <circle cx="9" cy="9" r="6" />
          <path d="m13.5 13.5 4 4" />
        </svg>
        <input
          id="add-supp"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[activeIndex]) {
              e.preventDefault();
              pick(results[activeIndex].slug);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder="Add a supplement — type to search"
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls="add-supp-list"
          className="w-full bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink-3"
        />
      </div>

      {open && results.length > 0 && (
        <ul
          id="add-supp-list"
          role="listbox"
          className="absolute z-30 mt-1.5 max-h-80 w-full overflow-y-auto rounded-lg border border-rule bg-surface py-1 shadow-lg"
        >
          {results.map((s, i) => (
            <li key={s.slug} role="option" aria-selected={i === activeIndex}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(s.slug)}
                className={`flex w-full items-baseline gap-2 px-3 py-2 text-left ${
                  i === activeIndex ? "bg-accent-soft" : ""
                }`}
              >
                <span className="text-sm font-medium text-ink">{s.name}</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-ink-3">
                  {CATEGORY_LABELS[s.category]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function StackChecker() {
  // A stack shared by link arrives in the query string, so that is the
  // initial state rather than something patched in after mount.
  const searchParams = useSearchParams();
  const initial = useMemo(
    () => decode(searchParams.toString()),
    // Only the stack the page was opened with seeds state; later edits to the
    // URL come from this component itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [items, setItems] = useState<StackItem[]>(initial.items);
  const [meds, setMeds] = useState<string[]>(initial.meds);
  const [medsOpen, setMedsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Keep the URL in step so any stack can be bookmarked or sent to someone.
  useEffect(() => {
    const qs = encode(items, meds);
    window.history.replaceState(
      null,
      "",
      qs ? `?${qs}` : window.location.pathname
    );
  }, [items, meds]);

  const add = useCallback((slug: string) => {
    const sup = BY_SLUG[slug];
    if (!sup) return;
    setItems((prev) =>
      prev.some((p) => p.slug === slug)
        ? prev
        : [...prev, { slug, dose: sup.dose.typical }]
    );
  }, []);

  const report = useMemo(() => analyseStack(items, meds), [items, meds]);
  const chosen = useMemo(() => new Set(items.map((i) => i.slug)), [items]);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the URL is already in the address bar */
    }
  };

  const headline =
    report.counts.avoid > 0
      ? {
          text: `${report.counts.avoid} thing${report.counts.avoid === 1 ? "" : "s"} to deal with before anything else`,
          tone: "avoid" as const,
        }
      : report.counts.caution > 0
        ? {
            text: `${report.counts.caution} thing${report.counts.caution === 1 ? "" : "s"} worth a second look`,
            tone: "caution" as const,
          }
        : report.counts.timing > 0
          ? { text: "No conflicts — just some timing to fix", tone: "timing" as const }
          : { text: "Nothing flagged", tone: "synergy" as const };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      {/* ------------------------------ input ------------------------------ */}
      <section aria-labelledby="your-stack">
        <h2
          id="your-stack"
          className="font-serif text-2xl font-semibold text-ink"
        >
          Your stack
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-3">
          Add what you take and adjust the doses to match your labels. Nothing
          is sent anywhere — the whole check runs in your browser.
        </p>

        <div className="mt-5">
          <AddSupplement onAdd={add} chosen={chosen} />
        </div>

        {items.length === 0 && (
          <div className="mt-6 rounded-xl border border-rule bg-paper-2 p-5">
            <p className="text-sm font-medium text-ink">
              Or start from a common stack:
            </p>
            <div className="mt-3 grid gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setItems(p.items);
                    setMeds(p.meds);
                  }}
                  className="group rounded-lg border border-rule bg-surface px-3.5 py-3 text-left transition-colors hover:border-accent hover:bg-accent-soft"
                >
                  <span className="block text-sm font-semibold text-ink">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-3">
                    {p.blurb}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {items.length > 0 && (
          <ul className="mt-5 space-y-2">
            {items.map((item) => {
              const sup = BY_SLUG[item.slug];
              const flagged = report.findings.some(
                (f) =>
                  f.involved.includes(item.slug) &&
                  (f.severity === "avoid" || f.severity === "caution")
              );
              return (
                <li
                  key={item.slug}
                  className={`flex items-center gap-3 rounded-lg border bg-surface px-3.5 py-2.5 ${
                    flagged ? "border-sev-caution/40" : "border-rule"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/supplements/${sup.slug}`}
                      className="truncate text-sm font-semibold text-ink hover:text-accent hover:underline"
                    >
                      {sup.name}
                    </Link>
                    <p className="truncate text-xs text-ink-3">
                      Usual {sup.dose.low}–{sup.dose.high} {sup.dose.unit}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <label className="sr-only" htmlFor={`dose-${sup.slug}`}>
                      {sup.name} dose
                    </label>
                    <input
                      id={`dose-${sup.slug}`}
                      type="number"
                      min={0}
                      step="any"
                      value={item.dose}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((p) =>
                            p.slug === item.slug
                              ? { ...p, dose: Number(e.target.value) }
                              : p
                          )
                        )
                      }
                      className="w-20 rounded-md border border-rule bg-paper px-2 py-1 text-right text-sm tabular-nums text-ink outline-none focus:border-accent"
                    />
                    <span className="w-14 text-xs text-ink-3">
                      {sup.dose.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setItems((prev) =>
                        prev.filter((p) => p.slug !== item.slug)
                      )
                    }
                    aria-label={`Remove ${sup.name}`}
                    className="rounded-md p-1.5 text-ink-3 transition-colors hover:bg-paper-3 hover:text-sev-avoid"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden
                    >
                      <path d="M5 5l10 10M15 5L5 15" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {/* medications */}
        <div className="mt-6 rounded-xl border border-rule bg-surface p-4">
          <button
            type="button"
            onClick={() => setMedsOpen((o) => !o)}
            aria-expanded={medsOpen}
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            <span>
              <span className="block text-sm font-semibold text-ink">
                Prescription medication
              </span>
              <span className="mt-0.5 block text-xs text-ink-3">
                {meds.length
                  ? `${meds.length} selected — this is where the serious interactions are`
                  : "Optional, but this is where the serious interactions are"}
              </span>
            </span>
            <svg
              className={`h-4 w-4 shrink-0 text-ink-3 transition-transform ${medsOpen ? "rotate-180" : ""}`}
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path d="m5 8 5 5 5-5" />
            </svg>
          </button>

          {medsOpen && (
            <fieldset className="mt-4">
              <legend className="sr-only">Select your medications</legend>
              <div className="grid max-h-72 gap-1 overflow-y-auto pr-1 sm:grid-cols-2">
                {MEDICATIONS.map((m) => {
                  const on = meds.includes(m.slug);
                  return (
                    <label
                      key={m.slug}
                      className={`flex cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-xs leading-snug transition-colors ${
                        on ? "bg-accent-soft" : "hover:bg-paper-2"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() =>
                          setMeds((prev) =>
                            on
                              ? prev.filter((x) => x !== m.slug)
                              : [...prev, m.slug]
                          )
                        }
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--color-accent)]"
                      />
                      <span>
                        <span className="font-medium text-ink">{m.name}</span>
                        {m.aka && (
                          <span className="block text-ink-3">
                            {m.aka.slice(0, 3).join(", ")}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={share}
              className="rounded-md border border-rule bg-surface px-3 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? "Link copied" : "Copy shareable link"}
            </button>
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setMeds([]);
              }}
              className="rounded-md border border-rule bg-surface px-3 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:border-sev-avoid hover:text-sev-avoid"
            >
              Clear
            </button>
          </div>
        )}
      </section>

      {/* ------------------------------ output ------------------------------ */}
      <section aria-labelledby="results" aria-live="polite">
        <h2 id="results" className="font-serif text-2xl font-semibold text-ink">
          What we found
        </h2>

        {items.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-rule bg-paper-2 px-5 py-12 text-center">
            <p className="text-sm text-ink-3">
              Add two or more supplements and the check runs as you type.
            </p>
          </div>
        ) : (
          <>
            <div
              className={`mt-3 flex items-center gap-3 rounded-xl border ${SEV_STYLE[headline.tone].border} ${SEV_STYLE[headline.tone].bg} px-4 py-3`}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${SEV_STYLE[headline.tone].dot}`}
                aria-hidden
              />
              <p className={`text-sm font-semibold ${SEV_STYLE[headline.tone].fg}`}>
                {headline.text}
              </p>
              <span className="ml-auto text-xs text-ink-3">
                {items.length} item{items.length === 1 ? "" : "s"}
                {meds.length ? ` · ${meds.length} medication${meds.length === 1 ? "" : "s"}` : ""}
              </span>
            </div>

            {/* findings */}
            {report.findings.length > 0 && (
              <ul className="mt-4 space-y-3">
                {report.findings.map((f) => {
                  const s = SEV_STYLE[f.severity];
                  return (
                    <li
                      key={f.id}
                      className={`rounded-xl border ${s.border} bg-surface p-4`}
                    >
                      <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
                        <SeverityBadge severity={f.severity} label={f.badge} />
                        <h3 className="flex-1 text-[0.95rem] font-semibold leading-snug text-ink">
                          {f.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                        {f.detail}
                      </p>
                      <p className={`mt-2.5 rounded-lg ${s.bg} px-3 py-2 text-sm leading-relaxed ${s.fg}`}>
                        <strong className="font-semibold">What to do: </strong>
                        {f.action}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                        {f.involved.map((slug) => (
                          <Link
                            key={slug}
                            href={`/supplements/${slug}`}
                            className="text-xs text-ink-3 underline underline-offset-2 hover:text-accent"
                          >
                            {BY_SLUG[slug]?.name ?? slug}
                          </Link>
                        ))}
                      </div>
                      {f.citations?.length ? (
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                          {f.citations.map((c) => (
                            <a
                              key={c.url}
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-accent underline underline-offset-2"
                            >
                              {c.label} ↗
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* nutrient totals */}
            {report.nutrients.length > 0 && (
              <div className="mt-6 rounded-xl border border-rule bg-surface p-4">
                <h3 className="text-[0.95rem] font-semibold text-ink">
                  Daily totals across every product
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-3">
                  Added up from all your items, compared with the Tolerable
                  Upper Intake Level. This is where the duplication nobody
                  notices shows up.
                </p>
                <table className="mt-3 w-full text-sm">
                  <thead>
                    <tr className="border-b border-rule text-left text-[0.7rem] uppercase tracking-wider text-ink-3">
                      <th scope="col" className="pb-2 font-medium">
                        Nutrient
                      </th>
                      <th scope="col" className="pb-2 text-right font-medium">
                        Total
                      </th>
                      <th scope="col" className="pb-2 text-right font-medium">
                        Limit
                      </th>
                      <th scope="col" className="pb-2 pl-3 font-medium">
                        Of limit
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.nutrients.map((n) => (
                      <tr
                        key={n.key}
                        className="border-b border-rule/60 last:border-0"
                      >
                        <td className="py-2 pr-2">
                          <span className="font-medium text-ink">{n.name}</span>
                          {n.sources.length > 1 && (
                            <span className="block text-[0.7rem] text-ink-3">
                              from {n.sources.map((s) => s.name).join(" + ")}
                            </span>
                          )}
                        </td>
                        <td className="py-2 text-right tabular-nums text-ink">
                          {n.total}
                          <span className="ml-1 text-[0.7rem] text-ink-3">
                            {n.unit}
                          </span>
                        </td>
                        <td className="py-2 text-right tabular-nums text-ink-3">
                          {n.ul ?? "—"}
                        </td>
                        <td className="py-2 pl-3">
                          {n.percentOfUl !== undefined ? (
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-paper-3">
                                <div
                                  className={`h-full rounded-full ${
                                    n.status === "over-limit"
                                      ? "bg-sev-avoid"
                                      : n.status === "near-limit"
                                        ? "bg-sev-caution"
                                        : "bg-sev-synergy"
                                  }`}
                                  style={{
                                    width: `${Math.min(n.percentOfUl, 100)}%`,
                                  }}
                                />
                              </div>
                              <span
                                className={`text-xs tabular-nums ${
                                  n.status === "over-limit"
                                    ? "font-semibold text-sev-avoid"
                                    : "text-ink-3"
                                }`}
                              >
                                {n.percentOfUl}%
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-ink-3">
                              no limit set
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* schedule */}
            {report.schedule.length > 0 && (
              <div className="mt-6 rounded-xl border border-rule bg-surface p-4">
                <h3 className="text-[0.95rem] font-semibold text-ink">
                  When to take each one
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-3">
                  Built from your stack, keeping the things that block each
                  other apart.
                </p>
                <ol className="mt-4 space-y-4">
                  {report.schedule.map((slot) => (
                    <li key={slot.id} className="flex gap-3.5">
                      <div className="flex flex-col items-center pt-1">
                        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                        <span className="mt-1 w-px flex-1 bg-rule" aria-hidden />
                      </div>
                      <div className="flex-1 pb-1">
                        <p className="text-sm font-semibold text-ink">
                          {slot.label}
                        </p>
                        <p className="text-xs text-ink-3">{slot.when}</p>
                        <ul className="mt-2 space-y-1.5">
                          {slot.items.map((it, idx) => (
                            <li
                              key={`${it.slug}-${idx}`}
                              className="rounded-md bg-paper-2 px-2.5 py-1.5"
                            >
                              <span className="text-sm text-ink">
                                {it.name}
                              </span>
                              <span className="ml-1.5 text-xs tabular-nums text-ink-3">
                                {it.dose}
                              </span>
                              {it.why && (
                                <span className="block text-[0.7rem] leading-snug text-ink-3">
                                  {it.why}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-sev-caution/30 bg-sev-caution-bg px-4 py-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-sev-caution">
                Not clinically reviewed
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                These rules were compiled from published sources — the NIH
                Office of Dietary Supplements, NCCIH and named trials — but{" "}
                <strong className="font-semibold">
                  no pharmacist or clinician has reviewed them
                </strong>
                . Citations make the underlying facts checkable; they do not
                mean this output has been vetted. Treat anything flagged here
                as a reason to ask someone qualified, not as an answer.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-2">
                It also cannot know your kidney function, liver function,
                pregnancy status, blood results or full medication list. A
                pharmacist will run this same check properly, for free, in
                about five minutes.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
