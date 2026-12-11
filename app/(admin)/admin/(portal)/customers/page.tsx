import type { Metadata } from "next";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import CustomersManager from "@/app/_components/admin/CustomersManager";
import { adminCustomers } from "@/lib/adminCustomers";

export const metadata: Metadata = { title: "Customers" };

const staff = { name: "Maria Garcia", role: "Store Manager" };

export default function AdminCustomersPage() {
  return (
    <>
      <AdminTopbar
        title="Customers"
        crumbs={["Dashboard", "Customers"]}
        user={staff}
        searchPlaceholder="Search customers..."
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        <div>
          <h1 className="font-slab text-3xl font-semibold text-forest-deep">
            Customer <span className="text-maroon">Management</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Manage registered customers and view their activity.
          </p>
        </div>

        <CustomersManager initial={adminCustomers} />
      </main>
    </>
  );
}