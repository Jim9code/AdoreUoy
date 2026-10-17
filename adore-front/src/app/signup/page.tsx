import type { Metadata } from "next";
import AuthPage from "@/components/AuthPage";

export const metadata: Metadata = {
  title: "Create your space — AdoreUoy",
  description: "Make something meaningful for someone who means everything.",
};

export default function SignupPage() {
  return <AuthPage mode="signup" />;
}
