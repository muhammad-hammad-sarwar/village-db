import type { ProductCatalogProps } from "@/app/_components/shop/ProductCatalog";

/**
 * Static UI config for a department catalogue. The data-carrying props
 * (`products`, `totalCount`, `allCount`, `safePage`, `optionCounts`) are
 * supplied by the server at render time (see lib/shopData.ts).
 */
export type CategoryCatalogConfig = Omit<
  ProductCatalogProps,
  "products" | "totalCount" | "allCount" | "safePage" | "optionCounts"
>;

export interface CategoryPageContent {
  title: string;
  intro: string;
  note: string;
  bulkEyebrow: string;
  bulkDescription: string;
  catalog: CategoryCatalogConfig;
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
  groceries: {
    title: "Groceries",
    intro:
      "Stock your kitchen with everyday essentials, pantry staples and cooking ingredients for all your favorite meals.",
    note: "Everything you need to keep your kitchen stocked.",
    bulkEyebrow: "Stocking up your pantry?",
    bulkDescription:
      "Need groceries in larger quantities for your household, restaurant, event or business? Submit a bulk order request and let our team help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Groceries",
      allHeading: "All Groceries",
      description:
        "Explore everyday essentials, pantry staples and cooking ingredients.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [
        {
          key: "subcategory",
          title: "Category",
          showCount: true,
          options: [
            "Rice & Grains",
            "Flour & Baking",
            "Pasta & Noodles",
            "Cooking Oils & Ghee",
            "Spices & Seasonings",
            "Sauces & Condiments",
            "Canned & Packaged Foods",
            "Breakfast & Spreads",
            "Tea & Coffee",
            "Beverages",
            "Sugar & Sweeteners",
          ],
        },
        {
          key: "brand",
          title: "Brand",
          options: [
            "Village DB",
            "Golden Harvest",
            "Fresh Fields",
            "Daily Choice",
            "Nature's Best",
          ],
        },
        {
          key: "packType",
          title: "Pack Type",
          options: ["Single Packs", "Family Size", "Bulk Packs", "Multipacks"],
        },
      ],
    },
  },
  "personal-care": {
    title: "Personal Care",
    intro:
      "Discover everyday personal care essentials, from skincare and haircare to hygiene and grooming products.",
    note: "Everyday essentials for your personal care routine.",
    bulkEyebrow: "Buying for your household or business?",
    bulkDescription:
      "Need personal care products in larger quantities for your family, workplace, salon or business? Submit a bulk order request and our team will help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Personal Care",
      allHeading: "All Personal Care Products",
      description:
        "Browse skincare, haircare, hygiene and everyday grooming essentials.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [
        {
          key: "subcategory",
          title: "Category",
          showCount: true,
          options: [
            "Bath & Body",
            "Skin Care",
            "Hair Care",
            "Oral Care",
            "Deodorants & Fragrances",
            "Shaving & Grooming",
            "Feminine Care",
            "Hand & Foot Care",
            "Personal Hygiene",
          ],
        },
        {
          key: "brand",
          title: "Brand",
          options: [
            "Dove",
            "Nivea",
            "Pampers",
            "Head & Shoulders",
            "Colgate",
            "Gillette",
            "Village DB",
          ],
        },
        {
          key: "packType",
          title: "Pack Type",
          options: [
            "Single Items",
            "Travel Size",
            "Family Packs",
            "Value Packs",
            "Multipacks",
          ],
        },
      ],
    },
  },
  "baby-essentials": {
    title: "Baby Essentials",
    intro:
      "Find everyday essentials for your little ones, from diapers and baby care to feeding supplies and baby food.",
    note: "Explore everyday essentials for your growing family.",
    bulkEyebrow: "Stocking up on baby essentials?",
    bulkDescription:
      "Need diapers, wipes, feeding supplies or other baby essentials in larger quantities? Submit a bulk order request and let our team help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Baby Essentials",
      allHeading: "All Baby Essentials",
      description:
        "Browse baby care, feeding, hygiene and everyday essentials for little ones.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [
        {
          key: "subcategory",
          title: "Category",
          showCount: true,
          options: [
            "Diapers & Pull-Ups",
            "Baby Wipes",
            "Baby Bath & Skincare",
            "Baby Food & Snacks",
            "Formula & Milk",
            "Feeding & Nursing",
            "Baby Hygiene",
            "Baby Health & Safety",
            "Baby Accessories",
          ],
        },
        {
          key: "brand",
          title: "Brand",
          options: [
            "Pampers",
            "Huggies",
            "Johnson's Baby",
            "Nestlé",
            "Similac",
            "Gerber",
            "Village DB",
          ],
        },
        {
          key: "packType",
          title: "Pack Type",
          options: [
            "Single Items",
            "Small Packs",
            "Value Packs",
            "Family Packs",
            "Multipacks",
          ],
        },
      ],
    },
  },
  "fresh-deli": {
    title: "Fresh Deli",
    intro:
      "Explore fresh cuts, quality deli selections and ready-to-prepare favorites for everyday meals and special occasions.",
    note: "Fresh selections for your kitchen and dining table.",
    bulkEyebrow: "Planning a gathering or bulk order?",
    bulkDescription:
      "Ordering fresh meat, deli selections or larger quantities for an event or business? Submit a bulk order request and our team will help coordinate your order.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Fresh Deli",
      allHeading: "All Fresh Deli",
      description:
        "Discover fresh cuts, deli favorites and convenient ready-to-cook selections.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [
        {
          key: "subcategory",
          title: "Category",
          showCount: true,
          options: [
            "Fresh Meals",
            "Milkshakes",
            "Smoothies",
            "Fresh Beef",
            "Fresh Chicken",
            "Fresh Lamb & Mutton",
            "Fresh Seafood",
            "Deli Meats & Cold Cuts",
            "Cheese & Dairy",
            "Marinated Meats",
            "Ready-to-Cook",
          ],
        },
        {
          key: "brand",
          title: "Brand",
          options: [
            "Village DB",
            "Fresh Fields",
            "Prime Cuts",
            "Golden Harvest",
            "Farm Fresh",
          ],
        },
        {
          key: "packType",
          title: "Pack Type",
          options: [
            "Individual Portions",
            "Family Packs",
            "Bulk Packs",
            "Freshly Packed",
          ],
        },
      ],
    },
  },
  chocolates: {
    title: "Chocolates",
    intro: "Bars, cups and candies for every chocolate craving.",
    note: "Explore our selection of everyday favorites.",
    bulkEyebrow: "Need a larger quantity?",
    bulkDescription:
      "Submit a bulk order request and let our team help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Chocolates",
      allHeading: "All Chocolates",
      description: "Bars, cups and candies for every chocolate craving.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [{ key: "brand", title: "Brand", options: [] }],
    },
  },
  drinks: {
    title: "Drinks",
    intro: "Water, soda, tea and chilled coffee, ready to grab.",
    note: "Explore our selection of everyday favorites.",
    bulkEyebrow: "Need a larger quantity?",
    bulkDescription:
      "Submit a bulk order request and let our team help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Drinks",
      allHeading: "All Drinks",
      description: "Water, soda, tea and chilled coffee, ready to grab.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [{ key: "brand", title: "Brand", options: [] }],
    },
  },
  "fresh-food": {
    title: "Fresh Food",
    intro: "Hot coffee, breakfast sandwiches and fresh bakery favorites.",
    note: "Explore our selection of everyday favorites.",
    bulkEyebrow: "Need a larger quantity?",
    bulkDescription:
      "Submit a bulk order request and let our team help arrange it.",
    catalog: {
      tabKey: "subcategory",
      allTabLabel: "All Fresh Food",
      allHeading: "All Fresh Food",
      description: "Hot coffee, breakfast sandwiches and fresh bakery favorites.",
      pageSize: 8,
      filterTitle: "Filter By",
      clearLabel: "Clear Filters",
      priceTitle: "Price",
      sortPrefix: "",
      groups: [{ key: "brand", title: "Brand", options: [] }],
    },
  },
};
