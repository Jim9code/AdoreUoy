# Feature 03: The "Experience Coins" Monetization Model

## Core Philosophy
Monthly subscriptions fail for relationship and affection apps because romantic moments are episodic and heartfelt, not daily productivity tasks. Forcing a recurring subscription causes cognitive dissonance and subscription anxiety. Instead, a pay-as-you-love one-time credit economy maximizes conversion, user joy, and long-term retention.

## 1. Experience Coins Currency (🪙)
- Creators hold an ongoing balance of Experience Coins.
- New creators receive a generous starter balance of **50 Coins** to explore the experience and send their first creation immediately.
- The balance is visible in the creator header and dashboard navigation.

## 2. Coin Bundles (`CoinStoreModal.tsx`)
| Pack Name | Coins | Bonus | Price | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Spark Bouquet** | 50 | 0 | **$4.99** | Sending 2–3 bespoke luxury moments |
| **Devotion Bundle** | 150 | +30 free (180 total) | **$9.99** | *Most Popular*: Full luxury bouquets, vases & voice capsules |
| **Eternal Keepsake** | 400 | +100 free (500 total) | **$19.99** | *Best Value*: Year-round surprises & rare botanicals |

## 3. Spending & Pricing Matrix
| Asset / Add-on | Coin Price | Status |
| :--- | :--- | :--- |
| Scarlet Rose & White Gardenia | **0 🪙** | Free Starter |
| The Soul Hug (Heartbeat) | **0 🪙** | Free Starter |
| Artisan Parchment Wrap | **0 🪙** | Free Starter |
| Black Baccara Rose (👑 PRO) | **15 🪙** | Premium Velvet Shading |
| French Blushing Peony (👑 PRO) | **15 🪙** | Multi-layer Petals |
| Sunlit Provence Sunflower (👑 PRO) | **15 🪙** | Radiant Warmth Shading |
| Fluted Crystal Keepsake Vase | **10 🪙** | Optical Refraction & Reflection |
| Custom Audio Voice Note Capsule | **10 🪙** | Dedicated Web Audio Player |
| Keep Forever in Living Garden | **FREE** | 100% Free for Recipient |

## 4. Creator Flow Integration
- During creation in `/create`:
  - Step 0 highlights coin prices directly on cards (e.g. `👑 15 🪙`).
  - Step 4 displays an itemized cost calculation and compares against current balance.
  - If the user has insufficient coins, clicking the finalize button immediately opens `CoinStoreModal` without losing any text, customization, or progress.
  - Upon coin purchase, coins are credited instantly and the creation completes seamlessly.
