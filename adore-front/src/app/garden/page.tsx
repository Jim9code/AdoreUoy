import type { Metadata } from "next";
import DashboardPage from "@/components/DashboardPage";

export const metadata: Metadata = {
  title: "Living Garden — AdoreUoy",
  description: "Blooms that never wilt. Preserved 3D botanicals and heartfelt keepsakes.",
};

export default function GardenPage() {
  return <DashboardPage initialTab="garden" />;
}
