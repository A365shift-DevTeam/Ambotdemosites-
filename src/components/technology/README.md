# Technology Page - Image Sequence Instructions

This component system is designed to play a high-quality image sequence synchronized with scroll.

## 1. Image Assets
To enable the cinematic product view, you must provide the image sequence frames.

**Location:** `public/technology/sequence/`
**Naming Convention:** `frame_XXX.jpg` (e.g., `frame_001.jpg`, `frame_002.jpg`, ... `frame_200.jpg`)
**Total Frames:** 200 (Adjustable in `ImageSequence.jsx` constant `TOTAL_FRAMES`)

## 2. Fallback Mode
If images are missing or fail to load, the system automatically falls back to a **Procedural Engineering View** (Wireframe Schematic) so the development flow is not blocked.

## 3. Configuration
- To change the number of frames: Edit `TOTAL_FRAMES` in `src/components/technology/ImageSequence.jsx`.
- To change the file prefix/extension: Edit `FILE_PREFIX` and `FILE_EXT`.
- To adjust scroll speed/height: Edit `h-[600vh]` in `src/pages/Technology.jsx`.

## 4. Architecture
- **Technology.jsx**: Main scroll container & layout.
- **ImageSequence.jsx**: Canvas renderer (Images + Fallback). Uses `useMotionValueEvent` for performance.
- **ScrollOverlay.jsx**: Text & UI animations using `framer-motion` transforms.
