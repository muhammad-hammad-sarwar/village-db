import BrandPanel from "../_components/auth/brand-panel";
import Logo from "../_components/auth/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <BrandPanel />

      <section className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto w-full max-w-md">{children}</div>
      </section>
    </main>
  );
}
