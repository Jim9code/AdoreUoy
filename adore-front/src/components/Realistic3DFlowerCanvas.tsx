"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export type FlowerVariety =
  | "scarlet-rose"
  | "red-rose"
  | "black-baccara"
  | "peony"
  | "gardenia"
  | "sunflower"
  | "garden-bloom"
  | "bouquet"
  | "snow-rose"
  | "flower-basket"
  | "luxury-bouquet"
  | "wrapped-bouquet"
  | "scanned-mixed-bouquet";
export type VesselType = "wrap" | "glass-vase";

export const MODEL_MAPPING: Record<FlowerVariety, string> = {
  "scarlet-rose": "/models/flowers/red_rose.glb",
  "red-rose": "/models/flowers/red_rose.glb",
  "black-baccara": "/models/flowers/happy_rose_day_my_snow_princessss.glb",
  "snow-rose": "/models/flowers/happy_rose_day_my_snow_princessss.glb",
  peony: "/models/flowers/bouquet.glb",
  gardenia: "/models/flowers/flower.glb",
  sunflower: "/models/flowers/flower.glb",
  "garden-bloom": "/models/flowers/flower.glb",
  bouquet: "/models/flowers/bouquet.glb",
  "flower-basket": "/models/flowers/stylized_3d_flower_basket_rapid_assets.glb",
  "luxury-bouquet": "/models/flowers/flower_bouquet.glb",
  "wrapped-bouquet": "/models/flowers/wrapped_flower_bouquet.glb",
  "scanned-mixed-bouquet": "/models/flowers/mixed_flower_bouquet__downloadable_3d_scan.glb",
};

export const MODEL_OFFSETS: Record<
  FlowerVariety,
  { scaleMult: number; yOffset: number; initialRotX?: number }
> = {
  "scarlet-rose": { scaleMult: 0.95, yOffset: -0.1, initialRotX: 0.08 },
  "red-rose": { scaleMult: 0.95, yOffset: -0.1, initialRotX: 0.08 },
  "black-baccara": { scaleMult: 0.95, yOffset: -0.08, initialRotX: 0.05 },
  "snow-rose": { scaleMult: 0.95, yOffset: -0.08, initialRotX: 0.05 },
  peony: { scaleMult: 1.0, yOffset: 0.0, initialRotX: 0.05 },
  gardenia: { scaleMult: 1.0, yOffset: 0.0 },
  sunflower: { scaleMult: 1.0, yOffset: 0.0 },
  "garden-bloom": { scaleMult: 1.0, yOffset: 0.0 },
  bouquet: { scaleMult: 1.0, yOffset: 0.0, initialRotX: 0.05 },
  "flower-basket": { scaleMult: 0.95, yOffset: -0.05, initialRotX: 0.1 },
  "luxury-bouquet": { scaleMult: 1.0, yOffset: 0.0, initialRotX: 0.05 },
  "wrapped-bouquet": { scaleMult: 1.0, yOffset: 0.0, initialRotX: 0.05 },
  "scanned-mixed-bouquet": { scaleMult: 0.95, yOffset: 0.04, initialRotX: 0.05 },
};

interface VarietyLighting {
  ambientColor: number;
  ambientIntensity: number;
  mainLightColor: number;
  mainLightIntensity: number;
  rimLightColor: number;
  rimLightIntensity: number;
  fillLightColor: number;
  fillLightIntensity: number;
  exposure: number;
}

