"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { clearBulkDraft } from "@/features/bulkRequests/clearDraft";

type Props = {
  className?: string;
  children?: ReactNode;
};

export default function SignOutButton({
  className,
  children = "Sign out",
}: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    if (busy) return;
    setBusy(true);
    await createClient().auth.signOut();
    clearBulkDraft();
    router.replace("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={busy}
      className={`cursor-pointer disabled:cursor-wait disabled:opacity-60 ${className ?? ""}`}
    >
      {busy ? "Signing out…" : children}
    </button>
  );
}
