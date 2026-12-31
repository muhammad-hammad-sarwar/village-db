import { createClient } from "@/lib/supabase/server";

// ---------------------------------------------------------------------------
// Server-side data for the customer dashboard. Runs on the signed-in
// customer session (lib/supabase/server.ts); every read is scoped to the
// owning user by RLS (orders_select_own, order_items_select_own,
// order_substitutions_select_own, wishlists_select_own, "read own profile").
// ---------------------------------------------------------------------------

export type ActivityEvent = {
  id: string;
  kind: "order-placed" | "order-status" | "sub-proposal";
  orderRef: string;
  title: string;
  text: string;
  at: string;
};

export type PendingSub = {
  id: string;
  orderRef: string;
  replacementName: string;
  forName: string;
  at: string;
};

export type WishlistPreviewItem = {
  id: string;
  name: string;
  category: string;
  priceCents: number;
  image: string | null;
};

export type CurrentOrder = {
  ref: string;
  status: string;
  statusLabel: string;
  placedAt: string;
  items: { name: string; qty: number }[];
  totalCents: number;
  /** Index into ["Review", "Preparing", "Ready", "Picked Up"]; -1 = cancelled */
  step: number;
};

export type CustomerDashboardData = {
  name: string;
  stats: {
    totalOrders: number;
    ordersThisMonth: number;
    activePickups: number;
    readyForPickup: number;
    wishlistItems: number;
    wishlistThisWeek: number;
    awaitingResponse: number;
  };
  currentOrder: CurrentOrder | null;
  activity: ActivityEvent[];
  pendingSubs: PendingSub[];
  wishlist: WishlistPreviewItem[];
};

/** Orders that still involve the customer or staff. */
const OPEN_STATUSES = [
  "pending",
  "confirmed",
  "under_review",
  "awaiting_response",
  "preparing",
  "ready_for_pickup",
];

const statusLabel: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  under_review: "Under Review",
  awaiting_response: "Awaiting Response",
  preparing: "Preparing",
  ready_for_pickup: "Ready for Pickup",
  completed: "Completed",
  cancelled: "Cancelled",
};

const labelFor = (status: string) => statusLabel[status] ?? status;

const startOfWeekUtc = () => {
  const d = new Date(Date.now());
  const daysSinceMonday = (d.getUTCDay() + 6) % 7;
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - daysSinceMonday);
  return d.toISOString();
};

const startOfMonthUtc = () =>
  new Date(`${new Date().toISOString().slice(0, 8)}01T00:00:00Z`).toISOString();

