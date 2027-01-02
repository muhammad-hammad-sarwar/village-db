"use client";
import Link from "next/link";
import Hero, { HeroMedia, Eyebrow } from "../../_components/common/Hero";
import BulkOrderForm from "../../_components/bulk/BulkOrderForm";

const categories = [
  {
    title: "Snacks & Candy",
    description: "Chocolates, chips, candies, biscuits and packaged snacks.",
    color: "bg-[#F5E3B8]",
    type: "snacks",
    href: "/shop/snacks-candy",
  },
  {
    title: "Groceries",
    description: "Everyday grocery products and packaged foods.",
    color: "bg-[#E8D8B8]",
    type: "groceries",
    href: "/shop/groceries",
  },
  {
    title: "Personal Care",
    description: "Bar soaps, hand washes and personal care essentials.",
    color: "bg-[#DCE8D3]",
    type: "personal",
    href: "/shop/personal-care",
  },
  {
    title: "Baby Essentials",
    description: "Children's diapers and related everyday essentials.",
    color: "bg-[#F2D9CA]",
    type: "baby",
    href: "/shop/baby-essentials",
  },
  {
    title: "Fresh Deli",
    description: "Sandwiches and prepared food selections.",
    color: "bg-[#E9D8B6]",
    type: "deli",
    href: "/shop/fresh-deli",
  },
  {
    title: "Drinks & Beverages",
    description: "Milkshakes, smoothies and other beverages.",
    color: "bg-[#DCE8D3]",
    type: "drinks",
    href: "/shop?category=drinks",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Share the products and quantities you're interested in purchasing.",
    icon: "clipboard",
  },
  {
    number: "02",
    title: "We Review Your Request",
    description:
      "Our team checks product availability and reviews the details of your request.",
    icon: "search",
  },
  {
    number: "03",
    title: "We Contact You",
    description:
      "We'll get in touch to discuss the order, pricing and pickup arrangements.",
    icon: "phone",
  },
];

const benefits = [
  {
    title: "Everyday Essentials",
    description:
      "Find a variety of everyday grocery, household and personal care products.",
    icon: "shopping",
  },
  {
    title: "Flexible Ordering",
    description:
      "Request individual products or larger quantities based on your needs.",
    icon: "boxes",
  },
  {
    title: "Personal Support",
    description:
      "Our team reviews your request and helps you work through availability and order arrangements.",
    icon: "support",
  },
];

