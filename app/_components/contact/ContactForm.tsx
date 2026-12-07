"use client";

import { useState, type SubmitEvent, type ReactNode } from "react";
import Field, { controlClass } from "../ui/Field";
import SectionHeading from "../ui/SectionHeading";
import { ArrowRight, CheckIcon, ChevronDown, LockIcon } from "lucide-react";

const SUBJECTS = [
  "Product question",
  "Order help",
  "Pickup or delivery",
  "Bulk order request",
  "Feedback",
  "Something else",
];

type FieldName = "fullName" | "phone" | "email" | "subject" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: FieldName[] = [
  "fullName",
  "phone",
  "email",
  "subject",
  "message",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (!get("fullName")) errors.fullName = "Please enter your full name.";
  const phone = get("phone");
  if (phone && phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  if (!get("email")) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(get("email")))
    errors.email = "Please enter a valid email address.";
  if (!get("subject")) errors.subject = "Please choose a subject.";
  if (!get("message")) errors.message = "Please tell us how we can help.";
  return errors;
}

function Group({
  letter,
  title,
  children,
}: {
  letter: string;
  title: string;
  children: ReactNode;
}) {
  const id = `group-${letter}`;
  return (
    <div
      role="group"
      aria-labelledby={id}
      className="border-t border-line pt-6 first:border-t-0 first:pt-0"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="grid size-6 place-items-center rounded-full bg-cream text-xs font-semibold text-forest"
        >
          {letter}
        </span>
        <h3
          id={id}
          className="font-slab text-base font-medium text-forest-deep"
        >
          {title}
        </h3>
      </div>
      <div className="mt-4 grid gap-4">{children}</div>
    </div>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: FieldName) => (errors[k] ? `${k}-error` : undefined);
  const invalid = (k: FieldName) => (errors[k] ? true : undefined);

  return (
    <section id="contact-form" className="scroll-mt-24 bg-paper">
      <div className="container-page section-y">
        <div className="mx-auto max-w-2xl rounded-panel border border-line bg-white p-6 shadow-panel sm:p-10">
          <SectionHeading
            eyebrow="Send a Message"
            title="Send Us a Message"
            description="Fill out the form below and let us know what you need help with."
          />

          {status === "success" ? (
            <div role="status" className="mt-10 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-mist text-forest">
                <CheckIcon className="size-7" />
              </span>
              <h3 className="mt-5 font-slab text-xl font-medium text-forest-deep">
                Message sent
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                Thanks for reaching out. Our team will get back to you as soon
                as we can.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-pill border border-line px-5 py-2.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="relative mt-10 space-y-6"
            >
              {/* Honeypot — hidden from people, bots tend to fill it */}
              <div aria-hidden className="absolute left-[-9999px]">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <Group letter="A" title="Your Details">
                <div className="grid gap-4 sm:grid-cols-2">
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
                      autoComplete="name"
                      placeholder="e.g. Jordan Smith"
                      aria-invalid={invalid("fullName")}
                      aria-describedby={err("fullName")}
                      className={controlClass}
                    />
                  </Field>
                  <Field
                    htmlFor="phone"
                    label="Mobile Phone Number"
                    optional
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
                      aria-describedby={err("phone")}
                      className={controlClass}
                    />
                  </Field>
                </div>
                <Field
                  htmlFor="email"
                  label="Email Address"
                  required
                  error={errors.email}
                >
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
              </Group>

              <Group letter="B" title="What Can We Help You With?">
                <Field
                  htmlFor="subject"
                  label="Subject of Inquiry"
                  required
                  error={errors.subject}
                >
                  <div className="relative">
                    <select
                      id="subject"
                      name="subject"
                      defaultValue=""
                      aria-invalid={invalid("subject")}
                      aria-describedby={err("subject")}
                      className={`${controlClass} appearance-none pr-10`}
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
                  </div>
                </Field>
              </Group>

              <Group letter="C" title="Your Message">
                <Field
                  htmlFor="message"
                  label="Message"
                  required
                  error={errors.message}
                >
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us a little more about your question or how we can help..."
                    aria-invalid={invalid("message")}
                    aria-describedby={err("message")}
                    className={`${controlClass} resize-y`}
                  />
                </Field>
              </Group>

              <Group letter="D" title="Optional Order Reference">
                <Field
                  htmlFor="orderRef"
                  label="Order Reference"
                  optional
                  hint="If you're contacting us about an existing order, include your order reference to help us identify your request."
                >
                  <input
                    id="orderRef"
                    name="orderRef"
                    type="text"
                    placeholder="e.g. VDB-2026-00124"
                    aria-describedby="orderRef-hint"
                    className={controlClass}
                  />
                </Field>
              </Group>

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-control border border-maroon/30 bg-blush/60 px-4 py-3 text-sm text-maroon-deep"
                >
                  Something went wrong and your message wasn&rsquo;t sent.
                  Please try again, or call us instead.
                </p>
              )}

              <div className="border-t border-line pt-6">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-forest px-6 py-3.5 text-sm font-semibold text-paper shadow-card transition-colors hover:bg-forest-soft disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {status === "submitting" ? "Sending…" : "Send Message"}
                  {status !== "submitting" && <ArrowRight className="size-4" />}
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                  <LockIcon className="size-3.5" />
                  We&rsquo;ll use the information you provide to respond to your
                  inquiry.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
