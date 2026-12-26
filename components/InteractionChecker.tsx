"use client";

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SEV_STYLE, SeverityBadge } from "@/components/Severity";
import { checkPairs, parseSelection, type SlugRule } from "@/lib/check-pairs";
import type { CheckerOption } from "@/lib/checker";
import { CHECKER_PATH, EMBED_SOURCE } from "@/lib/checker-paths";
import type { Severity } from "@/lib/types";

const EXAMPLES: string[][] = [
  ["calcium", "iron"],
  ["ashwagandha", "kava"],
  ["magnesium-glycinate", "zinc"],
  ["multivitamin", "vitamin-d3", "fish-oil", "zinc"],
];

const CHANGE = "checker-selection";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

/**
 * The address bar holds the list, so a reload, the back button, or a shared
 * link brings it back. It sits after the #, which browsers do not send to the
 * server.
 */
function useSelection(known: Set<string>) {
  const location = useSyncExternalStore(
    subscribe,
    () => window.location.hash || window.location.search,
    () => "",
  );
  const chosen = useMemo(() => parseSelection(location, known), [location, known]);
  const setChosen = useCallback((next: string[]) => {
    const hash = next.length ? `#s=${next.join(",")}` : "";
    window.history.replaceState(null, "", window.location.pathname + hash);
    window.dispatchEvent(new Event(CHANGE));
  }, []);
  return [chosen, setChosen] as const;
}

function headlineFor(
  worst: Severity | undefined,
  unlistedCount: number,
): { text: string; tone: Severity } {
  switch (worst) {
    case "avoid":
      return { text: "Do not take all of these together", tone: "avoid" };
    case "caution":
      return { text: "Read this before you combine them", tone: "caution" };
    case "timing":
      return { text: "Take some of these at different times", tone: "timing" };
    case "info":
      return { text: "There is one thing to know about these", tone: "info" };
    case "synergy":
      return unlistedCount
        ? { text: "Some of these are fine together, and some are not in our list", tone: "info" }
        : { text: "These are fine together at normal doses", tone: "synergy" };
    default:
      return { text: "We have no information on this combination", tone: "info" };
  }
}

