# AdoreUoy — Product & Technical Requirements Specification

**Domain:** adoreuoy.com  
**Product Vision:** A premium platform for creating personalized, cinematic, micro-interactive digital moments for loved ones.  
**Core Motto:** *"Don't just send them a message. Give them a moment."*

---

## 1. Architectural Foundations

### 1.1 High-Level Architecture
The project is decoupled into two dedicated domains:
- **`adore-front` (Frontend Client & Edge Renderer):** Next.js (App Router), React, TypeScript. Responsible for the Creator Studio, Live Preview Sandbox, Cinematic Recipient Views, and Dynamic Open Graph Social Image Generation.
- **`adore-server` (Core Backend API):** Node.js / Express or Fastify (REST API, WebSocket if real-time features are added), TypeScript, relational database (PostgreSQL + Prisma/Drizzle), asset storage (S3/Cloudinary/R2).

### 1.2 Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router)** + React + TypeScript | Server-side rendering (SSR), dynamic metadata generation for social crawlers, streaming, and fast client hydration. |
| **Motion & Parallax Engine** | **GSAP (`@gsap/react`) + ScrollTrigger** | Precision cinematic choreographies, timeline synchronization, scroll-scrubbed parallax. |
| **Gesture & UI Animations** | **Framer Motion (`motion/react`)** | Spring physics, tactile tap/hover interactions, layout animations, exit/enter presence. |
| **Smooth Scrolling** | **Lenis (`lenis`)** | Consistent, physics-based smooth scrolling across desktop mice and mobile touch screens. |
| **Typography & Styling** | **Tailwind CSS + Vanilla CSS Tokens** | Tailored HSL color variables, editorial font tokens, fluid typography (`clamp()`). |
| **Vector Motion / Micro-FX** | **Canvas API / Rive / Lottie** | Bloom animations, wax seal breaks, floating particles, and ambient light motes without dropping frames. |
| **Audio Engine** | **Web Audio API (`AudioContext` / Howler.js)** | Seamless audio crossfades, volume ramping (`gainNode`), and mobile autoplay unlock handling. |
| **Backend & Storage** | **Node.js, PostgreSQL, S3-compatible storage** | Experience state persistence, unique vanity/slug routing, encrypted messages, and media handling. |

---

## 2. Design System & Aesthetic Principles

### 2.1 Visual Identity: "Cinematic Digital Stationery"
- **Mood:** Romantic, intimate, timeless, sophisticated, and warm. 
- **Anti-Patterns:** No childish neon pinks, no clunky software navigation or dashboards visible to recipients, no generic stock cards.
- **Color Palette Tokens:**
  - `paper-cream`: `#FAF7F2` (Warm ivory / stationery background)
  - `paper-parchment`: `#F3ECE2` (Subtle card layers)
  - `ink-charcoal`: `#1F1C1D` (Deep soft black for typography)
  - `burgundy-deep`: `#5B1E2B` (High-contrast emotional accents)
  - `rose-muted`: `#C48B8B` (Soft romantic details)
  - `blush-soft`: `#F5E8E5` (Subtle atmospheric highlights)
  - `gold-accent`: `#D4AF37` / `#C5A059` (Wax seal and metallic borders)

### 2.2 Typography Hierarchy
- **Editorial / Emotional Moments:** High-contrast, elegant serif with italic styles (e.g., *Cormorant Garamond*, *Playfair Display*, or *Fraunces*).
- **Interface & Readability:** Clean, minimalist geometric sans-serif (e.g., *Plus Jakarta Sans*, *Inter*, or *Outfit*).
- **Handwritten Accents (Optional):** Natural script font for signatures and hand-written postscripts.

---

## 3. Motion Philosophy & Responsive Parallax

### 3.1 Choreographed Motion Rules
1. **Purpose-Driven:** No animation exists purely for decoration. Every motion introduces anticipation, emotional weight, or narrative progression.
2. **Organic Easing:** Standard linear/ease-in curves are prohibited for primary reveals. Use custom cubic-beziers (e.g. `cubic-bezier(0.16, 1, 0.3, 1)`) or spring mechanics.
3. **Hardware Acceleration:** All animated properties must be restricted to `transform` (`translate3d`, `scale`, `rotate`) and `opacity` to maintain 60–120 FPS on mobile.

### 3.2 Mobile-Desktop Parallax Parity
- **Desktop:** Multi-layer parallax responds smoothly to cursor position (`mousemove` with low-pass dampening).
- **Mobile (Phone):**
  - Mouse movement is replaced with **touch-drag resistance** and optional **DeviceOrientation (Gyroscope)** tilt effects.
  - Tilting the phone produces subtle 3D depth on the envelope, photos, and background grain.
  - Fallback smoothly to touch-scroll parallax on devices where gyroscope permissions are restricted.

### 3.3 Dynamic Mobile Viewport (`100dvh`)
- All full-bleed scenes must utilize CSS `100dvh` (Dynamic Viewport Height) rather than `100vh` to avoid layout thrashing when mobile Safari/Chrome URL bars collapse or expand.

---

## 4. Audio Architecture & Mobile Autoplay Compliance

### 4.1 The Browser Security Barrier
Mobile WebKit (iOS) and Chromium (Android) strictly block audio from autoplaying without an explicit user gesture.

### 4.2 The Emotional Gateway Solution
1. Recipient arrives at `adoreuoy.com/for/sarah`.
2. First Screen: A locked, elegant digital envelope or minimalist curtain with text:
   > *"Sarah, someone made something special for you."*  
   > **[ Tap to Open ]**
