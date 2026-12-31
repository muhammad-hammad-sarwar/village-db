"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  SearchXIcon,
  ShieldCheck,
} from "lucide-react";
import ConfirmationHero from "../../../_components/confirmation/ConfirmationHero";
import NextSteps from "../../../_components/confirmation/NextSteps";
import NoteCard from "../../../_components/confirmation/NoteCard";
import OrderDetails from "../../../_components/confirmation/OrderDetails";
import OrderedItems from "../../../_components/confirmation/OrderedItems";
import QuickSummary from "../../../_components/confirmation/QuickSummary";
import { createClient } from "@/lib/supabase/client";
import type { CartItem } from "@/lib/cart";
import type { PlacedOrder } from "@/lib/orders";

/** Orders row as returned by the Supabase table. */
type OrderRow = {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  notes: string | null;
  subtotal: number;
  total: number;
  status: string;
  created_at: string;
};

/** Order items row as returned by the Supabase table. */
type OrderItemRow = {
  product_id: string | null;
  product_name: string;
  product_image: string | null;
  unit_price: number;
  quantity: number;
};

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "not-found" }
  | { status: "ready"; order: PlacedOrder };

function NavLinks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 rounded-pill bg-forest px-6 py-3 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        Continue Shopping
        <ArrowRight className="size-4" aria-hidden />
      </Link>
      <Link
        href="/"
        className="rounded-pill border border-line bg-white px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function ConfirmationClient() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") ?? "";

  const [state, setState] = useState<State>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // No reference to load: the not-found view below is rendered from the
    // derived value, so there is no state to set here.
    if (!ref) return;
    let active = true;

    async function load() {
      const supabase = createClient();

      // RLS scopes this to the owning user: a foreign or bad reference
      // simply returns no row instead of leaking anything.
      const { data: order, error } = await supabase
        .from("orders")
        .select("*")
        .eq("order_number", ref)
        .maybeSingle();

      if (!active) return;
      if (error) {
        setState({ status: "error" });
        return;
      }
      if (!order) {
        setState({ status: "not-found" });
        return;
      }

      const { data: itemRows, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", (order as OrderRow).id);

      if (!active) return;
      if (itemsError || !itemRows) {
        setState({ status: "error" });
        return;
      }

      const orderRow = order as OrderRow;
      const placed: PlacedOrder = {
        ref: orderRow.order_number,
        submittedAt: orderRow.created_at,
        customer: {
          name: orderRow.customer_name,
          phone: orderRow.customer_phone,
          email: orderRow.customer_email ?? undefined,
        },
        method: "pickup",
        items: (itemRows as OrderItemRow[]).map(
          (row, i): CartItem => ({
            id: row.product_id ?? row.product_name ?? String(i),
            category: "",
            name: row.product_name,
            variant: "",
            unitPrice: Math.round(row.unit_price * 100),
            image: row.product_image ?? "/products/placeholder.webp",
            quantity: row.quantity,
          }),
        ),
      };

      setState({ status: "ready", order: placed });
    }

    load();

    return () => {
      active = false;
    };
  }, [ref, reloadKey]);

  if (!ref || state.status === "not-found") {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-blush text-maroon">
            <SearchXIcon className="size-7" />
          </span>
          <h2 className="mt-5 font-slab text-2xl font-medium text-forest-deep">
            Order not found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            We couldn&rsquo;t find that order reference. It may have expired, or
            it may belong to a different account.
          </p>
          <NavLinks />
        </div>
      </div>
    );
  }

  if (state.status === "loading") {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
          <p className="text-sm text-muted">Loading your order…</p>
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-blush text-maroon">
            <CircleAlert className="size-7" />
          </span>
          <h2 className="mt-5 font-slab text-2xl font-medium text-forest-deep">
            We couldn&rsquo;t load your order
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Please try again. If the problem continues, call the store and we
            &rsquo;ll look it up with you.
          </p>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="mt-6 inline-flex rounded-pill bg-forest px-6 py-3 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Try again
          </button>
          <NavLinks />
        </div>
      </div>
    );
  }

  const { order } = state;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <ConfirmationHero reference={order.ref} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div className="space-y-6">
          <NextSteps />
          <OrderDetails order={order} />
          <OrderedItems items={order.items} />

          <NoteCard
            tone="alert"
            icon={CircleAlert}
            title="A Quick Note About Availability"
          >
            Product availability is reviewed by our team after an order is
            submitted. If an item is unavailable, we&rsquo;ll contact you to
            discuss the available options, such as removing the item or choosing
            a suitable replacement.
          </NoteCard>

          <NoteCard
            tone="info"
            icon={ShieldCheck}
            title="Store Pickup & Payment"
          >
            This order is for store pickup. No online payment was collected —
            our team will confirm the pickup details and payment arrangements
            when reviewing your order.
          </NoteCard>

          <NavLinks />
        </div>

        <QuickSummary order={order} />
      </div>
    </div>
  );
}
