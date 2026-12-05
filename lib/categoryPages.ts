import { ProductCatalogProps } from "@/app/_components/shop/ProductCatalog";
import { snacks } from "./snacks";

export interface CategoryPageContent {
  title: string;
  intro: string;
  note: string;
  bulkEyebrow: string;
  bulkDescription: string;
  catalog: ProductCatalogProps;
}

/** One entry per category. The key is the URL: /shop/<key> */
export const categoryPages: Record<string, CategoryPageContent> = {
  "snacks-candy": {
    title: "Snacks & Candy",
    intro:
      "From crunchy favorites to sweet little treats, discover snacks and confectionery for every craving.",
    note: "Explore our selection of everyday favorites.",
    bulkEyebrow: "Stocking up on your favorites?",
    bulkDescription:
      "Need larger quantities for an event, gathering or business? Place a bulk order request and let our team help arrange it.",
    catalog: {
      products: snacks,
      tabKey: "subcategory",
      allTabLabel: "All Snacks",
      allHeading: "All Snacks & Candy",
      description: "Browse our selection of sweet and savory favorites.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [
        {
          key: "subcategory",
          title: "Subcategory",
          showCount: true,
          options: [
            "Chips & Crisps",
            "Candies",
            "Chocolates",
            "Biscuits & Cookies",
            "Gum & Mints",
          ],
        },
        {
          key: "brand",
          title: "Brand",
          options: [
            "Sweet Creek",
            "Golden Harvest",
            "Crunch Time",
            "Village DB",
            "Fresh Bite",
          ],
        },
        {
          key: "packType",
          title: "Product Type",
          options: [
            "Individual Packs",
            "Multipacks",
            "Family Size",
            "Variety Packs",
          ],
        },
      ],
    },
  },
};
