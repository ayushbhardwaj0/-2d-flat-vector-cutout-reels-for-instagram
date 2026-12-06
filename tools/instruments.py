#!/usr/bin/env python3
"""Indian instrument library made in code (no samples). Every instrument = a function returning a mono note/stroke at SR.
usage: instruments.py tour out.wav            -> every instrument playing a short phrase, one after another
       instruments.py <name> out.wav [secs]   -> one instrument phrase
Rule (user): acoustic-sounding only - no electronic hum, buzz, wobble or beam-like tones."""
import sys, wave, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from make_music import (SR, SA, env, lp, hp, bp, reverb, mix_at, dhol_bass, dhol_tilli, damru3, bansuri, santoor,
                        manjira, bell, tabla_bol, tanpura_cycle)
R = np.random.default_rng
def ks(f, dur, damp=0.996, bright=0.5, seed=0):
    """Karplus-Strong plucked string (natural string decay)."""
    n = int(dur * SR); p = max(2, int(SR / f)); rng = R(seed)
    buf = rng.uniform(-1, 1, p); buf = lp(buf, 1500 + bright * 8000) if p > 30 else buf
    out = np.zeros(n); b = list(buf); idx = 0
    for i in range(n):
        v = b[idx]; nxt = b[(idx + 1) % p]; b[idx] = damp * 0.5 * (v + nxt); out[i] = v; idx = (idx + 1) % p
    return out * (1 - np.exp(-np.arange(n) / SR * 800))
def sitar(f, dur=1.6, seed=0):
    s = ks(f, dur, 0.997, 0.9, seed); jawari = np.tanh(s * 3) * 0.25  # bridge buzz (acoustic, not electronic)
    symp = sum(ks(f * r, dur, 0.998, 0.4, seed + k) * 0.08 for k, r in enumerate((1.5, 2, 3)))  # sympathetic strings
    t = np.arange(len(s)) / SR; meend = 1 + 0.03 * np.minimum(1, t / 0.5) * (seed % 2)
    return lp(s + jawari + symp, 7000)
def veena(f, dur=2.0, seed=0): return lp(ks(f, dur, 0.998, 0.6, seed) * 1.1 + ks(f * 2, dur, 0.997, 0.4, seed + 9) * 0.25, 5000)
def sarod(f, dur=1.4, seed=0): return lp(ks(f, dur, 0.995, 1.0, seed), 6000) * 1.1
def ektara(f, dur=1.0, seed=0): return lp(np.tanh(ks(f, dur, 0.993, 0.7, seed) * 2.5), 4500)
def sarangi(f, dur=1.6):
    """bowed: smooth harmonic tone with slow bow swell and gentle (natural) vibrato, filtered warm."""
    n = int(dur * SR); t = np.arange(n) / SR; v = 1 + 0.006 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
    ph = 2 * np.pi * np.cumsum(f * v) / SR
    tone = sum((1 / k) * np.sin(k * ph) for k in range(1, 10))
    bow = bp(R(int(f)).normal(0, 1, n), f, f * 4) * 0.05
    return lp(tone * 0.5 + bow, 3500) * env(n, SR * 0.25, SR * 0.3)
def harmonium(f, dur=1.2):
    """reed organ: square-ish reed tone through a warm low-pass, bellows breath; no vibrato (avoids electronic wobble)."""
    n = int(dur * SR); t = np.arange(n) / SR
    tone = sum((1 / k) * np.sin(2 * np.pi * f * k * t) for k in range(1, 12, 2)) + 0.4 * sum((1 / k) * np.sin(2 * np.pi * f * k * 2 * t) for k in (1, 3))
    air = bp(R(int(f) + 1).normal(0, 1, n), 500, 2500) * 0.03
    return lp(tone * 0.45 + air, 2800) * env(n, SR * 0.08, SR * 0.15)
def shehnai(f, dur=1.2):
    """double-reed: bright nasal tone shaped by two formants, soft breath."""
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for k in range(1, 16):
        fk = f * k; a = np.exp(-((fk - 1300) / 500) ** 2) + 0.7 * np.exp(-((fk - 2700) / 600) ** 2) + 0.3 / k
        out += a * np.sin(2 * np.pi * fk * t)
    return lp(out * 0.18 + bp(R(3).normal(0, 1, n), 1000, 4000) * 0.02, 6000) * env(n, SR * 0.05, SR * 0.12)
