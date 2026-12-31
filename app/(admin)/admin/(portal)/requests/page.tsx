import type { Metadata } from "next";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import RequestsManager from "@/app/_components/admin/RequestsManager";
import { getStaffIdentity } from "@/lib/adminOrderData";

export const metadata: Metadata = { title: "Customer Requests" };

export default async function AdminRequestsPage() {
  const staff = await getStaffIdentity();
  return (
    <>
      <AdminTopbar
        title="Customer Requests"
        crumbs={["Dashboard", "Customer Requests"]}
        user={staff}
        searchPlaceholder="Search requests..."
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        <div>
          <h1 className="font-slab text-3xl font-semibold text-forest-deep">
            Customer <span className="text-maroon">Requests</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            See what customers want and identify products worth adding to your store.
          </p>
        </div>

        {/* DB-backed: RequestsManager queries Supabase (RLS scopes to staff role) */}
        <RequestsManager />
      </main>
    </>
  );
}
