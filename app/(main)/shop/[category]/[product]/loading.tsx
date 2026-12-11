export default function ProductPageSkeleton() {
  return (
    <div className="container-page py-6 lg:py-8 animate-pulse">
      {/* Breadcrumb skeleton */}
      <nav className="border-b border-line bg-paper" aria-hidden="true">
        <ol className="container-page flex items-center gap-2 py-3">
          <li className="flex items-center gap-2">
            <div className="h-4 w-12 bg-muted/30 rounded" />
            <div className="h-4 w-1 bg-muted/30 rounded" />
          </li>
          <li className="flex items-center gap-2">
            <div className="h-4 w-16 bg-muted/30 rounded" />
            <div className="h-4 w-1 bg-muted/30 rounded" />
          </li>
          <li className="flex items-center gap-2">
            <div className="h-4 w-24 bg-muted/30 rounded" />
            <div className="h-4 w-1 bg-muted/30 rounded" />
          </li>
          <li className="flex items-center gap-2">
            <div className="h-4 w-28 bg-muted/30 rounded" />
          </li>
        </ol>
      </nav>

      {/* Main product area skeleton */}
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Gallery skeleton */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-panel bg-linear-to-br from-paper to-cream">
            <div className="absolute inset-0 bg-muted/30" />
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-3">
            {[...Array(3)].map((_, i) => (
              <li key={i} className="relative aspect-square overflow-hidden rounded-card border-2 bg-linear-to-br from-paper to-cream">
                <div className="absolute inset-0 bg-muted/30" />
              </li>
            ))}
          </ul>
        </div>

        {/* Product info skeleton */}
        <div className="space-y-6">
          {/* Badge */}
          <div className="inline-block h-5 w-20 bg-muted/30 rounded-chip" />

          {/* Title */}
          <div className="h-10 w-3/4 bg-muted/30 rounded" />

          {/* Tagline */}
          <div className="h-4 w-full bg-muted/30 rounded" />
          <div className="h-4 w-5/6 bg-muted/30 rounded" />

          {/* Price & pack */}
          <div className="flex flex-wrap items-baseline gap-3 border-y border-line py-5">
            <div className="h-8 w-24 bg-muted/30 rounded" />
            <div className="h-5 w-32 bg-muted/30 rounded" />
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex gap-3">
            <div className="inline-flex h-12 items-center rounded-control border border-line bg-paper w-36">
              <div className="h-6 w-6 bg-muted/30 rounded" />
            </div>
            <div className="flex h-12 flex-1 items-center justify-center rounded-control bg-muted/30" />
          </div>

          {/* Payment note */}
          <div className="h-3 w-3/4 bg-muted/30 rounded" />

          {/* Availability info */}
          <div className="flex items-center gap-2.5 rounded-control bg-cream px-4 py-3">
            <div className="h-4 w-4 bg-muted/30 rounded" />
            <div className="h-3 w-full bg-muted/30 rounded" />
          </div>

          {/* Fulfilment options */}
          <div className="h-5 w-40 bg-muted/30 rounded" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-3 rounded-card border border-line bg-white p-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-cream">
                  <div className="h-4 w-4 bg-muted/30 rounded" />
                </div>
                <div>
                  <div className="h-4 w-24 bg-muted/30 rounded" />
                  <div className="mt-1 h-3 w-full bg-muted/30 rounded" />
                </div>
              </div>
            ))}
          </div>

          {/* Bulk order */}
          <div className="rounded-card bg-cream p-6 space-y-3">
            <div className="h-5 w-32 bg-muted/30 rounded" />
            <div className="h-3 w-full bg-muted/30 rounded" />
            <div className="h-3 w-5/6 bg-muted/30 rounded" />
            <div className="h-9 w-40 bg-muted/30 rounded-pill" />
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <section className="border-t border-line" aria-hidden="true">
        <div className="container-page py-10">
          <div className="flex gap-1 border-b border-line">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-8 w-28 bg-muted/30 rounded-t-control" />
            ))}
          </div>
          <div className="mt-6 space-y-3 max-w-2xl">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 bg-muted/30 rounded" />
            ))}
          </div>
        </div>
      </section>

      {/* Related products skeleton */}
      <section className="border-t border-line" aria-hidden="true">
        <div className="container-page section-y">
          <div className="mb-7">
            <div className="h-8 w-3/12 bg-muted/30 rounded" />
            <div className="mt-1 h-4 w-4/12 bg-muted/30 rounded" />
          </div>
          <ul className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <li key={i}>
                <div className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
                  <div className="relative flex aspect-square items-center justify-center bg-linear-to-br from-[#f7f1e1] to-[#ede2c7]">
                    <div className="w-[57%] h-[57%] bg-muted/30 rounded" />
                  </div>
                  <div className="flex flex-1 flex-col p-4.5 space-y-2">
                    <div className="h-6 w-3/4 bg-muted/30 rounded" />
                    <div className="h-4 w-full bg-muted/30 rounded" />
                    <div className="h-3 w-1/2 bg-muted/30 rounded" />
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <div className="h-7 w-1/3 bg-muted/30 rounded" />
                      <div className="size-9 bg-muted/30 rounded-pill" />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}