import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CircleAlert,
  ClipboardList,
  Heart,
  PackageSearch,
  Plus,
  Tag,
  User,
} from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import StatCard from "@/app/_components/admin/StatCard";
import StatusBadge, {
  type OrderStatus,
} from "@/app/_components/admin/StatusBadge";
import { getStaffIdentity } from "@/lib/adminOrderData";
import {
  getAdminDashboardData,
  type AdminRequestStatus,
  type DashboardData,
  type DashboardRecentOrder,
  type DashboardRecentRequest,
} from "@/lib/adminDashboard";

export const metadata: Metadata = { title: "Store Overview" };

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

// Per-status copy for the "Orders Requiring Attention" list.
const attentionCopy: Record<
  DashboardData["attention"][number]["status"],
  { title: string; text: (placedAt: string) => string }
> = {
  New: {
    title: "New order to review",
    text: (placedAt) =>
      `Placed ${shortDate(placedAt)} — items need an availability check.`,
  },
  "Under Review": {
    title: "Needs staff review",
    text: (placedAt) =>
      `Under review since ${shortDate(placedAt)} — flagged items being resolved.`,
  },
  "Awaiting Response": {
    title: "Awaiting customer decision",
    text: (placedAt) =>
      `Replacement proposed on ${shortDate(placedAt)} — waiting on the customer's response.`,
  },
  Preparing: { title: "", text: () => "" },
  "Ready for Pickup": { title: "", text: () => "" },
  Completed: { title: "", text: () => "" },
  Cancelled: { title: "", text: () => "" },
};

const requestTone: Record<AdminRequestStatus, string> = {
  submitted: "bg-maroon/10 text-maroon",
  under_review: "bg-mustard/20 text-[#8a6a1c]",
  added_to_catalog: "bg-line text-forest-deep",
  not_planned: "bg-line text-forest-deep",
};

const outlineBtn =
  "inline-flex items-center gap-2 rounded-control border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-forest-deep transition hover:bg-paper";

export default async function AdminDashboardPage() {
  const [staff, data] = await Promise.all([
    getStaffIdentity(),
    getAdminDashboardData(),
  ]);
  const { stats, attention, recentOrders, recentRequests } = data;

  return (
    <>
      <AdminTopbar
        title="Store Overview"
        crumbs={["Dashboard", "Overview"]}
        user={staff}
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        {/* Heading + quick actions */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-slab text-3xl font-semibold text-forest-deep">
              Store <span className="text-maroon">Overview</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Manage your store activity and customer requests.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/admin/products/new" className={outlineBtn}>
              <Plus className="size-4" aria-hidden="true" /> Add Product
            </Link>
            <Link href="/admin/orders" className={outlineBtn}>
              <ClipboardList className="size-4" aria-hidden="true" /> View Pickup Orders
            </Link>
            <Link href="/admin/requests" className={outlineBtn}>
              <Heart className="size-4" aria-hidden="true" /> Review Requests
            </Link>
          </div>
        </div>

        {/* Stats */}
        <section
          aria-label="Store statistics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
        >
          <StatCard
            label="Total Products"
            value={stats.totalProducts}
            note={`Across ${stats.totalCategories} categories`}
            icon={Tag}
          />
          <StatCard
            label="Pending Pickup"
            value={stats.openOrders}
            note={`${stats.readyForPickup} ready for pickup`}
            icon={ClipboardList}
          />
          <StatCard
            label="Awaiting Response"
            value={stats.awaitingResponse}
            note="Needs customer action"
            icon={CircleAlert}
            alert
          />
          <StatCard
            label="New Wishlist Requests"
            value={stats.wishlistThisWeek}
            note="This week"
            icon={Heart}
          />
          <StatCard
            label="Registered Customers"
            value={stats.totalCustomers}
            note={`+${stats.customersThisMonth} this month`}
            icon={User}
          />
          <StatCard
            label="New Customer Requests"
            value={stats.submittedRequests}
            note={`${stats.requestsThisWeek} new this week`}
            icon={PackageSearch}
          />
        </section>

        {/* Orders requiring attention */}
        <section className="rounded-card border border-maroon/15 bg-maroon/5 p-4 sm:p-5">
          <h2 className="flex items-center gap-3 font-slab text-sm font-semibold text-maroon">
            <span className="grid size-8 place-items-center rounded-control bg-maroon/10">
              <CircleAlert className="size-4" aria-hidden="true" />
            </span>
            Orders Requiring Attention
          </h2>

          {attention.length === 0 ? (
            <p className="mt-4 text-[13px] text-muted">
              All clear — no orders need attention right now.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {attention.map((order) => {
                const copy = attentionCopy[order.status];
                return (
                  <li
                    key={order.ref}
                    className="flex items-center gap-4 rounded-control border border-line bg-white px-4 py-3"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-control bg-cream text-forest-deep">
                      <Tag className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-forest-deep">
                        Order #{order.ref} · {copy.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {copy.text(order.placedAt)}
                      </p>
                    </div>
                    <Link
                      href={`/admin/orders/${order.ref}`}
                      className="shrink-0 rounded-control bg-maroon px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-maroon-deep"
                    >
                      Review
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Recent orders + requests */}
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section className="overflow-hidden rounded-card border border-line bg-white shadow-card">
            <header className="flex items-center justify-between px-5 py-4">
              <h2 className="font-slab text-base font-semibold text-forest-deep">
                Recent Pickup Orders
              </h2>
              <Link href="/admin/orders" className={`${outlineBtn} !py-1.5 text-xs`}>
                View All
              </Link>
            </header>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-[13px]">
                <thead>
                  <tr className="bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-muted">
                    <th className="px-5 py-3 font-semibold">Reference</th>
                    <th className="px-5 py-3 font-semibold">Customer</th>
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3">
                      <span className="sr-only">Open</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {recentOrders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-6 text-muted">
                        No orders yet.
                      </td>
                    </tr>
                  ) : (
                    recentOrders.map((order: DashboardRecentOrder) => (
                      <tr key={order.ref} className="transition hover:bg-paper">
                        <td className="px-5 py-4 font-semibold text-forest-deep">
                          #{order.ref}
                        </td>
                        <td className="px-5 py-4 text-ink">{order.customer}</td>
                        <td className="px-5 py-4 text-muted">
                          {shortDate(order.date)}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge
                            status={order.status as OrderStatus}
                          />
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/orders/${order.ref}`}
                            aria-label={`Open order ${order.ref}`}
                            className="inline-block text-muted hover:text-forest-deep"
                          >
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-card border border-line bg-white shadow-card">
            <header className="flex items-center justify-between px-5 py-4">
              <h2 className="font-slab text-base font-semibold text-forest-deep">
                Recent Customer Requests
              </h2>
              <Link href="/admin/requests" className={`${outlineBtn} !py-1.5 text-xs`}>
                View All
              </Link>
            </header>

            {recentRequests.length === 0 ? (
              <p className="border-t border-line px-5 py-6 text-[13px] text-muted">
                No customer requests yet.
              </p>
            ) : (
              <ul className="divide-y divide-line border-t border-line">
                {recentRequests.map((req: DashboardRecentRequest) => (
                  <li key={req.id} className="flex items-center gap-3 px-5 py-4">
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-control ${requestTone[req.status]}`}
                    >
                      <Heart className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-forest-deep">
                        {req.name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        Requested by {req.by} · {shortDate(req.date)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
