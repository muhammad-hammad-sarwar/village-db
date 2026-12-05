import Link from "next/link";
import type { ReactNode } from "react";

export interface CategoryCardItem {
  title: string;
  href: string;
  art: ReactNode;
  /** Tailwind classes for the image background */
  background: string;
}

export default function CategoryCard({ title, href, art, background }: CategoryCardItem) {
  return (
    <Link
      href={href}
      className="group block h-full overflow-hidden rounded-card border border-line bg-white transition-shadow hover:shadow-card"
    >
      <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${background}`}>{art}</div>
      <div className="p-5">
        <h3 className="font-slab text-[1.0625rem] font-semibold text-forest-deep">{title}</h3>
        <p className="mt-2 text-[13px] font-semibold text-forest">
          Explore <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </p>
      </div>
    </Link>
  );
}
