import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { categoryPages } from "@/lib/categoryPages";
import { exploreCategories } from "@/lib/exploreCategories";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import CategoryHero from "@/app/_components/shop/CategoryHero";
import { categoryHeroArt } from "@/app/_components/shop/ShopCategoryHeroArt";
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

export default function CategoryPage({
  params,
  searchParams,
}: PageProps<"/shop/[category]">) {
  return (
    <div className="container-page pt-5 pb-20">
      {/* The Supabase client is cookies()-backed, so everything that reads
          params/searchParams or fetches data lives inside a Suspense
          boundary (PPR keeps the shell statically prerenderable). */}

      {/* Breadcrumbs + hero depend only on the static category content,
          so they stream in immediately (null fallback = no flash of
          "Loading products…"). */}
      <Suspense fallback={null}>
        <CategoryHeader params={params} />
      </Suspense>

      <Suspense
        fallback={
          <div className="py-10 text-center text-muted">Loading products…</div>
        }
      >
        <CategorySection params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function CategoryHeader({
  params,
}: {
  params: PageProps<"/shop/[category]">["params"];
}) {
  const { category } = await params;
  const content = categoryPages[category];
  if (!content) notFound();
  // Not every category has a dedicated hero illustration yet (see
  // categoryHeroArt). Guard so a missing one degrades to an empty hero
  // panel instead of crashing the page with "Element type is undefined".
  const HeroArt = categoryHeroArt[category];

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
        <CategoryHero
          title={content.title}
          description={content.intro}
          note={content.note}
          art={HeroArt ? <HeroArt /> : null}
        />
      </div>
    </>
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
