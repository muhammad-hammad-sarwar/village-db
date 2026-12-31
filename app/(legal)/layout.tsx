import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Logo from "../(customer)/_components/auth/Logo";
import { getCurrentYear } from "../_components/core/Footer";

// Footer reads new Date() (unstable at build time) — keep these small pages
// request-rendered instead of a PPR shell.
export const ppr = false;

export default async function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="border-b border-line bg-white">
        <div className="container-page flex items-center justify-between py-4">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
          >
            <ArrowLeft className="size-4" /> Back to store
          </Link>
        </div>
      </header>

      <main className="container-page flex-1 py-12 sm:py-16">{children}</main>

      <footer className="border-t border-line bg-white py-6 text-xs text-muted">
        <div className="container-page flex flex-wrap items-center justify-between gap-3">
          <p>© {await getCurrentYear()} Village DB Food Mart</p>
          <nav className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms of Service
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
