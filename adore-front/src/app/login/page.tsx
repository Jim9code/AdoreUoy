import type { Metadata } from "next";
import AuthPage from "@/components/AuthPage";

export const metadata: Metadata = {
  title: "Sign in — AdoreUoy",
  description: "Continue your story. Your drafts, memories, and moments are right where you left them.",
};

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
