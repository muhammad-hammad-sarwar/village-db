import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import ProductsTable from "@/app/_components/admin/ProductsTable";
import { getAdminProducts } from "@/lib/adminProducts";
import { getStaffIdentity } from "@/lib/adminOrderData";

export const metadata: Metadata = { title: "Products" };

export default async function AdminProductsPage() {
  const [rows, staff] = await Promise.all([
    getAdminProducts(),
    getStaffIdentity(),
  ]);

  return (
    <>
      <AdminTopbar
        title="Products"
        crumbs={["Dashboard", "Catalog", "Products"]}
        user={staff}
        searchPlaceholder="Search products..."
      />

      <main className="flex-1 space-y-6 px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-slab text-3xl font-semibold text-forest-deep">
              Product <span className="text-maroon">Management</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Manage the products available in your store catalog.
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-control bg-forest-deep px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-forest"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add New Product
          </Link>
        </div>

        <ProductsTable rows={rows} />
      </main>
    </>
  );
}
