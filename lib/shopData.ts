import "server-only";

import { createClient } from "@/lib/supabase/server";
import type {
  Brand,
  Category,
  FacetKey,
  PackType,
  Product,
  ProductArt,
  ProductDetail,
  ProductImage,
  ProductSeo,
  ProductType,
  Subcategory,
} from "@/types/product";
import type { SortValue } from "@/app/_components/common/SortSelect";
import {
  emptyFilters,
  type Filters,
} from "@/app/_components/shop/filters";

/**
 * URL key of a department page → the actual `category` value stored in
 * public.products. Do NOT assume the slugs match the DB values.
 */
export const DEPARTMENT_CATEGORY: Record<string, string> = {
  "snacks-candy": "Snacks & Candy",
  groceries: "Groceries",
  "personal-care": "Personal Care",
  "baby-essentials": "Baby Essentials",
  "fresh-deli": "Fresh Deli",
  chocolates: "Chocolates",
  drinks: "Drinks",
  "fresh-food": "Fresh Food",
};

/**
 * Special case for the product-URL category slug → DB value mapping: the `&`
 * in "Snacks & Candy" is stripped when ProductCard slugifies the category,
 * so the reverse mapping cannot be pure title-casing.
 */
const CATEGORY_SLUG_REVERSE: Record<string, string> = {
  "snacks-candy": "Snacks & Candy",
};

/** Inverse of ProductCard's category slugification: slug → DB value. */
function categoryValueFromSlug(slug: string): string {
  return (
    CATEGORY_SLUG_REVERSE[slug] ??
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  );
}

/** Inverse of ProductCard's product slugification: slug → product name. */
function productNameFromSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/**
 * Looks up one active product by its URL slugs (category + kebab-cased
 * product name), the exact scheme ProductCard uses for product links.
 * Returns null when nothing matches or the fetch fails (logged) — callers
 * render their not-found / empty state.
 */
export async function fetchProductBySlugs(
  categorySlug: string,
  productSlug: string,
): Promise<Product | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("category", categoryValueFromSlug(categorySlug))
      // The URL slug is the kebab-cased name; match case-insensitively so
      // DB names with a different casing still resolve.
      .ilike("name", productNameFromSlug(productSlug))
      .limit(1);
    if (error) throw error;

    const row = data?.[0] as ProductRow | undefined;
    return row ? toProduct(row) : null;
  } catch (err) {
    console.error("[shopData] fetchProductBySlugs failed:", err);
    return null;
  }
}

/**
 * "You Might Also Like" for a product page: other active products in the
 * same category. (The old static scorer weighted same-category above all
 * else, so a plain category lookup keeps the same spirit.) Deterministic:
 * ordered by id, capped at `limit`.
 */
export async function fetchRelatedForProduct(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("category", product.category)
      .neq("id", product.id)
      .order("id", { ascending: true })
      .limit(limit);
    if (error) throw error;
    return (data ?? []).map(toProduct);
  } catch (err) {
    console.error("[shopData] fetchRelatedForProduct failed:", err);
    return [];
  }
}

/** URL facet key → Postgres column on public.products. */
const FACET_COLUMN: Record<FacetKey, string> = {
  category: "category",
  brand: "brand",
  type: "type",
  subcategory: "subcategory",
  packType: "pack_type",
};

/**
 * URL sortBy value → primary ORDER BY. `id ASC` is always appended as a
 * secondary key so pagination stays stable when prices/names tie.
 */
const SORT_ORDER: Record<SortValue, { column: string; ascending: boolean }> = {
  featured: { column: "id", ascending: true },
  "price-asc": { column: "price", ascending: true },
  "price-desc": { column: "price", ascending: false },
  name: { column: "name", ascending: true },
};

/** public.products row shape (snake_case columns, JSONB objects). */
export interface ProductRow {
  id: string;
  name: string;
  description: string;
  price: number;
  badge: string;
  category: string;
  brand: string;
  type: string;
  art: string;
  subcategory: string | null;
  pack_type: string | null;
  images: ProductImage[];
  pack_label: string | null;
  tagline: string | null;
  long_description: string | null;
  details: ProductDetail[];
  seo: ProductSeo;
}

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    badge: row.badge,
    category: row.category as Category,
    brand: row.brand as Brand,
    type: row.type as ProductType,
    art: row.art as ProductArt,
    subcategory: row.subcategory ? (row.subcategory as Subcategory) : undefined,
    packType: row.pack_type ? (row.pack_type as PackType) : undefined,
    images: row.images ?? [],
    packLabel: row.pack_label ?? undefined,
    tagline: row.tagline ?? undefined,
    longDescription: row.long_description ?? undefined,
    details: row.details ?? [],
    seo: row.seo ?? {},
  };
}

/**
 * Converts Next's async `searchParams` (Record with string | string[] values)
 * into URLSearchParams so the existing lib/urlParams parsers can be reused.
 */
export function toUrlSearchParams(
  sp: Record<string, string | string[] | undefined>,
): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(sp)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const v of value) params.append(key, v);
    } else {
      params.set(key, value);
    }
  }
  return params;
}

/**
 * Builds the `?query` portion of the canonical URL for a clamped page,
 * preserving every other existing search param. Matches the client URL
 * convention: `page` is only written when > 1.
 */
