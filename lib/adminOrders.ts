import type { OrderStatus } from "@/app/_components/admin/StatusBadge";

/** The seven statuses an order can have in the staff portal */
export type PickupOrderStatus = Exclude<OrderStatus, "Awaiting" | "Ready">;

export const orderStatuses: PickupOrderStatus[] = [
  "New",
  "Under Review",
  "Awaiting Response",
  "Preparing",
  "Ready for Pickup",
  "Completed",
  "Cancelled",
];

export type AdminOrder = {
  /** e.g. VDB-2026-00142 (shown as #VDB-2026-00142) */
  ref: string;
  customer: string;
  email: string;
  /** ISO date, e.g. 2026-12-05 */
  date: string;
  items: number;
  status: PickupOrderStatus;
};

export type PickupStatus = "Pending" | "Ready" | "Picked Up" | "—";

/** Pickup progress follows from the order status */
export function pickupStatus(status: PickupOrderStatus): PickupStatus {
  if (status === "Ready for Pickup") return "Ready";
  if (status === "Completed") return "Picked Up";
  if (status === "Cancelled") return "—";
  return "Pending";
}

// ---------------------------------------------------------------------------
// TODO: replace with Supabase queries (orders + order_items tables)
// The first seven match the design; the rest are dated earlier so the first
// page looks the same while search, filters and pagination can be tried out.
// ---------------------------------------------------------------------------
export const adminOrders: AdminOrder[] = [
  { ref: "VDB-2026-00142", customer: "Sarah Johnson", email: "sarah.j@example.com", date: "2026-12-05", items: 7, status: "Preparing" },
  { ref: "VDB-2026-00140", customer: "James Wilson", email: "j.wilson@mail.com", date: "2026-12-05", items: 5, status: "New" },
  { ref: "VDB-2026-00138", customer: "Sarah Johnson", email: "sarah.j@example.com", date: "2026-12-03", items: 4, status: "Awaiting Response" },
  { ref: "VDB-2026-00124", customer: "Priya Patel", email: "priya.p@mail.com", date: "2026-11-28", items: 5, status: "Ready for Pickup" },
  { ref: "VDB-2026-00112", customer: "Michael Chen", email: "m.chen@mail.com", date: "2026-11-20", items: 3, status: "Completed" },
  { ref: "VDB-2026-00098", customer: "David Kim", email: "d.kim@mail.com", date: "2026-11-12", items: 6, status: "Completed" },
  { ref: "VDB-2026-00087", customer: "Emma Rodriguez", email: "emma.r@mail.com", date: "2026-11-02", items: 2, status: "Cancelled" },
  { ref: "VDB-2026-00086", customer: "Olivia Brown", email: "olivia.b@mail.com", date: "2026-10-30", items: 4, status: "Under Review" },
  { ref: "VDB-2026-00085", customer: "Liam Nguyen", email: "liam.n@mail.com", date: "2026-10-29", items: 3, status: "Under Review" },
  { ref: "VDB-2026-00084", customer: "Ava Martinez", email: "ava.m@mail.com", date: "2026-10-28", items: 6, status: "New" },
  { ref: "VDB-2026-00083", customer: "Noah Davis", email: "noah.d@mail.com", date: "2026-10-27", items: 2, status: "Preparing" },
  { ref: "VDB-2026-00082", customer: "Isabella Lee", email: "isabella.l@mail.com", date: "2026-10-26", items: 5, status: "Awaiting Response" },
  { ref: "VDB-2026-00081", customer: "Ethan Walker", email: "ethan.w@mail.com", date: "2026-10-25", items: 8, status: "Under Review" },
  { ref: "VDB-2026-00080", customer: "Mia Hall", email: "mia.h@mail.com", date: "2026-10-24", items: 3, status: "Preparing" },
  { ref: "VDB-2026-00079", customer: "Lucas Young", email: "lucas.y@mail.com", date: "2026-10-23", items: 4, status: "Ready for Pickup" },
  { ref: "VDB-2026-00078", customer: "Sophia King", email: "sophia.k@mail.com", date: "2026-10-22", items: 2, status: "New" },
  { ref: "VDB-2026-00077", customer: "Mason Wright", email: "mason.w@mail.com", date: "2026-10-21", items: 5, status: "Preparing" },
  { ref: "VDB-2026-00076", customer: "Amelia Scott", email: "amelia.s@mail.com", date: "2026-10-20", items: 3, status: "Under Review" },
  { ref: "VDB-2026-00075", customer: "Logan Green", email: "logan.g@mail.com", date: "2026-10-19", items: 4, status: "Awaiting Response" },
  { ref: "VDB-2026-00074", customer: "Harper Adams", email: "harper.a@mail.com", date: "2026-10-18", items: 6, status: "Under Review" },
  { ref: "VDB-2026-00073", customer: "Jacob Baker", email: "jacob.b@mail.com", date: "2026-10-16", items: 3, status: "Completed" },
  { ref: "VDB-2026-00072", customer: "Evelyn Clark", email: "evelyn.c@mail.com", date: "2026-10-14", items: 5, status: "Completed" },
  { ref: "VDB-2026-00071", customer: "Henry Lewis", email: "henry.l@mail.com", date: "2026-10-12", items: 2, status: "Cancelled" },
  { ref: "VDB-2026-00070", customer: "Ella Turner", email: "ella.t@mail.com", date: "2026-10-10", items: 4, status: "Completed" },
];