import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OrderDetail from "@/app/_components/admin/OrderDetail";
import {
  getAdminOrderDetail,
  getReplacementOptions,
  getStaffIdentity,
} from "@/lib/adminOrderData";

type Props = { params: Promise<{ ref: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ref } = await params;
  return { title: `Order #${ref}` };
}

export default async function AdminOrderDetailPage({ params }: Props) {
  const { ref } = await params;

  const [order, replacements, staff] = await Promise.all([
    getAdminOrderDetail(ref),
    getReplacementOptions(),
    getStaffIdentity(),
  ]);

  if (!order) notFound();

  return <OrderDetail order={order} replacements={replacements} staff={staff} />;
}
