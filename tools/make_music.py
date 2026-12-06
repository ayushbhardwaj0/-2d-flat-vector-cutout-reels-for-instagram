#!/usr/bin/env python3
"""Code-made Indian background-music cues (no samples needed).
usage: make_music.py <mood> <seconds> <out.wav>   mood: krodh | dhyan
krodh = Shiva's anger: fast damru rolls, pounding dhol, dhapli slaps, tanpura drone, rising shankh swell.
dhyan = calm meditation: slow tanpura (Pa-Sa-Sa-Sa), soft temple bell every 8 s."""
import sys, numpy as np, wave
SR = 44100
def env(n, a, d):  # attack/decay envelope (samples)
    e = np.ones(n); a = max(1, min(int(a), n // 2)); d = max(1, min(int(d), n // 2))
    e[:a] = np.linspace(0, 1, a); e[-d:] *= np.linspace(1, 0, d); return e
def tanpura(f0, dur, seed=0):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    rng = np.random.default_rng(seed)
    for k in range(1, 16):  # rich jawari buzz: many harmonics with slow shimmer
        amp = (1 / k ** 0.8) * (1 + 0.35 * np.sin(2 * np.pi * (0.13 + 0.03 * k) * t + rng.random() * 6))
        out += amp * np.sin(2 * np.pi * f0 * k * t + rng.random() * 6)
    return out * env(n, SR * 0.4, SR * 1.2) / 6
def tanpura_cycle(sa, dur, pluck=1.6):
    n = int(dur * SR); out = np.zeros(n); notes = [sa * 1.5 / 2, sa, sa, sa / 2]; i = 0; pos = 0
    while pos < n:
        seg = tanpura(notes[i % 4], pluck * 2.5, seed=i); m = min(len(seg), n - pos); out[pos:pos + m] += seg[:m] * 0.6; pos += int(pluck * SR); i += 1
    return out
def dhol(f=70, dur=0.45, hard=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    pitch = f * (1 + 1.6 * np.exp(-t * 28))
    body = np.sin(2 * np.pi * np.cumsum(pitch) / SR) * np.exp(-t * 7)
    click = np.random.default_rng(1).normal(0, 1, n) * np.exp(-t * 90) * 0.5
    return (body + click) * hard
def dhapli(dur=0.18):
    n = int(dur * SR); t = np.arange(n) / SR; r = np.random.default_rng(2).normal(0, 1, n)
    ring = np.sin(2 * np.pi * 420 * t) * 0.4
    return (r * 0.7 + ring) * np.exp(-t * 30)
def damru_roll(dur=0.9, rate=22):
    n = int(dur * SR); out = np.zeros(n); hit = int(SR / rate)
    for j, p in enumerate(range(0, n, hit)):
        m = min(int(0.06 * SR), n - p); t = np.arange(m) / SR; f = 380 + 160 * ((j % 2) * 1.0) + 120 * np.sin(j / 3)
        out[p:p + m] += np.sin(2 * np.pi * f * t) * np.exp(-t * 55) * (0.55 + 0.45 * (j % 2))
    return out * env(n, SR * 0.05, SR * 0.15)
def shankh(dur=3.0, f=233):
    n = int(dur * SR); t = np.arange(n) / SR; v = 1 + 0.004 * np.sin(2 * np.pi * 5 * t)
    s = sum((1 / k) * np.sin(2 * np.pi * f * k * v * t) for k in range(1, 8))
    return s * env(n, SR * 1.2, SR * 0.6) / 3
def bell(dur=4.0, f=880):
    n = int(dur * SR); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for a, r, d in [(1, 1, 1.2), (0.6, 2.76, 2.0), (0.4, 5.4, 3.5), (0.3, 1.5, 1.6)]) / 2.3
def mix_at(buf, x, sec, g=1.0):
    p = int(sec * SR); m = min(len(x), len(buf) - p)
    if m > 0: buf[p:p + m] += x[:m] * g
def krodh(D):
    buf = np.zeros(int(D * SR)); bpm = 152; beat = 60 / bpm
    buf += tanpura_cycle(138.6, D, pluck=1.1) * 0.55
    t = 0.0; i = 0
    while t < D:
        hard = 1.0 if i % 4 == 0 else 0.7
        mix_at(buf, dhol(62 if i % 4 in (0, 2) else 95, hard=hard), t, 0.9)
        if i % 2: mix_at(buf, dhapli(), t + beat / 2, 0.45)
        if i % 8 == 6: mix_at(buf, damru_roll(beat * 2), t, 0.6)
        t += beat; i += 1
    for s in np.arange(0, D, beat * 16): mix_at(buf, shankh(min(3, D - s)), s, 0.35)
    return buf
def dhyan(D):
    buf = tanpura_cycle(130.8, D, pluck=1.8) * 0.8
    for s in np.arange(0.5, D, 8): mix_at(buf, bell(), s, 0.25)
    return buf
if __name__ == '__main__':
    mood, D, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    x = {'krodh': krodh, 'dhyan': dhyan}[mood](D)
    x = np.tanh(x * 1.2); x /= np.abs(x).max() + 1e-9; x *= 0.89
    fade = int(SR * 1.0); x[-fade:] *= np.linspace(1, 0, fade)
    st = np.stack([x, np.roll(x, 220)], 1)  # light stereo width
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    print('wrote', out, D, 's')
