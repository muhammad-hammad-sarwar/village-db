import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Sidebar from "../_components/Sidebar";

async function SessionSidebar() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;

  const fullName =
    typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name.trim() : "";
  const contact = user?.email || user?.phone || "";

  return <Sidebar user={{ name: fullName || contact || "Your account", email: contact }} />;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-paper">
      <Suspense fallback={<aside className="hidden w-64 shrink-0 border-r border-line lg:block" />}>
        <SessionSidebar />
      </Suspense>
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}