# AdoreUoy — Complete Feature & Architecture Specification

**Product Domain:** adoreuoy.com  
**Authentication Provider:** Clerk (`@clerk/nextjs`)  
**3D Botanical Engine:** Three.js (`three`, `@types/three`)  
**Core Motto:** *"Don't just send a message. Give them a moment."*

---

## 1. System Architecture & User Roles

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                ADOREUOY                                     │
├──────────────────────────────────────┬──────────────────────────────────────┤
│           CREATOR / SENDER           │              RECIPIENT               │
│        (Authenticated via Clerk)     │          (100% Zero-Auth)            │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ • Signs in via Google, Apple, Email  │ • No login, no app install, no popup │
│ • Creates & customizes moments       │ • Taps private link: /for/[slug]     │
│ • Manages drafts, garden, & coins    │ • Cinematic opening ceremony & audio │
│ • Purchases Experience Coins packs   │ • Experiences 3D botanicals & hugs   │
│ • Inspects read receipts & reactions │ • Keeps flowers forever in Garden    │
│ • Preserves sent blooms in Garden    │ • Reciprocal loop: Sends bloom back  │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

---

## 2. The 3 Core Pillars of AdoreUoy

### Pillar 1: High-End Realism & 3D Sensory Affection
No flat lines or generic clip art. Every gift feels tangible, tactile, and luxury:
- **WebGL 3D Botanical Engine (`Realistic3DFlowerCanvas`):**
  - High-precision curved petal geometry with velvet dual-tone shaders, specular highlights, and natural botanical stems.
  - Interactive 360° drag-to-rotate inspection and natural gentle sway in virtual wind.
  - 18 floating velvet petal particles drifting across the atmosphere.
  - **5 Botanical Varieties:**
    - `scarlet-rose`: Ecuadorian velvet crimson (0 Coins / Included).
    - `black-baccara`: Deep wine-black velvet rose (👑 15 Coins PRO).
    - `peony`: French ruffled blush romance (👑 15 Coins PRO).
    - `gardenia`: Cream porcelain softness (0 Coins / Included).
    - `sunflower`: Sunlit Provence radiant warmth & joy (👑 15 Coins PRO).
  - **2 Vessel Presentations:**
    - `wrap`: Hand-folded artisan parchment with wax seal & Bordeaux satin ribbon.
    - `glass-vase`: Fluted French crystal vase with light refraction and water reflection (10 Coins).
- **Sculptural Volumetric 3D Hug (`Realistic3DHugCanvas`):**
  - Atmospheric volumetric lighting, radial warmth glows, and ambient shadow casting.
  - **3 Hug Styles:**
    - `tender`: The Soul Hug (Gentle breathing, soft heartbeat warmth).
    - `spicy`: Come Here Right Now (Electric intimacy, warm ember glow).
    - `playful`: Aggressive Affection (Joyful 100mph tackle squeeze).
  - **Sensory Interaction:** "Hold to feel warmth" tactile button with real-time warmth % meter, expanding pulse rings, and dynamic BPM heartbeat rate (68–100 BPM).
- **Voice Note Capsule (`VoiceNoteWidget`):**
  - In-browser microphone audio recording via HTML5 MediaRecorder.
  - Live bouncing equalizer audio waveform bars, recording timer, audio preview player, and re-record controls.
- **3 Reveal Ceremonies:**
  - Wax Seal Cracking (3D physical seal fractures).
  - Soft Luminous Fade (Ambient candlelight fade-in).
  - Petals Unfolding (Botanical blossoming animation).

---

### Pillar 2: The Living Garden (Keepsake Vault & Viral Re-gifting Loop)
Digital flowers that never wilt:
- **Zero-Auth Preservation:** When a recipient opens `/for/[name]`, they are invited to *"Save to My Garden (Keep Forever)"*. Persists with zero login friction to their vault.
- **Dashboard Garden Sanctuary (`DashboardPage` -> Living Garden Tab):**
  - Displays all preserved botanicals in interactive cards.
  - Live 3D mini-canvas rendering each flower in its customized vessel.
  - Symbolism & meaning pill (e.g. *"Prosperity, devotion, and blooming joy"*).
  - Original sender's heartfelt whisper note and date received.
  - **Inspect in 3D Modal:** Opens full-screen 360° interactive rotation, velvety petals, and full letter.
  - **The Viral Re-Gifting Loop:** Direct *"Send a Bloom Back"* button launches the Creator Studio with the original sender pre-filled as recipient, driving organic reciprocal growth.

