# Feature 02: The Living Garden (Keepsake Vault & Viral Re-Gifting Loop)

## Core Philosophy
Real flowers wilt in 5 days; digital greeting cards get buried in chat histories. The Living Garden transforms affection into permanent, living digital heirlooms that can be revisited forever.

## 1. Zero-Auth Preservation
- When a recipient views their experience at `/for/[slug]`, they are presented with:
  > *"💐 Save to My Garden (Keep Forever)"*
- Requires zero initial authentication or forced sign-up to eliminate bounce friction.
- The botanical and sender message are instantly preserved in the local client garden vault (`adore_garden_items`).
- An optional account link allows syncing across multiple devices via Clerk.

## 2. Dashboard Garden Sanctuary (`/dashboard` -> Living Garden Tab)
- **Living Botanical Cards:**
  - Each preserved bouquet is displayed in an individual card featuring a real-time Three.js WebGL mini-canvas.
  - Interactive pill showing botanical variety (e.g. `🌸 Blushing Peony`) and vessel type (e.g. `🏺 Fluted Crystal`).
  - Metaphorical meaning & symbolism (e.g. *"Symbol: Prosperity, devotion, and blooming joy"*).
  - Original sender's handwritten quote and date received.
- **Inspect in 3D Modal:**
  - Full-screen 360° interactive rotation.
  - Inspect individual petal textures, reflections, and shadow nuances.
  - Read the full accompanying letter and whisper note.
- **Filter Tabs:**
  - `All Blooms`: Combined vault of all affection exchanges.
  - `Received with Love`: Blooms gifted to the user by partners or admirers.
  - `Sent by Me`: Blooms crafted and sent by the user to others.

## 3. The Viral Re-Gifting Loop
- Every card in the Living Garden and on the recipient page includes a prominent:
  > *"💌 Send a Bloom Back to [Sender]"*
- Clicking this button immediately redirects to the Creator Studio (`/create?type=flowers&for=[sender]`), pre-filling the original sender's name as the new recipient.
- This creates an organic, reciprocal cycle of digital gift-giving, multiplying product adoption without paid ads.

## 4. 3D GLTF Model Architecture & Creative Commons Attributions
- Real `.glb` binary assets stored in `adore-front/public/models/flowers/`.
- Dynamic loading via Three.js `GLTFLoader` with automatic bounding-box normalization, auto-centering, studio lighting, and download progress tracking.
- **Active 3D Botanical Roster:**
  1. `red_rose.glb` — Velvet Scarlet Rose *(Free starter tier)*
  2. `flower.glb` — Sunlit Meadow Bloom *(8 coins)*
  3. `happy_rose_day_my_snow_princessss.glb` — Snow Princess Romance Rose *(15 coins)*
  4. `bouquet.glb` — Grand Artisan Bouquet *(25 coins, CC BY 4.0 by Naira)*
  5. `stylized_3d_flower_basket_rapid_assets.glb` — Artisan Woven Basket *(30 coins)*
  6. `flower_bouquet.glb` — Royal Parisian Bouquet *(35 coins)*
  7. `wrapped_flower_bouquet.glb` — Parchment Wrapped Romance *(40 coins)*
  8. `mixed_flower_bouquet__downloadable_3d_scan.glb` — Living Botanical Photogrammetry *(50 coins)*
- **Third-Party 3D Model Credits & Licenses:**
  - **"Bouquet"** (`bouquet.glb`) — Created by **Naira** on Sketchfab (https://skfb.ly/oBUBA), licensed under [Creative Commons Attribution (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/).
  - Direct attribution displayed on the interactive 3D canvas and within the 3D inspection modal.


