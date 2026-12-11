import { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/lib/products";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import Eyebrow from "@/app/_components/ui/Eyebrow";
import ShopCatalog from "@/app/_components/shop/ShopCatalog";
import BulkOrderBanner from "@/app/_components/common/BulkOrderBanner";
import RelatedProducts from "@/app/_components/common/RelatedProducts";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "From everyday essentials to your favorite treats, discover everything Village DB Food Mart has to offer.",
};

export default function ShopPage() {
  return (
    <div className="container-page pt-5 pb-20">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shop All" }]}
      />

      <header className="mt-8 mb-16 max-w-2xl">
        <Eyebrow>Explore our store</Eyebrow>
        <h1 className="heading-section mt-4 font-bold!">Shop All Products</h1>
        <p className="mt-3 max-w-156 leading-relaxed text-muted">
          From everyday essentials to your favorite treats, discover everything
          Village DB Food Mart has to offer.
        </p>
      </header>

      <Suspense fallback={<div className="py-10 text-center text-muted">Loading products…</div>}>
        <ShopCatalog products={products} />
      </Suspense>

      <div className="mt-24 space-y-20">
        <BulkOrderBanner />
        <RelatedProducts products={products.slice(0, 4)} />
      </div>
    </div>
  );
}
