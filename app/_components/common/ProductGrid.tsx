import type { Product } from "../../_types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  className?: string;
}

export default function ProductGrid({ products, className = "grid-cols-2 lg:grid-cols-4" }: ProductGridProps) {
  return (
    <ul className={`grid gap-3 sm:gap-5 ${className}`}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
