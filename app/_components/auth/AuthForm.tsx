"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import AuthField from "./AuthField";

export type AuthMode = "login" | "signup";
type Method = "email" | "phone";

const RESEND_SECONDS = 60;
/** Where the user lands after signing in */
const AFTER_AUTH = "/shop";

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("email");
  const [step, setStep] = useState<"details" | "code">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [wait, setWait] = useState(0);

  // Countdown for the resend button
  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = phone.replace(/[\s()-]/g, "");
  const destination = method === "email" ? cleanEmail : cleanPhone;

  async function sendCode() {
    setError("");
    if (method === "phone" && !/^\+[1-9]\d{7,14}$/.test(cleanPhone)) {
      setError("Enter your number with the country code, for example +1 555 123 4567.");
      return;
    }

    setLoading(true);
    const options = {
      shouldCreateUser: mode === "signup",
      data: mode === "signup" ? { full_name: name.trim() } : undefined,
    };
    const { error } = await createClient().auth.signInWithOtp(
      method === "email" ? { email: cleanEmail, options } : { phone: cleanPhone, options },
    );
    setLoading(false);

    if (error) {
      setError(
        error.status === 429
          ? "Too many attempts. Please wait a minute and try again."
          : mode === "login"
            ? "We couldn't send a code. If you're new here, please sign up first."
            : "We couldn't send a code. Please check your details and try again.",
      );
      return;
    }
    setCode("");
    setStep("code");
    setWait(RESEND_SECONDS);
  }

  async function verifyCode() {
    setError("");
    setLoading(true);
    const { error } = await createClient().auth.verifyOtp(
      method === "email"
        ? { email: cleanEmail, token: code, type: "email" }
        : { phone: cleanPhone, token: code, type: "sms" },
    );

    if (error) {
      setLoading(false);
      setError("That code is wrong or has expired.");
      return;
    }
    router.replace(AFTER_AUTH);
    router.refresh();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    void (step === "details" ? sendCode() : verifyCode());
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {step === "details" ? (
        <>
          <div role="group" aria-label="Sign in method" className="flex gap-2">
            {(["email", "phone"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={method === value}
                onClick={() => {
                  setMethod(value);
                  setError("");
                }}
                className={`cursor-pointer rounded-pill border px-4 py-2 text-[13px] font-medium capitalize ${
                  method === value ? "border-forest bg-forest text-white" : "border-line bg-white"
                }`}
              >
                {value}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <AuthField label="Full name" name="name" autoComplete="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          )}

          {method === "email" ? (
            <AuthField key="email" label="Email address" type="email" name="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          ) : (
            <AuthField key="phone" label="Phone number" type="tel" name="tel" autoComplete="tel" required placeholder="+1 555 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} />
          )}
        </>
      ) : (
        <>
          <p className="text-sm text-muted">
            Enter the code we sent to <strong className="text-ink">{destination}</strong>.
          </p>
          <AuthField label="Verification code" name="code" inputMode="numeric" autoComplete="one-time-code" required autoFocus pattern="\d{6,10}" maxLength={10} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
        </>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-maroon">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full cursor-pointer rounded-pill bg-forest py-3.5 text-sm font-semibold text-white hover:bg-forest-soft disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Please wait…" : step === "details" ? "Send code" : mode === "login" ? "Verify and log in" : "Verify and create account"}
      </button>

      {step === "code" && (
        <div className="flex justify-between text-[13px] font-semibold text-forest">
          <button
            type="button"
            onClick={() => {
              setStep("details");
              setError("");
            }}
            className="cursor-pointer underline"
          >
            Change details
          </button>
          <button type="button" disabled={wait > 0 || loading} onClick={sendCode} className="cursor-pointer underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline">
            {wait > 0 ? `Resend in ${wait}s` : "Resend code"}
          </button>
        </div>
      )}
    </form>
  );
}
