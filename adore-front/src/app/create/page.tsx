import { Suspense } from "react";
import type { Metadata } from "next";
import CreateMomentPage from "@/components/CreateMomentPage";

export const metadata: Metadata = {
  title: "Create a Moment — AdoreUoy",
  description: "Make something meaningful for someone who means everything.",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f7f3ed] font-serif text-lg text-[#553e3a]">
          Loading creator...
        </div>
      }
    >
      <CreateMomentPage />
    </Suspense>
  );
}
