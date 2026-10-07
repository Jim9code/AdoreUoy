# AdoreUoy — Complete Feature & Architecture Specification

**Product Domain:** adoreuoy.com  
**Authentication Provider:** Clerk (`@clerk/nextjs`)  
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
│ • Creates & customizes moments       │ • Taps private link from chat        │
│ • Manages drafts & sent moments      │ • Cinematic unsealing & music unlock │
│ • Receives read receipts & reactions │ • Experiences love letter / flowers  │
│                                      │ • Optional: Sends private reaction   │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

---

## 2. Authentication & User Management (Clerk)

### 2.1 Creator Authentication (`@clerk/nextjs`)
- **Seamless Auth Providers:** Google OAuth, Apple Sign-in, and Magic Link / Email.
- **Customized Theme:** Clerk components styled to match the warm paper & Bordeaux stationery design system (no standard corporate blue).
- **Guest-to-User Funnel (Zero Friction):**
  - Unauthenticated visitors can play with the live mini-studio on the landing page or start creating a draft immediately.
  - When they click **"Generate Link"** or **"Save Moment"**, Clerk modal prompts them to sign up to preserve their creation and receive read receipts.
  - Draft state persists seamlessly through auth redirect.

### 2.2 Recipient Privacy & Zero-Auth Philosophy
- **Strict Rule:** Recipients are **never** prompted to create an account, log in, or install anything.
- The link itself contains a secure, unguessable cryptographic token/slug (`adoreuoy.com/for/sarah-[nanoid]`).
- The recipient's focus is 100% on emotional immersion.

---

## 3. Public Landing Page (`adore-front`)

Built directly from our Figma architectural designs (`figHero` to `figfooter`):

1. **Navigation Bar:**
   - Wordmark brand logo `AdoreUoy.` with crimson dot.
   - Anchor links: *Experiences*, *How it works*, *Our story*.
   - Clerk user button (Avatar / Account) or dark pill CTA: `Create a moment →`.
2. **Hero Section (`figHero.png`):**
   - Spaced eyebrow: `MADE FOR ONE PERSON, NOT EVERYONE`.
   - Dual-tone typography: *"Don't just send a message. Give them a moment."*
   - Interactive layered stationery card preview with working wax seal button.
   - Smooth scroll anchor: `DISCOVER` with guide line.
3. **Contrast Manifesto (`figsection2.png`):**
   - Deep espresso dark background transition.
   - Manifesto: *"The words were never the problem. It's the way we deliver them."*
   - Comparison columns: Chaotic chat streams vs. intentional private moments.
4. **Minimalist Line-Art Showcase (`figflowersection.png`):**
   - Side-by-side continuous-line feature cards:
     - `01 / Digital Flowers`: Animated SVG line flower that blooms on scroll.
     - `02 / Send a Hug`: Animated SVG line embrace with glowing heart.
5. **The Experience Library (`figsection3.png`):**
   - Numbered accordion rows (01 Love letters, 02 Open when, 03 Our story, 04 Ask them).
6. **The 3-Step Process (`figsection4.png`):**
   - Numbered progression: *Choose your moment* → *Make it theirs* → *Send the link*.
7. **Interactive Live Mini-Studio (`figsection5.png`):**
   - Live inputs (`WHO IS THIS FOR?`, `FROM`, Paper Mood swatches: Cream, Rose, Bordeaux).
   - Real-time 3D tilted stationery preview reflecting inputs instantly.
   - Ambient sound preview with audio equalizer pill (`PLAY OUR SONG`).
   - Seamless transition into the full Creator Studio.
8. **Cinematic Footer (`figfooter.png`):**
   - Closing emotional callout: *"There is someone you're thinking of."*
   - Direct link to `Make something for them →`.

---

## 4. The Creator Studio (Phase 1 MVP: The Digital Love Letter)

A dedicated, immersive creation environment where users craft unforgettable letters:

### 4.1 Step-by-Step Creation Wizard
1. **Recipient Persona:**
   - Recipient's First Name & Optional Endearing Nickname (e.g. "My Nora", "Alex").
   - Sender's Sign-off (e.g. "Always yours, M.").
