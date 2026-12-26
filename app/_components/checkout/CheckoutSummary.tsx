"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import Panel from "../ui/Panel";
import { formatMoney } from "@/lib/cart";
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotalQuantity,
} from "@/features/cart/cartSelectors";
import { useAppSelector } from "@/lib/redux/hooks";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

export default function CheckoutSummary() {
  const items = useAppSelector(selectCartItems);
  const itemCount = useAppSelector(selectCartTotalQuantity);
  const subtotal = useAppSelector(selectCartSubtotal);

  const totalCents = Math.round(subtotal * 100);

  const editCart = (
    <Link
      href="/cart"
      className="inline-flex items-center gap-1 rounded-chip text-xs font-semibold text-forest-deep transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      Edit Cart
      <ChevronLeft className="size-3.5" aria-hidden />
    </Link>
  );

  return (
    <Panel title="Your Order" action={editCart} className="lg:sticky lg:top-24">
      {/* Long carts scroll inside the card instead of stretching the page */}
      <ul
        tabIndex={0}
        aria-label="Items in your order"
        className="max-h-64 divide-y divide-line overflow-y-auto pr-1 focus-visible:outline-2 focus-visible:outline-forest"
      >
        {items.map((item) => {
          const unitCents = Math.round(item.product.price * 100);
          const variant =
            item.product.packLabel ??
            item.product.description.split("·").pop()?.trim() ??
            "";
          return (
            <li key={item.product.id} className="flex gap-3 py-3 first:pt-0">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-control bg-cream">
                <Image
                  src={item.product.images[0]?.src ?? "/products/placeholder.webp"}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-slab text-sm font-medium leading-snug text-forest-deep">
                  {item.product.name}
                </p>
                {variant ? (
                  <p className="mt-0.5 text-[0.7rem] text-muted">{variant}</p>
                ) : null}
                <p className="mt-0.5 text-[0.7rem] text-muted">
                  Qty:{" "}
                  <span className="font-semibold text-ink">{item.quantity}</span>
                  {" · "}
                  {formatMoney(unitCents)} each
                </p>
              </div>

              <p className="shrink-0 font-slab text-sm font-semibold text-forest-deep">
                {formatMoney(Math.round(item.product.price * item.quantity * 100))}
              </p>
            </li>
          );
        })}
      </ul>

      <dl className="mt-4 border-t border-line pt-3">
        <Row label="Total Items">{itemCount}</Row>
        <Row label="Subtotal">{formatMoney(totalCents)}</Row>
      </dl>

      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
        <p className="font-slab text-sm font-medium text-forest-deep">Total</p>
        <p className="font-slab text-2xl font-semibold text-forest-deep">
          {formatMoney(totalCents)}
        </p>
      </div>

      <p className="mt-3 text-xs italic leading-relaxed text-muted">
        Store pickup only &mdash; no online payment. Final charges may be
        confirmed by the store after verifying availability.
      </p>
    </Panel>
  );
}
