import LinkButton from "./LinkButton";
import { HeroBagArt, MiniChocolateArt } from "./HomeArt";
import Eyebrow from "../ui/Eyebrow";

export default function Hero() {
  return (
    <section className="relative bg-paper">
      <div className="container-page grid lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center py-14 lg:py-24 lg:pr-10">
          <Eyebrow>Good Food · Everyday Favorites</Eyebrow>
          <h1 className="heading-hero mt-6">
            Your Neighborhood Market,{" "}
            <span className="text-maroon">Reimagined.</span>
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/80">
            From everyday essentials and favorite snacks to fresh deli meals and
            sweet treats, find a little bit of everything you love at Village DB
            Food Mart.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/shop" arrow>
              Explore the Store
            </LinkButton>
            <LinkButton href="/shop" variant="outline">
              Shop All Products
            </LinkButton>
          </div>
          <p className="mt-6 flex items-center gap-2 text-[11px] text-muted">
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-maroon"
            />
            Convenient Store Pickup &amp; Local Delivery
          </p>
        </div>

        <div className="relative min-h-[360px] bg-linear-to-b from-cream via-sand/80 to-tan/60 lg:min-h-[480px]">
          <span className="absolute left-1/2 top-4 z-10 -translate-x-1/2 whitespace-nowrap rounded-pill bg-forest-deep px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
            <span
              aria-hidden="true"
              className="mr-1.5 inline-block h-1 w-1 rounded-full bg-mustard align-middle"
            />
            Est. Neighborhood Market
          </span>

          <div className="absolute inset-x-8 top-14 bottom-24 sm:inset-x-16 lg:top-16 lg:bottom-28">
            <HeroBagArt />
          </div>

          <div className="absolute bottom-0 left-4 h-32 w-32 overflow-hidden rounded-t-card border-4 border-b-0 border-paper bg-linear-to-br from-[#d2a679] to-[#b98558] shadow-panel lg:-left-12 lg:h-36 lg:w-36">
            <div className="h-full w-full p-3">
              <MiniChocolateArt />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
