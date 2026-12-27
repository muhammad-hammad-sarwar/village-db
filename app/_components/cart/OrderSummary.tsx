"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAppSelector } from "@/lib/redux/hooks";
import Panel from "../ui/Panel";
import { formatMoney } from "@/lib/cart";
import {
  selectCartItems,
  selectCartTotalQuantity,
  selectCartSubtotal,
} from "@/features/cart/cartSelectors";
import { ArrowRight, ChevronLeft } from "lucide-react";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

export default function OrderSummary() {
  const items = useAppSelector(selectCartItems);
  const itemCount = useAppSelector(selectCartTotalQuantity);
  const subtotal = useAppSelector(selectCartSubtotal);
  const isEmpty = items.length === 0;

  return (
    <Panel title="Order Summary" className="lg:sticky lg:top-24">
      <dl>
        <Row label="Items">{itemCount}</Row>
        <Row label="Subtotal">{formatMoney(Math.round(subtotal * 100))}</Row>
      </dl>

      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
        <p className="font-slab text-sm font-medium text-forest-deep">
          Total
        </p>
        <p className="font-slab text-2xl font-semibold text-forest-deep">
          {formatMoney(Math.round(subtotal * 100))}
        </p>
      </div>
      {isEmpty ? (
        <Link
          href="/shop"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          Go Back to Shopping
          <ArrowRight className="size-4" />
        </Link>
      ) : (
        <>
          <p className="mt-3 text-xs italic leading-relaxed text-muted">
            Final charges may be confirmed by the store after verifying
            availability.
          </p>

          <Link
            href="/checkout"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Proceed to Checkout
            <ArrowRight className="size-4" />
          </Link>
          <p className="mx-auto mt-3 max-w-[16rem] text-center text-xs leading-relaxed text-muted">
            No online payment required. Our team will confirm your order details
            and availability.
          </p>

          <Link
            href="/shop"
            className="mx-auto mt-4 flex w-fit items-center gap-1 rounded-chip text-xs font-semibold text-forest-deep transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <ChevronLeft className="size-3.5" />
            Continue Shopping
          </Link>
        </>
      )}
    </Panel>
  );
}
