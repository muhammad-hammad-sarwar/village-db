import type { ReactNode } from "react";
import DecorCircle from "../common/DecorCircle";
import { Eyebrow } from "../common/Hero";

interface CategoryHeroProps {
  title: string;
  description: string;
  note?: string;
  eyebrow?: string;
  art: ReactNode;
}

export default function CategoryHero({
  title,
  description,
  note,
  eyebrow = "Explore our collection",
  art,
}: CategoryHeroProps) {
  return (
    <header className="relative isolate grid items-center gap-8 overflow-hidden rounded-panel border border-line bg-cream p-6 sm:p-11 lg:grid-cols-2 lg:py-16">
      <DecorCircle />
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="heading-section mt-4 !font-bold">{title}</h1>
        <p className="mt-4 max-w-lg leading-relaxed text-muted">
          {description}
        </p>
        {note && (
          <p className="mt-8 text-[13px] font-semibold text-forest-deep">
            <span aria-hidden="true" className="mr-2">
              ✓
            </span>
            {note}
          </p>
        )}
      </div>
      <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-gradient-to-br from-[#f7e8c6] to-[#ecc98a] shadow-card">
        {art}
      </div>
    </header>
  );
}
