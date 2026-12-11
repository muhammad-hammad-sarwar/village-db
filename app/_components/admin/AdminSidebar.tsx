"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  Heart,
  LayoutGrid,
  LogOut,
  MessageSquare,
  Settings,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** TODO: replace with live counts from Supabase */
  badge?: number;
};

const sections: { title: string; items: NavItem[] }[] = [
  {
    title: "Main",
    items: [
      { label: "Overview", href: "/admin/dashboard", icon: LayoutGrid },
      { label: "Pickup Orders", href: "/admin/orders", icon: ClipboardList, badge: 4 },
      { label: "Products", href: "/admin/products", icon: Tag },
      { label: "Customer Requests", href: "/admin/requests", icon: Heart, badge: 7 },
      { label: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    title: "Communication",
    items: [
      { label: "Messages", href: "/admin/messages", icon: MessageSquare, badge: 3 },
    ],
  },
  {
    title: "System",
    items: [{ label: "Settings", href: "/admin/settings", icon: Settings }],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await createClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-forest-deep px-4 py-6 lg:flex">
      <Link
        href="/admin/dashboard"
        aria-label="Village DB Food Mart staff portal"
        className="border-b border-white/10 px-2 pb-6"
      >
        <Image
          src="/village-db-food-mart-logo-light.svg"
          alt="Village DB Food Mart"
          width={150}
          height={50}
          priority
        />
      </Link>

      <nav aria-label="Staff navigation" className="mt-6 flex-1 space-y-6 overflow-y-auto">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {section.title}
            </p>
            <ul className="mt-2 space-y-1">
              {section.items.map(({ label, href, icon: Icon, badge }) => {
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-control px-3 py-2.5 text-[13px] font-medium transition ${
                        active
                          ? "bg-white/10 text-white"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="flex-1">{label}</span>
                      {badge ? (
                        <span className="grid min-w-5 place-items-center rounded-full bg-maroon px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={signOut}
        className="flex cursor-pointer items-center gap-3 rounded-control px-3 py-2.5 text-[13px] font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Sign Out
      </button>
    </aside>
  );
}