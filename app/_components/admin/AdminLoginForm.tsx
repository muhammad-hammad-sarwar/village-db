"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import AuthField from "@/app/_components/auth/AuthField";

/** Where staff land after signing in */
const AFTER_LOGIN = "/admin/dashboard";
/** Roles allowed into the portal (set in Supabase user app_metadata) */
const STAFF_ROLES = ["staff", "admin", "owner"];

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error || !data.user) {
      setLoading(false);
      setError(
        error?.status === 429
          ? "Too many attempts. Please wait a minute and try again."
          : "Incorrect email or password.",
      );
      return;
    }

    // Keep customers out of the staff portal
    const role = data.user.app_metadata?.role as string | undefined;
    if (!role || !STAFF_ROLES.includes(role)) {
      await supabase.auth.signOut();
      setLoading(false);
      setError("This account does not have staff access.");
      return;
    }

    router.replace(AFTER_LOGIN);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <AuthField
        label="Staff Email"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="name@villagedb.com"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <AuthField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-ink">
        <input
          type="checkbox"
          name="remember"
          className="form-checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        Remember this device
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-maroon">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-control bg-forest-deep py-3.5 text-sm font-semibold text-white transition hover:bg-forest disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign In to Portal"}
      </button>
    </form>
  );
}