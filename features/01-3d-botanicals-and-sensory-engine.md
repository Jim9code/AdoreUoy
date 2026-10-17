# Feature 01: High-End Realism & 3D Sensory Affection Engine

## Core Philosophy
Digital affection must not feel like flat clip-art, generic 2D lines, or corporate email greetings. It must feel physical, velvety, tactile, and emotionally intimate.

## 1. WebGL 3D Botanical Engine (`Realistic3DFlowerCanvas.tsx`)
- **Technology:** WebGL via Three.js.
- **Petal Geometry:** Procedural curved surface math with dual-tone shading, specular backlighting, and subtle translucent rim falloff.
- **Botanical Variety Matrix:**
  1. **Scarlet Rose (`scarlet-rose`):** Classic Ecuadorian crimson bloom with deep velvety shadows. (Included / 0 Coins)
  2. **Black Baccara Rose (`black-baccara`):** Rare, near-black French velvet petals with mysterious deep wine undertones. (👑 PRO / 15 Coins)
  3. **French Peony (`peony`):** Multi-layered ruffled blush petals conveying deep affection and tenderness. (👑 PRO / 15 Coins)
  4. **White Gardenia (`gardenia`):** Cream porcelain curves symbolizing peaceful devotion and purity. (Included / 0 Coins)
  5. **Golden Sunflower (`sunflower`):** Radiant Provence sunflower with detailed seed head and golden petals. (👑 PRO / 15 Coins)
- **Vessel Presentations:**
  - **Artisan Parchment Wrap (`wrap`):** Hand-folded cream paper with gold wax seal and deep Bordeaux satin ribbon.
  - **Fluted Glass Keepsake Vase (`glass-vase`):** Transparent fluted crystal with ambient light refraction and water reflection (10 Coins).
- **Physical Interactions:**
  - 360° drag-to-rotate touch and mouse controls.
  - Ambient idle sway responding to simulated gentle wind.
  - 18 drifting velvet petal particles that float softly across the scene.

## 2. Sculptural Volumetric 3D Hug Canvas (`Realistic3DHugCanvas.tsx`)
- **Atmosphere:** Volumetric radial gradients, cinematic candlelight warmth, and ambient shadow projection.
- **3 Hug Varieties:**
  1. **The Soul Hug (`tender`):** Gentle rhythmic breathing and comforting ambient heartbeat.
  2. **Come Here Right Now (`spicy`):** Electric intimacy with flickering warm amber lighting.
  3. **Aggressive Affection (`playful`):** Joyful, bouncy tackle squeeze for playful banter.
- **Warmth Transmission Mechanic:**
  - "Hold to feel warmth" interactive touch/mouse button.
  - Real-time warmth percentage accumulation (0% to 100%).
  - Expanding concentric pulse rings.
  - Dynamic heartbeat audio/visual indicator (68 BPM up to 100 BPM).

## 3. Custom Voice Note Capsule (`VoiceNoteWidget.tsx`)
- Built using the HTML5 MediaRecorder API.
- Live audio waveform visualizer bars.
- 60-second limit with countdown timer, playback preview, and re-record capability.
- Displayed as an elegant soundwave capsule inside the recipient experience.
