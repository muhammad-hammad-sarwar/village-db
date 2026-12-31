import type { Metadata } from "next";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import OrdersTable from "@/app/_components/admin/OrdersTable";
import StatCard from "@/app/_components/admin/StatCard";
import { type PickupOrderStatus } from "@/lib/adminOrders";
import { getAdminOrders, getStaffIdentity } from "@/lib/adminOrderData";

export const metadata: Metadata = { title: "Pickup Orders" };

export default async function AdminOrdersPage() {
  const [orders, staff] = await Promise.all([
    getAdminOrders(),
    getStaffIdentity(),
  ]);

  const count = (status: PickupOrderStatus) =>
    orders.filter((o) => o.status === status).length;

  return (
    <>
      <AdminTopbar
        title="Pickup Orders"
        crumbs={["Dashboard", "Pickup Orders"]}
        user={staff}
        searchPlaceholder="Search orders..."
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        <div>
          <h1 className="font-slab text-3xl font-semibold text-forest-deep">
            Pickup <span className="text-maroon">Orders</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Review customer orders and manage their pickup progress.
          </p>
        </div>

        <section
          aria-label="Order statistics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          <StatCard label="New Orders" value={count("New")} note="Awaiting review" />
          <StatCard
            label="Under Review"
            value={count("Under Review")}
            note="Checking availability"
          />
          <StatCard
            label="Awaiting Response"
            value={count("Awaiting Response")}
            note="Customer action needed"
            alert
          />
          <StatCard label="Preparing" value={count("Preparing")} note="In progress" />
          <StatCard
            label="Ready for Pickup"
            value={count("Ready for Pickup")}
            note="Awaiting collection"
          />
        </section>

        <OrdersTable rows={orders} />
      </main>
    </>
  );
}
