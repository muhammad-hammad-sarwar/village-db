"use client";

import Breadcrumbs from "../../_components/ui/Breadcrumbs";
import CartItemsPanel from "../../_components/cart/CartItemsPanel";
import FulfillmentChoice from "../../_components/cart/FulfillmentChoice";
import BulkOrderBanner from "../../_components/cart/BulkOrderBanner";
import OrderSummary from "../../_components/cart/OrderSummary";

export default function CartPageClient() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shopping Cart" }]}
      />

      <div className="container-page pb-16 pt-10 sm:pt-12 lg:pb-24">
        <h1 className="heading-section">Your Shopping Cart</h1>
        <p className="mt-2 text-sm text-muted">
          Review your selections before placing your order.
        </p>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="space-y-6">
            <CartItemsPanel />
            <FulfillmentChoice />
            <BulkOrderBanner />
          </div>
          <OrderSummary />
        </div>
      </div>
    </>
  );
}