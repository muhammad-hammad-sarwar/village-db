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

const nav = [
  { label: "Overview", href: "/dashboard", icon: LayoutGrid },
  { label: "My Orders", href: "/orders", icon: ShoppingBag },
  { label: "Messages & Updates", href: "/messages", icon: MessageSquare },
  { label: "My Wishlist", href: "/wishlist", icon: Heart },
  { label: "My Profile", href: "/profile", icon: User },
];

export default function Sidebar({
  user,
}: {
  user: { name: string; email: string };
}) {
  const pathname = usePathname();
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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

      <div className="flex items-center gap-3 rounded-control border border-line bg-cream/40 p-3">
        <span className="grid size-9 place-items-center rounded-full bg-forest text-xs font-medium text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-forest-deep">
            {user.name}
          </p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
      </div>
    </aside>
  );
}
