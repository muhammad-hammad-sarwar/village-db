import type { Product } from "@/types/product";
import { getProductSeo } from "@/lib/productMeta";

interface ProductStructuredDataProps {
  product: Product;
  categorySlug: string;
  productSlug: string;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function ProductStructuredData({
  product,
  categorySlug,
  productSlug,
}: ProductStructuredDataProps) {
  const seo = getProductSeo(product);
  const categoryHref = `/shop?category=${encodeURIComponent(product.category)}`;
  const url = `${SITE_URL}/shop/${categorySlug}/${productSlug}`;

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
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}