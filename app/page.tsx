const STEPS = [
  {
    title: "Browse Your Favorites",
    text: "Explore our store and add the products you love to your cart.",
  },
  {
    title: "Choose Pickup or Delivery",
    text: "Select the option that works best for you when placing your order.",
  },
  {
    title: "We Prepare Your Order",
    text: "Our team reviews your order and confirms product availability.",
  },
];

function HowItWorks() {
  return (
    <section className="w-full bg-[#FAF8F2] px-4 py-16 font-sans sm:py-20 lg:py-[84px]">
      <div className="mx-auto max-w-[960px]">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-[26px] bg-[#762D35]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#762D35]">
              How it works
            </p>
          </div>

          <h2 className="mt-4 font-slab text-[30px] font-medium leading-tight tracking-[-0.5px] text-[#102D20] sm:text-4xl">
            Your Order, <span className="text-[#762D35]">Your Way.</span>
          </h2>

          <p className="mt-4 max-w-[480px] text-sm leading-6 text-[#77766F]">
            Our team reviews submitted orders and confirms product availability.
          </p>
        </div>

        {/* Steps */}
        <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-[#E8E3D9] pt-6 lg:max-w-[294px]"
            >
              <p className="font-slab text-xs font-medium uppercase tracking-[0.18em] text-[#762D35]">
                Step {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-slab text-xl font-medium leading-snug text-[#102D20]">
                {step.title}
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-[#77766F]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Link from "next/link";

const ArrowRight = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
    <path
      d="M3.1 7.5h8.8M8.1 3.75l3.8 3.75-3.8 3.75"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Simplified flat illustration of the tote bag + groceries */
function ToteIllustration() {
  return (
    <svg
      viewBox="0 0 360 400"
      className="absolute left-[9%] right-[9%] top-[120px] h-[400px] w-[82%]"
      aria-hidden
    >
      <defs>
        <linearGradient id="bag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A5A40" />
          <stop offset="1" stopColor="#102D20" />
        </linearGradient>
      </defs>
      <path
        d="M130 140V90a50 50 0 0 1 100 0v50"
        fill="none"
        stroke="#102D20"
        strokeWidth="8"
      />
      <rect x="72" y="143" width="216" height="257" rx="14" fill="url(#bag)" />
      <rect
        x="87"
        y="97"
        width="38"
        height="52"
        rx="3"
        fill="#5A3822"
        transform="rotate(-7 106 123)"
      />
      <rect x="151" y="70" width="26" height="60" rx="5" fill="#762D35" />
      <rect x="157" y="53" width="14" height="20" rx="2" fill="#5A1F25" />
      <rect x="198" y="75" width="58" height="80" rx="4" fill="#E8B84A" />
      <ellipse cx="227" cy="108" rx="14" ry="9" fill="#F4EBD8" />
      <rect
        x="260"
        y="112"
        width="46"
        height="46"
        rx="3"
        fill="#E8D3A3"
        transform="rotate(9 283 135)"
      />
      <rect x="79" y="215" width="86" height="75" rx="8" fill="#E8C58A" />
      <rect x="82" y="200" width="82" height="14" fill="#7A9A6A" />
      <rect x="86" y="190" width="74" height="10" fill="#C94A3C" />
      <rect x="82" y="168" width="82" height="22" fill="#762D35" />
      <path
        d="M85 168c0-30 76-30 76 0"
        fill="none"
        stroke="#E8C58A"
        strokeWidth="7"
      />
      <circle cx="226" cy="250" r="14" fill="#C94A3C" />
      <circle cx="260" cy="262" r="12" fill="#E8B84A" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F4EBD8] pt-10 font-sans lg:pt-16">
      {/* soft maroon glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[100px] -top-[100px] -z-0 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(70.71% 70.71% at 50% 50%, rgba(118,45,53,0.06) 0%, rgba(118,45,53,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full pb-14 lg:h-[640px] lg:pb-0 max-w-[1216px] px-4 xl:px-0">
        {/* Left copy */}
        <div className="relative z-10 flex max-w-[511px] flex-col gap-[23px] pt-[35px]">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 bg-[#762D35]" />
            <p className="text-[11.5px] font-semibold uppercase tracking-[2.76px] text-[#762D35]">
              Good Food · Everyday Favorites
            </p>
          </div>

          <h1 className="font-slab text-[44px] font-medium leading-[46px] tracking-[-1.52px] sm:text-[60px] sm:leading-[60px] lg:text-[76px] lg:leading-[74px] text-[#102D20]">
            Your Neighborhood Market,{" "}
            <span className="text-[#762D35]">Reimagined.</span>
          </h1>

          <p className="max-w-[440px] pt-[1px] text-base leading-[27px] text-[#292923]">
            From everyday essentials and favorite snacks to fresh deli meals and
            sweet treats, find a little bit of everything you love at Village DB
            Food Mart.
          </p>

          <div className="flex flex-wrap gap-3 pt-[9px]">
            <Link
              href="/shop"
              className="flex h-[52px] items-center gap-2 rounded-full bg-[#173D2B] px-[25px] text-sm font-semibold text-[#F4EBD8] transition-colors hover:bg-[#102D20]"
            >
              Explore the Store <ArrowRight />
            </Link>
            <Link
              href="/shop"
              className="flex h-[52px] items-center rounded-full border border-[#102D20] px-6 text-sm font-semibold text-[#102D20] transition-colors hover:bg-[#102D20] hover:text-[#F4EBD8]"
            >
              Shop All Products
            </Link>
          </div>

          <p className="flex items-center gap-2.5 pt-1 text-[12.5px] tracking-[0.5px] text-[#77766F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#762D35]" />
            Convenient Store Pickup &amp; Local Delivery
          </p>
        </div>

        {/* Right visual */}
        <div className="absolute -top-16 bottom-[-0.13px] right-0 hidden w-[566px] lg:block">
          <div
            className="absolute inset-0 rounded-[24px]"
            style={{
              background:
                "linear-gradient(154.54deg, #E8D3A3 0%, #C9A874 100%)",
              boxShadow: "0 20px 60px rgba(23,61,43,0.15)",
            }}
          />
          <div
            className="absolute inset-0 rounded-[24px]"
            style={{
              background:
                "radial-gradient(120% 80% at 20% 10%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%), radial-gradient(80% 60% at 90% 90%, rgba(23,61,43,0.25) 0%, rgba(23,61,43,0) 60%)",
            }}
          />

          <ToteIllustration />

          {/* Badge */}
          <div className="absolute left-[30px] top-[30px] flex h-9 items-center gap-2 rounded-[10px] bg-[#102D20] px-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4EBD8]" />
            <span className="text-[11px] font-semibold uppercase tracking-[1.54px] text-[#F4EBD8]">
              Est. Neighborhood Market
            </span>
          </div>

          {/* Chocolate card */}
          <div
            className="absolute -left-[22px] -bottom-[30px] box-border h-[279px] w-[270px] rounded-[20px] border-[6px] border-[#F4EBD8]"
            style={{
              background: "linear-gradient(145deg, #D9B893 0%, #8B5A3C 100%)",
              boxShadow: "0 16px 40px rgba(23,61,43,0.18)",
            }}
          >
            <svg
              viewBox="0 0 100 70"
              className="absolute inset-x-[17%] top-9 h-[142px] w-[66%]"
              aria-hidden
            >
              <rect
                x="20"
                y="14"
                width="60"
                height="38"
                rx="2"
                fill="#5A3822"
              />
              <rect x="24" y="18" width="52" height="30" fill="#8B5A3C" />
              <path
                d="M41 18v30M59 18v30M24 33h52"
                stroke="#5A3822"
                strokeWidth="1.4"
              />
              <rect
                x="29"
                y="20"
                width="12"
                height="2"
                fill="#F4EBD8"
                opacity=".8"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
    </>
  );
}
