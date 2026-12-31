/** DB values for public.product_requests.status (CHECK constraint). */
export const REQUEST_STATUSES = [
  "submitted",
  "under_review",
  "added_to_catalog",
  "not_planned",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const REQUEST_STATUS_LABELS: Record<RequestStatus, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  added_to_catalog: "Added to Catalog",
  not_planned: "Not Planned",
};

export interface ProductRequestRow {
  id: string;
  user_id: string;
  product_name: string;
  description: string;
  customer_email: string;
  customer_phone: string | null;
  status: RequestStatus;
  staff_notes: string | null;
  catalog_product_id: string | null;
  created_at: string;
  updated_at: string;
  /** Embedded catalog product (admin queries only); null when unlinked or the product is inactive. */
  catalog_product?:
    | {
        id: string;
        name: string;
        category: string;
        price: number;
        is_active: boolean;
      }
    | null;
}

/** public.product_request_stats view (security invoker — scoped by base RLS). */
export interface ProductRequestStats {
  total: number;
  submitted: number;
  under_review: number;
  added_to_catalog: number;
  not_planned: number;
}

/** public.product_wishlist_saves view — aggregate counts only, no PII. */
export interface WishlistSavesRow {
  product_id: string;
  product: string;
  category: string;
  saves: number;
}
