"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import Modal from "@/app/_components/ui/Modal";
import { formatPhoneNumber } from "@/lib/phone";
import FormField from "../auth/FormField";

interface RequestProductModalProps {
  open: boolean;
  onClose: () => void;
  /** Called after a successful insert so the history can refresh. */
  onSubmitted: () => void;
}

const NAME_MAX = 120;
const DESCRIPTION_MAX = 2000;

/**
 * Request a product that is not in the catalogue.
 *
 * Email and phone come from the authenticated account (auth.user / JWT
 * claims) and are shown read-only — the customer never retypes them. The
 * database re-asserts trusted values server-side (SECURITY DEFINER insert
 * trigger), so the client payload is a snapshot, not an authority.
 */
export default function RequestProductModal({
  open,
  onClose,
  onSubmitted,
}: RequestProductModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Pre-fill the read-only contact fields from the authenticated account so
  // the customer never retypes email/phone.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    async function loadContactDetails() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      if (cancelled) return;
      if (error || !data.user) {
        setFormError(
          "Couldn't load your account contact details. Please sign in again.",
        );
        return;
      }

      setEmail(data.user.email ?? "");
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("phone")
        .eq("id", data.user.id)
        .maybeSingle();

      if (cancelled) return;
      if (profileError) {
        setFormError("Couldn't load your account phone number. Please try again.");
        return;
      }
      setPhone(
        formatPhoneNumber(
          profile?.phone ??
            (typeof data.user.user_metadata?.phone === "string"
              ? data.user.user_metadata.phone
              : ""),
        ) || null,
      );
      setFormError(null);
    }

    void loadContactDetails();
    return () => {
      cancelled = true;
    };
  }, [open]);

  function validate() {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    if (trimmedName.length === 0 || trimmedName.length > NAME_MAX) {
      return "Product name is required (max 120 characters).";
    }
    if (trimmedDescription.length === 0 || trimmedDescription.length > DESCRIPTION_MAX) {
      return "Description is required (max 2000 characters).";
    }
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const validationError = validate();
    if (validationError) {
      setFormError(validationError);
      return;
    }
    setFormError(null);
    setSubmitting(true);

    const { error } = await createClient()
      .from("product_requests")
      .insert({
        product_name: name.trim(),
        description: description.trim(),
        // Column-granted fields; the DB trigger re-derives these from the
        // user's trusted claims server-side.
        customer_email: email,
        customer_phone: phone,
      });

    setSubmitting(false);

    if (error) {
      setFormError(
        error.message === "JWT session is expired"
          ? "Your session expired. Sign in again and try."
          : "Couldn't submit your request. Please try again.",
      );
      toast.error("Request not submitted. Try again.");
      return;
    }

    toast.success("Product request submitted — thank you!");
    setName("");
    setDescription("");
    onClose();
    onSubmitted();
  }

  return (
    <Modal open={open} title="Request a Product" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <p className="text-xs text-muted">
          Seeing something you&apos;d like to sell? Tell us what to source and
          our team will review your request.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField
            label="Your Email"
            name="request-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            readOnly
            hint="From your account"
            className="[&_input]:cursor-not-allowed [&_input]:bg-cream/40"
          />
          <FormField
            label="Your Phone"
            name="request-phone"
            type="tel"
            value={phone ?? ""}
            onChange={(e) => setPhone(e.target.value || null)}
            readOnly
            hint="From your account"
            className="[&_input]:cursor-not-allowed [&_input]:bg-cream/40"
          />
        </div>

        <FormField
          label="Product Name"
          name="product-name"
          required
          maxLength={NAME_MAX}
          placeholder="e.g. Basmati Rice 5kg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <FormField
          label="Description"
          name="product-description"
          required
          maxLength={DESCRIPTION_MAX}
          placeholder="Brand, size, or anything that helps us source it…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {formError && (
          <p role="alert" className="text-xs font-medium text-maroon">
            {formError}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-control border border-line bg-white px-4 py-2.5 text-xs font-medium text-ink transition hover:bg-cream/50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="cursor-pointer rounded-control bg-forest px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit Request"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
