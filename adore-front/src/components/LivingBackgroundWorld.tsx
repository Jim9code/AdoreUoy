"use client";

import { useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import SunsetAtmosphere from "./SunsetAtmosphere";
import { FarMountainPeaks, MidMountainRidge } from "./DistantMountainRidges";
import LowDriftingClouds from "./LowDriftingClouds";
import LoveTreeAndCouple from "./LoveTreeAndCouple";
import HeartLeavesCanvas from "./HeartLeavesCanvas";

interface LivingBackgroundWorldProps {
  heroRef?: React.RefObject<HTMLDivElement | null>;
}

export default function LivingBackgroundWorld({ heroRef }: LivingBackgroundWorldProps) {
  // 1. Scroll-Linked Differential Parallax (Multi-Plane 3D Depth)
  const { scrollYProgress } = useScroll(
    heroRef
      ? {
          target: heroRef,
          offset: ["start start", "end start"],
        }
      : {}
  );

  // Vertical scroll speed offsets
  const scrollSky = useTransform(scrollYProgress, [0, 1], [0, 40]);

  // Sun Parallax: Sinks quickly down into the horizon as you scroll!
  const scrollSunY = useTransform(scrollYProgress, [0, 1], [0, 380]);
  const scrollSunScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const scrollSunOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.9, 0.35]);

  const scrollFarMountainsY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const scrollMidMountainsY = useTransform(scrollYProgress, [0, 1], [0, 175]);
  const scrollCloudsY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const scrollTreeAndCouple = useTransform(scrollYProgress, [0, 1], [0, 240]);
  const scrollLeaves = useTransform(scrollYProgress, [0, 1], [0, 320]);

  // Horizontal scroll drifts (Opposing cross-drifts creating stereoscopic depth)
  const scrollFarMountainsX = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const scrollMidMountainsX = useTransform(scrollYProgress, [0, 1], [0, -75]);

  // Substantially amplified horizontal cloud glides on scroll
  const scrollCloudLeftX = useTransform(scrollYProgress, [0, 1], [0, -520]);
  const scrollCloudMidX = useTransform(scrollYProgress, [0, 1], [0, 480]);
  const scrollCloudRightX = useTransform(scrollYProgress, [0, 1], [0, -360]);

  // Scene Opacity soft boundary
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.88, 1], [1, 0.95, 0]);

  // 2. Interactive Mouse Spring Parallax (Amplified 3D Depth on Hover)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 26, stiffness: 80 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Depth-separated mouse displacements
  const skyMouseX = useTransform(smoothMouseX, [-1, 1], [-10, 10]);
  const skyMouseY = useTransform(smoothMouseY, [-1, 1], [-7, 7]);

  const sunMouseX = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const sunMouseY = useTransform(smoothMouseY, [-1, 1], [-14, 14]);

  const farMountainMouseX = useTransform(smoothMouseX, [-1, 1], [-22, 22]);
  const farMountainMouseY = useTransform(smoothMouseY, [-1, 1], [-14, 14]);

  const midMountainMouseX = useTransform(smoothMouseX, [-1, 1], [-44, 44]);
  const midMountainMouseY = useTransform(smoothMouseY, [-1, 1], [-26, 26]);

  const cloudsMouseX = useTransform(smoothMouseX, [-1, 1], [-90, 90]);
  const cloudsMouseY = useTransform(smoothMouseY, [-1, 1], [-45, 45]);

  const treeMouseX = useTransform(smoothMouseX, [-1, 1], [-30, 30]);
  const treeMouseY = useTransform(smoothMouseY, [-1, 1], [-20, 20]);

  const leavesMouseX = useTransform(smoothMouseX, [-1, 1], [-48, 48]);
  const leavesMouseY = useTransform(smoothMouseY, [-1, 1], [-32, 32]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      {/* ============================================================== */}
      {/* LAYER 1: DEEP SKY & RAPIDLY SINKING SUNSET SYSTEM              */}
      {/* ============================================================== */}
      <motion.div
        style={{
          x: skyMouseX,
          y: skyMouseY,
          translateY: scrollSky,
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <SunsetAtmosphere
          sunStyle={{
            x: sunMouseX,
            y: sunMouseY,
            translateY: scrollSunY,
            scale: scrollSunScale,
            opacity: scrollSunOpacity,
          }}
        />
      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 2A: DEEPEST FAR MOUNTAIN PEAKS (Counter-drifts right +60)*/}
      {/* ============================================================== */}
      <FarMountainPeaks
        style={{
          x: farMountainMouseX,
          y: farMountainMouseY,
          translateX: scrollFarMountainsX,
          translateY: scrollFarMountainsY,
        }}
      />

      {/* ============================================================== */}
      {/* LAYER 2B: MID MOUNTAIN RIDGE & VALLEYS (Counter-drifts left-75)*/}
      {/* Slips past the far peaks creating true stereoscopic depth      */}
      {/* ============================================================== */}
      <MidMountainRidge
        style={{
          x: midMountainMouseX,
          y: midMountainMouseY,
          translateX: scrollMidMountainsX,
          translateY: scrollMidMountainsY,
        }}
      />

      {/* ============================================================== */}
      {/* LAYER 3: LOW DRIFTING CLOUDS (Dynamic horizontal sweep)        */}
      {/* Left cloud sweeps across -520px, mid cloud sweeps +480px       */}
      {/* ============================================================== */}
      <motion.div
        style={{
          x: cloudsMouseX,
          y: cloudsMouseY,
          translateY: scrollCloudsY,
        }}
        className="absolute inset-0 pointer-events-none"
      >
        <LowDriftingClouds
          scrollXLeft={scrollCloudLeftX}
          scrollXMid={scrollCloudMidX}
          scrollXRight={scrollCloudRightX}
        />
      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 4: THE GRAND LOVE TREE, SEATED LOVERS & GROUND WORDS     */}
      {/* ============================================================== */}
      <motion.div
        style={{
          x: treeMouseX,
          y: treeMouseY,
          translateY: scrollTreeAndCouple,
        }}
        className="absolute right-[-2vw] sm:right-[0vw] lg:right-[1vw] bottom-0 w-[95vw] sm:w-[78vw] lg:w-[62vw] max-w-[1050px] h-[82vh] sm:h-[88vh] max-h-[920px] flex items-end justify-end pointer-events-none z-10"
      >
        <LoveTreeAndCouple />
      </motion.div>

      {/* ============================================================== */}
      {/* LAYER 5: DENSE CANOPY LEAVES & TUMBLING 3D FOREGROUND PETALS   */}
      {/* ============================================================== */}
      <motion.div
        style={{
          x: leavesMouseX,
          y: leavesMouseY,
          translateY: scrollLeaves,
        }}
        className="absolute right-[-2vw] sm:right-[0vw] lg:right-[1vw] bottom-0 w-[95vw] sm:w-[78vw] lg:w-[62vw] max-w-[1050px] h-[82vh] sm:h-[88vh] max-h-[920px] pointer-events-none z-20"
      >
        <HeartLeavesCanvas />
      </motion.div>
    </motion.div>
  );
}
