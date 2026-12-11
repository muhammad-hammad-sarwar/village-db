import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/app/_components/ui/Eyebrow";
import AdminLoginForm from "@/app/_components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Staff Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel (desktop only) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-forest-deep p-10 lg:flex xl:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(255_255_255/0.16),transparent_60%)]"
        />

        <Image
          src="/village-db-food-mart-logo-light.svg"
          alt="Village DB Food Mart"
          width={170}
          height={56}
          priority
          className="relative"
        />

        <div className="relative max-w-md">
          <h2 className="heading-section text-cream!">
            Store Management Portal.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Sign in to manage products, pickup orders, and customer requests.
          </p>
        </div>

        {/* Decorative dashboard preview */}
        <div
          aria-hidden="true"
          className="relative grid aspect-4/2 place-items-center rounded-card border border-white/10 bg-white/5"
        >
          <div className="w-64 rounded-control border border-white/20 p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="h-2 w-28 rounded-full bg-cream/60" />
                <div className="h-1.5 w-20 rounded-full bg-cream/40" />
              </div>
              <span className="size-3.5 rounded-full bg-maroon" />
            </div>
            <div className="mt-4 space-y-2 border-t border-white/20 pt-4">
              <div className="h-5 rounded-md bg-white/10" />
              <div className="h-5 rounded-md bg-white/10" />
              <div className="h-5 rounded-md bg-white/10" />
            </div>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <section className="flex flex-col justify-center bg-paper px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
        <Link
          href="/"
          aria-label="Village DB Food Mart home"
          className="mb-8 lg:hidden"
        >
          <Image
            src="/Village DB Food Mart Logo 1.svg"
            alt="Village DB Food Mart"
            width={170}
            height={56}
            priority
          />
        </Link>

        <div className="w-full max-w-md">
          <header className="mb-8">
            <Eyebrow>Staff Access</Eyebrow>
            <h1 className="mt-4 font-slab text-3xl font-bold text-forest-deep">
              Store Management <span className="text-maroon">Portal.</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Authorized staff only. Sign in to access the store operations
              dashboard.
            </p>
          </header>

          <AdminLoginForm />

          <p className="mt-6 rounded-control bg-cream px-4 py-3 text-center text-xs text-muted">
            <strong className="font-semibold text-forest-deep">
              Need access?
            </strong>{" "}
            Contact the store owner to request staff credentials.
          </p>
        </div>
      </section>
    </main>
  );
}