#!/usr/bin/env python3
"""Build a full background score from a mood timeline (cross-fades between cues).
usage: score.py '<json [[mood, start, end], ...]>' <total_seconds> out.wav
moods: krodh dhyan utsav rahasya karuna darshan yuddh (see make_music.py).
Mix it under the voice afterwards: music at -17 dB, ducked to ~20% under speech (sidechaincompress), loudnorm -14 LUFS."""
import sys, json, wave, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from make_music import MOODS, SR, hp
tl, total, out = json.loads(sys.argv[1]), float(sys.argv[2]), sys.argv[3]
X = 0.8  # cross-fade seconds
buf = np.zeros(int((total + 1) * SR))
for mood, s, e in tl:
    d = e - s + X; x = MOODS[mood](d); x = hp(x, 35); x /= np.abs(x).max() + 1e-9
    n = len(x); f = int(X * SR); g = np.ones(n); g[:f] = np.linspace(0, 1, f); g[-f:] = np.linspace(1, 0, f)
    p = int(max(0, s - X / 2) * SR); m = min(n, len(buf) - p); buf[p:p + m] += (x * g)[:m] * 0.85
buf = buf[:int(total * SR)]; fo = int(SR * 1.5); buf[-fo:] *= np.linspace(1, 0, fo)
buf = np.tanh(buf * 1.05) / np.tanh(1.05) * 0.89
st = np.stack([buf, np.roll(buf, 220)], 1)
with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('wrote', out, total)
