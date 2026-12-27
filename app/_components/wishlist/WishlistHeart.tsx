"use client";

import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import type { MouseEvent } from "react";
import toast from "react-hot-toast";
import { useWishlist } from "./WishlistProvider";

interface WishlistHeartProps {
  productId: string;
  productName: string;
  /**
   * `circle` — compact round button for product cards (default).
   * `pill`  — bordered button with label, for the product detail page.
   */
  variant?: "circle" | "pill";
  /** Extra classes (e.g. absolute positioning inside a card). */
  className?: string;
}

/**
 * Toggle a product in/out of the signed-in customer's wishlist.
 *
 * - Reflects persisted Supabase state (no localStorage).
 * - Clicking while signed out routes to sign-in, preserving the page.
 * - Never triggers surrounding card/link navigation (stopPropagation).
 */
export default function WishlistHeart({
  productId,
  productName,
  variant = "circle",
  className = "",
}: WishlistHeartProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isSignedIn, isSaved, isPending, toggle } = useWishlist();
  const saved = isSaved(productId);
  const pending = isPending(productId);

  async function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // Don't let the click bubble into card navigation.
    event.preventDefault();
    event.stopPropagation();
    if (pending) return;

    if (!isSignedIn) {
      router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
      return;
    }

    try {
      const result = await toggle(productId);
      toast.success(
        result === "added"
          ? `${productName} added to your wishlist`
          : `${productName} removed from your wishlist`,
      );
    } catch {
      // The provider already toasted the error message.
    }
  }

  const label = isSignedIn
    ? saved
      ? `Remove ${productName} from wishlist`
      : `Add ${productName} to wishlist`
    : `Sign in to save ${productName} to your wishlist`;

  if (variant === "pill") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        aria-label={label}
        disabled={pending}
        onClick={handleClick}
        className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-control border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:border-forest hover:bg-cream/50 disabled:cursor-wait disabled:opacity-60"
      >
        <Heart
          className={`h-[18px] w-[18px] ${saved ? "fill-maroon text-maroon" : "text-ink"}`}
          aria-hidden="true"
        />
        {saved ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={label}
      disabled={pending}
      onClick={handleClick}
      className={`grid size-8 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-card transition hover:bg-blush/60 disabled:cursor-wait disabled:opacity-60 ${className}`}
    >
      <Heart
        className={`size-4 transition ${saved ? "fill-maroon text-maroon" : ""}`}
        aria-hidden="true"
      />
    </button>
  );
}