const VARIETY_LIGHTING: Record<FlowerVariety, VarietyLighting> = {
  // 1. Naira's Bouquet: Royal violet atmosphere with luminous magenta rim
  bouquet: {
    ambientColor: 0xf6e8ff,
    ambientIntensity: 1.85,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.8,
    rimLightColor: 0xe08df7,
    rimLightIntensity: 2.5,
    fillLightColor: 0xffebf8,
    fillLightIntensity: 1.6,
    exposure: 1.25,
  },
  peony: {
    ambientColor: 0xf6e8ff,
    ambientIntensity: 1.85,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.8,
    rimLightColor: 0xe08df7,
    rimLightIntensity: 2.5,
    fillLightColor: 0xffebf8,
    fillLightIntensity: 1.6,
    exposure: 1.25,
  },
  // 2. Stylized Flower Basket: Bright daylight photo studio with clean neutral light
  "flower-basket": {
    ambientColor: 0xffffff,
    ambientIntensity: 2.1,
    mainLightColor: 0xfffcf7,
    mainLightIntensity: 3.1,
    rimLightColor: 0xfdfaf0,
    rimLightIntensity: 1.9,
    fillLightColor: 0xf2f5fa,
    fillLightIntensity: 1.8,
    exposure: 1.2,
  },
  // 3. Wrapped Bouquet: Warm Parisian terracotta and parchment
  "wrapped-bouquet": {
    ambientColor: 0xffede6,
    ambientIntensity: 1.8,
    mainLightColor: 0xfff3e8,
    mainLightIntensity: 2.9,
    rimLightColor: 0xf7b09e,
    rimLightIntensity: 2.3,
    fillLightColor: 0xfff0ea,
    fillLightIntensity: 1.7,
    exposure: 1.22,
  },
  // 4. Luxury Parisian Bouquet: French silk rosé and champagne
  "luxury-bouquet": {
    ambientColor: 0xfff0f2,
    ambientIntensity: 1.85,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.9,
    rimLightColor: 0xfcbcc7,
    rimLightIntensity: 2.4,
    fillLightColor: 0xffedf0,
    fillLightIntensity: 1.7,
    exposure: 1.24,
  },
  // 5. Sunlit Meadow / Sunflower / Gardenia: Sun-drenched golden amber
  "garden-bloom": {
    ambientColor: 0xfff8e8,
    ambientIntensity: 1.95,
    mainLightColor: 0xfff5d8,
    mainLightIntensity: 3.0,
    rimLightColor: 0xfad06c,
    rimLightIntensity: 2.3,
    fillLightColor: 0xfff9ea,
    fillLightIntensity: 1.8,
    exposure: 1.22,
  },
  sunflower: {
    ambientColor: 0xfff8e8,
    ambientIntensity: 1.95,
    mainLightColor: 0xfff5d8,
    mainLightIntensity: 3.0,
    rimLightColor: 0xfad06c,
    rimLightIntensity: 2.3,
    fillLightColor: 0xfff9ea,
    fillLightIntensity: 1.8,
    exposure: 1.22,
  },
  gardenia: {
    ambientColor: 0xfff8e8,
    ambientIntensity: 1.95,
    mainLightColor: 0xfff5d8,
    mainLightIntensity: 3.0,
    rimLightColor: 0xfad06c,
    rimLightIntensity: 2.3,
    fillLightColor: 0xfff9ea,
    fillLightIntensity: 1.8,
    exposure: 1.22,
  },
  // 6. Snow Princess / Black Baccara: Ethereal frosted twilight & ice blue
  "snow-rose": {
    ambientColor: 0xedf4fc,
    ambientIntensity: 1.85,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.9,
    rimLightColor: 0xabc8f0,
    rimLightIntensity: 2.5,
    fillLightColor: 0xe6eefc,
    fillLightIntensity: 1.7,
    exposure: 1.25,
  },
  "black-baccara": {
    ambientColor: 0xfaeef2,
    ambientIntensity: 1.8,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.9,
    rimLightColor: 0xd98299,
    rimLightIntensity: 2.4,
    fillLightColor: 0xfcf0f5,
    fillLightIntensity: 1.7,
    exposure: 1.22,
  },
  // 7. Velvet Red Rose / Scarlet Rose: Warm ruby and champagne
  "red-rose": {
    ambientColor: 0xffeef0,
    ambientIntensity: 1.85,
    mainLightColor: 0xfff5f0,
    mainLightIntensity: 2.9,
    rimLightColor: 0xf0909c,
    rimLightIntensity: 2.4,
    fillLightColor: 0xfff0f0,
    fillLightIntensity: 1.7,
    exposure: 1.25,
  },
  "scarlet-rose": {
    ambientColor: 0xffeef0,
    ambientIntensity: 1.85,
    mainLightColor: 0xfff5f0,
    mainLightIntensity: 2.9,
    rimLightColor: 0xf0909c,
    rimLightIntensity: 2.4,
    fillLightColor: 0xfff0f0,
    fillLightIntensity: 1.7,
    exposure: 1.25,
  },
  // 8. Handcrafted Wildflower Scan: Crisp botanical sage
  "scanned-mixed-bouquet": {
    ambientColor: 0xf2f7f3,
    ambientIntensity: 1.95,
    mainLightColor: 0xffffff,
    mainLightIntensity: 2.9,
    rimLightColor: 0xa4c7ad,
    rimLightIntensity: 2.3,
    fillLightColor: 0xeaf2ec,
    fillLightIntensity: 1.8,
    exposure: 1.22,
  },
};

