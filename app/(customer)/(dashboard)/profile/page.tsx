"use client";

import FormField from "../../_components/auth/FormField";

export default function ProfilePage() {
  // TODO: load from Supabase (auth.getUser() + profiles table)
  const user = {
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    email: "sarah.j@example.com",
  };

  const card =
    "rounded-card border border-line bg-white p-5 shadow-card sm:p-6";
  const btn =
    "rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep";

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
        {/* Personal details */}
        <form
          className={card}
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: update profiles row in Supabase
          }}
        >
          <h2 className="font-slab text-base font-medium text-forest-deep">
            Personal Details
          </h2>
          <div className="mt-5 space-y-5">
            <FormField
              label="Full Name"
              name="name"
              defaultValue={user.name}
              required
            />
            <FormField
              label="Phone Number"
              name="phone"
              type="tel"
              defaultValue={user.phone}
              hint="We'll use this to reach you about pickup orders."
              required
            />
            <FormField
              label="Email Address"
              name="email"
              type="email"
              defaultValue={user.email}
              readOnly
              hint="Used to sign in. Contact the store to change it."
              className="[&_input]:cursor-not-allowed [&_input]:bg-cream/40"
            />
          </div>
          <button className={`${btn} mt-6`}>Save Changes</button>
        </form>

        {/* Change password */}
        <form
          className={`${card} self-start`}
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: supabase.auth.updateUser({ password })
          }}
        >
          <h2 className="font-slab text-base font-medium text-forest-deep">
            Change Password
          </h2>
          <div className="mt-5 space-y-5">
            <FormField
              label="New Password"
              name="password"
              type="password"
              minLength={8}
              required
            />
            <FormField
              label="Confirm New Password"
              name="confirm"
              type="password"
              minLength={8}
              required
            />
          </div>
          <button className={`${btn} mt-6`}>Update Password</button>
        </form>
      </div>
    </div>
  );
}
