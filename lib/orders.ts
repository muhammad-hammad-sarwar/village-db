import { DEMO_ITEMS, type CartItem } from "@/lib/cart";

export type OrderMethod = "pickup" | "delivery";

export type PlacedOrder = {
  ref: string;
  submittedAt: string;
  customer: { name: string; phone: string; email?: string };
  method: OrderMethod;
  items: CartItem[];
};

export const methodInfo: Record<OrderMethod, { title: string; note: string }> = {
  pickup: {
    title: "Store Pickup",
    note: "Our team will contact you with pickup arrangements.",
  },
  delivery: {
    title: "Local Delivery",
    note: "Our team will contact you to confirm delivery arrangements and any applicable charges.",
  },
};

export function maskPhone(phone: string) {
  const last4 = phone.replace(/\D/g, "").slice(-4);
  return `(•••) •••-${last4}`;
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const timeFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

export function formatSubmitted(iso: string) {
  const d = new Date(iso);
  return `${dateFmt.format(d)} at ${timeFmt.format(d)}`;
}

export const DEMO_ORDER: PlacedOrder = {
  ref: "VDB-2026-25243",
  submittedAt: "2026-12-04T11:07:00Z",
  customer: {
    name: "Jordan Smith",
    phone: "(555) 123-4567",
    email: "jordan.smith@email.com",
  },
  method: "pickup",
  items: DEMO_ITEMS,
};