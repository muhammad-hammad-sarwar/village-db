"use client";
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  getPackLabel,
  getProductBySlug,
  getProductSeo,
  getRelatedProducts,
  products,
} from "@/lib/products";
import ProductGallery from "@/app/_components/product/ProductGallery";
import ProductTabs from "@/app/_components/product/ProductTabs";
import RelatedProducts from "@/app/_components/product/RelatedProducts";
import { Icon } from "@/app/_components/product/Icon";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

type Props = { params: Promise<{ slug: string }> };

// export function generateStaticParams() {
//   return products.map((p) => ({ slug: p.id }));
// }

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { slug } = await params;
//   const product = getProductBySlug(slug);
//   if (!product) return { title: "Product not found", robots: { index: false } };

//   const seo = getProductSeo(product);
//   const hero = product.images[0];

//   return {
//     title: seo.title,
//     description: seo.description,
//     keywords: seo.keywords,
//     alternates: { canonical: `/shop/${product.id}` },
//     openGraph: {
//       type: "website",
//       siteName: "Village DB Food Mart",
//       title: `${seo.title} | Village DB Food Mart`,
//       description: seo.description,
//       url: `/shop/${product.id}`,
//       images: hero ? [{ url: hero.src, alt: hero.alt }] : undefined,
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: seo.title,
//       description: seo.description,
//       images: hero ? [hero.src] : undefined,
//     },
//   };
// }

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function ProductPageContent() {
  const { product: slug } = useParams();
  const product = getProductBySlug(slug as string);
  if (!product) notFound();

  const seo = getProductSeo(product);
  const pack = getPackLabel(product);
  const related = getRelatedProducts(product, 4);
  const categoryHref = `/shop?category=${encodeURIComponent(product.category)}`;
  const url = `${SITE_URL}/shop/${product.id}`;

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/shop" },
    { label: product.category, href: categoryHref },
    { label: product.name },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: seo.description,
      image: product.images.map((i) => new URL(i.src, SITE_URL).toString()),
      sku: product.id,
      category: product.category,
      brand: { "@type": "Brand", name: product.brand },
      offers: {
        "@type": "Offer",
        url,
        price: product.price.toFixed(2),
        priceCurrency: "USD",
        // Static for now. Availability is confirmed manually after ordering.
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: SITE_URL },
        { name: "Shop All", item: `${SITE_URL}/shop` },
        { name: product.category, item: `${SITE_URL}${categoryHref}` },
        { name: product.name, item: url },
      ].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.item,
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="container-page py-6 lg:py-8">
        <Breadcrumbs items={crumbs} />

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} />

          <div>
            <span className="inline-block rounded-chip bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-soft">
              {product.badge}
            </span>
            <h1 className="mt-4 font-slab text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] font-semibold leading-tight text-forest-deep">
              {product.name}
            </h1>
            <p className="mt-3 text-sm text-muted">
              {product.tagline ?? product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-line py-5">
              <span className="text-2xl font-bold text-forest-deep">
                {money.format(product.price)}
              </span>
              {pack && (
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-muted"
                  />
                  {pack}
                </span>
              )}
            </div>

            {/* Static: no quantity or cart behaviour yet */}
            <div className="mt-5 flex gap-3">
              <div className="inline-flex h-12 items-center rounded-control border border-line bg-paper">
                <span className="grid h-full w-10 place-items-center text-forest-deep">
                  <Icon name="minus" />
                </span>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  1
                </span>
                <span className="grid h-full w-10 place-items-center text-forest-deep">
                  <Icon name="plus" />
                </span>
              </div>
              <button
                type="button"
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-control bg-forest text-sm font-semibold text-white transition hover:bg-forest-deep"
              >
                <Icon name="cart" className="h-[18px] w-[18px]" />
                Add to Cart
              </button>
            </div>

            <p className="mt-3 text-xs italic text-muted">
              Order online and pay when you collect or receive your order.
            </p>

            <div className="mt-5 flex items-center gap-2.5 rounded-control bg-cream px-4 py-3 text-xs text-ink">
              <Icon name="info" className="h-4 w-4 shrink-0 text-forest-soft" />
              Product availability is confirmed by our team after ordering.
            </div>

            <h2 className="mt-8 font-slab text-base font-semibold text-forest-deep">
              How Would You Like to Receive Your Order?
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <FulfilmentCard
                icon="bag"
                title="Store Pickup"
                text="Choose store pickup and collect your order when our team confirms it's ready."
              />
              <FulfilmentCard
                icon="truck"
                title="Local Delivery"
                text="Prefer to stay home? Choose local delivery if your address is within our delivery area."
              />
            </div>

            <div className="mt-6 rounded-card bg-cream p-6">
              <h2 className="font-slab text-base font-semibold text-forest-deep">
                Need a Larger Quantity?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ordering for a gathering, event or business? You can add
                multiple units to your cart or submit a separate bulk order
                request.
              </p>
              <Link
                href="/bulk-orders"
                className="mt-4 inline-flex items-center gap-1.5 rounded-pill bg-forest px-4 py-2.5 text-xs font-semibold text-white hover:bg-forest-deep"
              >
                Request a Bulk Order{" "}
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-line">
        <div className="container-page py-10">
          <ProductTabs
            description={product.longDescription ?? product.description}
          />
        </div>
      </section>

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
    </>
  );
}

function FulfilmentCard({
  icon,
  title,
  text,
}: {
  icon: "bag" | "truck";
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3 rounded-card border border-line bg-white p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-cream text-forest-soft">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <div>
        <h3 className="text-[13px] font-semibold text-forest-deep">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="container-page py-6">Loading...</div>}>
      <ProductPageContent />
    </Suspense>
  );
}
