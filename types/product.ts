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

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Short label shown on the card image */
  badge: string;
  category: Category;
  brand: Brand;
  type: ProductType;
  art: ProductArt;
  subcategory?: Subcategory;
  packType?: PackType;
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
