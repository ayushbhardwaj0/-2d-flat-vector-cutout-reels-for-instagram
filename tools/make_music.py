#!/usr/bin/env python3
"""Code-made Indian background-music cues (no samples needed).
usage: make_music.py <mood> <seconds> <out.wav>   mood: krodh | dhyan
krodh = Shiva's anger: fast damru rolls, pounding dhol, dhapli slaps, tanpura drone, rising shankh swell.
dhyan = calm meditation: slow tanpura (Pa-Sa-Sa-Sa), soft temple bell every 8 s."""
import sys, numpy as np, wave
SR = 44100
SA = 146.83  # D3 tonic (defined early for defaults)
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

# ---------- krodh v2: cinematic tandav (more natural drums, reverb, dark drone, build-ups) ----------
from scipy.signal import butter, lfilter, fftconvolve
def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def hp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def bp(x, lo, hi, o=2): b, a = butter(o, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def reverb(x, sec=1.8, wet=0.28, seed=5):
    n = int(sec * SR); rng = np.random.default_rng(seed); ir = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 3.2)
    ir = lp(ir, 5000); ir /= np.abs(ir).sum() ** 0.5 * 20
    return x * (1 - wet) + fftconvolve(x, ir)[:len(x)] * wet * 4
def dhol_bass(hard=1.0):  # dagga side: deep boom with pitch glide + skin slap
    n = int(0.7 * SR); t = np.arange(n) / SR; f = 55 + 70 * np.exp(-t * 18)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)
    slap = bp(np.random.default_rng(3).normal(0, 1, n), 150, 900) * np.exp(-t * 60) * 0.6
    return (body + slap) * hard
def dhol_tilli(hard=1.0):  # thin stick side: sharp crack
    n = int(0.25 * SR); t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 310 * t) * np.exp(-t * 26) * 0.5
    crack = bp(np.random.default_rng(4).normal(0, 1, n), 1200, 5000) * np.exp(-t * 70)
    return (tone + crack) * hard
def damru_hit(f=520, seed=0):  # small two-headed drum struck by beads: pitched knock + rattle
    n = int(0.12 * SR); t = np.arange(n) / SR
    knock = np.sin(2 * np.pi * (f * (1 + 0.35 * np.exp(-t * 60))) * t) * np.exp(-t * 38)
    rattle = bp(np.random.default_rng(seed).normal(0, 1, n), 2000, 6000) * np.exp(-t * 45) * 0.35
    return knock + rattle
def damru_roll2(dur, rate=16):
    n = int(dur * SR); out = np.zeros(n); step = SR / rate
    for j in range(int(n / step)):
        p = int(j * step); h = damru_hit(470 if j % 2 else 560, seed=j); m = min(len(h), n - p)
        out[p:p + m] += h[:m] * (0.6 + 0.4 * (j / max(1, n / step)))  # crescendo
    return out
def drone(f0, D):  # dark sustained drone: detuned saws through a slowly opening low-pass
    t = np.arange(int(D * SR)) / SR
    saw = sum((np.mod(f0 * d * t, 1) * 2 - 1) for d in (1, 1.004, 0.996, 2.003))
    sub = np.sin(2 * np.pi * f0 / 2 * t) * 0.8
    out = lp(saw * 0.25, 600) + sub
    return out * (0.6 + 0.4 * np.minimum(1, t / max(1, D * 0.6)))
def swell(dur=2.0):  # reverse-cymbal style riser
    n = int(dur * SR); x = hp(np.random.default_rng(9).normal(0, 1, n), 3000)
    return x * np.linspace(0, 1, n) ** 3
def krodh2(D):
    buf = np.zeros(int(D * SR)); bpm = 132; beat = 60 / bpm; bar = beat * 4
    buf += drone(69.3, D) * 0.35 + tanpura_cycle(138.6, D, pluck=1.4) * 0.35
    # tandav groove: DHA . ge DHA | na ti DHA ka   (B = bass, T = tilli)
    patt = [('B', 0), ('T', 0.75), ('B', 1), ('T', 1.5), ('T', 2), ('B', 2.5), ('B', 3), ('T', 3.5)]
    k = 0; t0 = 0.0
    while t0 < D:
        inten = min(1.0, 0.55 + t0 / D)
        for kind, off in patt:
            tt = t0 + off * beat
            mix_at(buf, dhol_bass(1.0 if off == 0 else 0.75) if kind == 'B' else dhol_tilli(0.8), tt, 0.85 * inten)
        if k % 2 == 1: mix_at(buf, damru_roll2(bar * 0.5), t0 + bar * 0.5, 0.55 * inten)
        if k % 4 == 3: mix_at(buf, swell(bar), t0, 0.18)
        if k % 4 == 0: mix_at(buf, shankh(min(2.5, D - t0), f=207.6), t0, 0.22)
        t0 += bar; k += 1
    return reverb(buf, 1.6, 0.25)

