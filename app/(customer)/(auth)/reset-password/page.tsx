"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AuthHeading from "../../_components/auth/auth-heading";
import FormField from "../../_components/auth/FormField";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setError("");
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password"));
    if (password !== data.get("confirm"))
      return setError("Passwords don't match.");

    setLoading(true);
    const { error } = await createClient().auth.updateUser({ password });
    setLoading(false);
    if (error)
      return setError("This link has expired. Please request a new one.");
    router.push("/dashboard");
  }

  return (
    <>
      <AuthHeading
        eyebrow="Reset Password"
        title="Choose a new"
        accent="password."
        description="Pick something at least 8 characters long."
      />
      <form className="space-y-5" onSubmit={onSubmit}>
        <FormField
          label="New Password"
          name="password"
          type="password"
          minLength={8}
          required
        />
        <FormField
          label="Confirm New Password"
          name="confirm"
          type="password"
          minLength={8}
          error={error}
          required
        />
        <button
          disabled={loading}
          className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep disabled:opacity-60"
        >
          {loading ? "Updating…" : "Update Password"}
        </button>
      </form>
    </>
  );
}
