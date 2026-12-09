"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

// TODO: replace with real data from Supabase
const saved = [
  {
    id: 1,
    name: "Classic Chocolate Bar",
    category: "Chocolates",
    price: "$2.49",
    swatch: "bg-cocoa/80",
  },
  {
    id: 2,
    name: "Potato Chips",
    category: "Snacks",
    price: "$3.29",
    swatch: "bg-mustard",
  },
  {
    id: 3,
    name: "Packaged Biscuits",
    category: "Groceries",
    price: "$3.75",
    swatch: "bg-tan",
  },
  {
    id: 4,
    name: "Fruit Juice",
    category: "Drinks",
    price: "$4.25",
    swatch: "bg-orange-300",
  },
  {
    id: 5,
    name: "Hand Wash",
    category: "Personal Care",
    price: "$4.50",
    swatch: "bg-forest-soft/70",
  },
  {
    id: 6,
    name: "Baby Diapers",
    category: "Baby Essentials",
    price: "$18.99",
    swatch: "bg-white",
  },
  {
    id: 7,
    name: "Dark Chocolate Bar",
    category: "Chocolates",
    price: "$3.15",
    swatch: "bg-cocoa",
  },
  {
    id: 8,
    name: "Assorted Candy Pack",
    category: "Candy",
    price: "$4.15",
    swatch: "bg-rose-400",
  },
];

const requested = [
  {
    id: 1,
    name: "Basmati Rice 5kg",
    note: "Requested Dec 4, 2026",
    status: "Under review",
  },
  {
    id: 2,
    name: "Oat Milk",
    note: "Requested Nov 22, 2026",
    status: "Added to store",
  },
];

export default function WishlistPage() {
  const [tab, setTab] = useState<"saved" | "requested">("saved");
  const [items, setItems] = useState(saved);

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
        {/* TODO: open a request-product dialog / route */}
        <button className="inline-flex items-center gap-2 rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep">
          <Plus className="size-4" /> Request a Product
        </button>
      </div>

      {/* Tabs */}
      <div className="inline-flex gap-1 rounded-card border border-line bg-cream/40 p-1">
        <button
          onClick={() => setTab("saved")}
          className={tabCls(tab === "saved")}
        >
          Saved Products
        </button>
        <button
          onClick={() => setTab("requested")}
          className={tabCls(tab === "requested")}
        >
          Requested Products
        </button>
      </div>

      {tab === "saved" ? (
        items.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((p) => (
              <li
                key={p.id}
                className="overflow-hidden rounded-card border border-line bg-white shadow-card"
              >
                <div className="relative grid aspect-square place-items-center bg-linear-to-b from-cream/70 to-sand/40">
                  {/* TODO: swap for next/image */}
                  <span className={`h-1/3 w-1/3 rounded-lg ${p.swatch}`} />
                  <button
                    aria-label={`Remove ${p.name}`}
                    onClick={() =>
                      setItems((l) => l.filter((x) => x.id !== p.id))
                    }
                    className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white text-ink shadow-card transition hover:bg-blush"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-slab text-sm font-medium text-forest-deep">
                    {p.name}
                  </h3>
                  <p className="mt-1 border-b border-line pb-3 text-xs text-muted">
                    {p.category}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-forest-deep">
                      {p.price}
                    </span>
                    <button className="rounded-control border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-cream/50">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-card border border-dashed border-line py-16 text-center text-sm text-muted">
            No saved products yet.
          </p>
        )
      ) : (
        <ul className="divide-y divide-line rounded-card border border-line bg-white shadow-card">
          {requested.map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="text-sm font-medium text-forest-deep">{r.name}</p>
                <p className="text-xs text-muted">{r.note}</p>
              </div>
              <span
                className={`rounded-pill px-3 py-1 text-[11px] font-medium ${
                  r.status === "Added to store"
                    ? "bg-mist text-forest-deep"
                    : "bg-mustard/20 text-cocoa"
                }`}
              >
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
