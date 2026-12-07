import type { CategoryTile, HowItWorksStep } from "../types/home";

export const marqueeItems = [
  "Everyday Essentials",
  "Fresh Favorites",
  "Something for Everyone",
  "Neighborhood Market",
];

/**
 * Order matters: index 0 is the large tile, 1-2 are stacked beside it,
 * 3-5 are the bottom row.
 */
export const categoryTiles: CategoryTile[] = [
  {
    label: "Snacks & Candy",
    href: "/shop?category=Snacks%20%26%20Candy",
    art: "snacks",
  },
  {
    label: "Chocolates",
    href: "/shop?category=Chocolates",
    art: "chocolates",
  },
  {
    label: "Groceries",
    href: "/shop?category=Groceries",
    art: "groceries",
  },
  {
    label: "Personal Care",
    href: "/shop?category=Personal%20Care",
    art: "personal-care",
  },
  {
    label: "Baby Essentials",
    href: "/shop?category=Baby%20Essentials",
    art: "baby",
  },
  {
    label: "Fresh Food & Drinks",
    href: "/shop?category=Fresh%20Food",
    art: "fresh",
  },
];

/** Product ids shown in "Little Things You'll Love" */
export const featuredProductIds = [
  "chocolate-bar",
  "potato-chips",
  "packaged-biscuits",
  "fruit-juice",
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: "Step 01",
    title: "Browse Your Favorites",
    text: "Explore our store and add the products you love to your cart.",
  },
  {
    step: "Step 02",
    title: "Choose Pickup or Delivery",
    text: "Select the option that works best for you when placing your order.",
  },
  {
    step: "Step 03",
    title: "We Prepare Your Order",
    text: "Our team reviews your order and confirms product availability.",
  },
];
