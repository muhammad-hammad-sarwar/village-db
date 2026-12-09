"use client";

import { ArrowRight, Check, X, Clock, MessageSquare } from "lucide-react";

// TODO: fetch by orderRef (or move to /orders/[id] later). Mock data for now.
const order = {
  placed: "Dec 3, 2026",
  customer: "Sarah Johnson",
  phone: "(555) 123-4567",
  pickup: "Pending",
  subtotal: "$14.27",
  items: [
    {
      name: "Classic Chocolate Bar",
      meta: "Chocolates · 50g",
      price: "$4.98",
      qty: 2,
      swatch: "bg-cocoa/80",
    },
    {
      name: "Classic Chocolate Bar",
      meta: "Chocolates · 50g",
      price: "$2.49",
      qty: 1,
      swatch: "bg-cocoa/80",
      unavailable: "Milk Chocolate Bar",
    },
    {
      name: "Potato Chips",
      meta: "Snacks · 150g",
      price: "$3.29",
      qty: 1,
      swatch: "bg-mustard",
    },
    {
      name: "Packaged Biscuits",
      meta: "Groceries · 250g",
      price: "$3.75",
      qty: 1,
      swatch: "bg-tan",
    },
  ],
  history: [
    {
      icon: MessageSquare,
      title: "Store · Replacement proposed",
      text: "One of the items in your pickup request is currently unavailable. We have suggested Milk Chocolate Bar as an alternative.",
      time: "1h ago",
      cls: "bg-blush text-maroon",
    },
    {
      icon: Check,
      title: "Order received",
      text: "Your order has been received and is under review.",
      time: "Dec 3",
      cls: "bg-line/60 text-forest-deep",
    },
  ],
};

const card = "rounded-card border border-line bg-white shadow-card";

function Thumb({ className }: { className: string }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-control bg-linear-to-br from-cream to-sand/60">
      <span className={`size-4 rounded-[3px] ${className}`} />
    </span>
  );
}

export default function OrderDetail({ orderRef }: { orderRef: string }) {
  // TODO: server actions for accept / reject / later
  const replacement = order.items.find((i) => i.unavailable);

  return (
    <div className="space-y-5">
      <h2 className="font-slab text-xl font-medium text-forest-deep">
        Order Detail — <span className="text-maroon">{orderRef}</span>
      </h2>

      {/* Summary */}
      <section className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-slab text-xl font-medium text-forest-deep">
              {orderRef}
            </p>
            <p className="mt-1 text-xs text-muted">
              Placed {order.placed} · {order.items.length} items
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-maroon/10 px-3 py-1 text-[11px] font-medium text-maroon">
            <span className="size-1 rounded-full bg-current" /> Awaiting Your
            Response
          </span>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[
            ["Customer", order.customer],
            ["Phone", order.phone],
            ["Pickup", order.pickup],
            ["Subtotal", order.subtotal],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[10px] uppercase tracking-wider text-muted">
                {k}
              </dt>
              <dd className="mt-1 text-sm text-forest-deep">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Ordered products */}
      <section className={`${card} overflow-hidden`}>
        <h3 className="px-5 pb-2 pt-5 font-slab text-base font-medium text-forest-deep sm:px-6">
          Ordered Products
        </h3>
        <ul>
          {order.items.map((it, i) => (
            <li
              key={i}
              className={`flex items-center gap-4 px-5 py-4 sm:px-6 ${it.unavailable ? "bg-blush/30" : ""}`}
            >
              <Thumb className={it.swatch} />
              <div className="min-w-0 flex-1">
                <p
                  className={`flex flex-wrap items-center gap-2 text-sm font-medium ${it.unavailable ? "text-maroon" : "text-forest-deep"}`}
                >
                  {it.name}
                  {it.unavailable && (
                    <span className="inline-flex items-center gap-1.5 rounded-pill bg-maroon/10 px-2 py-0.5 text-[11px]">
                      <span className="size-1 rounded-full bg-current" />{" "}
                      Unavailable
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {it.unavailable ? (
                    <>
                      Replacement proposed:{" "}
                      <b className="font-semibold">{it.unavailable}</b>
                    </>
                  ) : (
                    it.meta
                  )}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-forest-deep">
                  {it.price}
                </p>
                <p className="text-xs text-muted">Qty: {it.qty}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Replacement decision */}
      {replacement && (
        <section className={`${card} p-5 sm:p-6`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-slab text-base font-medium text-forest-deep">
              Replacement Decision
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-mustard/20 px-3 py-1 text-[11px] font-medium text-cocoa">
              <span className="size-1 rounded-full bg-current" /> Action
              Required
            </span>
          </div>
          <p className="mt-5 text-sm text-muted">
            The store proposed a replacement for{" "}
            <b className="text-forest-deep">{replacement.name}</b>. Please
            choose how you&apos;d like to proceed.
          </p>

          <div className="mt-4 flex flex-col items-stretch gap-3 rounded-card bg-paper p-4 md:flex-row md:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-control border border-line bg-white/60 p-3 opacity-60">
              <Thumb className={replacement.swatch} />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted">
                  Original
                </p>
                <p className="text-sm font-medium text-forest-deep">
                  {replacement.name}
                </p>
                <p className="text-xs text-muted">{replacement.price}</p>
              </div>
            </div>
            <span className="grid size-8 shrink-0 place-items-center self-center rounded-full bg-forest text-white">
              <ArrowRight className="size-4" />
            </span>
            <div className="flex flex-1 items-center gap-3 rounded-control border border-forest bg-white p-3">
              <Thumb className={replacement.swatch} />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-forest-deep">
                  Replacement
                </p>
                <p className="text-sm font-medium text-forest-deep">
                  {replacement.unavailable}
                </p>
                <p className="text-xs text-muted">{replacement.price}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-control bg-forest px-5 py-2.5 text-sm font-medium text-white transition hover:bg-forest-deep">
              <Check className="size-4" /> Accept Replacement
            </button>
            <button className="inline-flex items-center gap-2 rounded-control border border-maroon bg-white px-5 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon/5">
              <X className="size-4" /> Reject Replacement
            </button>
            <button className="inline-flex items-center gap-2 rounded-control border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-cream/50">
              <Clock className="size-4" /> Request for Later
            </button>
          </div>
        </section>
      )}

      {/* Communication history */}
      <section className={`${card} p-5 sm:p-6`}>
        <h3 className="font-slab text-base font-medium text-forest-deep">
          Communication History
        </h3>
        <ul className="mt-5 space-y-5">
          {order.history.map(({ icon: Icon, title, text, time, cls }) => (
            <li key={title} className="flex items-start gap-3">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-control ${cls}`}
              >
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-forest-deep">{title}</p>
                <p className="mt-0.5 text-xs text-muted">{text}</p>
              </div>
              <span className="shrink-0 text-xs text-muted">{time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
