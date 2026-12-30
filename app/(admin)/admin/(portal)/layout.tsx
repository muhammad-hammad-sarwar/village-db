import type { Metadata } from "next";
import AdminSidebar from "@/app/_components/admin/AdminSidebar";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// The portal is session-gated (staff role claim), so its pages read
// cookies()/Supabase outside <Suspense> and must not build a PPR shell.
export const ppr = false;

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