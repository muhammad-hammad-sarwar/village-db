import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";
import ConfirmationClient from "./ConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false },
};

export default function OrderConfirmationPage() {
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
        {/* useSearchParams requires a Suspense boundary under static rendering */}
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl">
              <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
                <p className="text-sm text-muted">Loading your order…</p>
              </div>
            </div>
          }
        >
          <ConfirmationClient />
        </Suspense>
      </div>
    </>
  );
}
