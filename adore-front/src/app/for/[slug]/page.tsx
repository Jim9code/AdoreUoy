import RecipientExperiencePage from "@/components/RecipientExperiencePage";
import { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";
import { HugStyle } from "@/components/Realistic3DHugCanvas";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RecipientRoute({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const search = (await searchParams) || {};

  // Capitalize name from slug
  const formattedName = slug
    ? slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
    : "Someone Special";

  const senderName = typeof search.from === "string" ? search.from : "Alex";
  const momentType = (
    ["flowers", "hug", "letter", "story"].includes(search.type as string)
      ? search.type
      : "flowers"
  ) as "flowers" | "hug" | "letter" | "story";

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

  const hugStyle = (
    ["tender", "spicy", "playful"].includes(search.hug as string) ? search.hug : "tender"
  ) as HugStyle;

  const title = typeof search.title === "string" ? search.title : undefined;
  const message = typeof search.message === "string" ? search.message : undefined;

  return (
    <RecipientExperiencePage
      recipientName={formattedName}
      senderName={senderName}
      momentType={momentType}
      flowerVariety={flowerVariety}
      flowerVessel={flowerVessel}
      hugStyle={hugStyle}
      title={title}
      message={message}
    />
  );
}
