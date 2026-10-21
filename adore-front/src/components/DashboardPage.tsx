"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdoreLogoMark from "@/components/AdoreLogoMark";
import Realistic3DFlowerCanvas, { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";

type IconName =
  | "home"
  | "moments"
  | "heart"
  | "settings"
  | "plus"
  | "arrow"
  | "menu"
  | "close"
  | "more"
  | "eye"
  | "edit"
  | "flower"
  | "letter"
  | "hug"
  | "story"
  | "garden"
  | "cube"
  | "calendar"
  | "link"
  | "bell"
  | "shield"
  | "profile";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5.5 9v11h13V9M9 20v-6h6v6" />
      </>
    ),
    moments: (
      <>
        <rect height="16" rx="1" width="14" x="5" y="4" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    heart: (
      <path d="M12 20s-8-4.5-8-11a4.25 4.25 0 0 1 8-2 4.25 4.25 0 0 1 8 2c0 6.5-8 11-8 11Z" />
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.09A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.12.38.33.72.6 1 .3.3.68.4 1.1.4h.09v4h-.09c-.42 0-.8.1-1.1.4-.27.28-.48.62-.6 1Z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    more: (
      <>
        <circle cx="5" cy="12" fill="currentColor" r="1" stroke="none" />
        <circle cx="12" cy="12" fill="currentColor" r="1" stroke="none" />
        <circle cx="19" cy="12" fill="currentColor" r="1" stroke="none" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5Z" />
        <circle cx="12" cy="12" r="2.4" />
      </>
    ),
    edit: (
      <>
        <path d="m14 5 5 5M4 20l1.5-5.5L16.5 3.5a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2L9.5 18.5 4 20Z" />
      </>
    ),
    flower: (
      <>
        <path d="M12 21V11M12 17c-3-1-5-3-6-6 3 0 5 1 6 3M12 15c3-1 5-3 6-6-3 0-5 1-6 3" />
        <circle cx="12" cy="7" r="3" />
      </>
    ),
    letter: (
      <>
        <rect height="14" rx="1" width="18" x="3" y="5" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    hug: (
      <>
        <circle cx="8.5" cy="8" r="3" />
        <circle cx="15.5" cy="8" r="3" />
        <path d="M4 20c0-5 1.5-8 4.5-8 1.8 0 2.7 1.3 3.5 3 .8-1.7 1.7-3 3.5-3 3 0 4.5 3 4.5 8M6 14c2 0 3.5 1 4.5 3M18 14c-2 0-3.5 1-4.5 3" />
      </>
    ),
    story: (
      <>
        <path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Z" />
        <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H19M9 8h6M9 11h4" />
      </>
    ),
    garden: (
      <>
        <path d="M12 21V10M12 16c-4-1-6-3-7-7 4 0 6 1 7 4m0 1c4-1 6-4 7-8-4 0-6 2-7 5" />
        <path d="M5 21h14" />
      </>
    ),
    cube: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </>
    ),
    calendar: (
      <>
        <rect height="16" rx="1" width="18" x="3" y="5" />
        <path d="M7 3v4m10-4v4M3 10h18" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
      </>
    ),
    bell: (
      <>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 7h18s-3 0-3-7M10 20h4" />
      </>
    ),
    shield: <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />,
    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c.7-5 3.3-7 8-7s7.3 2 8 7" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45">
        {paths[name]}
      </g>
    </svg>
  );
}

const starterMoments = [
  { icon: "letter" as const, title: "Write a love letter", copy: "Say what’s been sitting on your heart.", tone: "ivory" },
  { icon: "flower" as const, title: "Send digital flowers", copy: "Let every bloom hold a little meaning.", tone: "rose" },
  { icon: "story" as const, title: "Tell your story", copy: "Gather your favorite memories in one place.", tone: "blush" },
];

interface GardenBloom {
  id?: string;
  sender: string;
  recipient?: string;
  flower: string;
  variety: FlowerVariety;
  vessel: VesselType;
  note: string;
  date: string;
  tone: string;
  priceCoins: number;
  isKeepsake: boolean; // true = in personal vault, false = available in boutique
  tag: string;
}

const initialGardenBlooms: GardenBloom[] = [
  {
    id: "bloom-artisan",
    sender: "Alex",
    flower: "Grand Artisan Bouquet",
    variety: "bouquet",
    vessel: "wrap",
    note: "Every petal was chosen with intention, just for you.",
    date: "Anniversary Keepsake",
    tone: "baccara",
    priceCoins: 6,
    isKeepsake: true,
    tag: "Preserved Keepsake",
  },
  {
    id: "bloom-wrapped",
    sender: "Daniel",
    flower: "Parchment Wrapped Romance",
    variety: "wrapped-bouquet",
    vessel: "wrap",
    note: "Holding you close in thought until I can hold you in person.",
    date: "Thinking of You",
    tone: "baccara",
    priceCoins: 4,
    isKeepsake: true,
    tag: "Preserved Keepsake",
  },
  {
    id: "bloom-basket",
    sender: "Maya",
    flower: "Artisan Woven Basket",
    variety: "flower-basket",
    vessel: "wrap",
    note: "You bring warmth, light, and laughter everywhere you go.",
    date: "Just Because",
    tone: "rose",
    priceCoins: 4,
    isKeepsake: true,
    tag: "Preserved Keepsake",
  },
  {
    id: "bloom-luxury",
    sender: "Boutique Collection",
    flower: "Royal Parisian Bouquet",
    variety: "luxury-bouquet",
    vessel: "glass-vase",
    note: "Crafted by master Parisian florists for rare, unforgettable gestures.",
    date: "Available to Acquire",
    tone: "blush",
    priceCoins: 5,
    isKeepsake: false,
    tag: "Botanical Boutique",
  },
  {
    id: "bloom-snow",
    sender: "Boutique Collection",
    flower: "Snow Princess Romance",
    variety: "snow-rose",
    vessel: "glass-vase",
    note: "Frosted winter rose blooming against the darkest solstice night.",
    date: "Available to Acquire",
    tone: "baccara",
    priceCoins: 4,
    isKeepsake: false,
    tag: "Botanical Boutique",
  },
  {
    id: "bloom-rose",
    sender: "Sarah",
    flower: "Velvet Scarlet Rose",
    variety: "red-rose",
    vessel: "glass-vase",
    note: "One rose to say what a thousand words cannot.",
    date: "First Date Keepsake",
    tone: "scarlet",
    priceCoins: 3,
    isKeepsake: true,
    tag: "Preserved Keepsake",
  },
  {
    id: "bloom-garden",
    sender: "Boutique Collection",
    flower: "Sunlit Meadow Bloom",
    variety: "garden-bloom",
    vessel: "glass-vase",
    note: "Wild meadow flowers that capture the warmth of early summer sunlight.",
    date: "Available to Acquire",
    tone: "sunflower",
    priceCoins: 3,
    isKeepsake: false,
    tag: "Botanical Boutique",
  },
  {
    id: "bloom-mixed-scanned",
    sender: "Boutique Collection",
    flower: "Handcrafted Wildflower Scan",
    variety: "scanned-mixed-bouquet",
    vessel: "wrap",
    note: "Gathered from alpine meadows and preserved via fine 3D botanical scanning.",
    date: "Available to Acquire",
    tone: "rose",
    priceCoins: 4,
    isKeepsake: false,
    tag: "Botanical Boutique",
  },
];

interface FlowerEnvironment {
  name: string;
  gradient: string;
  theme: "dark" | "light";
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  hudBg: string;
  hudText: string;
  hudBorder: string;
  borderColor: string;
  glowColor: string;
}

