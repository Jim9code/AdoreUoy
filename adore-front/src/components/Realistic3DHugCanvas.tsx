"use client";

import { useEffect, useRef, useState } from "react";

export type HugStyle = "tender" | "spicy" | "playful";

interface Realistic3DHugCanvasProps {
  style?: HugStyle;
  recipientName?: string;
  senderName?: string;
  interactive?: boolean;
  className?: string;
}

const HUG_CONFIGS: Record<
  HugStyle,
  {
    title: string;
    tagline: string;
    ambientBg: string;
    glowColor: string;
    coreColor: string;
    heartColor: string;
    pulseSpeed: number;
    intensityText: string;
  }
> = {
  tender: {
    title: "The Soul Hug",
    tagline: "For the days you just need to be held without saying a word.",
    ambientBg: "radial-gradient(circle at 50% 45%, #7a323c 0%, #3a151b 55%, #1f0b0e 100%)",
    glowColor: "rgba(235, 150, 130, 0.45)",
    coreColor: "#ffcfb0",
    heartColor: "#e65c6e",
    pulseSpeed: 3.2,
    intensityText: "Gentle breathing heartbeat",
  },
  spicy: {
    title: "Come Here Right Now",
    tagline: "Warning: This hug comes with heavy interest the next time I see you.",
    ambientBg: "radial-gradient(circle at 50% 45%, #601420 0%, #29080e 55%, #120306 100%)",
    glowColor: "rgba(255, 90, 110, 0.55)",
    coreColor: "#ff9ea8",
    heartColor: "#c21832",
    pulseSpeed: 2.1,
    intensityText: "Electric closeness",
  },
  playful: {
    title: "Aggressive Affection",
    tagline: "Incoming 100mph tackle squeeze. Resistance is futile.",
    ambientBg: "radial-gradient(circle at 50% 45%, #85433a 0%, #421e1a 55%, #220e0c 100%)",
    glowColor: "rgba(255, 180, 110, 0.5)",
    coreColor: "#ffe1b5",
    heartColor: "#e67347",
    pulseSpeed: 1.8,
    intensityText: "Bear hug tackle",
  },
};