---

### Pillar 3: The "Experience Coins" Monetization Model
Relationship occasions are episodic, not daily utilities. Subscriptions create high churn and resistance; one-time credit packs maximize delight and conversion:
- **Experience Coins Currency (🪙):**
  - Displayed prominently in the creator header and dashboard topbar (`🪙 50 Coins`).
  - Generous welcome balance of 50 Coins for first-time creators.
- **Coin Bundles (`CoinStoreModal`):**
  - **Spark Bouquet:** 50 Coins — `$4.99` (Send 2–3 bespoke luxury moments).
  - **Devotion Bundle (Most Popular 🔥):** 150 Coins + 30 Bonus (180 Coins) — `$9.99` (Bouquets + crystal vases + voice notes).
  - **Eternal Keepsake (Best Value 👑):** 400 Coins + 100 Bonus (500 Coins) — `$19.99` (Surprise partner all year round).
- **Transparent Coin Pricing Matrix:**
  | Item / Feature | Cost |
  | :--- | :--- |
  | **Scarlet Rose & White Gardenia** | Free (0 🪙) |
  | **Artisan Parchment Wrap** | Free (0 🪙) |
  | **The Soul Hug** | Free (0 🪙) |
  | **Black Baccara Velvet Rose** | 15 🪙 |
  | **French Blushing Peony** | 15 🪙 |
  | **Sunlit Provence Sunflower** | 15 🪙 |
  | **Fluted Crystal Keepsake Vase** | 10 🪙 |
  | **Custom Audio Voice Capsule** | 10 🪙 |
  | **Living Garden Keepsake Vault Slot** | FREE for recipient |
- **Creator Studio Checkout Integration:**
  - Real-time calculation of moment configuration cost.
  - Transparent itemized summary before finalizing.
  - Instant modal refill if balance is insufficient.

---

## 3. Creator Studio Flow (`/create`)

1. **Step 0: Moment & Bloom Selection:**
   - Choose moment shape (Love Letter, 3D Flowers, Warm Hug, Our Story).
   - If Flowers: Select from 5 3D varieties with coin badges and vessel options.
   - If Hug: Select from 3 hug flavors.
2. **Step 1: Recipient Persona:**
   - Name, relationship, occasion, and sender sign-off.
3. **Step 2: Words & Spark Prompts:**
   - Title, message area with character limit, and interactive "Romantic Spark" prompt cycling.
4. **Step 3: Atmosphere, Ceremony & Voice:**
   - Color story (Ivory, Blush, Midnight).
   - Voice note capsule recording widget.
   - Opening ceremony test button (simulates reveal directly in preview).
   - Soundtrack toggle.
5. **Step 4: Send & Coin Summary:**
   - Delivery method (Private link, email, schedule).
   - Itemized coin cost breakdown with current balance validation.
   - Finalize button deducts coins and preserves into Living Garden.
6. **Live Preview Stage:**
   - Synchronized right panel rendering live Three.js 3D flowers, 3D hug canvas, Polaroid memory gallery, or deckled stationery.

---

## 4. Recipient Experience Gateway (`/for/[slug]`)

- **Stage 1 (Cinematic Unopened Gateway):**
  - Full-screen wine/espresso atmosphere with gold wax seal icon.
  - *"Sarah, someone made something for you."*
  - *"Tap to open with love"* unlocks Web Audio and initiates 3D reveal.
- **Stage 2 (Sensory Climax):**
  - 3D interactive flower bouquet or volumetric hug with heartbeat warmth.
  - Handwritten typography note from creator.
  - Voice note playback button.
  - Emoji reactions (❤️, 🥹, 🫂, ✨).
- **Stage 3 (The Viral Garden Hook):**
  - *"Keep forever in your Living Garden"* (persists to vault).
  - *"Send love back"* (links to creator studio).

---

## 5. Technology Stack

- **Frontend:** Next.js 15+ (App Router), React 19, TypeScript.
- **3D Graphics:** Three.js (`three`, `@types/three`) with procedural petal geometry.
- **Authentication:** Clerk (`@clerk/nextjs`).
- **Styling:** Custom Vanilla CSS Design System + Tailwind CSS tokens.
- **Audio:** HTML5 MediaRecorder & Web Audio API.
- **Storage:** LocalStorage client cache + PostgreSQL backend persistence.
