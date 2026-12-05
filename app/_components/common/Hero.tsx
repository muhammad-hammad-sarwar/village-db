import Link from "next/link";
import type { ReactNode } from "react";

/* ==========================================================================
   Hero — reusable across pages.
   Pages only pass content; layout, spacing and colors come from the theme
   tokens in globals.css (bg-cream, text-maroon, bg-forest, rounded-panel,
   shadow-panel, container-page, section-y, heading-hero ...).
   ========================================================================== */

export type HeroCta = {
  label: string;
  href: string;
};

export type HeroProps = {
  /** Small label above the title, e.g. "Our Story" */
  eyebrow?: string;
  /** First part of the headline (rendered in forest) */
  title: string;
  /** Second part of the headline (rendered in maroon, on its own line) */
  accent?: string;
  /** Keep the accent on the same line as the title (wraps naturally) */
  accentInline?: boolean;
  /** Supporting paragraph */
  description?: string;
  /** Filled button */
  primaryCta?: HeroCta;
  /** Text-style button */
  secondaryCta?: HeroCta;
  /** Anything: <HeroMedia>, an <Image>, an illustration, a slider ... */
  media?: ReactNode;
  /** Which side the media sits on from `lg` up. Always below text on mobile. */
  mediaSide?: "left" | "right";
  /** Surface color of the hero section */
  tone?: "cream" | "paper";
  className?: string;
};

const toneClasses = {
  cream: "bg-cream",
  paper: "bg-paper",
} as const;

export default function Hero({
  eyebrow,
  title,
  accent,
  accentInline = false,
  description,
  primaryCta,
  secondaryCta,
  media,
  mediaSide = "right",
  tone = "cream",
  className = "",
}: HeroProps) {
  const hasMedia = Boolean(media);

  return (
    <section className={`${toneClasses[tone]} ${className}`}>
      <div
        className={`container-page section-y grid items-center gap-12 lg:gap-16 ${
          hasMedia ? "lg:grid-cols-2" : ""
        }`}
      >
        {/* ---------- Text ---------- */}
        <div
          className={`max-w-xl ${
            hasMedia && mediaSide === "left" ? "lg:order-2" : ""
          }`}
        >
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}

          <h1 className={`heading-hero ${eyebrow ? "mt-5" : ""}`}>
            {title}
            {accent && (
              <>
                {accentInline ? " " : <br />}
                <span className="text-maroon">{accent}</span>
              </>
            )}
          </h1>

          {description && (
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-pill bg-forest px-6 py-3 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {primaryCta.label}
                  <Arrow />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="rounded-chip text-sm font-semibold text-forest-deep underline-offset-4 transition-colors hover:text-maroon hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>

        {/* ---------- Media ---------- */}
        {hasMedia && (
          <div className={`w-full ${mediaSide === "left" ? "lg:order-1" : ""}`}>
            {media}
          </div>
        )}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Pieces — exported so other sections (About, Bulk Orders, etc.) can reuse
   the same eyebrow and media frame and stay visually consistent.
   -------------------------------------------------------------------------- */

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-maroon ${className}`}
    >
      <span aria-hidden className="h-px w-6 bg-forest" />
      {children}
    </p>
  );
}

/**
 * Rounded, shadowed frame for hero visuals. Drop an <Image fill className="object-cover" />
 * or any illustration inside. Default ratio matches the About Us storefront.
 */
export function HeroMedia({
  children,
  className = "",
  ratio = "aspect-[4/5]",
}: {
  children: ReactNode;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-md overflow-hidden rounded-panel bg-sand shadow-panel lg:mr-0 ${ratio} ${className}`}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
