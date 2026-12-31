import { createClient } from "@/lib/supabase/server";
import type {
  AdminCustomer,
  CustomerActivity,
} from "@/lib/adminCustomers";

export class AdminCustomerDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AdminCustomerDataError";
  }
}

function relativeTime(value: string) {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return "Recently";
  const minutes = Math.floor(Math.max(0, Date.now() - timestamp) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function titleCase(value: string) {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function getAdminCustomers(): Promise<AdminCustomer[]> {
  const supabase = await createClient();
  const [profilesRes, ordersRes, requestsRes, wishlistsRes] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, email, phone, created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("orders")
        .select("id, user_id, order_number, status, created_at, updated_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("product_requests")
        .select("id, user_id, product_name, status, created_at")
        .order("created_at", { ascending: false }),
      supabase.from("wishlists").select("user_id"),
    ]);

  const failures = [
    profilesRes.error && `profiles: ${profilesRes.error.message}`,
    ordersRes.error && `orders: ${ordersRes.error.message}`,
    requestsRes.error && `product requests: ${requestsRes.error.message}`,
    wishlistsRes.error && `wishlists: ${wishlistsRes.error.message}`,
  ].filter((message): message is string => Boolean(message));
  if (failures.length > 0) {
    throw new AdminCustomerDataError(
      `Couldn't load admin customer data (${failures.join("; ")}).`,
    );
  }

  const customers = new Map<string, AdminCustomer>(
    (profilesRes.data ?? []).map((profile) => [
      profile.id,
      {
        id: profile.id,
        name: profile.full_name || profile.email || "Customer",
        email: profile.email ?? "",
        phone: profile.phone ?? "",
        registered: profile.created_at,
        orders: 0,
        requests: 0,
        wishlist: 0,
        lastOrder: "",
        activity: [],
      },
    ]),
  );
  const activities = new Map<
    string,
    Array<{ activity: CustomerActivity; timestamp: string }>
  >();

  for (const order of ordersRes.data ?? []) {
    if (!order.user_id) continue;
    const customer = customers.get(order.user_id);
    if (!customer) continue;
    customer.orders += 1;
    if (!customer.lastOrder || order.created_at > customer.lastOrder) {
      customer.lastOrder = order.created_at;
    }
    const activityTime = order.updated_at ?? order.created_at;
    const list = activities.get(order.user_id) ?? [];
    list.push({
      timestamp: activityTime,
      activity: {
        id: `order-${order.id}`,
        type: order.status === "completed" ? "completed" : "order",
        title: `Order #${order.order_number}`,
        detail: titleCase(order.status),
        ago: relativeTime(activityTime),
      },
    });
    activities.set(order.user_id, list);
  }

  for (const request of requestsRes.data ?? []) {
    const customer = customers.get(request.user_id);
    if (!customer) continue;
    customer.requests += 1;
    const list = activities.get(request.user_id) ?? [];
    list.push({
      timestamp: request.created_at,
      activity: {
        id: `request-${request.id}`,
        type: "request",
        title: `Requested: ${request.product_name}`,
        detail: titleCase(request.status),
        ago: relativeTime(request.created_at),
      },
    });
    activities.set(request.user_id, list);
  }

  for (const wishlist of wishlistsRes.data ?? []) {
    const customer = customers.get(wishlist.user_id);
    if (customer) customer.wishlist += 1;
  }

  for (const [userId, entries] of activities) {
    const customer = customers.get(userId);
    if (!customer) continue;
    customer.activity = entries
      .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
      .slice(0, 4)
      .map(({ activity }) => activity);
  }

  return [...customers.values()];
}
