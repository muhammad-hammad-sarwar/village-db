import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import Panel from "../ui/Panel";
import {
  cartCount,
  cartSubtotal,
  formatMoney,
  type CartItem,
} from "@/lib/cart";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

export default function CheckoutSummary({ items }: { items: CartItem[] }) {
  const subtotal = cartSubtotal(items);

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
        {items.map((item) => (
          <li key={item.id} className="flex gap-3 py-3 first:pt-0">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-control bg-cream">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="48px"
                className="object-contain p-1.5"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-slab text-sm font-medium leading-snug text-forest-deep">
                {item.name}
              </p>
              <p className="mt-0.5 text-[0.7rem] text-muted">{item.variant}</p>
              <p className="mt-0.5 text-[0.7rem] text-muted">
                Qty: <span className="font-semibold text-ink">{item.quantity}</span>
                {" · "}
                {formatMoney(item.unitPrice)} each
              </p>
            </div>

            <p className="shrink-0 font-slab text-sm font-semibold text-forest-deep">
              {formatMoney(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-4 border-t border-line pt-3">
        <Row label="Total Items">{cartCount(items)}</Row>
        <Row label="Subtotal">{formatMoney(subtotal)}</Row>
      </dl>

      <dl className="mt-2 border-t border-line pt-3">
        <Row label="Delivery fee">
          <span className="text-xs italic text-muted">To be confirmed</span>
        </Row>
        <Row label="Taxes">
          <span className="text-xs italic text-muted">As applicable</span>
        </Row>
      </dl>

      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
        <p className="font-slab text-sm font-medium text-forest-deep">
          Estimated Total
        </p>
        <p className="font-slab text-2xl font-semibold text-forest-deep">
          {formatMoney(subtotal)}
        </p>
      </div>

      <p className="mt-3 text-xs italic leading-relaxed text-muted">
        Final charges may be confirmed by the store after verifying
        availability.
      </p>
    </Panel>
  );
}