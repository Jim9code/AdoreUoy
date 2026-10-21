"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  FlowerVariety,
  VesselType,
  MODEL_MAPPING,
  MODEL_OFFSETS,
} from "@/components/Realistic3DFlowerCanvas";

export type CinematicPhase = "gateway" | "entrance" | "unfurl" | "reading" | "unlocked";
export type CinematicEnvironment = "garden" | "crimson" | "sky";

interface CinematicDirectorCanvasProps {
  phase: CinematicPhase;
  variety?: FlowerVariety;
  vessel?: VesselType;
  environment?: CinematicEnvironment;
  letterFolded?: boolean;
  onSealClick?: () => void;
  className?: string;
}

// Generate soft radial shadow texture for ground contact shadow
function createRadialShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(10, 4, 6, 0.75)");
    gradient.addColorStop(0.35, "rgba(15, 6, 9, 0.45)");
    gradient.addColorStop(0.7, "rgba(20, 8, 12, 0.15)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

export default function CinematicDirectorCanvas({
  phase,
  variety = "bouquet",
  vessel = "glass-vase",
  environment = "crimson",
  letterFolded = false,
  onSealClick,
  className = "",
}: CinematicDirectorCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<CinematicPhase>(phase);
  phaseRef.current = phase;

  const envRef = useRef<CinematicEnvironment>(environment);
  envRef.current = environment;

  const letterFoldedRef = useRef<boolean>(letterFolded);
  letterFoldedRef.current = letterFolded;

  const onSealClickRef = useRef(onSealClick);
  onSealClickRef.current = onSealClick;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animId: number;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. SCENE SETUP WITH ENVIRONMENT TINTED FOG
    const scene = new THREE.Scene();
    const fogColor =
      environment === "garden"
        ? 0xdfd4be
        : environment === "sky"
        ? 0x4a3442
        : 0x180609;
    scene.fog = new THREE.FogExp2(fogColor, environment === "garden" ? 0.015 : 0.028);

    // 2. CAMERA SETUP
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    // 3. RENDERER WITH ACES FILMIC TONE MAPPING
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = environment === "garden" ? 1.45 : 1.3;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. ORBIT CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.65;
    controls.enabled = false;

    // 5. 360° PANORAMIC ENVIRONMENT SKY DOME (Depth & World Feeling)
    const textureLoader = new THREE.TextureLoader();
    const envFileMap: Record<CinematicEnvironment, string> = {
      garden: "/environments/sunlit-garden.jpg",
      crimson: "/environments/crimson-sanctuary.jpg",
      sky: "/environments/celestial-sky.jpg",
    };

    const envTexture = textureLoader.load(envFileMap[environment]);
    envTexture.colorSpace = THREE.SRGBColorSpace;

    const skyGeo = new THREE.SphereGeometry(38, 48, 24);
    const skyMat = new THREE.MeshBasicMaterial({
      map: envTexture,
      side: THREE.BackSide,
      fog: false,
    });
    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skyMesh);

    // 6. LIGHTING TAILORED TO THE LIVING ENVIRONMENT
    const ambientLight = new THREE.AmbientLight(
      environment === "garden"
        ? 0xfff6ea
        : environment === "sky"
        ? 0xffebf2
        : 0xffe6e1,
      environment === "garden" ? 1.8 : 1.3
    );
    scene.add(ambientLight);

    // Dynamic Key Light tracking pointer
    const keyLightColor =
      environment === "garden"
        ? 0xfff8e3
        : environment === "sky"
        ? 0xffe4cc
        : 0xffe8df;
    const keyLight = new THREE.PointLight(keyLightColor, environment === "garden" ? 4.2 : 3.6, 25);
    keyLight.position.set(2, 3, 4.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Rim light catching edges of petals
    const rimLightColor =
      environment === "garden"
        ? 0xf4d38d
        : environment === "sky"
        ? 0xe2a8bc
        : 0xdb3a4f;
    const rimLight = new THREE.DirectionalLight(rimLightColor, 2.6);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(
      environment === "garden" ? 0xe0eedd : 0xf2d6dc,
      1.2
    );
    fillLight.position.set(0, -2, 3);
    scene.add(fillLight);

    // 7. GROUND CONTACT SHADOW (Anchors the flower in reality)
    const shadowGeo = new THREE.PlaneGeometry(2.4, 2.4);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: createRadialShadowTexture(),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.05, 0);
    scene.add(shadowMesh);

    // 8. 3D WAX SEAL MEDALLION (Act I Gateway)
    const sealGroup = new THREE.Group();
    scene.add(sealGroup);

    const waxGeo = new THREE.CylinderGeometry(1.05, 1.12, 0.14, 64);
    const waxMat = new THREE.MeshPhysicalMaterial({
      color: 0x821a26,
      roughness: 0.32,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      transmission: 0.05,
    });
    const waxMesh = new THREE.Mesh(waxGeo, waxMat);
    waxMesh.rotation.x = Math.PI / 2;
    sealGroup.add(waxMesh);

    const goldGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.16, 64);
    const crestTexture = textureLoader.load("/brand/adore-heart-gold.png");
    crestTexture.generateMipmaps = true;

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5cf78,
      roughness: 0.28,
      metalness: 0.85,
      clearcoat: 0.6,
      map: crestTexture,
    });
    const goldMesh = new THREE.Mesh(goldGeo, goldMat);
    goldMesh.rotation.x = Math.PI / 2;
    sealGroup.add(goldMesh);

    const rimGeo = new THREE.TorusGeometry(1.08, 0.06, 16, 64);
    const rimMat = new THREE.MeshPhysicalMaterial({
      color: 0x6e141f,
      roughness: 0.35,
      clearcoat: 0.8,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    sealGroup.add(rimMesh);

    // 9. RAINING PETALS SYSTEM (Specifically for Crimson Love Sanctuary)
    const petalCount = 50;
    const petalsGroup = new THREE.Group();
    scene.add(petalsGroup);

    const petalGeo = new THREE.PlaneGeometry(0.26, 0.36, 3, 3);
    const pPos = petalGeo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      const px = pPos.getX(i);
      const py = pPos.getY(i);
      pPos.setZ(i, Math.sin(px * 5) * 0.06 - Math.cos(py * 3.5) * 0.04);
    }
    petalGeo.computeVertexNormals();

    const petalMat = new THREE.MeshStandardMaterial({
      color: 0x9b1624,
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    const petalsData: {
      mesh: THREE.Mesh;
      rotSpeed: { x: number; y: number; z: number };
      fallSpeed: number;
      swayFreq: number;
      swayAmp: number;
    }[] = [];

    for (let i = 0; i < petalCount; i++) {
      const pMesh = new THREE.Mesh(petalGeo, petalMat);
      pMesh.position.set(
        (Math.random() - 0.5) * 9,
        Math.random() * 8 - 2,
        (Math.random() - 0.5) * 6
      );
      pMesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      const scale = Math.random() * 0.4 + 0.8;
      pMesh.scale.set(scale, scale, scale);
      petalsGroup.add(pMesh);

      petalsData.push({
        mesh: pMesh,
        rotSpeed: {
          x: (Math.random() - 0.5) * 1.6,
          y: (Math.random() - 0.5) * 2.2,
          z: (Math.random() - 0.5) * 1.4,
        },
        fallSpeed: Math.random() * 0.55 + 0.35,
        swayFreq: Math.random() * 2.0 + 1.2,
        swayAmp: Math.random() * 0.008 + 0.003,
      });
    }

    // 10. AMBIENT PARTICLES (Sunlit Pollen or Celestial Starlight)
    const ambientMotesCount = 60;
    const motesGeo = new THREE.BufferGeometry();
    const motesPositions = new Float32Array(ambientMotesCount * 3);
    const motesVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < ambientMotesCount; i++) {
      motesPositions[i * 3] = (Math.random() - 0.5) * 10;
      motesPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      motesPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      motesVelocities.push({
        x: (Math.random() - 0.5) * 0.003,
        y: Math.random() * 0.004 + 0.001,
        z: (Math.random() - 0.5) * 0.003,
      });
    }
    motesGeo.setAttribute("position", new THREE.BufferAttribute(motesPositions, 3));
    const motesMat = new THREE.PointsMaterial({
      color:
        environment === "garden"
          ? 0xffe9a6
          : environment === "sky"
          ? 0xffd4ea
          : 0xffd9b3,
      size: 0.07,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const motesPoints = new THREE.Points(motesGeo, motesMat);
    scene.add(motesPoints);

    // Burst Embers (Explosion on seal click)
    const burstCount = 90;
    const burstGeo = new THREE.BufferGeometry();
    const burstPositions = new Float32Array(burstCount * 3);
    const burstVelocities: { x: number; y: number; z: number }[] = [];
    let burstActive = false;
    let burstLife = 0;

    for (let i = 0; i < burstCount; i++) {
      burstPositions[i * 3] = 0;
      burstPositions[i * 3 + 1] = 0;
      burstPositions[i * 3 + 2] = 0;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.08 + 0.03;
      burstVelocities.push({
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
        z: (Math.random() - 0.5) * speed * 1.5,
      });
    }
    burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPositions, 3));
    const burstMat = new THREE.PointsMaterial({
      color: 0xffb366,
      size: 0.12,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    // 11. 3D FLOWER MODEL
    const flowerGroup = new THREE.Group();
    flowerGroup.position.set(0, -0.4, 0);
    flowerGroup.scale.set(0.001, 0.001, 0.001);
    scene.add(flowerGroup);

    const modelPath = MODEL_MAPPING[variety] || MODEL_MAPPING.bouquet;
    const offset = MODEL_OFFSETS[variety] || { scaleMult: 1.0, yOffset: 0.0 };

    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      modelPath,
      (gltf) => {
        const model = gltf.scene;

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetScale = (2.4 / maxDim) * offset.scaleMult;

        model.scale.set(targetScale, targetScale, targetScale);
        model.position.set(
          -center.x * targetScale,
          -center.y * targetScale + offset.yOffset,
          -center.z * targetScale
        );

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              mats.forEach((m) => {
                if (m instanceof THREE.MeshStandardMaterial) {
                  m.roughness = Math.max(0.3, m.roughness);
                  m.envMapIntensity = 1.4;
                }
              });
            }
          }
        });

        flowerGroup.add(model);
      },
      undefined,
      (err) => {
        console.warn("Could not load GLB flower model, fallback gracefully:", err);
      }
    );

    // 12. POINTER TRACKING FOR DYNAMIC SPECULAR & PARALLAX
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;
      if ("touches" in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ("clientX" in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      pointer.targetX = (clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(clientY / window.innerHeight) * 2 + 1;
      mouseVector.x = pointer.targetX;
      mouseVector.y = pointer.targetY;
    };

    const handlePointerDown = () => {
      if (phaseRef.current === "gateway") {
        raycaster.setFromCamera(mouseVector, camera);
        const intersects = raycaster.intersectObjects([waxMesh, goldMesh, rimMesh], true);
        if (
          intersects.length > 0 ||
          (Math.abs(pointer.targetX) < 0.35 && Math.abs(pointer.targetY) < 0.35)
        ) {
          triggerSealBreak();
        }
      }
    };

    const triggerSealBreak = () => {
      burstActive = true;
      burstLife = 1.0;
      burstMat.opacity = 1.0;
      onSealClickRef.current?.();
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("click", handlePointerDown);
    window.addEventListener("touchend", handlePointerDown);

    // RESIZE
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // 13. CINEMATIC RENDER LOOP
    let entranceProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Fluid pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Dynamic sky dome subtle rotation and parallax
      skyMesh.rotation.y = elapsed * 0.012 + pointer.x * 0.08;

      // Key light dynamically tracks cursor
      keyLight.position.x += (pointer.x * 4.5 + 1.2 - keyLight.position.x) * 0.07;
      keyLight.position.y += (pointer.y * 3.2 + 2.0 - keyLight.position.y) * 0.07;

      // Raining rose petals (if in crimson sanctuary)
      if (envRef.current === "crimson") {
        petalsGroup.visible = true;
        petalsData.forEach((p, idx) => {
          p.mesh.position.y -= p.fallSpeed * delta;
          p.mesh.position.x += Math.sin(elapsed * p.swayFreq + idx) * p.swayAmp;
          p.mesh.rotation.x += p.rotSpeed.x * delta;
          p.mesh.rotation.y += p.rotSpeed.y * delta;
          p.mesh.rotation.z += p.rotSpeed.z * delta;

          if (p.mesh.position.y < -3.2) {
            p.mesh.position.y = 4.4;
            p.mesh.position.x = (Math.random() - 0.5) * 8.5;
            p.mesh.position.z = (Math.random() - 0.5) * 6;
          }
        });
      } else {
        petalsGroup.visible = false;
      }

      // Ambient motes drift
      const posAttr = motesGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < ambientMotesCount; i++) {
        let y = posAttr.getY(i) + motesVelocities[i].y;
        if (y > 4) y = -4;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      // Burst ember explosion
      if (burstActive && burstLife > 0) {
        burstLife -= delta * 0.9;
        burstMat.opacity = Math.max(0, burstLife);
        const bPos = burstGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < burstCount; i++) {
          const vx = burstVelocities[i].x;
          const vy = burstVelocities[i].y;
          const vz = burstVelocities[i].z;
          bPos.setX(i, bPos.getX(i) + vx);
          bPos.setY(i, bPos.getY(i) + vy);
          bPos.setZ(i, bPos.getZ(i) + vz);
        }
        bPos.needsUpdate = true;
      }

      // 4-BEAT STATE MACHINE CAMERA & OBJECT CHOREOGRAPHY
      const currentPhase = phaseRef.current;

      if (currentPhase === "gateway") {
        controls.enabled = false;

        // Wax seal floats with interactive tilt
        sealGroup.visible = true;
        sealGroup.scale.set(1, 1, 1);
        sealGroup.position.set(0, 0.05 + Math.sin(elapsed * 1.6) * 0.06, 0);
        sealGroup.rotation.y = pointer.x * 0.45;
        sealGroup.rotation.x = -pointer.y * 0.35;

        flowerGroup.scale.set(0.001, 0.001, 0.001);
        shadowMesh.scale.set(0.001, 0.001, 0.001);

        camera.position.x += (pointer.x * 0.3 - camera.position.x) * 0.06;
        camera.position.y += (pointer.y * 0.25 - camera.position.y) * 0.06;
        camera.position.z += (4.2 - camera.position.z) * 0.06;
        camera.lookAt(0, 0, 0);
      } else if (currentPhase === "entrance") {
        controls.enabled = false;

        sealGroup.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.12);
        if (sealGroup.scale.x < 0.02) sealGroup.visible = false;

        entranceProgress = Math.min(1, entranceProgress + delta * 0.32);
        flowerGroup.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08);
        flowerGroup.position.set(0, -0.15, 0);
        flowerGroup.rotation.y += delta * 0.45;

        shadowMesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08);

        const camAngle = entranceProgress * Math.PI * 1.8;
        const camRadius = 3.6 - Math.sin(entranceProgress * Math.PI) * 0.6;
        const targetCamX = Math.sin(camAngle) * camRadius + pointer.x * 0.4;
        const targetCamZ = Math.cos(camAngle) * camRadius;
        const targetCamY = 0.2 + Math.cos(entranceProgress * Math.PI * 0.5) * 0.4 + pointer.y * 0.3;

        camera.position.x += (targetCamX - camera.position.x) * 0.07;
        camera.position.y += (targetCamY - camera.position.y) * 0.07;
        camera.position.z += (targetCamZ - camera.position.z) * 0.07;
        camera.lookAt(0, 0, 0);
      } else if (currentPhase === "unfurl" || currentPhase === "reading") {
        controls.enabled = false;
        sealGroup.visible = false;

        const isDesktop = width > 860;
        const isFolded = letterFoldedRef.current;

        // Position flower gracefully on the left on desktop so the letter never blocks it
        let targetX = 0;
        let targetY = 1.25;
        let targetZ = -0.6;
        let targetScale = 0.82;
        let lookAtX = 0;
        let lookAtY = 0.4;

        if (isDesktop) {
          if (isFolded) {
            targetX = 0;
            targetY = -0.1;
            targetZ = 0.1;
            targetScale = 1.15;
            lookAtX = 0;
            lookAtY = 0;
          } else {
            targetX = -1.65;
            targetY = -0.15;
            targetZ = 0.15;
            targetScale = 1.05;
            lookAtX = -0.6;
            lookAtY = 0.0;
          }
        } else {
          // Mobile
          if (isFolded) {
            targetX = 0;
            targetY = 0;
            targetZ = 0.1;
            targetScale = 1.0;
            lookAtX = 0;
            lookAtY = 0;
          } else {
            targetX = 0;
            targetY = 1.35;
            targetZ = -0.5;
            targetScale = 0.8;
            lookAtX = 0;
            lookAtY = 0.4;
          }
        }

        flowerGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.07);
        flowerGroup.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.07);
        flowerGroup.rotation.y += delta * 0.18;

        shadowMesh.position.set(targetX, targetY - targetScale * 0.95, targetZ);
        shadowMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.07);

        const targetCamY = 0.45 + pointer.y * 0.2;
        const targetCamZ = 4.8;
        const targetCamX = lookAtX + pointer.x * 0.3;

        camera.position.x += (targetCamX - camera.position.x) * 0.06;
        camera.position.y += (targetCamY - camera.position.y) * 0.06;
        camera.position.z += (targetCamZ - camera.position.z) * 0.06;
        camera.lookAt(lookAtX, lookAtY, 0);
      } else if (currentPhase === "unlocked") {
        controls.enabled = true;
        controls.update();

        const isDesktop = width > 860;
        const isFolded = letterFoldedRef.current;

        let targetX = 0;
        let targetY = 0.1;
        let targetScale = 0.95;

        if (isDesktop && !isFolded) {
          targetX = -1.65;
          targetY = -0.15;
          targetScale = 1.05;
        }

        flowerGroup.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
        flowerGroup.position.lerp(new THREE.Vector3(targetX, targetY, 0), 0.06);

        shadowMesh.position.set(targetX, targetY - 0.95, 0);
        shadowMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
      }

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("click", handlePointerDown);
      window.removeEventListener("touchend", handlePointerDown);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      skyGeo.dispose();
      skyMat.dispose();
      envTexture.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      waxGeo.dispose();
      waxMat.dispose();
      goldGeo.dispose();
      goldMat.dispose();
      crestTexture.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      motesGeo.dispose();
      motesMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variety, vessel, environment]);

  return <div ref={mountRef} className={`cinematic-canvas-viewport ${className}`} />;
}