const FLOWER_ENVIRONMENTS: Record<FlowerVariety, FlowerEnvironment> = {
  // 1. Naira's Bouquet: Royal Violet Studio (from user reference)
  bouquet: {
    name: "Royal Velvet Violet",
    gradient: "radial-gradient(ellipse at 50% 45%, #632575 0%, #3a1145 50%, #1c0623 100%)",
    theme: "dark",
    badgeBg: "bg-[#2c0c36]/80",
    badgeText: "text-[#edd6f8]",
    badgeBorder: "border-[#bf75d8]/35",
    hudBg: "bg-[#22072b]/85",
    hudText: "text-[#f3e1fa]",
    hudBorder: "border-[#bf75d8]/35",
    borderColor: "border-[#68247b]/50",
    glowColor: "rgba(168, 85, 247, 0.25)",
  },
  peony: {
    name: "Royal Velvet Violet",
    gradient: "radial-gradient(ellipse at 50% 45%, #632575 0%, #3a1145 50%, #1c0623 100%)",
    theme: "dark",
    badgeBg: "bg-[#2c0c36]/80",
    badgeText: "text-[#edd6f8]",
    badgeBorder: "border-[#bf75d8]/35",
    hudBg: "bg-[#22072b]/85",
    hudText: "text-[#f3e1fa]",
    hudBorder: "border-[#bf75d8]/35",
    borderColor: "border-[#68247b]/50",
    glowColor: "rgba(168, 85, 247, 0.25)",
  },
  // 2. Flower Basket: Pearlescent Daylight Studio (from user reference)
  "flower-basket": {
    name: "Pearlescent Daylight Studio",
    gradient: "radial-gradient(ellipse at 50% 45%, #ffffff 0%, #eeeff3 55%, #d5d7df 100%)",
    theme: "light",
    badgeBg: "bg-white/85",
    badgeText: "text-[#2a2d35]",
    badgeBorder: "border-[#adb2c2]/50",
    hudBg: "bg-white/90",
    hudText: "text-[#1e2026]",
    hudBorder: "border-[#9aa0b3]/50",
    borderColor: "border-[#c4c7d4]",
    glowColor: "rgba(255, 255, 255, 0.6)",
  },
  // 3. Wrapped Bouquet: Warm Parisian Terracotta & Parchment
  "wrapped-bouquet": {
    name: "Warm Parisian Terracotta",
    gradient: "radial-gradient(ellipse at 50% 45%, #b55d54 0%, #72312d 50%, #3c1615 100%)",
    theme: "dark",
    badgeBg: "bg-[#381514]/80",
    badgeText: "text-[#fae5e3]",
    badgeBorder: "border-[#e09189]/35",
    hudBg: "bg-[#290d0c]/85",
    hudText: "text-[#fae5e3]",
    hudBorder: "border-[#e09189]/35",
    borderColor: "border-[#8a3832]/50",
    glowColor: "rgba(244, 114, 182, 0.25)",
  },
  // 4. Luxury Parisian Bouquet: French Silk Rosé & Champagne
  "luxury-bouquet": {
    name: "French Silk Rosé",
    gradient: "radial-gradient(ellipse at 50% 45%, #9e3d54 0%, #631e30 50%, #360b17 100%)",
    theme: "dark",
    badgeBg: "bg-[#330c17]/80",
    badgeText: "text-[#fae2e8]",
    badgeBorder: "border-[#e38198]/35",
    hudBg: "bg-[#25060f]/85",
    hudText: "text-[#fae2e8]",
    hudBorder: "border-[#e38198]/35",
    borderColor: "border-[#782037]/50",
    glowColor: "rgba(251, 113, 133, 0.25)",
  },
  // 5. Garden Bloom / Sunflower / Gardenia: Sun-Drenched Amber Meadow
  "garden-bloom": {
    name: "Sun-Drenched Amber Meadow",
    gradient: "radial-gradient(ellipse at 50% 45%, #e8b13f 0%, #a46d1b 50%, #543306 100%)",
    theme: "dark",
    badgeBg: "bg-[#3d2204]/80",
    badgeText: "text-[#fef2d6]",
    badgeBorder: "border-[#f2be63]/35",
    hudBg: "bg-[#2c1701]/85",
    hudText: "text-[#fef2d6]",
    hudBorder: "border-[#f2be63]/35",
    borderColor: "border-[#8a5711]/50",
    glowColor: "rgba(245, 158, 11, 0.3)",
  },
  sunflower: {
    name: "Sun-Drenched Amber Meadow",
    gradient: "radial-gradient(ellipse at 50% 45%, #e8b13f 0%, #a46d1b 50%, #543306 100%)",
    theme: "dark",
    badgeBg: "bg-[#3d2204]/80",
    badgeText: "text-[#fef2d6]",
    badgeBorder: "border-[#f2be63]/35",
    hudBg: "bg-[#2c1701]/85",
    hudText: "text-[#fef2d6]",
    hudBorder: "border-[#f2be63]/35",
    borderColor: "border-[#8a5711]/50",
    glowColor: "rgba(245, 158, 11, 0.3)",
  },
  gardenia: {
    name: "Sun-Drenched Amber Meadow",
    gradient: "radial-gradient(ellipse at 50% 45%, #e8b13f 0%, #a46d1b 50%, #543306 100%)",
    theme: "dark",
    badgeBg: "bg-[#3d2204]/80",
    badgeText: "text-[#fef2d6]",
    badgeBorder: "border-[#f2be63]/35",
    hudBg: "bg-[#2c1701]/85",
    hudText: "text-[#fef2d6]",
    hudBorder: "border-[#f2be63]/35",
    borderColor: "border-[#8a5711]/50",
    glowColor: "rgba(245, 158, 11, 0.3)",
  },
  // 6. Snow Rose: Frosted Twilight Silver
  "snow-rose": {
    name: "Frosted Twilight Silver",
    gradient: "radial-gradient(ellipse at 50% 45%, #566f91 0%, #2a3d54 50%, #121c28 100%)",
    theme: "dark",
    badgeBg: "bg-[#14202d]/80",
    badgeText: "text-[#e2edfa]",
    badgeBorder: "border-[#88b0de]/35",
    hudBg: "bg-[#0c141d]/85",
    hudText: "text-[#e2edfa]",
    hudBorder: "border-[#88b0de]/35",
    borderColor: "border-[#385172]/50",
    glowColor: "rgba(56, 189, 248, 0.25)",
  },
  "black-baccara": {
    name: "Midnight Velvet Ruby",
    gradient: "radial-gradient(ellipse at 50% 45%, #6a1628 0%, #3f0915 50%, #1e0309 100%)",
    theme: "dark",
    badgeBg: "bg-[#27040c]/80",
    badgeText: "text-[#fae2e6]",
    badgeBorder: "border-[#d86b81]/35",
    hudBg: "bg-[#1a0207]/85",
    hudText: "text-[#fae2e6]",
    hudBorder: "border-[#d86b81]/35",
    borderColor: "border-[#5b0f20]/50",
    glowColor: "rgba(244, 63, 94, 0.25)",
  },
  // 7. Velvet Red Rose / Scarlet Rose
  "red-rose": {
    name: "Velvet Ruby & Champagne",
    gradient: "radial-gradient(ellipse at 50% 45%, #801c27 0%, #4c0d15 50%, #240409 100%)",
    theme: "dark",
    badgeBg: "bg-[#2c050b]/80",
    badgeText: "text-[#fae3e6]",
    badgeBorder: "border-[#e07584]/35",
    hudBg: "bg-[#1c0206]/85",
    hudText: "text-[#fae3e6]",
    hudBorder: "border-[#e07584]/35",
    borderColor: "border-[#6b121e]/50",
    glowColor: "rgba(239, 68, 68, 0.25)",
  },
  "scarlet-rose": {
    name: "Velvet Ruby & Champagne",
    gradient: "radial-gradient(ellipse at 50% 45%, #801c27 0%, #4c0d15 50%, #240409 100%)",
    theme: "dark",
    badgeBg: "bg-[#2c050b]/80",
    badgeText: "text-[#fae3e6]",
    badgeBorder: "border-[#e07584]/35",
    hudBg: "bg-[#1c0206]/85",
    hudText: "text-[#fae3e6]",
    hudBorder: "border-[#e07584]/35",
    borderColor: "border-[#6b121e]/50",
    glowColor: "rgba(239, 68, 68, 0.25)",
  },
  // 8. Handcrafted Wildflower Scan: Botanical Sage
  "scanned-mixed-bouquet": {
    name: "Misty Botanical Sage",
    gradient: "radial-gradient(ellipse at 50% 45%, #466953 0%, #254030 50%, #102117 100%)",
    theme: "dark",
    badgeBg: "bg-[#112318]/80",
    badgeText: "text-[#e0fae8]",
    badgeBorder: "border-[#7ec797]/35",
    hudBg: "bg-[#0b1911]/85",
    hudText: "text-[#e0fae8]",
    hudBorder: "border-[#7ec797]/35",
    borderColor: "border-[#2f553e]/50",
    glowColor: "rgba(52, 211, 153, 0.25)",
  },
};

