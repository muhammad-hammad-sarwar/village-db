import type { FacetKey } from "@/types/product";
import type { SortValue } from "@/app/_components/common/SortSelect";
import { sortOptions } from "@/app/_components/common/SortSelect";
import type { Filters } from "@/app/_components/shop/filters";

export const KNOWN_FACET_KEYS: FacetKey[] = [
  "category",
  "brand",
  "type",
  "subcategory",
  "packType",
];

export const VALID_SORT_VALUES: SortValue[] = sortOptions.map((o) => o.value);

/**
 * Parses URLSearchParams into a structured Filters object.
 * Multi-select facets are split by comma.
 */
export function parseFiltersFromParams(searchParams: URLSearchParams): Filters {
  const selected: Partial<Record<FacetKey, string[]>> = {};

  for (const key of KNOWN_FACET_KEYS) {
    const raw = searchParams.get(key);
    if (raw) {
      // Split by comma, trim, and filter out empty strings
      const values = raw
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
      if (values.length > 0) {
        selected[key] = values;
      }
    }
  }

  const min = searchParams.get("minPrice") ?? "";
  const max = searchParams.get("maxPrice") ?? "";

  return { selected, min, max };
}

/**
 * Parses the sortBy query parameter, falling back to "featured" if invalid or missing.
 */
export function parseSortFromParams(searchParams: URLSearchParams): SortValue {
  const raw = searchParams.get("sortBy");
  if (raw && (VALID_SORT_VALUES as string[]).includes(raw)) {
    return raw as SortValue;
  }
  return "featured";
}

/**
 * Parses the page query parameter into a 1-indexed page number.
 * Falls back to 1 if invalid or less than 1.
 */
export function parsePageFromParams(searchParams: URLSearchParams): number {
  const raw = searchParams.get("page");
  if (!raw) return 1;
  const parsed = parseInt(raw, 10);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

/**
 * Helper to build a new URLSearchParams object from current params and updates.
 * Cleanly handles adding, updating, and removing parameters.
 */
export function buildSearchParams(
  currentSearchParams: URLSearchParams,
  updates: {
    filters?: Filters;
    sort?: SortValue;
    page?: number;
    resetPage?: boolean;
  },
): URLSearchParams {
  const params = new URLSearchParams(currentSearchParams.toString());

  // Handle Filters update if provided
  if (updates.filters) {
    // 1. Facet selections
    for (const key of KNOWN_FACET_KEYS) {
      const values = updates.filters.selected[key];
      if (values && values.length > 0) {
        params.set(key, values.join(","));
      } else {
        params.delete(key);
      }
    }

    // 2. Price range
    if (updates.filters.min !== "") {
      params.set("minPrice", updates.filters.min);
    } else {
      params.delete("minPrice");
    }

    if (updates.filters.max !== "") {
      params.set("maxPrice", updates.filters.max);
    } else {
      params.delete("maxPrice");
    }
  }

  // Handle Sort update if provided
  if (updates.sort !== undefined) {
    if (updates.sort !== "featured") {
      params.set("sortBy", updates.sort);
    } else {
      params.delete("sortBy");
    }
  }

  // Handle Page update if provided, or reset to 1 if filters/sort changed
  if (updates.resetPage) {
    params.delete("page");
  } else if (updates.page !== undefined) {
    if (updates.page > 1) {
      params.set("page", updates.page.toString());
    } else {
      params.delete("page");
    }
  }

  return params;
}
