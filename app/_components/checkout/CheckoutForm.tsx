"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BasketIcon } from "../ui/icons";
import Field, { controlClass } from "../ui/Field";
import CheckoutStep from "./CheckoutStep";
import { createClient } from "@/lib/supabase/client";
import {
  formatPhoneNumber,
  isValidPhone,
  normalizePhone,
} from "@/lib/phone";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { clearCart } from "@/features/cart/cartSlice";
import { selectCartItems } from "@/features/cart/cartSelectors";

type FieldName = "fullName" | "phone" | "email";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting";

/** Order in which the first invalid field gets focus */
const FIELD_ORDER: FieldName[] = ["fullName", "phone", "email"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Preserve the intended destination the way the app's sign-in flow expects. */
function signInRedirectUrl() {
  const next = encodeURIComponent(
    window.location.pathname + window.location.search,
  );
  return `/sign-in?next=${next}`;
}

export default function CheckoutForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    let active = true;

    async function loadContactDetails() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error || !data.user) {
        setErrorMsg(
          "Couldn't load your saved contact details. Please enter them below.",
        );
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, phone")
        .eq("id", data.user.id)
        .maybeSingle();

      if (!active) return;
      if (profileError) {
        setErrorMsg(
          "Couldn't load your saved contact details. Please enter them below.",
        );
      }
      setFullName(
        profile?.full_name ?? String(data.user.user_metadata?.full_name ?? ""),
      );
      setPhoneInput(
        formatPhoneNumber(
          profile?.phone ?? String(data.user.user_metadata?.phone ?? ""),
        ),
      );
      setEmail(data.user.email ?? "");
    }

    void loadContactDetails();
    return () => {
      active = false;
    };
  }, []);

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: people never see this field, bots tend to fill it
    // if (String(data.get("website") ?? "")) return;

    const name = String(data.get("fullName") ?? "").trim();
    const phoneRaw = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "")
      .trim()
      .toLowerCase();
    const notes = String(data.get("notes") ?? "").trim();
    const phone = normalizePhone(phoneRaw);

    const found: Errors = {};
    if (!name) found.fullName = "Please enter your full name.";
    else if (name.length > 100)
      found.fullName = "Please keep your name under 100 characters.";

    if (!phoneRaw) found.phone = "Please enter a mobile phone number.";
    else if (!isValidPhone(phone))
      found.phone = "Please enter a valid phone number.";

    if (email && !EMAIL_RE.test(email))
      found.email = "Please enter a valid email address, or leave this blank.";

    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    if (items.length === 0) {
      setErrorMsg(
        "Your cart is empty. Add a few items before placing an order.",
      );
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const supabase = createClient();

      // Re-verify the authenticated user before submitting.
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        setStatus("idle");
        router.replace(signInRedirectUrl());
        return;
      }

      // Only ids + quantities are sent; the RPC prices everything
      // server-side and never trusts client-supplied amounts.
      const p_items = items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
      }));

      const { data: order, error: rpcError } = await supabase.rpc(
        "create_order",
        {
          p_customer_name: name,
          p_customer_phone: phone,
          p_customer_email: email ? email : null,
          p_notes: notes ? notes : null,
          p_items,
        },
      );

      if (rpcError) {
        setStatus("idle");
        // Session lost between getUser() and the RPC: send them to sign in.
        if (rpcError.code === "42501") {
          router.replace(signInRedirectUrl());
          return;
        }
        // Business errors are already user-facing messages; anything else
        // gets a generic message so no database details leak.
        setErrorMsg(
          rpcError.message?.includes("not available") ||
            rpcError.message?.includes("must be")
            ? rpcError.message
            : "Something went wrong and your order wasn't sent. Please try again, or call the store.",
        );
        return;
      }

      // Success: clear the Redux cart (the persistence listener also clears
      // localStorage), then go to the confirmation page.
      dispatch(clearCart());
      router.replace(
        `/checkout/confirmation?ref=${encodeURIComponent(order.order_number)}`,
      );
    } catch {
      setStatus("idle");
      setErrorMsg(
        "Something went wrong and your order wasn't sent. Please try again, or call the store.",
      );
    }
  }

  const err = (k: FieldName) => (errors[k] ? `${k}-error` : undefined);
  const invalid = (k: FieldName) => (errors[k] ? true : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6">
      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <CheckoutStep step={1} title="Your Contact Information">
        <div className="grid gap-4">
          <Field
            htmlFor="fullName"
            label="Full Name"
            required
            error={errors.fullName}
          >
            <input
              id="fullName"
              name="fullName"
              type="text"
              maxLength={100}
              autoComplete="name"
              placeholder="e.g. Jordan Smith"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              aria-invalid={invalid("fullName")}
              aria-describedby={err("fullName")}
              className={controlClass}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              htmlFor="phone"
              label="Mobile Phone Number"
              required
              hint="We may contact you by text or phone to confirm your order."
              error={errors.phone}
            >
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={14}
                placeholder="(555) 123-4567"
                value={phoneInput}
                onChange={(event) =>
                  setPhoneInput(formatPhoneNumber(event.target.value))
                }
                aria-invalid={invalid("phone")}
                aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
                className={controlClass}
              />
            </Field>

            <Field
              htmlFor="email"
              label="Email Address"
              optional
              error={errors.email}
            >
              <input
                id="email"
                name="email"
                type="email"
                maxLength={320}
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={invalid("email")}
                aria-describedby={err("email")}
                className={controlClass}
              />
            </Field>
          </div>
        </div>
      </CheckoutStep>

      <CheckoutStep step={2} title="Order Method">
        <div className="flex gap-3 rounded-card bg-cream p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-control bg-white text-forest shadow-card">
            <BasketIcon className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-semibold text-forest-deep">
              Store Pickup Only
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Your order will be prepared at the store. Our team will contact
              you to confirm pickup arrangements after reviewing your order.
            </p>
          </div>
        </div>
      </CheckoutStep>

      <CheckoutStep step={3} title="Anything Else We Should Know?">
        <Field
          htmlFor="notes"
          label="Order Notes"
          optional
          hint="Examples: preferred product alternatives or special preparation requests."
        >
          <textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={2000}
            placeholder="Add any special instructions or details about your order..."
            aria-describedby="notes-hint"
            className={`${controlClass} resize-y`}
          />
        </Field>
      </CheckoutStep>

      <CheckoutStep step={4} title="Payment Arrangements">
        <div className="flex gap-3 rounded-card bg-cream p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-control bg-white text-forest shadow-card">
            <ShieldCheck className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-semibold text-forest-deep">
              No Online Payment Required
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Submit your order now. Our team will review your items, confirm
              availability and contact you regarding the final order details and
              payment arrangements.
            </p>
          </div>
        </div>
      </CheckoutStep>

      <section className="rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
        {errorMsg && (
          <p
            role="alert"
            className="mb-4 rounded-control border border-maroon/30 bg-blush/60 px-4 py-3 text-sm text-maroon-deep"
          >
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {status === "submitting" ? "Placing order…" : "Place Order"}
          {status !== "submitting" && <ArrowRight className="size-4" />}
        </button>
        <p className="mx-auto mt-3 max-w-sm text-center text-xs leading-relaxed text-muted">
          By placing your order, you agree that our team may contact you to
          confirm availability and order details.
        </p>
      </section>
    </form>
  );
}
