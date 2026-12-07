import AuthShell from "@/app/_components/auth/AuthShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  robots: { index: false },
};

export default function SignupPage() {
  return <AuthShell mode="signup" />;
}
