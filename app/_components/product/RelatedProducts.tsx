import Link from "next/link";
import type { Product } from "@/types/product";
import ProductGrid from "../common/ProductGrid";

interface RelatedProductsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}

export default function RelatedProducts({
  products,
  title = "Something Else You Might Need",
  subtitle = "Handpicked from other aisles you may want to explore.",
  href = "/shop",
  linkLabel = "See more",
}: RelatedProductsProps) {
  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-slab text-[clamp(1.5rem,1.1rem+1.6vw,2rem)] font-semibold text-forest-deep">
            {title}
          </h2>
          <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
        </div>
        <Link
          href={href}
          className="rounded-pill border border-line px-4 py-2.5 text-[13px] font-semibold text-forest-deep hover:border-forest"
        >
          {linkLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
