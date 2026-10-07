"use client";

import { useState } from "react";
import AdoreLogoMark from "@/components/AdoreLogoMark";

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg aria-hidden="true" fill={filled ? "currentColor" : "none"} height="16" viewBox="0 0 20 20" width="16">
      <path
        d="M10 17.1S2.8 13.1 2.8 7.45A3.82 3.82 0 0 1 10 5.67a3.82 3.82 0 0 1 7.2 1.78C17.2 13.1 10 17.1 10 17.1Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoodleHeart({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 70 64">
      <path
        d="M35 58S7 42 7 21C7 4 29 2 35 17 41 2 63 4 63 21c0 21-28 37-28 37Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 19c2-7 8-10 14-8" stroke="currentColor" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

interface HeroStationeryCardProps {
  recipient?: string;
  sender?: string;
}

export default function HeroStationeryCard({
  recipient = "Nora",
  sender = "A.",
}: HeroStationeryCardProps) {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <div className="relative mx-auto h-[500px] w-full max-w-[570px] sm:h-[570px] select-none">
      {/* Floating Tape Notes */}
      <div className="floating-love-note note-one">you feel like home</div>
      <div className="floating-love-note note-two">keep this, always</div>
      <DoodleHeart className="hero-doodle-heart" />

      {/* Layer 1: Rose Shadow Card (Tilted Left) */}
      <div className="letter-shadow-card absolute left-[2%] top-[10%] h-[78%] w-[86%] rotate-[-7deg]" />

      {/* Layer 2: Stone Back Card (Tilted Right) */}
      <div className="letter-back-card absolute right-[1%] top-[4%] h-[83%] w-[87%] rotate-[6deg]">
        <span>for {recipient || "Nora"}</span>
      </div>

      {/* Layer 3: Main Authentic Letter Sheet (Blurred when closed) */}
      <button
        aria-label={letterOpen ? "Close the letter" : "Open the letter"}
        className={`hero-letter ${letterOpen ? "is-open" : ""}`}
        onClick={() => setLetterOpen(!letterOpen)}
        type="button"
      >
        <div className="letter-corner">With love</div>
        <div className="letter-flourish" />
        <div className="letter-copy">
          <p>My dearest {recipient || "Nora"},</p>
          <h2>You make the ordinary feel extraordinary.</h2>
          <p className="letter-body">
            I wanted to give you something more than a message. Something you could keep, return to, and feel.
          </p>
          <div className="letter-signoff">Always, {sender || "A."}</div>
        </div>
        <span className="open-prompt">
          <span className="wax-seal">
            <AdoreLogoMark size={22} variant="cream" />
          </span>
          <span>{letterOpen ? "Close letter" : "Tap to open"}</span>
        </span>
      </button>

      {/* Bottom Editorial Caption */}
      <p className="absolute bottom-0 right-3 font-serif text-lg italic text-[#806c65] sm:right-7">
        A little corner of the internet, just for them.
      </p>
    </div>
  );
}
