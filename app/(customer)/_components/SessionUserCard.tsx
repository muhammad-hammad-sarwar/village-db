"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * Bottom-of-sidebar user card. Shimmers until the session user is
 * fetched, then shows the real name/email — the rest of the sidebar
 * renders instantly, so only this block ever shows a loading state.
 */
export default function SessionUserCard() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    createClient().auth.getUser().then(({ data }) => {
      if (cancelled) return;
      const u = data.user;
      const fullName =
        typeof u?.user_metadata?.full_name === "string"
          ? u.user_metadata.full_name.trim()
          : "";
      const contact = u?.email || u?.phone || "";
      setUser({ name: fullName || contact || "Your account", email: contact });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!user) {
    return (
      <div className="flex items-center gap-3 rounded-control border border-line bg-cream/40 p-3">
        <span className="size-9 animate-pulse rounded-full bg-cream" />
        <div className="min-w-0 space-y-1.5">
          <span className="block h-3.5 w-24 animate-pulse rounded bg-cream" />
          <span className="block h-3 w-32 animate-pulse rounded bg-cream" />
        </div>
      </div>
    );
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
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
  );
}
