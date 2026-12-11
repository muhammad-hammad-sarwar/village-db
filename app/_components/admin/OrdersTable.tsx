"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import FilterSelect from "@/app/_components/admin/FilterSelect";
import Pagination from "@/app/_components/admin/Pagination";
import StatusBadge from "@/app/_components/admin/StatusBadge";
import {
  orderStatuses,
  pickupStatus,
  type AdminOrder,
  type PickupStatus,
} from "@/lib/adminOrders";

const PAGE_SIZE = 7;

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC", // same output on server and browser
});
const monthFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const pickupStyle: Record<PickupStatus, string> = {
  Pending: "text-muted",
  Ready: "font-semibold text-forest-deep",
  "Picked Up": "font-medium text-forest-soft",
  "—": "text-muted",
};

export default function OrdersTable({ rows }: { rows: AdminOrder[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [month, setMonth] = useState("all");
  const [page, setPage] = useState(1);

  // "Any Date" plus one entry per month that has orders (fixed ranges, so the
  // result never depends on the current time)
  const months = useMemo(
    () => Array.from(new Set(rows.map((r) => r.date.slice(0, 7)))).sort().reverse(),
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, "");
    const list = rows.filter(
      (r) =>
        (status === "all" || r.status === status) &&
        (month === "all" || r.date.startsWith(month)) &&
        (!q ||
          r.ref.toLowerCase().includes(q) ||
          r.customer.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q)),
    );
    const dir = newestFirst ? -1 : 1;
    return list.sort(
      (a, b) => dir * (a.date.localeCompare(b.date) || a.ref.localeCompare(b.ref)),
    );
  }, [rows, query, status, month, newestFirst]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  // Any filter change goes back to page 1
  const reset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  return (
    <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 bg-cream/40 p-4">
        <label className="relative min-w-52 flex-1">
          <span className="sr-only">Search order reference or customer</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => reset(setQuery)(e.target.value)}
            placeholder="Search order reference or customer..."
            className="w-full rounded-control border border-line bg-white py-2.5 pr-4 pl-10 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10"
          />
        </label>

        <FilterSelect label="Order status" value={status} onChange={reset(setStatus)}>
          <option value="all">All Statuses</option>
          {orderStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label="Sort by date"
          value={newestFirst ? "newest" : "oldest"}
          onChange={(v) => reset(setNewestFirst)(v === "newest")}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </FilterSelect>

        <FilterSelect label="Order date" value={month} onChange={reset(setMonth)}>
          <option value="all">Any Date</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {monthFmt.format(new Date(`${m}-01T00:00:00Z`))}
            </option>
          ))}
        </FilterSelect>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[56rem] text-left text-[13px]">
          <thead>
            <tr className="border-y border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
              <th className="px-5 py-3.5 font-semibold">Order Reference</th>
              <th className="px-5 py-3.5 font-semibold">Customer</th>
              <th className="px-5 py-3.5 font-semibold">Order Date</th>
              <th className="px-5 py-3.5 font-semibold">Items</th>
              <th className="px-5 py-3.5 font-semibold">Order Status</th>
              <th className="px-5 py-3.5 font-semibold">Pickup Status</th>
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-muted">
                  No orders match your filters.
                </td>
              </tr>
            )}

            {visible.map((o) => {
              const pickup = pickupStatus(o.status);
              const closed = o.status === "Completed" || o.status === "Cancelled";
              return (
                <tr key={o.ref} className="transition hover:bg-paper">
                  <td className="px-5 py-4 font-bold text-forest-deep">#{o.ref}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-forest-deep">{o.customer}</p>
                    <p className="mt-0.5 text-xs text-muted">{o.email}</p>
                  </td>
                  <td className="px-5 py-4 text-ink">
                    {dateFmt.format(new Date(o.date))}
                  </td>
                  <td className="px-5 py-4 text-ink">
                    {o.items} {o.items === 1 ? "item" : "items"}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className={`px-5 py-4 ${pickupStyle[pickup]}`}>{pickup}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/orders/${o.ref}`}
                      aria-label={`View order ${o.ref}`}
                      className={`inline-block whitespace-nowrap rounded-control px-4 py-2.5 text-xs font-semibold transition ${
                        closed
                          ? "border border-line bg-white text-forest-deep hover:bg-paper"
                          : "bg-forest-deep text-white hover:bg-forest"
                      }`}
                    >
                      View Order
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer + pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
        <p className="text-xs text-muted">
          {filtered.length === 0
            ? "Showing 0 orders"
            : `Showing ${start + 1}–${start + visible.length} of ${filtered.length} orders`}
        </p>
        <Pagination page={current} totalPages={totalPages} onChange={setPage} />
      </div>
    </section>
  );
}