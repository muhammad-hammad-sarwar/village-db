import { categories, productTypes } from "@/lib/products";
import type { FacetKey, FilterGroup, Product } from "@/types/product";
import ProductCatalog from "./ProductCatalog";

const groups: FilterGroup[] = [
  { key: "category", title: "Category", options: categories, showCount: true },
  { key: "brand", title: "Brand", options: [] },
  { key: "type", title: "Product Type", options: productTypes },
];

interface ShopCatalogProps {
  /** Brands present in the database. */
  brandOptions: string[];
  /** Current page slice, filtered/sorted/paginated in PostgreSQL. */
  products: Product[];
  /** Total matching products after the current filters (all pages). */
  totalCount: number;
  /** Catalogue-wide total for the "All" tab. */
  allCount?: number;
  /** The page actually fetched server-side (requested page clamped). */
  safePage: number;
  /** Database-computed option counts for show-count groups. */
  optionCounts?: Partial<Record<FacetKey, Record<string, number>>>;
}

export default function ShopCatalog({
  products,
  totalCount,
  allCount,
  safePage,
  optionCounts,
  brandOptions,
}: ShopCatalogProps) {
  return (
    <ProductCatalog
      products={products}
      totalCount={totalCount}
      allCount={allCount}
      safePage={safePage}
      optionCounts={optionCounts}
      groups={groups.map((g) =>
        g.key === "brand" ? { ...g, options: brandOptions } : g,
      )}
      tabKey="category"
      allTabLabel="All Products"
      allHeading="All Products"
      pageSize={12}
    />
  );
}
