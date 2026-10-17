import type { Metadata } from "next";
import DashboardPage from "@/components/DashboardPage";

export const metadata: Metadata = {
  title: "Dashboard — AdoreUoy",
  description: "Your quiet corner for love, memories, and moments.",
};

export default function Page() {
  return <DashboardPage />;
}
