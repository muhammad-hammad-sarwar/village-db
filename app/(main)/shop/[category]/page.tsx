import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { categoryPages } from "@/lib/categoryPages";
import { exploreCategories } from "@/lib/exploreCategories";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import CategoryHero from "@/app/_components/shop/CategoryHero";
import SnacksHeroArt from "@/app/_components/shop/SnacksHeroArt";
import ProductCatalog from "@/app/_components/shop/ProductCatalog";
import BulkOrderBanner from "@/app/_components/common/BulkOrderBanner";
import ExploreCategories from "@/app/_components/common/ExploreCategories";
import {
  canonicalPageHref,
  DEPARTMENT_CATEGORY,
  fetchFacetCounts,
  fetchProductPage,
  toUrlSearchParams,
} from "@/lib/shopData";
import {
  parseFiltersFromParams,
  parsePageFromParams,
  parseSortFromParams,
} from "@/lib/urlParams";

// export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryPages).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  return { title: categoryPages[category]?.title };
}

function ProductCatalogSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="h-8 w-3/12 bg-muted/30 rounded" />
      <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside>
          <div className="h-12 w-full bg-muted/30 rounded-control" />
          <div className="mt-4 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 w-full bg-muted/30 rounded" />
            ))}
          </div>
        </aside>
        <section className="scroll-mt-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="h-7 w-40 bg-muted/30 rounded" />
              <div className="mt-1 h-4 w-60 bg-muted/30 rounded" />
            </div>
            <div className="h-10 w-40 bg-muted/30 rounded" />
          </div>
          <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <li key={i}>
                <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
                  <div className="relative flex aspect-square items-center justify-center bg-linear-to-br from-[#f7f1e1] to-[#ede2c7]">
                    <div className="w-[57%] h-[57%] bg-muted/30 rounded" />
                  </div>
                  <div className="flex flex-1 flex-col p-4.5 space-y-2">
                    <div className="h-6 w-3/4 bg-muted/30 rounded" />
                    <div className="h-4 w-full bg-muted/30 rounded" />
                    <div className="h-3 w-1/2 bg-muted/30 rounded" />
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <div className="h-7 w-1/3 bg-muted/30 rounded" />
                      <div className="size-9 bg-muted/30 rounded-pill" />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="h-8 w-10 bg-muted/30 rounded" />
            <div className="h-8 w-10 bg-muted/30 rounded" />
            <div className="h-8 w-10 bg-muted/30 rounded" />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function CategoryPage({
  params,
  searchParams,
}: PageProps<"/shop/[category]">) {
  return (
    <div className="container-page pt-5 pb-20">
      {/* The Supabase client is cookies()-backed, so everything that reads
          params/searchParams or fetches data lives inside this Suspense
          boundary (PPR keeps the shell statically prerenderable). */}
      <Suspense fallback={<ProductCatalogSkeleton />}>
        <CategorySection params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function CategorySection({
  params,
  searchParams,
}: {
  params: PageProps<"/shop/[category]">["params"];
  searchParams: PageProps<"/shop/[category]">["searchParams"];
}) {
  const { category } = await params;
  const content = categoryPages[category];
  if (!content) notFound();

  const sp = await searchParams;
  const urlParams = toUrlSearchParams(sp);
  const filters = parseFiltersFromParams(urlParams);
  const sort = parseSortFromParams(urlParams);
  const requestedPage = parsePageFromParams(urlParams);

  // The URL key is not necessarily the stored category value.
  const dbCategory = DEPARTMENT_CATEGORY[category];

  const [catalogue, facet, brandFacet] = await Promise.all([
    fetchProductPage({
      category: dbCategory,
      filters,
      sort,
      page: requestedPage,
      pageSize: content.catalog.pageSize ?? 12,
    }),
    fetchFacetCounts({
      category: dbCategory,
      facetKey: content.catalog.tabKey,
    }),
    fetchFacetCounts({ category: dbCategory, facetKey: "brand" }),
  ]);

  // Brand checkboxes list the brands actually stocked in this category.
  const brandOptions = Object.keys(brandFacet.counts).sort();
  const groups = content.catalog.groups.map((g) =>
    g.key === "brand" ? { ...g, options: brandOptions } : g,
  );

  // Out-of-range page: redirect to the canonical URL so the displayed
  // slice, pagination controls and browser URL always agree.
  if (catalogue.safePage !== requestedPage) {
    redirect(`/shop/${category}${canonicalPageHref(sp, catalogue.safePage)}`);
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop All", href: "/shop" },
          { label: content.title },
        ]}
      />

      <div className="mt-3 mb-9">
        {/* Only one hero illustration exists so far */}
        <CategoryHero
          title={content.title}
          description={content.intro}
          note={content.note}
          art={<SnacksHeroArt />}
        />
      </div>

      {/* key resets filters and page number when the category changes */}
      <ProductCatalog
        key={category}
        {...content.catalog}
        groups={groups}
        products={catalogue.products}
        totalCount={catalogue.totalCount}
        allCount={facet.total}
        safePage={catalogue.safePage}
        optionCounts={{ [content.catalog.tabKey]: facet.counts }}
      />

      <div className="mt-24 space-y-20">
        <BulkOrderBanner
          eyebrow={content.bulkEyebrow}
          description={content.bulkDescription}
        />
        <ExploreCategories categories={exploreCategories} />
      </div>
    </>
  );
}
