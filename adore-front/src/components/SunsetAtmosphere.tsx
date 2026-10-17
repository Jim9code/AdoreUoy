"use client";

import { motion, MotionValue } from "motion/react";

// Ambient floating golden dust particles
const DUST_PARTICLES = [
  { id: 1, x: "18%", y: "22%", size: 3, delay: 0, duration: 6 },
  { id: 2, x: "32%", y: "45%", size: 2.5, delay: 1.2, duration: 7 },
  { id: 3, x: "48%", y: "18%", size: 3.5, delay: 0.5, duration: 8 },
  { id: 4, x: "62%", y: "35%", size: 2, delay: 2, duration: 6.5 },
  { id: 5, x: "75%", y: "28%", size: 4, delay: 1.5, duration: 7.5 },
  { id: 6, x: "82%", y: "48%", size: 2.5, delay: 0.8, duration: 9 },
  { id: 7, x: "88%", y: "20%", size: 3, delay: 2.5, duration: 8 },
  { id: 8, x: "55%", y: "58%", size: 2, delay: 1.8, duration: 6.8 },
  { id: 9, x: "68%", y: "65%", size: 3, delay: 3, duration: 7.2 },
  { id: 10, x: "40%", y: "70%", size: 2.5, delay: 0.4, duration: 8.5 },
];

interface SunsetAtmosphereProps {
  sunStyle?: {
    x?: MotionValue<number> | number;
    y?: MotionValue<number> | number;
    translateY?: MotionValue<number> | number;
    scale?: MotionValue<number> | number;
    opacity?: MotionValue<number> | number;
  };
}

export default function SunsetAtmosphere({ sunStyle }: SunsetAtmosphereProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* 1. Global Unified Sky Base: One seamless warm sunset wash spanning left to right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, #F9EDE2 0%, #F7E5D4 35%, #F4DEC9 70%, #F1D4BD 100%)",
        }}
      />

      {/* 2. Wide-Angle Atmospheric Sunset Glow: Bathing BOTH left and right in the same sunset light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 115% 90% at 55% 65%, rgba(255, 190, 135, 0.28) 0%, rgba(252, 205, 160, 0.2) 45%, rgba(248, 220, 185, 0.1) 80%, transparent 100%)",
        }}
      />

      {/* 3. Left-Side Sunset Ambient Warmth: Harmonizes the headline area with the sunset color palette */}
      <div
        className="absolute top-0 left-0 w-[60%] h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 45%, rgba(255, 195, 145, 0.22) 0%, rgba(250, 215, 175, 0.12) 55%, transparent 85%)",
        }}
      />

      {/* 4. Unified Horizon Warmth Band: Continuous soft golden peach band across the whole bottom */}
      <div className="absolute bottom-0 inset-x-0 h-[320px] bg-gradient-to-t from-[#FFA872]/20 via-[#F7A685]/12 to-transparent blur-2xl pointer-events-none" />

      {/* ============================================================== */}
      {/* 5-7. THE SINKING SUNSET SYSTEM (Parallax: Sinks quickly down)   */}
      {/* ============================================================== */}
      <motion.div
        style={sunStyle}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Rotating Crepuscular Sunbeams: Soft, elegant rays emanating from the sun */}
        <div className="absolute right-[8%] sm:right-[15%] bottom-[16%] sm:bottom-[17%] w-[850px] sm:w-[1200px] h-[850px] sm:h-[1200px] rounded-full pointer-events-none opacity-40">
          <div
            className="w-full h-full animate-[spin_160s_linear_infinite]"
            style={{
              background:
                "conic-gradient(from -45deg at 50% 50%, transparent 0deg, rgba(255,190,125,0.22) 15deg, transparent 32deg, rgba(255,215,150,0.25) 45deg, transparent 65deg, rgba(255,185,120,0.2) 80deg, transparent 105deg, rgba(255,225,160,0.22) 120deg, transparent 150deg, rgba(245,165,130,0.18) 175deg, transparent 210deg)",
              maskImage: "radial-gradient(circle at 50% 50%, black 20%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 20%, transparent 72%)",
            }}
          />
        </div>

        {/* Sun Corona: Focused, bright golden halo directly surrounding the sun disc */}
        <motion.div
          animate={{
            scale: [0.98, 1.06, 0.98],
            opacity: [0.8, 0.95, 0.8],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] sm:right-[15.5%] bottom-[19%] sm:bottom-[17.5%] w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-radial from-[#FFB866]/50 via-[#FF9254]/25 to-transparent blur-xl pointer-events-none"
        />

        {/* Luminous, Radiant Sun Disc (Popping with brilliant white-gold & warm amber) */}
        <motion.div
          animate={{
            scale: [1, 1.03, 1],
            boxShadow: [
              "0 0 35px rgba(255,240,190,0.95), 0 0 70px rgba(255,170,80,0.85), 0 0 120px rgba(255,120,50,0.55), 0 0 180px rgba(240,85,45,0.35)",
              "0 0 45px rgba(255,250,210,1), 0 0 85px rgba(255,185,95,0.9), 0 0 145px rgba(255,130,60,0.65), 0 0 210px rgba(245,95,50,0.4)",
              "0 0 35px rgba(255,240,190,0.95), 0 0 70px rgba(255,170,80,0.85), 0 0 120px rgba(255,120,50,0.55), 0 0 180px rgba(240,85,45,0.35)",
            ],
          }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[12%] sm:right-[17.5%] bottom-[22%] sm:bottom-[20.5%] w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-white/80 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 45% 42%, #FFFFFF 0%, #FFF5E2 22%, #FFD48E 48%, #FFA454 78%, #F26E32 100%)",
          }}
        >
          {/* Inner brilliant specular hot-spot */}
          <div className="absolute inset-2 rounded-full bg-radial from-white/90 via-white/30 to-transparent blur-[2px]" />
        </motion.div>
      </motion.div>

      {/* 8. Ambient Floating Golden Dust Particles across the whole sky */}
      {DUST_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{
            y: [-12, 12, -12],
            x: [-6, 6, -6],
            opacity: [0.35, 0.95, 0.35],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute rounded-full bg-[#FFF0D0] shadow-[0_0_10px_rgba(255,200,120,0.9)] pointer-events-none"
        />
      ))}
    </div>
  );
}
