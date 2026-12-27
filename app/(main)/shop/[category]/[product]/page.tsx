import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProductSeo } from "@/lib/products";
import { fetchProductById, fetchSimilarProducts } from "@/lib/shopData";
import ProductContent from "./ProductContent";
import ProductStructuredData from "./ProductStructuredData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

// Cache Components needs one sample route at build time; every other product
// renders on demand from the database.
export function generateStaticParams() {
  return [{ category: "chocolates", product: "kit-kat-bar-1-5-oz" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, product } = await params;
  const foundProduct = await fetchProductById(product);

  if (!foundProduct) {
    return {
      title: "Product Not Found",
      robots: { index: false },
    };
  }

  const seo = getProductSeo(foundProduct);
  const hero = foundProduct.images[0];
  const url = `/shop/${category}/${product}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Village DB Food Mart",
      title: `${seo.title} | Village DB Food Mart`,
      description: seo.description,
      url,
      images: hero ? [{ url: new URL(hero.src, SITE_URL).toString(), alt: hero.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: hero ? [new URL(hero.src, SITE_URL).toString()] : undefined,
    },
  };
}

export default function ProductPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={<div className="container-page py-10 text-muted">Loading product…</div>}
    >
      <ProductSection params={params} />
    </Suspense>
  );
}

async function ProductSection({ params }: PageProps) {
  const { category, product } = await params;
  const foundProduct = await fetchProductById(product);

  if (!foundProduct) {
    notFound();
  }

  const related = await fetchSimilarProducts(foundProduct);

  return (
    <>
      <ProductStructuredData
        product={foundProduct}
        categorySlug={category}
        productSlug={product}
      />
      <ProductContent product={foundProduct} related={related} />
    </>
  );
}