function Picker({
  options,
  chosen,
  onAdd,
}: {
  options: CheckerOption[];
  chosen: string[];
  onAdd: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const pool = options.filter((o) => !chosen.includes(o.slug));
    if (!needle) return pool;
    const starts = (o: CheckerOption) =>
      [o.name, ...o.terms].some((t) => t.toLowerCase().startsWith(needle));
    return pool
      .filter((o) =>
        [o.name, ...o.terms].some((t) => t.toLowerCase().includes(needle)),
      )
      .sort((a, b) => Number(starts(b)) - Number(starts(a)));
  }, [query, options, chosen]);

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  const move = (to: number) => {
    setOpen(true);
    setActive(to);
    document
      .getElementById(`checker-option-${results[to]?.slug}`)
      ?.scrollIntoView({ block: "nearest" });
  };

  const pick = (slug: string) => {
    onAdd(slug);
    setQuery("");
    setActive(0);
    setOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <label htmlFor="checker-input" className="block font-semibold text-ink">
        Add a supplement
      </label>
      <input
        ref={inputRef}
        id="checker-input"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            move(open ? Math.min(activeIndex + 1, results.length - 1) : activeIndex);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            move(Math.max(activeIndex - 1, 0));
          } else if (e.key === "Enter" && open && results[activeIndex]) {
            e.preventDefault();
            pick(results[activeIndex].slug);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        placeholder="Type a name, such as iron or turmeric"
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-controls="checker-options"
        aria-autocomplete="list"
        aria-activedescendant={
          open && results[activeIndex]
            ? `checker-option-${results[activeIndex].slug}`
            : undefined
        }
        className="mt-2 h-12 w-full border border-ink-3 bg-surface px-3.5 text-base text-ink placeholder:text-ink-3 focus:border-accent"
      />
      {open && (
        <div className="absolute z-30 mt-1 w-full border border-rule bg-surface shadow-lg">
          <ul
            id="checker-options"
            role="listbox"
            aria-label="Supplements"
            className="max-h-72 overflow-y-auto"
          >
            {results.map((o, i) => (
              <li
                key={o.slug}
                id={`checker-option-${o.slug}`}
                role="option"
                aria-selected={i === activeIndex}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(o.slug)}
                className={`cursor-pointer px-3.5 py-2.5 text-ink ${
                  i === activeIndex ? "bg-accent-soft" : ""
                }`}
              >
                {o.name}
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="px-3.5 py-3 text-sm text-ink-2" role="status">
              We do not have that one. This checker covers {options.length}{" "}
              supplements and no medications.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function InteractionChecker({
  options,
  rules,
  embedded = false,
}: {
  options: CheckerOption[];
  rules: SlugRule[];
  /** Shown in a frame on another site, so links open Supplipedia in a new tab. */
  embedded?: boolean;
}) {
  const names = useMemo(
    () => new Map(options.map((o) => [o.slug, o.name])),
    [options],
  );
  const known = useMemo(() => new Set(names.keys()), [names]);
  const [chosen, setChosen] = useSelection(known);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => checkPairs(rules, chosen), [rules, chosen]);
  const headline = headlineFor(
    result.findings[0]?.rule.severity,
    result.unlisted.length,
  );
  const nameOf = (slug: string) => names.get(slug) ?? slug;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* The clipboard is blocked. The link is still in the address bar. */
    }
  };

  return (
    <div className="border border-rule bg-surface">
      <div className="h-1.5 bg-gold" />
      <div className="p-4 sm:p-6">
        <Picker
          options={options}
          chosen={chosen}
          onAdd={(slug) => setChosen([...chosen, slug])}
        />

        {chosen.length === 0 ? (
          <div className="mt-5">
            <p className="text-sm text-ink-2">Or try an example:</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {EXAMPLES.map((slugs) => (
                <li key={slugs.join()}>
                  <button
                    type="button"
                    onClick={() => setChosen(slugs)}
                    className="min-h-11 border border-rule bg-paper px-3 py-2 text-left text-sm text-ink hover:border-accent hover:text-accent"
                  >
                    {slugs.map(nameOf).join(" + ")}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Your list">
              {chosen.map((slug) => (
                <li key={slug}>
                  <button
                    type="button"
                    onClick={() => setChosen(chosen.filter((s) => s !== slug))}
                    aria-label={`Remove ${nameOf(slug)}`}
                    className="inline-flex min-h-11 items-center gap-2.5 bg-accent-fill px-3.5 text-sm font-medium text-on-accent hover:bg-accent-fill-hover"
                  >
                    {nameOf(slug)}
                    <span aria-hidden className="text-base leading-none">
                      ×
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-5 text-sm">
              <button
                type="button"
                onClick={() => setChosen([])}
                className="py-2 text-ink-2 underline underline-offset-[3px] hover:text-accent"
              >
                Clear list
              </button>
              {chosen.length > 1 && embedded && (
                <a
                  href={`${CHECKER_PATH}${EMBED_SOURCE}#s=${chosen.join(",")}`}
                  target="_blank"
                  rel="noopener"
                  className="py-2 text-ink-2 underline underline-offset-[3px] hover:text-accent"
                >
                  Open this list on Supplipedia
                </a>
              )}
              {chosen.length > 1 && !embedded && (
                <button
                  type="button"
                  onClick={copyLink}
                  className="py-2 text-ink-2 underline underline-offset-[3px] hover:text-accent"
                >
                  {copied ? "Link copied" : "Copy link to this list"}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="border-t border-rule bg-paper p-4 sm:p-6">
        <h2 className="sr-only">Results</h2>
        <div aria-live="polite">
          {chosen.length < 2 ? (
            <p className="text-ink-2">
              {chosen.length === 0
                ? "Add two or more supplements to check them."
                : "Add one more supplement to check the pair."}
            </p>
          ) : (
            <p
              className={`border-l-[3px] px-4 py-3 font-serif text-xl font-medium ${SEV_STYLE[headline.tone].border} ${SEV_STYLE[headline.tone].bg} ${SEV_STYLE[headline.tone].fg}`}
            >
              {headline.text}
            </p>
          )}
        </div>

        {result.findings.length > 0 && (
          <ul className="mt-4 space-y-3">
            {result.findings.map(({ rule, involved }) => (
              <li key={rule.id} className="relative border border-rule bg-surface p-4 pl-5">
                <span
                  className={`absolute inset-y-0 left-0 w-[3px] ${SEV_STYLE[rule.severity].dot}`}
                  aria-hidden
                />
                <SeverityBadge severity={rule.severity} />
                <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-ink">
                  {involved.map((slug, i) => (
                    <span key={slug}>
                      {i > 0 && " + "}
                      <Link
                        href={`/supplements/${slug}${embedded ? EMBED_SOURCE : ""}`}
                        target={embedded ? "_blank" : undefined}
                        prefetch={embedded ? false : undefined}
                        className="underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                      >
                        {nameOf(slug)}
                      </Link>
                    </span>
                  ))}
                </h3>
                <p className="mt-1 font-semibold text-ink-2">{rule.title}</p>
                <p className="mt-2 leading-relaxed text-ink">
                  <strong className="font-semibold">What to do: </strong>
                  {rule.action}
                </p>
                <p className="mt-2 leading-relaxed text-ink-2">{rule.detail}</p>
                {rule.citations && (
                  <details className="mt-2 text-sm">
                    <summary className="cursor-pointer py-1.5 text-ink-2 hover:text-accent">
                      {rule.citations.length === 1
                        ? "1 source"
                        : `${rule.citations.length} sources`}
                    </summary>
                    <ul className="mt-1 space-y-1.5">
                      {rule.citations.map((c) => (
                        <li key={c.url}>
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent underline underline-offset-2"
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ul>
        )}

        {result.unlisted.length > 0 && (
          <div className="mt-4 border border-dashed border-ink-3 p-4">
            <h3 className="font-semibold text-ink">
              {result.unlisted.length === 1
                ? "This pair is not in our list"
                : `${result.unlisted.length} pairs are not in our list`}
            </h3>
            <p className="mt-1 leading-relaxed text-ink-2">
              That does not mean they are safe together. It means we have not
              checked them. Ask a pharmacist if you plan to take them long term.
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-2">
              {result.unlisted.map(([x, y]) => (
                <li key={`${x}-${y}`}>
                  {nameOf(x)} + {nameOf(y)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-ink-2">
          This checks supplements against each other only. If you take any
          medicine, show a pharmacist your full list.
        </p>
      </div>
    </div>
  );
}
