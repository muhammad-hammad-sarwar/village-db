import type { Metadata } from "next";
import AdminSidebar from "@/app/_components/admin/AdminSidebar";
import { getSidebarCounts } from "@/lib/adminDashboard";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// The portal is session-gated (staff role claim), so its pages read
// cookies()/Supabase outside <Suspense>. `instant = false` (Next 16's
// successor to `ppr = false`) lets the whole portal block on the server
// instead of being forced to produce a static PPR shell at build time.
export const instant = false;

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Live sidebar badge counts (open orders, submitted requests). If the
  // fetch fails the portal still renders — just without the badges.
  let counts: { orders: number | null; requests: number | null } = {
    orders: null,
    requests: null,
  };
  try {
    counts = await getSidebarCounts();
  } catch {
    // no badges, portal still usable
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <AdminSidebar
        ordersCount={counts.orders}
        requestsCount={counts.requests}
      />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
