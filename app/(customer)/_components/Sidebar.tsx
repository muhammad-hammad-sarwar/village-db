"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SignOutButton from "@/app/_components/auth/SignOutButton";
import {
  LayoutGrid,
  ShoppingBag,
  MessageSquare,
  Heart,
  User,
  LogOut,
} from "lucide-react";
import Logo from "./auth/Logo";
import SessionUserCard from "./SessionUserCard";

const nav = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "My Orders", href: "/orders", icon: ShoppingBag },
  { label: "Messages & Updates", href: "/messages", icon: MessageSquare },
  { label: "My Wishlist", href: "/wishlist", icon: Heart },
  { label: "My Profile", href: "/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line px-4 py-6 lg:flex">
      <div className="border-b border-line px-2 pb-6">
        <Logo />
      </div>

      <nav className="mt-4 flex-1 space-y-1">
        {nav.map(({ label, href, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-control px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-cream font-medium text-forest-deep"
                  : "text-ink hover:bg-cream/60"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <SignOutButton className="mb-4 flex items-center gap-3 px-3 py-2 text-sm text-muted hover:text-ink">
        <LogOut className="size-4" /> Sign Out
      </SignOutButton>

      <SessionUserCard />
    </aside>
  );
}

/**
 * Static shell rendered while `<Sidebar />` streams in during build-time
 * prerendering (it calls `usePathname()`, so the real one must sit inside
 * a `<Suspense>` boundary). Same chrome and links, only the active-state
 * highlight is missing — so users never see a blank or delayed sidebar.
 */
export function SidebarFallback() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line px-4 py-6 lg:flex">
      <div className="border-b border-line px-2 pb-6">
        <Logo />
      </div>

      <nav className="mt-4 flex-1 space-y-1">
        {nav.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-control px-3 py-2.5 text-sm text-ink hover:bg-cream/60"
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>

      <SignOutButton className="mb-4 flex items-center gap-3 px-3 py-2 text-sm text-muted hover:text-ink">
        <LogOut className="size-4" /> Sign Out
      </SignOutButton>

      <SessionUserCard />
    </aside>
  );
}
