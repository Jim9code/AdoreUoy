"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

export interface MemoryItem {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export const MEMORIES: MemoryItem[] = [
  {
    id: "asian-laugh",
    src: "/memories/memory-asian-laugh.jpg",
    caption: "for the jokes only the two of you understand",
    alt: "A couple laughing together with genuine joy",
  },
  {
    id: "black-tenderness",
    src: "/memories/memory-black-tenderness.jpg",
    caption: "for the quiet moments when no words are needed",
    alt: "A tender, gentle embrace in warm natural light",
  },
  {
    id: "sunlit-field",
    src: "https://images.unsplash.com/photo-1693129551108-c1e0ab10f10e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    caption: "for the love that makes you laugh louder",
    alt: "A joyful couple standing together in a sunlit field",
  },
  {
    id: "blanket-embrace",
    src: "/memories/memory-blanket-embrace.jpg",
    caption: "for cold mornings and warm foreheads",
    alt: "Two lovers wrapped intimately in a cozy blanket",
  },
  {
    id: "grass-intimacy",
    src: "/memories/memory-grass-intimacy.jpg",
    caption: "for the days that felt like summer lasted forever",
    alt: "A couple resting close together on a grassy hill",
  },
  {
    id: "interracial-sunset",
    src: "/memories/memory-interracial-sunset.jpg",
    caption: "for the love that makes distance feel small",
    alt: "A couple watching the glowing sunset together",
  },
  {
    id: "quiet-love",
    src: "https://images.unsplash.com/photo-1542301456267-bf7db60bb9cd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    caption: "for the quiet, everyday kind of love",
    alt: "A couple sharing a quiet moment together",
  },
  {
    id: "latino-giggle",
    src: "/memories/memory-latino-giggle.jpg",
    caption: "for the laughter that catches you by surprise",
    alt: "A burst of spontaneous laughter between partners",
  },
  {
    id: "south-asian-devotion",
    src: "/memories/memory-south-asian-devotion.jpg",
    caption: "for holding hands through every single chapter",
    alt: "A quiet moment of devotion and hand holding",
  },
  {
    id: "favorite-person",
    src: "https://images.unsplash.com/photo-1525206809752-65312b959c88?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    caption: "for your favorite person in the world",
    alt: "Two people lying close together and smiling",
  },
  {
    id: "tears-of-joy",
    src: "/memories/memory-tears-of-joy.jpg",
    caption: "for the tears of pure, overwhelming gratitude",
    alt: "An emotional moment filled with tears of happiness",
  },
];

// Repeat 3 times (33 items, divisible by 3) then clone for 100% seamless wrap-around loop
const BASE_TRIO_SET = [...MEMORIES, ...MEMORIES, ...MEMORIES];
const DISPLAY_ITEMS = [...BASE_TRIO_SET, ...BASE_TRIO_SET];

function DoodleHeart({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 70 64">
      <path
        d="M35 58S7 42 7 21C7 4 29 2 35 17 41 2 63 4 63 21c0 21-28 37-28 37Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      <path d="M13 19c2-7 8-10 14-8" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" opacity=".45" />
    </svg>
  );
}

export default function MemoryTrioCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<number>(0);
  const isPausedRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartPosRef = useRef<number>(0);

  const [isUserPaused, setIsUserPaused] = useState<boolean>(false);

