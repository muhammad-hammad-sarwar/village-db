// app/_lib/cart.ts
// Cart types and money helpers shared by the store UI.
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
