import LinkButton from "./LinkButton";
import { SandwichArt } from "./HomeArt";
import Eyebrow from "../ui/Eyebrow";

export default function FreshBanner() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-sand via-[#d8bd86] to-tan">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgb(244_235_216/0.55),transparent_60%)]"
      />
      <div className="relative mx-auto h-[300px] max-w-3xl px-6 pt-12 sm:h-[360px] lg:h-[620px] lg:pt-0">
        <div className="mx-auto h-full w-full max-w-xl lg:translate-x-24 lg:pt-24 lg:pb-24">
          <SandwichArt />
        </div>
      </div>

      <div className="relative mx-4 -mt-6 pb-10 sm:mx-8 lg:absolute lg:left-[3%] lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-full lg:max-w-[23rem] lg:-translate-y-1/2 lg:pb-0">
        <div className="rounded-card bg-cream p-7 shadow-panel">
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
    </section>
  );
}
