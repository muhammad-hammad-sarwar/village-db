import type { Product } from "@/types/product";
import ProductGallery from "@/app/_components/product/ProductGallery";
import ProductTabs from "@/app/_components/product/ProductTabs";
import RelatedProducts from "@/app/_components/product/RelatedProducts";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import ProductInfo from "./ProductInfo";

interface ProductContentProps {
  product: Product;
  related: Product[];
}

export default function ProductContent({
  product,
  related,
}: ProductContentProps) {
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
          <ProductGallery images={product.images} art={product.art} />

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

      {related.length > 0 && (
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
      )}
    </>
  );
}
