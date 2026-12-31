"use client";

import { useEffect, useState, type FormEvent } from "react";
import FormField from "../../_components/auth/FormField";
import Modal from "@/app/_components/ui/Modal";
import { createClient } from "@/lib/supabase/client";
import {
  formatPhoneNumber,
  isValidPhone,
  normalizePhone,
} from "@/lib/phone";

export default function ProfilePage() {
  const [fullName, setFullName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      if (!active) return;
      if (error || !data.user) {
        setProfileError("Couldn't load your profile. Please sign in again.");
        setLoading(false);
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, email, phone")
        .eq("id", data.user.id)
        .maybeSingle();

      if (!active) return;
      if (profileError) {
        setProfileError(
          "Couldn't load your profile. Please refresh and try again.",
        );
      }
      setFullName(
        profile?.full_name ??
          (typeof data.user.user_metadata?.full_name === "string"
            ? data.user.user_metadata.full_name
            : ""),
      );
      setPhoneInput(
        formatPhoneNumber(
          profile?.phone ??
            (typeof data.user.user_metadata?.phone === "string"
              ? data.user.user_metadata.phone
              : ""),
        ),
      );
      setEmail(data.user.email ?? profile?.email ?? "");
      setLoading(false);
    }

    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingProfile) return;

    const name = fullName.trim();
    const normalizedPhone = normalizePhone(phoneInput);
    if (!name) {
      setProfileError("Please enter your full name.");
      return;
    }
    if (!isValidPhone(normalizedPhone)) {
      setProfileError("Enter a valid 10-digit US phone number.");
      return;
    }

    setProfileError("");
    setProfileSaved(false);
    setSavingProfile(true);
    const supabase = createClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
      setSavingProfile(false);
      setProfileError("Your session expired. Please sign in again.");
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .update({ full_name: name, phone: normalizedPhone })
      .eq("id", userData.user.id)
      .select("id")
      .maybeSingle();
    setSavingProfile(false);

    if (error || !data) {
      setProfileError(
        error
          ? "Couldn't save your profile. Please try again."
          : "Your profile could not be found. Please contact the store.",
      );
      return;
    }

    setFullName(name);
    setProfileSaved(true);
  }

  async function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingPassword) return;
    setPasswordError("");

    if (newPassword.length < 8) {
      setPasswordError("Use at least 8 characters for your new password.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords don't match.");
      return;
    }

    setSavingPassword(true);
    const supabase = createClient();
    const { data, error: userError } = await supabase.auth.getUser();
    if (userError || !data.user?.email) {
      setSavingPassword(false);
      setPasswordError("Couldn't verify your account. Please sign in again.");
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: data.user.email,
      password: currentPassword,
    });
    if (signInError) {
      setSavingPassword(false);
      setPasswordError(
        signInError.status === 429
          ? "Too many attempts. Please wait a minute and try again."
          : "Your current password is incorrect.",
      );
      return;
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSavingPassword(false);
    if (error) {
      setPasswordError("Couldn't update your password. Please try again.");
      return;
    }

    setPasswordModalOpen(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordSaved(true);
  }

  const card =
    "rounded-card border border-line bg-white p-5 shadow-card sm:p-6";
  const btn =
    "rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-slab text-2xl font-medium text-forest-deep sm:text-3xl">
          My <span className="text-maroon">Profile</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage the details we use to reach you about your orders.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form className={card} onSubmit={saveProfile}>
          <h2 className="font-slab text-base font-medium text-forest-deep">
            Personal Details
          </h2>
          <div className="mt-5 space-y-5">
            <FormField
              label="Full Name"
              name="name"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />
            <FormField
              label="Phone Number"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={14}
              placeholder="(555) 123-4567"
              value={phoneInput}
              onChange={(event) =>
                setPhoneInput(formatPhoneNumber(event.target.value))
              }
              hint="Enter a 10-digit US phone number."
              required
            />
            <FormField
              label="Email Address"
              name="email"
              type="email"
              value={email}
              readOnly
              hint="Used to sign in. Contact the store to change it."
              className="[&_input]:cursor-not-allowed [&_input]:bg-cream/40"
            />
          </div>
          {profileError && (
            <p role="alert" className="mt-4 text-xs font-medium text-maroon">
              {profileError}
            </p>
          )}
          {profileSaved && (
            <p role="status" className="mt-4 text-xs font-medium text-forest">
              Your profile has been updated.
            </p>
          )}
          <button className={`${btn} mt-6`} disabled={loading || savingProfile}>
            {savingProfile ? "Saving…" : "Save Changes"}
          </button>
        </form>

        <section className={`${card} self-start`}>
          <h2 className="font-slab text-base font-medium text-forest-deep">
            Change Password
          </h2>
          <p className="mt-2 text-sm text-muted">
            Confirm your current password before choosing a new one.
          </p>
          {passwordSaved && (
            <p role="status" className="mt-4 text-xs font-medium text-forest">
              Your password has been updated.
            </p>
          )}
          <button
            type="button"
            className={`${btn} mt-6`}
            onClick={() => {
              setPasswordError("");
              setPasswordModalOpen(true);
            }}
          >
            Save Password
          </button>
        </section>
      </div>

      <Modal
        open={passwordModalOpen}
        title="Change Password"
        onClose={() => setPasswordModalOpen(false)}
      >
        <form onSubmit={savePassword} className="space-y-4">
          <FormField
            label="Current Password"
            name="current-password"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            required
          />
          <FormField
            label="New Password"
            name="new-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            required
          />
          <FormField
            label="Confirm New Password"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />
          {passwordError && (
            <p role="alert" className="text-xs font-medium text-maroon">
              {passwordError}
            </p>
          )}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="rounded-control border border-line bg-white px-4 py-2.5 text-xs font-medium text-ink transition hover:bg-cream/50"
            >
              Cancel
            </button>
            <button type="submit" className={btn} disabled={savingPassword}>
              {savingPassword ? "Saving…" : "Save Password"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
