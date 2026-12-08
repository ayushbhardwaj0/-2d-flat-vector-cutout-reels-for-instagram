// Cosmic motion-graphics shots (Puran Paper "Mahadev kitne bade" style): star fly-through,
// spiral galaxy, sun with flares + sparks, rotating kaal-chakra (zodiac) wheel with planets.
// All 2D canvas, deterministic per frame. Use inside any Sequence: <CosmosShot kind="galaxy" f={f} dur={..}/>
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from 'remotion';

const W = 1080, H = 1920;
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const ease = Easing.bezier(0.45, 0, 0.25, 1);

function bgSpace(c: CanvasRenderingContext2D, f: number, drift = 0) {
  const g = c.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H / 2, H * 0.8);
  g.addColorStop(0, '#2a1d4a'); g.addColorStop(0.5, '#160f2c'); g.addColorStop(1, '#07050f');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // nebula clouds
  for (let i = 0; i < 7; i++) {
    const x = rnd(i) * W + Math.sin(f / 90 + i) * 30, y = rnd(i + 9) * H + drift * (0.3 + rnd(i + 3));
    const r = 260 + rnd(i + 5) * 380;
    const n = c.createRadialGradient(x, y, 0, x, y, r);
    const hue = [265, 285, 230, 300, 250, 210, 275][i];
    n.addColorStop(0, `hsla(${hue},55%,45%,0.18)`); n.addColorStop(1, 'hsla(260,50%,20%,0)');
    c.fillStyle = n; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // twinkling stars
  for (let i = 0; i < 520; i++) {
    const x = rnd(i * 3.1) * W, y = ((rnd(i * 7.7) * H + drift * (0.2 + rnd(i) * 0.8)) % H + H) % H;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(f / (8 + rnd(i) * 20) + i));
    c.globalAlpha = tw * (0.35 + rnd(i * 2.3) * 0.65);
    c.fillStyle = rnd(i * 5) > 0.85 ? '#ffe7a8' : '#ffffff';
    const s = rnd(i * 9.2) > 0.96 ? 3.2 : 1.6;
    c.fillRect(x, y, s, s);
  }
  c.globalAlpha = 1;
}

function warp(c: CanvasRenderingContext2D, f: number, p: number) {
  // stars streaking out from centre (fly-through)
  const cx = W / 2, cy = H * 0.45;
  for (let i = 0; i < 380; i++) {
    const a = rnd(i) * Math.PI * 2;
    const z = ((rnd(i * 3.3) + f * (0.006 + p * 0.03)) % 1);
    const d0 = Math.pow(z, 2.2) * 1500, d1 = Math.pow(Math.max(0, z - 0.02 - p * 0.05), 2.2) * 1500;
    c.strokeStyle = rnd(i * 2) > 0.8 ? 'rgba(255,220,140,' + z + ')' : 'rgba(255,255,255,' + z + ')';
    c.lineWidth = 1 + z * 3;
    c.beginPath(); c.moveTo(cx + Math.cos(a) * d1, cy + Math.sin(a) * d1); c.lineTo(cx + Math.cos(a) * d0, cy + Math.sin(a) * d0); c.stroke();
  }
}

function galaxy(c: CanvasRenderingContext2D, f: number, cx: number, cy: number, R: number, tilt = 0.55, rot = 0) {
  // spiral galaxy made of thousands of gold/white specks in 3 arms
  const g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 0.45);
  g.addColorStop(0, 'rgba(255,240,200,0.95)'); g.addColorStop(0.3, 'rgba(255,200,120,0.45)'); g.addColorStop(1, 'rgba(160,110,220,0)');
  c.save(); c.translate(cx, cy); c.scale(1, tilt); c.globalCompositeOperation = 'lighter';
  const halo = c.createRadialGradient(0, 0, 0, 0, 0, R); halo.addColorStop(0, 'rgba(200,150,255,0.35)'); halo.addColorStop(1, 'rgba(120,80,200,0)'); c.fillStyle = halo; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 0.45, 0, 7); c.fill();
  const N = 7000;
  for (let i = 0; i < N; i++) {
    const arm = i % 3, t = rnd(i * 1.7);
    const r = Math.pow(t, 0.8) * R;
    const ang = arm * (Math.PI * 2 / 3) + t * 5.2 + rot + (rnd(i * 4.4) - 0.5) * (0.9 - t * 0.5);
    const sc = (rnd(i * 6.1) - 0.5) * R * 0.09 * (1 - t * 0.4);
    const x = Math.cos(ang) * r + sc, y = Math.sin(ang) * r + sc;
    const tw = 0.5 + 0.5 * Math.sin(f / 6 + i);
    const warm = t < 0.35 || rnd(i * 8) > 0.7;
    c.fillStyle = warm ? `rgba(255,${200 + rnd(i) * 50 | 0},${110 + rnd(i * 2) * 80 | 0},${0.5 + 0.5 * tw})` : `rgba(${190 + rnd(i) * 60 | 0},${200 + rnd(i) * 50 | 0},255,${0.4 + 0.5 * tw})`;
    const s = rnd(i * 3.9) > 0.97 ? 5 : 2.6;
    c.fillRect(x, y, s, s);
  }
  c.globalCompositeOperation = 'source-over'; c.restore();
}

