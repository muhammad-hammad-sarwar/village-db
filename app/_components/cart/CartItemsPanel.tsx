"use client";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { TrashIcon } from "lucide-react";
import Panel from "../ui/Panel";
import QuantityStepper from "../ui/QuantityStepper";
import {
  selectCartItems,
  selectCartTotalQuantity,
} from "@/features/cart/cartSelectors";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "@/features/cart/cartSlice";
import { formatMoney } from "@/lib/cart";

export default function CartItemsPanel() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartTotalQuantity);

  const action = (
    <div className="flex items-center gap-4 text-xs text-muted">
      <span>
        {count} {count === 1 ? "item" : "items"}
      </span>
      <button
        type="button"
        onClick={() => dispatch(clearCart())}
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
          <li key={item.product.id} className="flex gap-4 p-5">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-card bg-cream sm:size-20">
              <Image
                src={
                  item.product.images[0]?.src ?? "/products/placeholder.webp"
                }
                alt=""
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-forest">
                {item.product.category}
              </p>
              <h3 className="mt-0.5 font-slab text-base font-medium text-forest-deep">
                {item.product.name}
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                {item.product.packLabel ??
                  item.product.description.split("·").pop()?.trim() ??
                  ""}
              </p>
              <p className="mt-2 text-xs text-muted">
                Unit price:{" "}
                <span className="font-semibold text-ink">
                  {formatMoney(Math.round(item.product.price * 100))}
                </span>
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <p className="font-slab text-lg font-semibold text-forest-deep">
                {formatMoney(
                  Math.round(item.product.price * item.quantity * 100),
                )}
              </p>
              <QuantityStepper
                label={item.product.name}
                value={item.quantity}
                min={1}
                max={99}
                onIncrement={() => dispatch(incrementQuantity(item.product.id))}
                onDecrement={() => dispatch(decrementQuantity(item.product.id))}
              />
              <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.product.id))}
                aria-label={`Remove ${item.product.name} from cart`}
                className="inline-flex items-center gap-1.5 rounded-chip text-xs text-muted transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <TrashIcon className="size-3.5" />
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      {items.length === 0 && (
        <div className="py-10 text-center text-muted">Your cart is empty</div>
      )}
    </Panel>
  );
}