def mridangam(stroke='tha', hard=1.0, seed=0):
    n = int(0.6 * SR); t = np.arange(n) / SR
    if stroke == 'tha': return (np.sin(2 * np.pi * 110 * t) * np.exp(-t * 9) + bp(R(seed).normal(0, 1, n), 200, 1200) * np.exp(-t * 50) * 0.4) * hard
    if stroke == 'dhi': return sum(a * np.sin(2 * np.pi * SA * 2 * r * t) * np.exp(-t * d) for a, r, d in [(1, 1, 7), (0.5, 2, 9), (0.3, 3, 12)]) * 0.6 * hard
    return bp(R(seed).normal(0, 1, n), 800, 4000) * np.exp(-t * 70) * 0.5 * hard
def pakhawaj(stroke='dha', hard=1.0, seed=0):
    x = dhol_bass(hard) * 0.7; y = mridangam('dhi', hard * 0.8, seed); m = min(len(x), len(y)); x[:m] += y[:m] * 0.8; return lp(x, 5000)
def ghungroo(hard=1.0, seed=0):  # cluster of tiny bells (ankle bells)
    n = int(0.35 * SR); t = np.arange(n) / SR; rng = R(seed)
    return sum(np.sin(2 * np.pi * rng.uniform(4000, 7500) * t + rng.uniform(0, 6)) * np.exp(-t * rng.uniform(12, 25)) * (t > rng.uniform(0, 0.02)) for _ in range(9)) * 0.08 * hard
def chimta(hard=1.0, seed=0):  # tongs with jingles
    n = int(0.4 * SR); t = np.arange(n) / SR; g = np.zeros(n); gg = ghungroo(hard, seed); g[:len(gg)] = gg[:n]; return (g * 1.4 + np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 18) * 0.15) * hard
def khartal(hard=1.0, seed=0):
    n = int(0.15 * SR); t = np.arange(n) / SR; return (bp(R(seed).normal(0, 1, n), 1500, 5000) * np.exp(-t * 55) * 0.5 + ghungroo(0.5, seed)[:n]) * hard
def jhanj(hard=1.0, seed=0):  # big temple cymbals
    n = int(1.6 * SR); t = np.arange(n) / SR; return hp(R(seed).normal(0, 1, n), 2500) * np.exp(-t * 2.8) * 0.25 * hard + sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 2) for f in (2370, 3310, 4890)) * 0.05 * hard
def gong(dur=5.0):  # temple gong: many inharmonic partials, slow bloom
    n = int(dur * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) * (1 - np.exp(-t * b)) for a, f, d, b in [(1, 98, 0.6, 30), (0.6, 157, 0.8, 8), (0.5, 233, 1.0, 5), (0.35, 311, 1.3, 4), (0.25, 452, 1.6, 3)]) * 0.35
def nagada(hard=1.0): return hp(dhol_bass(hard), 40) * 1.1
def khol(hard=1.0, seed=0):  # Bengali clay drum: bass + bright treble skin
    x = dhol_bass(hard) * 0.6; y = mridangam('dhi', hard * 0.7, seed); m = min(len(x), len(y)); x[:m] += y[:m]; return x
SCALE = [0, 2, 4, 5, 7, 9, 11, 12]
def phrase(fn, base, notes=(0, 2, 4, 7, 4, 2, 0), step=0.35, dur=1.0):
    buf = np.zeros(int((len(notes) * step + dur + 0.5) * SR))
    for i, d in enumerate(notes): mix_at(buf, fn(base * 2 ** (SCALE[d % 8] / 12), dur), i * step, 0.6)
    return buf
def rhythm(fn, pattern, step=0.22, reps=2):
    buf = np.zeros(int((len(pattern) * step * reps + 1.2) * SR))
    for r in range(reps):
        for i, p in enumerate(pattern):
            if p: mix_at(buf, fn(p, i + r * 50), (r * len(pattern) + i) * step, 0.7)
    return buf