function sun(c: CanvasRenderingContext2D, f: number, cx: number, cy: number, R: number) {
  // corona
  const co = c.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.6);
  co.addColorStop(0, 'rgba(255,170,40,0.7)'); co.addColorStop(1, 'rgba(255,90,0,0)');
  c.fillStyle = co; c.beginPath(); c.arc(cx, cy, R * 1.6, 0, 7); c.fill();
  // flame tongues around the rim
  for (let i = 0; i < 90; i++) {
    const a = i / 90 * Math.PI * 2 + f / 200;
    const L = R * (0.05 + 0.16 * Math.abs(Math.sin(f / 9 + i * 1.7)) * (0.5 + rnd(i)));
    c.fillStyle = i % 3 ? '#ff7a14' : '#ffb020';
    c.beginPath();
    c.moveTo(cx + Math.cos(a - 0.045) * R, cy + Math.sin(a - 0.045) * R);
    c.quadraticCurveTo(cx + Math.cos(a + 0.05) * (R + L * 0.7), cy + Math.sin(a + 0.05) * (R + L * 0.7), cx + Math.cos(a + 0.03) * (R + L), cy + Math.sin(a + 0.03) * (R + L));
    c.quadraticCurveTo(cx + Math.cos(a + 0.06) * (R + L * 0.4), cy + Math.sin(a + 0.06) * (R + L * 0.4), cx + Math.cos(a + 0.045) * R, cy + Math.sin(a + 0.045) * R); c.fill();
  }
  // body
  const b = c.createRadialGradient(cx - R * 0.2, cy - R * 0.2, R * 0.1, cx, cy, R);
  b.addColorStop(0, '#fff1b0'); b.addColorStop(0.45, '#ffb732'); b.addColorStop(1, '#f06a10');
  c.fillStyle = b; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  // cel-shaded surface patches (toon look)
  c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
  for (let i = 0; i < 26; i++) {
    const a = rnd(i) * 7 + f / 160, d = rnd(i + 4) * R * 0.95;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, r = R * (0.06 + rnd(i + 8) * 0.16);
    c.fillStyle = i % 4 === 0 ? 'rgba(190,50,10,0.55)' : i % 2 ? 'rgba(255,230,120,0.5)' : 'rgba(230,110,20,0.45)';
    c.beginPath();
    for (let k = 0; k < 9; k++) { const q = k / 9 * 7, rr = r * (0.7 + 0.45 * rnd(i * 9 + k)); c[k ? 'lineTo' : 'moveTo'](x + Math.cos(q) * rr, y + Math.sin(q) * rr); }
    c.fill();
  }
  c.restore();
}

function sparks(c: CanvasRenderingContext2D, f: number, ox: number, oy: number, n = 160) {
  for (let i = 0; i < n; i++) {
    const life = ((f * (0.012 + rnd(i) * 0.02)) + rnd(i * 2)) % 1;
    const a = Math.PI * (0.75 + rnd(i * 3) * 0.5);
    const sp = 400 + rnd(i * 5) * 900;
    const x = ox + Math.cos(a) * sp * life, y = oy + Math.sin(a) * sp * life * 0.8 + Math.sin(i) * 300;
    c.save(); c.translate(x, y); c.rotate(a + life * 4);
    c.globalAlpha = 1 - life;
    c.fillStyle = i % 3 ? '#ffb22a' : '#ffe17a';
    c.beginPath(); c.moveTo(0, -9); c.lineTo(5, 0); c.lineTo(0, 9); c.lineTo(-5, 0); c.fill();
    c.restore();
  }
  c.globalAlpha = 1;
}

