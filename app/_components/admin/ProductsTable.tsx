"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  Eye,
  Search,
  SquarePen,
} from "lucide-react";
import AvailabilityBadge, {
  type Availability,
} from "@/app/_components/admin/AvailabilityBadge";

export type ProductRow = {
  id: string; // also used as the SKU
  name: string;
  detail: string;
  category: string;
  price: number;
  availability: Availability;
  /** ISO date, e.g. 2026-12-04 */
  updated: string;
  /** Hero image URL (products table images -> 0); optional */
  image?: string;
  /** Link to the real public product page, e.g. /shop/chocolates/kit-kat-bar */
  href: string;
};

const PAGE_SIZE = 7;
const AVAILABILITY: Availability[] = [
  "Available",
  "Temporarily Unavailable",
  "Unavailable",
];

type SortKey = "recent" | "name" | "price-asc" | "price-desc";
const SORTS: { value: SortKey; label: string }[] = [
  { value: "recent", label: "Recently Updated" },
  { value: "name", label: "Name A–Z" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC", // same output on server and browser
});

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "…")[] = [1];
  if (current > 3) pages.push("…");
  for (
    let p = Math.max(2, current - 1);
    p <= Math.min(total - 1, current + 1);
    p++
  ) {
    pages.push(p);
  }
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none rounded-control border border-line bg-white py-2.5 pr-9 pl-3.5 text-[13px] text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </label>
  );
}

export default function ProductsTable({ rows }: { rows: ProductRow[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState<SortKey>("recent");
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () => Array.from(new Set(rows.map((r) => r.category))).sort(),
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter(
      (r) =>
        (category === "all" || r.category === category) &&
        (availability === "all" || r.availability === availability) &&
        (!q ||
          r.name.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q)),
    );
    return list.sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        default:
          return b.updated.localeCompare(a.updated);
      }
    });
  }, [rows, query, category, availability, sort]);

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
          <span className="sr-only">Search by name or SKU</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => reset(setQuery)(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full rounded-control border border-line bg-white py-2.5 pr-4 pl-10 text-[13px] text-ink outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/10"
          />
        </label>

        <Select label="Category" value={category} onChange={reset(setCategory)}>
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>

        <Select
          label="Availability"
          value={availability}
          onChange={reset(setAvailability)}
        >
          <option value="all">All Availability</option>
          {AVAILABILITY.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </Select>

        <Select
          label="Sort by"
          value={sort}
          onChange={(v) => reset(setSort)(v as SortKey)}
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[50rem] text-left text-[13px]">
          <thead>
            <tr className="border-y border-line bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
              <th className="px-5 py-3.5 font-semibold">Product</th>
              <th className="px-5 py-3.5 font-semibold">Category</th>
              <th className="px-5 py-3.5 font-semibold">Price</th>
              <th className="px-5 py-3.5 font-semibold">Availability</th>
              <th className="px-5 py-3.5 font-semibold">Last Updated</th>
              <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted">
                  No products match your filters.
                </td>
              </tr>
            )}

            {visible.map((p) => (
              <tr key={p.id} className="transition hover:bg-paper">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-control bg-cream">
                      <Image
                        src={p.image ?? "/products/placeholder.webp"}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-contain p-1"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-forest-deep">{p.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{p.detail}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-ink">{p.category}</td>
                <td className="px-5 py-3.5 font-bold text-forest-deep">
                  {money.format(p.price)}
                </td>
                <td className="px-5 py-3.5">
                  <AvailabilityBadge status={p.availability} />
                </td>
                <td className="px-5 py-3.5 text-muted">
                  {dateFmt.format(new Date(p.updated))}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1 text-muted">
                    <Link
                      href={`products/${p.id}/edit`}
                      aria-label={`Edit ${p.name}`}
                      className="rounded-control p-2 transition hover:bg-cream hover:text-forest-deep"
                    >
                      <SquarePen className="size-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={p.href}
                      aria-label={`View ${p.name}`}
                      className="rounded-control p-2 transition hover:bg-cream hover:text-forest-deep"
                    >
                      <Eye className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      aria-label={`More actions for ${p.name}`}
                      className="cursor-pointer rounded-control p-2 transition hover:bg-cream hover:text-forest-deep"
                    >
                      <EllipsisVertical className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer + pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
        <p className="text-xs text-muted">
          {filtered.length === 0
            ? "Showing 0 products"
            : `Showing ${start + 1}–${start + visible.length} of ${filtered.length} products`}
        </p>

        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
            className="grid size-8 cursor-pointer place-items-center rounded-control text-muted transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          {pageList(current, totalPages).map((p, i) =>
            p === "…" ? (
              <span key={`gap-${i}`} className="px-1.5 text-xs text-muted">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-current={p === current ? "page" : undefined}
                onClick={() => setPage(p)}
                className={`grid size-8 cursor-pointer place-items-center rounded-control text-xs font-semibold transition ${
                  p === current
                    ? "bg-forest-deep text-white"
                    : "text-ink hover:bg-cream"
                }`}
              >
                {p}
              </button>
            ),
          )}

          <button
            type="button"
            aria-label="Next page"
            disabled={current === totalPages}
            onClick={() => setPage(current + 1)}
            className="grid size-8 cursor-pointer place-items-center rounded-control text-muted transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  );
}
