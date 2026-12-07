export const siteConfig = {
  name: "Village DB Food Mart",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

/**
 * Homepage SEO.
 * TODO: once the real address is known, add the city/area to the title,
 * description and keywords (e.g. "... in Poughkeepsie, NY"). For a local store
 * that is the biggest ranking lever, and "near me" keywords do nothing without it.
 */
export const homeSeo = {
  title: "Village DB Food Mart | Snacks, Groceries & Fresh Deli",
  description:
    "Shop everyday essentials, favorite snacks, groceries and fresh deli food from your neighborhood store. Order online for store pickup or local delivery.",
  keywords: [
    "neighborhood grocery store",
    "local grocery store",
    "snacks and candy online",
    "fresh deli sandwiches",
    "store pickup groceries",
    "local grocery delivery",
    "bulk grocery orders",
    "Village DB Food Mart",
  ],
};