# ---------- krodh v3: matched to the user's reference reel (damru-led, ~150 bpm, damru pitch 340-420 Hz, drone ~C#3) ----------
def damru3(f, accent=1.0, seed=0):
    n = int(0.16 * SR); t = np.arange(n) / SR; rng = np.random.default_rng(seed)
    fm = f * (1 + 0.06 * np.exp(-t * 40))
    tone = np.sin(2 * np.pi * np.cumsum(fm) / SR) + 0.35 * np.sin(2 * np.pi * np.cumsum(fm * 1.59) / SR) * np.exp(-t * 30)
    skin = bp(rng.normal(0, 1, n), 300, 3500) * 0.6 + bp(rng.normal(0, 1, n), 3000, 7000) * 0.25 * np.exp(-t * 20)
    out = (tone * 0.8 + skin) * np.exp(-t * 32)
    return lp(out, 8000) * accent
def krodh3(D):
    buf = np.zeros(int(D * SR)); bpm = 150; beat = 60 / bpm
    buf += hp(tanpura_cycle(277.2, D, pluck=1.2), 120) * 0.4  # no synth drone (user: no humming/beam tones)
    # damru: continuous triplet roll (dum-da-ra) alternating the two heads, pitch squeezed up and down by the player's grip
    step = beat / 3; i = 0; tt = 0.0
    while tt < D:
        squeeze = 1 + 0.12 * np.sin(2 * np.pi * tt / (beat * 8))
        head = 345 if i % 3 == 0 else (405 if i % 3 == 1 else 375)
        acc = 1.0 if i % 3 == 0 else 0.62
        if i % 24 in (21, 22): acc *= 0.5
        mix_at(buf, damru3(head * squeeze, acc, seed=i), tt, 0.9)
        tt += step; i += 1
    # deep drum on 1 and the "and" of 3, crack on 2 and 4
    tb = 0.0; k = 0
    while tb < D:
        for off, kind in [(0, 'B'), (1, 'T'), (2.5, 'B'), (3, 'T')]:
            mix_at(buf, hp(dhol_bass(0.9), 90) * 0.95 if kind == 'B' else dhol_tilli(0.55), tb + off * beat, 0.4)
        tb += beat * 4; k += 1
    return reverb(hp(lp(buf, 10000), 60), 1.4, 0.22)


# ---------- tabla (dayan = right high drum tuned to Sa, bayan = left bass drum with pitch glide) ----------
def tabla_na(f=SA * 2, hard=1.0, seed=0):  # dayan "na/ta": bright ringing stroke with the syahi's harmonic overtones
    n = int(0.6 * SR); t = np.arange(n) / SR; rng = np.random.default_rng(seed)
    tone = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for a, r, d in [(1, 1, 6), (0.55, 2, 8), (0.35, 3, 10), (0.25, 4, 12), (0.15, 5, 14)])
    snap = bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-t * 120) * 0.5
    return (tone * 0.6 + snap) * hard
def tabla_tin(f=SA * 2, hard=1.0): n = int(0.35 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t * 10) * 0.55 * hard
def tabla_te(hard=1.0, seed=0):  # closed dry stroke
    n = int(0.12 * SR); t = np.arange(n) / SR; return bp(np.random.default_rng(seed).normal(0, 1, n), 600, 3000) * np.exp(-t * 60) * 0.5 * hard
def tabla_ge(hard=1.0, glide=1.0):  # bayan: deep 'ge' with the palm-press pitch glide
    n = int(0.9 * SR); t = np.arange(n) / SR; f = 85 * (1 + 0.35 * glide * (1 - np.exp(-t * 4)))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.5) * (1 - np.exp(-t * 300)) * hard
