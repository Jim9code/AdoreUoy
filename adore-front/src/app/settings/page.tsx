import type { Metadata } from "next";
import DashboardPage from "@/components/DashboardPage";

export const metadata: Metadata = {
  title: "Settings — AdoreUoy",
  description: "Manage your personal profile, gentle reminders, and privacy on AdoreUoy.",
};

export default function SettingsPage() {
  return <DashboardPage initialTab="settings" />;
}
