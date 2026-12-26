"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { destinationAfterAuth } from "@/lib/authRedirect";
import FormField from "./FormField";

export default function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    const { error } = await createClient().auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      setLoading(false);
      setError(
        error.code === "email_not_confirmed"
          ? "Please confirm your email first. Check your inbox for the link we sent."
          : error.status === 429
            ? "Too many attempts. Please wait a minute and try again."
            : "Incorrect email or password.",
      );
      return;
    }

    router.replace(destinationAfterAuth());
    router.refresh();
  }

  return (
    <form className="space-y-3.5" onSubmit={onSubmit}>
      <FormField
        label="Email Address"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className="flex items-center justify-between text-xs">
        <label className="flex cursor-pointer items-center gap-2 text-ink">
          <input type="checkbox" name="remember" className="form-checkbox" />
          Remember me
        </label>
        <Link
          href="/forgot-password"
          className="font-semibold text-forest hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-maroon">
          {error}
        </p>
      )}

      <button
        disabled={loading}
        className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Signing in…" : "Sign In"}
      </button>
      <p className="text-right text-xs text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="font-semibold text-forest">
          Create one
        </Link>
      </p>
    </form>
  );
}