export default function BulkOrdersPage() {
  return (
    <>
      {/* =========================================================
          1. HERO
      ========================================================= */}

      <Hero
        eyebrow="Bulk Ordering"
        title="More of What You Need,"
        accent="Made Simple."
        description="Planning a larger purchase? Tell us what you're looking for, and our team will help you with availability and order arrangements."
        primaryCta={{
          label: "Request a Bulk Order",
          href: "#bulk-order-form",
        }}
        secondaryCta={{
          label: "Explore Products",
          href: "#bulk-categories",
        }}
        media={
          <HeroMedia ratio="aspect-[5/4]" className="max-w-lg">
            <ShoppingIllustration />
          </HeroMedia>
        }
      />

      {/* =========================================================
          2. BULK CATEGORIES
      ========================================================= */}

      <section id="bulk-categories" className="bg-paper section-y scroll-mt-20">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow className="justify-center">What We Offer</Eyebrow>

            <h2 className="heading-section mt-5">
              What Can You Order in Bulk?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              From everyday essentials to snacks and fresh favorites, let us
              know what you need.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden rounded-card border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-panel"
              >
                <div
                  className={`relative flex aspect-[2.65/1] items-center justify-center overflow-hidden ${category.color}`}
                >
                  <CategoryIllustration type={category.type} />

                  <div className="absolute inset-0 bg-white/0 transition-colors group-hover:bg-white/10" />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-slab text-xl font-semibold text-forest-deep">
                    {category.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors group-hover:text-maroon">
                    Explore
                    <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. HOW IT WORKS
      ========================================================= */}

      <section className="section-y bg-cream">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <Eyebrow className="justify-center">How It Works</Eyebrow>

            <h2 className="heading-section mt-5">Bulk Ordering, Made Easy</h2>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Three simple steps to get your larger order started.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-card border border-white/80 bg-white p-7 text-center shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">
                  {step.number}
                </div>

                <div className="mx-auto mt-5 flex size-12 items-center justify-center rounded-xl bg-cream text-forest">
                  <StepIcon type={step.icon} />
                </div>

                <h3 className="mt-5 font-slab text-lg font-semibold text-forest-deep">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. BULK ORDER FORM
      ========================================================= */}

      <section
        id="bulk-order-form"
        className="scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24"
      >
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <Eyebrow className="justify-center">Get Started</Eyebrow>

              <h2 className="heading-section mt-5">Tell Us What You Need</h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                Share a few details about your bulk order, and our team will get
                back to you.
              </p>
            </div>

            <BulkOrderForm />
          </div>
        </div>
      </section>

      {/* =========================================================
          5. WHY CHOOSE US
      ========================================================= */}

      <section className="section-y bg-cream">
        <div className="container-page">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow className="justify-center">Why Choose Us</Eyebrow>

            <h2 className="heading-section mt-5">
              Your Neighborhood Store for Everyday Needs
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex size-14 items-center justify-center rounded-xl bg-white text-forest shadow-card">
                  <BenefitIcon type={benefit.icon} />
                </div>

                <h3 className="mt-5 font-slab text-lg font-semibold text-forest-deep">
                  {benefit.title}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* =============================================================
   HERO ILLUSTRATION
============================================================= */

function ShoppingIllustration() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-[#F0DDAF] to-[#D7BE8A]">
      <div className="absolute -left-12 -top-12 size-48 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-16 -right-12 size-56 rounded-full bg-[#B69A65]/30 blur-3xl" />

      <div className="relative flex items-end gap-5 sm:gap-8">
        {/* Shopping bag one */}
        <div className="relative flex h-36 w-32 items-center justify-center rounded-b-xl rounded-t-md bg-forest shadow-xl sm:h-44 sm:w-36">
          <div className="absolute -top-9 h-12 w-16 rounded-t-full border-[9px] border-b-0 border-forest" />
          <div className="absolute top-5 size-12 rounded-xl bg-mustard/90" />
          <div className="absolute bottom-5 h-1 w-12 rounded-full bg-white/20" />
        </div>

        {/* Shopping bag two */}
        <div className="relative flex h-40 w-32 items-center justify-center rounded-b-xl rounded-t-md bg-[#F8F3E8] shadow-xl sm:h-48 sm:w-36">
          <div className="absolute -top-9 h-12 w-16 rounded-t-full border-[9px] border-b-0 border-[#F8F3E8]" />
          <div className="absolute top-5 -rotate-12 rounded-sm bg-maroon px-4 py-2" />
          <div className="absolute top-14 size-10 rounded-full bg-[#E8D9C1]" />
          <div className="absolute bottom-6 h-1 w-12 rounded-full bg-forest/10" />
        </div>
      </div>
    </div>
  );
}

/* =============================================================
   CATEGORY ILLUSTRATIONS
============================================================= */

