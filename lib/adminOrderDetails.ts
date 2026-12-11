import { adminOrders, type PickupOrderStatus } from "./adminOrders";

export type ReplyState =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "Request for Later";

export type OrderLine = {
  id: string;
  name: string;
  category: string;
  size: string;
  qty: number;
  unitPrice: number;
  unavailable?: boolean;
  replacement?: { name: string; price: number; response: ReplyState };
};

export type OrderMessage = {
  id: string;
  from: "staff" | "customer";
  name: string;
  text: string;
  time: string;
};

export type AdminOrderDetail = {
  ref: string;
  customer: string;
  phone: string;
  email: string;
  placedAt: string;
  pickup: string;
  status: PickupOrderStatus;
  lines: OrderLine[];
  messages: OrderMessage[];
};

// ---------------------------------------------------------------------------
// TODO: replace with Supabase queries (orders + order_items + order_messages)
// ---------------------------------------------------------------------------
const detail00142: AdminOrderDetail = {
  ref: "VDB-2026-00142",
  customer: "Sarah Johnson",
  phone: "(555) 123-4567",
  email: "sarah.j@example.com",
  placedAt: "Dec 5, 2026 at 10:14 AM",
  pickup: "Store Pickup",
  status: "Preparing",
  lines: [
    { id: "l1", name: "Classic Chocolate Bar", category: "Chocolates", size: "50g", qty: 2, unitPrice: 2.49 },
    {
      id: "l2",
      name: "Classic Chocolate Bar",
      category: "Chocolates",
      size: "50g",
      qty: 1,
      unitPrice: 2.49,
      unavailable: true,
      replacement: { name: "Milk Chocolate Bar", price: 2.49, response: "Pending" },
    },
    { id: "l3", name: "Potato Chips", category: "Snacks", size: "150g", qty: 1, unitPrice: 3.29 },
    { id: "l4", name: "Packaged Biscuits", category: "Groceries", size: "250g", qty: 3, unitPrice: 3.75 },
    { id: "l5", name: "Fruit Juice", category: "Drinks", size: "500ml", qty: 1, unitPrice: 4.25 },
  ],
  messages: [
    { id: "m1", from: "staff", name: "Maria", text: "Order received. Reviewing availability now.", time: "10:14 AM" },
    { id: "m2", from: "staff", name: "Maria", text: "Classic Chocolate Bar is unavailable. Proposed Milk Chocolate Bar as replacement.", time: "11:02 AM" },
    { id: "m3", from: "customer", name: "Sarah", text: "Thanks! I'll review the replacement and respond shortly.", time: "11:15 AM" },
  ],
};

export function getAdminOrderDetail(ref: string): AdminOrderDetail | undefined {
  if (ref === detail00142.ref) return detail00142;

  // Other orders in the list get a simple placeholder until Supabase is wired up
  const row = adminOrders.find((o) => o.ref === ref);
  if (!row) return undefined;
  return {
    ref: row.ref,
    customer: row.customer,
    phone: "—",
    email: row.email,
    placedAt: row.date,
    pickup: "Store Pickup",
    status: row.status,
    lines: [
      { id: "l1", name: "Potato Chips", category: "Snacks", size: "150g", qty: row.items, unitPrice: 3.29 },
    ],
    messages: [],
  };
}