import { fetchPopularProducts } from "@/lib/shopData";
import Eyebrow from "../ui/Eyebrow";
import LinkButton from "./LinkButton";
import ProductGrid from "../common/ProductGrid";

/**
 * Server-rendered, DB-backed. Must be wrapped in <Suspense> by the page:
 * the Supabase fetch inside is a dynamic (cookies-backed) operation that
 * prevents static prerendering when done at the top level.
 */
export default async function PopularPicks() {
  const popular = await fetchPopularProducts(4);
  if (popular.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-forest-deep section-y">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-112 w-md rounded-full bg-forest-soft/30 blur-3xl"
      />
      <div className="container-page relative">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <Eyebrow light>Popular Picks</Eyebrow>
            <h2 className="heading-section mt-5 text-white!">
              Little Things You&apos;ll Love.
            </h2>
          </div>
          <div className="md:max-w-xs md:justify-self-end">
            <p className="text-[13px] leading-relaxed text-cream/80">
              Discover some everyday favorites worth adding to your basket.
            </p>
            <div className="mt-4">
              <LinkButton href="/shop" variant="outlineLight" arrow>
                Shop all products
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <ProductGrid products={popular} />
        </div>
      </div>
    </section>
  );
}
