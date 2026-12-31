/** Row shape for public.wishlists with the embedded product. */
export interface WishlistItem {
  /** public.products.id (text slug) */
  product_id: string;
  created_at: string;
  /**
   * Embedded product. Null when the product no longer passes RLS
   * (deactivated products fail the `products_select_active` policy) — the
   * row itself survives because only deletion cascades.
   */
  products: WishlistProduct | null;
}

export interface WishlistProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  badge: string;
  category: string;
  /** Illustration key used by product cards when no image is set */
  art: string;
  images: { src: string; alt: string }[];
}
