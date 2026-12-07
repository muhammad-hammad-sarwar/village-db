import AuthShell from "@/app/_components/auth/AuthShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  robots: { index: false },
};

export default function LoginPage() {
  return <AuthShell mode="login" />;
}
