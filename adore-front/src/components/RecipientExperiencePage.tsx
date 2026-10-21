"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdoreLogoMark from "@/components/AdoreLogoMark";
import ChoreographySequence, { StationeryStyle } from "@/components/ChoreographySequence";
import { CinematicEnvironment } from "@/components/CinematicDirectorCanvas";
import { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";

export interface RecipientExperienceProps {
  slug?: string;
  recipientName?: string;
  senderName?: string;
  momentType?: "grand" | "flowers" | "letter" | "voice";
  title?: string;
  message?: string;
  signoff?: string;
  flowerVariety?: FlowerVariety;
  flowerVessel?: VesselType;
  environment?: CinematicEnvironment;
  stationeryStyle?: StationeryStyle;
  theme?: "ivory" | "blush" | "midnight";
  opening?: string;
  voiceNoteUrl?: string | null;
}

export default function RecipientExperiencePage({
  slug = "nora",
  recipientName = "Nora",
  senderName = "Alex",
  momentType = "grand",
  title = "The ordinary feels different with you",
  message = "I love the life we’re making in all the quiet, ordinary moments. The sleepy mornings, the long walks, the way you always know when I need a little more kindness. You make being known feel like the safest place in the world.",
  signoff = "Always, Alex",
  flowerVariety = "bouquet",
  flowerVessel = "glass-vase",
  environment = "crimson",
  stationeryStyle = "envelope",
  theme = "ivory",
  opening = "The Grand Unfurling",
  voiceNoteUrl = null,
}: RecipientExperienceProps) {
  const router = useRouter();

  // Local state for dynamically hydrated moment data
  const [data, setData] = useState({
    recipientName,
    senderName,
    momentType,
    title,
    message,
    signoff,
    flowerVariety,
    flowerVessel,
    environment,
    stationeryStyle,
    theme,
    opening,
    voiceNoteUrl,
  });

  // Client hydration from localStorage if moment was created locally
  useEffect(() => {
    if (typeof window === "undefined") return;

    const normalizedSlug = slug.toLowerCase().replaceAll(" ", "-");
    const stored =
      localStorage.getItem(`adore_moment_${normalizedSlug}`) ||
      localStorage.getItem(`adore_moment_${recipientName.toLowerCase().replaceAll(" ", "-")}`);

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData((prev) => ({
          ...prev,
          recipientName: parsed.recipient || prev.recipientName,
          senderName: parsed.senderName || prev.senderName,
          momentType: parsed.momentType || prev.momentType,
          title: parsed.title || prev.title,
          message: parsed.message || prev.message,
          signoff: parsed.signoff || prev.signoff,
          flowerVariety: parsed.flowerVariety || prev.flowerVariety,
          flowerVessel: parsed.flowerVessel || prev.flowerVessel,
          environment: parsed.environment || prev.environment,
          stationeryStyle: parsed.stationeryStyle || prev.stationeryStyle,
          theme: parsed.theme || prev.theme,
          opening: parsed.opening || prev.opening,
          voiceNoteUrl: parsed.voiceNoteUrl || prev.voiceNoteUrl,
        }));
      } catch (e) {
        console.error("Failed to parse stored moment:", e);
      }
    }
  }, [slug, recipientName]);

  const handleSaveToGarden = () => {
    if (typeof window === "undefined") return;
    try {
      const existing = JSON.parse(localStorage.getItem("adore_garden_items") || "[]");
      const newItem = {
        id: `received-${Date.now()}`,
        from: data.senderName,
        recipient: data.recipientName,
        date: "Today",
        variety: data.flowerVariety,
        vessel: data.flowerVessel,
        title: data.title,
        message: data.message,
        meaning: "Preserved with love in your Living Garden",
        isSentByMe: false,
      };
      existing.unshift(newItem);
      localStorage.setItem("adore_garden_items", JSON.stringify(existing));
    } catch (e) {
      console.error("Failed to save to Living Garden:", e);
    }
  };

  const handleReply = () => {
    router.push(
      `/create?type=flowers&for=${encodeURIComponent(data.senderName)}`
    );
  };

  return (
    <main className="recipient-page-root min-h-screen w-full relative overflow-x-hidden bg-[#160a0c]">
      <ChoreographySequence
        recipientName={data.recipientName}
        senderName={data.senderName}
        momentType={data.momentType}
        flowerVariety={data.flowerVariety}
        flowerVessel={data.flowerVessel}
        environment={data.environment}
        stationeryStyle={data.stationeryStyle}
        title={data.title}
        message={data.message}
        signoff={data.signoff}
        theme={data.theme}
        opening={data.opening}
        voiceNoteUrl={data.voiceNoteUrl}
        onSaveToGarden={handleSaveToGarden}
        onReply={handleReply}
      />
    </main>
  );
}