function CategoryIllustration({ type }: { type: string }) {
  const illustrations: Record<string, React.ReactNode> = {
    snacks: (
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 -rotate-3 items-center justify-center rounded-md bg-[#E85C42] shadow-md">
          <span className="h-5 w-6 rounded-sm bg-[#F9C56A]" />
        </div>
        <div className="flex size-11 rotate-6 items-center justify-center rounded-md bg-[#B63E69] shadow-md">
          <span className="size-4 rounded-full bg-[#F5DCA4]" />
        </div>
        <div className="flex h-9 w-8 rotate-3 items-center justify-center rounded-sm bg-mustard shadow-md">
          <span className="h-4 w-3 rounded-sm bg-[#F8E7B9]" />
        </div>
      </div>
    ),
    groceries: (
      <div className="flex items-end gap-3">
        <IllustrationBox color="#BD4540" />
        <IllustrationBox color="#E7AF3F" />
        <IllustrationBox color="#28583D" />
      </div>
    ),
    personal: (
      <div className="flex items-end gap-4">
        <div className="flex h-10 w-14 items-center justify-center rounded-md bg-[#75966C] shadow-md">
          <span className="h-4 w-7 rounded-sm bg-[#E8EDDC]" />
        </div>
        <div className="relative flex h-14 w-10 items-center justify-center rounded-md bg-[#B7C8A8] shadow-md">
          <div className="absolute -top-2 h-3 w-3 rounded-t-sm bg-forest/40" />
          <div className="size-4 rounded-full bg-white/50" />
        </div>
      </div>
    ),
    baby: (
      <div className="relative flex h-14 w-24 items-center justify-center rounded-xl bg-white shadow-md">
        <div className="h-8 w-14 rounded-full bg-[#F0D6C6]" />
        <div className="absolute bottom-3 h-4 w-8 rounded-full bg-white" />
      </div>
    ),
    deli: (
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-20 items-center justify-center rounded-md bg-[#F6F0D9] shadow-md">
          <div className="absolute h-2 w-full bg-[#C68B49]" />
          <div className="h-3 w-12 rounded-sm bg-[#71906B]" />
        </div>
        <div className="h-12 w-10 rounded-md bg-[#BD456B] shadow-md" />
      </div>
    ),
    drinks: (
      <div className="flex items-end gap-4">
        <div className="relative flex h-14 w-8 items-center justify-center rounded-b-lg rounded-t-sm bg-[#A9C7D9] shadow-md">
          <div className="absolute -top-2 h-3 w-3 rounded-t-sm bg-[#477D9A]" />
          <div className="h-6 w-5 rounded-sm bg-white/40" />
        </div>
        <div className="relative flex h-12 w-14 items-center justify-center rounded-md bg-[#B84C70] shadow-md">
          <div className="absolute -top-2 h-3 w-4 rounded-t-sm bg-maroon" />
          <div className="h-4 w-7 rounded-full bg-white/30" />
        </div>
      </div>
    ),
  };

  return (
    <div className="transition-transform duration-300 group-hover:scale-110">
      {illustrations[type]}
    </div>
  );
}

function IllustrationBox({ color }: { color: string }) {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-md shadow-md"
      style={{ backgroundColor: color }}
    >
      <div className="h-5 w-7 rounded-sm bg-white/75" />
    </div>
  );
}

/* =============================================================
   ICONS
============================================================= */

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="size-4"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h12M10 4l6 6-6 6" />
    </svg>
  );
}

function StepIcon({ type }: { type: string }) {
  const common = {
    className: "size-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const icons: Record<string, React.ReactNode> = {
    clipboard: (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" />
      </svg>
    ),
    search: (
      <svg viewBox="0 0 24 24" {...common}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4M8 10.5l2 2 3.5-4" />
      </svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M9 6h6M11 18h2" />
      </svg>
    ),
  };

  return icons[type] ?? icons.clipboard;
}

function BenefitIcon({ type }: { type: string }) {
  const common = {
    className: "size-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const icons: Record<string, React.ReactNode> = {
    shopping: (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="M3 8h18l-2 12H5L3 8Z" />
        <path d="m8 8 4-5 4 5M8 13h8" />
      </svg>
    ),
    boxes: (
      <svg viewBox="0 0 24 24" {...common}>
        <path d="m3 7 9-4 9 4-9 4-9-4Z" />
        <path d="M3 7v10l9 4 9-4V7M12 11v10M7.5 5l9 4" />
      </svg>
    ),
    support: (
      <svg viewBox="0 0 24 24" {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0M18 8a3 3 0 0 1 2 5.2M21 21a6 6 0 0 0-3-5" />
      </svg>
    ),
  };

  return icons[type] ?? icons.shopping;
}