/** Relative time for the activity feed: "2h ago", "Yesterday", … */
export function relativeTime(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "Yesterday" : `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

type OrderRow = {
  id: string;
  order_number: string;
  status: string;
  created_at: string;
  updated_at: string;
  total: number;
  order_items: { id: string; product_name: string; quantity: number }[];
};

type SubRow = {
  id: string;
  replacement_name: string;
  created_at: string;
  // PostgREST embeds are always arrays
  order: { order_number: string }[] | null;
  order_item: { product_name: string }[] | null;
};

type WishRow = {
  id: string;
  product: {
    id: string;
    name: string;
    category: string;
    price: number;
    images: { src?: string }[];
  }[];
};

export async function getCustomerDashboard(): Promise<CustomerDashboardData> {
  const supabase = await createClient();
  const weekStart = startOfWeekUtc();
  const monthStart = startOfMonthUtc();

  const [
    authRes,
    profileRes,
    totalRes,
    monthRes,
    activeRes,
    readyRes,
    wishTotalRes,
    wishWeekRes,
    awaitingRes,
    recentOrdersRes,
    subRes,
    wishListRes,
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from("profiles").select("full_name").maybeSingle(),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .gte("created_at", monthStart),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .in("status", OPEN_STATUSES),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "ready_for_pickup"),
    supabase.from("wishlists").select("id", { count: "exact", head: true }),
    supabase
      .from("wishlists")
      .select("id", { count: "exact", head: true })
      .gte("created_at", weekStart),
    supabase
      .from("order_substitutions")
      .select("id", { count: "exact", head: true })
      .eq("response", "pending"),
    supabase
      .from("orders")
      .select(
        "id, order_number, status, created_at, updated_at, total, order_items(id, product_name, quantity)",
      )
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("order_substitutions")
      .select(
        "id, replacement_name, created_at, order:orders(order_number), order_item:order_items(product_name)",
      )
      .eq("response", "pending")
      .order("created_at", { ascending: false })
      .limit(4),
    supabase
      .from("wishlists")
      .select("id, product:products(id, name, category, price, images)")
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  // Greeting name: profile full_name -> user metadata -> email local part.
  const user = authRes.data.user;
  const fullName =
    (profileRes.data?.full_name as string | undefined) ||
    (user?.user_metadata?.full_name as string | undefined) ||
    "";
  const name =
    fullName.split(" ")[0] ||
    (user?.email ?? "").split("@")[0] ||
    "there";

  const recentOrders = (recentOrdersRes.data ?? []) as OrderRow[];
  const subs = (subRes.data ?? []) as SubRow[];
  const wishRows = (wishListRes.data ?? []) as WishRow[];

  // Current pickup order: newest order that is still open; fall back to the
  // newest order overall so completed/cancelled states still render.
  const live =
    recentOrders.find((o) => OPEN_STATUSES.includes(o.status)) ??
    recentOrders[0] ??
    null;

  const stepFor = (status: string) => {
    switch (status) {
      case "preparing":
        return 1;
      case "ready_for_pickup":
        return 2;
      case "completed":
        return 3;
      default:
        return 0;
    }
  };

  const currentOrder: CurrentOrder | null = live
    ? {
        ref: live.order_number,
        status: live.status,
        statusLabel: labelFor(live.status),
        placedAt: live.created_at,
        items: (live.order_items ?? []).map((i) => ({
          name: i.product_name,
          qty: Number(i.quantity),
        })),
        totalCents: Math.round(Number(live.total) * 100),
        step: live.status === "cancelled" ? -1 : stepFor(live.status),
      }
    : null;

  // Activity feed: placements + status changes from recent orders, plus
  // pending substitution proposals. Newest four win.
  const events: ActivityEvent[] = [];
  for (const o of recentOrders) {
    events.push({
      id: `placed-${o.id}`,
      kind: "order-placed",
      orderRef: o.order_number,
      title: "Order submitted",
      text: `Order #${o.order_number} received by our team.`,
      at: o.created_at,
    });
    if (
      o.status !== "pending" &&
      o.status !== "confirmed" &&
      o.status !== "cancelled"
    ) {
      events.push({
        id: `status-${o.id}`,
        kind: "order-status",
        orderRef: o.order_number,
        title: "Order status updated",
        text: `Order #${o.order_number} is now ${labelFor(o.status)}.`,
        at: o.updated_at,
      });
    }
  }
  for (const s of subs.slice(0, 2)) {
    events.push({
      id: s.id,
      kind: "sub-proposal",
      orderRef: s.order?.[0]?.order_number ?? "",
      title: "Replacement proposed",
      text: `${s.replacement_name} offered for ${
        s.order_item?.[0]?.product_name ?? "an item"
      } on order #${s.order?.[0]?.order_number ?? "?"}.`,
      at: s.created_at,
    });
  }
  events.sort((a, b) => b.at.localeCompare(a.at));

  const pendingSubs: PendingSub[] = subs.map((s) => ({
    id: s.id,
    orderRef: s.order?.[0]?.order_number ?? "",
    replacementName: s.replacement_name,
    forName: s.order_item?.[0]?.product_name ?? "an item in your order",
    at: s.created_at,
  }));

  // Wishlist preview: RLS restricts the embedded products join to the
  // customer's visible (active) products; rows for vanished products drop out.
  const wishlist: WishlistPreviewItem[] = wishRows
    .filter((w) => w.product && w.product.length > 0)
    .map((w) => {
      const p = w.product[0];
      return {
        id: w.id,
        name: p.name,
        category: p.category,
        priceCents: Math.round(Number(p.price) * 100),
        image: p.images?.[0]?.src ?? null,
      };
    });

  return {
    name,
    stats: {
      totalOrders: totalRes.count ?? 0,
      ordersThisMonth: monthRes.count ?? 0,
      activePickups: activeRes.count ?? 0,
      readyForPickup: readyRes.count ?? 0,
      wishlistItems: wishTotalRes.count ?? 0,
      wishlistThisWeek: wishWeekRes.count ?? 0,
      awaitingResponse: awaitingRes.count ?? 0,
    },
    currentOrder,
    activity: events.slice(0, 4),
    pendingSubs,
    wishlist,
  };
}