def tabla_bol(b, hard=1.0, seed=0):
    if b == 'dha': x = tabla_ge(hard); y = tabla_na(hard=hard, seed=seed); x[:len(y)] += y; return x
    if b == 'dhin': x = tabla_ge(hard); y = tabla_tin(hard=hard); x[:len(y)] += y; return x
    if b == 'na': return tabla_na(hard=hard, seed=seed)
    if b == 'tin': return tabla_tin(hard=hard)
    if b == 'ge': return tabla_ge(hard)
    if b == 'te': return tabla_te(hard, seed)
    return tabla_te(hard * 0.6, seed)
THEKA = {  # bols per beat
    'keherwa': ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhin', 'na'],
    'dadra': ['dha', 'dhin', 'na', 'dha', 'tin', 'na'],
    'teentaal': ['dha', 'dhin', 'dhin', 'dha', 'dha', 'dhin', 'dhin', 'dha', 'dha', 'tin', 'tin', 'na', 'na', 'dhin', 'dhin', 'dha'],
}
def tabla_track(D, bpm, theka='keherwa', sub=2, hard=0.9, fill_every=4):
    buf = np.zeros(int(D * SR)); bols = THEKA[theka]; step = 60 / bpm / sub * (2 if theka == 'teentaal' else 1); t = 0.0; i = 0; cyc = 0
    while t < D:
        b = bols[i % len(bols)]; h = hard * (1.0 if i % len(bols) == 0 else 0.75)
        mix_at(buf, tabla_bol(b, h, seed=i), t, 0.55)
        if fill_every and cyc % fill_every == fill_every - 1 and i % len(bols) >= len(bols) - 2:  # tirakita fill at the cycle end
            for j in range(4): mix_at(buf, tabla_te(0.7, i * 7 + j), t + j * step / 4, 0.5)
        t += step; i += 1
        if i % len(bols) == 0: cyc += 1
    return buf

# NOTE (user): no synthetic shankh / horn tones - they sound like an electric 'beam' hum.
# ---------- mood library (matched to the two Puran-Paper-style references: tonic D, melody on D-F#-A, 140-160 bpm) ----------
SA = 146.83  # D3
def bansuri(f, dur, vib=0.012, breath=0.08):
    n = int(dur * SR); t = np.arange(n) / SR
    v = 1 + vib * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.25)
    ph = 2 * np.pi * np.cumsum(f * v) / SR
    tone = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)
    air = bp(np.random.default_rng(int(f)).normal(0, 1, n), f * 1.5, min(f * 6, 9000)) * breath
    return (tone + air) * env(n, SR * 0.06, SR * 0.12)
def santoor(f, dur=1.2, seed=0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f * k * (1 + 0.0015 * k) * t) for k, a in [(1, 1), (2, 0.45), (3, 0.25), (4, 0.12)])
    return s * np.exp(-t * 3.2) * (1 - np.exp(-t * 400))
def dholak(kind, hard=1.0):
    if kind == 'dha': b = dhol_bass(hard) * 0.55; tl = dhol_tilli(hard * 0.6) * 0.6; b[:len(tl)] += tl; return b
    if kind == 'na': return dhol_tilli(hard) * 0.7
    return dhol_bass(hard) * 0.45
def manjira(hard=1.0):
    n = int(0.5 * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) for f in (3150, 4420, 5910)) * np.exp(-t * 9) * 0.12 * hard
def choir(f, dur):  # soft 'aah' pad: harmonics shaped by two vowel formants
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for k in range(1, 24):
        fk = f * k; a = np.exp(-((fk - 750) / 250) ** 2) + 0.6 * np.exp(-((fk - 1150) / 300) ** 2) + 0.15 / k
        out += a * np.sin(2 * np.pi * fk * t + k)  # steady, no wobble
    return out * env(n, SR * 1.2, SR * 1.2) / 6
SCALE_MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14]; SCALE_MIN = [0, 1, 4, 5, 7, 8, 11, 12, 13]  # bilawal / bhairav
def melody(D, scale, bpm, seed, base=SA * 2, density=0.5, voice='bansuri'):
    rng = np.random.default_rng(seed); buf = np.zeros(int(D * SR)); beat = 60 / bpm; t = 0.0; deg = 4
    while t < D - 1:
        dur = beat * rng.choice([1, 1, 2, 0.5, 3]) ; deg = int(np.clip(deg + rng.choice([-2, -1, -1, 0, 1, 1, 2]), 0, len(scale) - 1))
        f = base * 2 ** (scale[deg] / 12)
        if rng.random() < density: mix_at(buf, bansuri(f, dur * 0.95) if voice == 'bansuri' else santoor(f, max(0.8, dur), seed=int(t * 10)), t, 0.5)
        t += dur
    return buf