2. **The Letter Editor (Stationery Interface):**
   - High-contrast editorial text area styled directly like physical stationery paper.
   - Thoughtful writing prompts & romantic spark starters (for creators experiencing writer's block).
   - Paragraph formatting, custom line breaks, and emphasis italics.
3. **Curated Atmosphere & Themes:**
   - **4 Color Palettes:** *Bordeaux & Ivory*, *Midnight Starlight*, *Tuscan Botanical*, *Rosewater & Cashmere*.
   - **Wax Seal Customization:** Seal color (Burgundy, Gold, Terracotta, Onyx) and embossed emblem (Heart, Botanical Fern, Monogram Initials).
   - **Ambient Effects:** Floating dust motes, subtle candlelight flicker, falling flower petals, or pure paper minimalism.
4. **Background Soundtrack Selector:**
   - Curated royalty-free acoustic piano, strings, and ambient tape loops.
   - Custom audio upload (MP3/WAV) or Spotify track link integration.
   - Volume control and preview listening.
5. **Memory Photo Gallery:**
   - Drag-and-drop photo uploader.
   - Instant-film / Polaroid styling with handwritten caption under each photograph.
   - Drag to reorder photos.

### 4.2 Split-Screen Live Preview Sandbox
- **Toggle Viewports:** Switch instantly between **Mobile Preview (iPhone frame)** and **Desktop Viewport**.
- Test audio fade-in, envelope unfolding, and scroll speed before finalizing.

### 4.3 Link Generation & Share Hub
- Instant generation of unique vanity URL: `adoreuoy.com/for/[name]-[hash]`.
- Direct Share Utilities:
  - One-click copy link.
  - Native WhatsApp button with pre-filled romantic greeting.
  - iMessage share link.
  - High-res QR code generator (downloadable PNG for printing on physical gifts).

---

## 5. The Recipient Experience (The Moment)

### 5.1 Stage 1: The Sealed Envelope (Zero-Distraction Gateway)
- Full-screen `100dvh` cinematic canvas.
- Display: 
  > *"Sarah, someone made something for you."*  
  > **[ Tap to Open Envelope ]**
- **Mobile Audio Unlock:** The tap gesture satisfies browser autoplay policies and begins audio fade-in via Web Audio API.

### 5.2 Stage 2: The Physical Unfolding Motion
- 3D wax seal cracks with gentle haptic/sound effect.
- Envelope flap folds open in 3D (`rotateX`).
- Letter smoothly slides out and fills the screen.

### 5.3 Stage 3: The Reading Experience
- Silk-smooth scrolling powered by Lenis.
- Staggered line-by-line reveal of prose.
- Polaroid photos tilt gently into view with subtle parallax depth.
- Tap-to-expand lightbox for photographs.

### 5.4 Stage 4: Climax & Emotional Interaction
- Sender's handwritten sign-off appears.
- **Recipient Reaction Pill:** A private, gentle response button:
  - ❤️ *"Loved this"* (Sends instant push notification / email to creator).
  - 💌 *"Write a whisper back"* (Optional 1-sentence reply stored for creator).

---

## 6. Creator Dashboard (`/dashboard` — Clerk Protected)

1. **"My Moments" Library:**
   - List of all created experiences with status badges: `Draft`, `Active`, `Opened`.
2. **Read Receipts & Delivery Insights:**
   - Timestamp of when the recipient opened the link for the first time.
   - Number of times opened / re-read.
   - Received reactions and whispers from the recipient.
3. **Moment Actions:**
   - Edit draft, duplicate moment, update background music, or archive.

---

## 7. Dynamic Social Previews (WhatsApp & iMessage Unfurls)

- Edge-computed dynamic metadata via Next.js `generateMetadata`:
  - `og:title`: *"A moment for [Recipient Name]"*
  - `og:description`: *"Someone made something special for you on AdoreUoy."*
  - `og:image`: Dynamically generated personalized Open Graph card (`@vercel/og`) showing recipient name and theme styling so the link looks incredible before it's even opened.

---

## 8. Future Experience Library (Post-MVP Roadmap)

| Experience | Interaction Mechanic |
| :--- | :--- |
| **Digital Flowers** | Interactive bouquet; recipient taps each flower to watch it bloom and read hidden notes. |
| **Send a Hug** | Sound & haptic pulse holding down the screen to send warmth across distance. |
| **Open When** | A series of digital sealed envelopes (*"Open when you miss me"*, *"Open when you can't sleep"*). |
| **Our Story** | Interactive timeline with milestones, photos, and music. |
| **Ask Them** | Interactive questions (*"Will you be my girlfriend?"*) with playful animated YES/NO interactions. |
| **Reasons I Love You** | Deck of tactile cards flipped one by one. |

---

## 9. Technology & Package Matrix

| Concern | Package / Service |
| :--- | :--- |
| **Frontend Framework** | Next.js 15+ (App Router), React 19, TypeScript |
| **Authentication** | `@clerk/nextjs` |
| **Animations & Timelines** | `motion/react` (Framer Motion), `gsap`, `@gsap/react` |
| **Smooth Scrolling** | `lenis` |
| **Icons & UI Primitives** | `lucide-react`, `@radix-ui/react-*` |
| **Dynamic OG Cards** | `@vercel/og` |
| **Backend & Database** | Node.js / Express or Next API Routes + PostgreSQL (Prisma/Drizzle) |
| **Media Storage** | Cloudinary or AWS S3 / Cloudflare R2 |
| **Audio Engine** | Web Audio API / `howler` |
