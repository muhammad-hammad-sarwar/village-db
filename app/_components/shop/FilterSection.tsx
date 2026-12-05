import type { ReactNode } from "react";

export default function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-line py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between font-slab text-[15px] font-semibold text-forest-deep [&::-webkit-details-marker]:hidden">
        {title}
        <svg viewBox="0 0 12 8" className="w-2.5 transition-transform not-group-open:-rotate-90" aria-hidden="true">
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </summary>
      <div className="pt-3">{children}</div>
    </details>
  );
}
