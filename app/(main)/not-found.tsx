import type { Metadata } from "next";
import Link from "next/link";
import DecorCircle from "../_components/common/DecorCircle";
import { Eyebrow } from "../_components/common/Hero";

export const metadata: Metadata = {
  title: "Page Not Found",
};

const popularLinks = [
  { label: "Snacks & Candy", href: "/shop/snacks-candy" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <div className="container-page section-y">
      <section className="relative isolate grid items-center gap-8 overflow-hidden rounded-panel border border-line bg-cream p-6 sm:p-11 lg:grid-cols-2">
        <DecorCircle />

        <div>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="heading-section mt-4 !font-bold">
            This aisle seems to be empty.
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            The page you&apos;re looking for may have moved or no longer exists.
            Let&apos;s get you back to shopping.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-white hover:bg-forest-soft"
            >
              Shop All Products <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="rounded-pill border border-forest px-6 py-3.5 text-sm font-semibold text-forest-deep hover:bg-paper"
            >
              Back to Home
            </Link>
          </div>

          <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-muted">
            Or try:
            {popularLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-semibold text-forest underline"
              >
                {link.label}
              </Link>
            ))}
          </p>
        </div>

        <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-gradient-to-br from-sand to-tan">
          <svg viewBox="0 0 320 230" className="w-4/5" aria-hidden="true">
            <text
              x="160"
              y="72"
              textAnchor="middle"
              className="fill-forest-deep font-slab text-7xl font-bold"
            >
              404
            </text>
            {/* empty basket */}
            <path
              d="M105 128q0-40 55-40t55 40"
              className="fill-none stroke-forest-deep"
              strokeWidth="7"
            />
            <path
              d="M70 128h180l-20 78q-2 9-12 9H102q-10 0-12-9z"
              className="fill-forest"
            />
            <rect
              x="60"
              y="120"
              width="200"
              height="18"
              rx="9"
              className="fill-forest-deep"
            />
            <path
              d="M118 152v42M160 152v42M202 152v42"
              className="stroke-cream"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* items that fell out */}
            <rect
              x="22"
              y="184"
              width="40"
              height="30"
              rx="5"
              className="fill-cocoa"
            />
            <circle cx="280" cy="200" r="15" className="fill-maroon" />
            <circle cx="304" cy="206" r="9" className="fill-mustard" />
          </svg>
        </div>
      </section>
    </div>
  );
}
