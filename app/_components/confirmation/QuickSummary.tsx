import { CircleAlert, Mail, Phone, User } from "lucide-react";
import Panel from "../ui/Panel";
import SummaryRow from "../ui/SummaryRow";
import { cartCount, cartSubtotal, formatMoney } from "@/lib/cart";
import { maskPhone, methodInfo, type PlacedOrder } from "@/lib/orders";

export default function QuickSummary({ order }: { order: PlacedOrder }) {
  const { customer } = order;

  return (
    <Panel title="Quick Summary" className="lg:sticky lg:top-24">
      <div className="rounded-card bg-cream/60 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
          Contact
        </p>
        <ul className="mt-3 space-y-2 text-xs text-ink">
          <li className="flex items-center gap-2.5">
            <User className="size-3.5 shrink-0 text-muted" aria-hidden />
            {customer.name}
          </li>
          <li className="flex items-center gap-2.5">
            <Phone className="size-3.5 shrink-0 text-muted" aria-hidden />
            {maskPhone(customer.phone)}
          </li>
          {customer.email && (
            <li className="flex items-center gap-2.5 break-all">
              <Mail className="size-3.5 shrink-0 text-muted" aria-hidden />
              {customer.email}
            </li>
          )}
        </ul>
      </div>

      <dl className="mt-4 text-xs">
        <SummaryRow label="Reference">
          <span className="font-semibold text-forest-deep">{order.ref}</span>
        </SummaryRow>
        <SummaryRow label="Items">{cartCount(order.items)}</SummaryRow>
        <SummaryRow label="Method">{methodInfo[order.method].title}</SummaryRow>
        <SummaryRow label="Subtotal">
          <span className="font-semibold text-forest-deep">
            {formatMoney(cartSubtotal(order.items))}
          </span>
        </SummaryRow>
      </dl>

      <div className="mt-4 flex items-center gap-3 rounded-card border border-line border-l-2 border-l-maroon bg-white p-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-control bg-blush text-maroon">
          <CircleAlert className="size-4" aria-hidden />
        </span>
        <p className="text-xs leading-relaxed text-ink">
          Our team will reach out shortly to confirm your order details.
        </p>
      </div>
    </Panel>
  );
}