"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "@/app/(customer)/_components/auth/FormField";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { createClient } from "@/lib/supabase/client";
import { formatPhoneNumber, normalizePhone } from "@/lib/phone";
import { store, isPlaceholder } from "@/lib/store";
import {
  addItem, removeItem, resetDraft, setField, updateItem,
} from "@/features/bulkRequests/bulkRequestsSlice";

const CATEGORIES = [
  "Snacks & Candy", "Groceries", "Personal Care", "Baby Essentials",
  "Fresh Deli", "Drinks & Beverages", "Other",
];
const UNITS = [
  "Pieces", "Packs", "Boxes", "Cases", "Bottles", "Bags", "Dozens", "Pounds", "Other",
];
const SIGN_IN = `/sign-in?next=${encodeURIComponent("/bulk-orders#bulk-order-form")}`;

function errorMessage(code?: string) {
  if (code === "PT429") {
    const contact = isPlaceholder(store.phone) ? "please contact the store" : `call us at ${store.phone}`;
    return `You've reached the limit of 3 bulk requests in 24 hours. For anything urgent, ${contact}.`;
  }
  if (code === "PT403") return "Please confirm your email address before submitting.";
  return "We couldn't send your request. Your details are saved, so please try again.";
}

export default function BulkOrderForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.bulkRequests);

  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) =>
      setSignedIn(!!session),
    );
    return () => data.subscription.unsubscribe();
  }, []);

  async function loadProfile() {
    setLoadingProfile(true);
    setError("");
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setError("Your session expired. Please sign in again.");
    } else {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, phone")
        .eq("id", auth.user.id)
        .maybeSingle();
      if (profileError) setError("We couldn't load your profile. Please fill in the fields.");
      const meta = auth.user.user_metadata;
      const values = {
        fullName: profile?.full_name || String(meta?.full_name ?? ""),
        phone: formatPhoneNumber(profile?.phone || String(meta?.phone ?? "")),
        email: auth.user.email ?? "",
      };
      for (const field of ["fullName", "phone", "email"] as const) {
        if (values[field]) dispatch(setField({ field, value: values[field] }));
      }
    }
    setLoadingProfile(false);
  }

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");

    const phone = normalizePhone(draft.phone);
    setPhoneError(phone ? "" : "Enter a valid 10-digit US phone number.");
    if (!phone) return;

    setBusy(true);
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      // The draft is already saved; it is restored after sign-in.
      router.push(SIGN_IN);
      return;
    }

    const { error: rpcError } = await supabase.rpc("create_bulk_request", {
      p_customer: {
        fullName: draft.fullName,
        phone,
        email: draft.email,
        organization: draft.organization,
        notes: draft.notes,
      },
      p_items: draft.items.map(({ name, category, quantity, unit }) => ({
        name, category, quantity: Number(quantity), unit,
      })),
    });
    setBusy(false);

    if (rpcError) {
      setError(errorMessage(rpcError.code));
      return;
    }
    dispatch(resetDraft());
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-panel border border-line bg-white p-8 text-center shadow-card">
        <h3 className="font-slab text-xl font-semibold text-forest-deep">Request received</h3>
        <p className="mt-3 text-sm text-muted">
          Our team will review it and contact you about availability, pricing and pickup.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 cursor-pointer text-sm font-semibold text-forest"
        >
          Send another request
        </button>
      </div>
    );
  }

  const text = (field: "fullName" | "email" | "organization") => ({
    name: field,
    value: draft[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      dispatch(setField({ field, value: e.target.value })),
  });

  return (
    <form onSubmit={onSubmit} className="rounded-panel border border-line bg-white p-5 shadow-card sm:p-8 lg:p-10">
      <fieldset disabled={!draft.hydrated || busy} className="space-y-9">
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-slab text-lg font-semibold text-forest-deep">Customer Information</h3>
            {signedIn && (
              <button
                type="button"
                onClick={loadProfile}
                disabled={loadingProfile}
                className="cursor-pointer rounded-pill border border-forest/30 px-4 py-2 text-xs font-semibold text-forest hover:border-forest disabled:opacity-60"
              >
                {loadingProfile ? "Loading…" : "Use my profile details"}
              </button>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Full Name" autoComplete="name" placeholder="e.g. Jordan Smith" maxLength={120} required {...text("fullName")} />
            <FormField
              label="Phone Number"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(555) 123-4567"
              hint="Enter a 10-digit US phone number."
              value={draft.phone}
              maxLength={14}
              onChange={(event) =>
                dispatch(setField({ field: "phone", value: formatPhoneNumber(event.target.value) }))
              }
              error={phoneError}
              required
            />
            <FormField label="Email Address" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} {...text("email")} />
            <FormField label="Business or Organization Name" placeholder="e.g. Smith Family Gathering" maxLength={120} {...text("organization")} />
          </div>
        </section>

        <section className="border-t border-line pt-9">
          <h3 className="mb-5 font-slab text-lg font-semibold text-forest-deep">What Would You Like to Order?</h3>
          <div className="space-y-4">
            {draft.items.map((item, index) => {
              const bind = (field: "name" | "category" | "quantity" | "unit") => ({
                value: item[field],
                required: true,
                className: "form-input bg-white",
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
                  dispatch(updateItem({ id: item.id, field, value: e.target.value })),
              });
              return (
                <div key={item.id} className="rounded-control border border-line bg-paper/70 p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-forest">Product {index + 1}</span>
                    {draft.items.length > 1 && (
                      <button type="button" onClick={() => dispatch(removeItem(item.id))} className="cursor-pointer text-xs font-semibold text-maroon">
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid gap-4 text-sm font-semibold text-forest-deep sm:grid-cols-2">
                    <label>
                      Product Name / Description
                      <input {...bind("name")} maxLength={120} placeholder="e.g. Classic Chocolate Bar" />
                    </label>
                    <label>
                      Category
                      <select {...bind("category")}>
                        <option value="">Select category</option>
                        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </label>
                    <label>
                      Quantity
                      <input {...bind("quantity")} type="number" min={1} max={100000} step={1} />
                    </label>
                    <label>
                      Unit
                      <select {...bind("unit")}>
                        <option value="">Select unit</option>
                        {UNITS.map((u) => <option key={u}>{u}</option>)}
                      </select>
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => dispatch(addItem())}
            disabled={draft.items.length >= 50}
            className="mt-5 cursor-pointer rounded-pill border border-forest/30 px-5 py-2.5 text-sm font-semibold text-forest hover:border-forest disabled:opacity-50"
          >
            + Add Another Product
          </button>
        </section>

        <section className="border-t border-line pt-9">
          <label className="block text-sm font-semibold text-forest-deep">
            Additional Details
            <textarea
              rows={5}
              maxLength={2000}
              value={draft.notes}
              onChange={(e) => dispatch(setField({ field: "notes", value: e.target.value }))}
              placeholder="Timing, preferences or special requirements..."
              className="form-input mt-2 min-h-32 resize-y font-normal"
            />
          </label>
          <p className="mt-3 text-xs text-muted">Orders are collected from the store. We don&apos;t offer delivery yet.</p>
        </section>

        <div className="border-t border-line pt-7">
          {error && <p role="alert" className="mb-4 text-sm font-medium text-maroon">{error}</p>}
          <button type="submit" className="w-full cursor-pointer rounded-pill bg-forest px-6 py-4 text-sm font-semibold text-white shadow-card hover:bg-forest-soft disabled:cursor-wait disabled:opacity-60">
            {busy ? "Sending…" : "Submit Bulk Order Request"}
          </button>
          <p className="mt-4 text-center text-xs text-muted">
            {!signedIn && (
              <>You&apos;ll be asked to <Link href={SIGN_IN} className="font-semibold text-forest underline">sign in</Link> before sending. </>
            )}
            Submitting does not confirm a final order.
          </p>
        </div>
      </fieldset>
    </form>
  );
}
