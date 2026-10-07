"use client";

import { motion, MotionValue } from "motion/react";

interface MountainLayerProps {
  style?: {
    x?: MotionValue<number> | number;
    y?: MotionValue<number> | number;
    translateX?: MotionValue<number> | number;
    translateY?: MotionValue<number> | number;
  };
}

export function FarMountainPeaks({ style }: MountainLayerProps) {
  return (
    <motion.div
      style={style}
      className="absolute inset-x-0 bottom-0 h-[320px] sm:h-[400px] lg:h-[440px] pointer-events-none select-none overflow-hidden opacity-35"
    >
      <svg
        viewBox="0 0 1920 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="farPeaksGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E5CFC3" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#EFE0D6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FAF1E9" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="farValleyMist" cx="35%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7EE" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFF7EE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft, gentle far mountain peaks */}
        <path
          d="M 0 240 
             C 140 190, 260 165, 380 155 
             C 500 145, 600 195, 720 230 
             C 840 265, 960 215, 1100 190 
             C 1240 165, 1360 200, 1500 235 
             C 1640 270, 1800 215, 1920 245 
             L 1920 440 L 0 440 Z"
          fill="url(#farPeaksGrad)"
        />

        {/* Delicate, faint ridge accent */}
        <path
          d="M 380 155 Q 440 215, 500 280"
          stroke="#D4BAAC"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.18"
        />

        {/* Soft Valley Mist over peaks */}
        <rect x="0" y="140" width="1920" height="300" fill="url(#farValleyMist)" />
      </svg>
    </motion.div>
  );
}

export function MidMountainRidge({ style }: MountainLayerProps) {
  return (
    <motion.div
      style={style}
      className="absolute inset-x-0 bottom-0 h-[280px] sm:h-[350px] lg:h-[390px] pointer-events-none select-none overflow-hidden opacity-40"
    >
      <svg
        viewBox="0 0 1920 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="midRidgeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DEBEAF" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#E8D1C4" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#F5E5DC" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="foothillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D5AF9F" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#E2C5B7" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#F3E2D6" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Gentle Mid Mountain Ridge */}
        <path
          d="M 0 240 
             C 180 200, 320 175, 480 185 
             C 640 195, 760 245, 910 230 
             C 1060 215, 1200 175, 1360 185 
             C 1520 195, 1700 245, 1920 230 
             L 1920 390 L 0 390 Z"
          fill="url(#midRidgeGrad)"
        />

        {/* Whisper-soft Ridge Stroke */}
        <path
          d="M 0 240 C 180 200, 320 175, 480 185 C 640 195, 760 245, 910 230 C 1060 215, 1200 175, 1360 185 C 1520 195, 1700 245, 1920 230"
          stroke="#C8A596"
          strokeWidth="1"
          opacity="0.18"
        />

        {/* Near Foothills */}
        <path
          d="M 0 310 
             C 220 270, 440 280, 680 305 
             C 920 330, 1140 280, 1380 295 
             C 1620 310, 1780 280, 1920 290 
             L 1920 390 L 0 390 Z"
          fill="url(#foothillsGrad)"
        />
      </svg>
    </motion.div>
  );
}

export default function DistantMountainRidges({ style }: MountainLayerProps) {
  return (
    <>
      <FarMountainPeaks style={style} />
      <MidMountainRidge style={style} />
    </>
  );
}
