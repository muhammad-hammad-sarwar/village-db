import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import Eyebrow from "@/app/_components/ui/Eyebrow";
import ShopCatalog from "@/app/_components/shop/ShopCatalog";
import BulkOrderBanner from "@/app/_components/common/BulkOrderBanner";
import RelatedProducts from "@/app/_components/common/RelatedProducts";
import {
  canonicalPageHref,
  fetchFacetCounts,
  fetchProductPage,
  fetchRelatedProducts,
  toUrlSearchParams,
} from "@/lib/shopData";
import {
  parseFiltersFromParams,
  parsePageFromParams,
  parseSortFromParams,
} from "@/lib/urlParams";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "From everyday essentials to your favorite treats, discover everything Village DB Food Mart has to offer.",
};

const PAGE_SIZE = 12;

export default function ShopPage({
  searchParams,
}: PageProps<"/shop">) {
  return (
    <div className="container-page pt-5 pb-20">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shop All" }]}
      />

      <header className="mt-8 mb-16 max-w-2xl">
        <Eyebrow>Explore our store</Eyebrow>
        <h1 className="heading-section mt-4 font-bold!">Shop All Products</h1>
        <p className="mt-3 max-w-156 leading-relaxed text-muted">
          From everyday essentials to your favorite treats, discover everything
          Village DB Food Mart has to offer.
        </p>
      </header>

      {/* The Supabase client is cookies()-backed, so all data access lives
          inside Suspense boundaries (PPR): the shell prerenders statically,
          these sections stream in per request. */}
      <Suspense
        fallback={
          <div className="py-10 text-center text-muted">Loading products…</div>
        }
      >
        <ShopCatalogSection searchParams={searchParams} />
      </Suspense>

      <div className="mt-24 space-y-20">
        <BulkOrderBanner />
        <Suspense fallback={null}>
          <RelatedProductsSection />
        </Suspense>
      </div>
    </div>
  );
}

async function ShopCatalogSection({
  searchParams,
}: {
  searchParams: PageProps<"/shop">["searchParams"];
}) {
  const sp = await searchParams;
  const params = toUrlSearchParams(sp);
  const filters = parseFiltersFromParams(params);
  const sort = parseSortFromParams(params);
  const requestedPage = parsePageFromParams(params);

  const [catalogue, facet, brandFacet] = await Promise.all([
    fetchProductPage({ filters, sort, page: requestedPage, pageSize: PAGE_SIZE }),
    fetchFacetCounts({ facetKey: "category" }),
    fetchFacetCounts({ facetKey: "brand" }),
  ]);

  // Out-of-range page: redirect to the canonical URL (all other params
  // preserved) so the displayed slice, pagination controls and URL always
  // represent the same page.
  if (catalogue.safePage !== requestedPage) {
    redirect(`/shop${canonicalPageHref(sp, catalogue.safePage)}`);
  }

  return (
    <ShopCatalog
      products={catalogue.products}
      totalCount={catalogue.totalCount}
      allCount={facet.total}
      safePage={catalogue.safePage}
      optionCounts={{ category: facet.counts }}
      brandOptions={Object.keys(brandFacet.counts).sort()}
    />
  );
}

async function RelatedProductsSection() {
  // Independent of the catalogue page and selected filters.
  const related = await fetchRelatedProducts(4);
  if (related.length === 0) return null;
  return <RelatedProducts products={related} />;
}
