"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

/**
 * Client-side auth guard for protected pages.
 *
 * Renders `children` only after an active Supabase session has been verified.
 * A visitor who is not signed in — or whose session ends while the page is
 * open — is redirected to the existing sign-in page with the current location
 * preserved as the `?next=` destination (the convention used by
 * `lib/authRedirect.ts`).
 *
 * This complements the server-side protection in `proxy.ts`; it covers the
 * case where the session expires mid-page without a full reload.
 */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const redirected = useRef(false);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    function toSignIn() {
      if (!active || redirected.current) return;
      redirected.current = true;
      const next = encodeURIComponent(
        window.location.pathname + window.location.search,
      );
      router.replace(`/sign-in?next=${next}`);
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) {
        setAuthorized(true);
      } else {
        toSignIn();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") toSignIn();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router]);

  if (!authorized) {
    return (
      <div className="rounded-card border border-line bg-white p-10 text-center shadow-card">
        <p className="text-sm text-muted">Checking your session…</p>
      </div>
    );
  }

  return <>{children}</>;
}
