#!/usr/bin/env bash
set -e; cd "$(dirname "$0")"; mkdir -p out voice
npm install --no-audit --no-fund; python3 -c "import numpy,scipy" 2>/dev/null || pip install -q numpy scipy
python3 -c "import skia" 2>/dev/null || { pip install -q skia-python; (apt-get update -q; apt-get install -y -q libegl1 libgl1 libfontconfig1) >/dev/null 2>&1 || true; }
command -v fluidsynth >/dev/null && [ -f /usr/share/sounds/sf2/FluidR3_GM.sf2 ] || { apt-get update -q; apt-get install -y -q fluidsynth fluid-soundfont-gm; } >/dev/null 2>&1 || echo "fluidsynth missing"
python3 -c "import mido" 2>/dev/null || pip install -q mido
command -v ffmpeg >/dev/null || echo "ffmpeg missing"; node -e "require('playwright')" 2>/dev/null || echo "playwright missing: npm i playwright && npx playwright install chromium"; echo ready
