"use client";

import type { Product } from "@/types/product";
import ProductArtwork from "./ProductArtwork";
import WishlistHeart from "@/app/_components/wishlist/WishlistHeart";
import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  /** Only pass this from a Client Component */
  onAdd?: (product: Product) => void;
}

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const productHref = `/shop/${product.category
    ?.replace(/&/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()}/${product.id}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow hover:shadow-card">
      <Link
        href={productHref}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 focus-visible:ring-offset-2"
      >
        <div className="relative flex aspect-square items-center justify-center bg-linear-to-br from-[#f7f1e1] to-[#ede2c7]">
          <span className="absolute top-3 left-3 z-10 rounded-pill border border-line bg-paper/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-forest-deep uppercase">
            {product.badge}
          </span>
          <WishlistHeart
            productId={product.id}
            productName={product.name}
            className="absolute top-3 right-3"
          />
          {product.images[0] ? (
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              sizes="(min-width: 1280px) 25vw, 50vw"
              className="object-contain p-6"
            />
          ) : (
            <ProductArtwork name={product.art} className="w-[57%]" />
          )}
        </div>

        <div className="flex flex-1 flex-col p-4.5">
          <h3 className="font-slab text-[1.0625rem] font-semibold text-forest-deep">
            {product.name}
          </h3>
          <p className="mt-1 text-[13px] text-muted">{product.description}</p>
          <p className="mt-2 text-[11px] text-muted italic">
            Availability confirmed when ordering
          </p>
        </div>
      </Link>

      <div className="px-4.5 pb-4.5 pt-0">
        <div className="flex items-center justify-between">
          <span className="font-slab text-lg font-semibold text-forest-deep">
            {priceFormat.format(product.price)}
          </span>
          <button
            type="button"
            onClick={onAdd ? () => onAdd(product) : undefined}
            aria-label={`Add ${product.name} to cart`}
            className="grid size-9 cursor-pointer place-items-center rounded-pill bg-forest text-xl leading-none text-white transition-colors hover:bg-forest-soft disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!onAdd}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
