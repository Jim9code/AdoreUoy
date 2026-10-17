"use client";

import { motion, MotionValue } from "motion/react";

interface LowDriftingCloudsProps {
  scrollXLeft?: MotionValue<number>;
  scrollXMid?: MotionValue<number>;
  scrollXRight?: MotionValue<number>;
}

export default function LowDriftingClouds({
  scrollXLeft,
  scrollXMid,
  scrollXRight,
}: LowDriftingCloudsProps) {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
      {/* ============================================================== */}
      {/* CLOUD BANK 1: Left Horizon (Behind Headline & Left Landscape)  */}
      {/* Outer div: Driven horizontally on scroll (-520px)              */}
      {/* Inner div: Continuous lively ambient breeze drift              */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: scrollXLeft }}
        className="absolute left-[-5%] sm:left-[0%] bottom-[30%] sm:bottom-[34%] w-[680px] sm:w-[850px] h-[150px] sm:h-[195px] opacity-55"
      >
        <motion.div
          animate={{
            x: [-60, 60, -60],
            y: [-10, 10, -10],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        >
          <svg
            viewBox="0 0 880 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full filter blur-[1.5px]"
          >
            <path
              d="M 50 170 
                 Q 130 120, 240 135 
                 Q 330 80, 460 95 
                 Q 570 70, 680 115 
                 Q 780 95, 850 170 
                 L 850 210 L 50 210 Z"
              fill="url(#cloudLeftGradient)"
            />
            <defs>
              <linearGradient id="cloudLeftGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#F8E5D4" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F8E5D4" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>

      {/* ============================================================== */}
      {/* CLOUD BANK 2: Central Valley Cloud (Bridging Across Mountains) */}
      {/* Outer div: Driven horizontally on scroll (+480px)              */}
      {/* Inner div: Continuous lively ambient breeze drift              */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: scrollXMid }}
        className="absolute left-[26%] sm:left-[32%] bottom-[22%] sm:bottom-[26%] w-[760px] sm:w-[980px] h-[160px] sm:h-[205px] opacity-75"
      >
        <motion.div
          animate={{
            x: [75, -75, 75],
            y: [12, -12, 12],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        >
          <svg
            viewBox="0 0 940 190"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full filter blur-[1.5px]"
          >
            <path
              d="M 40 150 
                 Q 170 100, 290 115 
                 Q 400 60, 540 75 
                 Q 680 55, 780 110 
                 Q 860 90, 920 160 
                 L 920 190 L 40 190 Z"
              fill="url(#cloudMidGradient)"
            />
            <defs>
              <linearGradient id="cloudMidGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF4E6" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#F6E4D2" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#F6E4D2" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>

      {/* ============================================================== */}
      {/* CLOUD BANK 3: Sunset Horizon Whisps (Low near the golden sun)  */}
      {/* Outer div: Driven horizontally on scroll (-360px)              */}
      {/* Inner div: Continuous lively ambient breeze drift              */}
      {/* ============================================================== */}
      <motion.div
        style={{ x: scrollXRight }}
        className="absolute right-[-4%] sm:right-[4%] bottom-[16%] sm:bottom-[18%] w-[600px] sm:w-[760px] h-[140px] sm:h-[180px] opacity-70"
      >
        <motion.div
          animate={{
            x: [-55, 55, -55],
            y: [-8, 8, -8],
          }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        >
          <svg
            viewBox="0 0 720 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full filter blur-[1px]"
          >
            <path
              d="M 20 140 
                 Q 130 90, 250 105 
                 Q 360 50, 480 70 
                 Q 580 60, 700 140 
                 L 700 170 L 20 170 Z"
              fill="url(#cloudSunGradient)"
            />
            <defs>
              <linearGradient id="cloudSunGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFEAD4" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#F7DAC2" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#F7DAC2" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
