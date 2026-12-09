"use client";
import Link from "next/link";
import FormField from "./FormField";

export default function SignUpForm() {
  return (
    <form className="space-y-3.5" onSubmit={(e) => e.preventDefault()}>
      <FormField
        label="Full Name"
        name="name"
        placeholder="e.g. Sarah Johnson"
        hint="Used to identify your account."
        required
      />
      <FormField
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="(555) 123-4567"
        hint="We'll use this to reach you about your orders."
        required
      />
      <FormField
        label="Email Address"
        name="email"
        type="email"
        placeholder="you@example.com"
        hint="Used for account notifications and sign-in."
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Password"
          name="password"
          type="password"
          placeholder="Create password"
          required
        />
        <FormField
          label="Confirm Password"
          name="confirm"
          type="password"
          placeholder="Re-enter password"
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
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
        </span>
      </label>

      <button
        type="submit"
        className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep"
      >
        Create Account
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
