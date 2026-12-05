import Link from "next/link";

import DecorCircle from "./DecorCircle";
import { Eyebrow } from "./Hero";

interface BulkOrderBannerProps {
  eyebrow?: string;
  description?: string;
  href?: string;
}

export default function BulkOrderBanner({
  eyebrow = "Shopping for more?",
  description = "Need larger quantities of your favorite products? Send us a bulk order request and our team will help arrange it.",
  href = "/bulk-orders",
}: BulkOrderBannerProps) {
  return (
    <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-panel border border-line bg-cream p-6 sm:p-11 lg:grid-cols-2">
      <DecorCircle />
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-slab text-[clamp(1.5rem,1.1rem+1.6vw,1.875rem)] leading-tight font-semibold text-forest-deep">
          Need larger quantities? We&apos;ve got you covered.
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted">
          {description}
        </p>
        <Link
          href={href}
          className="mt-8 inline-flex items-center gap-2 rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-white hover:bg-forest-soft"
        >
          Request a Bulk Order <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-gradient-to-br from-sand to-tan">
        <svg viewBox="0 0 280 210" className="w-3/5" aria-hidden="true">
          <g fill="none" strokeWidth="5">
            <path d="M32 45V32c0-38 43-38 43 0v13" stroke="#102d20" />
            <path d="M131 25V12c0-38 43-38 43 0v13" stroke="#e8d3a3" />
            <path d="M223 55V44c0-30 31-30 31 0v11" stroke="#5a1f25" />
          </g>
          <rect x="11" y="43" width="83" height="135" rx="8" fill="#173d2b" />
          <rect x="104" y="23" width="93" height="155" rx="8" fill="#f4ebd8" />
          <rect x="207" y="53" width="62" height="125" rx="8" fill="#762d35" />
          <circle cx="151" cy="85" r="21" fill="#762d35" />
          <path
            d="M23 79h60M23 93h40M127 124h50"
            stroke="#a9b5a0"
            strokeWidth="7"
          />
        </svg>
      </div>
    </div>
  );
}
