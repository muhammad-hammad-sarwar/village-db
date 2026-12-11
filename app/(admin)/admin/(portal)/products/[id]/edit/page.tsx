import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import AdminTopbar from "@/app/_components/admin/AdminTopbar";
import ProductEditForm from "@/app/_components/admin/ProductEditForm";
import { adminProducts, getAdminProduct } from "@/lib/adminProducts";

type Props = { params: Promise<{ id: string }> };

// TODO: replace with the signed-in staff member
const staff = { name: "Maria Garcia", role: "Store Manager" };

export function generateStaticParams() {
  return adminProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getAdminProduct(id);
  return { title: product ? `Edit ${product.name}` : "Edit Product" };
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = getAdminProduct(id);
  if (!product) notFound();

  return (
    <>
      <AdminTopbar
        title="Edit Product"
        crumbs={["Dashboard", "Products", `Edit · ${product.name}`]}
        user={staff}
        actions={
          <>
            <Link
              href="/admin/products"
              className="rounded-control border border-line bg-white px-5 py-2.5 text-[13px] font-medium text-forest-deep transition hover:bg-paper"
            >
              Cancel
            </Link>
            {/* Submits the form below even though it sits outside of it */}
            <button
              type="submit"
              form="product-form"
              className="inline-flex cursor-pointer items-center gap-2 rounded-control bg-forest-deep px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-forest"
            >
              <Check className="size-4" aria-hidden="true" />
              Save Changes
            </button>
          </>
        }
      />

      <main className="flex-1 px-4 py-8 sm:px-8">
        <ProductEditForm product={product} />
      </main>
    </>
  );
}