import Image from "next/image";
import { cartCount, CartItem, formatMoney } from "@/lib/cart";
import { TrashIcon } from "lucide-react";
import Panel from "../ui/Panel";
import QuantityStepper from "../ui/QuantityStepper";

export default function CartItemsPanel({ items }: { items: CartItem[] }) {
  const count = cartCount(items);

  const action = (
    <div className="flex items-center gap-4 text-xs text-muted">
      <span>
        {count} {count === 1 ? "item" : "items"}
      </span>
      <button
        type="button"
        className="inline-flex items-center gap-1.5 rounded-chip transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <TrashIcon className="size-3.5" />
        Clear all
      </button>
    </div>
  );

  return (
    <Panel title="Cart Items" action={action} flush>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 p-5">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-card bg-cream sm:size-20">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-forest">
                {item.category}
              </p>
              <h3 className="mt-0.5 font-slab text-base font-medium text-forest-deep">
                {item.name}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{item.variant}</p>
              <p className="mt-2 text-xs text-muted">
                Unit price:{" "}
                <span className="font-semibold text-ink">
                  {formatMoney(item.unitPrice)}
                </span>
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <p className="font-slab text-lg font-semibold text-forest-deep">
                {formatMoney(item.unitPrice * item.quantity)}
              </p>
              <QuantityStepper label={item.name} value={item.quantity} />
              <button
                type="button"
                aria-label={`Remove ${item.name} from cart`}
                className="inline-flex items-center gap-1.5 rounded-chip text-xs text-muted transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <TrashIcon className="size-3.5" />
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
