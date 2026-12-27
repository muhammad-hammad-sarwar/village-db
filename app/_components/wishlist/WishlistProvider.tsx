"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { fetchMyWishlistProductIds, toggleWishlist } from "@/lib/wishlist";

interface WishlistContextValue {
  /** True when a Supabase session is present. */
  isSignedIn: boolean;
  /** Wishlist state has not finished loading for the current session. */
  loading: boolean;
  isSaved: (productId: string) => boolean;
  isPending: (productId: string) => boolean;
  /**
   * Add/remove a product. Throws on failure so callers can surface errors.
   * No-ops (resolves) when signed out — the UI should route to sign-in first.
   */
  toggle: (productId: string) => Promise<"added" | "removed">;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used inside <WishlistProvider>");
  }
  return ctx;
}

export default function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [isSignedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    async function load() {
      const { data } = await supabase.auth.getSession();
      const signedIn = Boolean(data.session);
      if (cancelled) return;
      setSignedIn(signedIn);
      if (signedIn) {
        try {
          const productIds = await fetchMyWishlistProductIds();
          if (cancelled) return;
          setIds(new Set(productIds));
        } catch {
          // Keep the last known state; the heart buttons still work.
          if (cancelled) return;
          setIds(new Set());
        }
      } else {
        setIds(new Set());
      }
      if (!cancelled) setLoading(false);
    }

    load();

    // Supabase is the source of truth: reload when the session changes so the
    // state persists across sessions/devices (no localStorage here).
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "USER_UPDATED") void load();
      if (event === "SIGNED_OUT") {
        setSignedIn(false);
        setIds(new Set());
      }
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  const toggle = useCallback(
    async (productId: string) => {
      if (!isSignedIn) return "added";
      setPending((prev) => new Set(prev).add(productId));
      try {
        const result = await toggleWishlist(productId, ids.has(productId));
        setIds((prev) => {
          const next = new Set(prev);
          if (result === "added") next.add(productId);
          else next.delete(productId);
          return next;
        });
        return result;
      } catch (error) {
        toast.error(
          error instanceof Error
            ? `Wishlist update failed: ${error.message}`
            : "Wishlist update failed.",
        );
        throw error;
      } finally {
        setPending((prev) => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        });
      }
    },
    [isSignedIn, ids],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      isSignedIn,
      loading,
      isSaved: (productId) => ids.has(productId),
      isPending: (productId) => pending.has(productId),
      toggle,
    }),
    [isSignedIn, loading, ids, pending, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
