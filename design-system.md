# AdoreUoy — Design System & Visual Themes Specification

This document defines the official visual identity, curated color palettes, typography scales, textures, and templates for AdoreUoy.

---

## 1. Aesthetic Direction: "Cinematic Modern Stationery"

AdoreUoy is designed around the tactile romance of **high-end bespoke stationery** (linen paper, wax seals, calligraphy, deckled edges) blended with **cinematic interactive digital art** (subtle lighting, depth of field, gentle physics).

### Rules of Engagement:
- **Never childish:** Avoid neon bubblegum pinks or cartoonish emojis.
- **Never corporate:** No sharp cold grays, generic blue buttons, or SaaS-like dashboard aesthetics.
- **High emotional contrast:** Deep, rich inks over warm, tactile, textured paper.

---

## 2. Curated Color Themes (The Core 4 Templates)

AdoreUoy experiences allow the creator to select a signature atmospheric theme. Each theme is engineered with accessible contrast ratios and emotional resonance:

### Theme 01: "Bordeaux & Ivory" *(The Signature Romantic)*
*The quintessential intimate confession. Warm candlelight, handwritten letters, and vintage wine.*

| Token Name | Hex Code | HSL | Usage |
| :--- | :--- | :--- | :--- |
| `--color-paper-bg` | `#FAF6F0` | `38°, 38%, 96%` | Canvas & envelope exterior (warm cream) |
| `--color-paper-surface`| `#FFFFFF` | `0°, 0%, 100%` | Unfolded letter sheet |
| `--color-ink-primary` | `#1A1616` | `0°, 9%, 10%` | Primary letter text (warm charcoal) |
| `--color-ink-secondary`| `#6B5E59` | `18°, 9%, 39%` | Dates, captions, subheadings |
| `--color-accent` | `#5B1924` | `350°, 57%, 23%` | Deep French Bordeaux (wax seal, highlights) |
| `--color-accent-soft` | `#E8D5D8` | `349°, 27%, 87%` | Subtle borders, photo frame mats |
| `--color-gold` | `#C5A059` | `40°, 48%, 56%` | Foil borders, metallic sheen, stars |

---

### Theme 02: "Midnight Starlight" *(The Nocturnal Romance)*
*For midnight thoughts, long-distance longing, and cosmic intimacy. Deep velvet skies and warm starlight.*

| Token Name | Hex Code | HSL | Usage |
| :--- | :--- | :--- | :--- |
| `--color-paper-bg` | `#0D1117` | `216°, 28%, 7%` | Velvet midnight background |
| `--color-paper-surface`| `#161B22` | `215°, 21%, 11%` | Elevated card & letter surface |
| `--color-ink-primary` | `#F0E6D2` | `39°, 52%, 88%` | Starlight parchment text |
| `--color-ink-secondary`| `#8B949E` | `213°, 7%, 58%` | Subtitles & timestamps |
| `--color-accent` | `#D4AF37` | `46°, 65%, 52%` | Celestial antique gold (buttons, seals) |
| `--color-accent-soft` | `#1F2937` | `215°, 28%, 17%` | Card borders & dividers |
| `--color-glow` | `rgba(212,175,55,0.15)` | — | Ambient celestial glow behind photos |

---

### Theme 03: "Tuscan Botanical" *(The Earthy & Poetic)*
*Sun-drenched olive groves, pressed wildflowers, linen tablecloths, and tender vulnerability.*

| Token Name | Hex Code | HSL | Usage |
| :--- | :--- | :--- | :--- |
| `--color-paper-bg` | `#F4F0E8` | `40°, 27%, 93%` | Warm raw linen |
| `--color-paper-surface`| `#FCFAF7` | `36°, 40%, 98%` | Pressed watercolor paper |
| `--color-ink-primary` | `#2D2B28` | `36°, 6%, 17%` | Dark espresso ink |
| `--color-ink-secondary`| `#6E6961` | `36°, 7%, 41%` | Botanical annotations |
| `--color-accent` | `#3D4A3E` | `125°, 10%, 26%` | Deep eucalyptus & sage green |
| `--color-accent-soft` | `#D9DFD8` | `111°, 11%, 86%` | Subtle leaf tints & photo mats |
| `--color-terracotta` | `#A65B47` | `12°, 39%, 46%` | Wax seal & emotional callouts |

