import type { Metadata } from "next";
import AdminSidebar from "@/app/_components/admin/AdminSidebar";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// The portal is session-gated (staff role claim), so its pages read
// cookies()/Supabase outside <Suspense>. `instant = false` (Next 16's
// successor to `ppr = false`) lets the whole portal block on the server
// instead of being forced to produce a static PPR shell at build time.
export const instant = false;

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}