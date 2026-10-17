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
      // 5 to 8 lush leaves per cluster point
      const count = 5 + Math.floor(Math.random() * 4);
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
    // FALLING PETALS POOL (Dramatically enhanced volume & flow)
    // ==============================================================
    const fallingPetals: FallingPetal[] = [];
    const MAX_PETALS = 140;

    const spawnFallingPetal = (originX?: number, originY?: number, isFlurry = false) => {
      if (fallingPetals.length >= MAX_PETALS) return;
      const x = originX ?? width * (0.05 + Math.random() * 0.85);
      const y = originY ?? height * (0.02 + Math.random() * 0.32);
      fallingPetals.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (isFlurry ? 1.6 : 0.9) - 0.35, // gentle drift towards couple
        vy: (isFlurry ? 1.2 : 0.85) + Math.random() * 1.5,        // romantic fluttering descent
        size: 5 + Math.random() * 7,
        angle: Math.random() * Math.PI * 2,
        angularVel: (Math.random() - 0.5) * (isFlurry ? 0.12 : 0.06),
        flip: Math.random() * Math.PI,
        flipSpeed: 0.03 + Math.random() * 0.06,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        opacity: 0.88 + Math.random() * 0.12,
      });
    };

    // Pre-populate 32 falling petals across the scene so it's instantly alive
    for (let i = 0; i < 32; i++) {
      spawnFallingPetal(
        width * (0.05 + Math.random() * 0.88),
        height * (0.05 + Math.random() * 0.85)
      );
    }

    // Flurry trigger helper (used on tree hover, click/tap, or mobile shake)
    const triggerFlurry = (count = 24) => {
      // Rustle all leaves with energy
      leaves.forEach((l) => {
        l.angularVel += (Math.random() - 0.5) * 0.85;
      });
      // Spawn falling petals from varied branches
      for (let i = 0; i < count; i++) {
        const randomLeaf = leaves[Math.floor(Math.random() * leaves.length)];
        if (randomLeaf) {
          spawnFallingPetal(
            randomLeaf.relX * width + (Math.random() - 0.5) * 30,
            randomLeaf.relY * height + Math.random() * 15,
            true
          );
        }
      }
    };

    // ==============================================================
    // TREE HOVER & CURSOR PROXIMITY INTERACTION
    // ==============================================================
    let mouseX = -9999;
    let mouseY = -9999;
    let lastHoverSpawnTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      const now = performance.now();

      // Check if cursor is hovering over the tree canopy/branches region
      const inCanopyArea =
        mouseY >= 0 &&
        mouseY < height * 0.65 &&
        mouseX >= width * 0.05 &&
        mouseX <= width * 0.98;

      if (inCanopyArea && now - lastHoverSpawnTime > 110) {
        // Rustle leaves near cursor
        leaves.forEach((leaf) => {
          const lx = leaf.relX * width;
          const ly = leaf.relY * height;
          const dx = mouseX - lx;
          const dy = mouseY - ly;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            leaf.angularVel += (Math.random() - 0.5) * 0.55;
            if (Math.random() < 0.45) {
              spawnFallingPetal(lx, ly, true);
            }
          }
        });
        lastHoverSpawnTime = now;
      }
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    // Click or tap anywhere in the hero section to trigger a shower of petals
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      // If tapped in the upper half (tree branches) or anywhere on tree
      if (y < height * 0.75) {
        triggerFlurry(28);
      }
    };

    // ==============================================================
    // MOBILE SHAKE DETECTION (DeviceMotionEvent)
    // ==============================================================
    let lastShakeTime = 0;
    let lastAcc = { x: 0, y: 0, z: 0 };

    const handleDeviceMotion = (e: DeviceMotionEvent) => {
      const current = e.accelerationIncludingGravity || e.acceleration;
      if (!current || current.x === null || current.y === null) return;

      const deltaX = Math.abs((current.x || 0) - lastAcc.x);
      const deltaY = Math.abs((current.y || 0) - lastAcc.y);
      const deltaZ = Math.abs((current.z || 0) - (lastAcc.z || 0));

      const change = deltaX + deltaY + deltaZ;
      const now = performance.now();

      if (change > 18 && now - lastShakeTime > 1200) {
        // Phone shaken! Trigger a beautiful flurry of heart leaves
        triggerFlurry(40);
        lastShakeTime = now;
      }

      lastAcc = {
        x: current.x || 0,
        y: current.y || 0,
        z: current.z || 0,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handlePointerDown as EventListener);
    window.addEventListener("touchstart", handlePointerDown as EventListener, { passive: true });
    window.addEventListener("devicemotion", handleDeviceMotion);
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
      context.bezierCurveTo(-size / 2, -size / 2, -size, topCurveHeight / 3, 0, size);
      context.bezierCurveTo(size, topCurveHeight / 3, size / 2, -size / 2, 0, topCurveHeight);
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

      // Steady, frequent ambient petal fall (every 380ms)
      if (time - lastAmbientSpawn > 380) {
        spawnFallingPetal();
        if (Math.random() < 0.4) spawnFallingPetal(); // occasional double petal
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
        if (dist < 100) {
          const force = (1 - dist / 100) * 0.22;
          leaf.angularVel += dx > 0 ? -force : force;
        }

        // Ambient gentle breeze oscillation
        const ambientBreeze = Math.sin(time * 0.0022 + leaf.relX * 10) * 0.09;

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
        p.x += p.vx + Math.sin(time * 0.0025 + p.y * 0.02) * 0.55;
        p.y += p.vy;
        p.angle += p.angularVel;
        p.flip += p.flipSpeed;

        const scaleX = Math.cos(p.flip); // 3D tumbling effect

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        drawHeart(ctx, p.x, p.y, p.size, p.angle, scaleX);

        // Fade out as it nears bottom
        if (p.y > height - 70) {
          p.opacity -= 0.016;
        }

        // Remove if off-screen or faded
        if (p.y > height + 25 || p.opacity <= 0) {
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
      window.removeEventListener("click", handlePointerDown as EventListener);
      window.removeEventListener("touchstart", handlePointerDown as EventListener);
      window.removeEventListener("devicemotion", handleDeviceMotion);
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
