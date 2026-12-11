"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  ClipboardList,
  Heart,
  MessageSquare,
  Search,
  type LucideIcon,
} from "lucide-react";
import FilterSelect from "@/app/_components/admin/FilterSelect";
import Pagination from "@/app/_components/admin/Pagination";
import StatCard from "@/app/_components/admin/StatCard";
import {
  isActiveCustomer,
  isRecentCustomer,
  type ActivityType,
  type AdminCustomer,
} from "@/lib/adminCustomers";

const PAGE_SIZE = 6;

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const tones = ["bg-forest-deep", "bg-maroon", "bg-mustard"];

const activityStyle: Record<ActivityType, { icon: LucideIcon; tile: string }> = {
  order: { icon: ClipboardList, tile: "bg-paper text-ink" },
  request: { icon: Heart, tile: "bg-mustard/15 text-[#8a6a1c]" },
  message: { icon: MessageSquare, tile: "bg-maroon/10 text-maroon" },
  completed: { icon: ClipboardCheck, tile: "bg-paper text-muted" },
};

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const toneOf = (id: string) =>
  tones[Array.from(id).reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % tones.length];

function Avatar({ customer, size }: { customer: AdminCustomer; size: "sm" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ${toneOf(
        customer.id,
      )} ${size === "lg" ? "size-20 font-slab text-2xl" : "size-8 text-[11px]"}`}
    >
      {initialsOf(customer.name)}
    </span>
  );
}

export default function CustomersManager({ initial }: { initial: AdminCustomer[] }) {
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState("all");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(initial[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    const list = initial.filter((c) => {
      const matchesSegment =
        segment === "all" ||
        (segment === "active" && isActiveCustomer(c)) ||
        (segment === "inactive" && !isActiveCustomer(c)) ||
        (segment === "recent" && isRecentCustomer(c));
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (digits.length > 0 && c.phone.replace(/\D/g, "").includes(digits));
      return matchesSegment && matchesQuery;
    });
    return list.sort((a, b) => {
      if (sort === "oldest") return a.registered.localeCompare(b.registered);
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "orders") return b.orders - a.orders || a.name.localeCompare(b.name);
      return b.registered.localeCompare(a.registered);
    });
  }, [initial, query, segment, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);
  const selected = initial.find((c) => c.id === selectedId) ?? null;

  const reset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  return (
    <>
      <section aria-label="Customer statistics" className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Customers" value={initial.length} note="Registered accounts" />
        <StatCard
          label="Recently Registered"
          value={initial.filter(isRecentCustomer).length}
          note="Last 30 days"
        />
        <StatCard
          label="Active Customers"
          value={initial.filter(isActiveCustomer).length}
          note="Ordered in last 60 days"
        />
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
          <div className="space-y-3 bg-cream/40 p-4">
            <label className="relative block">
              <span className="sr-only">Search customers</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => reset(setQuery)(e.target.value)}
                placeholder="Search by name, email, or phone..."
                className="w-full rounded-control border border-line bg-white py-2.5 pr-4 pl-10 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10"
              />
            </label>

            <div className="flex flex-wrap gap-3">
              <FilterSelect label="Customer group" value={segment} onChange={reset(setSegment)}>
                <option value="all">All Customers</option>
                <option value="active">Active Customers</option>
                <option value="recent">Recently Registered</option>
                <option value="inactive">Inactive Customers</option>
              </FilterSelect>

              <FilterSelect label="Sort customers" value={sort} onChange={reset(setSort)}>
                <option value="recent">Recent First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A–Z</option>
                <option value="orders">Most Orders</option>
              </FilterSelect>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-[13px]">
              <thead>
                <tr className="border-y border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                  <th className="px-5 py-3.5 font-semibold">Customer</th>
                  <th className="px-5 py-3.5 font-semibold">Phone</th>
                  <th className="px-5 py-3.5 font-semibold">Registered</th>
                  <th className="px-5 py-3.5 font-semibold">Orders</th>
                  <th className="px-5 py-3.5 font-semibold">Requests</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-muted">
                      No customers match your filters.
                    </td>
                  </tr>
                )}

                {visible.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={`cursor-pointer transition hover:bg-paper ${
                      c.id === selectedId ? "bg-cream/60" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar customer={c} size="sm" />
                        <div className="min-w-0">
                          <p className="font-semibold text-forest-deep">{c.name}</p>
                          <p className="mt-0.5 text-xs text-muted">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-ink">{c.phone}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-ink">
                      {dateFmt.format(new Date(c.registered))}
                    </td>
                    <td className="px-5 py-4 text-ink">{c.orders}</td>
                    <td className="px-5 py-4 text-ink">{c.requests}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        className="cursor-pointer whitespace-nowrap rounded-control border border-line bg-white px-3.5 py-2 text-xs font-semibold text-forest-deep transition hover:bg-paper"
                      >
                        View Profile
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
                ? "Showing 0 customers"
                : `Showing ${start + 1}–${start + visible.length} of ${filtered.length} customers`}
            </p>
            <Pagination page={current} totalPages={totalPages} onChange={setPage} />
          </div>
        </section>

        <div className="space-y-6">
          {selected ? (
            <>
              <section className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
                <div className="flex flex-col items-center text-center">
                  <Avatar customer={selected} size="lg" />
                  <h2 className="mt-4 font-slab text-lg font-semibold text-forest-deep">
                    {selected.name}
                  </h2>
                  <p className="mt-1 text-xs text-muted">{selected.email}</p>
                </div>

                <dl className="mt-6 border-t border-line pt-4 text-[13px]">
                  {[
                    ["Phone", selected.phone],
                    ["Registered", dateFmt.format(new Date(selected.registered))],
                    ["Total Orders", String(selected.orders)],
                    ["Wishlist Items", String(selected.wishlist)],
                    ["Product Requests", String(selected.requests)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 py-2.5">
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-medium text-forest-deep">{value}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={`/admin/messages?customer=${selected.id}`}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-control bg-forest-deep py-3.5 text-sm font-semibold text-white transition hover:bg-forest"
                >
                  <MessageSquare className="size-4" aria-hidden="true" />
                  Open Communication
                </Link>
              </section>

              <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
                <h2 className="border-b border-line px-6 py-4 font-slab text-base font-semibold text-forest-deep">
                  Recent Activity
                </h2>

                {selected.activity.length === 0 ? (
                  <p className="px-6 py-10 text-center text-sm text-muted">
                    No recent activity for this customer.
                  </p>
                ) : (
                  <ul className="divide-y divide-line">
                    {selected.activity.map((a) => {
                      const { icon: Icon, tile } = activityStyle[a.type];
                      return (
                        <li key={a.id} className="flex items-center gap-4 px-6 py-4">
                          <span
                            aria-hidden="true"
                            className={`grid size-9 shrink-0 place-items-center rounded-control ${tile}`}
                          >
                            <Icon className="size-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-semibold text-forest-deep">
                              {a.title}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-muted">{a.detail}</p>
                          </div>
                          <span className="shrink-0 text-xs text-muted">{a.ago}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </>
          ) : (
            <section className="rounded-card border border-line bg-white p-8 text-center text-sm text-muted shadow-card">
              Select a customer to see their profile.
            </section>
          )}
        </div>
      </div>
    </>
  );
}