export default function Realistic3DHugCanvas({
  style = "tender",
  recipientName = "you",
  senderName = "Alex",
  interactive = true,
  className = "",
}: Realistic3DHugCanvasProps) {
  const [isHolding, setIsHolding] = useState(false);
  const [warmthLevel, setWarmthLevel] = useState(0);
  const holdIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const config = HUG_CONFIGS[style];

  // Holding interaction logic
  const startHold = () => {
    if (!interactive) return;
    setIsHolding(true);
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);

    holdIntervalRef.current = setInterval(() => {
      setWarmthLevel((prev) => Math.min(100, prev + 3));
    }, 50);
  };

  const endHold = () => {
    if (!interactive) return;
    setIsHolding(false);
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);

    holdIntervalRef.current = setInterval(() => {
      setWarmthLevel((prev) => {
        if (prev <= 0) {
          if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
          return 0;
        }
        return Math.max(0, prev - 4);
      });
    }, 40);
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, []);

  const heartRate = Math.round(68 + (warmthLevel / 100) * 32);

  return (
    <div
      className={`relative w-full h-full min-h-[460px] flex flex-col items-center justify-between select-none overflow-hidden rounded-md transition-all duration-700 p-7 text-[#fff5ee] ${className}`}
      style={{ background: config.ambientBg }}
      onMouseDown={startHold}
      onMouseUp={endHold}
      onMouseLeave={endHold}
      onTouchStart={startHold}
      onTouchEnd={endHold}
    >
      {/* Background Volumetric Glow Halo */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-500 ease-out"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${config.glowColor} 0%, transparent 65%)`,
          transform: `scale(${1 + warmthLevel * 0.008})`,
          opacity: 0.7 + warmthLevel * 0.003,
        }}
      />

      {/* Rhythmic Breathing Halo Rings */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/10 pointer-events-none transition-transform duration-700 animate-ping"
        style={{
          animationDuration: `${Math.max(1.2, config.pulseSpeed - (warmthLevel / 100) * 1.5)}s`,
          borderColor: config.glowColor,
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/5 pointer-events-none animate-pulse"
        style={{ animationDuration: `${config.pulseSpeed}s` }}
      />

      {/* Header Info */}
      <div className="relative z-10 w-full flex items-center justify-between text-xs tracking-wider">
        <span className="font-mono text-[10px] text-[#e8b8b7] uppercase tracking-widest flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#e85a6a] animate-ping" />
          {config.intensityText}
        </span>
        <span className="font-mono text-[11px] bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-[#f7d4cf]">
          💓 {heartRate} BPM
        </span>
      </div>

      {/* Central 3D Sculptural Silhouette & Warmth Embrace Art */}
      <div className="relative z-10 flex flex-col items-center my-auto">
        <div
          className="relative transition-transform duration-300 ease-out flex items-center justify-center"
          style={{ transform: `scale(${1 + warmthLevel * 0.0025})` }}
        >
          {/* Sculpted Silhouette Light Core */}
          <div
            className="w-44 h-44 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl relative"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${config.coreColor} 0%, rgba(200, 70, 85, 0.4) 55%, transparent 75%)`,
              boxShadow: `0 0 ${40 + warmthLevel * 0.8}px ${config.glowColor}`,
            }}
          >
            {/* Cinematic 3D Sculptural Silhouette of Lovers Embracing */}
            <svg
              className="w-32 h-32 transition-transform duration-500 drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
              viewBox="0 0 160 160"
              fill="none"
              style={{
                transform: isHolding ? "scale(1.06) translateY(-2px)" : "scale(1)",
              }}
            >
              {/* Entwined Heads & Shoulders in Silhouette */}
              <circle cx="68" cy="48" r="18" fill="#1b080a" />
              <circle cx="92" cy="44" r="17" fill="#240c0f" />
              {/* Warm Rim Light on Head Contours */}
              <path
                d="M52 46 A18 18 0 0 1 76 32"
                stroke={config.coreColor}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M84 28 A17 17 0 0 1 108 42"
                stroke="#ffddc7"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Arms Wrapping in Tight Embrace */}
              <path
                d="M50 78 C42 98, 48 126, 74 134 C94 140, 114 128, 114 100"
                fill="#1b080a"
              />
              <path
                d="M112 76 C122 96, 116 126, 92 134 C72 140, 52 128, 52 100"
                fill="#240c0f"
              />
              {/* Backlight Contours */}
              <path
                d="M44 88 C40 108, 54 130, 80 134"
                stroke={config.coreColor}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d="M118 88 C122 108, 108 130, 82 134"
                stroke={config.coreColor}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* Heart Pulse Center */}
              <circle
                cx="80"
                cy="88"
                r={6 + (warmthLevel / 100) * 8}
                fill={config.heartColor}
                className="transition-all duration-150"
                style={{
                  filter: `drop-shadow(0 0 12px ${config.coreColor})`,
                }}
              />
            </svg>
          </div>
        </div>

        {/* Emotion Copy */}
        <h3 className="mt-6 font-serif text-2xl tracking-wide text-center text-[#fff0eb]">
          {config.title}
        </h3>
        <p className="mt-1.5 text-[11px] text-[#e8c8c2] text-center max-w-[280px] leading-relaxed">
          {config.tagline}
        </p>
      </div>

      {/* Interactive Hold Prompt Bar */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Warmth Meter Bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
          <div
            className="h-full transition-all duration-75 ease-out rounded-full"
            style={{
              width: `${Math.max(8, warmthLevel)}%`,
              background: `linear-gradient(to right, #e65c6e, ${config.coreColor})`,
              boxShadow: `0 0 10px ${config.coreColor}`,
            }}
          />
        </div>

        <button
          type="button"
          className={`w-full py-3 px-4 rounded-full font-medium text-xs tracking-wider transition-all duration-300 flex items-center justify-center gap-2 border shadow-lg ${
            isHolding
              ? "bg-[#fff2e8] text-[#3a151b] border-white scale-[1.02]"
              : "bg-white/15 text-[#fff0eb] hover:bg-white/25 border-white/25 active:scale-98"
          }`}
        >
          <span className="text-base">{isHolding ? "🔥" : "🫂"}</span>
          <span>
            {isHolding
              ? `Transmitting Warmth (${warmthLevel}%)…`
              : `Press & Hold to feel ${senderName}’s hug`}
          </span>
        </button>
        <span className="text-[10px] text-[#d9aba4] mt-2 tracking-wide">
          {isHolding ? "Don't let go... feeling closer" : "Haptic & warmth simulation"}
        </span>
      </div>
    </div>
  );
}
