import Link from "next/link";
import CategoryCard, { type CategoryCardItem } from "./CategoryCard";

interface ExploreCategoriesProps {
  categories: CategoryCardItem[];
  title?: string;
  subtitle?: string;
  href?: string;
}

export default function ExploreCategories({
  categories,
  title = "Explore More Categories",
  subtitle = "Continue browsing other aisles of the store.",
  href = "/shop",
}: ExploreCategoriesProps) {
  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-slab text-[clamp(1.5rem,1.1rem+1.6vw,2rem)] font-semibold text-forest-deep">{title}</h2>
          <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
        </div>
        <Link href={href} className="rounded-pill bg-forest px-5 py-3 text-[13px] font-semibold text-white hover:bg-forest-soft">
          View All Categories <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((category) => (
          <li key={category.href}>
            <CategoryCard {...category} />
          </li>
        ))}
      </ul>
    </section>
  );
}
