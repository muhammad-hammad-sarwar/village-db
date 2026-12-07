const TABS = ["Description", "Product Details", "Pickup & Delivery"];

/** Static for now: tab labels are display only, the Description is always shown. */
export default function ProductTabs({ description }: { description: string }) {
  return (
    <div>
      <div className="flex gap-1 border-b border-line">
        {TABS.map((label, i) => (
          <span
            key={label}
            className={`-mb-px rounded-t-control border border-b-0 px-4 py-2.5 text-xs font-semibold ${
              i === 0
                ? "border-line bg-paper text-forest-deep"
                : "border-transparent text-muted"
            }`}
          >
            {label}
          </span>
        ))}
      </div>
      <p className="max-w-2xl pt-6 text-[13px] leading-relaxed text-ink">
        {description}
      </p>
    </div>
  );
}
