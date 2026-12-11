import { brands, categories, productTypes } from "@/lib/products";
import type { FilterGroup, Product } from "@/types/product";
import ProductCatalog from "./ProductCatalog";

const groups: FilterGroup[] = [
  { key: "category", title: "Category", options: categories, showCount: true },
  { key: "brand", title: "Brand", options: brands },
  { key: "type", title: "Product Type", options: productTypes },
];

export default function ShopCatalog({ products }: { products: Product[] }) {
  return (
    <ProductCatalog
      products={products}
      groups={groups}
      tabKey="category"
      allTabLabel="All Products"
      allHeading="All Products"
      pageSize={12}
    />
  );
}
