"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import AuthHeading from "../../_components/auth/auth-heading";
import FormField from "../../_components/auth/FormField";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function send() {
    if (loading) return;
    setLoading(true);
    setError("");
    const redirect = new URL("/auth/callback", window.location.origin);
    redirect.searchParams.set("next", "/reset-password");
    const { error } = await createClient().auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      {
        redirectTo: redirect.toString(),
      },
    );
    setLoading(false);

    if (error && error.status !== 400)
      return setError("Something went wrong. Please try again in a moment.");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center sm:text-left">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-cream text-forest sm:mx-0">
          <Mail className="size-6" />
        </span>
        <h1 className="mt-6 font-slab text-3xl font-medium text-forest-deep">
          Check your <span className="text-maroon">email.</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          If an account exists for <b className="text-ink">{email}</b>,
          we&apos;ve sent a link to reset your password. Open it on this device
          to choose a new one.
        </p>
        <p className="mt-6 text-xs text-muted">
          Didn&apos;t get it? Check your spam folder, or{" "}
          <button
            onClick={send}
            disabled={loading}
            className="font-semibold text-forest hover:underline disabled:opacity-50"
          >
            resend the link
          </button>
          {" · "}
          <button
            onClick={() => setSent(false)}
            className="font-semibold text-forest hover:underline"
          >
            use a different email
          </button>
        </p>
        <Link
          href="/sign-in"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest"
        >
          <ArrowLeft className="size-4" /> Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <>
      <AuthHeading
        eyebrow="Forgot Password"
        title="Reset your"
        accent="password."
        description="Enter the email you signed up with and we'll send you a link to set a new password."
      />
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <FormField
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          required
        />
        <button
          disabled={loading}
          className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send Reset Link"}
        </button>
        <Link
          href="/sign-in"
          className="flex items-center justify-center gap-2 text-xs font-semibold text-forest"
        >
          <ArrowLeft className="size-3.5" /> Back to Sign In
        </Link>
      </form>
    </>
  );
}
