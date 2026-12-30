"use client";

import { ArrowRight, Check, Clock, X } from "lucide-react";
import { formatMoney } from "@/lib/cart";
import type { ReplyState } from "@/lib/adminOrderDetails";
import { pickupStatus, type PickupOrderStatus } from "@/lib/adminOrders";

// ---------------------------------------------------------------------------
// Real-data order detail. Data is fetched by OrderDetailView (browser client,
// RLS scopes rows to the signed-in user); this component is presentational.
// Money flows in as dollar amounts (orders store numeric(10,2)) and is
// rendered through the cents-based formatMoney convention.
// ---------------------------------------------------------------------------

export interface Replacement {
  name: string;
  /** Dollars (order_substitutions.unit_price numeric(10,2)) */
  price: number;
  response: ReplyState;
}

export interface OrderLine {
  /** order_items.id — respond_order_substitution keys on it */
  id: string;
  name: string;
  /** Snapshot of products.images -> 0, set at checkout; may be null */
  image: string | null;
  qty: number;
  /** Dollars */
  unitPrice: number;
  unavailable: boolean;
  replacement?: Replacement;
}

export interface CustomerOrder {
  ref: string;
  phone: string;
  email: string;
  /** ISO timestamp */
  placedAt: string;
  /** Dollars */
  total: number;
  status: PickupOrderStatus;
  lines: OrderLine[];
}

const card = "rounded-card border border-line bg-white shadow-card";
const cents = (dollars: number) => Math.round(dollars * 100);

const statusStyle: Record<PickupOrderStatus, { label: string; cls: string }> = {
  New: { label: "Pending", cls: "bg-line text-muted" },
  "Under Review": { label: "Under Review", cls: "bg-cream text-forest-soft" },
  "Awaiting Response": {
    label: "Awaiting Response",
    cls: "bg-maroon/10 text-maroon",
  },
  Preparing: { label: "Preparing", cls: "bg-mustard/20 text-cocoa" },
  "Ready for Pickup": {
    label: "Ready for Pickup",
    cls: "bg-mist text-forest-deep",
  },
  Completed: { label: "Completed", cls: "bg-forest text-white" },
  Cancelled: { label: "Cancelled", cls: "bg-line text-maroon" },
};

const steps = [
  "New",
  "Under Review",
  "Preparing",
  "Ready for Pickup",
  "Completed",
];

/** Where each status sits on the progress bar (-1 = off the bar) */
const stepIndex: Record<PickupOrderStatus, number> = {
  New: 0,
  "Under Review": 1,
  "Awaiting Response": 1,
  Preparing: 2,
  "Ready for Pickup": 3,
  Completed: 4,
  Cancelled: -1,
};

const placedFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

