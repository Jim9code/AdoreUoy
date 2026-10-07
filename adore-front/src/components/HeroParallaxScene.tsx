"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import LoveTreeAndCouple from "./LoveTreeAndCouple";
import HeartLeavesCanvas from "./HeartLeavesCanvas";
import { Heart } from "lucide-react";

interface HeroParallaxSceneProps {
  recipient: string;
  sender: string;
}

export default function HeroParallaxScene({ recipient, sender }: HeroParallaxSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);

  // Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for natural motion
  const springConfig = { damping: 25, stiffness: 100 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Layer parallax displacements
  const l1X = useTransform(smoothMouseX, [-1, 1], [-8, 8]);
  const l1Y = useTransform(smoothMouseY, [-1, 1], [-6, 6]);

  const l2X = useTransform(smoothMouseX, [-1, 1], [-16, 16]);
  const l2Y = useTransform(smoothMouseY, [-1, 1], [-12, 12]);

  const l3X = useTransform(smoothMouseX, [-1, 1], [-26, 26]);
  const l3Y = useTransform(smoothMouseY, [-1, 1], [-20, 20]);

  const l4X = useTransform(smoothMouseX, [-1, 1], [-36, 36]);
  const l4Y = useTransform(smoothMouseY, [-1, 1], [-28, 28]);

  // Scroll Parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scrollL1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const scrollL2 = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const scrollL3 = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const scrollL4 = useTransform(scrollYProgress, [0, 1], [0, 230]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[640px] sm:min-h-[720px] lg:min-h-[780px] xl:min-h-[840px] select-none flex items-end justify-start overflow-visible"
    >
      {/* ============================================================== */}
      {/* LAYER 1: DEEP BACKGROUND (WARM SUNSET HALO & HORIZON GLOW)     */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: l1X, y: l1Y, translateY: scrollL1 }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Soft sunset halo in the right area behind the lovers */}
        <div className="absolute right-[5%] sm:right-[15%] bottom-[15%] sm:bottom-[18%] w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-tr from-[#ED9B73]/35 via-[#E67E64]/25 to-transparent blur-3xl" />

      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 2: THE GRAND TREE & SEATED LOVERS (PROUDLY ON THE RIGHT) */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: l2X, y: l2Y, translateY: scrollL2 }}
        className="absolute inset-0 pointer-events-none z-10 flex items-end justify-end overflow-visible"
      >
        <div className="w-full h-full max-h-[840px]">
          <LoveTreeAndCouple />
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 3: TACTILE STATIONERY CARDS (NESTLED UNDER THE CANOPY)   */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: l3X, y: l3Y, translateY: scrollL3 }}
        className="relative z-20 w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[450px] mb-8 sm:mb-14 ml-0 sm:ml-4 lg:ml-2"
      >
        {/* Floating tape note */}
        <motion.div
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-5 right-2 sm:right-6 z-30 px-3.5 py-1.5 bg-[#FAF7F2] border border-[#E0D4C8] shadow-md rounded-sm text-xs font-serif italic text-[#8B3A4A] tracking-wider transform rotate-3"
        >
          you feel like home
        </motion.div>

        {/* Shadow Card 1 (Tilted Behind) */}
        <div className="absolute inset-0 bg-[#E8DDD4] rounded-2xl shadow-lg border border-[#D8C7BC] transform -rotate-6 scale-95 translate-y-3 pointer-events-none" />

        {/* Shadow Card 2 (Middle Paper Layer) */}
        <div className="absolute inset-0 bg-[#F2EAE0] rounded-2xl shadow-md border border-[#E0D5C9] transform rotate-3 scale-[0.98] translate-y-1 pointer-events-none">
          <div className="absolute top-3 right-6 text-[11px] font-serif italic text-[#9B8983]">
            Made for {recipient || "someone special"}
          </div>
        </div>

        {/* Main Interactive Letter Sheet */}
        <div className="relative bg-white rounded-2xl p-7 sm:p-9 shadow-2xl border border-[#EDE4D8] overflow-hidden">
          {/* Subtle inner framing line */}
          <div className="absolute inset-3 border border-[#F4EDE4] rounded-xl pointer-events-none" />

          <div className="relative z-10 space-y-5">
            {/* Header */}
            <div>
              <span className="font-serif italic text-[#9F3341] text-sm sm:text-base font-medium">
                With love
              </span>
              <div className="w-8 h-[1.5px] bg-[#9F3341]/40 mt-1" />
            </div>

            {/* Letter Body */}
            <div className="space-y-3 pt-1">
              <p className="text-xs font-medium tracking-wider text-[#6B5E59] font-sans">
                My dearest {recipient || "Nora"},
              </p>

              <h3 className="font-serif text-2xl sm:text-3xl leading-snug font-normal text-[#1A1616]">
                You make the ordinary feel extraordinary.
              </h3>

              <p className="text-xs sm:text-sm text-[#6B5E59] font-sans leading-relaxed">
                I wanted to give you something more than a message. Something you could keep, return to, and feel.
              </p>

              <div className="font-serif italic text-base sm:text-lg text-[#9F3341] pt-1">
                Always, {sender || "A."}
              </div>
            </div>

            {/* Wax Seal Toggle Button */}
            <div className="pt-4 border-t border-[#F5EFEB] flex items-center justify-between">
              <span className="text-[11px] font-serif italic text-[#8B7873]">
                {letterOpen ? "A sealed moment, opened." : "Waiting to be opened…"}
              </span>

              <button
                type="button"
                onClick={() => setLetterOpen(!letterOpen)}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF6F0] hover:bg-[#F2EAE0] border border-[#E5D7CB] transition-all duration-200 active:scale-95"
              >
                {/* 3D Wax Seal Badge */}
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#8C2635] via-[#9F3341] to-[#5B1924] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Heart className="w-3.5 h-3.5 fill-white text-white" />
                </div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#6B5E59] group-hover:text-[#1A1616]">
                  {letterOpen ? "Close letter" : "Tap to open"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Caption */}
        <p className="mt-4 text-center font-serif text-sm italic text-[#806C65]">
          A little corner of the internet, just for them.
        </p>
      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 4: FOREGROUND (HEART LEAVES CANOPY & FALLING PETALS)     */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: l4X, y: l4Y, translateY: scrollL4 }}
        className="absolute inset-0 pointer-events-none z-30"
      >
        <HeartLeavesCanvas />
      </motion.div>
    </div>
  );
}
