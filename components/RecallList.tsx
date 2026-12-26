"use client";

import { useEffect, useRef, useState } from "react";

// The Worker finds this paragraph by its attribute and puts the list in its
// place (worker/recalls-page.ts).
const PENDING = {
  __html: `<p data-recalls-pending class="text-ink-2">The list is loading. If it does not appear, <a class="text-accent underline" href="https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts">see the recalls on FDA.gov</a>.</p>`,
};

function filterList(list: HTMLElement, search: string): number {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const month of list.querySelectorAll<HTMLElement>("[data-month]")) {
    let inMonth = 0;
    for (const item of month.querySelectorAll<HTMLElement>("[data-alert]")) {
      const text = item.textContent!.toLowerCase();
      item.hidden = !words.every((word) => text.includes(word));
      if (!item.hidden) inMonth += 1;
    }
    month.hidden = inMonth === 0;
    shown += inMonth;
  }
  return shown;
}

export function RecallList() {
  const list = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [shown, setShown] = useState<number | null>(null);

  // The Worker only fills in full page loads. Following a link inside the site
  // shows the placeholder, so fetch the list here.
  useEffect(() => {
    if (list.current?.querySelector("[data-recalls]")) return;
    const controller = new AbortController();
    fetch("/api/recalls", { signal: controller.signal })
      .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
      .then((html) => {
        const box = list.current;
        if (!box) return;
        box.innerHTML = html;
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <div>
      <label htmlFor="recall-search" className="font-medium text-ink">
        Search by product, company or ingredient
      </label>
      <input
        id="recall-search"
        type="search"
        autoComplete="off"
        value={search}
        onChange={(event) => {
          const value = event.target.value;
          setSearch(value);
          setShown(value.trim() ? filterList(list.current!, value) : null);
          if (!value.trim()) filterList(list.current!, "");
        }}
        className="mt-2 block h-12 w-full max-w-xl border border-ink-3 bg-surface px-3 text-base text-ink"
      />
      <p role="status" className="mt-2 min-h-6 text-sm text-ink-2">
        {shown === null
          ? ""
          : shown === 0
            ? "Nothing on this list matches. That does not mean a product is safe, because the FDA tests only a small share of supplements."
            : `${shown} ${shown === 1 ? "match" : "matches"}`}
      </p>
      <div
        ref={list}
        className="mt-4"
        suppressHydrationWarning
        dangerouslySetInnerHTML={PENDING}
      />
    </div>
  );
}
