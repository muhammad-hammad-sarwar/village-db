import Link from "next/link";
import {
  ArrowRight,
  Package,
  Clock,
  Heart,
  Check,
  AlertCircle,
} from "lucide-react";
import { formatMoney } from "@/lib/cart";
import {
  getCustomerDashboard,
  relativeTime,
  type ActivityEvent,
  type CustomerDashboardData,
} from "@/lib/customerDashboard";
import DashboardCard from "../../_components/dashboard/DashboardCard";
import Image from "next/image";

const steps = ["Review", "Preparing", "Ready", "Picked Up"];

const activityStyle: Record<
  ActivityEvent["kind"],
  { icon: typeof Check; bg: string }
> = {
  "order-placed": { icon: Check, bg: "bg-mist" },
  "order-status": { icon: Clock, bg: "bg-line/60" },
  "sub-proposal": { icon: AlertCircle, bg: "bg-mustard/20 text-mustard" },
};

export default async function CustomerDashboardPage() {
  const data: CustomerDashboardData = await getCustomerDashboard();
  const { stats, currentOrder, activity, pendingSubs, wishlist } = data;

  const cards = [
    {
      label: "Total Orders",
      value: stats.totalOrders,
      note:
        stats.ordersThisMonth > 0
          ? `+${stats.ordersThisMonth} this month`
          : "No new orders this month",
      icon: Package,
      tone: "text-forest-soft",
    },
    {
      label: "Active Pickup",
      value: stats.activePickups,
      note:
        stats.readyForPickup > 0
          ? `${stats.readyForPickup} ready soon`
          : "None ready yet",
      icon: Clock,
      tone: "text-forest-soft",
    },
    {
      label: "Wishlist Items",
      value: stats.wishlistItems,
      note:
        stats.wishlistThisWeek > 0
          ? `+${stats.wishlistThisWeek} this week`
          : "No new saves this week",
      icon: Heart,
      tone: "text-forest-soft",
    },
    {
      label: "Awaiting Response",
      value: stats.awaitingResponse,
      note: "Needs your action",
      icon: AlertCircle,
      tone: "text-maroon",
    },
  ];

  const itemSummary = currentOrder
    ? currentOrder.items
        .map((i) => `${i.name} (${i.qty})`)
        .slice(0, 4)
        .join(", ")
    : "";
  const extraItems = currentOrder ? currentOrder.items.length - 4 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-slab text-2xl font-medium text-forest-deep sm:text-3xl">
            Welcome back, <span className="text-maroon">{data.name}!</span>
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here&apos;s what&apos;s happening with your Village DB account.
          </p>
        </div>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep"
        >
          View My Orders <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, note, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-card border border-line bg-white p-5 shadow-card"
          >
            <span className="grid size-9 place-items-center rounded-control bg-cream text-forest">
              <Icon className="size-4" />
            </span>
            <p className="mt-4 text-[11px] uppercase tracking-wider text-muted">
              {label}
            </p>
            <p className="font-slab text-3xl font-medium text-forest-deep">
              {value}
            </p>
            <p className={`mt-1 text-xs ${tone}`}>{note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <DashboardCard
          title="Recent Activity"
          action={{ label: "View All", href: "/orders" }}
        >
          {activity.length === 0 ? (
            <p className="px-5 py-6 text-sm text-muted">
              No recent activity — your order history will show up here.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {activity.map(({ id, kind, title, text, at }) => {
                const { icon: Icon, bg } = activityStyle[kind];
                return (
                  <li key={id} className="flex items-start gap-3 px-5 py-4">
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-control ${bg}`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-forest-deep">
                        {title}
                      </p>
                      <p className="text-xs text-muted">{text}</p>
                    </div>
                    <span className="shrink-0 text-xs text-muted">
                      {relativeTime(at)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </DashboardCard>

        {/* Current Pickup Order */}
        <DashboardCard
          title="Current Pickup Order"
          action={{
            label: "View Order",
            href: currentOrder ? `/orders/${currentOrder.ref}` : "/orders",
          }}
        >
          {!currentOrder ? (
            <div className="p-5">
              <p className="text-sm text-muted">
                No orders yet — your current and past pickup orders will show up
                here after checkout.
              </p>
            </div>
          ) : (
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-slab font-medium text-forest-deep">
                  #{currentOrder.ref}
                </p>
                {currentOrder.status === "cancelled" ? (
                  <span className="rounded-pill bg-line px-2.5 py-1 text-[11px] font-medium text-maroon">
                    ● Cancelled
                  </span>
                ) : (
                  <span className="rounded-pill bg-mustard/20 px-2.5 py-1 text-[11px] font-medium text-cocoa">
                    ● {currentOrder.statusLabel}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted">
                Placed{" "}
                {new Date(currentOrder.placedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              {currentOrder.items.length > 0 && (
                <p className="mt-4 rounded-control bg-paper p-3 text-xs leading-relaxed text-ink">
                  {itemSummary}
                  {extraItems > 0 ? ` (+${extraItems} more)` : ""}
                </p>
              )}
              {currentOrder.status !== "cancelled" && (
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {steps.map((step, i) => (
                    <span
                      key={step}
                      className={`rounded-control border py-2 text-center text-xs ${
                        i === currentOrder.step
                          ? "border-forest bg-forest font-medium text-white"
                          : i < currentOrder.step
                            ? "border-cream bg-cream text-forest-deep"
                            : "border-line bg-white text-muted"
                      }`}
                    >
                      {step}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </DashboardCard>

        {/* Needs Your Response (pending substitution proposals) */}
        <DashboardCard
          title="Needs Your Response"
          action={{ label: "View Orders", href: "/orders" }}
        >
          {pendingSubs.length === 0 ? (
            <p className="px-5 py-6 text-sm text-muted">
              You&apos;re all caught up — nothing is waiting on you.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {pendingSubs.map(
                ({ id, orderRef, replacementName, forName, at }) => (
                  <li key={id} className="flex items-start gap-3 px-5 py-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-control bg-blush text-maroon">
                      <AlertCircle className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/orders/${orderRef}`}
                        className="text-sm font-medium text-forest-deep underline-offset-4 hover:underline"
                      >
                        Order #{orderRef} · Replacement
                      </Link>
                      <p className="truncate text-xs text-muted">
                        {replacementName} offered for {forName}.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-muted">
                      {relativeTime(at)}
                    </span>
                  </li>
                ),
              )}
            </ul>
          )}
        </DashboardCard>

        {/* Wishlist Preview */}
        <DashboardCard
          title="Wishlist Preview"
          action={{ label: "View Wishlist", href: "/wishlist" }}
        >
          {wishlist.length === 0 ? (
            <p className="px-5 py-6 text-sm text-muted">
              Your wishlist is empty — save products from the shop and they
              &apos;ll appear here.
            </p>
          ) : (
            <ul className="space-y-2 p-4">
              {wishlist.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-control bg-paper p-3"
                >
                  <Image
                    src={item.image ?? "/products/placeholder.webp"}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-control bg-sand/60 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-forest-deep">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted">{item.category}</p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-forest-deep">
                    {formatMoney(item.priceCents)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </DashboardCard>
      </div>
    </div>
  );
}
