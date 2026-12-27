"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeft } from "lucide-react";
import OrderDetail from "../../../_components/dashboard/OrderDetails";

// Order details view for /orders/<order_number>.
// NOTE: the OrderDetail component below is still mock/static content (see
// app/_components/dashboard/OrderDetails.tsx). When wired to real data,
// fetch by `orderNumber` from public.orders + order_items (RLS scopes rows
// to the signed-in user) and place replacement decisions / status updates
// here.
export default function OrderDetailView({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = use(params);

  return (
    <div className="space-y-6">
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-forest-deep"
      >
        <ArrowLeft className="size-4" />
        Back to orders
      </Link>

      <OrderDetail orderRef={orderNumber} />
    </div>
  );
}
