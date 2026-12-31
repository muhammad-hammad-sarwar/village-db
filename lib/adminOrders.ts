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
  /** orders.order_number, e.g. ORD-20261230-A1B2C3D4 (shown as #…) */
  ref: string;
  customer: string;
  email: string;
  /** UTC ISO date, e.g. 2026-12-05 */
  date: string;
  /** Sum of item quantities */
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

/**
 * DB status value -> admin UI label. Legacy values ("confirmed",
 * "available") have no portal state, so they fall back to sensible
 * defaults; anything unknown reads as "New".
 */
export function dbStatusToUi(status: string): PickupOrderStatus {
  switch (status) {
    case "under_review":
      return "Under Review";
    case "awaiting_response":
      return "Awaiting Response";
    case "preparing":
      return "Preparing";
    case "available":
      return "Under Review";
    case "ready_for_pickup":
      return "Ready for Pickup";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
    case "pending":
    case "confirmed":
    default:
      return "New";
  }
}

/** Admin UI label -> DB status value (for the admin_* RPCs) */
export const uiToDbStatus: Record<PickupOrderStatus, string> = {
  New: "pending",
  "Under Review": "under_review",
  "Awaiting Response": "awaiting_response",
  Preparing: "preparing",
  "Ready for Pickup": "ready_for_pickup",
  Completed: "completed",
  Cancelled: "cancelled",
};
