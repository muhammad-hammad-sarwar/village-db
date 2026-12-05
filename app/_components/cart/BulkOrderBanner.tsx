import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BulkOrderBanner() {
  return (
    <aside className="flex flex-col gap-4 rounded-card border border-sand bg-cream p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-md">
        <h2 className="font-slab text-lg font-medium text-forest-deep">
          Ordering for More Than Just Yourself?
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          Need larger quantities or planning a bigger purchase? Send our team a
          bulk order request.
        </p>
      </div>
      <Link
        href="/bulk-orders"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill bg-forest px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        Explore Bulk Ordering
        <ArrowRight className="size-4" />
      </Link>
    </aside>
  );
}
