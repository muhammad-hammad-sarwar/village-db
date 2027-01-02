"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { safeSearchQuery } from "@/lib/productRequests";
import { formatMoney } from "@/lib/cart";
import FilterSelect from "@/app/_components/admin/FilterSelect";
import Pagination from "@/app/_components/admin/Pagination";
import RequestStatusBadge from "@/app/_components/admin/RequestStatusBadge";
import StatCard from "@/app/_components/admin/StatCard";
import BulkRequestsManager from "@/app/_components/admin/BulkRequestsManager";
import {
  REQUEST_STATUS_LABELS,
  type ProductRequestRow,
  type ProductRequestStats,
  type RequestStatus,
  type WishlistSavesRow,
} from "@/types/productRequests";

type Tab = "requests" | "wishlist" | "bulk";

const longDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Admin-controlled fields only (column-level grants match this exactly). */
type RequestPatch = Partial<
  Pick<ProductRequestRow, "status" | "staff_notes" | "catalog_product_id">
>;

/** The three manual status transitions (submitted is assigned by the DB on insert). */
const STATUS_ACTIONS: {
  value: Exclude<RequestStatus, "submitted">;
  label: string;
  className: string;
}[] = [
  {
    value: "added_to_catalog",
    label: "Mark Added to Catalog",
    className: "bg-forest-deep text-white hover:bg-forest",
  },
  {
    value: "under_review",
    label: "Mark Under Review",
    className: "border border-line bg-white text-forest-deep hover:bg-paper",
  },
  {
    value: "not_planned",
    label: "Not Currently Planned",
    className: "border border-maroon/40 bg-white text-maroon hover:bg-maroon/5",
  },
];

const PAGE_SIZES = [10, 20, 50];

function productHref(p: { category: string; name: string }) {
  return `/shop/${p.category
    ?.replace(/&/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()}/${p.name?.trim().replace(/\s+/g, "-").toLowerCase()}`;
}

