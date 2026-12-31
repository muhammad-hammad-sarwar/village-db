import { createClient } from "@/lib/supabase/server";
import type { Availability } from "@/app/_components/admin/AvailabilityBadge";
import type { ProductImage } from "@/types/product";

/**
 * Admin-side view of a public.products row. All reads run on the signed-in
 * staff session (lib/supabase/server.ts), so RLS applies: staff can currently
 * only see active products (see migration 001's `products_select_active`
 * policy). Inactive products will need a staff policy or a service-role read
 * before they can be managed here.
 */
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
  /** Hero image URL (images -> 0 src); undefined when the row has no images */
  image?: string;
  /** Link to the real public product page, e.g. /shop/chocolates/kit-kat-bar-1-5-oz */
  href: string;
  description: string;
  brand: string;
  unit: string;
  note: string;
  featured: boolean;
  visible: boolean;
  /** Image URLs in order; images[0] is the hero */
  images: string[];
};

/** public.products columns the admin pages need (snake_case, JSONB typed). */
type ProductRow = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  subcategory: string | null;
  pack_label: string | null;
  images: ProductImage[];
  is_active: boolean;
  updated_at: string;
};

/**
 * Inverse of ProductCard's category slug scheme: "Snacks & Candy" →
 * "snacks-candy". Product ids are already URL slugs.
 */
function productHref(category: string, id: string): string {
  const slug = category
    .replace(/&/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
  return `/shop/${slug}/${id}`;
}

function toAdminProduct(row: ProductRow): AdminProduct {
  const unit = row.pack_label || row.subcategory || "";
  const images = (row.images ?? []).map((img) => img.src);
  const detail = [unit, row.brand].filter(Boolean).join(" · ");

  return {
    id: row.id,
    name: row.name,
    detail: detail || row.description,
    category: row.category,
    price: Number(row.price),
    availability: row.is_active ? "Available" : "Unavailable",
    updated: row.updated_at.slice(0, 10),
    image: images[0],
    href: productHref(row.category, row.id),
    description: row.description,
    brand: row.brand,
    unit,
    note: "",
    featured: false,
    visible: row.is_active,
    images,
  };
}

const SELECT_COLUMNS =
  "id, name, description, price, category, brand, subcategory, pack_label, images, is_active, updated_at";

/** All products the staff session can see (RLS-filtered), newest first. */
export async function getAdminProducts(): Promise<AdminProduct[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(SELECT_COLUMNS)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(toAdminProduct);
}

/** One product by id (the URL slug), or null when it doesn't exist. */
export async function getAdminProduct(
  id: string,
): Promise<AdminProduct | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(SELECT_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? toAdminProduct(data) : null;
}

/** Distinct category values present in the products table, sorted. */
export async function getAdminCategories(): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("category");
  if (error) throw error;
  return Array.from(new Set((data ?? []).map((r) => r.category))).sort();
}
