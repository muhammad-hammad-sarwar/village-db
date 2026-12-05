// app/_lib/cart.ts
// UI-only for now: types, a money formatter and mock data.
// Prices are in cents so the maths stays exact when real logic is added.

export type CartItem = {
  id: string;
  category: string;
  name: string;
  /** e.g. "Individual Pack · 50g" */
  variant: string;
  /** Price of one unit, in cents */
  unitPrice: number;
  image: string;
  quantity: number;
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export const formatMoney = (cents: number) => usd.format(cents / 100);

export const cartCount = (items: CartItem[]) =>
  items.reduce((n, i) => n + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

/** Mock data matching the design. Replace with real cart data later. */
export const DEMO_ITEMS: CartItem[] = [
  {
    id: "choc-bar-50",
    category: "Chocolates",
    name: "Classic Chocolate Bar",
    variant: "Individual Pack · 50g",
    unitPrice: 249,
    image: "/images/products/chocolate-bar.png",
    quantity: 2,
  },
  {
    id: "chips-150",
    category: "Snacks",
    name: "Salted Potato Chips",
    variant: "Family Pack · 150g",
    unitPrice: 329,
    image: "/images/products/chips.png",
    quantity: 1,
  },
  {
    id: "biscuits-250",
    category: "Groceries",
    name: "Packaged Biscuits",
    variant: "Buttery Crunch · 250g",
    unitPrice: 375,
    image: "/images/products/biscuits.png",
    quantity: 3,
  },
  {
    id: "hand-wash-250",
    category: "Personal Care",
    name: "Hand Wash",
    variant: "Fresh Aloe · 250ml",
    unitPrice: 450,
    image: "/images/products/hand-wash.png",
    quantity: 1,
  },
  {
    id: "diapers-30",
    category: "Baby Essentials",
    name: "Baby Diapers",
    variant: "Soft & Absorbent · Pack of 30",
    unitPrice: 1899,
    image: "/images/products/diapers.png",
    quantity: 1,
  },
];
