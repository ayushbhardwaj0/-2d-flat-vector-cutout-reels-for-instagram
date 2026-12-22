# 2D Flat Vector Cutout Reels for Instagram

Hindi mythology reels (1080x1920, 30 fps) in a **2D flat-vector cut-out (puppet)** style, made entirely in code with [Remotion](https://www.remotion.dev/).

## Royal style (`src/royal.tsx`)
- Glossy "oil-paint" gold dome crowns (`RoyalMukut`) with rubies, emeralds and pearl bands
- Softly shaded brown-skin kings (`RoyalKing`), one head or ten (`heads={10}` for Ravan)
- **Straight, natural arms** (`RArm`): one continuous limb, elbow bend capped at `MAX_BEND` (28°) so arms never zig-zag
- Dark maroon night background with peach moon, stars, palace silhouettes, fire and floating embers (`BgRoyalNight`)

## Quick start
```bash
npm install && npm i @fontsource/hind @fontsource/rozha-one
mkdir -p public/fonts && cp node_modules/@fontsource/hind/files/hind-devanagari-{600,700}-normal.woff2 node_modules/@fontsource/rozha-one/files/rozha-one-devanagari-400-normal.woff2 public/fonts/
# put your voice in public/voice.mp3, then:
node gen-sfx.mjs <seconds>
python3 tools/make_rms.py public/voice.mp3 src/rms.json
# edit src/data.ts (captions, titles, SFX) and src/scenes.tsx (scenes)
npx remotion render src/index.ts StoryVideo out/reel.mp4 --codec h264 --crf 20
```

`src/scenes.royal-sample.tsx` is the 12 s royal-style test; `src/scenes.example.tsx` is the original Vishnu example.

## 2.5D style (`skill/mythology-2-5d`)
Puffy cut-out puppets inside a real three.js 3D world, with its own code and guide in that folder.

![2.5D example](skill/mythology-2-5d/examples/neelkanth_sheet.jpg)
