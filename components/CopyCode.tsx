"use client";

import { useState } from "react";

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* The clipboard is blocked. The code can still be selected by hand. */
    }
  };

  return (
    <div className="mt-4 border border-rule bg-surface">
      <pre className="overflow-x-auto whitespace-pre-wrap break-words p-4 text-sm leading-relaxed text-ink">
        <code>{code}</code>
      </pre>
      <div className="border-t border-rule p-3">
        <button
          type="button"
          onClick={copy}
          className="min-h-11 bg-accent-fill px-4 text-sm font-medium text-on-accent hover:bg-accent-fill-hover"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy the code"}</span>
        </button>
      </div>
    </div>
  );
}
