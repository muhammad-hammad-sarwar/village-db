"use client";

import { useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FacetKey, FilterGroup, Product } from "@/types/product";
import CategoryTabs from "../common/CategoryTabs";
import Pagination from "../common/Pagination";
import ProductGrid from "../common/ProductGrid";
import SortSelect, { type SortValue } from "../common/SortSelect";
import FilterSidebar from "./FilterSidebar";
import { type Filters } from "./filters";
import {
  parseFiltersFromParams,
  parseSortFromParams,
  buildSearchParams,
  KNOWN_FACET_KEYS,
} from "@/lib/urlParams";

export interface ProductCatalogProps {
  /**
   * The products for the current page. Filtering, sorting and pagination are
   * executed in PostgreSQL (see lib/shopData.ts); this is the returned slice.
   */
  products: Product[];
  /** Total matching products across all pages (after the current filters). */
  totalCount: number;
  /** Catalogue-wide total (drives the "All" tab count). Defaults to totalCount. */
  allCount?: number;
  /** The page actually fetched server-side (requested page clamped to the last valid one). */
  safePage: number;
  /** Database-computed option counts for show-count facet groups. */
  optionCounts?: Partial<Record<FacetKey, Record<string, number>>>;
  groups: FilterGroup[];
  /** Which field the top tabs filter by. It must also be one of the groups. */
  tabKey: FacetKey;
  allTabLabel: string;
  allHeading: string;
  /** Shown under the heading. When set, the product count moves next to the sort menu. */
  description?: string;
  /** Page size used for the database-level pagination. */
  pageSize?: number;
  filterTitle?: string;
  clearLabel?: string;
  priceTitle?: string;
  sortPrefix?: string;
}

export default function ProductCatalog({
  products,
  totalCount,
  allCount,
  safePage,
  optionCounts,
  groups,
  tabKey,
  allTabLabel,
  allHeading,
  description,
  pageSize = 12,
  filterTitle,
  clearLabel,
  priceTitle,
  sortPrefix,
}: ProductCatalogProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const resultsRef = useRef<HTMLElement>(null);

  // Parse URL state for the UI (filter selections, sort)
  const filters = parseFiltersFromParams(searchParams);
  const sort = parseSortFromParams(searchParams);

  // Derive tab state from URL-based filters
  const selected = filters.selected[tabKey] ?? [];
  const activeTab =
    selected.length === 0 ? "" : selected.length === 1 ? selected[0] : null;
  const heading =
    activeTab === "" ? allHeading : (activeTab ?? "Selected Categories");

  const tabs = [
    { value: "", label: allTabLabel, count: allCount ?? totalCount },
    ...(groups.find((g) => g.key === tabKey)?.options ?? []).map((o) => ({
      value: o,
      label: o,
    })),
  ];

  // The database already filtered, sorted and paginated; the products prop
  // is exactly the slice for `safePage`.
  const size = pageSize;
  const pageCount = Math.ceil(totalCount / size);
  const visible = products;
  const noun = totalCount === 1 ? "product" : "products";

  // URL update helpers
  const updateUrl = (newParams: URLSearchParams) => {
    router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  const changeFilters = (next: Filters) => {
    const newParams = buildSearchParams(searchParams, {
      filters: next,
      resetPage: true, // Reset to page 1 when filters change
    });
    updateUrl(newParams);
  };

  const changeSort = (next: SortValue) => {
    const newParams = buildSearchParams(searchParams, {
      sort: next,
      resetPage: true, // Reset to page 1 when sort changes
    });
    updateUrl(newParams);
  };

  const changePage = (next: number) => {
    const clampedPage = Math.min(Math.max(next, 1), Math.max(pageCount, 1));
    const newParams = buildSearchParams(searchParams, {
      page: clampedPage,
    });
    updateUrl(newParams);
    resultsRef.current?.scrollIntoView({ block: "start" });
  };

  const handleTabChange = (tab: string) => {
    changeFilters({
      ...filters,
      selected: { ...filters.selected, [tabKey]: tab ? [tab] : [] },
    });
  };

  const handleClearAll = () => {
    const newParams = new URLSearchParams(searchParams.toString());
    // Remove all filter-related params
    for (const key of KNOWN_FACET_KEYS) {
      newParams.delete(key);
    }
    newParams.delete("minPrice");
    newParams.delete("maxPrice");
    newParams.delete("sortBy");
    newParams.delete("page");
    updateUrl(newParams);
  };

  return (
    <div>
      <CategoryTabs
        items={tabs}
        active={activeTab}
        onChange={handleTabChange}
      />

      <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside>
          <button
            type="button"
            aria-expanded={false}
            onClick={() => {}}
            className="w-full cursor-pointer rounded-control border border-line bg-white py-2.5 text-sm font-medium lg:hidden"
          >
            Show filters
          </button>
          <div className="lg:mt-0 lg:block">
            <FilterSidebar
              optionCounts={optionCounts}
              groups={groups}
              filters={filters}
              onChange={changeFilters}
              title={filterTitle}
              clearLabel={clearLabel}
              priceTitle={priceTitle}
            />
          </div>
        </aside>

        <section ref={resultsRef} aria-label="Products" className="scroll-mt-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-slab text-[1.375rem] font-semibold text-forest-deep">
                {heading}
              </h2>
              <p
                aria-live={description ? undefined : "polite"}
                className="text-[13px] text-muted"
              >
                {description ?? `${totalCount} ${noun} available`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {description && (
                <span aria-live="polite" className="text-[13px] text-muted">
                  {totalCount} {noun}
                </span>
              )}
              <SortSelect
                value={sort}
                onChange={changeSort}
                prefix={sortPrefix}
              />
            </div>
          </div>

          {visible.length > 0 ? (
            <ProductGrid
              products={visible}
              className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
            />
          ) : (
            <div className="rounded-card border border-dashed border-line p-10 text-center">
              <p className="text-muted">No products match these filters.</p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-3 cursor-pointer text-sm font-semibold text-forest underline"
              >
                Clear all filters
              </button>
            </div>
          )}

          <Pagination
            page={safePage}
            pageCount={pageCount}
            onChange={changePage}
          />
        </section>
      </div>
    </div>
  );
}
