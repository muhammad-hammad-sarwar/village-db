import { Suspense } from "react";
import Sidebar, { SidebarFallback } from "../_components/Sidebar";

// The customer area is session-gated: every page under this layout reads the
// user's Supabase session (`cookies()` → RLS-scoped queries for their
// orders/wishlist/profile), so a static PPR shell would be per-user and
// wrong. `instant = false` (Next 16's successor to `ppr = false`) lets the
// whole area block on the server instead of prerendering at build time —
// same pattern as the admin portal layout.
export const instant = false;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      {/* Sidebar calls usePathname(), so it must stream in from a Suspense
          boundary during prerendering. The fallback is the full static shell
          (only the active-link highlight is deferred), so the sidebar is
          visible immediately on first paint. */}
      <Suspense fallback={<SidebarFallback />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}