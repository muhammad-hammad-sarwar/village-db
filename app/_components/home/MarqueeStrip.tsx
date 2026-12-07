import { marqueeItems } from "@/lib/home";

export default function MarqueeStrip() {
  return (
    <div className="bg-forest-deep py-4">
      <ul className="container-page flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-medium uppercase tracking-[0.3em] text-cream/90">
        {marqueeItems.map((item, i) => (
          <li key={item} className="flex items-center gap-6">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="hidden text-cream/40 sm:inline"
              >
                ·
              </span>
            )}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
