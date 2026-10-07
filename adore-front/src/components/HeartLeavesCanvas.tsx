"use client";

import { useEffect, useRef } from "react";

interface LeafNode {
  // Coordinates relative to 0..1 bounding box of canopy
  relX: number;
  relY: number;
  size: number;
  baseAngle: number;
  currentAngle: number;
  angularVel: number;
  color: string;
  opacity: number;
}

interface FallingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  angularVel: number;
  flip: number;
  flipSpeed: number;
  color: string;
  opacity: number;
}

const PALETTE = [
  "#8C2635", // Deep Bordeaux
  "#9F3341", // Rich Crimson
  "#B54B5B", // Rose wine
  "#C58591", // Soft dusty rose
  "#D99B9B", // Blush petal
  "#C5A059", // Antique gold leaf
];

export default function HeartLeavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // ==============================================================
    // GENERATE LUSH LEAF CLUSTERS ALONG THE TREE BRANCH CANOPY
    // ==============================================================
    const leaves: LeafNode[] = [];
    const branchPoints = [
      // High canopy arch (stretching across the upper sky)
      { x: 0.03, y: 0.16 }, { x: 0.07, y: 0.13 }, { x: 0.12, y: 0.09 },
      { x: 0.17, y: 0.06 }, { x: 0.23, y: 0.04 }, { x: 0.29, y: 0.03 },
      { x: 0.36, y: 0.03 }, { x: 0.43, y: 0.03 }, { x: 0.50, y: 0.04 },
      { x: 0.58, y: 0.06 }, { x: 0.66, y: 0.08 }, { x: 0.74, y: 0.12 },
      { x: 0.82, y: 0.16 },

      // High secondary twigs & canopy crown
      { x: 0.10, y: 0.04 }, { x: 0.19, y: 0.02 }, { x: 0.28, y: 0.01 },
      { x: 0.38, y: 0.02 }, { x: 0.48, y: 0.02 }, { x: 0.62, y: 0.03 },
      { x: 0.72, y: 0.05 }, { x: 0.84, y: 0.08 },

      // Mid canopy boughs (full, rich body of the foliage)
      { x: 0.05, y: 0.26 }, { x: 0.11, y: 0.22 }, { x: 0.18, y: 0.18 },
      { x: 0.26, y: 0.15 }, { x: 0.34, y: 0.13 }, { x: 0.42, y: 0.13 },
      { x: 0.51, y: 0.14 }, { x: 0.60, y: 0.16 }, { x: 0.69, y: 0.19 },
      { x: 0.78, y: 0.22 }, { x: 0.85, y: 0.25 },

      // Mid-lower cascading twigs
      { x: 0.08, y: 0.34 }, { x: 0.15, y: 0.30 }, { x: 0.23, y: 0.26 },
      { x: 0.32, y: 0.22 }, { x: 0.42, y: 0.20 }, { x: 0.52, y: 0.22 },
      { x: 0.63, y: 0.25 }, { x: 0.73, y: 0.28 },

      // Lower canopy drape
      { x: 0.12, y: 0.42 }, { x: 0.20, y: 0.38 }, { x: 0.29, y: 0.33 },
      { x: 0.38, y: 0.30 }, { x: 0.48, y: 0.29 }, { x: 0.58, y: 0.31 },
      { x: 0.68, y: 0.34 }, { x: 0.76, y: 0.36 },

      // Hanging delicate tips
      { x: 0.16, y: 0.48 }, { x: 0.25, y: 0.44 }, { x: 0.35, y: 0.39 },
      { x: 0.45, y: 0.36 },

      // Right tree crown balance & trunk junction
      { x: 0.88, y: 0.12 }, { x: 0.93, y: 0.08 }, { x: 0.97, y: 0.06 },
      { x: 0.89, y: 0.20 }, { x: 0.94, y: 0.16 }, { x: 0.87, y: 0.30 },
    ];

    branchPoints.forEach((pt) => {
      // 4 to 7 lush leaves per cluster point
      const count = 4 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        const spreadX = (Math.random() - 0.5) * 0.065;
        const spreadY = (Math.random() - 0.5) * 0.055;
        const baseAngle = (Math.random() - 0.5) * Math.PI * 0.85;
        leaves.push({
          relX: Math.max(0.01, Math.min(0.99, pt.x + spreadX)),
          relY: Math.max(0.02, Math.min(0.56, pt.y + spreadY)),
          size: 6 + Math.random() * 8,
          baseAngle,
          currentAngle: baseAngle,
          angularVel: 0,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          opacity: 0.72 + Math.random() * 0.28,
        });
      }
    });

    // ==============================================================
    // FALLING PETALS POOL (Enhanced capacity & flow)
    // ==============================================================
    const fallingPetals: FallingPetal[] = [];

    const spawnFallingPetal = (originX?: number, originY?: number) => {
      if (fallingPetals.length > 48) return; // limit active petals
      const x = originX ?? width * (0.08 + Math.random() * 0.78);
      const y = originY ?? height * (0.02 + Math.random() * 0.28);
      fallingPetals.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.7 - 0.35, // gentle romantic drift
        vy: 0.7 + Math.random() * 1.2,          // gentle gravity
        size: 5 + Math.random() * 6.5,
        angle: Math.random() * Math.PI * 2,
        angularVel: (Math.random() - 0.5) * 0.06,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.03 + Math.random() * 0.05,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        opacity: 0.88,
      });
    };

    // Spawn 12 initial falling petals across the scene
    for (let i = 0; i < 12; i++) {
      spawnFallingPetal(
        width * (0.08 + Math.random() * 0.8),
        height * (0.05 + Math.random() * 0.85)
      );
    }

    // ==============================================================
    // MOUSE PROXIMITY INTERACTION
    // ==============================================================
    let mouseX = -9999;
    let mouseY = -9999;
    let lastSpawnTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // When cursor moves through the canopy, rustle leaves and drop a petal
      const now = performance.now();
      if (now - lastSpawnTime > 250) {
        leaves.forEach((leaf) => {
          const lx = leaf.relX * width;
          const ly = leaf.relY * height;
          const dx = mouseX - lx;
          const dy = mouseY - ly;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 65) {
            leaf.angularVel += (Math.random() - 0.5) * 0.45;
            if (Math.random() < 0.2) {
              spawnFallingPetal(lx, ly);
              lastSpawnTime = now;
            }
          }
        });
      }
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // ==============================================================
    // DRAW HEART HELPER
    // ==============================================================
    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      angle: number,
      scaleX: number = 1
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(angle);
      context.scale(scaleX, 1);

      context.beginPath();
      const topCurveHeight = size * 0.3;
      context.moveTo(0, topCurveHeight);
      // top left curve
      context.bezierCurveTo(
        -size / 2,
        -size / 2,
        -size,
        topCurveHeight / 3,
        0,
        size
      );
      // top right curve
      context.bezierCurveTo(
        size,
        topCurveHeight / 3,
        size / 2,
        -size / 2,
        0,
        topCurveHeight
      );
      context.closePath();
      context.fill();
      context.restore();
    };

    // ==============================================================
    // ANIMATION LOOP (60-120 FPS)
    // ==============================================================
    let lastAmbientSpawn = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Periodic ambient petal fall (every 2.5s)
      if (time - lastAmbientSpawn > 2500) {
        spawnFallingPetal();
        lastAmbientSpawn = time;
      }

      // 1. Render & Update Attached Canopy Leaves
      leaves.forEach((leaf) => {
        const lx = leaf.relX * width;
        const ly = leaf.relY * height;

        // Proximity impulse
        const dx = mouseX - lx;
        const dy = mouseY - ly;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          const force = (1 - dist / 80) * 0.15;
          leaf.angularVel += dx > 0 ? -force : force;
        }

        // Ambient gentle breeze oscillation
        const ambientBreeze = Math.sin(time * 0.002 + leaf.relX * 10) * 0.08;

        // Spring damping towards baseAngle
        const targetAngle = leaf.baseAngle + ambientBreeze;
        const displacement = targetAngle - leaf.currentAngle;
        leaf.angularVel += displacement * 0.08;
        leaf.angularVel *= 0.88; // damping friction
        leaf.currentAngle += leaf.angularVel;

        ctx.fillStyle = leaf.color;
        ctx.globalAlpha = leaf.opacity;
        drawHeart(ctx, lx, ly, leaf.size, leaf.currentAngle);
      });

      // 2. Render & Update Falling Petals
      for (let i = fallingPetals.length - 1; i >= 0; i--) {
        const p = fallingPetals[i];
        p.x += p.vx + Math.sin(time * 0.0025 + p.y * 0.02) * 0.4;
        p.y += p.vy;
        p.angle += p.angularVel;
        p.flip += p.flipSpeed;

        const scaleX = Math.cos(p.flip); // 3D tumbling effect

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        drawHeart(ctx, p.x, p.y, p.size, p.angle, scaleX);

        // Fade out as it nears bottom
        if (p.y > height - 60) {
          p.opacity -= 0.015;
        }

        // Remove if off-screen or faded
        if (p.y > height + 20 || p.opacity <= 0) {
          fallingPetals.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
    />
  );
}
