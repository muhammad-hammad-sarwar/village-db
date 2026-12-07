export type ProductArt =
  | "chocolate"
  | "chips"
  | "candy"
  | "cookies"
  | "water"
  | "biscuits"
  | "soap"
  | "diapers"
  | "handwash"
  | "smoothie"
  | "sandwich"
  | "milk"
  | "sour-candy"
  | "cheese-chips"
  | "gum";

export type Category =
  | "Snacks & Candy"
  | "Chocolates"
  | "Groceries"
  | "Personal Care"
  | "Baby Essentials"
  | "Fresh Food"
  | "Drinks";

export type Brand =
  | "Village DB"
  | "Golden Harvest"
  | "Sweet Creek"
  | "Pure Valley"
  | "Little Nest"
  | "Crunch Time"
  | "Fresh Bite";

export type ProductType =
  | "Packaged Foods"
  | "Household Essentials"
  | "Personal Hygiene"
  | "Baby Products"
  | "Beverages";

export type Subcategory =
  | "Chips & Crisps"
  | "Candies"
  | "Chocolates"
  | "Biscuits & Cookies"
  | "Gum & Mints";

export type PackType =
  | "Individual Packs"
  | "Multipacks"
  | "Family Size"
  | "Variety Packs";

export interface ProductImage {
  /** Path under /public, e.g. /products/chocolate-bar/1.webp */
  src: string;
  alt: string;
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface ProductSeo {
  /** Without the site suffix. The layout title template adds " | Village DB Food Mart" */
  title?: string;
  /** Aim for 120-155 characters */
  description?: string;
  keywords?: string[];
}

export interface Product {
  /** Also used as the URL slug: /shop/[id] */
  id: string;
  name: string;
  /** Short card subtitle, e.g. "Rich milk chocolate · 50g" */
  description: string;
  price: number;
  /** Short label shown on the card image */
  badge: string;
  category: Category;
  brand: Brand;
  type: ProductType;
  /** Illustration used by product cards */
  art: ProductArt;
  subcategory?: Subcategory;
  packType?: PackType;

  /** First image is the hero and the og:image */
  images: ProductImage[];
  /** e.g. "Individual Pack · 50g". Falls back to the part of `description` after "·" */
  packLabel?: string;
  /** One-line intro under the title. Falls back to `description` */
  tagline?: string;
  /** Description tab. Falls back to `description` */
  longDescription?: string;
  /** Extra rows for a future Product Details tab (ingredients, storage, etc.) */
  details?: ProductDetail[];
  seo?: ProductSeo;
}

/** Product fields that can be used as a checkbox filter or a tab */
export type FacetKey =
  | "category"
  | "brand"
  | "type"
  | "subcategory"
  | "packType";

export interface FilterGroup {
  key: FacetKey;
  title: string;
  options: string[];
  showCount?: boolean;
}
