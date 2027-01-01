import LinkButton from "./LinkButton";
import { SandwichArt } from "./HomeArt";
import Eyebrow from "../ui/Eyebrow";

export default function FreshBanner() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-sand via-[#d8bd86] to-tan section-y">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgb(244_235_216/0.55),transparent_60%)]"
      />
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12 items-center">
          {/* Sandwich Art - Left side on large screens */}
          <div
            aria-hidden="true"
            className="relative h-[280px] w-full max-w-xl mx-auto lg:max-w-none lg:h-[480px]"
          >
            <SandwichArt />
          </div>

          {/* Freshly Prepared Card - Right side on large screens */}
          <div className="relative">
            <div className="rounded-card bg-cream p-7 shadow-panel lg:border-r-2 lg:border-maroon/20 lg:pr-12">
              <Eyebrow>Freshly Prepared</Eyebrow>
              <h2 className="heading-section mt-4 !text-[clamp(1.6rem,1.2rem+1.2vw,2.1rem)]">
                Fresh Cravings.{" "}
                <span className="text-maroon">Made for Every Day.</span>
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                From satisfying deli sandwiches to refreshing milkshakes, discover
                something delicious at Village DB Food Mart.
              </p>
              <div className="mt-5">
                <LinkButton href="/shop?category=Fresh%20Food" arrow>
                  Explore Fresh Favorites
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}