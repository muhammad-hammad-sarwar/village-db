"use client";

import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { dbStatusToUi } from "@/lib/adminOrders";
import { dbReplyState } from "@/lib/adminOrderDetails";
import OrderDetails, {
  CustomerOrder,
} from "@/app/(customer)/_components/dashboard/OrderDetails";

// Order details view for /orders/<order_number>.
// Fetches the signed-in customer's own order (RLS scopes rows via
// orders_select_own / order_items_select_own /
// order_substitutions_select_own); substitution decisions go through the
// respond_order_substitution RPC, which authorizes the order owner.
export default function OrderDetailView({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = use(params);
  const supabase = useMemo(() => createClient(), []);

  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  // Bumped after a successful RPC to refetch.
  const [refreshKey, setRefreshKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [rpcError, setRpcError] = useState("");

  // Clear stale not-found / error state when navigating to a different order
  // number. Done during render (React's "store information from previous
  // renders" pattern) so the fetch effect below stays side-effect-only.
  const [prevOrderNumber, setPrevOrderNumber] = useState(orderNumber);
  if (prevOrderNumber !== orderNumber) {
    setPrevOrderNumber(orderNumber);
    setNotFound(false);
    setLoadError(null);
  }

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data: row, error: orderError } = await supabase
        .from("orders")
        .select(
          "id, order_number, customer_name, customer_phone, customer_email, created_at, total, status",
        )
        .eq("order_number", orderNumber)
        .maybeSingle();

      if (cancelled) return;
      if (orderError) {
        setOrder(null);
        setLoadError(orderError.message);
        return;
      }
      // Zero rows = unknown order number, or not this account's order (RLS).
      if (!row) {
        setOrder(null);
        setNotFound(true);
        return;
      }

      const [itemsRes, subsRes] = await Promise.all([
        supabase
          .from("order_items")
          .select(
            "id, product_name, product_image, unit_price, quantity, available",
          )
          .eq("order_id", row.id)
          .order("created_at"),
        supabase
          .from("order_substitutions")
          .select("order_item_id, replacement_name, unit_price, response")
          .eq("order_id", row.id),
      ]);

      if (cancelled) return;
      if (itemsRes.error) {
        setOrder(null);
        setLoadError(itemsRes.error.message);
        return;
      }

      const subByItem = new Map(
        (subsRes.data ?? []).map((s) => [s.order_item_id, s] as const),
      );

      setOrder({
        ref: row.order_number,
        phone: row.customer_phone,
        email: row.customer_email ?? "",
        placedAt: row.created_at,
        total: Number(row.total),
        status: dbStatusToUi(row.status),
        lines: (itemsRes.data ?? []).map((i) => {
          const sub = subByItem.get(i.id);
          return {
            id: i.id,
            name: i.product_name,
            image: i.product_image,
            qty: Number(i.quantity),
            unitPrice: Number(i.unit_price),
            unavailable: i.available === false,
            replacement: sub
              ? {
                  name: sub.replacement_name,
                  price: Number(sub.unit_price),
                  response: dbReplyState[sub.response] ?? "Pending",
                }
              : undefined,
          };
        }),
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [orderNumber, refreshKey, supabase]);

  /** Answer a pending substitution proposal; refetch on success. */
  function respond(
    lineId: string,
    response: "accepted" | "rejected" | "deferred",
  ) {
    if (busy) return;
    setBusy(true);
    setRpcError("");
    supabase
      .rpc("respond_order_substitution", {
        p_order_number: orderNumber,
        p_order_item: lineId,
        p_response: response,
      })
      .then(({ error }) => {
        setBusy(false);
        if (error) {
          setRpcError(
            error.message || "Something went wrong. Please try again.",
          );
          return;
        }
        setRpcError("");
        setRefreshKey((k) => k + 1);
      });
  }

  return (
    <div className="space-y-6">
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-forest-deep"
      >
        <ArrowLeft className="size-4" />
        Back to orders
      </Link>

      {rpcError && (
        <p
          role="alert"
          className="rounded-card border border-maroon/30 bg-maroon/5 px-4 py-3 text-sm font-medium text-maroon"
        >
          {rpcError}
        </p>
      )}

      {order === null && !notFound && !loadError && (
        <div className="space-y-4" aria-busy="true">
          <div className="h-5 w-48 animate-pulse rounded-control bg-line/60" />
          <div className="h-40 animate-pulse rounded-card bg-line/60" />
          <div className="h-64 animate-pulse rounded-card bg-line/60" />
        </div>
      )}

      {notFound && (
        <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
          <p className="text-sm font-medium text-forest-deep">
            We couldn&apos;t find this order.
          </p>
          <p className="mt-1 text-xs text-muted">
            It may belong to a different account, or the order number is
            incorrect.
          </p>
        </div>
      )}

      {loadError && (
        <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
          <p className="text-sm font-medium text-forest-deep">
            Couldn&apos;t load this order.
          </p>
          <p className="mt-1 text-xs text-maroon">{loadError}</p>
          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="mt-4 rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
          >
            Try again
          </button>
        </div>
      )}

      {order && <OrderDetails order={order} busy={busy} onRespond={respond} />}
    </div>
  );
}
