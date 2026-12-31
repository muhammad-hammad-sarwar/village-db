import type { Metadata } from "next";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import CustomersManager from "@/app/_components/admin/CustomersManager";
import { getAdminCustomers } from "@/lib/adminCustomerData";
import { getStaffIdentity } from "@/lib/adminOrderData";

export const metadata: Metadata = { title: "Customers" };

export default async function AdminCustomersPage() {
  const [staff, customers] = await Promise.all([
    getStaffIdentity(),
    getAdminCustomers(),
  ]);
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

        <CustomersManager initial={customers} />
      </main>
    </>
  );
}