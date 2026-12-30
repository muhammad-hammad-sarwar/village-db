import { createClient } from "@/lib/supabase/server";
import {
  dbStatusToUi,
  type AdminOrder,
  type PickupOrderStatus,
} from "./adminOrders";
import {
  dbReplyState,
  type AdminOrderDetail,
  type OrderLine,
  type OrderMessage,
  type ReplacementOption,
} from "./adminOrderDetails";

// ---------------------------------------------------------------------------
// Server-side access for the staff portal. Runs on the signed-in staff
// session (lib/supabase/server.ts), so every read goes through the staff RLS
// SELECT policies created in migration 005. All writes happen in the
// OrderDetail component via the admin_* RPCs (browser client).
// ---------------------------------------------------------------------------

export type StaffIdentity = { name: string; role: string };

const ROLE_LABELS: Record<string, string> = {
  staff: "Store Manager",
  admin: "Administrator",
  owner: "Owner",
};

/** The signed-in staff member (topbar identity + message sender name). */
export async function getStaffIdentity(): Promise<StaffIdentity> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return { name: "Staff", role: "Staff" };

  const rawRole = user.app_metadata?.role;
  const role =
    typeof rawRole === "string" ? (ROLE_LABELS[rawRole] ?? "Staff") : "Staff";
  const name =
    (user.user_metadata?.full_name as string | undefined) ??
    user.email ??
    "Staff";

  return { name, role };
}

const isoDate = (value: string | undefined) =>
  value ? value.slice(0, 10) : "";

/** Orders list, newest first, with per-order item counts and a UI status. */
export async function getAdminOrders(): Promise<AdminOrder[]> {
  const supabase = await createClient();

  const [ordersRes, itemsRes] = await Promise.all([
    supabase
      .from("orders")
      .select(
        "id, order_number, customer_name, customer_email, created_at, status",
      )
      .order("created_at", { ascending: false }),
    // One aggregate pass: total quantity per order, joined client-side.
    supabase.from("order_items").select("order_id, quantity"),
  ]);

  const orders = ordersRes.data ?? [];
  console.log(orders);
  if (orders.length === 0) return [];

  const itemsByOrder = new Map<string, number>();
  for (const item of itemsRes.data ?? []) {
    itemsByOrder.set(
      item.order_id,
      (itemsByOrder.get(item.order_id) ?? 0) + Number(item.quantity),
    );
  }

  return orders.map(
    (o): AdminOrder => ({
      ref: o.order_number,
      customer: o.customer_name,
      email: o.customer_email ?? "—",
      date: isoDate(o.created_at),
      items: itemsByOrder.get(o.id) ?? 0,
      status: dbStatusToUi(o.status),
    }),
  );
}

/** Full detail for one order: lines, any substitution proposals, and the thread. */
export async function getAdminOrderDetail(
  ref: string,
): Promise<AdminOrderDetail | null> {
  const supabase = await createClient();

  const { data: order } = await supabase
    .from("orders")
    .select(
      "id, order_number, customer_name, customer_phone, customer_email, created_at, status",
    )
    .eq("order_number", ref)
    .maybeSingle();

  // Not found, or an RLS denial (staff sees all rows, so denial means no match).
  if (!order) return null;

  const [itemsRes, subsRes, msgsRes] = await Promise.all([
    supabase
      .from("order_items")
      .select("*")
      .eq("order_id", order.id)
      .order("created_at"),
    supabase
      .from("order_substitutions")
      .select(
        "order_item_id, replacement_product_id, replacement_name, unit_price, response",
      )
      .eq("order_id", order.id),
    supabase
      .from("order_messages")
      .select("id, sender, sender_name, body, created_at")
      .eq("order_id", order.id)
      .order("created_at"),
  ]);

  const items = itemsRes.data ?? [];

  // Category / size come from the products table when the line still points at
  // a product we can see (active products only, per RLS); otherwise "—".
  const productIds = Array.from(
    new Set(
      items.map((i) => i.product_id).filter((id): id is string => Boolean(id)),
    ),
  );
  const productBy = new Map<string, { category: string; size: string }>();
  if (productIds.length > 0) {
    const { data: products } = await supabase
      .from("products")
      .select("id, category, pack_label, subcategory")
      .in("id", productIds);
    for (const p of products ?? []) {
      productBy.set(p.id, {
        category: p.category,
        size: p.pack_label || p.subcategory || "",
      });
    }
  }

  const subByItem = new Map(
    (subsRes.data ?? []).map((s) => [s.order_item_id, s] as const),
  );

  const lines: OrderLine[] = items.map((i) => {
    const sub = subByItem.get(i.id);
    const product = i.product_id ? productBy.get(i.product_id) : undefined;
    return {
      id: i.id,
      productId: i.product_id ?? "",
      name: i.product_name,
      category: product?.category ?? "—",
      size: product?.size ?? "",
      qty: Number(i.quantity),
      unitPrice: Number(i.unit_price),
      unavailable: i.available === false,
      replacement: sub
        ? {
            id: sub.replacement_product_id,
            name: sub.replacement_name,
            price: Number(sub.unit_price),
            response: dbReplyState[sub.response] ?? "Pending",
          }
        : undefined,
    };
  });

  const messages: OrderMessage[] = (msgsRes.data ?? []).map((m) => ({
    id: m.id,
    from: m.sender === "customer" ? "customer" : "staff",
    name: m.sender_name,
    text: m.body,
    time: m.created_at,
  }));

  return {
    ref: order.order_number,
    customer: order.customer_name,
    phone: order.customer_phone,
    email: order.customer_email ?? "—",
    placedAt: order.created_at,
    pickup: "Store Pickup",
    status: dbStatusToUi(order.status) as PickupOrderStatus,
    lines,
    messages,
  };
}

/** Active products offered as replacement candidates (name + price + category). */
export async function getReplacementOptions(): Promise<ReplacementOption[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("id, name, price, category")
    .eq("is_active", true)
    .order("name");

  return (data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    price: Number(p.price),
    category: p.category,
  }));
}
