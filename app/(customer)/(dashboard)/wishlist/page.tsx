"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { formatMoney } from "@/lib/cart";
import { fetchMyWishlistItems, toggleWishlist } from "@/lib/wishlist";
import {
  type ProductRequestRow,
} from "@/types/productRequests";
import type { WishlistItem, WishlistProduct } from "@/types/wishlist";
import RequireAuth from "@/app/_components/auth/RequireAuth";
import RequestStatusBadge from "@/app/_components/admin/RequestStatusBadge";
import Pagination from "@/app/_components/admin/Pagination";
import RequestProductModal from "../../_components/dashboard/RequestProductModal";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const REQUEST_PAGE_SIZE = 5;

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function productHref(p: Pick<WishlistProduct, "category" | "name">) {
  return `/shop/${p.category?.replace(/&/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()}/${p.name?.trim()
    .replace(/\s+/g, "-")
    .toLowerCase()}`;
}

type Tab = "saved" | "requested";

// ---------------------------------------------------------------------------

function WishlistContent() {
  const [tab, setTab] = useState<Tab>("saved");
  const [modalOpen, setModalOpen] = useState(false);

  // --- Saved products (public.wishlists joined to public.products) ---
  const [items, setItems] = useState<WishlistItem[] | null>(null);
  const [savedError, setSavedError] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchMyWishlistItems();
        if (cancelled) return;
        setItems(data);
        setSavedError(null);
      } catch (error) {
        if (cancelled) return;
        setItems(null);
        setSavedError(
          error instanceof Error ? error.message : "Couldn't load your wishlist.",
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [savedKey]);

  async function removeProduct(productId: string, label: string) {
    try {
      await toggleWishlist(productId, true);
      setItems((prev) => prev?.filter((i) => i.product_id !== productId) ?? prev);
      toast.success(`${label} removed from your wishlist`);
    } catch {
      toast.error("Couldn't remove that product. Try again.");
    }
  }

  // --- Requested products (public.product_requests, DB-side pagination) ---
  const [requests, setRequests] = useState<ProductRequestRow[] | null>(null);
  const [requestTotal, setRequestTotal] = useState<number | null>(null);
  const [requestPage, setRequestPage] = useState(1);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const from = (requestPage - 1) * REQUEST_PAGE_SIZE;
    createClient()
      .from("product_requests")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + REQUEST_PAGE_SIZE - 1)
      .then(({ data, error, count }) => {
        if (cancelled) return;
        if (error) {
          setRequests(null);
          setRequestError(error.message);
        } else {
          setRequests(data ?? []);
          setRequestTotal(count ?? 0);
          setRequestError(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [requestPage, requestKey]);

  function handleRequestSubmitted() {
    // Newest request lands first — refresh from page 1.
    setRequestPage(1);
    setRequestKey((k) => k + 1);
  }

  const requestTotalPages = Math.max(
    1,
    Math.ceil((requestTotal ?? 0) / REQUEST_PAGE_SIZE),
  );
  const requestCurrent = Math.min(requestPage, requestTotalPages);

  const tabCls = (active: boolean) =>
    `rounded-control px-4 py-2 text-sm transition ${
      active
        ? "bg-white font-medium text-forest-deep shadow-card"
        : "text-muted hover:text-ink"
    }`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-slab text-2xl font-medium text-forest-deep sm:text-3xl">
            My <span className="text-maroon">Wishlist</span>
          </h1>
          <p className="mt-1 text-sm text-muted">
            Keep your favorite products and requested items in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep"
        >
          <Plus className="size-4" /> Request a Product
        </button>
      </div>

      {/* Tabs */}
      <div className="inline-flex gap-1 rounded-card border border-line bg-cream/40 p-1">
        <button
          type="button"
          onClick={() => setTab("saved")}
          className={tabCls(tab === "saved")}
        >
          Saved Products
        </button>
        <button
          type="button"
          onClick={() => setTab("requested")}
          className={tabCls(tab === "requested")}
        >
          Requested Products
        </button>
      </div>

      {tab === "saved" ? (
        <>
          {items === null && savedError === null && (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="h-56 animate-pulse rounded-card border border-line bg-line/40"
                />
              ))}
            </div>
          )}

          {savedError && (
            <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
              <p className="text-sm text-muted">Couldn&apos;t load your wishlist.</p>
              <p className="mt-1 text-xs text-maroon">{savedError}</p>
              <button
                type="button"
                onClick={() => setSavedKey((k) => k + 1)}
                className="mt-4 cursor-pointer rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
              >
                Try again
              </button>
            </div>
          )}

          {items !== null && items.length === 0 && (
            <div className="rounded-card border border-dashed border-line bg-white py-16 text-center shadow-card">
              <p className="text-sm text-muted">No saved products yet.</p>
              <Link
                href="/shop"
                className="mt-3 inline-block text-xs font-medium text-forest-deep underline underline-offset-4 hover:text-maroon"
              >
                Browse the shop to find something you like
              </Link>
            </div>
          )}

          {items !== null && items.length > 0 && (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {items.map((item) => {
                const p = item.products;
                const label = p?.name ?? "Saved product";
                return (
                  <li
                    key={item.product_id}
                    className="overflow-hidden rounded-card border border-line bg-white shadow-card"
                  >
                    <div className="relative grid aspect-square place-items-center bg-linear-to-b from-cream/70 to-sand/40">
                      {p ? (
                        <Image
                          src={p.images[0]?.src ?? "/products/placeholder.webp"}
                          alt={p.name}
                          fill
                          sizes="200px"
                          className="object-contain p-4"
                        />
                      ) : (
                        <p className="px-6 text-center text-xs italic text-muted">
                          This product is no longer available.
                        </p>
                      )}
                      <button
                        type="button"
                        aria-label={`Remove ${label} from wishlist`}
                        onClick={() => removeProduct(item.product_id, label)}
                        className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-card transition hover:bg-blush"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="font-slab text-sm font-medium text-forest-deep">
                        {label}
                      </h3>
                      <p className="mt-1 border-b border-line pb-3 text-xs text-muted">
                        {p?.category ?? "Unavailable"}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-semibold text-forest-deep">
                          {p ? formatMoney(Math.round(p.price * 100)) : "—"}
                        </span>
                        {p ? (
                          <Link
                            href={productHref(p)}
                            className="rounded-control border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-cream/50"
                          >
                            View
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : (
        <>
          {requests === null && requestError === null && (
            <ul className="divide-y divide-line rounded-card border border-line bg-white shadow-card">
              {[0, 1, 2].map((i) => (
                <li key={i} aria-hidden="true" className="px-5 py-4">
                  <div className="h-4 w-1/3 animate-pulse rounded-control bg-line/70" />
                  <div className="mt-2 h-3 w-1/2 animate-pulse rounded-control bg-line/50" />
                </li>
              ))}
            </ul>
          )}

          {requestError && (
            <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
              <p className="text-sm text-muted">
                Couldn&apos;t load your product requests.
              </p>
              <p className="mt-1 text-xs text-maroon">{requestError}</p>
              <button
                type="button"
                onClick={() => setRequestKey((k) => k + 1)}
                className="mt-4 cursor-pointer rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
              >
                Try again
              </button>
            </div>
          )}

          {requests !== null && requests.length === 0 && (
            <p className="rounded-card border border-dashed border-line bg-white py-16 text-center text-sm text-muted">
              You haven&apos;t requested any products yet.
            </p>
          )}

          {requests !== null && requests.length > 0 && (
            <div className="space-y-4">
              <ul className="divide-y divide-line rounded-card border border-line bg-white shadow-card">
                {requests.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-forest-deep">
                        {r.product_name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted">
                        {r.description}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Requested {dateFmt.format(new Date(r.created_at))}
                      </p>
                    </div>
                    <RequestStatusBadge status={r.status} />
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                  Showing {(requestCurrent - 1) * REQUEST_PAGE_SIZE + 1}–
                  {(requestCurrent - 1) * REQUEST_PAGE_SIZE + requests.length} of{" "}
                  {requestTotal} requests
                </p>
                <Pagination
                  page={requestCurrent}
                  totalPages={requestTotalPages}
                  onChange={setRequestPage}
                />
              </div>
            </div>
          )}
        </>
      )}

      <RequestProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={handleRequestSubmitted}
      />
    </div>
  );
}

export default function WishlistPage() {
  return (
    <RequireAuth>
      <WishlistContent />
    </RequireAuth>
  );
}
