import type { Metadata } from "next";
import Link from "next/link";
import DecorCircle from "@/app/_components/common/DecorCircle";
import { Eyebrow } from "@/app/_components/common/Hero";

export const metadata: Metadata = {
  title: "Page Not Found",
};

/** The departments this page points back to (same set as the header menu). */
const departmentLinks = [
  { label: "Snacks & Candy", href: "/shop/snacks-candy" },
  { label: "Chocolates", href: "/shop/chocolates" },
  { label: "Groceries", href: "/shop/groceries" },
  { label: "Personal Care", href: "/shop/personal-care" },
  { label: "Baby Essentials", href: "/shop/baby-essentials" },
  { label: "Fresh Food", href: "/shop/fresh-food" },
  { label: "Drinks", href: "/shop/drinks" },
];

export default function ShopNotFound() {
  return (
    <div className="container-page section-y">
      <section className="relative isolate grid items-center gap-8 overflow-hidden rounded-panel border border-line bg-cream p-6 sm:p-11 lg:grid-cols-[1.15fr_1fr]">
        <DecorCircle />

        <div>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="heading-section mt-4 !font-bold">
            We couldn&apos;t find that department.
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            That aisle isn&apos;t in our shop — it may have been renamed or
            the link is out of date. Here&apos;s a shortcut back to the
            departments we actually stock.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-white hover:bg-forest-soft"
            >
              Back to Shop <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="rounded-pill border border-forest px-6 py-3.5 text-sm font-semibold text-forest-deep hover:bg-paper"
            >
              Go to Home
            </Link>
          </div>

          <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-muted">
            <span className="font-semibold text-ink">Popular departments:</span>
            {departmentLinks.map((link) => (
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
            {/* dotted trail leading up to the tag */}
            <path
              d="M46 208q28-34 74-30t82-44"
              className="stroke-cocoa/40"
              strokeWidth="4"
              strokeDasharray="1 12"
              strokeLinecap="round"
              fill="none"
            />
            {/* lost price tag, tilted */}
            <g transform="rotate(-14 190 110)">
              <rect
                x="118"
                y="62"
                width="146"
                height="96"
                rx="14"
                className="fill-forest"
              />
              <circle cx="140" cy="84" r="9" className="fill-cream" />
              <text
                x="196"
                y="128"
                textAnchor="middle"
                className="fill-cream font-slab text-[52px] font-bold"
              >
                404
              </text>
              <text
                x="196"
                y="146"
                textAnchor="middle"
                className="fill-sand text-[13px] font-semibold tracking-wide"
              >
                AISLE LOST
              </text>
            </g>
            {/* string dangle */}
            <path
              d="M134 96q-26 8-30 44"
              className="fill-none stroke-cocoa"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* items that rolled away */}
            <circle cx="52" cy="196" r="15" className="fill-maroon" />
            <rect
              x="74"
              y="182"
              width="34"
              height="26"
              rx="5"
              className="fill-cocoa"
            />
            <circle cx="252" cy="206" r="11" className="fill-mustard" />
          </svg>
        </div>
      </section>
    </div>
  );
}
