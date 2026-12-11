import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProductByCategoryAndSlug, getProductSeo } from "@/lib/products";
import ProductContent from "./ProductContent";
import ProductStructuredData from "./ProductStructuredData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({
    category: p.category.replace(/&/g, "").trim().replace(/\s+/g, "-").toLowerCase(),
    product: p.name.trim().replace(/\s+/g, "-").toLowerCase(),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, product } = await params;
  const foundProduct = getProductByCategoryAndSlug(category, product);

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

export default async function ProductPage({ params }: PageProps) {
  const { category, product } = await params;
  const foundProduct = getProductByCategoryAndSlug(category, product);

  if (!foundProduct) {
    notFound();
  }

  return (
    <>
      <ProductStructuredData
        product={foundProduct}
        categorySlug={category}
        productSlug={product}
      />
      <ProductContent product={foundProduct} />
    </>
  );
}