import type { PickupOrderStatus } from "./adminOrders";

export type ReplyState =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "Request for Later";

/** DB substitution response values -> UI labels */
export const dbReplyState: Record<string, ReplyState> = {
  pending: "Pending",
  accepted: "Accepted",
  rejected: "Rejected",
  deferred: "Request for Later",
};

/** UI labels -> DB substitution response values */
export const replyStateToDb: Record<ReplyState, string> = {
  Pending: "pending",
  Accepted: "accepted",
  Rejected: "rejected",
  "Request for Later": "deferred",
};

export type OrderLine = {
  /** order_items.id — the RPCs key item actions on it */
  id: string;
  /** products.id of the ordered product ("" when the product is gone) */
  productId: string;
  name: string;
  category: string;
  size: string;
  qty: number;
  /** Dollars (orders store numeric(10,2)) */
  unitPrice: number;
  unavailable?: boolean;
  replacement?: {
    /** products.id of the proposed replacement, when one exists */
    id?: string;
    name: string;
    price: number;
    response: ReplyState;
  };
};

export type OrderMessage = {
  id: string;
  from: "staff" | "customer";
  name: string;
  text: string;
  /** ISO timestamp — formatted client-side */
  time: string;
};

export type AdminOrderDetail = {
  ref: string;
  customer: string;
  phone: string;
  email: string;
  /** ISO timestamp — formatted client-side */
  placedAt: string;
  pickup: string;
  status: PickupOrderStatus;
  lines: OrderLine[];
  messages: OrderMessage[];
};

/** An active product offered as a replacement candidate (fetched server-side) */
export type ReplacementOption = {
  id: string;
  name: string;
  /** Dollars */
  price: number;
  category: string;
};