interface UserMoment {
  id: string;
  recipient: string;
  type: "letter" | "flower";
  typeLabel: string;
  tone: string;
  status: "opened" | "delivered" | "draft";
  statusText: string;
  viewsText: string;
  reaction?: string;
  date: string;
  linkSlug: string;
  progress?: number;
}

const userMomentsList: UserMoment[] = [
  {
    id: "m-1",
    recipient: "Jamie",
    type: "letter",
    typeLabel: "Love letter · Bordeaux Wax Seal & Ivory Paper",
    tone: "wine",
    status: "opened",
    statusText: "Opened with love",
    viewsText: "Viewed 4 times",
    reaction: "❤️ Loved this",
    date: "Feb 14, 2026",
    linkSlug: "jamie",
  },
  {
    id: "m-2",
    recipient: "Nora",
    type: "flower",
    typeLabel: "3D Digital Flowers · Velvet Black Baccara Rose",
    tone: "baccara",
    status: "opened",
    statusText: "Preserved in Living Garden",
    viewsText: "Viewed 7 times · Kept forever",
    reaction: "💐 Kept in Garden",
    date: "Feb 08, 2026",
    linkSlug: "nora",
  },
  {
    id: "m-3",
    recipient: "Mom",
    type: "letter",
    typeLabel: "Poetic note · Soft Blush Parchment",
    tone: "blush",
    status: "delivered",
    statusText: "Delivered & Read",
    viewsText: "Viewed twice · Cherished",
    reaction: "🌸 Felt warm",
    date: "Feb 02, 2026",
    linkSlug: "mom",
  },
  {
    id: "m-4",
    recipient: "Nora",
    type: "letter",
    typeLabel: "Love letter · Draft in Progress",
    tone: "ivory",
    status: "draft",
    statusText: "Draft saved",
    viewsText: "Last edited yesterday at 9:42 PM",
    date: "Yesterday",
    linkSlug: "nora",
    progress: 72,
  },
];