const RASHI = ['मेष','वृष','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'];
function chakra(c: CanvasRenderingContext2D, f: number, cx: number, cy: number, R: number, rot: number) {
  c.save(); c.translate(cx, cy); c.rotate(rot);
  c.strokeStyle = '#e8b64a'; c.shadowColor = 'rgba(255,200,80,0.6)'; c.shadowBlur = 12;
  for (const [r, w] of [[R, 7], [R * 0.92, 3], [R * 0.62, 4], [R * 0.22, 4]] as const) { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }
  // tick marks
  c.lineWidth = 3;
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r0 = R * 0.92, r1 = R * (i % 6 ? 0.96 : 1); c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); }
  // 12 spokes
  c.lineWidth = 5;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(a) * R * 0.22, Math.sin(a) * R * 0.22); c.lineTo(Math.cos(a) * R * 0.92, Math.sin(a) * R * 0.92); c.stroke(); }
  c.shadowBlur = 0;
  // rashi glyphs between spokes
  c.fillStyle = '#f3d27a'; c.font = `700 ${R * 0.075}px Hind, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * Math.PI * 2; c.save(); c.translate(Math.cos(a) * R * 0.77, Math.sin(a) * R * 0.77); c.rotate(a + Math.PI / 2); c.fillText(RASHI[i], 0, 0); c.restore(); }
  c.restore();
  // planets orbiting on their own rings (counter-rotating)
  const PL = [['#ffb02e', 0.42, 0.5, 30], ['#e8e4d8', 0.52, -0.8, 20], ['#e0502a', 0.36, 1.1, 17], ['#9bd06a', 0.48, -1.3, 15], ['#f1c870', 0.84, 0.35, 26], ['#f6e9c8', 0.7, -0.6, 18], ['#4a6fd6', 0.86, 0.25, 22]] as const;
  PL.forEach(([col, r, sp, s], i) => {
    const a = i * 0.9 + f / 30 * sp * 0.25;
    const x = cx + Math.cos(a) * R * r, y = cy + Math.sin(a) * R * r;
    const gg = c.createRadialGradient(x - s * 0.3, y - s * 0.3, 1, x, y, s);
    gg.addColorStop(0, '#fff'); gg.addColorStop(0.35, col); gg.addColorStop(1, '#3a2340');
    c.fillStyle = gg; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
    if (i === 4) { c.strokeStyle = '#e8cf8a'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, s * 1.8, s * 0.5, -0.4, 0, 7); c.stroke(); }
  });
}

const Canvas: React.FC<{ draw: (c: CanvasRenderingContext2D, f: number) => void }> = ({ draw }) => {
  const ref = useRef<HTMLCanvasElement>(null); const f = useCurrentFrame();
  useLayoutEffect(() => { const c = ref.current!.getContext('2d')!; c.clearRect(0, 0, W, H); draw(c, f); }, [f, draw]);
  return <canvas ref={ref} width={W} height={H} style={{ width: '100%', height: '100%' }} />;
};

export type CosmosKind = 'flythrough' | 'galaxy' | 'sun' | 'chakra' | 'universe';
export const CosmosShot: React.FC<{ kind: CosmosKind; dur: number }> = ({ kind, dur }) => {
  const draw = React.useCallback((c: CanvasRenderingContext2D, f: number) => {
    const p = Math.min(1, f / dur), e = ease(p);
    if (kind === 'flythrough') { bgSpace(c, f, f * 2); warp(c, f, e); galaxy(c, f, W / 2, H * 0.45, 60 + e * 420, 0.5, f / 80); }
    if (kind === 'galaxy') {
      bgSpace(c, f, f * 0.6);
      c.save(); c.translate(W / 2, H * 0.46); c.rotate(-0.35 + e * 0.25); c.scale(1 + e * 0.7, 1 + e * 0.7); c.translate(-W / 2, -H * 0.46);
      galaxy(c, f, W / 2, H * 0.46, 470, 0.62, f / 60); c.restore();
    }
    if (kind === 'sun') {
      bgSpace(c, f, 0);
      const s = interpolate(e, [0, 1], [0.75, 1.15]);
      sun(c, f, W * 1.05 - e * 80, H * 0.48, 620 * s);
      sparks(c, f, W * 0.62 - e * 80, H * 0.48);
    }
    if (kind === 'chakra') { bgSpace(c, f, 0); chakra(c, f, W / 2, H * 0.47, 430 + e * 90, -0.6 + e * 0.9); }
    if (kind === 'universe') {
      // pull back: one galaxy shrinks into many galaxies
      bgSpace(c, f, -f);
      const z = interpolate(e, [0, 1], [1, 0.12]);
      for (let i = 0; i < 9; i++) {
        const x = W / 2 + (i ? (rnd(i) - 0.5) * W * 1.6 : 0) * (1 - z) * 1.2, y = H * 0.46 + (i ? (rnd(i + 3) - 0.5) * H * 1.1 : 0) * (1 - z) * 1.2;
        const r = i ? 260 * z * (0.4 + rnd(i + 7)) + 40 * (1 - z) : 470 * z + 30;
        c.globalAlpha = i ? Math.min(1, (1 - z) * 1.6) : 1;
        galaxy(c, f, x, y, r, 0.4 + rnd(i) * 0.5, f / 60 + i);
      }
      c.globalAlpha = 1;
    }
    // soft vignette
    const v = c.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [kind, dur]);
  return <AbsoluteFill><Canvas draw={draw} /></AbsoluteFill>;
};

// 10 s demo reel of all the cosmic shots
const SHOTS: [CosmosKind, number][] = [['flythrough', 75], ['galaxy', 75], ['sun', 75], ['chakra', 75], ['universe', 90]];
export const COSMOS_TOTAL = SHOTS.reduce((a, s) => a + s[1], 0);
export const CosmosDemo: React.FC = () => {
  let t = 0;
  return <AbsoluteFill style={{ background: '#000' }}>
    {SHOTS.map(([k, d], i) => { const s = t; t += d; return <Sequence key={i} from={s} durationInFrames={d}><CosmosShot kind={k} dur={d} /></Sequence>; })}
  </AbsoluteFill>;
};
