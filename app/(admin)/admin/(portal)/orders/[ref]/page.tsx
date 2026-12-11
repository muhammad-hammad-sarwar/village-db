import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OrderDetail from "@/app/_components/admin/OrderDetail";
import { adminOrders } from "@/lib/adminOrders";
import { getAdminOrderDetail } from "@/lib/adminOrderDetails";

type Props = { params: Promise<{ ref: string }> };

// TODO: replace with the signed-in staff member
const staff = { name: "Maria Garcia", role: "Store Manager" };

export function generateStaticParams() {
  return adminOrders.map((o) => ({ ref: o.ref }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ref } = await params;
  return { title: `Order #${ref}` };
}

export default async function AdminOrderDetailPage({ params }: Props) {
  const { ref } = await params;
  const order = getAdminOrderDetail(ref);
  if (!order) notFound();

  return <OrderDetail order={order} staff={staff} />;
}