interface Realistic3DFlowerCanvasProps {
  variety?: FlowerVariety;
  vessel?: VesselType;
  bloomProgress?: number; // 0 (bud) to 1 (full bloom)
  interactive?: boolean;
  zoomable?: boolean;
  autoRotate?: boolean;
  ambientDust?: boolean;
  className?: string;
  onCanvasClick?: () => void;
}

const VARIETY_CONFIGS: Record<
  FlowerVariety,
  {
    name: string;
    petalColor: number;
    petalInnerColor: number;
    roughness: number;
    layers: number;
    petalsPerLayer: number[];
    centerColor: number;
    centerRadius: number;
    petalCurl: number;
  }
> = {
  "scarlet-rose": {
    name: "Velvet Scarlet Rose",
    petalColor: 0x9e1a2b,
    petalInnerColor: 0x6e0d1b,
    roughness: 0.45,
    layers: 5,
    petalsPerLayer: [4, 6, 8, 10, 12],
    centerColor: 0x540914,
    centerRadius: 0.35,
    petalCurl: 0.6,
  },
  "red-rose": {
    name: "Velvet Scarlet Rose",
    petalColor: 0x9e1a2b,
    petalInnerColor: 0x6e0d1b,
    roughness: 0.45,
    layers: 5,
    petalsPerLayer: [4, 6, 8, 10, 12],
    centerColor: 0x540914,
    centerRadius: 0.35,
    petalCurl: 0.6,
  },
  "black-baccara": {
    name: "Snow Princess Romance Rose",
    petalColor: 0x3d0b13,
    petalInnerColor: 0x1f0307,
    roughness: 0.35,
    layers: 6,
    petalsPerLayer: [4, 6, 8, 10, 12, 14],
    centerColor: 0x140104,
    centerRadius: 0.35,
    petalCurl: 0.7,
  },
  "snow-rose": {
    name: "Snow Princess Romance Rose",
    petalColor: 0x3d0b13,
    petalInnerColor: 0x1f0307,
    roughness: 0.35,
    layers: 6,
    petalsPerLayer: [4, 6, 8, 10, 12, 14],
    centerColor: 0x140104,
    centerRadius: 0.35,
    petalCurl: 0.7,
  },
  peony: {
    name: "Grand Artisan Bouquet",
    petalColor: 0xf4b6bc,
    petalInnerColor: 0xdd8f98,
    roughness: 0.5,
    layers: 7,
    petalsPerLayer: [6, 8, 12, 14, 16, 18, 20],
    centerColor: 0xffd580,
    centerRadius: 0.45,
    petalCurl: 0.9,
  },
  gardenia: {
    name: "Sunlit Meadow Bloom",
    petalColor: 0xfffaf4,
    petalInnerColor: 0xf5ebd9,
    roughness: 0.4,
    layers: 4,
    petalsPerLayer: [5, 7, 9, 12],
    centerColor: 0xe8cf8c,
    centerRadius: 0.3,
    petalCurl: 0.5,
  },
  sunflower: {
    name: "Sunlit Meadow Bloom",
    petalColor: 0xf7b731,
    petalInnerColor: 0xeb9800,
    roughness: 0.55,
    layers: 3,
    petalsPerLayer: [16, 18, 20],
    centerColor: 0x3d2010,
    centerRadius: 0.95,
    petalCurl: 0.25,
  },
  "garden-bloom": {
    name: "Sunlit Meadow Bloom",
    petalColor: 0xf7b731,
    petalInnerColor: 0xeb9800,
    roughness: 0.55,
    layers: 3,
    petalsPerLayer: [16, 18, 20],
    centerColor: 0x3d2010,
    centerRadius: 0.95,
    petalCurl: 0.25,
  },
  bouquet: {
    name: "Grand Artisan Bouquet",
    petalColor: 0x9e1a2b,
    petalInnerColor: 0x6e0d1b,
    roughness: 0.45,
    layers: 6,
    petalsPerLayer: [6, 8, 10, 12, 14],
    centerColor: 0x540914,
    centerRadius: 0.4,
    petalCurl: 0.6,
  },
  "flower-basket": {
    name: "Artisan Woven Basket",
    petalColor: 0xd47a88,
    petalInnerColor: 0xb55364,
    roughness: 0.5,
    layers: 6,
    petalsPerLayer: [6, 8, 10, 12, 14],
    centerColor: 0x6e3b2b,
    centerRadius: 0.4,
    petalCurl: 0.5,
  },
  "luxury-bouquet": {
    name: "Royal Parisian Bouquet",
    petalColor: 0xdb8d9c,
    petalInnerColor: 0xbd697a,
    roughness: 0.45,
    layers: 7,
    petalsPerLayer: [8, 10, 12, 14, 16],
    centerColor: 0x5c1a27,
    centerRadius: 0.4,
    petalCurl: 0.6,
  },
  "wrapped-bouquet": {
    name: "Parchment Wrapped Romance",
    petalColor: 0xa8283a,
    petalInnerColor: 0x7a1826,
    roughness: 0.45,
    layers: 7,
    petalsPerLayer: [8, 10, 12, 14, 16],
    centerColor: 0x4a0e18,
    centerRadius: 0.4,
    petalCurl: 0.6,
  },
  "scanned-mixed-bouquet": {
    name: "Living Botanical Photogrammetry",
    petalColor: 0x8a2334,
    petalInnerColor: 0x5e1320,
    roughness: 0.45,
    layers: 8,
    petalsPerLayer: [8, 12, 14, 16, 18],
    centerColor: 0x3d0a13,
    centerRadius: 0.4,
    petalCurl: 0.6,
  },
};

