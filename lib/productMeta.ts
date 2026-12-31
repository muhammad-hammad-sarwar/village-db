import type { Product } from "@/types/product";

/**
 * Pure display helpers for a Product (client- and server-safe; no data
 * source — the Product itself is what carries the data, from
 * lib/shopData).
 */

/** e.g. "Individual Pack · 50g". Falls back to the part of `description` after "·" */
export function getPackLabel(p: Product): string {
  if (p.packLabel) return p.packLabel;
  const parts = p.description.split("·");
  return parts.length > 1 ? parts[parts.length - 1].trim() : "";
}

/**
 * SEO fields for a product, with generated defaults for anything missing
 * from its `seo` jsonb column.
 */
export function getProductSeo(p: Product) {
  const pack = getPackLabel(p);
  const name = p.name.toLowerCase();
  return {
    title: p.seo?.title ?? (pack ? `${p.name} - ${pack}` : p.name),
    description:
      p.seo?.description ??
      `Order ${p.name}${pack ? ` (${pack})` : ""} online from Village DB Food Mart. Pick up in store and pay at pickup.`,
    keywords: p.seo?.keywords ?? [
      name,
      `buy ${name} online`,
      `${p.category.toLowerCase()} store pickup`,
      "Village DB Food Mart",
    ],
  };
}
