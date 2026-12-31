import { createClient } from "@/lib/supabase/server";
import { dbStatusToUi, type PickupOrderStatus } from "./adminOrders";

// ---------------------------------------------------------------------------
// Server-side data for the staff dashboard + sidebar badges. Runs on the
// signed-in staff session (lib/supabase/server.ts), so every read goes
// through the staff RLS SELECT policies (migrations 005/006). Reads only.
// ---------------------------------------------------------------------------

export type AdminRequestStatus =
  | "submitted"
  | "under_review"
  | "added_to_catalog"
  | "not_planned";

export type DashboardAttention = {
  ref: string;
  customer: string;
  status: PickupOrderStatus;
  placedAt: string;
};

export type DashboardRecentOrder = {
  ref: string;
  customer: string;
  date: string;
  status: PickupOrderStatus;
};

export type DashboardRecentRequest = {
  id: string;
  name: string;
  by: string;
  date: string;
  status: AdminRequestStatus;
};

export type DashboardStats = {
  totalProducts: number;
  totalCategories: number;
  openOrders: number;
  readyForPickup: number;
  awaitingResponse: number;
  wishlistThisWeek: number;
  totalCustomers: number;
  customersThisMonth: number;
  submittedRequests: number;
  requestsThisWeek: number;
};

export type DashboardData = {
  stats: DashboardStats;
  attention: DashboardAttention[];
  recentOrders: DashboardRecentOrder[];
  recentRequests: DashboardRecentRequest[];
};

/** Everything still awaiting a human, whether staff or the customer. */
const OPEN_STATUSES = [
  "pending",
  "confirmed",
  "under_review",
  "awaiting_response",
  "preparing",
  "ready_for_pickup",
];

/** "Attention" = brand-new, in staff review, or waiting on the customer. */
const ATTENTION_STATUSES = ["pending", "under_review", "awaiting_response"];

const startOfWeekUtc = () => {
  const d = new Date(Date.now());
  const daysSinceMonday = (d.getUTCDay() + 6) % 7;
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - daysSinceMonday);
  return d.toISOString();
};

const startOfMonthUtc = () =>
  new Date(`${new Date().toISOString().slice(0, 8)}01T00:00:00Z`).toISOString();

type OrderRow = {
  order_number: string;
  customer_name: string;
  created_at: string;
  status: string;
};

type RequestRow = {
  id: string;
  product_name: string;
  customer_email: string;
  created_at: string;
  status: string;
};

/** Counts for the sidebar badges. Returns nulls when a count is unavailable. */
export async function getSidebarCounts(): Promise<{
  orders: number | null;
  requests: number | null;
}> {
  const supabase = await createClient();
  const [openRes, submittedRes] = await Promise.all([
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .in("status", OPEN_STATUSES),
    supabase
      .from("product_requests")
      .select("id", { count: "exact", head: true })
      .eq("status", "submitted"),
  ]);

  return {
    orders: openRes.count ?? null,
    requests: submittedRes.count ?? null,
  };
}

/** The full dashboard payload: stat counts, attention list, recents. */
export async function getAdminDashboardData(): Promise<DashboardData> {
  const supabase = await createClient();
  const weekStart = startOfWeekUtc();
  const monthStart = startOfMonthUtc();

  const [
    productsRes,
    openRes,
    readyRes,
    awaitingRes,
    wishWeekRes,
    customersRes,
    customersMonthRes,
    submittedRes,
    requestsWeekRes,
    attentionRes,
    recentOrdersRes,
    recentRequestsRes,
  ] = await Promise.all([
    supabase.from("products").select("category", { count: "exact" }),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .in("status", OPEN_STATUSES),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "ready_for_pickup"),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "awaiting_response"),
    supabase
      .from("wishlists")
      .select("id", { count: "exact", head: true })
      .gte("created_at", weekStart),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .gte("created_at", monthStart),
    supabase
      .from("product_requests")
      .select("id", { count: "exact", head: true })
      .eq("status", "submitted"),
    supabase
      .from("product_requests")
      .select("id", { count: "exact", head: true })
      .gte("created_at", weekStart),
    supabase
      .from("orders")
      .select("order_number, customer_name, created_at, status")
      .in("status", ATTENTION_STATUSES)
      .order("created_at", { ascending: false })
      .limit(4),
    supabase
      .from("orders")
      .select("order_number, customer_name, created_at, status")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("product_requests")
      .select("id, product_name, customer_email, created_at, status")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const categories = new Set(
    (productsRes.data ?? [])
      .map((row) => row.category as string)
      .filter(Boolean),
  );

  const mapOrders = (rows: OrderRow[] | null): DashboardRecentOrder[] =>
    (rows ?? []).map((o) => ({
      ref: o.order_number,
      customer: o.customer_name,
      date: o.created_at,
      status: dbStatusToUi(o.status),
    }));

  const attention: DashboardAttention[] = (
    (attentionRes.data as OrderRow[] | null) ?? []
  ).map((o) => ({
    ref: o.order_number,
    customer: o.customer_name,
    status: dbStatusToUi(o.status),
    placedAt: o.created_at,
  }));

  const recentRequests: DashboardRecentRequest[] = (
    (recentRequestsRes.data as RequestRow[] | null) ?? []
  ).map((r) => ({
    id: r.id,
    name: r.product_name,
    by: r.customer_email,
    date: r.created_at,
    status: (r.status ?? "submitted") as AdminRequestStatus,
  }));

  return {
    stats: {
      totalProducts: productsRes.count ?? 0,
      totalCategories: categories.size,
      openOrders: openRes.count ?? 0,
      readyForPickup: readyRes.count ?? 0,
      awaitingResponse: awaitingRes.count ?? 0,
      wishlistThisWeek: wishWeekRes.count ?? 0,
      totalCustomers: customersRes.count ?? 0,
      customersThisMonth: customersMonthRes.count ?? 0,
      submittedRequests: submittedRes.count ?? 0,
      requestsThisWeek: requestsWeekRes.count ?? 0,
    },
    attention,
    recentOrders: mapOrders(recentOrdersRes.data as OrderRow[] | null),
    recentRequests,
  };
}
