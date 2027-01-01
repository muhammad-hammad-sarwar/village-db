"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { destinationAfterAuth } from "@/lib/authRedirect";
import {
  formatPhoneNumber,
  isValidPhone,
  normalizePhone,
} from "@/lib/phone";
import FormField from "./FormField";

type Errors = {
  phone?: string;
  email?: string;
  password?: string;
  confirm?: string;
  form?: string;
};

export default function SignUpForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [phoneInput, setPhoneInput] = useState("");

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const phone = normalizePhone(String(data.get("phone")));
    const email = String(data.get("email")).trim().toLowerCase();
    const password = String(data.get("password"));

    const found: Errors = {};
    if (!isValidPhone(phone)) found.phone = "Enter a valid mobile number.";
    if (password.length < 8) found.password = "Use at least 8 characters.";
    if (password !== data.get("confirm"))
      found.confirm = "Passwords don't match.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    const destination = destinationAfterAuth();
    const { data: result, error } = await createClient().auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name, phone },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(destination)}`,
      },
    });
    setLoading(false);

    if (error) {
      if (error.code === "user_already_exists") {
        setErrors({ email: "An account with this email already exists." });
      } else if (error.code === "weak_password") {
        setErrors({ password: "That password is too weak. Try a longer one." });
      } else if (error.status === 429) {
        setErrors({
          form: "Too many attempts. Please wait a minute and try again.",
        });
      } else {
        setErrors({
          form: "We couldn't create your account. Please try again.",
        });
      }
      return;
    }

    if (result.user && result.user.identities?.length === 0) {
      setErrors({ email: "An account with this email already exists." });
      return;
    }

    if (result.session) {
      router.replace(destination);
      router.refresh();
      return;
    }

    setSentTo(email);
  }

  if (sentTo) {
    return (
      <div className="text-center sm:text-left">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-cream text-forest sm:mx-0">
          <Mail className="size-6" />
        </span>
        <h1 className="mt-6 font-slab text-3xl font-medium text-forest-deep">
          Check your <span className="text-maroon">email.</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We sent a confirmation link to <b className="text-ink">{sentTo}</b>.
          Open it to finish setting up your account.
        </p>
        <Link
          href="/sign-in"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest"
        >
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-3.5" onSubmit={onSubmit}>
      <FormField
        label="Full Name"
        name="name"
        autoComplete="name"
        placeholder="e.g. Sarah Johnson"
        hint="Used to identify your account."
        maxLength={80}
        required
      />
      <FormField
        label="Phone Number"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="(555) 123-4567"
        hint="Enter a 10-digit US phone number."
        value={phoneInput}
        maxLength={14}
        onChange={(event) =>
          setPhoneInput(formatPhoneNumber(event.target.value))
        }
        error={errors.phone}
        required
      />
      <FormField
        label="Email Address"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        hint="Used for account notifications and sign-in."
        error={errors.email}
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create password"
          minLength={8}
          error={errors.password}
          required
        />
        <FormField
          label="Confirm Password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter password"
          minLength={8}
          error={errors.confirm}
          required
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-ink">
        <input type="checkbox" required className="form-checkbox" />
        <span>
          I agree to the{" "}
          <Link href="/terms" className="underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
        </span>
      </label>

      {errors.form && (
        <p role="alert" className="text-xs font-medium text-maroon">
          {errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Creating account…" : "Create Account"}
      </button>

      <p className="text-right text-xs text-muted">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-forest">
          Sign In
        </Link>
      </p>
    </form>
  );
}
