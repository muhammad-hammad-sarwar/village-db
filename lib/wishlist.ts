import { createClient } from "@/lib/supabase/client";
import type { WishlistItem } from "@/types/wishlist";

/** All of the current user's saved product ids (RLS scopes rows to auth.uid()). */
export async function fetchMyWishlistProductIds(): Promise<string[]> {
  const { data, error } = await createClient()
    .from("wishlists")
    .select("product_id");
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => row.product_id);
}

/** The user's saved products with embedded catalog data, newest first. */
export async function fetchMyWishlistItems(): Promise<WishlistItem[]> {
  const { data, error } = await createClient()
    .from("wishlists")
    .select(
      "product_id, created_at, products!wishlists_product_id_fkey(id, name, description, price, badge, category, art, images)",
    )
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  // PostgREST returns embedded relations as arrays even for one-to-many
  // joins, so unwrap the first element (or null when the product no longer
  // passes RLS and the embed is empty). Unavailable products are dropped
  // entirely: the `products_select_active` policy hides `is_active = false`
  // rows from customer reads, so their embed comes back empty.
  return (data ?? [])
    .map((row) => ({
      product_id: row.product_id,
      created_at: row.created_at,
      products: row.products?.[0] ?? null,
    }))
    .filter((item) => item.products !== null);
}

/**
 * Add or remove a product from the user's wishlist.
 * Duplicate inserts are absorbed by the (user_id, product_id) unique
 * constraint via `ignoreDuplicates`; delete is row-scoped by RLS.
 */
export async function toggleWishlist(
  productId: string,
  isInWishlist: boolean,
): Promise<"added" | "removed"> {
  if (isInWishlist) {
    const { error } = await createClient()
      .from("wishlists")
      .delete()
      .eq("product_id", productId);
    if (error) throw new Error(error.message);
    return "removed";
  }

  const { error } = await createClient().from("wishlists").upsert(
    { product_id: productId },
    {
      onConflict: "user_id,product_id",
      ignoreDuplicates: true,
    },
  );
  if (error) throw new Error(error.message);
  return "added";
}
