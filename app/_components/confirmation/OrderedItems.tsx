import Image from "next/image";
import CheckoutStep from "../checkout/CheckoutStep";
import SummaryRow from "../ui/SummaryRow";
import {
  cartCount,
  cartSubtotal,
  formatMoney,
  type CartItem,
} from "@/lib/cart";

export default function OrderedItems({ items }: { items: CartItem[] }) {
  const subtotal = cartSubtotal(items);

  return (
    <CheckoutStep step={3} title="Ordered Items">
      <ul className="divide-y divide-line border-t border-line">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 py-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-control bg-cream">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="56px"
                className="object-contain p-2"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-slab text-sm font-medium text-forest-deep">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs text-muted">{item.variant}</p>
              <p className="mt-0.5 text-xs text-muted">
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

      <dl className="border-t border-line pt-3">
        <SummaryRow label="Total Items">{cartCount(items)}</SummaryRow>
        <SummaryRow label="Subtotal">{formatMoney(subtotal)}</SummaryRow>
      </dl>

      <dl className="mt-2 border-t border-line pt-3">
        <SummaryRow label="Delivery fee">
          <span className="text-xs italic text-muted">To be confirmed</span>
        </SummaryRow>
        <SummaryRow label="Taxes">
          <span className="text-xs italic text-muted">As applicable</span>
        </SummaryRow>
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
        Final charges may be confirmed by our team after reviewing your order.
      </p>
    </CheckoutStep>
  );
}