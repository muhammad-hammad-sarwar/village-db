"use client";

import { useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FacetKey, FilterGroup, Product } from "@/types/product";
import CategoryTabs from "../common/CategoryTabs";
import Pagination from "../common/Pagination";
import ProductGrid from "../common/ProductGrid";
import SortSelect, { type SortValue } from "../common/SortSelect";
import FilterSidebar from "./FilterSidebar";
import { filterProducts, type Filters } from "./filters";
import {
  parseFiltersFromParams,
  parseSortFromParams,
  parsePageFromParams,
  buildSearchParams,
  KNOWN_FACET_KEYS,
} from "@/lib/urlParams";

export interface ProductCatalogProps {
  products: Product[];
  groups: FilterGroup[];
  /** Which field the top tabs filter by. It must also be one of the groups. */
  tabKey: FacetKey;
  allTabLabel: string;
  allHeading: string;
  /** Shown under the heading. When set, the product count moves next to the sort menu. */
  description?: string;
  /** Leave out to show every product on one page */
  pageSize?: number;
  filterTitle?: string;
  clearLabel?: string;
  priceTitle?: string;
  sortPrefix?: string;
}

export default function ProductCatalog({
  products,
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

  // Parse initial state from URL
  const filters = parseFiltersFromParams(searchParams);
  const sort = parseSortFromParams(searchParams);
  const page = parsePageFromParams(searchParams);

  // Derive tab state from URL-based filters
  const selected = filters.selected[tabKey] ?? [];
  const activeTab =
    selected.length === 0 ? "" : selected.length === 1 ? selected[0] : null;
  const heading =
    activeTab === "" ? allHeading : activeTab ?? "Selected Categories";

  const tabs = [
    { value: "", label: allTabLabel, count: products.length },
    ...(groups.find((g) => g.key === tabKey)?.options ?? []).map((o) => ({
      value: o,
      label: o,
    })),
  ];

  const matches = filterProducts(products, filters, sort);
  const size = pageSize ?? Math.max(matches.length, 1);
  const pageCount = Math.ceil(matches.length / size);
  const visible = matches.slice((page - 1) * size, page * size);
  const noun = matches.length === 1 ? "product" : "products";

  // Clamp page to valid range
  const safePage = Math.min(Math.max(page, 1), Math.max(pageCount, 1));

  // URL update helpers
  const updateUrl = (newParams: URLSearchParams) => {
    router.push(`${pathname}?${newParams.toString()}`);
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
              products={products}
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
                {description ?? `${matches.length} ${noun} available`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {description && (
                <span aria-live="polite" className="text-[13px] text-muted">
                  {matches.length} {noun}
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

          <Pagination page={safePage} pageCount={pageCount} onChange={changePage} />
        </section>
      </div>
    </div>
  );
}