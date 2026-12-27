"use client";

import Link from "next/link";
import { CheckIcon } from "lucide-react";
import Breadcrumbs from "../../_components/ui/Breadcrumbs";
import CheckoutForm from "../../_components/checkout/CheckoutForm";
import CheckoutSummary from "../../_components/checkout/CheckoutSummary";
import RequireAuth from "../../_components/auth/RequireAuth";
import { selectCartItems } from "@/features/cart/cartSelectors";
import { useAppSelector } from "@/lib/redux/hooks";

export default function CheckoutPageClient() {
  const items = useAppSelector(selectCartItems);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shopping Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <div className="container-page pb-16 pt-10 sm:pt-12 lg:pb-24">
        <h1 className="heading-section">Complete Your Order</h1>
        <p className="mt-2 text-sm text-muted">
          Just a few details and we&rsquo;ll take it from here.
        </p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-pill bg-mist px-3.5 py-1.5 text-xs text-forest-deep">
          <CheckIcon className="size-3.5" aria-hidden />
          Your order will be reviewed by our team before it is finalized.
        </p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-card border border-line bg-white p-10 text-center shadow-card">
            <p className="font-slab text-lg font-medium text-forest-deep">
              Your cart is empty
            </p>
            <p className="mt-1 text-sm text-muted">
              Add a few items before checking out.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex rounded-pill bg-forest px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-forest-soft"
            >
              Browse the Shop
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <RequireAuth>
              <CheckoutForm />
            </RequireAuth>
            <CheckoutSummary />
          </div>
        )}
      </div>
    </>
  );
}
