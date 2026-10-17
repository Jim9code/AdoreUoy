import type { Metadata } from "next";
import DashboardPage from "@/components/DashboardPage";

export const metadata: Metadata = {
  title: "My Moments — AdoreUoy",
  description: "Your personal vault of created moments, delivery receipts, and heartfelt reactions.",
};

export default function MomentsPage() {
  return <DashboardPage initialTab="moments" />;
}
