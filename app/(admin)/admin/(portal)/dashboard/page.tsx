import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CircleAlert,
  ClipboardList,
  Heart,
  Plus,
  Tag,
  User,
} from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import StatCard from "@/app/_components/admin/StatCard";
import StatusBadge, {
  type OrderStatus,
} from "@/app/_components/admin/StatusBadge";

export const metadata: Metadata = { title: "Store Overview" };

// ---------------------------------------------------------------------------
// TODO: replace all mock data below with Supabase queries
// ---------------------------------------------------------------------------
const staff = { name: "Maria Garcia", role: "Store Manager" };

const attention = [
  {
    ref: "VDB-2026-00142",
    title: "Classic Chocolate Bar unavailable",
    text: "Replacement proposed. Waiting for Sarah Johnson's response.",
  },
  {
    ref: "VDB-2026-00138",
    title: "Pending decision",
    text: "Customer has not yet responded to replacement proposal.",
  },
  {
    ref: "VDB-2026-00140",
    title: "New order to review",
    text: "Received 15 minutes ago. 5 items to verify availability.",
  },
];

const recentOrders: {
  ref: string;
  customer: string;
  date: string;
  status: OrderStatus;
}[] = [
  { ref: "VDB-2026-00142", customer: "Sarah Johnson", date: "Dec 5", status: "Preparing" },
  { ref: "VDB-2026-00140", customer: "James Wilson", date: "Dec 5", status: "New" },
  { ref: "VDB-2026-00138", customer: "Sarah Johnson", date: "Dec 3", status: "Awaiting" },
  { ref: "VDB-2026-00124", customer: "Priya Patel", date: "Nov 28", status: "Ready" },
  { ref: "VDB-2026-00112", customer: "Michael Chen", date: "Nov 20", status: "Completed" },
];

const recentRequests: {
  name: string;
  by: string;
  date: string;
  tone: "maroon" | "neutral" | "mustard";
}[] = [
  { name: "Imported Strawberry Candy", by: "Sarah Johnson", date: "Dec 2", tone: "maroon" },
  { name: "Organic Almond Milk", by: "Sarah Johnson", date: "Nov 25", tone: "neutral" },
  { name: "Gluten-Free Crackers", by: "David Kim", date: "Nov 18", tone: "mustard" },
  { name: "Spicy Mango Salsa", by: "Sarah Johnson", date: "Nov 10", tone: "neutral" },
];

const toneClass = {
  maroon: "bg-maroon/10 text-maroon",
  neutral: "bg-line text-forest-deep",
  mustard: "bg-mustard/20 text-[#8a6a1c]",
};

const outlineBtn =
  "inline-flex items-center gap-2 rounded-control border border-line bg-white px-4 py-2.5 text-[13px] font-medium text-forest-deep transition hover:bg-paper";

export default function AdminDashboardPage() {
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
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          <StatCard label="Total Products" value={148} note="Across 7 categories" icon={Tag} />
          <StatCard label="Pending Pickup" value={12} note="4 ready for pickup" icon={ClipboardList} />
          <StatCard label="Awaiting Response" value={3} note="Needs customer action" icon={CircleAlert} alert />
          <StatCard label="New Wishlist Requests" value={7} note="This week" icon={Heart} />
          <StatCard label="Registered Customers" value={234} note="+12 this month" icon={User} />
        </section>

        {/* Orders requiring attention */}
        <section className="rounded-card border border-maroon/15 bg-maroon/5 p-4 sm:p-5">
          <h2 className="flex items-center gap-3 font-slab text-sm font-semibold text-maroon">
            <span className="grid size-8 place-items-center rounded-control bg-maroon/10">
              <CircleAlert className="size-4" aria-hidden="true" />
            </span>
            Orders Requiring Attention
          </h2>

          <ul className="mt-4 space-y-3">
            {attention.map((item) => (
              <li
                key={item.ref}
                className="flex items-center gap-4 rounded-control border border-line bg-white px-4 py-3"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-control bg-cream text-forest-deep">
                  <Tag className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-forest-deep">
                    Order #{item.ref} · {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{item.text}</p>
                </div>
                <Link
                  href={`/admin/orders/${item.ref}`}
                  className="shrink-0 rounded-control bg-maroon px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-maroon-deep"
                >
                  Review
                </Link>
              </li>
            ))}
          </ul>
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
                  {recentOrders.map((order) => (
                    <tr key={order.ref} className="transition hover:bg-paper">
                      <td className="px-5 py-4 font-semibold text-forest-deep">
                        #{order.ref}
                      </td>
                      <td className="px-5 py-4 text-ink">{order.customer}</td>
                      <td className="px-5 py-4 text-muted">{order.date}</td>
                      <td className="px-5 py-4">
                        <StatusBadge status={order.status} />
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
                  ))}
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

            <ul className="divide-y divide-line border-t border-line">
              {recentRequests.map((req) => (
                <li key={req.name} className="flex items-center gap-3 px-5 py-4">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-control ${toneClass[req.tone]}`}
                  >
                    <Heart className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-forest-deep">
                      {req.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      Requested by {req.by} · {req.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}