3. The tap gesture fulfills the browser requirement.
4. The Web Audio `AudioContext` is immediately initialized and resumed.
5. The chosen background song smoothly fades in (`gainNode.gain.linearRampToValueAtTime`) as the envelope unfolds.

---

## 5. Dynamic Social Previews (WhatsApp & iMessage)

When the creator copies and shares the link (`adoreuoy.com/for/[slug]`):
- Next.js `generateMetadata()` delivers customized Open Graph tags:
  - `og:title`: *"A moment for Sarah"*
  - `og:description`: *"Someone made something special for you on AdoreUoy."*
  - `og:image`: Dynamically generated personalized card via `@vercel/og` with recipient name, custom typography, and branded background.

---

## 6. Functional Specifications (MVP: The Digital Love Letter)

### 6.1 Creator Studio Flow (`adore-front`)
1. **Onboarding / Stage 1: Recipient Identity**
   - Recipient Name
   - Optional Nickname or Salutation
2. **Stage 2: The Letter & Narrative**
   - Rich text formatting with typography styling
   - Custom opening hook & closing sign-off
3. **Stage 3: Visual & Atmospheric Customization**
   - Color theme selector (Ivory & Burgundy, Midnight Velvet, Warm Blush, Forest Mist)
   - Background music track selection (curated royalty-free romantic piano/ambient or custom audio)
   - Photo gallery uploads (drag-and-drop, photo captions, Polaroid/Frame styling)
   - Ambient effect toggle (floating dust motes, subtle bokeh, falling petals)
4. **Stage 4: Live Interactive Preview**
   - A 1:1 true sandbox preview running the identical recipient engine.
   - Device switcher toggle: Mobile Viewport (iPhone frame) vs. Full Desktop Viewport.
5. **Stage 5: Finalization & Share Modal**
   - Generation of unique slug/token link (`adoreuoy.com/for/[name]-[hash]`).
   - One-click copy, direct WhatsApp share button, iMessage link helper, and QR code download.

### 6.2 Recipient Experience Flow
1. **Curtain / Envelope Scene:** Intimate prompt, wax seal or ribbon, waiting for first tap.
2. **The Unfolding:** Audio fades in, envelope breaks seal and slides away, camera pans down into the letter.
3. **The Letter Body:** Smooth scroll with Lenis; paragraphs fade in line-by-line; photos tilt slightly as they scroll into view.
4. **Photo Polaroids:** Tap-to-expand interactive lightbox with soft photo rotation and shadow lift.
5. **The Climax / Sign-off:** Final emotional message, creator's name/signature, and discrete *"Made with love on AdoreUoy"* footer.

---

## 7. Non-Functional & Performance Requirements

1. **Frame Rate:** Constant 60 FPS (up to 120 FPS on ProMotion displays) across iOS Safari, Android Chrome, macOS Safari, and desktop Chrome.
2. **Initial Bundle Size:** Core bundle for recipient view under 200 KB gzipped. Lazy-load non-critical assets and audio chunks.
3. **Media Optimization:** Next.js `<Image />` optimization with automatic WebP/AVIF compression.
4. **Touch Latency:** Less than 50ms response time on tap gestures.
5. **Cross-Browser Audio:** Zero pop/click sounds when audio starts or loops; volume fade curves applied on both play and pause.

---

## 8. Milestone Roadmap & Implementation Status

- [x] **Milestone 1:** Next.js 15 App Router architecture in `adore-front` with TypeScript, Tailwind CSS, and custom stationery tokens.
- [x] **Milestone 2:** Auth Pages and Dashboard layout matching high-fidelity design specifications.
- [x] **Milestone 3 (Pillar 1):** High-End Realism & 3D Sensory Affection:
  - Three.js WebGL Botanical Engine (`Realistic3DFlowerCanvas.tsx`) with 5 varieties and 2 vessels.
  - Sculptural Volumetric 3D Hug Canvas (`Realistic3DHugCanvas.tsx`) with heartbeat pulse & warmth meter.
  - Custom Microphone Voice Note Capsule (`VoiceNoteWidget.tsx`).
  - Three ceremony reveals & interactive preview test.
- [x] **Milestone 4 (Pillar 2):** The Living Garden & Viral Re-Gifting:
  - Zero-auth recipient preservation at `/for/[slug]`.
  - Dashboard Living Garden Keepsake Vault with real-time 3D mini-canvases.
  - 360° Inspect in 3D modal with attached whisper notes.
  - "Send a Bloom Back" reciprocal re-gifting workflow.
- [x] **Milestone 5 (Pillar 3):** Experience Coins Monetization Model:
  - Pay-as-you-love one-time credit economy replacing recurring subscriptions.
  - 3 Coin Packs ($4.99, $9.99, $19.99) via `CoinStoreModal.tsx`.
  - Itemized coin pricing for pro botanicals, crystal vases, and voice capsules.
  - Dynamic checkout drawer and creator balance deduction.
- [x] **Milestone 6:** Comprehensive Features and Architecture Documentation (`features.md` & `features/` directory).
- [ ] **Milestone 7:** Connect `adore-server` API for cross-device database synchronization and Clerk webhook user provisioning.
- [ ] **Milestone 8:** Dynamic Open Graph image generation (`@vercel/og`) for rich social card link previews.

