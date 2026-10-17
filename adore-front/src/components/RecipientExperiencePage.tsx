"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdoreLogoMark from "@/components/AdoreLogoMark";
import Realistic3DFlowerCanvas, { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";
import Realistic3DHugCanvas, { HugStyle } from "@/components/Realistic3DHugCanvas";

function RecipientIcon({ name }: { name: "arrow" | "heart" | "sound" }) {
  const paths = {
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    heart: <path d="M12 20S4 15.5 4 9a4.2 4.2 0 0 1 8-2 4.2 4.2 0 0 1 8 2c0 6.5-8 11-8 11Z" />,
    sound: (
      <>
        <path d="M5 10v4h3l4 4V6L8 10H5Z" />
        <path d="M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4">
        {paths[name]}
      </g>
    </svg>
  );
}

interface RecipientExperienceProps {
  recipientName?: string;
  senderName?: string;
  momentType?: "flowers" | "hug" | "letter" | "story";
  title?: string;
  message?: string;
  flowerVariety?: FlowerVariety;
  flowerVessel?: VesselType;
  hugStyle?: HugStyle;
  voiceNoteUrl?: string | null;
}

export default function RecipientExperiencePage({
  recipientName = "Nora",
  senderName = "Alex",
  momentType = "flowers",
  title = "The ordinary feels different with you",
  message = "I love the life we’re making in all the quiet, ordinary moments. The sleepy mornings, the long walks, the way you always know when I need a little more kindness. You make being known feel like the safest place in the world.",
  flowerVariety = "peony",
  flowerVessel = "glass-vase",
  hugStyle = "tender",
  voiceNoteUrl = null,
}: RecipientExperienceProps) {
  const router = useRouter();
  const displayName = recipientName.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  const moments = [
    { label: "A bouquet for you", note: "Something beautiful should stay beautiful." },
    { label: "A warm hug", note: "For the moments I wish I could be right there." },
    { label: "Listen close", note: "There are some things I wanted you to hear in my voice." },
  ];

  const [stage, setStage] = useState(momentType === "hug" ? 1 : momentType === "story" ? 2 : 0);
  const [opened, setOpened] = useState(false);
  const [saved, setSaved] = useState(false);
  const [holding, setHolding] = useState(false);
  const [playing, setPlaying] = useState(false);

  const handleSaveToGarden = () => {
    setSaved(true);
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("adore_garden_items") || "[]");
      existing.unshift({
        id: `received-${Date.now()}`,
        from: senderName,
        recipient: displayName,
        date: "Today",
        variety: flowerVariety,
        vessel: flowerVessel,
        title,
        message,
        meaning: "Preserved with love in your Living Garden",
        isSentByMe: false,
      });
      localStorage.setItem("adore_garden_items", JSON.stringify(existing));
    }
  };

  // STAGE 0: UNOPENED INTIMATE GATEWAY (FIGMA RECIPIENT INTRO)
  if (!opened) {
    return (
      <main className="recipient-intro">
        <div className="recipient-orbit recipient-orbit-one" />
        <div className="recipient-orbit recipient-orbit-two" />
        <Link className="wordmark recipient-wordmark inline-flex items-center gap-2" href="/">
          <AdoreLogoMark size={22} variant="bordeaux" priority />
          <span>
            Adore<span>Uoy</span><i>.</i>
          </span>
        </Link>
        <section>
          <p className="eyebrow">A private moment has found you</p>
          <h1>
            For {displayName},<br />
            <em>with all my love.</em>
          </h1>
          <p>{senderName} made something that could only belong to you.</p>
          <button className="recipient-open cursor-pointer" onClick={() => setOpened(true)} type="button">
            <span>
              <RecipientIcon name="heart" />
            </span>{" "}
            Open your moment <RecipientIcon name="arrow" />
          </button>
        </section>
        <p className="recipient-private">Made privately · Just for you</p>
      </main>
    );
  }

  // STAGE 1+: THE MULTI-SENSORY REVEAL (FIGMA CANVAS + 3D ENGINES)
  return (
    <main className={`recipient-experience recipient-stage-${stage}`}>
      <header>
        <Link className="wordmark inline-flex items-center gap-2" href="/">
          <AdoreLogoMark size={20} variant={stage === 1 ? "cream" : "bordeaux"} priority />
          <span>
            Adore<span>Uoy</span><i>.</i>
          </span>
        </Link>
        <p>
          Made for {displayName} <i /> by {senderName}
        </p>
        <button aria-label="Toggle sound" type="button">
          <RecipientIcon name="sound" />
        </button>
      </header>

      <section className="recipient-canvas">
        <div className="recipient-stage-copy">
          <p className="eyebrow">0{stage + 1} · {moments[stage].label}</p>
          <h1>
            {stage === 0 ? (
              <>These will never<br /><em>wilt on you.</em></>
            ) : stage === 1 ? (
              <>Close your eyes.<br /><em>I’m right here.</em></>
            ) : (
              <>A little piece<br /><em>of my voice.</em></>
            )}
          </h1>
          <p>{moments[stage].note}</p>
        </div>

        {/* STAGE 0: REALISTIC 3D FLOWER SCENE (Touches up Figma's flat CSS) */}
        {stage === 0 && (
          <div className="recipient-flower-scene" aria-label="A preserved botanical in a keepsake vessel">
            <div className="recipient-halo" />
            <div className="w-[360px] h-[450px] relative z-10 flex items-center justify-center">
              <Realistic3DFlowerCanvas
                variety={flowerVariety}
                vessel={flowerVessel}
                bloomProgress={1}
                interactive={true}
              />
            </div>
            <p>
              {flowerVariety.replace("-", " ")}<br />
              <span>preserved for you</span>
            </p>
          </div>
        )}

        {/* STAGE 1: REALISTIC VOLUMETRIC HUG SCENE */}
        {stage === 1 && (
          <div className={`recipient-hug-scene ${holding ? "is-holding" : ""}`}>
            <div className="recipient-halo" />
            <div className="w-[340px] h-[390px] relative z-10 flex items-center justify-center">
              <Realistic3DHugCanvas
                style={hugStyle}
                recipientName={displayName}
                senderName={senderName}
                interactive={true}
              />
            </div>
            <button
              onMouseDown={() => setHolding(true)}
              onMouseLeave={() => setHolding(false)}
              onMouseUp={() => setHolding(false)}
              onTouchEnd={() => setHolding(false)}
              onTouchStart={() => setHolding(true)}
              type="button"
              className="cursor-pointer"
            >
              <i>
                <span />
              </i>
              {holding ? "Holding you close. Breathing warmth." : "Press and hold to feel the hug"}
            </button>
          </div>
        )}

        {/* STAGE 2: VOICE NOTE CAPSULE */}
        {stage === 2 && (
          <div className="recipient-voice-scene">
            <div className="voice-capsule">
              <p>From {senderName} · just for you</p>
              <button
                onClick={() => setPlaying((current) => !current)}
                type="button"
                className="cursor-pointer"
              >
                {playing ? "Ⅱ" : "▶"}
              </button>
              <div className={playing ? "is-playing" : ""}>
                {Array.from({ length: 45 }).map((_, index) => (
                  <i key={index} />
                ))}
              </div>
              <time>{playing ? "0:18" : "0:00"} / 0:42</time>
            </div>
            <blockquote>“{message}”</blockquote>
          </div>
        )}
      </section>

      {/* FOOTER ACTIONS (LIVING GARDEN HOOK & RE-GIFTING) */}
      <footer className="recipient-footer">
        <div className="recipient-progress">
          {moments.map((moment, index) => (
            <button
              aria-label={`View ${moment.label}`}
              className={stage === index ? "is-active" : ""}
              key={moment.label}
              onClick={() => setStage(index)}
              type="button"
            >
              <span />
            </button>
          ))}
        </div>

        <div className="recipient-actions">
          <button
            className={`${saved ? "is-saved" : ""} cursor-pointer`}
            onClick={handleSaveToGarden}
            type="button"
          >
            {saved ? "✓ Saved to Your Living Garden" : "💐 Save to My Garden (Keep Forever)"}
          </button>
          <button
            onClick={() => router.push(`/create?type=flowers&for=${encodeURIComponent(senderName)}`)}
            type="button"
            className="cursor-pointer"
          >
            💌 Send Love Back <RecipientIcon name="arrow" />
          </button>
        </div>

        <button
          className="recipient-next cursor-pointer"
          disabled={stage === moments.length - 1}
          onClick={() => setStage((current) => Math.min(current + 1, moments.length - 1))}
          type="button"
        >
          Next moment <RecipientIcon name="arrow" />
        </button>
      </footer>
    </main>
  );
}