  // Buttery consistent cruising speed (~58 pixels per second: steady, smooth, no pause, never rushed)
  const SPEED_PX_PER_SEC = 58;

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!isPausedRef.current && !isDraggingRef.current && trackRef.current) {
        posRef.current -= SPEED_PX_PER_SEC * dt;

        // Half width is the exact boundary of BASE_TRIO_SET
        const halfWidth = trackRef.current.scrollWidth / 2;
        if (halfWidth > 0) {
          if (posRef.current <= -halfWidth) {
            posRef.current += halfWidth;
          } else if (posRef.current > 0) {
            posRef.current -= halfWidth;
          }
        }

        trackRef.current.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.touches[0].clientX;
    dragStartPosRef.current = posRef.current;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const delta = e.touches[0].clientX - dragStartXRef.current;
    posRef.current = dragStartPosRef.current + delta;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth > 0) {
      if (posRef.current <= -halfWidth) posRef.current += halfWidth;
      else if (posRef.current > 0) posRef.current -= halfWidth;
    }

    trackRef.current.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const delta = e.clientX - dragStartXRef.current;
    posRef.current = dragStartPosRef.current + delta;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth > 0) {
      if (posRef.current <= -halfWidth) posRef.current += halfWidth;
      else if (posRef.current > 0) posRef.current -= halfWidth;
    }

    trackRef.current.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Nudge left / right with chevron buttons
  const nudge = (offset: number) => {
    if (!trackRef.current) return;
    posRef.current += offset;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth > 0) {
      if (posRef.current <= -halfWidth) posRef.current += halfWidth;
      else if (posRef.current > 0) posRef.current -= halfWidth;
    }
    trackRef.current.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
  };

  const togglePause = () => {
    const nextState = !isUserPaused;
    setIsUserPaused(nextState);
    isPausedRef.current = nextState;
  };

  return (
    <div
      className="relative w-full mt-8 sm:mt-12 select-none overflow-hidden"
      onMouseEnter={() => {
        if (!isUserPaused) isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (!isUserPaused) isPausedRef.current = false;
        if (isDraggingRef.current) handleMouseUp();
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Left and Right Feathered Edge Vignettes */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-30 bg-gradient-to-r from-[#f4f0e8] via-[#f4f0e8]/80 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-30 bg-gradient-to-l from-[#f4f0e8] via-[#f4f0e8]/80 to-transparent" />

      {/* Interactive Continuous Flow Track */}
      <div className="relative w-full h-[390px] xs:h-[420px] sm:h-[490px] md:h-[540px] flex items-center cursor-grab active:cursor-grabbing">
        <div
          ref={trackRef}
          className="flex flex-row items-center gap-5 sm:gap-7 md:gap-8 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {DISPLAY_ITEMS.map((item, idx) => {
            // Three-arrangement rhythmic styling:
            // rhythm 0 = Left tilt (-5.5°)
            // rhythm 1 = Center hero (+1.5°, elevated, taller, deeper shadow)
            // rhythm 2 = Right tilt (+6°)
            const rhythm = idx % 3;

            let rotation = "-rotate-[5.5deg]";
            let verticalOffset = "translate-y-5 sm:translate-y-7";
            let cardHeight = "h-[300px] xs:h-[330px] sm:h-[410px] md:h-[450px]";
            let cardWidth = "w-[210px] xs:w-[230px] sm:w-[285px] md:w-[315px]";
            let zIndex = "z-10";
            let shadow = "shadow-[0_16px_40px_rgba(73,42,38,0.14)]";

            if (rhythm === 1) {
              rotation = "rotate-[1.5deg]";
              verticalOffset = "translate-y-0";
              cardHeight = "h-[330px] xs:h-[360px] sm:h-[450px] md:h-[490px]";
              cardWidth = "w-[230px] xs:w-[250px] sm:w-[315px] md:w-[345px]";
              zIndex = "z-20";
              shadow = "shadow-[0_26px_60px_rgba(73,42,38,0.22)]";
            } else if (rhythm === 2) {
              rotation = "rotate-[6deg]";
              verticalOffset = "translate-y-6 sm:translate-y-8";
            }

            return (
              <figure
                key={`${item.id}-${idx}`}
                className={`flex-shrink-0 relative ${cardWidth} ${cardHeight} ${verticalOffset} ${rotation} ${zIndex} ${shadow} m-0 bg-[#fffaf3] border-[7px] sm:border-[10px] border-[#fffaf3] border-b-[38px] sm:border-b-[54px] rounded-[1px] transition-transform duration-300 hover:scale-[1.03]`}
              >
                <div className="relative w-full h-full overflow-hidden bg-[#e9e1d8]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                    className="block w-full h-full object-cover saturate-[0.88] sepia-[0.06] pointer-events-none"
                  />
                </div>

                {/* Polaroid Bottom Caption */}
                <figcaption className="absolute right-2 bottom-[-32px] sm:bottom-[-46px] left-2 text-center text-[#765f59] font-serif italic text-[10.5px] xs:text-[11.5px] sm:text-[13px] md:text-[14px] leading-tight select-none truncate px-1">
                  {item.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Floating Quick-Nudge Buttons (Desktop & Tablet) */}
        <button
          type="button"
          aria-label="Previous memory"
          onClick={() => nudge(320)}
          className="hidden sm:grid absolute left-5 z-40 w-11 h-11 place-items-center rounded-full bg-white/80 hover:bg-white text-[#5b1924] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 -translate-x-0.5" />
        </button>
        <button
          type="button"
          aria-label="Next memory"
          onClick={() => nudge(-320)}
          className="hidden sm:grid absolute right-5 z-40 w-11 h-11 place-items-center rounded-full bg-white/80 hover:bg-white text-[#5b1924] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5 translate-x-0.5" />
        </button>
      </div>

      {/* Bottom Flourish & Note Bar */}
      <div className="relative mt-3 sm:mt-6 px-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
        {/* Editorial Ceremony Note */}
        <div className="text-center sm:text-left">
          <p className="font-serif italic text-[#9d3744] text-xl sm:text-2xl md:text-[27px] leading-snug">
            Love deserves <br className="hidden sm:inline" />
            a little ceremony.
          </p>
        </div>

        {/* Live Motion Status & Gentle Controls */}
        <div className="flex items-center gap-3 bg-[#fffaf3]/80 backdrop-blur-sm border border-[#e4d8cf]/80 px-4 py-1.5 rounded-full shadow-xs">
          <button
            type="button"
            onClick={togglePause}
            className="flex items-center gap-2 text-xs text-[#765f59] hover:text-[#2a1c1b] transition-colors"
          >
            {isUserPaused ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current text-[#9d3744]" />
                <span>Resume flow</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 fill-current text-[#9d3744]" />
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9d3744] animate-pulse" />
                  Continuous flow
                </span>
              </>
            )}
          </button>
        </div>

        {/* Doodle Heart */}
        <div className="hidden sm:block">
          <DoodleHeart className="w-12 h-12 md:w-14 md:h-14 text-[#9d3744] -rotate-12 transition-transform duration-300 hover:scale-110" />
        </div>
      </div>
    </div>
  );
}