// Procedural curved petal geometry
function createPetalGeometry(width: number, length: number, curvature: number): THREE.BufferGeometry {
  const geom = new THREE.PlaneGeometry(width, length, 12, 16);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);

    // Normalize coordinates [-0.5, 0.5]
    const normY = (y + length * 0.5) / length;
    const normX = x / (width * 0.5);

    // Cup shape: curve edges inward along X, and cup forward along Y
    const cupZ = Math.sin(normY * Math.PI) * curvature * 0.45;
    const edgeCurlZ = (1.0 - Math.pow(normX, 2)) * curvature * 0.3;
    const tipCurlZ = Math.pow(normY, 2) * curvature * -0.25;

    pos.setZ(i, cupZ + edgeCurlZ + tipCurlZ);
    // Taper base and tip
    const taper = Math.sin(normY * Math.PI * 0.95 + 0.1);
    pos.setX(i, x * taper);
  }

  geom.computeVertexNormals();
  return geom;
}

export default function Realistic3DFlowerCanvas({
  variety = "scarlet-rose",
  vessel = "wrap",
  bloomProgress = 1,
  interactive = true,
  zoomable = false,
  autoRotate = true,
  ambientDust = false,
  className = "",
  onCanvasClick,
}: Realistic3DFlowerCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState<number | null>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera (Centered FOV looking straight at origin)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 4.3);
    camera.lookAt(0, 0, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const lighting = VARIETY_LIGHTING[variety] || VARIETY_LIGHTING["scarlet-rose"];
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = lighting.exposure;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 3. Dynamic Tailored Lighting (Crisp studio illumination matching environment)
    const ambientLight = new THREE.AmbientLight(lighting.ambientColor, lighting.ambientIntensity);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(lighting.mainLightColor, lighting.mainLightIntensity);
    mainLight.position.set(3, 5, 4);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(lighting.rimLightColor, lighting.rimLightIntensity);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const softFillLight = new THREE.PointLight(lighting.fillLightColor, lighting.fillLightIntensity, 10);
    softFillLight.position.set(0, -1, 3);
    scene.add(softFillLight);

    // Flower Root Group
    const flowerGroup = new THREE.Group();
    scene.add(flowerGroup);

    const config = VARIETY_CONFIGS[variety] || VARIETY_CONFIGS["scarlet-rose"];

    // Procedural accessories group (stem, leaves, vessel) - hidden when a custom 3D model is loaded
    const proceduralAccessoriesGroup = new THREE.Group();
    flowerGroup.add(proceduralAccessoriesGroup);

    // Flower Content Group (Loads real .glb models or gentle fallback)
    const flowerContentGroup = new THREE.Group();
    flowerGroup.add(flowerContentGroup);

    const loader = new GLTFLoader();
    const modelPath = MODEL_MAPPING[variety] || "/models/flowers/red_rose.glb";

    setLoadingProgress(15);

    loader.load(
      modelPath,
      (gltf) => {
        flowerContentGroup.clear();
        proceduralAccessoriesGroup.visible = false;
        const model = gltf.scene;

        // Auto-center and fit using per-model offsets
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const offsetConfig = MODEL_OFFSETS[variety] || { scaleMult: 1.0, yOffset: 0 };
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetScale = (2.1 / maxDim) * offsetConfig.scaleMult;
        model.scale.setScalar(targetScale);

        model.position.x = -center.x * targetScale;
        model.position.y = -center.y * targetScale + offsetConfig.yOffset;
        model.position.z = -center.z * targetScale;

        if (offsetConfig.initialRotX) {
          model.rotation.x = offsetConfig.initialRotX;
        }

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        flowerContentGroup.add(model);
        setIsModelLoaded(true);
        setLoadingProgress(null);
      },
      (xhr) => {
        if (xhr.total > 0) {
          const pct = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(pct);
        }
      },
      (err) => {
        console.warn(`Could not load model at ${modelPath}`, err);
        setIsModelLoaded(false);
        setLoadingProgress(null);
        proceduralAccessoriesGroup.visible = true;

        // Soft, rounded organic rosebud fallback
        flowerContentGroup.clear();
        const coreGeom = new THREE.SphereGeometry(config.centerRadius * 0.9, 32, 32);
        coreGeom.scale(1, 1.2, 1);
        const coreMat = new THREE.MeshStandardMaterial({
          color: config.petalInnerColor,
          roughness: 0.45,
          metalness: 0.05,
        });
        const core = new THREE.Mesh(coreGeom, coreMat);
        core.position.set(0, 0.7, 0);
        flowerContentGroup.add(core);

        for (let i = 0; i < 9; i++) {
          const angle = (i / 9) * Math.PI * 2 + (i * 0.4);
          const petalGeom = new THREE.SphereGeometry(0.35 + i * 0.04, 24, 24, 0, Math.PI * 1.1, 0, Math.PI * 0.75);
          petalGeom.scale(0.85, 1.25, 0.6);
          const petalMat = new THREE.MeshStandardMaterial({
            color: i < 3 ? config.petalInnerColor : config.petalColor,
            roughness: config.roughness,
            metalness: 0.03,
            side: THREE.DoubleSide,
          });
          const petal = new THREE.Mesh(petalGeom, petalMat);
          petal.position.set(Math.cos(angle) * (0.12 + i * 0.02), 0.65 + i * 0.02, Math.sin(angle) * (0.12 + i * 0.02));
          petal.rotation.y = -angle + Math.PI / 2;
          petal.rotation.x = -0.15 - (i * 0.05);
          petal.castShadow = true;
          flowerContentGroup.add(petal);
        }
      }
    );

    // Stem (Natural curving cylinder for fallback)
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.8, 0),
      new THREE.Vector3(0.04, 0.0, 0.02),
      new THREE.Vector3(-0.03, -0.9, -0.01),
      new THREE.Vector3(0.02, -1.8, 0.0),
    ]);
    const stemGeom = new THREE.TubeGeometry(stemCurve, 32, 0.065, 12, false);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x3d5a37,
      roughness: 0.6,
      metalness: 0.05,
    });
    const stemMesh = new THREE.Mesh(stemGeom, stemMat);
    proceduralAccessoriesGroup.add(stemMesh);

    // Leaves on Stem
    const leafGeom = createPetalGeometry(0.38, 0.85, 0.35);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x486b40,
      roughness: 0.5,
      side: THREE.DoubleSide,
    });

    const leaf1 = new THREE.Mesh(leafGeom, leafMat);
    leaf1.position.set(0.12, -0.2, 0.05);
    leaf1.rotation.set(-0.3, 0.8, -0.7);
    proceduralAccessoriesGroup.add(leaf1);

    const leaf2 = new THREE.Mesh(leafGeom, leafMat);
    leaf2.position.set(-0.14, -0.75, -0.04);
    leaf2.rotation.set(0.4, -1.1, 0.8);
    proceduralAccessoriesGroup.add(leaf2);

    // Vessel / Packaging Mesh
    const vesselGroup = new THREE.Group();
    proceduralAccessoriesGroup.add(vesselGroup);

    if (vessel === "wrap") {
      const coneGeom = new THREE.ConeGeometry(0.85, 2.1, 24, 1, true);
      const wrapMat = new THREE.MeshStandardMaterial({
        color: 0xded1c3,
        roughness: 0.8,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });
      const coneMesh = new THREE.Mesh(coneGeom, wrapMat);
      coneMesh.position.set(0, -0.9, 0);
      coneMesh.rotation.x = Math.PI;
      vesselGroup.add(coneMesh);

      const ribbonGeom = new THREE.TorusGeometry(0.48, 0.045, 12, 32);
      const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0x8b2633,
        roughness: 0.3,
        metalness: 0.15,
      });
      const ribbonMesh = new THREE.Mesh(ribbonGeom, ribbonMat);
      ribbonMesh.position.set(0, -0.55, 0);
      ribbonMesh.rotation.x = Math.PI / 2;
      vesselGroup.add(ribbonMesh);

      const sealGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.03, 24);
      const sealMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        roughness: 0.3,
        metalness: 0.6,
      });
      const sealMesh = new THREE.Mesh(sealGeom, sealMat);
      sealMesh.position.set(0, -0.55, 0.49);
      sealMesh.rotation.x = Math.PI / 2;
      vesselGroup.add(sealMesh);
    } else {
      const points: THREE.Vector2[] = [];
      points.push(new THREE.Vector2(0.35, -1.9));
      points.push(new THREE.Vector2(0.45, -1.8));
      points.push(new THREE.Vector2(0.55, -1.1));
      points.push(new THREE.Vector2(0.38, -0.5));
      points.push(new THREE.Vector2(0.48, -0.2));

      const vaseGeom = new THREE.LatheGeometry(points, 32);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.42,
        roughness: 0.05,
        metalness: 0.05,
        transmission: 0.9,
        ior: 1.5,
        side: THREE.DoubleSide,
      });
      const vaseMesh = new THREE.Mesh(vaseGeom, glassMat);
      vesselGroup.add(vaseMesh);

      const waterGeom = new THREE.CylinderGeometry(0.45, 0.45, 0.8, 24);
      const waterMat = new THREE.MeshBasicMaterial({
        color: 0xd6f0f7,
        transparent: true,
        opacity: 0.25,
      });
      const waterMesh = new THREE.Mesh(waterGeom, waterMat);
      waterMesh.position.set(0, -1.2, 0);
      vesselGroup.add(waterMesh);
    }

    // Optional subtle luminous dust particles matching the environment
    if (ambientDust) {
      const dustCount = 16;
      const dustGeom = new THREE.SphereGeometry(0.02, 8, 8);
      const dustMat = new THREE.MeshBasicMaterial({
        color: lighting.rimLightColor,
        transparent: true,
        opacity: 0.45,
      });
      for (let i = 0; i < dustCount; i++) {
        const dust = new THREE.Mesh(dustGeom, dustMat);
        dust.position.set(
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 2.0
        );
        scene.add(dust);
      }
    }

    // 3D OrbitControls (Silky-smooth drag, pinch, and scroll zoom)
    let controls: OrbitControls | null = null;
    if (interactive) {
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.enableZoom = zoomable;
      controls.minDistance = 1.8;
      controls.maxDistance = 7.5;
      controls.maxPolarAngle = Math.PI * 0.82;
      controls.minPolarAngle = 0.18;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.0;
    }

    // Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (controls) {
        controls.update();
      } else if (autoRotate) {
        flowerGroup.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 400;
      const newH = container.clientHeight || 500;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(animationFrameId);
      controls?.dispose();
      renderer.dispose();
      stemGeom.dispose();
      leafGeom.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variety, vessel, bloomProgress, interactive, zoomable, autoRotate, ambientDust]);

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden ${
        onCanvasClick ? "cursor-pointer" : ""
      } ${className}`}
      onClick={onCanvasClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* 3D Model Loading Progress Indicator */}
      {loadingProgress !== null && !isModelLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2a1c1b]/40 backdrop-blur-xs z-30 transition-all pointer-events-none">
          <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-[#eddcd2] animate-spin mb-2" />
          <span className="text-[10px] font-mono text-[#f5ebd9] tracking-wider uppercase px-2.5 py-1 rounded bg-black/40">
            Loading 3D Bloom {loadingProgress > 0 ? `${loadingProgress}%` : "..."}
          </span>
        </div>
      )}

      {/* CC-BY 4.0 License Attribution Badge for Bouquet */}
      {variety === "bouquet" && (
        <div className="absolute top-2.5 right-2.5 z-20 pointer-events-auto">
          <a
            href="https://skfb.ly/oBUBA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] font-mono px-2 py-1 rounded bg-[#2a1c1b]/80 hover:bg-[#2a1c1b] text-[#eddcd2] backdrop-blur-xs transition-colors flex items-center gap-1 border border-[#e6d0c4]/20 shadow-xs"
            title="3D Model: Bouquet by Naira (CC BY 4.0)"
            onClick={(e) => e.stopPropagation()}
          >
            <span>3D: &quot;Bouquet&quot; by Naira (CC-BY 4.0)</span>
            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      )}

      {/* Floating 3D Interaction Hint */}
      {interactive && (
        <div
          className={`absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-300 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2a1c1b]/75 backdrop-blur-md text-[#fff5ee] text-[10px] tracking-wide shadow-md ${
            isHovered ? "opacity-100" : "opacity-80"
          }`}
        >
          <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>{zoomable ? "Drag 360° · Scroll to Zoom" : `Drag to rotate 3D ${VARIETY_CONFIGS[variety]?.name || "Bloom"}`}</span>
        </div>
      )}
    </div>
  );
}
