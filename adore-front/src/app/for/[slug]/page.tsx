import RecipientExperiencePage from "@/components/RecipientExperiencePage";
import { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";
import { CinematicEnvironment } from "@/components/CinematicDirectorCanvas";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RecipientRoute({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const search = (await searchParams) || {};

  // Format recipient display name from slug (e.g. "nora-smith" -> "Nora Smith")
  const formattedName = slug
    ? slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
    : "Someone Special";

  const senderName = typeof search.from === "string" ? search.from : "Alex";

  const validTypes = ["grand", "flowers", "letter", "voice"];
  const momentType = (
    validTypes.includes(search.type as string) ? search.type : "grand"
  ) as "grand" | "flowers" | "letter" | "voice";

  const flowerVariety = (
    [
      "scarlet-rose",
      "red-rose",
      "black-baccara",
      "snow-rose",
      "peony",
      "gardenia",
      "sunflower",
      "garden-bloom",
      "bouquet",
      "flower-basket",
      "luxury-bouquet",
      "wrapped-bouquet",
      "scanned-mixed-bouquet",
    ].includes(search.variety as string)
      ? search.variety
      : "bouquet"
  ) as FlowerVariety;

  const flowerVessel = (
    ["wrap", "glass-vase"].includes(search.vessel as string) ? search.vessel : "glass-vase"
  ) as VesselType;

  const title = typeof search.title === "string" ? search.title : undefined;
  const message = typeof search.message === "string" ? search.message : undefined;
  const signoff = typeof search.signoff === "string" ? search.signoff : undefined;
  const theme = (["ivory", "blush", "midnight"].includes(search.theme as string)
    ? search.theme
    : "ivory") as "ivory" | "blush" | "midnight";

  const environment = (
    ["garden", "crimson", "sky"].includes(search.env as string)
      ? search.env
      : "crimson"
  ) as CinematicEnvironment;

  const stationeryStyle = (
    search.stationery === "scroll" ? "scroll" : "envelope"
  ) as "envelope" | "scroll";

  return (
    <RecipientExperiencePage
      slug={slug}
      recipientName={formattedName}
      senderName={senderName}
      momentType={momentType}
      flowerVariety={flowerVariety}
      flowerVessel={flowerVessel}
      environment={environment}
      stationeryStyle={stationeryStyle}
      title={title}
      message={message}
      signoff={signoff}
      theme={theme}
    />
  );
}
