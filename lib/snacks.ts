import type { Product } from "../types/product";

type Snack = Omit<Product, "category" | "type">;

// Placeholder catalogue. The first 8 come from the design; the rest (page 2),
// plus every brand and pack type, are made up. Replace with real data later.

const items: Product[] = [
  {
    id: "chocolate-bar",
    name: "Classic Chocolate Bar",
    description: "Rich milk chocolate · 50g",
    price: 2.49,
    badge: "Chocolates",
    art: "chocolate",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chocolates",
    brand: "Sweet Creek",
    packType: "Individual Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1737976685095-833ed51e7fcc?auto=format&fit=crop&w=900&q=85",
        alt: "Classic chocolate bar",
      },
    ],
  },
  {
    id: "potato-chips",
    name: "Salted Potato Chips",
    description: "Crispy & salted · 150g",
    price: 3.29,
    badge: "Chips",
    art: "chips",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chips & Crisps",
    brand: "Golden Harvest",
    packType: "Family Size",
    images: [
      {
        src: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=900&q=85",
        alt: "Salted potato chips",
      },
    ],
  },
  {
    id: "fruit-candy",
    name: "Assorted Fruit Candy",
    description: "Mixed fruit flavors · 200g",
    price: 4.15,
    badge: "Candy",
    art: "candy",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Candies",
    brand: "Sweet Creek",
    packType: "Variety Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1628669331569-c8dd17341a62?auto=format&fit=crop&w=900&q=85",
        alt: "Assorted fruit candy",
      },
    ],
  },
  {
    id: "chocolate-cookies",
    name: "Chocolate Cookies",
    description: "Cocoa crunch · 220g",
    price: 3.95,
    badge: "Cookies",
    art: "cookies",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Biscuits & Cookies",
    brand: "Golden Harvest",
    packType: "Multipacks",
    images: [
      {
        src: "https://images.unsplash.com/photo-1728719846890-7e6ff71d44aa?auto=format&fit=crop&w=900&q=85",
        alt: "Chocolate cookies",
      },
    ],
  },
  {
    id: "sour-candy",
    name: "Sour Candy Pack",
    description: "Tangy twists · 180g",
    price: 3.75,
    badge: "Candy",
    art: "sour-candy",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Candies",
    brand: "Fresh Bite",
    packType: "Individual Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1628669331569-c8dd17341a62?auto=format&fit=crop&w=900&q=85",
        alt: "Colorful sour candy",
      },
    ],
  },
  {
    id: "cheese-chips",
    name: "Cheese Flavored Chips",
    description: "Sharp cheddar · 160g",
    price: 3.49,
    badge: "Chips",
    art: "cheese-chips",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chips & Crisps",
    brand: "Crunch Time",
    packType: "Family Size",
    images: [
      {
        src: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=900&q=85",
        alt: "Cheese flavored potato chips",
      },
    ],
  },
  {
    id: "mint-gum",
    name: "Mint Gum Pack",
    description: "Fresh peppermint · 12 pieces",
    price: 1.99,
    badge: "Gum",
    art: "gum",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Gum & Mints",
    brand: "Fresh Bite",
    packType: "Individual Packs",
    images: [
      {
        src: "https://www.test-aankoop.be/-/media/ta-hline/images/home/diseases%20and%20medications/medicine/dossier/misselijkheid/adobestock199718204-645pxlarge.jpg?h=430&mw=660&w=645",
        alt: "Mint chewing gum",
      },
    ],
  },
  {
    id: "biscuit-pack",
    name: "Assorted Biscuit Pack",
    description: "Buttery mix · 250g",
    price: 4.25,
    badge: "Biscuits",
    art: "biscuits",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Biscuits & Cookies",
    brand: "Village DB",
    packType: "Variety Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1728719846890-7e6ff71d44aa?auto=format&fit=crop&w=900&q=85",
        alt: "Assorted biscuits",
      },
    ],
  },
  {
    id: "dark-chocolate",
    name: "Dark Chocolate Bar",
    description: "70% cocoa · 80g",
    price: 2.99,
    badge: "Chocolates",
    art: "chocolate",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chocolates",
    brand: "Village DB",
    packType: "Individual Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1737976685095-833ed51e7fcc?auto=format&fit=crop&w=900&q=85",
        alt: "Dark chocolate",
      },
    ],
  },
  {
    id: "bbq-chips",
    name: "Barbecue Chips",
    description: "Smoky & sweet · 150g",
    price: 3.39,
    badge: "Chips",
    art: "cheese-chips",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chips & Crisps",
    brand: "Crunch Time",
    packType: "Multipacks",
    images: [
      {
        src: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=900&q=85",
        alt: "Barbecue potato chips",
      },
    ],
  },
  {
    id: "gummy-mix",
    name: "Gummy Candy Mix",
    description: "Soft & chewy · 220g",
    price: 3.59,
    badge: "Candy",
    art: "candy",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Candies",
    brand: "Sweet Creek",
    packType: "Family Size",
    images: [
      {
        src: "https://images.unsplash.com/photo-1628669331569-c8dd17341a62?auto=format&fit=crop&w=900&q=85",
        alt: "Gummy candy mix",
      },
    ],
  },
  {
    id: "spearmint-gum",
    name: "Spearmint Gum",
    description: "Cool spearmint · 12 pieces",
    price: 1.89,
    badge: "Gum",
    art: "gum",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Gum & Mints",
    brand: "Fresh Bite",
    packType: "Multipacks",
    images: [
      {
        src: "https://www.test-aankoop.be/-/media/ta-hline/images/home/diseases%20and%20medications/medicine/dossier/misselijkheid/adobestock199718204-645pxlarge.jpg?h=430&mw=660&w=645",
        alt: "Spearmint chewing gum",
      },
    ],
  },
  {
    id: "chocolate-multipack",
    name: "Chocolate Multipack",
    description: "6 mini bars · 150g",
    price: 5.49,
    badge: "Chocolates",
    art: "chocolate",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chocolates",
    brand: "Sweet Creek",
    packType: "Multipacks",
    images: [
      {
        src: "https://images.unsplash.com/photo-1737976685095-833ed51e7fcc?auto=format&fit=crop&w=900&q=85",
        alt: "Chocolate multipack",
      },
    ],
  },
  {
    id: "kettle-chips",
    name: "Kettle Cooked Chips",
    description: "Extra crunchy · 170g",
    price: 3.79,
    badge: "Chips",
    art: "chips",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Chips & Crisps",
    brand: "Golden Harvest",
    packType: "Family Size",
    images: [
      {
        src: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?auto=format&fit=crop&w=900&q=85",
        alt: "Kettle cooked potato chips",
      },
    ],
  },
  {
    id: "hard-candy",
    name: "Fruit Hard Candy",
    description: "Individually wrapped · 150g",
    price: 2.79,
    badge: "Candy",
    art: "sour-candy",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Candies",
    brand: "Village DB",
    packType: "Variety Packs",
    images: [
      {
        src: "https://images.unsplash.com/photo-1628669331569-c8dd17341a62?auto=format&fit=crop&w=900&q=85",
        alt: "Fruit hard candy",
      },
    ],
  },
  {
    id: "oat-cookies",
    name: "Oat Cookies",
    description: "Wholesome bake · 200g",
    price: 3.65,
    badge: "Cookies",
    art: "cookies",
    category: "Snacks & Candy",
    type: "Packaged Foods",
    subcategory: "Biscuits & Cookies",
    brand: "Golden Harvest",
    packType: "Family Size",
    images: [
      {
        src: "https://images.unsplash.com/photo-1728719846890-7e6ff71d44aa?auto=format&fit=crop&w=900&q=85",
        alt: "Oat cookies",
      },
    ],
  },
];

export const snacks: Product[] = items.map((item) => ({
  ...item,
  category: "Snacks & Candy",
  type: "Packaged Foods",
}));

export const groceries: Product[] = items.map((item) => ({
  ...item,
  category: "Groceries",
  type: "Packaged Foods",
}));

export const personalCare: Product[] = items.map((item) => ({
  ...item,
  category: "Groceries",
  type: "Packaged Foods",
}));

export const freshDeli: Product[] = items.map((item) => ({
  ...item,
  category: "Groceries",
  type: "Packaged Foods",
}));

export const babyEssentials: Product[] = items.map((item) => ({
  ...item,
  category: "Groceries",
  type: "Packaged Foods",
}));
