import Link from "next/link";
import type { ReactNode } from "react";
import DecorCircle from "../common/DecorCircle";
import AuthForm, { type AuthMode } from "./AuthForm";
import Breadcrumbs from "../ui/Breadcrumbs";
import { Eyebrow } from "../common/Hero";

const content: Record<
  AuthMode,
  { crumb: string; eyebrow: string; title: string; text: ReactNode }
> = {
  login: {
    crumb: "Log In",
    eyebrow: "Welcome back",
    title: "Log in to your account",
    text: "We'll send you a one-time code. No password to remember.",
  },
  signup: {
    crumb: "Sign Up",
    eyebrow: "New here?",
    title: "Create your account",
    text: "Order ahead, then collect and pay at the store.",
  },
};

const tabs: { mode: AuthMode; label: string; href: string }[] = [
  { mode: "login", label: "Log In", href: "/login" },
  { mode: "signup", label: "Sign Up", href: "/signup" },
];

export default function AuthShell({ mode }: { mode: AuthMode }) {
  const { crumb, eyebrow, title, text } = content[mode];

  return (
    <div className="container-page pt-5 pb-20">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />

      <div className="relative isolate mt-6 grid overflow-hidden rounded-panel border border-line bg-cream lg:grid-cols-2">
        <DecorCircle />

        <div className="self-center p-6 sm:p-11">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="heading-section mt-4 !font-bold">{title}</h1>
          <p className="mt-4 max-w-md leading-relaxed text-muted">{text}</p>
        </div>

        <div className="m-3 rounded-card bg-paper p-5 shadow-card sm:m-6 sm:p-8">
          <nav
            aria-label="Account"
            className="grid grid-cols-2 gap-1 rounded-pill border border-line p-1"
          >
            {tabs.map((tab) => (
              <Link
                key={tab.mode}
                href={tab.href}
                aria-current={tab.mode === mode ? "page" : undefined}
                className={`rounded-pill py-2.5 text-center text-sm font-semibold ${
                  tab.mode === mode
                    ? "bg-forest text-white"
                    : "text-ink hover:bg-cream"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          <AuthForm key={mode} mode={mode} />
        </div>
      </div>
    </div>
  );
}
