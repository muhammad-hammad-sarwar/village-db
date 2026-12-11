import type { Availability } from "@/app/_components/admin/AvailabilityBadge";

export type AdminProduct = {
  id: string; // also used as the SKU
  name: string;
  /** Short line shown under the name in the table, e.g. "50g · Sweet Creek" */
  detail: string;
  category: string;
  price: number;
  availability: Availability;
  /** ISO date, e.g. 2026-12-04 */
  updated: string;
  /** Tailwind classes for the small thumbnail square */
  swatch: string;
  description: string;
  brand: string;
  unit: string;
  note: string;
  featured: boolean;
  visible: boolean;
  /** Placeholder image swatches until real uploads exist */
  images: string[];
};

export const adminCategories = [
  "Chocolates",
  "Snacks",
  "Groceries",
  "Drinks",
  "Personal Care",
  "Baby Essentials",
  "Fresh Deli",
];

type Base = Pick<
  AdminProduct,
  "id" | "name" | "detail" | "category" | "price" | "availability" | "updated" | "swatch"
>;

// ---------------------------------------------------------------------------
// TODO: replace with Supabase queries (products table)
// ---------------------------------------------------------------------------
const base: Base[] = [
  { id: "chocolate-bar", name: "Classic Chocolate Bar", detail: "50g · Sweet Creek", category: "Chocolates", price: 2.49, availability: "Available", updated: "2026-12-04", swatch: "bg-cocoa" },
  { id: "potato-chips", name: "Potato Chips", detail: "150g · Golden Harvest", category: "Snacks", price: 3.29, availability: "Available", updated: "2026-12-03", swatch: "bg-mustard" },
  { id: "packaged-biscuits", name: "Packaged Biscuits", detail: "250g · Golden Harvest", category: "Groceries", price: 3.75, availability: "Available", updated: "2026-12-01", swatch: "bg-tan" },
  { id: "fruit-juice", name: "Fruit Juice", detail: "500ml · Pure Valley", category: "Drinks", price: 4.25, availability: "Temporarily Unavailable", updated: "2026-11-28", swatch: "bg-[#e8964a]" },
  { id: "hand-wash", name: "Hand Wash", detail: "250ml · Pure Valley", category: "Personal Care", price: 4.5, availability: "Available", updated: "2026-11-25", swatch: "bg-forest-soft" },
  { id: "baby-diapers", name: "Baby Diapers", detail: "Pack of 30 · Little Nest", category: "Baby Essentials", price: 18.99, availability: "Unavailable", updated: "2026-11-20", swatch: "bg-white" },
  { id: "deli-sandwich", name: "Deli Sandwich", detail: "Fresh · Village DB", category: "Fresh Deli", price: 6.5, availability: "Available", updated: "2026-12-05", swatch: "bg-sand" },
  { id: "candy-pack", name: "Assorted Candy Pack", detail: "200g · Sweet Creek", category: "Snacks", price: 4.15, availability: "Available", updated: "2026-11-18", swatch: "bg-[#c94c6b]" },
  { id: "chocolate-cookies", name: "Chocolate Cookies", detail: "220g · Golden Harvest", category: "Groceries", price: 3.95, availability: "Available", updated: "2026-11-15", swatch: "bg-cocoa" },
  { id: "bottled-water", name: "Bottled Water", detail: "500ml · Pure Valley", category: "Drinks", price: 1.25, availability: "Available", updated: "2026-11-12", swatch: "bg-[#8fb8d8]" },
  { id: "bar-soap", name: "Bar Soap", detail: "100g · Pure Valley", category: "Personal Care", price: 2.15, availability: "Available", updated: "2026-11-10", swatch: "bg-mist" },
  { id: "whole-milk", name: "Whole Milk", detail: "1 gallon · Pure Valley", category: "Groceries", price: 4.99, availability: "Temporarily Unavailable", updated: "2026-11-08", swatch: "bg-white" },
  { id: "fresh-smoothie", name: "Fresh Smoothie", detail: "400ml · Village DB", category: "Drinks", price: 5.25, availability: "Available", updated: "2026-11-05", swatch: "bg-[#b04a6a]" },
  { id: "sour-candy", name: "Sour Candy", detail: "150g · Sweet Creek", category: "Snacks", price: 2.95, availability: "Unavailable", updated: "2026-11-02", swatch: "bg-[#7cb342]" },
  { id: "cheese-chips", name: "Cheese Chips", detail: "120g · Crunch Time", category: "Snacks", price: 3.45, availability: "Available", updated: "2026-10-30", swatch: "bg-mustard" },
  { id: "gum-mints", name: "Mint Gum", detail: "Pack of 12 · Fresh Bite", category: "Snacks", price: 1.75, availability: "Available", updated: "2026-10-27", swatch: "bg-mist" },
];

/** Hand-written details for products that have them */
const extras: Record<string, Partial<AdminProduct>> = {
  "chocolate-bar": {
    description:
      "Rich milk chocolate treat, perfect for enjoying anytime. Conveniently packaged for individual enjoyment.",
    unit: "Individual Pack · 50g",
    featured: true,
  },
  "potato-chips": { featured: true },
  "fruit-juice": { note: "Back in stock next week" },
};

export const adminProducts: AdminProduct[] = base.map((p) => {
  const [size, brand = ""] = p.detail.split(" · ");
  return {
    ...p,
    description: `${p.name} from ${brand}.`,
    brand,
    unit: size,
    note: "",
    featured: false,
    visible: true,
    images: [p.swatch, "bg-tan"],
    ...extras[p.id],
  };
});

export function getAdminProduct(id: string) {
  return adminProducts.find((p) => p.id === id);
}