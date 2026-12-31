"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import SignOutButton from "./SignOutButton";

type State = { status: "loading" } | { status: "out" } | { status: "in"; user: User };

const UserIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="#102D20"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="10" cy="6" r="3" />
    <path d="M3.5 17.5v-1.2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v1.2" />
  </svg>
);

function accountHref(user: User) {
  const role = user.app_metadata?.role;
  // Mirrors STAFF_ROLES in proxy.ts: staff/admin/owner land in the admin
  // portal; everyone else in the customer dashboard.
  return role === "staff" || role === "admin" || role === "owner"
    ? "/admin/dashboard"
    : "/dashboard";
}

function displayName(user: User) {
  const name = user.user_metadata?.full_name;
  if (typeof name === "string" && name.trim()) return name.trim();
  if (user.email) return user.email;
  if (user.phone) return user.phone.startsWith("+") ? user.phone : `+${user.phone}`;
  return "My account";
}

function initialsOf(user: User) {
  const name = user.user_metadata?.full_name;
  if (typeof name === "string" && name.trim()) {
    return name
      .trim()
      .split(/\s+/)
      .map((part: string) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
  return user.email ? user.email[0].toUpperCase() : null;
}

export default function AccountMenu() {
  const pathname = usePathname();
  const [state, setState] = useState<State>({ status: "loading" });
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (active) setState(data.user ? { status: "in", user: data.user } : { status: "out" });
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setState(session?.user ? { status: "in", user: session.user } : { status: "out" });
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenPath(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (state.status !== "in") {
    return (
      <Link
        href="/sign-in"
        aria-label="Sign in"
        className="flex h-10.5 items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-forest-deep transition-colors hover:bg-cream"
      >
        <UserIcon />
        <span className="hidden sm:inline">Sign in</span>
      </Link>
    );
  }

  const { user } = state;
  const initials = initialsOf(user);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpenPath(open ? null : pathname)}
        className="flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-cream"
      >
        {initials ? (
          <span className="grid size-8 place-items-center rounded-full bg-forest text-[11px] font-semibold text-white">
            {initials}
          </span>
        ) : (
          <UserIcon />
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-40 mt-2 w-60 rounded-card border border-line bg-white p-2 shadow-card"
        >
          <div className="border-b border-line px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-forest-deep">{displayName(user)}</p>
          </div>
          <Link
            href={accountHref(user)}
            role="menuitem"
            className="mt-2 block rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
          >
            My account
          </Link>
          <SignOutButton className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-maroon transition-colors hover:bg-maroon/5" />
        </div>
      )}
    </div>
  );
}