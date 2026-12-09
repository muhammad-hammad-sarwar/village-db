import Sidebar from "../_components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: replace with the real session user
  const user = { name: "Sarah Johnson", email: "sarah.j@example.com" };

  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar user={user} />
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
