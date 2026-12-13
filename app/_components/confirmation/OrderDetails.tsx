import CheckoutStep from "../checkout/CheckoutStep";
import { BasketIcon, TruckIcon } from "../ui/icons";
import {
  formatSubmitted,
  maskPhone,
  methodInfo,
  type PlacedOrder,
} from "@/lib/orders";

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 break-words text-sm font-medium text-forest-deep">
        {children}
      </dd>
    </div>
  );
}

export default function OrderDetails({ order }: { order: PlacedOrder }) {
  const method = methodInfo[order.method];
  const MethodIcon = order.method === "pickup" ? BasketIcon : TruckIcon;

  return (
    <CheckoutStep step={2} title="Your Order Details">
      <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <Detail label="Order Reference">
          <span className="font-bold">{order.ref}</span>
        </Detail>
        <Detail label="Submitted">{formatSubmitted(order.submittedAt)}</Detail>
        <Detail label="Customer Name">{order.customer.name}</Detail>
        <Detail label="Mobile Number">{maskPhone(order.customer.phone)}</Detail>
        <Detail label="Email Address">
          {order.customer.email ?? <span className="text-muted">Not provided</span>}
        </Detail>
        <Detail label="Order Method">{method.title}</Detail>
      </dl>

      <div className="mt-6 flex items-center gap-3 rounded-card border border-line bg-paper p-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-control bg-white text-forest shadow-card">
          <MethodIcon className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-forest-deep">{method.title}</p>
          <p className="mt-0.5 text-xs text-muted">{method.note}</p>
        </div>
      </div>
    </CheckoutStep>
  );
}