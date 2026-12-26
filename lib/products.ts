import type {
  Brand,
  Category,
  Product,
  ProductImage,
  ProductType,
} from "../types/product";

export const categories: Category[] = [
  "Snacks & Candy",
  "Chocolates",
  "Groceries",
  "Personal Care",
  "Baby Essentials",
  "Fresh Food",
  "Drinks",
];

export const brands: Brand[] = [
  "Village DB",
  "Golden Harvest",
  "Sweet Creek",
  "Pure Valley",
  "Little Nest",
];

export const productTypes: ProductType[] = [
  "Packaged Foods",
  "Household Essentials",
  "Personal Hygiene",
  "Baby Products",
  "Beverages",
];

/**
 * Files live at public/products/<id>/1.webp, 2.webp, 3.webp.
 * The ones shipped are placeholders. Replace them with real photos
 * using the same file names.
 */
const gallery = (id: string, alt: string): ProductImage[] =>
  [1, 2, 3].map((n) => ({
    src: `/products/${id}/${n}.webp`,
    alt: n === 1 ? alt : `${alt} - view ${n}`,
  }));

// Placeholder catalogue. Brand and type are not shown in the design, so they are
// assumed here. Replace with API / database data later.
export const products: Product[] = [
  {
    id: "chocolate-bar",
    name: "Classic Chocolate Bar",
    description: "Rich milk chocolate · 50g",
    price: 2.49,
    badge: "Chocolates",
    category: "Snacks & Candy",
    subcategory: "Chocolates",
    brand: "Sweet Creek",
    type: "Packaged Foods",
    art: "chocolate",
    images: gallery(
      "chocolate-bar",
      "Classic Chocolate Bar 50g milk chocolate",
    ),
    packLabel: "Individual Pack · 50g",
    tagline: "A delicious chocolate treat, perfect for enjoying anytime.",
    longDescription:
      "Enjoy a classic chocolate treat whenever you're craving something sweet. Conveniently packaged for individual enjoyment. This rich milk chocolate bar is perfect for a quick snack or as a small indulgence throughout your day.",
    seo: {
      title: "Buy Classic Chocolate Bar 50g Online",
      description:
        "Order the Classic Chocolate Bar (50g), a rich milk chocolate treat, online from Village DB Food Mart. Pay at pickup or on local delivery.",
      keywords: [
        "classic chocolate bar",
        "milk chocolate bar",
        "buy chocolate bar online",
        "chocolate bar 50g",
        "chocolate bar store pickup",
        "chocolate bar local delivery",
        "Village DB Food Mart",
      ],
    },
  },
  {
    id: "potato-chips",
    name: "Salted Potato Chips",
    description: "Crispy & salted · 150g",
    price: 3.29,
    badge: "Chips",
    category: "Snacks & Candy",
    brand: "Golden Harvest",
    type: "Packaged Foods",
    art: "chips",
    images: gallery("potato-chips", "Salted Potato Chips 150g bag"),
  },
  {
    id: "candy-pack",
    name: "Assorted Candy Pack",
    description: "Mixed fruit flavors · 200g",
    price: 4.15,
    badge: "Candy",
    category: "Snacks & Candy",
    brand: "Sweet Creek",
    type: "Packaged Foods",
    art: "candy",
    images: gallery(
      "candy-pack",
      "Assorted Candy Pack mixed fruit flavors 200g",
    ),
  },
  {
    id: "chocolate-cookies",
    name: "Chocolate Cookies",
    description: "Cocoa crunch · 220g",
    price: 3.95,
    badge: "Biscuits",
    category: "Groceries",
    brand: "Golden Harvest",
    type: "Packaged Foods",
    art: "cookies",
    images: gallery("chocolate-cookies", "Chocolate Cookies cocoa crunch 220g"),
  },
  {
    id: "bottled-water",
    name: "Bottled Water",
    description: "Pure spring water · 500ml",
    price: 1.25,
    badge: "Drinks",
    category: "Drinks",
    brand: "Pure Valley",
    type: "Beverages",
    art: "water",
    images: gallery("bottled-water", "Pure spring bottled water 500ml"),
  },
  {
    id: "packaged-biscuits",
    name: "Packaged Biscuits",
    description: "Buttery crunch · 250g",
    price: 3.75,
    badge: "Biscuits",
    category: "Groceries",
    brand: "Village DB",
    type: "Packaged Foods",
    art: "biscuits",
    images: gallery("packaged-biscuits", "Packaged buttery biscuits 250g"),
  },
  {
    id: "bar-soap",
    name: "Bar Soap",
    description: "Gentle cleansing · 100g",
    price: 2.15,
    badge: "Care",
    category: "Personal Care",
    brand: "Pure Valley",
    type: "Personal Hygiene",
    art: "soap",
    images: gallery("bar-soap", "Gentle cleansing bar soap 100g"),
  },
  {
    id: "baby-diapers",
    name: "Baby Diapers",
    description: "Soft & absorbent · Pack of 30",
    price: 18.99,
    badge: "Baby",
    category: "Baby Essentials",
    brand: "Little Nest",
    type: "Baby Products",
    art: "diapers",
    images: gallery(
      "baby-diapers",
      "Soft and absorbent baby diapers pack of 30",
    ),
  },
  {
    id: "hand-wash",
    name: "Hand Wash",
    description: "Fresh aloe formula · 250ml",
    price: 4.5,
    badge: "Care",
    category: "Personal Care",
    brand: "Village DB",
    type: "Household Essentials",
    art: "handwash",
    images: gallery("hand-wash", "Fresh aloe hand wash 250ml bottle"),
  },
  {
    id: "fresh-smoothie",
    name: "Fresh Smoothie",
    description: "Mixed berry blend · 400ml",
    price: 5.25,
    badge: "Drinks",
    category: "Drinks",
    brand: "Village DB",
    type: "Beverages",
    art: "smoothie",
    images: gallery("fresh-smoothie", "Mixed berry smoothie 400ml cup"),
  },
  {
    id: "deli-sandwich",
    name: "Deli Sandwich",
    description: "Turkey & cheddar · Fresh",
    price: 6.5,
    badge: "Deli",
    category: "Fresh Food",
    brand: "Village DB",
    type: "Packaged Foods",
    art: "sandwich",
    images: gallery("deli-sandwich", "Fresh turkey and cheddar deli sandwich"),
  },
  {
    id: "whole-milk",
    name: "Whole Milk",
    description: "Farm fresh · 1 gallon",
    price: 4.99,
    badge: "Grocery",
    category: "Groceries",
    brand: "Pure Valley",
    type: "Beverages",
    art: "milk",
    images: gallery("whole-milk", "Farm fresh whole milk 1 gallon jug"),
  },
];

