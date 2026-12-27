import { Suspense } from "react";
import OrderDetailView from "./OrderDetailView";

// The client view reads `params` (via React's `use`); under PPR that
// dynamic access must sit inside a Suspense boundary, so the page itself
// stays a static server shell.
export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4" aria-hidden="true">
          <div className="h-5 w-32 animate-pulse rounded-control bg-line/60" />
          <div className="h-40 animate-pulse rounded-card bg-line/60" />
        </div>
      }
    >
      <OrderDetailView params={params} />
    </Suspense>
  );
}
