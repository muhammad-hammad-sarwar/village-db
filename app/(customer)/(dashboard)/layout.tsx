import { Suspense } from "react";
import Sidebar, { SidebarFallback } from "../_components/Sidebar";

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