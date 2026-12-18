"use client";

import { useAppDispatch } from "@/lib/redux/hooks";
import type { Product } from "@/types/product";
import { addToCart } from "@/features/cart/cartSlice";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  className?: string;
}

export default function ProductGrid({
  products,
  className = "grid-cols-2 lg:grid-cols-4",
}: ProductGridProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  return (
    <ul className={`grid gap-3 sm:gap-5 ${className}`}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} onAdd={handleAddToCart} />
        </li>
      ))}
    </ul>
  );
}