export default function RequestsManager() {
  // --- rows / filtering / pagination (all PostgREST-side) ---
  const [rows, setRows] = useState<ProductRequestRow[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [rowError, setRowError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  // --- statistics (aggregate view, DB-side) ---
  const [stats, setStats] = useState<ProductRequestStats | null>(null);

  // --- detail panel ---
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [saving, setSaving] = useState(false);

  // --- catalogue association picker ---
  const [productQuery, setProductQuery] = useState("");
  const [productResults, setProductResults] = useState<
    { id: string; name: string; category: string; price: number }[] | null
  >(null);

  // --- "Customer Saved Wishlist" tab (aggregate view, no PII) ---
  const [tab, setTab] = useState<Tab>("requests");
  const [saves, setSaves] = useState<WishlistSavesRow[] | null>(null);
  const [savesError, setSavesError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();

    const q = safeSearchQuery(query);
    let request = supabase
      .from("product_requests")
      .select(
        "*, catalog_product:products(id, name, category, price, is_active)",
        {
          count: "exact",
        },
      )
      .order("created_at", { ascending: false });

    // The sanitizer allowlists letters/digits/space/@/. — safe to embed in
    // a PostgREST filter expression.
    if (q) {
      request = request.or(
        `product_name.ilike.%${q}%,customer_email.ilike.%${q}%`,
      );
    }
    if (status !== "all") {
      request = request.eq("status", status as RequestStatus);
    }

    request
      .range((page - 1) * pageSize, (page - 1) * pageSize + pageSize - 1)
      .then(({ data, error, count }) => {
        if (cancelled) return;
        if (error) {
          setRows(null);
          setRowError(error.message);
        } else {
          setRows(data ?? []);
          setTotal(count ?? 0);
          setRowError(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query, status, pageSize, page, refreshKey]);

  const loadStats = useCallback(() => {
    createClient()
      .from("product_request_stats")
      .select("*")
      .then(({ data, error }) => {
        if (error) {
          setStats(null);
          toast.error("Couldn't load request statistics.");
          return;
        }
        const row = (data ?? [])[0];
        if (row) {
          setStats({
            total: Number(row.total ?? 0),
            submitted: Number(row.submitted ?? 0),
            under_review: Number(row.under_review ?? 0),
            added_to_catalog: Number(row.added_to_catalog ?? 0),
            not_planned: Number(row.not_planned ?? 0),
          });
        } else {
          setStats({
            total: 0,
            submitted: 0,
            under_review: 0,
            added_to_catalog: 0,
            not_planned: 0,
          });
        }
      });
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats, refreshKey]);

  useEffect(() => {
    if (tab !== "wishlist") return;
    let cancelled = false;
    createClient()
      .from("product_wishlist_saves")
      .select("product_id, product, category, saves")
      .order("saves", { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setSaves(null);
          setSavesError(error.message);
        } else {
          setSaves(data ?? []);
          setSavesError(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [tab]);

  // Catalogue product search (active products only, per products RLS).
  // Short queries simply don't search; whether results are shown is derived
  // at render time, so no state write is needed for the short-query case.
  useEffect(() => {
    const clean = productQuery.trim();
    if (clean.length < 2) return;
    const timer = setTimeout(() => {
      createClient()
        .from("products")
        .select("id, name, category, price")
        .ilike("name", `%${clean.replace(/[%_]/g, "")}%`)
        .order("name")
        .limit(5)
        .then(({ data }) => setProductResults(data ?? []));
    }, 300);
    return () => clearTimeout(timer);
  }, [productQuery]);

  const selected = rows?.find((r) => r.id === selectedId) ?? null;

  // Keep the notes draft + catalogue picker in sync when a different request
  // is selected (or the row's staff_notes change after a save). Done during
  // render — React's "store information from previous renders" pattern — so
  // the sync never runs as a post-commit effect.
  const [prevSelection, setPrevSelection] = useState({
    id: selectedId,
    notes: selected?.staff_notes,
  });
  if (
    prevSelection.id !== selectedId ||
    prevSelection.notes !== selected?.staff_notes
  ) {
    setPrevSelection({ id: selectedId, notes: selected?.staff_notes });
    setNotesDraft(selected?.staff_notes ?? "");
    setProductQuery("");
    setProductResults(null);
  }

  // Results only mean anything once the query is long enough to search.
  const productSearchResults =
    productQuery.trim().length >= 2 ? productResults : null;

  /**
   * Persist one admin-controlled field, then refresh the selected row's data
   * (including the catalog embed), the table page, and the statistics.
   */
  const patchRequest = useCallback(
    async (id: string, patch: RequestPatch, successMessage: string) => {
      setSaving(true);
      const supabase = createClient();
      const { error } = await supabase
        .from("product_requests")
        .update(patch)
        .eq("id", id);
      setSaving(false);

      if (error) {
        toast.error(
          error.message === "JWT session is expired"
            ? "Your session expired. Sign in again."
            : `Update failed: ${error.message}`,
        );
        return;
      }

      // Re-read the row so the catalogue embed + updated_at stay accurate.
      const { data } = await supabase
        .from("product_requests")
        .select(
          "*, catalog_product:products(id, name, category, price, is_active)",
        )
        .eq("id", id)
        .maybeSingle();
      if (data) {
        setRows((prev) =>
          prev
            ? prev.map((r) => (r.id === id ? (data as ProductRequestRow) : r))
            : prev,
        );
      }
      setRefreshKey((k) => k + 1);
      loadStats();
      toast.success(successMessage);
    },
    [loadStats],
  );

  const totalPages = Math.max(1, Math.ceil((total ?? 0) / pageSize));
  const current = Math.min(page, totalPages);

  return (
    <>
      <section
        aria-label="Request statistics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        <StatCard
          label="Total Requests"
          value={stats ? stats.total : "—"}
          note="All time"
        />
        <StatCard
          label="Submitted"
          value={stats ? stats.submitted : "—"}
          note="Awaiting review"
        />
        <StatCard
          label="Under Review"
          value={stats ? stats.under_review : "—"}
          note="Being evaluated"
        />
        <StatCard
          label="Added to Catalog"
          value={stats ? stats.added_to_catalog : "—"}
          note="Now available"
        />
        <StatCard
          label="Not Planned"
          value={stats ? stats.not_planned : "—"}
          note="Declined requests"
        />
      </section>

      <div
        role="tablist"
        aria-label="Request views"
        className="inline-flex gap-1 rounded-card border border-line bg-cream/60 p-1.5"
      >
        {(
          [
            ["requests", "Requested Products"],
            ["wishlist", "Customer Saved Wishlist"],
            ["bulk", "Bulk Orders"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={`cursor-pointer rounded-control px-4 py-2 text-[13px] font-medium transition ${
              tab === value
                ? "bg-white text-forest-deep shadow-card"
                : "text-muted hover:text-forest-deep"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "bulk" ? (
        <BulkRequestsManager />
      ) : tab === "requests" ? (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
          <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
            <div className="flex flex-wrap items-center gap-3 bg-cream/40 p-4">
              <label className="relative min-w-52 flex-1">
                <span className="sr-only">Search product requests</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by product name or customer email…"
                  className="w-full rounded-control border border-line bg-white py-2.5 pr-4 pl-10 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10"
                />
              </label>

              <FilterSelect
                label="Request status"
                value={status}
                onChange={(v) => {
                  setStatus(v);
                  setPage(1);
                }}
              >
                <option value="all">All Statuses</option>
                {(Object.keys(REQUEST_STATUS_LABELS) as RequestStatus[]).map(
                  (s) => (
                    <option key={s} value={s}>
                      {REQUEST_STATUS_LABELS[s]}
                    </option>
                  ),
                )}
              </FilterSelect>

              <FilterSelect
                label="Rows per page"
                value={String(pageSize)}
                onChange={(v) => {
                  setPageSize(Number(v));
                  setPage(1);
                }}
              >
                {PAGE_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n} / page
                  </option>
                ))}
              </FilterSelect>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[64rem] text-left text-[13px]">
                <thead>
                  <tr className="border-y border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                    <th className="px-5 py-3.5 font-semibold">Product</th>
                    <th className="px-5 py-3.5 font-semibold">Description</th>
                    <th className="px-5 py-3.5 font-semibold">
                      Customer Email
                    </th>
                    <th className="px-5 py-3.5 font-semibold">Phone</th>
                    <th className="px-5 py-3.5 font-semibold">Requested On</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold">Staff Notes</th>
                    <th className="px-5 py-3.5 font-semibold">Catalog</th>
                    <th className="px-5 py-3.5">
                      <span className="sr-only">View</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows === null &&
                    rowError === null &&
                    [0, 1, 2].map((i) => (
                      <tr key={i} aria-hidden="true">
                        <td colSpan={9} className="px-5 py-4">
                          <div className="h-4 w-full animate-pulse rounded-control bg-line/70" />
                        </td>
                      </tr>
                    ))}

                  {rowError && (
                    <tr>
                      <td colSpan={9} className="px-5 py-10 text-center">
                        <p className="text-sm text-muted">
                          Couldn&apos;t load requests.
                        </p>
                        <p className="mt-1 text-xs text-maroon">{rowError}</p>
                        <button
                          type="button"
                          onClick={() => setRefreshKey((k) => k + 1)}
                          className="mt-4 cursor-pointer rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
                        >
                          Try again
                        </button>
                      </td>
                    </tr>
                  )}

                  {rows !== null && !rowError && rows.length === 0 && (
                    <tr>
                      <td
                        colSpan={9}
                        className="px-5 py-12 text-center text-muted"
                      >
                        No requests match your filters.
                      </td>
                    </tr>
                  )}

                  {rows !== null &&
                    !rowError &&
                    rows.map((r) => (
                      <tr
                        key={r.id}
                        onClick={() => setSelectedId(r.id)}
                        className={`cursor-pointer transition hover:bg-paper ${
                          r.id === selectedId ? "bg-cream/60" : ""
                        }`}
                      >
                        <td className="px-5 py-4 font-semibold text-forest-deep">
                          {r.product_name}
                        </td>
                        <td className="px-5 py-4 text-ink">
                          <span className="line-clamp-2 max-w-56 block text-xs text-muted">
                            {r.description}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-ink">
                          {r.customer_email}
                        </td>
                        <td className="px-5 py-4 text-ink">
                          {r.customer_phone || "—"}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-ink">
                          {longDate.format(new Date(r.created_at))}
                        </td>
                        <td className="px-5 py-4">
                          <RequestStatusBadge status={r.status} />
                        </td>
                        <td className="px-5 py-4 text-ink">
                          {r.staff_notes ? (
                            <span className="flex items-center gap-1.5 text-xs text-muted">
                              <span className="size-1.5 shrink-0 rounded-full bg-forest-soft" />
                              <span className="line-clamp-1 max-w-40">
                                {r.staff_notes}
                              </span>
                            </span>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-5 py-4 text-ink">
                          {r.catalog_product_id ? (
                            r.catalog_product ? (
                              <Link
                                href={productHref(r.catalog_product)}
                                className="text-xs font-medium text-forest-deep underline-offset-2 hover:underline"
                              >
                                {r.catalog_product.name}
                              </Link>
                            ) : (
                              <span className="text-xs text-muted">
                                {r.catalog_product_id} (inactive)
                              </span>
                            )
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            aria-label={`View request for ${r.product_name}`}
                            onClick={() => setSelectedId(r.id)}
                            className="cursor-pointer rounded-control p-1.5 text-muted transition hover:bg-cream hover:text-forest-deep"
                          >
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
              <p className="text-xs text-muted">
                {total === 0
                  ? "Showing 0 requests"
                  : `Showing ${(current - 1) * pageSize + 1}–${
                      (current - 1) * pageSize + (rows?.length ?? 0)
                    } of ${total ?? 0} requests`}
              </p>
              <Pagination
                page={current}
                totalPages={totalPages}
                onChange={setPage}
              />
            </div>
          </section>

          <aside className="rounded-card border border-line bg-white p-6 shadow-card">
            <h2 className="font-slab text-base font-semibold text-forest-deep">
              Request Details
            </h2>

            {selected ? (
              <>
                <p className="mt-2 text-xs text-muted">
                  Selected: {selected.product_name}
                </p>

                <dl className="mt-4 divide-y divide-line text-[13px]">
                  {[
                    ["Product", selected.product_name],
                    ["Description", selected.description],
                    ["Customer", selected.customer_email],
                    ["Phone", selected.customer_phone ?? "—"],
                    [
                      "Requested",
                      longDate.format(new Date(selected.created_at)),
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between gap-6 py-3"
                    >
                      <dt className="text-muted">{label}</dt>
                      <dd className="min-w-0 text-right font-medium text-forest-deep">
                        {value}
                      </dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-6 py-3">
                    <dt className="text-muted">Status</dt>
                    <dd>
                      <RequestStatusBadge status={selected.status} />
                    </dd>
                  </div>
                </dl>

                {/* Catalogue association */}
                <div className="mt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Catalogue Product
                  </p>
                  {selected.catalog_product_id ? (
                    <div className="mt-2 flex items-center justify-between gap-3 rounded-control border border-line bg-cream/40 px-3 py-2.5">
                      <div className="min-w-0 text-xs">
                        <p className="font-medium text-forest-deep">
                          {selected.catalog_product?.name ??
                            selected.catalog_product_id}
                        </p>
                        {selected.catalog_product && (
                          <p className="text-muted">
                            {selected.catalog_product.category} ·{" "}
                            {formatMoney(
                              Math.round(selected.catalog_product.price * 100),
                            )}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          patchRequest(
                            selected.id,
                            { catalog_product_id: null },
                            "Catalog association cleared",
                          )
                        }
                        className="cursor-pointer rounded-control p-1.5 text-muted transition hover:bg-white hover:text-maroon disabled:cursor-wait disabled:opacity-40"
                        aria-label="Clear catalogue association"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={productQuery}
                          onChange={(e) => setProductQuery(e.target.value)}
                          placeholder="Search catalogue products…"
                          className="w-full rounded-control border border-line bg-white py-2 pr-3 pl-9 text-xs text-ink outline-none transition placeholder:text-muted/60 focus:border-forest focus:ring-2 focus:ring-forest/10"
                        />
                      </div>
                      {productSearchResults !== null &&
                        productSearchResults.length === 0 && (
                          <p className="mt-2 text-xs text-muted">
                            No catalogue products match.
                          </p>
                        )}
                      {productSearchResults !== null &&
                        productSearchResults.length > 0 && (
                          <ul className="mt-2 divide-y divide-line rounded-control border border-line bg-white">
                            {productSearchResults.map((p) => (
                              <li key={p.id}>
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={() => {
                                    setProductQuery("");
                                    setProductResults(null);
                                    patchRequest(
                                      selected.id,
                                      { catalog_product_id: p.id },
                                      `Linked to ${p.name}`,
                                    );
                                  }}
                                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-left transition hover:bg-cream/60 disabled:cursor-wait disabled:opacity-50"
                                >
                                  <span className="text-xs font-medium text-forest-deep">
                                    {p.name}
                                  </span>
                                  <span className="text-[11px] text-muted">
                                    {p.category}
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      <p className="mt-2 text-[11px] text-muted">
                        Link only when the product is actually in the catalogue.
                      </p>
                    </div>
                  )}
                </div>

                <label
                  htmlFor="staff-notes"
                  className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Staff Notes
                </label>
                <textarea
                  id="staff-notes"
                  rows={4}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add a note for your team…"
                  className="mt-2 w-full resize-none rounded-control border border-line bg-white px-4 py-3 text-[13px] text-ink outline-none transition placeholder:text-muted/60 focus:border-forest focus:ring-2 focus:ring-forest/10"
                />
                <div className="mt-3">
                  <button
                    type="button"
                    disabled={
                      saving || notesDraft === (selected.staff_notes ?? "")
                    }
                    onClick={() =>
                      patchRequest(
                        selected.id,
                        { staff_notes: notesDraft.trim() || null },
                        "Staff notes saved",
                      )
                    }
                    className="cursor-pointer rounded-control border border-line bg-white px-4 py-2 text-xs font-semibold text-forest-deep transition hover:bg-cream/60 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Save Notes
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {STATUS_ACTIONS.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      disabled={saving || selected.status === b.value}
                      onClick={() =>
                        patchRequest(
                          selected.id,
                          { status: b.value },
                          `Marked ${REQUEST_STATUS_LABELS[b.value].toLowerCase()}`,
                        )
                      }
                      className={`cursor-pointer rounded-control px-4 py-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${b.className}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-muted">
                Select a request to see its details.
              </p>
            )}
          </aside>
        </div>
      ) : (
        <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
          {saves === null ? (
            savesError ? (
              <div className="p-10 text-center">
                <p className="text-sm text-muted">
                  Couldn&apos;t load wishlist analytics.
                </p>
                <p className="mt-1 text-xs text-maroon">{savesError}</p>
              </div>
            ) : (
              <div className="space-y-3 p-6" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-4 w-2/3 animate-pulse rounded-control bg-line/70"
                  />
                ))}
              </div>
            )
          ) : saves.length === 0 ? (
            <p className="p-10 text-center text-sm text-muted">
              No saved products yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                    <th className="px-5 py-3.5 font-semibold">Product</th>
                    <th className="px-5 py-3.5 font-semibold">Category</th>
                    <th className="px-5 py-3.5 text-right font-semibold">
                      Customers Saved
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {saves.map((w) => (
                    <tr
                      key={w.product_id}
                      className="transition hover:bg-paper"
                    >
                      <td className="px-5 py-4 font-semibold text-forest-deep">
                        {w.product}
                      </td>
                      <td className="px-5 py-4 text-ink">{w.category}</td>
                      <td className="px-5 py-4 text-right font-semibold text-forest-deep">
                        {w.saves}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </>
  );
}