INSTRUMENTS = {
    'sitar': lambda: phrase(lambda f, d: sitar(f, 1.6), SA * 2, step=0.4),
    'veena': lambda: phrase(lambda f, d: veena(f, 2.0), SA, step=0.45),
    'sarod': lambda: phrase(lambda f, d: sarod(f, 1.4), SA * 2, step=0.3),
    'ektara': lambda: rhythm(lambda h, s: ektara(SA, 0.9, s), [1, 0, 1, 1, 0, 1, 0, 1], 0.25),
    'sarangi': lambda: phrase(lambda f, d: sarangi(f, 0.9), SA * 2, step=0.6),
    'harmonium': lambda: phrase(lambda f, d: harmonium(f, 0.6) + harmonium(f * 1.5, 0.6) * 0.5, SA * 2, step=0.5),
    'shehnai': lambda: phrase(lambda f, d: shehnai(f, 0.55), SA * 4, step=0.5),
    'bansuri': lambda: phrase(lambda f, d: bansuri(f, 0.55), SA * 4, step=0.5),
    'santoor': lambda: phrase(lambda f, d: santoor(f, 1.0), SA * 4, step=0.18, notes=(0, 2, 4, 7, 9, 7, 4, 2, 0, 4, 7, 12 % 8)),
    'tanpura': lambda: tanpura_cycle(SA, 6, 1.4),
    'tabla': lambda: rhythm(lambda b, s: tabla_bol(b, 1.0, s), ['dha', 'dhin', 'dhin', 'dha', 'dha', 'dhin', 'dhin', 'dha', 'dha', 'tin', 'tin', 'na', 'na', 'dhin', 'dhin', 'dha'], 0.2, 1),
    'dholak': lambda: rhythm(lambda b, s: (dhol_bass(1) * 0.6 if b == 1 else dhol_tilli(0.8)), [1, 2, 2, 1, 2, 2, 1, 2], 0.2),
    'dhol': lambda: rhythm(lambda b, s: (dhol_bass(1.1) if b == 1 else dhol_tilli(1.0)), [1, 0, 2, 1, 2, 0, 1, 2], 0.18),
    'damru': lambda: rhythm(lambda b, s: damru3(345 if s % 3 == 0 else 405, 1.0, s), [1] * 18, 0.13, 1),
    'mridangam': lambda: rhythm(lambda b, s: mridangam(b, 1.0, s), ['tha', 'dhi', 'ki', 'tha', 'dhi', 'ki', 'tha', 'dhi'], 0.22),
    'pakhawaj': lambda: rhythm(lambda b, s: pakhawaj(b, 1.0, s), [1, 0, 1, 1, 0, 1, 1, 0], 0.25),
    'khol': lambda: rhythm(lambda b, s: khol(1.0, s), [1, 0, 1, 0, 1, 1, 0, 1], 0.22),
    'nagada': lambda: rhythm(lambda b, s: nagada(1.0 if b == 1 else 0.7), [1, 0, 2, 0, 1, 2, 1, 0], 0.25),
    'manjira': lambda: rhythm(lambda b, s: manjira(1.0), [1, 0, 1, 0, 1, 0, 1, 0], 0.22),
    'jhanj': lambda: rhythm(lambda b, s: jhanj(1.0, s), [1, 0, 0, 0, 1, 0, 0, 0], 0.3, 1),
    'ghungroo': lambda: rhythm(lambda b, s: ghungroo(1.0, s), [1, 1, 0, 1, 1, 0, 1, 0], 0.18),
    'chimta': lambda: rhythm(lambda b, s: chimta(1.0, s), [1, 0, 1, 1, 0, 1, 0, 1], 0.2),
    'khartal': lambda: rhythm(lambda b, s: khartal(1.0, s), [1, 1, 0, 1, 1, 0, 1, 1], 0.14),
    'ghanti (temple bell)': lambda: sum([np.pad(bell(3.0, f), (int(i * 0.9 * SR), int(3 * SR)))[:int(4.5 * SR)] for i, f in enumerate((880, 660, 990))]),
    'gong': lambda: gong(5.0),
}
def write(x, out):
    x = hp(x, 30); x = x / (np.abs(x).max() + 1e-9) * 0.85
    st = np.stack([x, np.roll(x, 180)], 1)
    with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
if __name__ == '__main__':
    what, out = sys.argv[1], sys.argv[2]
    if what == 'tour':
        parts = []
        for name, fn in INSTRUMENTS.items():
            x = reverb(fn(), 1.2, 0.18); x = x / (np.abs(x).max() + 1e-9) * 0.8; parts += [x[:int(5.5 * SR)], np.zeros(int(0.6 * SR))]
            print(len(parts) // 2, name)
        write(np.concatenate(parts), out)
    else:
        write(reverb(INSTRUMENTS[what](), 1.2, 0.18), out)
