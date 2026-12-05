import type { FacetKey, Product } from "@/types/product";
import type { SortValue } from "../common/SortSelect";

export interface Filters {
  selected: Partial<Record<FacetKey, string[]>>;
  /** Kept as strings because they are bound to inputs */
  min: string;
  max: string;
}

export const emptyFilters: Filters = { selected: {}, min: "", max: "" };

export function filterProducts(
  products: Product[],
  filters: Filters,
  sort: SortValue,
): Product[] {
  const min = filters.min === "" ? 0 : Number(filters.min);
  const max = filters.max === "" ? Infinity : Number(filters.max);
  const facets = Object.entries(filters.selected) as [FacetKey, string[]][];

  const result = products.filter(
    (p) =>
      // An empty list means "no restriction"
      facets.every(
        ([key, values]) => values.length === 0 || values.includes(p[key] ?? ""),
      ) &&
      p.price >= min &&
      p.price <= max,
  );

  // filter() returned a new array, so sorting in place is safe
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
