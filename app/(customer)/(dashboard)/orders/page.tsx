"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import OrderDetail from "../../_components/dashboard/OrderDetails";

// TODO: replace with real data from your DB
type Status = "preparing" | "awaiting" | "ready" | "completed" | "cancelled";

const statusStyle: Record<Status, { label: string; cls: string }> = {
  preparing: { label: "Preparing", cls: "bg-mustard/20 text-cocoa" },
  awaiting: { label: "Awaiting Response", cls: "bg-maroon/10 text-maroon" },
  ready: { label: "Ready for Pickup", cls: "bg-mist text-forest-deep" },
  completed: { label: "Completed", cls: "bg-line/60 text-forest-deep" },
  cancelled: { label: "Cancelled", cls: "bg-line/60 text-muted" },
};

const orders: {
  ref: string;
  date: string;
  items: number;
  status: Status;
  pickup: string;
}[] = [
  {
    ref: "#VDB-2026-00142",
    date: "Dec 5, 2026",
    items: 7,
    status: "preparing",
    pickup: "Pending",
  },
  {
    ref: "#VDB-2026-00138",
    date: "Dec 3, 2026",
    items: 4,
    status: "awaiting",
    pickup: "Pending",
  },
  {
    ref: "#VDB-2026-00124",
    date: "Nov 28, 2026",
    items: 5,
    status: "ready",
    pickup: "Ready",
  },
  {
    ref: "#VDB-2026-00112",
    date: "Nov 20, 2026",
    items: 3,
    status: "completed",
    pickup: "Picked Up",
  },
  {
    ref: "#VDB-2026-00098",
    date: "Nov 12, 2026",
    items: 6,
    status: "completed",
    pickup: "Picked Up",
  },
  {
    ref: "#VDB-2026-00087",
    date: "Nov 2, 2026",
    items: 2,
    status: "cancelled",
    pickup: "—",
  },
];

const pickupCls: Record<string, string> = {
  Pending: "text-muted",
  Ready: "font-semibold text-forest-deep",
  "Picked Up": "text-forest-soft",
  "—": "text-muted",
};

const selectCls = "form-input appearance-none pr-9";

export default function OrdersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [selected, setSelected] = useState(orders[1].ref);

  const rows = orders.filter(
    (o) =>
      o.ref.toLowerCase().includes(query.toLowerCase()) &&
      (status === "all" || o.status === status),
  );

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
        {/* Filters */}
        <div className="flex flex-col gap-3 p-5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by order reference…"
              className="form-input pl-10"
            />
          </div>
          <div className="relative sm:w-44">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "all" | Status)}
              className={selectCls}
            >
              <option value="all">All statuses</option>
              {Object.entries(statusStyle).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
          <div className="relative sm:w-36">
            {/* TODO: wire date filter */}
            <select className={selectCls}>
              <option>All dates</option>
              <option>Last 30 days</option>
              <option>Last 6 months</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-180 text-left text-sm">
            <thead className="bg-paper text-[11px] uppercase tracking-wider text-muted">
              <tr>
                {["Order Reference", "Date", "Items", "Status", "Pickup"].map(
                  (h) => (
                    <th key={h} className="px-5 py-4 font-medium">
                      {h}
                    </th>
                  ),
                )}
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr
                  key={o.ref}
                  className={`border-t border-line/60 ${selected === o.ref ? "bg-cream/30" : ""}`}
                >
                  <td className="px-5 py-4 font-semibold text-forest-deep">
                    {o.ref}
                  </td>
                  <td className="px-5 py-4">{o.date}</td>
                  <td className="px-5 py-4">{o.items} items</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-[11px] font-medium ${statusStyle[o.status].cls}`}
                    >
                      <span className="size-1 rounded-full bg-current" />
                      {statusStyle[o.status].label}
                    </span>
                  </td>
                  <td className={`px-5 py-4 text-sm ${pickupCls[o.pickup]}`}>
                    {o.pickup}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelected(o.ref)}
                      className="rounded-control border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition hover:bg-cream/50"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (TODO: wire up) */}
        <div className="flex items-center justify-between border-t border-line px-5 py-4 text-xs text-muted">
          <span>Showing 1–{rows.length} of 12 orders</span>
          <div className="flex items-center gap-1">
            <button
              aria-label="Previous page"
              className="grid size-8 place-items-center rounded-control hover:bg-cream/60"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button className="grid size-8 place-items-center rounded-control bg-forest font-medium text-white">
              1
            </button>
            <button className="grid size-8 place-items-center rounded-control hover:bg-cream/60">
              2
            </button>
            <button
              aria-label="Next page"
              className="grid size-8 place-items-center rounded-control hover:bg-cream/60"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <OrderDetail orderRef={selected} />
    </div>
  );
}
