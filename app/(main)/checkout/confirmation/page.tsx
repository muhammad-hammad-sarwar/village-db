import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleAlert, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import ConfirmationHero from "@/app/_components/confirmation/ConfirmationHero";
import NextSteps from "@/app/_components/confirmation/NextSteps";
import NoteCard from "@/app/_components/confirmation/NoteCard";
import OrderDetails from "@/app/_components/confirmation/OrderDetails";
import OrderedItems from "@/app/_components/confirmation/OrderedItems";
import QuickSummary from "@/app/_components/confirmation/QuickSummary";
import { DEMO_ORDER } from "@/lib/orders";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false },
};

export default function OrderConfirmationPage() {
  // TODO: load the real order (by reference) from Supabase
  const order = DEMO_ORDER;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Checkout", href: "/checkout" },
          { label: "Order Confirmation" },
        ]}
      />

      <div className="container-page pb-16 pt-8 sm:pt-10 lg:pb-24">
        <div className="mx-auto max-w-4xl space-y-6">
          <ConfirmationHero reference={order.ref} />

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
            <div className="space-y-6">
              <NextSteps />
              <OrderDetails order={order} />
              <OrderedItems items={order.items} />

              <NoteCard tone="alert" icon={CircleAlert} title="A Quick Note About Availability">
                Product availability is reviewed by our team after an order is
                submitted. If an item is unavailable, we&rsquo;ll contact you to
                discuss the available options, such as removing the item or
                choosing a suitable replacement.
              </NoteCard>

              <NoteCard tone="info" icon={ShieldCheck} title="Payment Arrangements">
                No online payment was collected during checkout. Our team will
                confirm the applicable payment arrangements when reviewing your
                order.
              </NoteCard>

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
            </div>

            <QuickSummary order={order} />
          </div>
        </div>
      </div>
    </>
  );
}