def utsav(D):  # happy / celebration: dholak keherwa + manjira + bansuri tune in D major
    bpm = 140; beat = 60 / bpm; buf = tanpura_cycle(SA, D, 1.4) * 0.25
    patt = ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhi', 'na']; t = 0.0; i = 0
    while t < D:
        k = patt[i % 8]; mix_at(buf, dholak('dha' if k in ('dha', 'dhi') else 'na' if k in ('na', 'ti') else 'ge', 1.0 if i % 8 == 0 else 0.75), t, 0.55)
        if i % 2 == 0: mix_at(buf, manjira(0.8), t, 0.6)
        t += beat / 2; i += 1
    buf += tabla_track(D, bpm, 'keherwa', sub=2, hard=0.9) * 0.9
    buf += melody(D, SCALE_MAJ, bpm, 11, density=0.8)
    return reverb(hp(buf, 50), 1.3, 0.2)
def rahasya(D):  # mystery / hook / question: dark drone, slow heartbeat drum, sparse santoor in bhairav
    buf = tanpura_cycle(SA, D, 1.8) * 0.4; beat = 60 / 72; t = 0.0  # no synth drone
    while t < D:
        mix_at(buf, hp(dhol_bass(0.8), 60), t, 0.5); mix_at(buf, hp(dhol_bass(0.5), 60), t + 0.28, 0.35); t += beat * 2
    buf += melody(D, SCALE_MIN, 72, 23, base=SA * 2, density=0.45, voice='santoor') * 0.8 + tabla_track(D, 72, 'keherwa', sub=1, hard=0.5, fill_every=0) * 0.45
    return reverb(buf, 2.2, 0.35)
def karuna(D):  # sorrow / tears: slow bansuri in bhairav over tanpura, no drums
    buf = tanpura_cycle(SA, D, 2.0) * 0.45 + melody(D, SCALE_MIN, 60, 31, density=0.85) * 0.9 + tabla_track(D, 60, 'dadra', sub=1, hard=0.55, fill_every=0) * 0.6
    return reverb(buf, 2.4, 0.38)
def darshan(D):  # divine appearance / blessing: shankh, temple bells, choir pad, tanpura in D major
    buf = tanpura_cycle(SA, D, 1.6) * 0.35 + choir(SA * 2, D) * 0.8 + choir(SA * 2 * 1.5, D) * 0.5
    for s0 in np.arange(0.3, D, 2.5): mix_at(buf, bell(3.5, 880 if int(s0) % 2 else 660), s0, 0.18)
    buf += melody(D, SCALE_MAJ, 80, 41, base=SA * 4, density=0.4, voice='santoor') * 0.5 + tabla_track(D, 80, 'teentaal', sub=1, hard=0.5, fill_every=0) * 0.45
    return reverb(buf, 2.6, 0.4)
def yuddh(D):  # battle: krodh groove + war horn (narsingha) calls
    buf = krodh3(D)
    beat = 60 / 150
    for s0 in np.arange(0, D, beat * 8):  # nagada thunder: heavy double hits instead of horns
        mix_at(buf, hp(dhol_bass(1.0), 45), s0, 0.7); mix_at(buf, hp(dhol_bass(0.9), 45), s0 + beat * 0.5, 0.55)
    return buf
def tabla_solo(D): return reverb(tanpura_cycle(SA, D, 1.6) * 0.35 + tabla_track(D, 120, 'teentaal', sub=2, hard=1.0), 1.2, 0.18)
MOODS = {'tabla': tabla_solo, 'krodh': krodh3, 'dhyan': dhyan, 'utsav': utsav, 'rahasya': rahasya, 'karuna': karuna, 'darshan': darshan, 'yuddh': yuddh}

if __name__ == '__main__':
    mood, D, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    x = {**MOODS, 'krodh2': krodh2, 'krodh_old': krodh}[mood](D)
    x = hp(x, 35); x /= np.abs(x).max() + 1e-9; x = np.tanh(x * 1.05) / np.tanh(1.05); x *= 0.89
    fade = int(SR * 1.0); x[-fade:] *= np.linspace(1, 0, fade)
    st = np.stack([x, np.roll(x, 220)], 1)  # light stereo width
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
    print('wrote', out, D, 's')
