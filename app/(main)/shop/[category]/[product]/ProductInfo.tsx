"use client";

import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import Link from "next/link";
import type { Product } from "@/types/product";
import { getPackLabel } from "@/lib/products";
import { addToCart, incrementQuantity, decrementQuantity } from "@/features/cart/cartSlice";
import { selectCartItemQuantity } from "@/features/cart/cartSelectors";
import { Icon } from "@/app/_components/product/Icon";
import WishlistHeart from "@/app/_components/wishlist/WishlistHeart";

interface ProductInfoProps {
  product: Product;
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function FulfilmentCard({
  icon,
  title,
  text,
}: {
  icon: "bag" | "truck";
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3 rounded-card border border-line bg-white p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-cream text-forest-soft">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <div>
        <h3 className="text-[13px] font-semibold text-forest-deep">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
      </div>
    </div>
  );
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const dispatch = useAppDispatch();
  const pack = getPackLabel(product);
  const quantityInCart = useAppSelector((state) => selectCartItemQuantity(state, product.id));

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleIncrement = () => {
    dispatch(incrementQuantity(product.id));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity(product.id));
  };

  return (
    <div>
      <span className="inline-block rounded-chip bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-soft">
        {product.badge}
      </span>
      <h1 className="mt-4 font-slab text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] font-semibold leading-tight text-forest-deep">
        {product.name}
      </h1>
      <p className="mt-3 text-sm text-muted">
        {product.tagline ?? product.description}
      </p>

      <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-line py-5">
        <span className="text-2xl font-bold text-forest-deep">
          {money.format(product.price)}
        </span>
        {pack && (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-muted"
            />
            {pack}
          </span>
        )}
      </div>

      {/* Quantity selector and Add to Cart */}
      <div className="mt-5 flex gap-3">
        <div className="inline-flex h-12 items-center rounded-control border border-line bg-paper">
          <button
            type="button"
            onClick={handleDecrement}
            disabled={quantityInCart <= 0}
            aria-label={`Decrease quantity of ${product.name}`}
            className="grid h-full w-10 place-items-center text-forest-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors hover:bg-cream"
          >
            <Icon name="minus" />
          </button>
          <span className="w-8 text-center text-sm font-semibold tabular-nums text-forest-deep">
            {Math.max(quantityInCart, 1)}
          </span>
          <button
            type="button"
            onClick={handleIncrement}
            aria-label={`Increase quantity of ${product.name}`}
            className="grid h-full w-10 place-items-center text-forest-deep transition-colors hover:bg-cream"
          >
            <Icon name="plus" />
          </button>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-control bg-forest text-sm font-semibold text-white transition hover:bg-forest-deep"
        >
          <Icon name="cart" className="h-[18px] w-[18px]" />
          {quantityInCart > 0 ? "Update Cart" : "Add to Cart"}
        </button>
        <WishlistHeart
          productId={product.id}
          productName={product.name}
          variant="pill"
        />
      </div>

      <p className="mt-3 text-xs italic text-muted">
        Order online and pay when you collect or receive your order.
      </p>

      <div className="mt-5 flex items-center gap-2.5 rounded-control bg-cream px-4 py-3 text-xs text-ink">
        <Icon name="info" className="h-4 w-4 shrink-0 text-forest-soft" />
        Product availability is confirmed by our team after ordering.
      </div>

      <h2 className="mt-8 font-slab text-base font-semibold text-forest-deep">
        How Would You Like to Receive Your Order?
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <FulfilmentCard
          icon="bag"
          title="Store Pickup"
          text="Choose store pickup and collect your order when our team confirms it's ready."
        />
        <FulfilmentCard
          icon="truck"
          title="Local Delivery"
          text="Prefer to stay home? Choose local delivery if your address is within our delivery area."
        />
      </div>

      <div className="mt-6 rounded-card bg-cream p-6">
        <h2 className="font-slab text-base font-semibold text-forest-deep">
          Need a Larger Quantity?
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Ordering for a gathering, event or business? You can add
          multiple units to your cart or submit a separate bulk order
          request.
        </p>
        <Link
          href="/bulk-orders"
          className="mt-4 inline-flex items-center gap-1.5 rounded-pill bg-forest px-4 py-2.5 text-xs font-semibold text-white hover:bg-forest-deep"
        >
          Request a Bulk Order{" "}
          <Icon name="arrow" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}