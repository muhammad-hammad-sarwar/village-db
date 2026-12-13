"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyReferenceButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the reference is still on screen.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy order reference"
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-control border border-line text-forest-deep transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        {copied ? (
          <Check className="size-4 text-forest" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Order reference copied" : ""}
      </span>
    </>
  );
}