"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import AdoreLogoMark from "@/components/AdoreLogoMark";
import Realistic3DFlowerCanvas, { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";
import Realistic3DHugCanvas, { HugStyle } from "@/components/Realistic3DHugCanvas";
import VoiceNoteWidget from "@/components/VoiceNoteWidget";

type MomentType = "letter" | "flowers" | "hug" | "voice" | "story";
type Theme = "ivory" | "blush" | "midnight";

const momentTypes: Array<{
  id: MomentType;
  number: string;
  title: string;
  description: string;
  icon: "letter" | "flower" | "hug" | "voice" | "story";
}> = [
  { id: "letter", number: "01", title: "A love letter", description: "For everything your heart has been holding.", icon: "letter" },
  { id: "flowers", number: "02", title: "Digital flowers", description: "A bouquet where every bloom means something.", icon: "flower" },
  { id: "voice", number: "03", title: "A voice capsule", description: "Let them keep the sound of you close.", icon: "voice" },
  { id: "story", number: "04", title: "Our story", description: "The beautiful little moments that became us.", icon: "story" },
];

const steps = ["Experience", "For them", "Make it yours", "Atmosphere", "Send"];

interface FlowerOption {
  id: FlowerVariety;
  name: string;
  note: string;
  price: number;
  tone: string;
}

const flowerVarieties: FlowerOption[] = [
  { id: "scarlet-rose", name: "Velvet Scarlet Rose", note: "Classic single red rose in velvet crimson", price: 0, tone: "scarlet" },
  { id: "garden-bloom", name: "Sunlit Meadow Bloom", note: "Delicate petals that catch the morning sun", price: 8, tone: "sunflower" },
  { id: "snow-rose", name: "Snow Princess Romance", note: "Enchanted rose with delicate frost aura", price: 15, tone: "baccara" },
  { id: "bouquet", name: "Grand Artisan Bouquet", note: "Lush multi-stem 3D masterpiece with silk ribbons", price: 25, tone: "peony" },
  { id: "flower-basket", name: "Artisan Woven Basket", note: "Rustic woven basket overflowing with blooms", price: 30, tone: "rose" },
  { id: "luxury-bouquet", name: "Royal Parisian Bouquet", note: "Opulent arrangement of pastel peonies & hydrangeas", price: 35, tone: "blush" },
  { id: "wrapped-bouquet", name: "Parchment Wrapped Romance", note: "Hand-tied boutique wrap with layered florist paper", price: 40, tone: "baccara" },
  { id: "scanned-mixed-bouquet", name: "Living Botanical Photogrammetry", note: "Hyper-realistic 3D scan of real living flowers", price: 50, tone: "baccara" },
];

const hugStyles: Array<[string, string, HugStyle]> = [
  ["Soul Hug", "Slow, grounding, and deeply held", "tender"],
  ["Candlelight Closeness", "Quiet warmth after the world goes still", "spicy"],
  ["Playful Squeeze", "Bright, joyful, and impossible not to smile at", "playful"],
];

const SPARK_PROMPTS = [
  "I keep thinking about the little things I love about us. The way you smile without knowing it, the feeling of ease whenever we’re together. Being with you feels like home.",
  "You make even the most ordinary days feel like an adventure. I love our quiet mornings, our silly laughs, and the calm you bring to my soul.",
  "The first time I knew I loved you, it wasn’t some giant cinematic explosion. It was the simple realization that I never wanted a day to pass without hearing your laugh.",
  "No matter how busy the world gets, you are my favorite place to pause and just breathe.",
];

function CreatorIcon({
  name,
  size = 20,
}: {
  name: "arrow" | "back" | "check" | "close" | "eye" | "flower" | "hug" | "letter" | "lock" | "music" | "spark" | "story" | "voice";
  size?: number;
}) {
  const paths = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    back: <path d="M19 12H5m5-5-5 5 5 5" />,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    eye: (
      <>
        <path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    flower: (
      <>
        <path d="M12 21V11m0 6c-3-1-5-3-6-6 3 0 5 1 6 3m0 1c3-1 5-3 6-6-3 0-5 1-6 3" />
        <circle cx="12" cy="7" r="3" />
      </>
    ),
    hug: (
      <>
        <circle cx="8.5" cy="8" r="3" />
        <circle cx="15.5" cy="8" r="3" />
        <path d="M4 20c0-5 1.5-8 4.5-8 1.8 0 2.7 1.3 3.5 3 .8-1.7 1.7-3 3.5-3 3 0 4.5 3 4.5 8M6 14c2 0 3.5 1 4.5 3m7.5-3c-2 0-3.5 1-4.5 3" />
      </>
    ),
    letter: (
      <>
        <rect height="14" rx="1" width="18" x="3" y="5" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    lock: (
      <>
        <rect height="10" rx="1" width="14" x="5" y="10" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V6l10-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
      </>
    ),
    spark: (
      <>
        <path d="M12 2c.6 5 2.4 7.1 7 8-4.6.9-6.4 3-7 8-.6-5-2.4-7.1-7-8 4.6-.9 6.4-3 7-8Z" />
        <path d="M19 16c.2 1.8.9 2.6 2.5 3-1.6.4-2.3 1.2-2.5 3-.2-1.8-.9-2.6-2.5-3 1.6-.4 2.3-1.2 2.5-3Z" />
      </>
    ),
    story: (
      <>
        <path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Z" />
        <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H19M9 8h6m-6 3h4" />
      </>
    ),
    voice: (
      <>
        <rect height="12" rx="5" width="8" x="8" y="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4">
        {paths[name]}
      </g>
    </svg>
  );
}

export default function CreateMomentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") as MomentType | null;
  const initialFor = searchParams.get("for") || "";

  const [step, setStep] = useState(0);
  const [furthestStep, setFurthestStep] = useState(0);
  const [momentType, setMomentType] = useState<MomentType>(
    momentTypes.some((moment) => moment.id === initialType) ? initialType! : "letter"
  );
  const [recipient, setRecipient] = useState(initialFor || "Nora");
  const [relationship, setRelationship] = useState("My person");
  const [occasion, setOccasion] = useState("Just because");
  const [title, setTitle] = useState("The ordinary feels different with you");
  const [message, setMessage] = useState(
    "I love the life we’re making in all the quiet, ordinary moments. The sleepy mornings, the long walks, the way you always know when I need a little more kindness. You make being known feel like the safest place in the world."
  );
  const [signoff, setSignoff] = useState("Always, Alex");
  const [theme, setTheme] = useState<Theme>("ivory");
  const [music, setMusic] = useState(true);
  const [opening, setOpening] = useState("A sealed envelope");
  const [delivery, setDelivery] = useState("Send a private link");
  const [created, setCreated] = useState(false);
  const [copied, setCopied] = useState(false);

  // Experience Builders (Figma UI + Real Engine State)
  const [selectedFlower, setSelectedFlower] = useState<FlowerOption>(flowerVarieties[0]);
  const [selectedVessel, setSelectedVessel] = useState<string>("Artisan Parchment Wrap");
  const [selectedHugStyle, setSelectedHugStyle] = useState<string>(hugStyles[0][0]);
  const [feelingHeartbeat, setFeelingHeartbeat] = useState(false);
  const [voiceNoteUrl, setVoiceNoteUrl] = useState<string | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);

  // Coins & Store
  const [coins, setCoins] = useState<number>(50);
  const [coinStoreOpen, setCoinStoreOpen] = useState(false);
  const [spendNotice, setSpendNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCoins = localStorage.getItem("adore_coins");
      if (storedCoins) {
        setCoins(parseInt(storedCoins, 10));
      } else {
        localStorage.setItem("adore_coins", "50");
      }
    }
  }, []);

  const currentCoinCost = useMemo(() => {
    let cost = 0;
    if (momentType === "flowers") {
      cost += selectedFlower.price;
      if (selectedVessel.startsWith("Fluted")) cost += 15;
    }
    if (momentType === "voice" || voiceNoteUrl) {
      cost += 10;
    }
    return cost;
  }, [momentType, selectedFlower, selectedVessel, voiceNoteUrl]);

  const selectedMoment = useMemo(
    () => momentTypes.find((moment) => moment.id === momentType) ?? momentTypes[0],
    [momentType]
  );

  const goToStep = (nextStep: number) => {
    setStep(nextStep);
    setFurthestStep((current) => Math.max(current, nextStep));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyLink = () => {
    const slug = (recipient || "you").toLowerCase().replaceAll(" ", "-");
    const url = `https://adoreuoy.com/for/${slug}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const cyclePrompt = () => {
    const nextIdx = (promptIndex + 1) % SPARK_PROMPTS.length;
    setPromptIndex(nextIdx);
    setMessage(SPARK_PROMPTS[nextIdx]);
  };

  const handleFinalizeMoment = () => {
    if (currentCoinCost > coins) {
      setCoinStoreOpen(true);
      return;
    }

    if (currentCoinCost > 0) {
      const remaining = coins - currentCoinCost;
      setCoins(remaining);
      if (typeof window !== "undefined") {
        localStorage.setItem("adore_coins", remaining.toString());
      }
      setSpendNotice(`Spent ${currentCoinCost} Experience Coins for your luxury arrangement ✨`);
    }

    // Auto-preserve into Living Garden (Pillar 2)
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("adore_garden_items") || "[]");
      existing.unshift({
        id: `created-${Date.now()}`,
        from: signoff.replace(/^Always,\s*/i, "").replace(/^With love,\s*/i, "") || "You",
        recipient: recipient || "Someone special",
        date: "Today",
        variety: selectedFlower.id,
        vessel: selectedVessel.startsWith("Fluted") ? "glass-vase" : "wrap",
        title,
        message,
        meaning: selectedFlower.note,
        isSentByMe: true,
      });
      localStorage.setItem("adore_garden_items", JSON.stringify(existing));
    }

    setCreated(true);
  };

  const handleBuyCoinPack = (packCoins: number) => {
    const updated = coins + packCoins;
    setCoins(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("adore_coins", updated.toString());
    }
    setCoinStoreOpen(false);
  };

  const activeHugObj = hugStyles.find((h) => h[0] === selectedHugStyle) || hugStyles[0];

  if (created) {
    const linkSlug = (recipient || "you").toLowerCase().replaceAll(" ", "-");
    return (
      <main className="moment-created-page">
        <div className="created-orbit created-orbit-one" />
        <div className="created-orbit created-orbit-two" />
        <Link className="wordmark creator-wordmark inline-flex items-center gap-2" href="/">
          <AdoreLogoMark size={24} variant="bordeaux" priority />
          <span>
            Adore<span>Uoy</span><i>.</i>
          </span>
        </Link>
        <section className="moment-created-card">
          <div className="created-seal">
            <CreatorIcon name="check" size={25} />
          </div>
          <p className="eyebrow">Made with love</p>
          <h1>
            Your moment for <em>{recipient || "someone special"}</em> is ready.
          </h1>
          {spendNotice && (
            <div className="my-2 px-4 py-2 rounded-full bg-[#f4ebe6] border border-[#d9b8b3] text-xs font-mono text-[#8b2633]">
              {spendNotice}
            </div>
          )}
          <p>
            It’s private until you share it. Take one last look, then send it whenever the moment feels right.
          </p>
          <div className="created-link">
            <Link
              href={`/for/${linkSlug}`}
              target="_blank"
              className="hover:underline flex-1 text-left truncate text-xs sm:text-sm text-[#4d3632]"
              title="Click to test recipient experience in new tab"
            >
              adoreuoy.com/for/{linkSlug}
            </Link>
            <button onClick={handleCopyLink} type="button">
              {copied ? "Copied!" : "Copy link"}
            </button>
          </div>
          <div className="created-actions">
            <Link
              className="primary-button primary-button-large inline-flex items-center justify-center gap-2"
              href={`/for/${linkSlug}`}
              target="_blank"
            >
              <span>View Recipient Experience</span> <CreatorIcon name="arrow" size={16} />
            </Link>
            <button onClick={() => setCreated(false)} type="button">
              <CreatorIcon name="eye" size={16} /> Preview again
            </button>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Link className="created-dashboard-link text-xs text-[#8b2633] underline font-medium" href="/dashboard">
              Return to dashboard
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="creator-page">
      {/* FIGMA HEADER WITH COIN BALANCE */}
      <header className="creator-header">
        <Link className="wordmark inline-flex items-center gap-2" href="/">
          <AdoreLogoMark size={24} variant="bordeaux" priority />
          <span>
            Adore<span>Uoy</span><i>.</i>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            className="coin-balance cursor-pointer hover:border-[#9f3341] transition-all"
            onClick={() => setCoinStoreOpen(true)}
            type="button"
            title="Experience Coins Balance"
          >
            <span>◉</span>
            <strong>{coins} Coins</strong>
            <i />
            Refill
          </button>
          <div className="creator-save-state hidden sm:flex">
            <i />
            <span>All changes saved</span>
          </div>
        </div>
        <Link aria-label="Close creator" className="creator-close" href="/dashboard">
          <CreatorIcon name="close" />
        </Link>
      </header>

      {/* FIGMA STEP PROGRESS BAR */}
      <nav aria-label="Creation progress" className="creator-progress">
        {steps.map((label, index) => (
          <button
            className={`${step === index ? "is-current" : ""} ${index < step ? "is-complete" : ""}`}
            disabled={index > furthestStep}
            key={label}
            onClick={() => goToStep(index)}
            type="button"
          >
            <span>{index < step ? <CreatorIcon name="check" size={12} /> : index + 1}</span>
            <small>{label}</small>
          </button>
        ))}
      </nav>

      <div className="creator-layout">
        <section className="creator-workspace">
          {/* STEP 0: MOMENT SELECTION */}
          {step === 0 && (
            <div className="creator-step creator-step-moment">
              <p className="eyebrow">Begin with a feeling</p>
              <h1>
                What do you want<br />
                to create?
              </h1>
              <p className="creator-intro">
                Choose the shape of your moment. You can make every detail feel like the two of you.
              </p>
              <div className="creator-moment-grid">
                {momentTypes.map((moment) => (
                  <button
                    className={momentType === moment.id ? "is-selected" : ""}
                    key={moment.id}
                    onClick={() => setMomentType(moment.id)}
                    type="button"
                  >
                    <small>{moment.number}</small>
                    <span>
                      <CreatorIcon name={moment.icon} size={25} />
                    </span>
                    <h2>{moment.title}</h2>
                    <p>{moment.description}</p>
                    <i>{momentType === moment.id ? <CreatorIcon name="check" size={13} /> : null}</i>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1: FOR THEM */}
          {step === 1 && (
            <div className="creator-step">
              <p className="eyebrow">The heart of it</p>
              <h1>
                Who is this<br />
                moment for?
              </h1>
              <p className="creator-intro">
                A few little details help us make it feel personal from the very first second.
              </p>
              <div className="creator-form">
                <label>
                  <span>Their first name</span>
                  <input
                    autoFocus
                    onChange={(event) => setRecipient(event.target.value)}
                    placeholder="Someone special"
                    type="text"
                    value={recipient}
                  />
                  <small>This is how we’ll welcome them.</small>
                </label>
                <div className="creator-form-row">
                  <label>
                    <span>They are</span>
                    <select onChange={(event) => setRelationship(event.target.value)} value={relationship}>
                      <option>My person</option>
                      <option>My partner</option>
                      <option>My best friend</option>
                      <option>Family</option>
                    </select>
                  </label>
                  <label>
                    <span>This is for</span>
                    <select onChange={(event) => setOccasion(event.target.value)} value={occasion}>
                      <option>Just because</option>
                      <option>An anniversary</option>
                      <option>A birthday</option>
                      <option>I miss you</option>
                      <option>Thank you</option>
                    </select>
                  </label>
                </div>
                <div className="creator-gentle-note">
                  <CreatorIcon name="lock" size={17} />
                  <p>
                    <strong>Just between you two.</strong> Their name and your words stay private.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: MAKE IT YOURS (FIGMA EXPERIENCE BUILDERS WITH REALISTIC 3D DATA) */}
          {step === 2 && (
            <div className="creator-step">
              <p className="eyebrow">
                {momentType === "letter" ? "Say what matters" : "Make it unmistakably theirs"}
              </p>
              <h1>
                {momentType === "flowers" ? (
                  <>Build their forever<br />bouquet.</>
                ) : momentType === "hug" ? (
                  <>Choose how your<br />warmth reaches them.</>
                ) : momentType === "voice" ? (
                  <>Let them hear<br />your heart.</>
                ) : (
                  <>Now, the words<br />only you can say.</>
                )}
              </h1>
              <p className="creator-intro">
                {momentType === "flowers"
                  ? "Choose every bloom and the way it arrives. These flowers live on in their garden."
                  : momentType === "hug"
                  ? "Every kind of closeness feels different. Pick the one that feels most like you."
                  : momentType === "voice"
                  ? "A voice can hold what typed words cannot. Record a private little capsule just for them."
                  : "Don’t search for perfect. Write the way you’d speak if they were right beside you."}
              </p>

              {/* FLOWER BUILDER */}
              {momentType === "flowers" && (
                <div className="experience-builder">
                  <span className="creator-field-label">Choose the blooms</span>
                  <div className="flower-options">
                    {flowerVarieties.map((option) => (
                      <button
                        className={selectedFlower.name === option.name ? "is-selected" : ""}
                        key={option.name}
                        onClick={() => setSelectedFlower(option)}
                        type="button"
                      >
                        <i className={`mini-bloom bloom-${option.tone}`} />
                        <span>
                          <strong>{option.name}</strong>
                          <small>{option.note}</small>
                        </span>
                        <b>{option.price > 0 ? `◉ ${option.price}` : "Free"}</b>
                      </button>
                    ))}
                  </div>

                  <span className="creator-field-label experience-label">Choose the vessel</span>
                  <div className="vessel-options">
                    {[
                      ["Artisan Parchment Wrap", "Hand-tied, soft and romantic", "Included"],
                      ["Fluted Crystal Vase", "Keepsake crystal, lit from within", "◉ 15"],
                    ].map(([name, note, price]) => (
                      <button
                        className={selectedVessel === name ? "is-selected" : ""}
                        key={name}
                        onClick={() => setSelectedVessel(name)}
                        type="button"
                      >
                        <i className={name.startsWith("Fluted") ? "vessel-crystal" : "vessel-wrap"} />
                        <span>
                          <strong>{name}</strong>
                          <small>{note}</small>
                        </span>
                        <b>{price}</b>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* HUG BUILDER */}
              {momentType === "hug" && (
                <div className="experience-builder">
                  <span className="creator-field-label">Choose the intimacy</span>
                  <div className="hug-options">
                    {hugStyles.map(([name, note], index) => (
                      <button
                        className={selectedHugStyle === name ? "is-selected" : ""}
                        key={name}
                        onClick={() => setSelectedHugStyle(name)}
                        type="button"
                      >
                        <span>0{index + 1}</span>
                        <div>
                          <strong>{name}</strong>
                          <small>{note}</small>
                        </div>
                        <i />
                      </button>
                    ))}
                  </div>
                  <button
                    className={`heartbeat-preview cursor-pointer ${feelingHeartbeat ? "is-held" : ""}`}
                    onMouseDown={() => setFeelingHeartbeat(true)}
                    onMouseLeave={() => setFeelingHeartbeat(false)}
                    onMouseUp={() => setFeelingHeartbeat(false)}
                    onTouchEnd={() => setFeelingHeartbeat(false)}
                    onTouchStart={() => setFeelingHeartbeat(true)}
                    type="button"
                  >
                    <i>
                      <span />
                    </i>
                    <span>
                      <strong>
                        {feelingHeartbeat ? "You’re holding them close" : "Hold to feel heartbeat warmth"}
                      </strong>
                      <small>A private haptic preview of their moment</small>
                    </span>
                  </button>
                </div>
              )}

              {/* VOICE BUILDER */}
              {(momentType === "voice" || momentType === "letter") && (
                <div className="experience-builder">
                  <span className="creator-field-label">Voice Recording Capsule</span>
                  <VoiceNoteWidget onAudioChange={(url) => setVoiceNoteUrl(url)} />
                  <p className="voice-privacy">
                    <CreatorIcon name="lock" size={14} /> Encrypted and heard only by {recipient || "your recipient"}.
                  </p>
                </div>
              )}

              {/* MESSAGE FORM */}
              <div className="creator-form creator-message-form">
                <label>
                  <span>A title for this feeling</span>
                  <input onChange={(event) => setTitle(event.target.value)} type="text" value={title} />
                </label>
                <label className="message-note-field">
                  <span>Your message</span>
                  <textarea
                    maxLength={900}
                    onChange={(event) => setMessage(event.target.value)}
                    rows={8}
                    value={message}
                  />
                  <small>{message.length} / 900</small>
                </label>
                <button className="writing-prompt" onClick={cyclePrompt} type="button">
                  <CreatorIcon name="spark" size={17} />
                  <span>
                    <strong>Need a gentle spark?</strong> Tap to cycle romantic suggestions…
                  </span>
                  <CreatorIcon name="arrow" size={15} />
                </button>
                <label>
                  <span>Sign it your way</span>
                  <input onChange={(event) => setSignoff(event.target.value)} type="text" value={signoff} />
                </label>
              </div>
            </div>
          )}

          {/* STEP 3: ATMOSPHERE */}
          {step === 3 && (
            <div className="creator-step">
              <p className="eyebrow">Set the atmosphere</p>
              <h1>
                How should it<br />
                feel to open?
              </h1>
              <p className="creator-intro">
                Choose a world for your words, then add a little ceremony to the reveal.
              </p>
              <div className="creator-style-section">
                <span className="creator-field-label">Color story</span>
                <div className="theme-options">
                  {(
                    [
                      ["ivory", "Warm ivory", "Quiet & timeless"],
                      ["blush", "Soft blush", "Tender & dreamy"],
                      ["midnight", "After dark", "Intimate & cinematic"],
                    ] as const
                  ).map(([value, label, note]) => (
                    <button
                      className={`${theme === value ? "is-selected" : ""} theme-${value}`}
                      key={value}
                      onClick={() => setTheme(value)}
                      type="button"
                    >
                      <i />
                      <span>
                        <strong>{label}</strong>
                        <small>{note}</small>
                      </span>
                      <b>{theme === value ? <CreatorIcon name="check" size={12} /> : null}</b>
                    </button>
                  ))}
                </div>
              </div>
              <div className="creator-style-section">
                <span className="creator-field-label">The opening moment</span>
                <div className="opening-options">
                  {["A sealed envelope", "A soft fade", "Petals unfolding"].map((option) => (
                    <button
                      className={opening === option ? "is-selected" : ""}
                      key={option}
                      onClick={() => setOpening(option)}
                      type="button"
                    >
                      <span>{option}</span>
                      <i />
                    </button>
                  ))}
                </div>
              </div>
              <button
                className={`music-toggle ${music ? "is-on" : ""}`}
                onClick={() => setMusic((current) => !current)}
                type="button"
              >
                <span>
                  <CreatorIcon name="music" />
                  <i>
                    <strong>A little music</strong>
                    <small>“Clair de lune” · soft piano</small>
                  </i>
                </span>
                <b>
                  <i />
                </b>
              </button>
            </div>
          )}

          {/* STEP 4: SEND */}
          {step === 4 && (
            <div className="creator-step">
              <p className="eyebrow">One last look</p>
              <h1>
                Ready when<br />
                your heart is.
              </h1>
              <p className="creator-intro">
                Your moment is private and saved. Choose how you’d like it to find its way to{" "}
                {recipient || "them"}.
              </p>
              <div className="delivery-options">
                {[
                  ["Send a private link", "Share it anywhere, whenever you’re ready."],
                  ["Send it for me", "We’ll deliver a beautiful invitation by email."],
                  ["Save for a special day", "Choose a date and let anticipation do the rest."],
                ].map(([label, note], index) => (
                  <button
                    className={delivery === label ? "is-selected" : ""}
                    key={label}
                    onClick={() => setDelivery(label)}
                    type="button"
                  >
                    <span>{index === 0 ? "01" : index === 1 ? "02" : "03"}</span>
                    <div>
                      <strong>{label}</strong>
                      <small>{note}</small>
                    </div>
                    <i />
                  </button>
                ))}
              </div>
              <div className="creator-summary">
                <div>
                  <span>For</span>
                  <strong>{recipient || "Someone special"}</strong>
                </div>
                <div>
                  <span>Moment</span>
                  <strong>{selectedMoment.title}</strong>
                </div>
                <div>
                  <span>Cost</span>
                  <strong className="text-[#9f3341]">{currentCoinCost > 0 ? `◉ ${currentCoinCost} Coins` : "Included"}</strong>
                </div>
              </div>
            </div>
          )}

          {/* FOOTER ACTIONS */}
          <footer className="creator-footer">
            <button className="creator-back" disabled={step === 0} onClick={() => goToStep(step - 1)} type="button">
              <CreatorIcon name="back" size={16} /> Back
            </button>
            {step < steps.length - 1 ? (
              <button
                className="primary-button primary-button-large"
                onClick={() => goToStep(step + 1)}
                type="button"
              >
                {step === 0 ? "Begin this moment" : "Continue"} <CreatorIcon name="arrow" size={16} />
              </button>
            ) : (
              <button
                className="primary-button primary-button-large creator-finish cursor-pointer"
                onClick={handleFinalizeMoment}
                type="button"
              >
                {coins < currentCoinCost ? `Unlock with ${currentCoinCost} Coins` : "Create this moment"}{" "}
                <CreatorIcon name="spark" size={16} />
              </button>
            )}
          </footer>
        </section>

        {/* RIGHT PANEL: FIGMA LIVE PREVIEW STAGE + REALISTIC 3D TOUCH */}
        <aside className={`creator-preview theme-${theme}`}>
          <div className="preview-heading">
            <span>
              <i /> Live preview
            </span>
            <small>
              {relationship} · {occasion}
            </small>
          </div>
          <div className="preview-stage flex flex-col items-center justify-center relative">
            <div className="preview-glow" />
            <div className="preview-botanical preview-botanical-left" />
            <div className="preview-botanical preview-botanical-right" />

            <article className="preview-paper relative z-10 w-full max-w-[430px]">
              <div className="preview-paper-top">
                <span>For {recipient || "you"}</span>
                <CreatorIcon name={selectedMoment.icon} size={18} />
              </div>
              <div className="preview-rule" />

              {/* REALISTIC 3D FLOWER ENGINE (Replaces Figma dummy CSS) */}
              {momentType === "flowers" && (
                <div className="w-full h-48 my-2 relative">
                  <Realistic3DFlowerCanvas
                    variety={selectedFlower.id}
                    vessel={selectedVessel.startsWith("Fluted") ? "glass-vase" : "wrap"}
                    bloomProgress={1}
                    interactive={false}
                  />
                </div>
              )}

              {/* REALISTIC 3D HUG ENGINE */}
              {momentType === "hug" && (
                <div className="w-full h-44 my-2 relative">
                  <Realistic3DHugCanvas
                    style={activeHugObj[2]}
                    recipientName={recipient}
                    senderName="You"
                    interactive={false}
                  />
                </div>
              )}

              {/* VOICE CAPSULE MINI PREVIEW */}
              {momentType === "voice" && (
                <div className="preview-voice">
                  <button type="button">▶</button>
                  <div>
                    {Array.from({ length: 18 }).map((_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                  <time>{voiceNoteUrl ? "0:42" : "0:00"}</time>
                </div>
              )}

              <p className="preview-overline">
                {momentType === "flowers"
                  ? `${selectedFlower.name} · ${selectedVessel}`
                  : momentType === "hug"
                  ? selectedHugStyle
                  : selectedMoment.title}
              </p>
              <h2>{title || "Something I’ve been meaning to tell you"}</h2>
              <p className="preview-message">{message || "Your words will appear here, just as you write them."}</p>
              <p className="preview-signoff">{signoff || "With love"}</p>
              <span className="preview-page-number">01 / 01</span>
            </article>
          </div>
          <p className="preview-hint">
            <CreatorIcon name="eye" size={14} /> This is how {recipient || "they"} will see it
          </p>
        </aside>
      </div>

      {/* FIGMA COIN STORE MODAL */}
      {coinStoreOpen && (
        <div className="coin-modal-backdrop" onMouseDown={() => setCoinStoreOpen(false)}>
          <section
            aria-labelledby="creator-coin-store-title"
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
              <CreatorIcon name="close" />
            </button>
            <p className="eyebrow">The experience coin store</p>
            <h2 id="creator-coin-store-title">
              Keep a little wonder<br />
              in your pocket.
            </h2>
            <p className="coin-modal-intro">
              Coins unlock premium blooms, vessels, and intimate details. One-time purchases only, always yours to use.
            </p>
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
    </main>
  );
}