function StatusBadge({ status }: { status: PickupOrderStatus }) {
  const s = statusStyle[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-[11px] font-medium ${s?.cls}`}
    >
      <span className="size-1 rounded-full bg-current" />
      {s?.label}
    </span>
  );
}

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="size-12 shrink-0 rounded-control object-cover"
    />
  );
}

export default function OrderDetails({
  order,
  busy,
  onRespond,
}: {
  order: CustomerOrder;
  busy: boolean;
  onRespond: (
    lineId: string,
    response: "accepted" | "rejected" | "deferred",
  ) => void;
}) {
  const closed = order?.status === "Completed" || order?.status === "Cancelled";
  const current = stepIndex[order?.status];
  const itemCount = order?.lines.reduce((sum, l) => sum + l.qty, 0);
  const pendingLines = order?.lines?.filter(
    (l) => l.unavailable && l.replacement?.response === "Pending",
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-slab text-xl font-medium text-forest-deep">
          Order Detail — <span className="text-maroon">{order?.ref}</span>
        </h2>
        <p className="mt-1 text-xs text-muted">
          {/* Placed {placedFmt?.format(new Date(order?.placedAt))} · {itemCount}{" "} */}
          {itemCount === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Summary */}
      <section className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-slab text-xl font-medium text-forest-deep">
              {order?.ref}
            </p>
            <p className="mt-1 text-xs text-muted">
              Store Pickup · {order?.lines.length}{" "}
              {order?.lines.length === 1 ? "line" : "lines"}
            </p>
          </div>
          <StatusBadge status={order?.status} />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            ["Phone", order?.phone],
            ["Email", order?.email || "—"],
            ["Pickup", pickupStatus(order?.status)],
            ["Total", formatMoney(cents(order?.total))],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {k}
              </dt>
              <dd className="mt-1 text-sm text-forest-deep">{v}</dd>
            </div>
          ))}
        </dl>

        {/* Pickup progress */}
        {current >= 0 && (
          <ol className="mt-6 grid grid-cols-2 gap-2 border-t border-line pt-4 sm:grid-cols-5">
            {steps.map((label, i) => {
              const tone =
                i === current
                  ? "bg-forest-deep text-white"
                  : i < current
                    ? "bg-cream text-forest-soft"
                    : "border border-line bg-paper text-muted";
              return (
                <li
                  key={label}
                  aria-current={i === current ? "step" : undefined}
                  className={`rounded-control px-3 py-2 text-center text-xs font-medium ${tone}`}
                >
                  {label}
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* Ordered products */}
      <section className={`${card} overflow-hidden`}>
        <h3 className="px-5 pb-2 pt-5 font-slab text-base font-medium text-forest-deep sm:px-6">
          Ordered Products
        </h3>
        <ul>
          {order?.lines.map((l) => (
            <li
              key={l.id}
              className={`flex items-center gap-4 border-t border-line/60 px-5 py-4 first:border-t-0 sm:px-6 ${
                l.unavailable ? "bg-blush/30" : ""
              }`}
            >
              <Thumb
                src={l.image || "/products/placeholder.webp"}
                alt={l.name}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`flex flex-wrap items-center gap-2 text-sm font-medium ${
                    l.unavailable ? "text-maroon" : "text-forest-deep"
                  }`}
                >
                  {l.name}
                  {l.unavailable && (
                    <span className="inline-flex items-center gap-1.5 rounded-pill bg-maroon/10 px-2 py-0.5 text-[11px]">
                      <span className="size-1 rounded-full bg-current" />
                      Unavailable
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {l.replacement ? (
                    <>
                      Replacement:{" "}
                      <b className="font-semibold">{l.replacement.name}</b> ·{" "}
                      {l.replacement.response === "Pending"
                        ? "Awaiting your response"
                        : `Response: ${l.replacement.response}`}
                    </>
                  ) : l.unavailable ? (
                    "No replacement proposed yet"
                  ) : (
                    `${formatMoney(cents(l.unitPrice))} each`
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-forest-deep">
                  {formatMoney(cents(l.unitPrice * l.qty))}
                </p>
                <p className="text-xs text-muted">Qty: {l.qty}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Replacement decisions (one card per line still awaiting a response) */}
      {pendingLines?.map((l) => (
        <section key={l.id} className={`${card} p-5 sm:p-6`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-slab text-base font-medium text-forest-deep">
              Replacement Decision — {l.name}
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-mustard/20 px-3 py-1 text-[11px] font-medium text-cocoa">
              <span className="size-1 rounded-full bg-current" /> Action
              Required
            </span>
          </div>
          <p className="mt-5 text-sm text-muted">
            The store proposed{" "}
            <b className="text-forest-deep">{l.replacement!.name}</b> (
            {formatMoney(cents(l.replacement!.price))}) as a replacement. Please
            choose how you&apos;d like to proceed.
          </p>

          <div className="mt-4 flex flex-col items-stretch gap-3 rounded-card bg-paper p-4 md:flex-row md:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-control border border-line bg-white/60 p-3 opacity-60">
              <Thumb
                src={l.image || "/products/placeholder.webp"}
                alt={l.name}
              />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted">
                  Original
                </p>
                <p className="text-sm font-medium text-forest-deep">{l.name}</p>
                <p className="text-xs text-muted">
                  {formatMoney(cents(l.unitPrice))}
                </p>
              </div>
            </div>
            <span className="grid size-8 shrink-0 place-items-center self-center rounded-full bg-forest text-white">
              <ArrowRight className="size-4" />
            </span>
            <div className="flex flex-1 items-center gap-3 rounded-control border border-forest bg-white p-3">
              <Thumb
                src="/products/placeholder.webp"
                alt={l.replacement!.name}
              />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-forest-deep">
                  Replacement
                </p>
                <p className="text-sm font-medium text-forest-deep">
                  {l.replacement!.name}
                </p>
                <p className="text-xs text-muted">
                  {formatMoney(cents(l.replacement!.price))}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busy || closed}
              onClick={() => onRespond(l.id, "accepted")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-control bg-forest px-5 py-2.5 text-sm font-medium text-white transition hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check className="size-4" /> Accept Replacement
            </button>
            <button
              type="button"
              disabled={busy || closed}
              onClick={() => onRespond(l.id, "rejected")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-control border border-maroon bg-white px-5 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="size-4" /> Reject Replacement
            </button>
            <button
              type="button"
              disabled={busy || closed}
              onClick={() => onRespond(l.id, "deferred")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-control border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-cream/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Clock className="size-4" /> Request for Later
            </button>
          </div>
        </section>
      ))}

      {/* Pickup notice for closed orders */}
      {closed && (
        <section className={`${card} p-5 sm:p-6`}>
          <h3 className="font-slab text-base font-medium text-forest-deep">
            {order?.status === "Completed" ? "Picked Up" : "Order Cancelled"}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {order?.status === "Completed"
              ? "This order has been picked up. Thanks for shopping with us!"
              : "This order was cancelled and no items are due at pickup."}
          </p>
        </section>
      )}
    </div>
  );
}
