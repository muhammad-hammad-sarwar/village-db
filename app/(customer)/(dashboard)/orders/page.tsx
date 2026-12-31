"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatMoney } from "@/lib/cart";

// ---------------------------------------------------------------------------
// Row shape — matches public.orders + embedded order_items (RLS scopes rows to
// the signed-in user via orders_select_own / order_items_select_own).
// ---------------------------------------------------------------------------

interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  created_at: string;
  total: number;
  status: string;
  order_items: { quantity: number }[];
}

type KnownStatus =
  | "preparing"
  | "awaiting_response"
  | "under_review"
  | "available"
  | "ready_for_pickup"
  | "completed"
  | "cancelled"
  | "pending"
  | "confirmed";

const statusStyle: Record<KnownStatus, { label: string; cls: string }> = {
  preparing: { label: "Preparing", cls: "bg-mustard/20 text-cocoa" },
  awaiting_response: { label: "Awaiting Response", cls: "bg-maroon/10 text-maroon" },
  under_review: { label: "Under Review", cls: "bg-cream text-forest-soft" },
  available: { label: "Available", cls: "bg-cream text-forest-soft" },
  ready_for_pickup: { label: "Ready for Pickup", cls: "bg-mist text-forest-deep" },
  completed: { label: "Completed", cls: "bg-forest text-white" },
  cancelled: { label: "Cancelled", cls: "bg-line text-maroon" },
  pending: { label: "Pending", cls: "bg-line text-muted" },
  confirmed: { label: "Confirmed", cls: "bg-forest-soft/15 text-forest-deep" },
};

function StatusBadge({ status }: { status: string }) {
  // Values outside the known set still render a readable badge.
  const s = statusStyle[status as KnownStatus] ?? {
    label: status,
    cls: "bg-line text-muted",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill px-2.5 py-1 text-[11px] font-medium ${s.cls}`}
    >
      <span className="size-1 rounded-full bg-current" />
      {s.label}
    </span>
  );
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function itemCount(row: OrderRow) {
  return row.order_items.reduce((n, i) => n + i.quantity, 0);
}

function totalCents(row: OrderRow) {
  return Math.round(Number(row.total) * 100);
}

// ---------------------------------------------------------------------------

export default function OrdersPage() {
  const [rows, setRows] = useState<OrderRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Bumped by the Retry button to re-run the fetch effect.
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();
    supabase
      .from("orders")
      .select(
        "id, order_number, customer_name, created_at, total, status, order_items:order_items(quantity)",
      )
      .order("created_at", { ascending: false })
      .then(({ data, error: queryError }) => {
        if (cancelled) return;
        if (queryError) {
          setRows(null);
          setError(queryError.message);
        } else {
          setRows(data ?? []);
          setError(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const retry = () => setRefreshKey((k) => k + 1);

  const loading = rows === null && error === null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-slab text-2xl font-medium text-forest-deep sm:text-3xl">
          My <span className="text-maroon">Orders</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Keep track of your previous and current pickup orders.
        </p>
      </div>

      {/* Orders table */}
      <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-180 text-left text-sm">
            <thead className="bg-paper text-[11px] uppercase tracking-wider text-muted">
              <tr>
                {["Order ID", "Customer", "Order Date", "Items", "Total", "Status"].map(
                  (h) => (
                    <th key={h} className="px-5 py-4 font-medium">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {loading &&
                [0, 1, 2].map((i) => (
                  <tr key={i} className="border-t border-line/60">
                    <td colSpan={6} className="px-5 py-5">
                      <div className="h-4 w-full animate-pulse rounded-control bg-line/70" />
                    </td>
                  </tr>
                ))}

              {!loading && error && (
                <tr className="border-t border-line/60">
                  <td colSpan={6} className="px-5 py-10 text-center">
                    <p className="text-sm text-muted">
                      Couldn&apos;t load your orders.
                    </p>
                    <p className="mt-1 text-xs text-maroon">{error}</p>
                    <button
                      onClick={retry}
                      className="mt-4 rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
                    >
                      Try again
                    </button>
                  </td>
                </tr>
              )}

              {!loading && !error && rows?.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted">
                    No orders yet — your orders will appear here after checkout.
                  </td>
                </tr>
              )}

              {!loading &&
                !error &&
                rows?.map((o) => (
                  <tr key={o.id} className="border-t border-line/60">
                    <td className="px-5 py-4">
                      <Link
                        href={`/orders/${o.order_number}`}
                        className="font-semibold text-forest-deep underline-offset-4 hover:underline"
                      >
                        {o.order_number}
                      </Link>
                    </td>
                    <td className="px-5 py-4">{o.customer_name || "—"}</td>
                    <td className="px-5 py-4">{dateFmt.format(new Date(o.created_at))}</td>
                    <td className="px-5 py-4">
                      {(() => {
                        const n = itemCount(o);
                        return `${n} ${n === 1 ? "item" : "items"}`;
                      })()}
                    </td>
                    <td className="px-5 py-4 font-semibold text-forest-deep">
                      {formatMoney(totalCents(o))}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={o.status} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
