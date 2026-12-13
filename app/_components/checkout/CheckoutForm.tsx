"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { ArrowRight, CheckIcon, ShieldCheck } from "lucide-react";
import Field, { controlClass } from "../ui/Field";
import CheckoutStep from "./CheckoutStep";
import OrderMethodChoice from "./OrderMethodChoice";

type FieldName = "fullName" | "phone" | "email" | "method";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

/** Order in which the first invalid field gets focus */
const FIELD_ORDER: FieldName[] = ["fullName", "phone", "email", "method"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};

  if (!get("fullName")) errors.fullName = "Please enter your full name.";

  const phone = get("phone");
  if (!phone) errors.phone = "Please enter a mobile phone number.";
  else if (phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number.";

  const email = get("email");
  if (email && !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address, or leave this blank.";

  if (!get("method"))
    errors.method = "Please choose how you'd like to receive your order.";

  return errors;
}

export default function CheckoutForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [contact, setContact] = useState({ name: "", phone: "" });

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: people never see this field, bots tend to fill it
    if (String(data.get("website") ?? "")) return;

    const found = validate(data);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      const id = firstInvalid === "method" ? "method-pickup" : firstInvalid;
      document.getElementById(id)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      // TODO: send the order to Supabase (orders + order_items) together with
      // the cart items, then clear the cart.
      const payload = Object.fromEntries(data);
      void payload;

      setContact({
        name: String(data.get("fullName")).trim(),
        phone: String(data.get("phone")).trim(),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: FieldName) => (errors[k] ? `${k}-error` : undefined);
  const invalid = (k: FieldName) => (errors[k] ? true : undefined);

  if (status === "success") {
    const firstName = contact.name.split(" ")[0];
    return (
      <section
        role="status"
        className="rounded-card border border-line bg-white p-8 text-center shadow-card sm:p-12"
      >
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-mist text-forest">
          <CheckIcon className="size-7" />
        </span>
        <h2 className="mt-5 font-slab text-2xl font-medium text-forest-deep">
          Thank you, {firstName}!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          We&rsquo;ve received your order. Our team will review your items,
          confirm availability and contact you at{" "}
          <span className="font-semibold text-ink">{contact.phone}</span> about
          the final details.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-pill bg-forest px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Continue Shopping
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/"
            className="rounded-pill border border-line px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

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
          <Field htmlFor="fullName" label="Full Name" required error={errors.fullName}>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Jordan Smith"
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
                placeholder="(555) 123-4567"
                aria-invalid={invalid("phone")}
                aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
                className={controlClass}
              />
            </Field>

            <Field htmlFor="email" label="Email Address" optional error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={invalid("email")}
                aria-describedby={err("email")}
                className={controlClass}
              />
            </Field>
          </div>
        </div>
      </CheckoutStep>

      <CheckoutStep step={2} title="Choose Your Order Method">
        <OrderMethodChoice error={errors.method} />
      </CheckoutStep>

      <CheckoutStep step={3} title="Anything Else We Should Know?">
        <Field
          htmlFor="notes"
          label="Order Notes"
          optional
          hint="Examples: preferred product alternatives, special deli preparation requests, or additional delivery instructions."
        >
          <textarea
            id="notes"
            name="notes"
            rows={3}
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
              availability and contact you regarding the final order details
              and payment arrangements.
            </p>
          </div>
        </div>
      </CheckoutStep>

      <section className="rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
        {status === "error" && (
          <p
            role="alert"
            className="mb-4 rounded-control border border-maroon/30 bg-blush/60 px-4 py-3 text-sm text-maroon-deep"
          >
            Something went wrong and your order wasn&rsquo;t sent. Please try
            again, or call the store.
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