export default function DashboardPage({ initialTab = "home" }: { initialTab?: "home" | "moments" | "garden" | "settings" } = {}) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [coinStoreOpen, setCoinStoreOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "moments" | "garden" | "settings">(initialTab);
  const [momentFilter, setMomentFilter] = useState<string>("All");
  const [gardenFilter, setGardenFilter] = useState<"all" | "boutique" | "vault">("all");
  const [selectedMoment, setSelectedMoment] = useState("Write a love letter");
  const [coins, setCoins] = useState<number>(50);
  const [gardenList, setGardenList] = useState<GardenBloom[]>(initialGardenBlooms);
  const [inspectingBloom, setInspectingBloom] = useState<GardenBloom | null>(null);
  const [coinPurchaseSuccess, setCoinPurchaseSuccess] = useState<number | null>(null);
  const [gardenToast, setGardenToast] = useState<string | null>(null);
  const [copyToast, setCopyToast] = useState<string | null>(null);

  // Settings State (matching Figma)
  const [profileName, setProfileName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex@example.com");
  const [notifications, setNotifications] = useState(true);
  const [occasionReminders, setOccasionReminders] = useState(true);
  const [inspirationUpdates, setInspirationUpdates] = useState(false);
  const [profileSaveStatus, setProfileSaveStatus] = useState<string | null>(null);
  const [activeSettingsSection, setActiveSettingsSection] = useState<"profile" | "notifications" | "privacy">("profile");

  const copyMomentLink = (name: string) => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/for/${name}`;
      navigator.clipboard?.writeText(url);
      setCopyToast(`✨ Private link for ${name} copied to clipboard!`);
      setTimeout(() => setCopyToast(null), 3000);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam === "moments" || tabParam === "garden" || tabParam === "home" || tabParam === "settings") {
        setActiveTab(tabParam as any);
      }
      const filterParam = params.get("filter");
      if (filterParam) {
        const capitalized = filterParam.charAt(0).toUpperCase() + filterParam.slice(1);
        if (["All", "Sent", "Drafts", "Scheduled"].includes(capitalized)) {
          setMomentFilter(capitalized);
        }
      }

      const storedCoins = localStorage.getItem("adore_coins");
      if (storedCoins) {
        setCoins(parseInt(storedCoins, 10));
      } else {
        localStorage.setItem("adore_coins", "50");
      }

      const storedGarden = localStorage.getItem("adore_garden_items");
      if (storedGarden) {
        try {
          const parsed = JSON.parse(storedGarden);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const mapped = parsed.map((item: any, idx: number) => ({
              id: item.id || `stored-${idx}`,
              sender: item.from || "Alex",
              recipient: item.recipient || "You",
              flower: item.title || "Preserved Botanical",
              variety: (item.variety as FlowerVariety) || "peony",
              vessel: (item.vessel as VesselType) || "glass-vase",
              note: item.message || "A private keepsake.",
              date: item.date || "Recently",
              tone: item.variety === "black-baccara" ? "baccara" : item.variety === "sunflower" ? "sunflower" : "peony",
              priceCoins: 4,
              isKeepsake: true,
              tag: "Preserved Keepsake",
            }));
            setGardenList([...mapped, ...initialGardenBlooms]);
          }
        } catch {
          // parse fallback
        }
      }
    }
  }, []);

  const openCreator = (moment = "Write a love letter") => {
    setSelectedMoment(moment);
    setCreateOpen(true);
  };

  const beginMoment = () => {
    const momentSlugs: Record<string, string> = {
      "Write a love letter": "letter",
      "Send digital flowers": "flowers",
      "Tell your story": "story",
    };
    router.push(`/create?type=${momentSlugs[selectedMoment] ?? "letter"}`);
  };

  const handleAcquireBloom = (bloom: GardenBloom) => {
    if (coins >= bloom.priceCoins) {
      const updatedCoins = coins - bloom.priceCoins;
      setCoins(updatedCoins);
      if (typeof window !== "undefined") {
        localStorage.setItem("adore_coins", updatedCoins.toString());
      }
      setGardenList((prev) =>
        prev.map((b) =>
          b.id === bloom.id
            ? {
                ...b,
                isKeepsake: true,
                sender: "You",
                date: "Acquired Just Now",
                note: "Acquired for your everlasting living collection.",
                tag: "Preserved Keepsake",
              }
            : b
        )
      );
      if (inspectingBloom?.id === bloom.id) {
        setInspectingBloom((prev) =>
          prev
            ? {
                ...prev,
                isKeepsake: true,
                sender: "You",
                date: "Acquired Just Now",
                note: "Acquired for your everlasting living collection.",
                tag: "Preserved Keepsake",
              }
            : null
        );
      }
      setGardenToast(`✨ "${bloom.flower}" added to your Keepsake Vault!`);
      setTimeout(() => setGardenToast(null), 3500);
    } else {
      setCoinStoreOpen(true);
    }
  };

  const handleBuyCoinPack = (packCoins: number) => {
    const updated = coins + packCoins;
    setCoins(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("adore_coins", updated.toString());
    }
    setCoinPurchaseSuccess(packCoins);
    setTimeout(() => {
      setCoinPurchaseSuccess(null);
      setCoinStoreOpen(false);
    }, 1200);
  };

  return (
    <main className="dashboard-page">
      {/* SIDEBAR NAVIGATION (Figma design with Adore logo) */}
      <aside className={`dashboard-sidebar ${mobileMenuOpen ? "is-open" : ""}`}>
        <div>
          <div className="dashboard-sidebar-top">
            <Link className="wordmark dashboard-wordmark inline-flex items-center gap-2" href="/">
              <AdoreLogoMark size={22} variant="cream" priority />
              <span>
                Adore<span>Uoy</span><i>.</i>
              </span>
            </Link>
            <button
              aria-label="Close menu"
              className="dashboard-mobile-close"
              onClick={() => setMobileMenuOpen(false)}
              type="button"
            >
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Dashboard navigation" className="dashboard-nav">
            <button
              className={activeTab === "home" ? "is-active" : ""}
              onClick={() => setActiveTab("home")}
              type="button"
            >
              <Icon name="home" /> Home
            </button>
            <button
              className={activeTab === "moments" ? "is-active" : ""}
              onClick={() => setActiveTab("moments")}
              type="button"
            >
              <Icon name="moments" /> My moments <span>5</span>
            </button>
            <button
              className={activeTab === "garden" ? "is-active" : ""}
              onClick={() => setActiveTab("garden")}
              type="button"
            >
              <Icon name="garden" /> Living Garden <span>{gardenList.length}</span>
            </button>
          </nav>
        </div>
        <div className="dashboard-sidebar-bottom">
          <button
            className={activeTab === "settings" ? "is-active" : ""}
            onClick={() => setActiveTab("settings")}
            type="button"
          >
            <Icon name="settings" /> Settings
          </button>
          <div
            className="dashboard-profile cursor-pointer"
            onClick={() => setActiveTab("settings")}
            title="Account Settings"
          >
            <div className="dashboard-avatar">AM</div>
            <div>
              <strong>{profileName}</strong>
              <span>{email}</span>
            </div>
            <button
              aria-label="Open account menu"
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab("settings");
              }}
              type="button"
            >
              <Icon name="more" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <section className="dashboard-main">
        <header className="dashboard-mobile-header">
          <Link className="wordmark inline-flex items-center gap-2" href="/">
            <AdoreLogoMark size={22} variant="bordeaux" priority />
            <span>
              Adore<span>Uoy</span><i>.</i>
            </span>
          </Link>
          <button aria-label="Open menu" onClick={() => setMobileMenuOpen(true)} type="button">
            <Icon name="menu" />
          </button>
        </header>

        <div className="dashboard-content">
          {/* TOPBAR (Figma design with topbar actions & coin balance) */}
          <header className="dashboard-topbar">
            <div>
              <p>Tuesday, February 18</p>
              <h1>
                {activeTab === "garden"
                  ? "Your Living Garden"
                  : activeTab === "moments"
                  ? "My Moments"
                  : activeTab === "settings"
                  ? "Settings"
                  : "Good evening, Alex."}
              </h1>
            </div>
            <div className="dashboard-topbar-actions">
              <button
                className="coin-balance cursor-pointer hover:border-[#9f3341] transition-all"
                onClick={() => setCoinStoreOpen(true)}
                type="button"
                title="Click to view Coin Packs"
              >
                <span>◉</span>
                <strong>{coins} Coins</strong>
                <i />
                Refill
              </button>
              <button className="primary-button primary-button-large" onClick={() => openCreator()} type="button">
                <Icon name="plus" size={16} /> Create a moment
              </button>
            </div>
          </header>

          {activeTab === "home" && (
            <>
              {/* WELCOME SECTION */}
              <section className="dashboard-welcome">
                <div className="dashboard-welcome-copy">
                  <p className="eyebrow">A little reminder</p>
                  <h2>
                    Who are we making<br />
                    <em>smile today?</em>
                  </h2>
                  <p>You don’t need the perfect words. Start with the feeling—we’ll help with the rest.</p>
                  <button onClick={() => openCreator()} type="button">
                    Begin something beautiful <Icon name="arrow" size={16} />
                  </button>
                </div>
                <div className="dashboard-welcome-art" aria-hidden="true">
                  <span className="welcome-sun" />
                  <div className="welcome-envelope">
                    <span />
                    <svg fill="none" viewBox="0 0 54 49">
                      <path
                        d="M27 45S5 32 5 15C5 2 22 1 27 13 32 1 49 2 49 15c0 17-22 30-22 30Z"
                        stroke="currentColor"
                      />
                    </svg>
                  </div>
                  <svg className="welcome-branch" fill="none" viewBox="0 0 270 180">
                    <path
                      d="M272 176c-32-48-39-97-12-153M263 70c-45-24-87-31-128-22M251 103c-61-19-119-16-175 12M231 139c-74-6-138 7-193 39"
                      stroke="currentColor"
                      strokeLinecap="round"
                    />
                    <path
                      d="M136 43c-8-7-14 5 0 14 14-9 8-21 0-14ZM77 110c-8-7-14 5 0 14 14-9 8-21 0-14ZM177 69c-8-7-14 5 0 14 14-9 8-21 0-14ZM206 128c-8-7-14 5 0 14 14-9 8-21 0-14Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </div>
              </section>

              {/* DRAFTS */}
              <section className="dashboard-section">
                <div className="dashboard-section-heading">
                  <div>
                    <p className="eyebrow">Pick up where you left off</p>
                    <h2>Your unfinished moment</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("moments");
                      setMomentFilter("Drafts");
                    }}
                  >
                    View all drafts <Icon name="arrow" size={14} />
                  </button>
                </div>
                <article className="draft-card">
                  <div className="draft-preview">
                    <div className="draft-paper-back" />
                    <div className="draft-paper">
                      <span>For Nora</span>
                      <p>You make the ordinary feel extraordinary.</p>
                      <i>Always, A.</i>
                    </div>
                  </div>
                  <div className="draft-details">
                    <div className="draft-meta">
                      <span>Love letter</span>
                      <i>Draft</i>
                    </div>
                    <h3>For Nora</h3>
                    <p>Last edited yesterday at 9:42 PM</p>
                    <div className="draft-progress-label">
                      <span>Almost ready</span>
                      <span>72%</span>
                    </div>
                    <div className="draft-progress">
                      <span />
                    </div>
                    <div className="draft-actions">
                      <button className="primary-button" onClick={() => router.push("/create?type=letter")} type="button">
                        <Icon name="edit" size={15} /> Continue editing
                      </button>
                      <button type="button">
                        <Icon name="eye" size={15} /> Preview
                      </button>
                    </div>
                  </div>
                </article>
              </section>

              {/* STARTERS */}
              <section className="dashboard-section">
                <div className="dashboard-section-heading">
                  <div>
                    <p className="eyebrow">Start with a feeling</p>
                    <h2>What do you want them to feel?</h2>
                  </div>
                </div>
                <div className="starter-grid">
                  {starterMoments.map((moment) => (
                    <button
                      className={`starter-card starter-${moment.tone}`}
                      key={moment.title}
                      onClick={() => openCreator(moment.title)}
                      type="button"
                    >
                      <span>
                        <Icon name={moment.icon} size={23} />
                      </span>
                      <div>
                        <h3>{moment.title}</h3>
                        <p>{moment.copy}</p>
                      </div>
                      <i>
                        <Icon name="arrow" size={15} />
                      </i>
                    </button>
                  ))}
                </div>
              </section>

              {/* RECENT MOMENTS */}
              <section className="dashboard-section dashboard-recent-section">
                <div className="dashboard-section-heading">
                  <div>
                    <p className="eyebrow">Sent with love</p>
                    <h2>Your recent moments</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("moments");
                      setMomentFilter("All");
                    }}
                  >
                    See all moments <Icon name="arrow" size={14} />
                  </button>
                </div>
                <div className="recent-list">
                  <article>
                    <div className="recent-icon recent-icon-wine">
                      <Icon name="letter" />
                    </div>
                    <div className="recent-name">
                      <strong>For Jamie</strong>
                      <span>Love letter</span>
                    </div>
                    <div className="recent-status">
                      <i /> Opened with love
                    </div>
                    <div className="recent-views">
                      <Icon name="eye" size={14} /> Viewed 4 times
                    </div>
                    <time>Feb 14</time>
                    <button aria-label="More options for Jamie’s letter" type="button">
                      <Icon name="more" />
                    </button>
                  </article>
                  <article>
                    <div className="recent-icon recent-icon-baccara">
                      <Icon name="flower" />
                    </div>
                    <div className="recent-name">
                      <strong>For Nora</strong>
                      <span>3D Digital Flowers</span>
                    </div>
                    <div className="recent-status">
                      <i /> Preserved in Garden
                    </div>
                    <div className="recent-views">
                      <Icon name="eye" size={14} /> Viewed 7 times
                    </div>
                    <time>Feb 08</time>
                    <button aria-label="More options for Nora’s flower" type="button">
                      <Icon name="more" />
                    </button>
                  </article>
                </div>
              </section>
            </>
          )}

          {/* TAB 2: MY MOMENTS (Figma Design) */}
          {activeTab === "moments" && (
            <section className="moments-view">
              <div className="moments-hero">
                <div>
                  <p className="eyebrow">Your archive of affection</p>
                  <h2>
                    Every feeling you’ve<br />
                    turned into <em>something real.</em>
                  </h2>
                  <p>Revisit what you made, see what reached them, or continue a moment still taking shape.</p>
                </div>
                <div className="moments-hero-stats">
                  <div>
                    <strong>5</strong>
                    <span>Total moments</span>
                  </div>
                  <div>
                    <strong>4</strong>
                    <span>Opened with love</span>
                  </div>
                  <div>
                    <strong>1</strong>
                    <span>Private draft</span>
                  </div>
                </div>
              </div>

              <div className="moments-toolbar">
                <div className="moment-filters">
                  {["All", "Sent", "Drafts", "Scheduled"].map((filter) => (
                    <button
                      className={momentFilter === filter ? "is-active" : ""}
                      key={filter}
                      onClick={() => setMomentFilter(filter)}
                      type="button"
                    >
                      {filter}
                      {filter === "All" ? " 5" : filter === "Sent" ? " 4" : filter === "Drafts" ? " 1" : " 0"}
                    </button>
                  ))}
                </div>
                <button className="primary-button" onClick={() => openCreator()} type="button">
                  <Icon name="plus" size={15} /> New moment
                </button>
              </div>

              <div className="moments-list">
                {(momentFilter === "Drafts" || momentFilter === "All") && (
                  <article className="moment-row is-draft">
                    <div className="moment-row-art moment-art-letter">
                      <div>
                        <span>For Nora</span>
                        <i>Always, A.</i>
                      </div>
                    </div>
                    <div className="moment-row-main">
                      <span className="moment-status status-draft">Private draft</span>
                      <h3>The ordinary feels different with you</h3>
                      <p>Love letter · For Nora</p>
                      <small>Last edited yesterday at 9:42 PM</small>
                    </div>
                    <div className="moment-row-response">
                      <span>72%</span>
                      <small>Complete</small>
                      <div>
                        <i />
                      </div>
                    </div>
                    <div className="moment-row-actions">
                      <button onClick={() => router.push("/create?type=letter")} type="button">
                        <Icon name="edit" size={15} /> Continue
                      </button>
                      <button aria-label="More options" type="button">
                        <Icon name="more" />
                      </button>
                    </div>
                  </article>
                )}

                {momentFilter !== "Drafts" && momentFilter !== "Scheduled" && (
                  <>
                    <article className="moment-row">
                      <div className="moment-row-art moment-art-flowers">
                        <div className="tiny-bouquet">
                          <i />
                          <i />
                          <i />
                          <span />
                        </div>
                      </div>
                      <div className="moment-row-main">
                        <span className="moment-status status-opened">Opened with love</span>
                        <h3>These will never wilt on you</h3>
                        <p>Scarlet roses · For Jamie</p>
                        <small>Sent February 14, 2026</small>
                      </div>
                      <div className="moment-row-response">
                        <strong>
                          <Icon name="eye" size={14} /> 4 views
                        </strong>
                        <small>Last opened 2 days ago</small>
                      </div>
                      <div className="moment-row-actions">
                        <button onClick={() => router.push("/for/jamie")} type="button">
                          <Icon name="eye" size={15} /> Preview
                        </button>
                        <button
                          aria-label="Copy link for Jamie's roses"
                          onClick={() => copyMomentLink("jamie")}
                          type="button"
                          title="Copy moment link"
                        >
                          <Icon name="link" size={15} />
                        </button>
                      </div>
                    </article>

                    <article className="moment-row">
                      <div className="moment-row-art moment-art-letter">
                        <div>
                          <span>For Mom</span>
                          <i>Forever, A.</i>
                        </div>
                      </div>
                      <div className="moment-row-main">
                        <span className="moment-status status-delivered">Delivered</span>
                        <h3>A little closeness, wherever you are</h3>
                        <p>Poetic note · For Mom</p>
                        <small>Sent February 2, 2026</small>
                      </div>
                      <div className="moment-row-response">
                        <strong>
                          <Icon name="eye" size={14} /> 1 view
                        </strong>
                        <small>Opened February 2</small>
                      </div>
                      <div className="moment-row-actions">
                        <button onClick={() => copyMomentLink("mom")} type="button">
                          <Icon name="link" size={15} /> Copy link
                        </button>
                        <button aria-label="More options" type="button">
                          <Icon name="more" />
                        </button>
                      </div>
                    </article>

                    <article className="moment-row">
                      <div className="moment-row-art moment-art-flowers">
                        <div className="tiny-bouquet">
                          <i />
                          <i />
                          <i />
                          <span />
                        </div>
                      </div>
                      <div className="moment-row-main">
                        <span className="moment-status status-opened">Opened with love</span>
                        <h3>For every night you made feel less dark</h3>
                        <p>Velvet Black Baccara · For Nora</p>
                        <small>Sent February 8, 2026</small>
                      </div>
                      <div className="moment-row-response">
                        <strong>
                          <Icon name="eye" size={14} /> 7 views
                        </strong>
                        <small>Preserved in Garden</small>
                      </div>
                      <div className="moment-row-actions">
                        <button onClick={() => router.push("/for/nora")} type="button">
                          <Icon name="eye" size={15} /> Preview
                        </button>
                        <button
                          aria-label="Copy link for Nora's keepsake"
                          onClick={() => copyMomentLink("nora")}
                          type="button"
                          title="Copy moment link"
                        >
                          <Icon name="link" size={15} />
                        </button>
                      </div>
                    </article>

                    <article className="moment-row">
                      <div className="moment-row-art moment-art-voice">
                        <div className="tiny-wave">
                          {Array.from({ length: 14 }).map((_, index) => (
                            <i key={index} />
                          ))}
                        </div>
                      </div>
                      <div className="moment-row-main">
                        <span className="moment-status status-opened">Opened with love</span>
                        <h3>Close your eyes and listen</h3>
                        <p>Voice capsule · For Maya</p>
                        <small>Sent January 19, 2026</small>
                      </div>
                      <div className="moment-row-response">
                        <strong>
                          <Icon name="eye" size={14} /> 6 views
                        </strong>
                        <small>Last opened yesterday</small>
                      </div>
                      <div className="moment-row-actions">
                        <button onClick={() => router.push("/for/maya")} type="button">
                          <Icon name="eye" size={15} /> Preview
                        </button>
                        <button
                          aria-label="Copy link for Maya's capsule"
                          onClick={() => copyMomentLink("maya")}
                          type="button"
                          title="Copy moment link"
                        >
                          <Icon name="link" size={15} />
                        </button>
                      </div>
                    </article>
                  </>
                )}

                {momentFilter === "Scheduled" && (
                  <div className="moments-empty">
                    <Icon name="calendar" size={25} />
                    <h3>Nothing waiting on the calendar.</h3>
                    <p>Moments you schedule for a future date will appear here.</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* FIGMA LIVING GARDEN & BOTANICAL BOUTIQUE */}
          {activeTab === "garden" && (
            <section className="garden-view">
              <div className="garden-hero">
                <div>
                  <p className="eyebrow">Botanical Boutique & Keepsakes</p>
                  <h2>
                    Every flower crafted<br />
                    with feeling, <em>kept forever.</em>
                  </h2>
                  <p>
                    Discover rare 3D botanicals to acquire for your personal vault, or send as an everlasting gift with your Experience Coins.
                  </p>
                </div>

                {/* Minimalist Botanical Line Art Flower (Matching Landing Page) */}
                <div className="garden-hero-bloom flex items-center justify-center text-[#e8b7b5] pointer-events-none">
                  <svg
                    aria-hidden="true"
                    className="w-full h-full max-w-[280px] max-h-[250px] drop-shadow-[0_4px_16px_rgba(205,130,125,0.25)] transition-transform duration-700"
                    fill="none"
                    viewBox="0 0 280 250"
                  >
                    <path
                      d="M139 224c-3-62 3-112 14-153M138 176c-26-13-43-32-53-56M142 155c29-15 47-36 54-63"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M84 120c-21-4-31-18-31-39 21 1 35 13 40 34M195 92c20-7 36-2 48 15-17 13-36 12-51-3"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M153 71c-20-11-24-28-12-49 19 9 26 25 19 43M153 71c17-16 34-15 51 1-13 18-31 21-48 10M153 71c-2 22-16 33-40 32-3-21 7-36 29-43"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle cx="153" cy="71" fill="currentColor" r="7.5" />
                    <path d="M138 224h35" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
                  </svg>
                </div>

                <div className="garden-count">
                  <strong>{gardenList.length}</strong>
                  <span>
                    available<br />florals
                  </span>
                </div>
              </div>

              <div className="garden-heading flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Botanical Boutique & Vault</p>
                  <h2>Living Garden Gallery</h2>
                  <p className="text-xs text-[#7e6962] mt-1">
                    Browse artisanal 3D botanicals to acquire with Experience Coins, or cherish keepsakes gifted to you.
                  </p>
                </div>
                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#f0e6dc] border border-[#d8c8ba] shrink-0">
                  {(["all", "boutique", "vault"] as const).map((filter) => {
                    const count = gardenList.filter((b) => {
                      if (filter === "boutique") return !b.isKeepsake;
                      if (filter === "vault") return b.isKeepsake;
                      return true;
                    }).length;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setGardenFilter(filter)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-all cursor-pointer ${
                          gardenFilter === filter
                            ? "bg-[#2a1c1b] text-white shadow-xs"
                            : "text-[#7e6962] hover:text-[#2a1c1b]"
                        }`}
                      >
                        {filter === "all" ? `All (${count})` : filter === "boutique" ? `Boutique (${count})` : `My Keepsakes (${count})`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* GARDEN CARDS GRID: 3D BOTANICALS WITH ACQUIRE & INSPECT */}
              <div className="garden-grid">
                {gardenList
                  .filter((b) => {
                    if (gardenFilter === "boutique") return !b.isKeepsake;
                    if (gardenFilter === "vault") return b.isKeepsake;
                    return true;
                  })
                  .map((bloom, index) => (
                    <article className="garden-card" key={bloom.id || index}>
                      <div
                        className={`garden-card-art garden-${bloom.tone} relative overflow-hidden h-[280px] cursor-pointer group`}
                        onClick={() => setInspectingBloom(bloom)}
                        role="button"
                        tabIndex={0}
                        title={`Click to inspect ${bloom.flower} in 3D`}
                      >
                        <span className="garden-card-light" />
                        {/* REALISTIC 3D FLOWER ENGINE */}
                        <div className="w-full h-full relative z-10 pointer-events-none">
                          <Realistic3DFlowerCanvas
                            variety={bloom.variety}
                            vessel={bloom.vessel}
                            bloomProgress={1}
                            interactive={false}
                          />
                        </div>
                        {/* Top-right Coin Price Badge / Keepsake Tag */}
                        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                          {bloom.isKeepsake ? (
                            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-[10px] font-mono text-[#f3cfc6] border border-white/15 shadow-xs">
                              Vault Keepsake
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-[#2a1c1b]/80 backdrop-blur-xs text-[10px] font-mono text-[#ffd166] border border-[#ffd166]/30 shadow-xs flex items-center gap-1">
                              ✦ {bloom.priceCoins} Coins
                            </span>
                          )}
                        </div>
                        <small className="z-20">{bloom.date}</small>
                        <div className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-xs text-[10px] font-mono text-[#fff3eb] opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all pointer-events-none flex items-center gap-1 shadow-md border border-white/15">
                          <Icon name="cube" size={12} /> Inspect 3D
                        </div>
                      </div>

                      <div className="garden-card-copy">
                        <span>{bloom.isKeepsake ? `From ${bloom.sender} · Preserved Keepsake` : `Boutique Collection · ${bloom.tag}`}</span>
                        <h3>{bloom.flower}</h3>
                        <blockquote>“{bloom.note}”</blockquote>
                        <div>
                          <button
                            type="button"
                            onClick={() => setInspectingBloom(bloom)}
                            className="cursor-pointer hover:text-[#913641] transition-colors"
                          >
                            <Icon name="cube" size={15} /> Inspect in 3D
                          </button>
                          {bloom.isKeepsake ? (
                            <button
                              onClick={() => router.push(`/create?type=flowers&for=${encodeURIComponent(bloom.sender)}`)}
                              type="button"
                              className="cursor-pointer hover:opacity-85 transition-opacity"
                            >
                              Send a Bloom Back <Icon name="arrow" size={14} />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleAcquireBloom(bloom)}
                              type="button"
                              className="primary-button text-xs py-1.5 px-3 cursor-pointer"
                            >
                              Acquire ({bloom.priceCoins} Coins)
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          )}

          {/* TAB 4: SETTINGS (Figma Design) */}
          {activeTab === "settings" && (
            <section className="settings-view">
              <div className="settings-intro">
                <p className="eyebrow">Your little corner</p>
                <h2>
                  Make AdoreUoy<br />
                  <em>feel like yours.</em>
                </h2>
                <p>Manage your profile, thoughtful reminders, privacy, and the details behind every moment you send.</p>
              </div>

              <div className="settings-layout">
                <nav aria-label="Settings sections" className="settings-nav">
                  <a
                    href="#profile"
                    className={activeSettingsSection === "profile" ? "is-active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSettingsSection("profile");
                      document.getElementById("profile")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <Icon name="profile" /> Profile <Icon name="arrow" size={13} />
                  </a>
                  <a
                    href="#notifications"
                    className={activeSettingsSection === "notifications" ? "is-active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSettingsSection("notifications");
                      document.getElementById("notifications")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <Icon name="bell" /> Notifications <Icon name="arrow" size={13} />
                  </a>
                  <a
                    href="#privacy"
                    className={activeSettingsSection === "privacy" ? "is-active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSettingsSection("privacy");
                      document.getElementById("privacy")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <Icon name="shield" /> Privacy <Icon name="arrow" size={13} />
                  </a>
                </nav>

                <div className="settings-panels">
                  <section className="settings-card" id="profile">
                    <div className="settings-card-heading">
                      <div>
                        <p className="eyebrow">01 · Personal details</p>
                        <h3>Your profile</h3>
                        <p>The name and email connected to your private collection.</p>
                      </div>
                      <div className="settings-avatar">
                        AM
                        <span>Change</span>
                      </div>
                    </div>
                    <div className="settings-form-row">
                      <label>
                        <span>Your name</span>
                        <input
                          onChange={(event) => setProfileName(event.target.value)}
                          value={profileName}
                        />
                      </label>
                      <label>
                        <span>Email address</span>
                        <input
                          onChange={(event) => setEmail(event.target.value)}
                          type="email"
                          value={email}
                        />
                      </label>
                    </div>
                    <div className="settings-card-footer">
                      <span>{profileSaveStatus || "Last updated February 18"}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileSaveStatus("✨ Changes saved successfully");
                          setCopyToast("✨ Profile settings saved successfully!");
                          setTimeout(() => {
                            setProfileSaveStatus(null);
                            setCopyToast(null);
                          }, 3500);
                        }}
                      >
                        Save changes
                      </button>
                    </div>
                  </section>

                  <section className="settings-card" id="notifications">
                    <div className="settings-card-heading">
                      <div>
                        <p className="eyebrow">02 · Gentle reminders</p>
                        <h3>Notifications</h3>
                        <p>Choose the moments when you’d like us to quietly tap your shoulder.</p>
                      </div>
                    </div>
                    <div className="settings-toggles">
                      <button
                        className={notifications ? "is-on" : ""}
                        onClick={() => {
                          const nextVal = !notifications;
                          setNotifications(nextVal);
                          setCopyToast(nextVal ? "Moment activity alerts enabled." : "Moment activity alerts muted.");
                          setTimeout(() => setCopyToast(null), 2500);
                        }}
                        type="button"
                      >
                        <span>
                          <strong>Moment activity</strong>
                          <small>Know when someone opens, saves, or responds to your moment.</small>
                        </span>
                        <i><b /></i>
                      </button>
                      <button
                        className={occasionReminders ? "is-on" : ""}
                        onClick={() => {
                          const nextVal = !occasionReminders;
                          setOccasionReminders(nextVal);
                          setCopyToast(nextVal ? "Meaningful date reminders enabled." : "Meaningful date reminders muted.");
                          setTimeout(() => setCopyToast(null), 2500);
                        }}
                        type="button"
                      >
                        <span>
                          <strong>Meaningful dates</strong>
                          <small>A gentle reminder before birthdays and anniversaries you care about.</small>
                        </span>
                        <i><b /></i>
                      </button>
                      <button
                        className={inspirationUpdates ? "is-on" : ""}
                        onClick={() => {
                          const nextVal = !inspirationUpdates;
                          setInspirationUpdates(nextVal);
                          setCopyToast(nextVal ? "Inspiration notes enabled." : "Inspiration notes muted.");
                          setTimeout(() => setCopyToast(null), 2500);
                        }}
                        type="button"
                      >
                        <span>
                          <strong>New inspiration</strong>
                          <small>Occasional notes about new ways to make someone feel loved.</small>
                        </span>
                        <i><b /></i>
                      </button>
                    </div>
                  </section>

                  <section className="settings-card" id="privacy">
                    <div className="settings-card-heading">
                      <div>
                        <p className="eyebrow">03 · Just between you</p>
                        <h3>Privacy & security</h3>
                        <p>Your words and recordings are private by design.</p>
                      </div>
                      <span className="privacy-seal">
                        <Icon name="shield" size={22} />
                      </span>
                    </div>
                    <div className="privacy-rows">
                      <button
                        type="button"
                        onClick={() => {
                          setCopyToast("Password reset link sent to " + email);
                          setTimeout(() => setCopyToast(null), 3500);
                        }}
                      >
                        <span>
                          <strong>Change password</strong>
                          <small>Last changed 3 months ago</small>
                        </span>
                        <Icon name="arrow" size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCopyToast("Preparing your private archive download...");
                          setTimeout(() => setCopyToast(null), 3500);
                        }}
                      >
                        <span>
                          <strong>Download your moments</strong>
                          <small>Receive a private archive of everything you’ve made.</small>
                        </span>
                        <Icon name="arrow" size={15} />
                      </button>
                      <button
                        className="danger-row"
                        type="button"
                        onClick={() => {
                          if (confirm("Are you sure you want to permanently delete your account and moments?")) {
                            setCopyToast("Account deletion request submitted.");
                            setTimeout(() => setCopyToast(null), 3500);
                          }
                        }}
                      >
                        <span>
                          <strong>Delete account</strong>
                          <small>Permanently remove your account and private data.</small>
                        </span>
                        <Icon name="arrow" size={15} />
                      </button>
                    </div>
                  </section>
                </div>
              </div>
            </section>
          )}
        </div>
      </section>

      {/* 3D EXPANDED CINEMATIC INSPECT MODAL */}
      {inspectingBloom && (() => {
        const env = FLOWER_ENVIRONMENTS[inspectingBloom.variety] || FLOWER_ENVIRONMENTS["bouquet"];
        return (
          <div className="coin-modal-backdrop" onMouseDown={() => setInspectingBloom(null)}>
            <div
              className="coin-modal max-w-4xl w-[94vw] text-left p-6 sm:p-8 bg-[#fdf9f6] border border-[#e8d8ce] rounded-2xl shadow-2xl relative overflow-hidden"
              onMouseDown={(e) => e.stopPropagation()}
              role="dialog"
            >
              <button
                aria-label="Close 3D inspection"
                className="coin-modal-close"
                onClick={() => setInspectingBloom(null)}
                type="button"
              >
                <Icon name="close" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pr-8 border-b border-[#ebdcd3] pb-3">
                <div>
                  <p className="eyebrow">Keepsake Inspection · 360° Botanical Studio</p>
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#352321]">
                    {inspectingBloom.flower}
                  </h2>
                </div>
                <div className="text-xs text-[#816c65] mt-1 sm:mt-0 font-medium flex items-center gap-2">
                  <span>{inspectingBloom.isKeepsake ? `From ${inspectingBloom.sender}` : "Boutique Collection"}</span>
                  <span className="opacity-40">•</span>
                  <span className="text-[#913641] font-semibold">{inspectingBloom.date}</span>
                  {!inspectingBloom.isKeepsake && (
                    <span className="px-2 py-0.5 rounded-full bg-[#fcedd0] text-[#8c5807] font-mono text-[10px] font-semibold">
                      ✦ {inspectingBloom.priceCoins} Coins
                    </span>
                  )}
                </div>
              </div>

              {/* EXPANDED CINEMATIC 3D CANVAS WITH DYNAMIC TAILORED ENVIRONMENT */}
              <div
                className={`w-full h-[440px] sm:h-[500px] my-4 rounded-xl overflow-hidden relative shadow-2xl border ${env.borderColor} transition-all duration-500`}
                style={{
                  background: env.gradient,
                  boxShadow: `0 20px 45px -10px ${env.glowColor}, 0 10px 20px -5px rgba(0,0,0,0.3)`,
                }}
              >
                <Realistic3DFlowerCanvas
                  variety={inspectingBloom.variety}
                  vessel={inspectingBloom.vessel}
                  bloomProgress={1}
                  interactive={true}
                  zoomable={true}
                  autoRotate={true}
                  ambientDust={true}
                />

                {/* Status / Studio Atmosphere Badge (Clean, without green blinking dot) */}
                <div className={`absolute top-3 left-3 px-3.5 py-1 rounded-full ${env.badgeBg} backdrop-blur-md text-[10px] font-mono ${env.badgeText} pointer-events-none border ${env.badgeBorder} shadow-xs tracking-wider uppercase`}>
                  <span>{env.name} Studio</span>
                </div>

                {/* Controls HUD */}
                <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full ${env.hudBg} backdrop-blur-md text-[11px] font-mono ${env.hudText} pointer-events-none border ${env.hudBorder} shadow-xl flex items-center gap-2 whitespace-nowrap`}>
                  <span>🖱️ Drag to rotate 360°</span>
                  <span className="opacity-40">|</span>
                  <span>🔍 Scroll / Pinch to zoom in on petals</span>
                </div>
              </div>

              {inspectingBloom.variety === "bouquet" && (
                <div className="text-[11px] font-mono text-[#8c6b63] my-2 p-2.5 rounded-lg bg-[#f5ebe4] border border-[#d8c3b7] flex items-center justify-between">
                  <span>3D Artwork: &quot;Bouquet&quot; by Naira</span>
                  <a
                    href="https://skfb.ly/oBUBA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9f3341] hover:underline font-semibold flex items-center gap-1"
                  >
                    <span>CC-BY 4.0 License</span> ↗
                  </a>
                </div>
              )}

              <blockquote className="p-4 sm:p-5 rounded-xl bg-[#f5ede7] border border-[#dfcec4] font-serif text-sm sm:text-base text-[#4d3632] italic my-3 text-center">
                “{inspectingBloom.note}”
                <span className="block mt-1 text-xs text-[#9f3341] font-semibold not-italic">
                  — {inspectingBloom.isKeepsake ? `Gifted with love by ${inspectingBloom.sender}` : inspectingBloom.tag}
                </span>
              </blockquote>

              <div className="flex flex-wrap items-center justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setInspectingBloom(null)}
                  className="px-4 py-2 text-xs text-[#715a54] hover:text-black cursor-pointer font-medium"
                >
                  Close View
                </button>
                {inspectingBloom.isKeepsake ? (
                  <button
                    type="button"
                    onClick={() => {
                      const s = inspectingBloom.sender;
                      setInspectingBloom(null);
                      router.push(`/create?type=flowers&for=${encodeURIComponent(s)}`);
                    }}
                    className="primary-button text-xs cursor-pointer"
                  >
                    Send a Bloom Back to {inspectingBloom.sender}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const v = inspectingBloom.variety;
                        setInspectingBloom(null);
                        router.push(`/create?type=flowers&bloom=${encodeURIComponent(v)}`);
                      }}
                      className="px-4 py-2 text-xs rounded-full border border-[#d6c4b8] text-[#4d3632] hover:border-[#9f3341] hover:text-[#9f3341] transition-all cursor-pointer font-medium"
                    >
                      Send as Gift
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAcquireBloom(inspectingBloom)}
                      className="primary-button text-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <span>✦ Acquire Bloom ({inspectingBloom.priceCoins} Coins)</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* GARDEN ACQUISITION TOAST */}
      {gardenToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#2a1c1b] text-[#f7e8e1] text-xs font-serif shadow-2xl border border-[#9f3341]/40 flex items-center gap-2 animate-fade-in">
          <span>{gardenToast}</span>
        </div>
      )}

      {/* CREATE DRAWER */}
      {createOpen && (
        <div className="create-drawer-backdrop" onMouseDown={() => setCreateOpen(false)}>
          <aside
            aria-labelledby="create-title"
            aria-modal="true"
            className="create-drawer"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div className="create-drawer-top">
              <p className="eyebrow">Create a new moment</p>
              <button aria-label="Close creator" onClick={() => setCreateOpen(false)} type="button">
                <Icon name="close" />
              </button>
            </div>
            <div className="create-drawer-copy">
              <h2 id="create-title">
                Start with what<br />
                you want to say.
              </h2>
              <p>No pressure. You can change every detail later.</p>
            </div>
            <div className="drawer-moments">
              {starterMoments.map((moment) => (
                <button
                  className={selectedMoment === moment.title ? "is-selected" : ""}
                  key={moment.title}
                  onClick={() => setSelectedMoment(moment.title)}
                  type="button"
                >
                  <span>
                    <Icon name={moment.icon} />
                  </span>
                  <div>
                    <strong>{moment.title}</strong>
                    <small>{moment.copy}</small>
                  </div>
                  <i />
                </button>
              ))}
            </div>
            <button
              className="primary-button primary-button-large create-drawer-next"
              onClick={beginMoment}
              type="button"
            >
              Continue <Icon name="arrow" size={16} />
            </button>
            <p className="create-drawer-foot">Your work saves automatically as a private draft.</p>
          </aside>
        </div>
      )}

      {/* FIGMA COIN STORE MODAL (Interactive with real state updates) */}
      {coinStoreOpen && (
        <div className="coin-modal-backdrop" onMouseDown={() => setCoinStoreOpen(false)}>
          <section
            aria-labelledby="coin-store-title"
            aria-modal="true"
            className="coin-modal"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Close coin store"
              className="coin-modal-close"
              onClick={() => setCoinStoreOpen(false)}
              type="button"
            >
              <Icon name="close" />
            </button>
            <p className="eyebrow">The experience coin store</p>
            <h2 id="coin-store-title">
              Keep a little wonder<br />
              in your pocket.
            </h2>
            <p className="coin-modal-intro">
              Coins unlock premium blooms, vessels, and intimate details. One-time purchases only, always yours to use.
            </p>

            {coinPurchaseSuccess && (
              <div className="my-4 p-3 rounded-lg bg-[#667d63] text-white text-xs font-serif animate-fade-in">
                ✨ Successfully added +{coinPurchaseSuccess} Coins! New balance: {coins} Coins.
              </div>
            )}

            <div className="coin-packs">
              {[
                { name: "Spark", coins: 50, price: "$4.99", note: "For one beautiful detail" },
                { name: "Devotion", coins: 180, price: "$9.99", note: "For moments with more to say", popular: true },
                { name: "Eternal", coins: 500, price: "$19.99", note: "For love that keeps creating" },
              ].map((pack, index) => (
                <button
                  className={`${pack.popular ? "is-popular" : ""} cursor-pointer`}
                  key={pack.name}
                  onClick={() => handleBuyCoinPack(pack.coins)}
                  type="button"
                >
                  {pack.popular && <span>Most popular</span>}
                  <i>0{index + 1}</i>
                  <h3>{pack.name}</h3>
                  <strong>
                    <b>◉</b> {pack.coins} coins
                  </strong>
                  <small>{pack.note}</small>
                  <em>{pack.price}</em>
                </button>
              ))}
            </div>
            <p className="coin-modal-foot">Secure one-time payment · No subscriptions · Coins never expire</p>
          </section>
        </div>
      )}

      {/* FLOATING ACTION TOAST */}
      {copyToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-[#2a1c1b] text-[#fdf6f0] text-xs font-serif shadow-2xl border border-[#9f3341]/35 animate-fade-in flex items-center gap-2.5">
          <span className="text-[#e29399]">✦</span>
          <span>{copyToast}</span>
        </div>
      )}
    </main>
  );
}
