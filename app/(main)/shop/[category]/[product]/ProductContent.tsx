import type { Product } from "@/types/product";
import { getRelatedProducts } from "@/lib/products";
import { Suspense } from "react";
import ProductGallery from "@/app/_components/product/ProductGallery";
import ProductTabs from "@/app/_components/product/ProductTabs";
import RelatedProducts from "@/app/_components/product/RelatedProducts";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import ProductInfo from "./ProductInfo";

interface ProductContentProps {
  product: Product;
}

function RelatedProductsSkeleton() {
  return (
    <section className="border-t border-line">
      <div className="container-page section-y">
        <div className="mb-7">
          <div className="h-8 w-3/12 bg-muted/30 rounded animate-pulse" />
          <div className="mt-1 h-4 w-4/12 bg-muted/30 rounded animate-pulse" />
        </div>
        <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <li key={i}>
              <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
                <div className="relative flex aspect-square items-center justify-center bg-linear-to-br from-[#f7f1e1] to-[#ede2c7]">
                  <div className="w-[57%] h-[57%] bg-muted/30 rounded animate-pulse" />
                </div>
                <div className="flex flex-1 flex-col p-4.5 space-y-2">
                  <div className="h-6 w-3/4 bg-muted/30 rounded animate-pulse" />
                  <div className="h-4 w-full bg-muted/30 rounded animate-pulse" />
                  <div className="h-3 w-1/2 bg-muted/30 rounded animate-pulse" />
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <div className="h-7 w-1/3 bg-muted/30 rounded animate-pulse" />
                    <div className="size-9 bg-muted/30 rounded-pill animate-pulse" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function ProductContent({ product }: ProductContentProps) {
  const related = getRelatedProducts(product, 4);
  const categoryHref = `/shop?category=${encodeURIComponent(product.category)}`;

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/shop" },
    { label: product.category, href: categoryHref },
    { label: product.name },
  ];

  return (
    <>
      <div className="container-page py-6 lg:py-8">
        <Breadcrumbs items={crumbs} />

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} />

          <ProductInfo product={product} />
        </div>
      </div>

      <section className="border-t border-line">
        <div className="container-page py-10">
          <ProductTabs
            description={product.longDescription ?? product.description}
          />
        </div>
      </section>

      <Suspense fallback={<RelatedProductsSkeleton />}>
        <section className="border-t border-line">
          <div className="container-page section-y">
            <RelatedProducts
              products={related}
              title="You Might Also Like"
              subtitle="Discover more favorites from our store."
              linkLabel="View all products"
              href="/shop"
            />
          </div>
        </section>
      </Suspense>
    </>
  );
}