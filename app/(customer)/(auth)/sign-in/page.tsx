import Link from "next/link";
import AuthHeading from "../../_components/auth/auth-heading";
import FormField from "../../_components/auth/FormField";
export default function SignInPage() {
  return (
    <>
      <AuthHeading
        eyebrow="Sign In"
        title="Good to"
        accent="see you."
        description="Enter your credentials to access your Village DB account."
      />
      <form className="space-y-3.5">
        <FormField
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          placeholder="Enter password"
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

        <button className="w-full rounded-control bg-forest py-3 text-sm font-medium text-white transition hover:bg-forest-deep">
          Sign In
        </button>
        <p className="text-right text-xs text-muted">
          Don&apos; have an account?{" "}
          <Link href="/sign-up" className="font-semibold text-forest">
            Create one
          </Link>
        </p>
      </form>
    </>
  );
}
