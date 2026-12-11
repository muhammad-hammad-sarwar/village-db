"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import FilterSelect from "@/app/_components/admin/FilterSelect";
import Pagination from "@/app/_components/admin/Pagination";
import RequestStatusBadge from "@/app/_components/admin/RequestStatusBadge";
import StatCard from "@/app/_components/admin/StatCard";
import {
  adminWishlist,
  requestStatuses,
  type CustomerRequest,
  type RequestStatus,
} from "@/lib/adminRequests";

const PAGE_SIZE = 6;

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const longDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

type Tab = "requests" | "wishlist";

export default function RequestsManager({ initial }: { initial: CustomerRequest[] }) {
  const [items, setItems] = useState(initial);
  const [tab, setTab] = useState<Tab>("requests");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(initial[0]?.id ?? "");

  const count = (s: RequestStatus) => items.filter((i) => i.status === s).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter(
        (i) =>
          (status === "all" || i.status === status) &&
          (!q ||
            i.product.toLowerCase().includes(q) ||
            i.brand.toLowerCase().includes(q) ||
            i.customer.toLowerCase().includes(q)),
      )
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }, [items, query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);
  const selected = items.find((i) => i.id === selectedId) ?? null;

  function update(id: string, patch: Partial<CustomerRequest>) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  const statusButtons: { label: string; value: RequestStatus; className: string }[] = [
    {
      label: "Mark Added to Catalog",
      value: "Added to Catalog",
      className: "bg-forest-deep text-white hover:bg-forest",
    },
    {
      label: "Mark Under Review",
      value: "Under Review",
      className: "border border-line bg-white text-forest-deep hover:bg-paper",
    },
    {
      label: "Not Currently Planned",
      value: "Not Planned",
      className: "border border-maroon/40 bg-white text-maroon hover:bg-maroon/5",
    },
  ];

  return (
    <>
      <section
        aria-label="Request statistics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      >
        <StatCard label="Total Wishlist Requests" value={items.length} note="All time" />
        <StatCard label="New Requests" value={count("Submitted")} note="Awaiting review" />
        <StatCard label="Under Review" value={count("Under Review")} note="Being evaluated" />
        <StatCard label="Added to Catalog" value={count("Added to Catalog")} note="Now available" />
        <StatCard label="Not Currently Planned" value={count("Not Planned")} note="Declined requests" />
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

      {tab === "requests" ? (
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
                  placeholder="Search product requests..."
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
                {requestStatuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </FilterSelect>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left text-[13px]">
                <thead>
                  <tr className="border-y border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                    <th className="px-5 py-3.5 font-semibold">Requested Product</th>
                    <th className="px-5 py-3.5 font-semibold">Brand</th>
                    <th className="px-5 py-3.5 font-semibold">Customer</th>
                    <th className="px-5 py-3.5 font-semibold">Date</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5">
                      <span className="sr-only">View</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {visible.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-12 text-center text-muted">
                        No requests match your filters.
                      </td>
                    </tr>
                  )}

                  {visible.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedId(r.id)}
                      className={`cursor-pointer transition hover:bg-paper ${
                        r.id === selectedId ? "bg-cream/60" : ""
                      }`}
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-forest-deep">{r.product}</p>
                        <p className="mt-0.5 text-xs text-muted">{r.description}</p>
                      </td>
                      <td className="px-5 py-4 text-ink">{r.brand || "—"}</td>
                      <td className="px-5 py-4 text-ink">{r.customer}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-ink">
                        {shortDate.format(new Date(r.date))}
                      </td>
                      <td className="px-5 py-4">
                        <RequestStatusBadge status={r.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          aria-label={`View request for ${r.product}`}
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
                {filtered.length === 0
                  ? "Showing 0 requests"
                  : `Showing ${start + 1}–${start + visible.length} of ${filtered.length} requests`}
              </p>
              <Pagination page={current} totalPages={totalPages} onChange={setPage} />
            </div>
          </section>

          <aside className="rounded-card border border-line bg-white p-6 shadow-card">
            <h2 className="font-slab text-base font-semibold text-forest-deep">
              Request Details
            </h2>

            {selected ? (
              <>
                <p className="mt-2 text-xs text-muted">Selected: {selected.product}</p>

                <dl className="mt-4 divide-y divide-line text-[13px]">
                  {[
                    ["Product", selected.product],
                    ["Description", selected.description],
                    ["Customer", selected.customer],
                    ["Email", selected.email],
                    ["Phone", selected.phone],
                    ["Requested", longDate.format(new Date(selected.date))],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 py-3">
                      <dt className="text-muted">{label}</dt>
                      <dd className="text-right font-medium text-forest-deep">{value}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-6 py-3">
                    <dt className="text-muted">Status</dt>
                    <dd>
                      <RequestStatusBadge status={selected.status} />
                    </dd>
                  </div>
                </dl>

                <label
                  htmlFor="staff-notes"
                  className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Staff Notes
                </label>
                <textarea
                  id="staff-notes"
                  rows={4}
                  value={selected.notes}
                  onChange={(e) => update(selected.id, { notes: e.target.value })}
                  placeholder="Add a note for your team..."
                  className="mt-2 w-full resize-none rounded-control border border-line bg-white px-4 py-3 text-[13px] text-ink outline-none transition placeholder:text-muted/60 focus:border-forest focus:ring-2 focus:ring-forest/10"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  {statusButtons.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      disabled={selected.status === b.value}
                      onClick={() => update(selected.id, { status: b.value })}
                      className={`cursor-pointer rounded-control px-4 py-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${b.className}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-4 text-sm text-muted">Select a request to see its details.</p>
            )}
          </aside>
        </div>
      ) : (
        <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-[13px]">
              <thead>
                <tr className="border-b border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                  <th className="px-5 py-3.5 font-semibold">Product</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Customers Saved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {adminWishlist.map((w) => (
                  <tr key={w.id} className="transition hover:bg-paper">
                    <td className="px-5 py-4 font-semibold text-forest-deep">{w.product}</td>
                    <td className="px-5 py-4 text-ink">{w.category}</td>
                    <td className="px-5 py-4 text-right font-semibold text-forest-deep">
                      {w.saves}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}