// ---------------------------------------------------------------------------
// Helpers (swap the bodies for API / DB calls later)
// ---------------------------------------------------------------------------

export const getProductBySlug = (slug: string) =>
  products.find((p) => {
    console.log(p.name?.toLocaleLowerCase() === slug?.split("-").join(" "));
    return p.name?.toLocaleLowerCase() === slug?.split("-").join(" ");
  });

export function getPackLabel(p: Product): string {
  if (p.packLabel) return p.packLabel;
  const parts = p.description.split("·");
  return parts.length > 1 ? parts[parts.length - 1].trim() : "";
}

/** Same category ranks highest, then same type, then catalogue order */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const score = (p: Product) =>
    (p.category === product.category ? 2 : 0) +
    (p.type === product.type ? 1 : 0);

  return products
    .filter((p) => p.id !== product.id)
    .map((p, i) => ({ p, i, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.p);
}

export function getPopularProducts(limit = 4): Product[] {
  // return [...products]
  //   .sort((a, b) => b.totalSold - a.totalSold)
  //   .slice(0, limit);
  return [...products].slice(0, limit);
}

export function getProductSeo(p: Product) {
  const pack = getPackLabel(p);
  const name = p.name.toLowerCase();
  return {
    title: p.seo?.title ?? (pack ? `${p.name} - ${pack}` : p.name),
    description:
      p.seo?.description ??
      `Order ${p.name}${pack ? ` (${pack})` : ""} online from Village DB Food Mart. Pay at pickup or on local delivery.`,
    keywords: p.seo?.keywords ?? [
      name,
      `buy ${name} online`,
      `${p.category.toLowerCase()} store pickup`,
      "Village DB Food Mart",
    ],
  };
}

/** Convert a URL slug back to the original category name */
function slugToCategory(slug: string): string {
  // Handle special cases like "snacks-candy" -> "Snacks & Candy"
  if (slug === "snacks-candy") return "Snacks & Candy";
  // Default: convert kebab-case to Title Case
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Convert a URL slug back to the original product name */
function slugToProductName(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Look up a product by both category slug and product slug.
 * Validates that the product belongs to the given category.
 */
export function getProductByCategoryAndSlug(
  categorySlug: string,
  productSlug: string,
): Product | undefined {
  const category = slugToCategory(categorySlug);
  const productName = slugToProductName(productSlug);

  return products.find(
    (p) =>
      p.category === category &&
      p.name.toLowerCase() === productName.toLowerCase(),
  );
}