---

### Theme 04: "Rosewater & Cashmere" *(The Ethereal & Modern)*
*Soft morning light, silk ribbons, fresh peonies, and whisper-soft tenderness.*

| Token Name | Hex Code | HSL | Usage |
| :--- | :--- | :--- | :--- |
| `--color-paper-bg` | `#F9F4F4` | `0°, 22%, 97%` | Soft cashmere mist |
| `--color-paper-surface`| `#FFFFFF` | `0°, 0%, 100%` | Crisp cotton stationery |
| `--color-ink-primary` | `#241E20` | `340°, 9%, 13%` | Plum-tinted charcoal |
| `--color-ink-secondary`| `#7D6F73` | `343°, 6%, 46%` | Subdued metadata |
| `--color-accent` | `#9E5467` | `344°, 31%, 48%` | Muted vintage rose |
| `--color-accent-soft` | `#F2DFE4` | `345°, 45%, 91%` | Velvet ribbons & chip badges |
| `--color-gold` | `#D1AC66` | `39°, 54%, 61%` | Gold rim & stamp imprint |

---

## 3. Typography Architecture

```
Headline / Narrative Hero:
  Font: "Cormorant Garamond", serif
  Styles: 400 (Regular), 400 Italic, 600 (SemiBold)
  Usage: Recipient greetings, core love-letter prose, emotional climaxes

Body / Reading Prose:
  Font: "Newsreader" or "Lora", serif
  Styles: 400 (Regular), 400 Italic
  Usage: Long-form letter body text, captions

UI Controls, Metadata & Buttons:
  Font: "Plus Jakarta Sans" or "Inter", sans-serif
  Styles: 400, 500, 600
  Letter Spacing: +0.02em to +0.08em (uppercase badges)
  Usage: "Tap to Open", music player pills, studio editor inputs

Signature / Personal Mark:
  Font: "Playfair Display Italic" or "Great Vibes", cursive/handwritten
  Usage: Sender's sign-off ("Always yours, Alex")
```

---

## 4. Tactile Textures & UI Elements

1. **Subtle Paper Grain:** Micro-noise SVG pattern overlay (`opacity: 0.035`, `pointer-events: none`) giving the screen the physical warmth of 300gsm cotton rag paper.
2. **The 3D Wax Seal:** A circular wax seal with an embossed monogram or botanical emblem, slight radial gradient, and soft drop shadow (`filter: drop-shadow(0 8px 16px rgba(0,0,0,0.15))`).
3. **Deckled Edges:** Organic, torn-paper CSS clip-paths or SVGs for the letter edges.
4. **Vintage Polaroid Frames:** Photos wrapped in ivory borders with a larger bottom margin (`padding: 12px 12px 32px 12px`), handwritten caption font, and a -2° to +2° randomized CSS tilt.
5. **The Envelope:** Two-layer SVG origami folding geometry (Back flap, Card insert, Front pocket, Top seal flap).

---

## 5. Motion Presets (The "Emotional Timing" Matrix)

| Interaction | Duration | Easing | Feeling |
| :--- | :--- | :--- | :--- |
| **Wax Seal Break** | `600ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Tactile snap & lift |
| **Flap Unfolding** | `1000ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Gentle, graceful reveal |
| **Letter Slide-Up**| `1200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Cinematic, slow anticipation |
| **Prose Fade-In** | `800ms` per line | `easeOut` (stagger `150ms`) | Reading pace, tender |
| **Polaroid Tilt** | `400ms` | Spring (`damping: 15, stiffness: 120`) | Floating, physical object |
