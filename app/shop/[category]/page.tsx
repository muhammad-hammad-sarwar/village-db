import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BulkOrderBanner from "../../_components/common/BulkOrderBanner";
import ExploreCategories from "../../_components/common/ExploreCategories";
import CategoryHero from "../../_components/shop/CategoryHero";
import ProductCatalog from "../../_components/shop/ProductCatalog";
import SnacksHeroArt from "../../_components/shop/SnacksHeroArt";
import { categoryPages } from "@/lib/categoryPages";
import { exploreCategories } from "@/lib/exploreCategories";
import Breadcrumbs from "@/app/_components/ui/Breadcrumbs";

// export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryPages).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  return { title: categoryPages[category]?.title };
}

export default async function CategoryPage({
  params,
}: PageProps<"/shop/[category]">) {
  const { category } = await params;
  const content = categoryPages[category];
  if (!content) notFound();

  return (
    <div className="container-page pt-5 pb-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop All", href: "/shop" },
          { label: content.title },
        ]}
      />

      <div className="mt-3 mb-9">
        {/* Only one hero illustration exists so far */}
        <CategoryHero
          title={content.title}
          description={content.intro}
          note={content.note}
          art={<SnacksHeroArt />}
        />
      </div>

      {/* key resets filters and page number when the category changes */}
      <ProductCatalog key={category} {...content.catalog} />

      <div className="mt-24 space-y-20">
        <BulkOrderBanner
          eyebrow={content.bulkEyebrow}
          description={content.bulkDescription}
        />
        <ExploreCategories categories={exploreCategories} />
      </div>
    </div>
  );
}