export function canonicalPageHref(
  sp: Record<string, string | string[] | undefined>,
  safePage: number,
): string {
  const params = toUrlSearchParams(sp);
  if (safePage > 1) {
    params.set("page", String(safePage));
  } else {
    params.delete("page");
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

/**
 * Applies the shared WHERE + ORDER BY (filters, price range, sort with a
 * stable secondary key) to a products query. Callers add `.range()`.
 *
 * The builder is wrapped in a plain object: the PostgREST builder is
 * thenable, so returning (and `await`ing) it directly would unwrap it into
 * the response type — and at runtime that would even *execute* the base
 * query without the caller's `.range()`. The object wrapper stops both.
 */
async function buildQuery(category: string | undefined, filters: Filters, sort: SortValue) {
  const supabase = await createClient();
  const order = SORT_ORDER[sort];

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .eq("is_active", true)
    .order(order.column, { ascending: order.ascending })
    .order("id", { ascending: true });

  if (category) {
    query = query.eq("category", category);
  }

  for (const key of Object.keys(FACET_COLUMN) as FacetKey[]) {
    const values = filters.selected[key];
    if (!values || values.length === 0) continue;
    const column = FACET_COLUMN[key];
    // Single value → eq; multiple → in (comma multi-select semantics kept).
    query =
      values.length === 1 ? query.eq(column, values[0]) : query.in(column, values);
  }

  // Mirror the client-side price semantics: empty string = no restriction.
  const min = Number(filters.min);
  if (filters.min !== "" && Number.isFinite(min) && min > 0) {
    query = query.gte("price", min);
  }
  const max = Number(filters.max);
  if (filters.max !== "" && Number.isFinite(max) && max > 0) {
    query = query.lte("price", max);
  }

  return { query };
}

export interface ProductPageResult {
  products: Product[];
  /** Total matching rows AFTER filters (all pages), from the count header. */
  totalCount: number;
  /** The page actually fetched: the requested page clamped to the last valid one. */
  safePage: number;
}

/**
 * Fetches one page of products from public.products, with all URL filters,
 * sorting and pagination executed in PostgreSQL. On failure the error is
 * logged and an empty catalogue is returned (the pages render their existing
 * empty state — no static fallback by design).
 */
export async function fetchProductPage(opts: {
  category?: string;
  filters: Filters;
  sort: SortValue;
  page: number;
  pageSize: number;
}): Promise<ProductPageResult> {
  const requestedPage = Math.max(1, Math.round(opts.page) || 1);
  try {
    const run = async (pg: number) => {
      const { query } = await buildQuery(
        opts.category,
        opts.filters,
        opts.sort,
      );
      return query.range((pg - 1) * opts.pageSize, pg * opts.pageSize - 1);
    };

    const first = await run(requestedPage);
    if (first.error) throw first.error;

    const totalCount = first.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalCount / opts.pageSize));
    const safePage = Math.min(requestedPage, totalPages);

    // Out-of-range page: re-fetch the last valid page so the slice always
    // matches the clamped page.
    const result = safePage === requestedPage ? first : await run(safePage);
    if (result.error) throw result.error;

    return {
      products: (result.data ?? []).map(toProduct),
      totalCount,
      safePage,
    };
  } catch (err) {
    console.error("[shopData] fetchProductPage failed:", err);
    return { products: [], totalCount: 0, safePage: 1 };
  }
}

export interface FacetCounts {
  /** Option value → number of matching active products, per show-count group. */
  counts: Record<string, number>;
  /** Total active products in scope (feeds the "All" tab count). */
  total: number;
}

/**
 * Catalogue-wide option counts for a single show-count facet group, computed
 * in the database and intentionally independent of the currently selected
 * filters (matches the previous static-UI behaviour).
 *
 * LIMITATION: counts are tallied from the rows of one un-ranged select. If
 * the PostgREST/Supabase instance enforces a max-rows response limit, values
 * beyond that limit are truncated and the option counts become undercounts
 * (the count header `total` and the paged products are unaffected).
 */
export async function fetchFacetCounts(opts: {
  category?: string;
  facetKey: FacetKey;
}): Promise<FacetCounts> {
  const column = FACET_COLUMN[opts.facetKey];
  const empty: FacetCounts = { counts: {}, total: 0 };
  try {
    const supabase = await createClient();
    let query = supabase
      .from("products")
      .select(column, { count: "exact" })
      .eq("is_active", true);
    if (opts.category) {
      query = query.eq("category", opts.category);
    }

    const { data, count, error } = await query;
    if (error) throw error;

    const counts: Record<string, number> = {};
    for (const row of data ?? []) {
      // Single-column select: one row per matching product; subcategory /
      // pack_type may be null (no such option exists — skip).
      const value = (row as unknown as Record<string, unknown>)[column];
      if (typeof value === "string" && value !== "") {
        counts[value] = (counts[value] ?? 0) + 1;
      }
    }
    return { counts, total: count ?? 0 };
  } catch (err) {
    console.error("[shopData] fetchFacetCounts failed:", err);
    return empty;
  }
}

/**
 * A small unfiltered, unpaged selection for the /shop related-products
 * section — independent of the catalogue page or selected filters.
 */
export async function fetchRelatedProducts(limit = 4): Promise<Product[]> {
  const result = await fetchProductPage({
    filters: emptyFilters,
    sort: "featured",
    page: 1,
    pageSize: limit,
  });
  return result.products;
}

/**
 * The homepage "Popular Picks" selection: the same small deterministic
 * unfiltered slice of active products (replaces the static
 * lib/products `getPopularProducts`).
 */
export async function fetchPopularProducts(limit = 4): Promise<Product[]> {
  return fetchRelatedProducts(limit);
}

/** One active product by id (ids are the URL slugs). */
export async function fetchProductById(id: string): Promise<Product | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return data ? toProduct(data as ProductRow) : undefined;
}

/** Other active products in the same category. */
export async function fetchSimilarProducts(product: Product, limit = 4): Promise<Product[]> {
  const { products } = await fetchProductPage({
    category: product.category,
    filters: emptyFilters,
    sort: "featured",
    page: 1,
    pageSize: limit + 1,
  });
  return products.filter((p) => p.id !== product.id).slice(0, limit);
}
