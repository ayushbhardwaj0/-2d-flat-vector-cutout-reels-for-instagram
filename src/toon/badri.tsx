// BADRINATH set (real 3D toon, Puran-Paper detail level): the famous painted Singhdwar facade (red/blue/green/yellow
// arched windows, Om medallion, gilded pagoda roof with kalash), side wings, wide stairs with pilgrims, bells, flags,
// green valley with pines, Alaknanda river in front and Neelkanth snow peaks behind.
// Units: person ~10 tall. Courtyard y=0, stairs rise to the gate platform (y=8) at z=0..; facade faces -z.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { toon, Ink, canvasTex, toonGrad, glowTex, hash, V3, Flame } from './kit3d';
import { Clouds } from './sky';
import { Valley, Bell, Flag, Bunting, Pilgrim, peakGeo } from './kedar';

const GOLD = '#E9A92E', GOLD_L = '#FFD45A';
export const BD = { plat: 8, gw: 34, gh: 46, gd: 18, ww: 26, wh: 30 };

/* ------------ painted facade textures (world-unit drawing on a square canvas, stretched onto the face) ------------ */
type Painter = { X: (x: number) => number; Y: (y: number) => number; g: CanvasRenderingContext2D; sx: number; sy: number };
const painter = (g: CanvasRenderingContext2D, s: number, W: number, H: number): Painter => ({ g, sx: s / W, sy: s / H, X: (x) => (x + W / 2) * (s / W), Y: (y) => (H - y) * (s / H) });
const archPath = (p: Painter, x: number, y: number, w: number, h: number) => {
  const { g, X, Y, sx, sy } = p, r = w / 2;
  g.beginPath(); g.moveTo(X(x - r), Y(y)); g.lineTo(X(x - r), Y(y + h - r));
  g.ellipse(X(x), Y(y + h - r), r * sx, r * sy, 0, Math.PI, 0); g.lineTo(X(x + r), Y(y)); g.closePath();
};
const rect = (p: Painter, x0: number, y0: number, x1: number, y1: number, c: string) => { p.g.fillStyle = c; p.g.fillRect(p.X(x0), p.Y(y1), (x1 - x0) * p.sx, (y1 - y0) * p.sy); };
const INK = '#2A1A14';
const archWindow = (p: Painter, x: number, y: number, w: number, h: number, frame: string, glass = '#1E2A4A', inner = '#F4E3B0') => {
  const { g } = p, lw = Math.max(2, p.sx * 0.35);
  archPath(p, x, y, w + 1.6, h + 1.0); g.fillStyle = frame; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  archPath(p, x, y + 0.3, w + 0.4, h + 0.2); g.fillStyle = inner; g.fill();
  archPath(p, x, y + 0.6, w - 0.6, h - 0.6); g.fillStyle = glass; g.fill(); g.stroke();
  // mullions + a little sky reflection
  g.strokeStyle = frame; g.lineWidth = lw * 1.4; g.beginPath(); g.moveTo(p.X(x), p.Y(y + 0.6)); g.lineTo(p.X(x), p.Y(y + h - w / 2)); g.stroke();
  g.beginPath(); g.moveTo(p.X(x - w / 2 + 0.3), p.Y(y + h * 0.45)); g.lineTo(p.X(x + w / 2 - 0.3), p.Y(y + h * 0.45)); g.stroke();
  g.fillStyle = 'rgba(150,190,255,0.35)'; g.beginPath(); g.moveTo(p.X(x - w / 2 + 0.4), p.Y(y + h * 0.55)); g.lineTo(p.X(x - w / 2 + 1.2), p.Y(y + h * 0.75)); g.lineTo(p.X(x - w / 2 + 0.4), p.Y(y + h * 0.78)); g.fill();
};
const band = (p: Painter, W: number, y: number, h: number, c: string, dots?: string) => {
  rect(p, -W / 2, y, W / 2, y + h, c); p.g.strokeStyle = INK; p.g.lineWidth = 2; p.g.strokeRect(p.X(-W / 2), p.Y(y + h), W * p.sx, h * p.sy);
  if (dots) { p.g.fillStyle = dots; for (let x = -W / 2 + 0.8; x < W / 2; x += 1.6) { p.g.beginPath(); p.g.ellipse(p.X(x), p.Y(y + h / 2), h * 0.22 * p.sx, h * 0.22 * p.sy, 0, 0, 7); p.g.fill(); } }
};
const pillar = (p: Painter, x: number, y0: number, y1: number, w: number, c: string, c2: string) => {
  rect(p, x - w / 2, y0, x + w / 2, y1, c); rect(p, x - w / 2, y0, x - w / 2 + w * 0.28, y1, c2);
  p.g.strokeStyle = INK; p.g.lineWidth = 2; p.g.strokeRect(p.X(x - w / 2), p.Y(y1), w * p.sx, (y1 - y0) * p.sy);
  for (let y = y0 + 2; y < y1; y += 3.2) { p.g.fillStyle = '#C8282A'; p.g.fillRect(p.X(x - w / 2), p.Y(y + 0.35), w * p.sx, 0.7 * p.sy); }
};

const gateFront = () => canvasTex('badriGate', 2048, (g, s) => {
  const { gw: W, gh: H } = BD; const p = painter(g, s, W, H);
  // base wall: warm cream plaster with soft vertical shading
  const gr = g.createLinearGradient(0, 0, s, 0); gr.addColorStop(0, '#E9D9B8'); gr.addColorStop(0.5, '#F6EAD0'); gr.addColorStop(1, '#E2CFAA');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  // storeys: bands
  band(p, W, 0, 1.4, '#C8282A');
  band(p, W, 15.6, 1.6, '#2A6FD0', '#F6D04A');
  band(p, W, 28.6, 1.4, '#2FA04A', '#F4EEE2');
  band(p, W, 38.6, 1.6, '#C8282A', '#F6D04A');
  band(p, W, H - 1.2, 1.2, '#2A6FD0');
  // corner + inner pillars
  for (const x of [-W / 2 + 1.3, W / 2 - 1.3]) pillar(p, x, 1.4, H - 1.2, 2.6, '#F2B21E', '#D48A10');
  for (const x of [-8.6, 8.6]) pillar(p, x, 1.4, 38.6, 1.8, '#2A6FD0', '#1C4E9C');
  // ground storey: big arched doorway + two side windows
  archPath(p, 0, 1.4, 10.4, 13.6); g.fillStyle = '#C8282A'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  archPath(p, 0, 1.4, 8.6, 12.6); g.fillStyle = '#F2B21E'; g.fill(); g.stroke();
  archPath(p, 0, 1.4, 7.2, 11.6); g.fillStyle = '#2A170E'; g.fill(); g.stroke();
  for (const x of [-12.4, 12.4]) archWindow(p, x, 4, 4.2, 8.6, '#2FA04A');
  // second storey: 5 arched windows, colours alternate
  [-12.4, -4.3, 4.3, 12.4].forEach((x, i) => archWindow(p, x, 18.2, 3.6, 8, ['#C8282A', '#2FA04A', '#2FA04A', '#C8282A'][i]));
  // central Om medallion
  g.fillStyle = '#F2B21E'; g.beginPath(); g.ellipse(p.X(0), p.Y(22.6), 3.6 * p.sx, 3.6 * p.sy, 0, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#C8282A'; g.beginPath(); g.ellipse(p.X(0), p.Y(22.6), 2.9 * p.sx, 2.9 * p.sy, 0, 0, 7); g.fill();
  g.fillStyle = '#FFE27A'; g.font = `700 ${4.2 * p.sy}px Hind, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ॐ', p.X(0), p.Y(22.4));
  // third storey: row of small arched windows
  [-12.4, -6.2, 0, 6.2, 12.4].forEach((x, i) => archWindow(p, x, 30.4, 2.8, 6.4, ['#2A6FD0', '#C8282A', '#F2B21E', '#C8282A', '#2A6FD0'][i]));
  // top storey: painted rosettes
  for (let x = -12; x <= 12; x += 4) {
    g.fillStyle = '#F2B21E'; g.beginPath(); g.ellipse(p.X(x), p.Y(42.6), 1.3 * p.sx, 1.3 * p.sy, 0, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#C8282A'; g.beginPath(); g.ellipse(p.X(x), p.Y(42.6), 0.6 * p.sx, 0.6 * p.sy, 0, 0, 7); g.fill();
  }
  // subtle weathering
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,60,30,${hash(i, 7) * 0.05})`; g.fillRect(hash(i) * s, hash(i, 2) * s, 3 + hash(i, 3) * 10, 2 + hash(i, 4) * 6); }
});
const wingFront = () => canvasTex('badriWing', 1024, (g, s) => {
  const { ww: W, wh: H } = BD; const p = painter(g, s, W, H);
  g.fillStyle = '#F1E4C8'; g.fillRect(0, 0, s, s);
  band(p, W, 0, 1.2, '#C8282A'); band(p, W, 13.4, 1.2, '#2A6FD0', '#F6D04A'); band(p, W, H - 1.4, 1.4, '#2FA04A');
  for (const x of [-W / 2 + 0.9, W / 2 - 0.9]) pillar(p, x, 1.2, H - 1.4, 1.8, '#F2B21E', '#D48A10');
  [-7.5, 0, 7.5].forEach((x, i) => archWindow(p, x, 3, 3.6, 8.2, ['#2FA04A', '#C8282A', '#2FA04A'][i]));
  [-7.5, 0, 7.5].forEach((x, i) => archWindow(p, x, 16, 3.2, 8.6, ['#C8282A', '#2A6FD0', '#C8282A'][i]));
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(90,60,30,${hash(i, 9) * 0.05})`; g.fillRect(hash(i, 1) * s, hash(i, 5) * s, 3 + hash(i, 3) * 8, 2 + hash(i, 4) * 5); }
});
const plainWall = (c: string) => canvasTex('badriSide' + c, 256, (g, s) => { g.fillStyle = c; g.fillRect(0, 0, s, s); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(90,60,30,${hash(i, 2) * 0.06})`; g.fillRect(hash(i) * s, hash(i, 8) * s, 6, 4); } });

/* ------------ a box with a painted front face (+ ink outline) ------------ */
const PaintedBlock: React.FC<{ w: number; h: number; d: number; front: THREE.Texture; side: string; at: V3 }> = ({ w, h, d, front, side, at }) => {
  const mats = useMemo(() => {
    const sm = toon('#ffffff', { map: plainWall(side) }), fm = toon('#ffffff', { map: front, key: 'f' + front.uuid });
    return [sm, sm, sm, sm, sm, fm]; // +x,-x,+y,-y,+z,-z (front faces -z)
  }, [front, side]);
  const geo = useMemo(() => new THREE.BoxGeometry(w, h, d), [w, h, d]);
  // front face of BoxGeometry is +z; rotate the box 180° so the painted face looks toward -z
  return <group position={at} rotation={[0, Math.PI, 0]}>
    <mesh geometry={geo} material={[mats[0], mats[1], mats[2], mats[3], mats[5], mats[4]]} castShadow receiveShadow />
    <mesh geometry={geo} material={new THREE.MeshBasicMaterial({ color: '#1A1214', side: THREE.BackSide })} scale={[1 + 0.25 / w, 1 + 0.25 / h, 1 + 0.25 / d]} />
  </group>;
};

/* ------------ gilded pagoda roof: flared 4-sided roof + kalash ------------ */
const pagodaGeo = (w: number, d: number, h: number) => {
  const g = new THREE.CylinderGeometry(0.01, 1, 1, 4, 12, true); g.rotateY(Math.PI / 4);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + 0.5, k = Math.pow(Math.max(1e-4, 1 - y), 0.8); // concave sweep (pagoda flare)
    p.setX(i, p.getX(i) * Math.SQRT2 * (w / 2) * k); p.setZ(i, p.getZ(i) * Math.SQRT2 * (d / 2) * k); p.setY(i, y * h);
  }
  g.computeVertexNormals(); return g;
};
const Kalash: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => {
  const geo = useMemo(() => new THREE.LatheGeometry([[0.01, 0], [1.6, 0.2], [2.2, 1.4], [1.3, 2.8], [0.5, 3.3], [1.1, 3.9], [0.7, 4.6], [0.25, 5.2], [0.4, 5.9], [0.01, 7.4]].map(([r, y]) => new THREE.Vector2(r, y)), 28), []);
  return <group position={at} scale={s}><Ink geo={geo} mat={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.25 })} w={0.06} /></group>;
};
const GoldRoof: React.FC<{ at: V3; w: number; d: number; h: number; tiers?: number }> = ({ at, w, d, h, tiers = 2 }) => {
  const geos = useMemo(() => Array.from({ length: tiers }, (_, i) => pagodaGeo(w * (1 - i * 0.38), d * (1 - i * 0.38), h * (1 - i * 0.25))), [w, d, h, tiers]);
  return <group position={at}>
    {geos.map((g, i) => <group key={i} position={[0, i * h * 0.55, 0]}>
      <Ink geo={g} mat={toon(i % 2 ? GOLD_L : GOLD, { side: THREE.DoubleSide, emissive: '#6A3A00', ei: 0.18 })} w={0.08} />
      {/* eave rim + hanging bells row */}
      <mesh position={[0, 0.3, 0]} material={toon('#C8282A')}><boxGeometry args={[w * (1 - i * 0.38) + 1, 0.8, d * (1 - i * 0.38) + 1]} /></mesh>
    </group>)}
    <Kalash at={[0, (tiers - 1) * h * 0.55 + h * (1 - (tiers - 1) * 0.25) - 0.6, 0]} s={1.1} />
  </group>;
};

/* ------------ stairs, railings, lamps ------------ */
const Stairs: React.FC<{ n?: number; w?: number }> = ({ n = 8, w = 30 }) => {
  const rise = BD.plat / n, run = 2.4, front = -19;
  return <>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0, (i + 1) * rise / 2, front - (n - 1 - i + 0.5) * run]} material={toon(i % 2 ? '#BDB6AA' : '#A9A296')} castShadow receiveShadow>
    <boxGeometry args={[w, (i + 1) * rise, run]} /></mesh>)}
    {[-1, 1].map((sg) => <mesh key={sg} position={[sg * (w / 2 + 1.5), BD.plat / 2 + 0.6, front - n * run / 2]} material={toon('#E2C9A0')} castShadow receiveShadow><boxGeometry args={[3, BD.plat + 1.2, n * run]} /></mesh>)}
  </>;
};

/* ------------ green pines (merged, cheap) ------------ */
export const GreenPines: React.FC<{ spots: [number, number, number][] }> = ({ spots }) => {
  const { g, t } = useMemo(() => {
    const G: THREE.BufferGeometry[] = [], T: THREE.BufferGeometry[] = [];
    spots.forEach(([x, z, h], i) => {
      for (let k = 0; k < 4; k++) { const c = new THREE.ConeGeometry(h * (0.32 - k * 0.06), h * 0.42, 9); c.translate(x, h * (0.3 + k * 0.17), z); c.rotateY(0); G.push(c.toNonIndexed()); }
      const tr = new THREE.CylinderGeometry(h * 0.04, h * 0.05, h * 0.3, 6); tr.translate(x, h * 0.15, z); T.push(tr.toNonIndexed());
      void i;
    });
    const m = (a: THREE.BufferGeometry[]) => { const q = mergeGeometries(a); q.computeVertexNormals(); return q; };
    return { g: m(G), t: m(T) };
  }, [spots]);
  return <><mesh geometry={g} material={toon('#2E7A44', { flat: true })} castShadow receiveShadow /><mesh geometry={t} material={toon('#5A3E2C', { flat: true })} /></>;
};
export const pineSpots = (n: number, seed: number, xr: [number, number], zr: [number, number]): [number, number, number][] =>
  Array.from({ length: n }, (_, i) => [xr[0] + hash(i, seed) * (xr[1] - xr[0]), zr[0] + hash(i, seed + 1) * (zr[1] - zr[0]), 16 + hash(i, seed + 2) * 14]);

/* ------------ little town houses on the slope ------------ */
const Houses: React.FC = () => {
  const list = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (48 + hash(i, 3) * 70), z: 10 + hash(i, 4) * 120, w: 10 + hash(i, 5) * 8, h: 7 + hash(i, 6) * 8, c: ['#F4EEE2', '#EAD7B0', '#D8E4F0', '#F2DCC8'][i % 4], r: ['#C8282A', '#2A6FD0', '#3A8A4A', '#7A4A2A'][i % 4] })), []);
  return <>{list.map((q, i) => <group key={i} position={[q.x, 0, q.z]} rotation={[0, hash(i, 9) * 0.6 - 0.3, 0]}>
    <mesh position={[0, q.h / 2, 0]} material={toon(q.c)} castShadow receiveShadow><boxGeometry args={[q.w, q.h, q.w * 0.8]} /></mesh>
    <mesh position={[0, q.h + 0.6, 0]} material={toon(q.r)} castShadow><boxGeometry args={[q.w + 1.2, 1.2, q.w * 0.8 + 1.2]} /></mesh>
    {[-0.25, 0.25].map((u) => <mesh key={u} position={[u * q.w, q.h * 0.55, -q.w * 0.4 - 0.05]} material={toon('#2A3A5A')}><planeGeometry args={[1.8, 2.4]} /></mesh>)}
  </group>)}</>;
};

/* ------------ Alaknanda river (in front of the courtyard) ------------ */
const River: React.FC<{ f: number }> = ({ f }) => {
  const tex = useMemo(() => canvasTex('alak', 512, (g, s) => { g.fillStyle = '#3FA9C8'; g.fillRect(0, 0, s, s); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(255,255,255,${0.25 + hash(i) * 0.4})`; g.lineWidth = 2 + hash(i, 2) * 4; const y = hash(i, 3) * s, x = hash(i, 4) * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 6, x + 40 + hash(i, 5) * 40, y); g.stroke(); } }), []);
  tex.offset.set(-f * 0.012, 0); tex.repeat.set(6, 1);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, -150]}><planeGeometry args={[900, 46]} /><meshToonMaterial map={tex} gradientMap={toonGrad()} /></mesh>;
};

/* ------------ Neelkanth + range behind ------------ */
const Neelkanth: React.FC = () => {
  const list = useMemo(() => [
    { p: [30, 0, 1700] as V3, r: 420, h: 700, s: 21, sl: 0.42 }, { p: [-560, 0, 1800] as V3, r: 380, h: 520, s: 22, sl: 0.45 },
    { p: [600, 0, 1850] as V3, r: 400, h: 560, s: 23, sl: 0.45 },
  ].map((q) => ({ ...q, g: peakGeo(q.r, q.h, q.s, q.sl) })), []);
  return <>{list.map((q, i) => <mesh key={i} geometry={q.g} material={toon('#ffffff', { vc: true, flat: true })} position={[q.p[0], q.h / 2 - 20, q.p[2]]} />)}</>;
};

const PIL: [number, number, string, boolean][] = [
  [-6, -30, '#E07A1E', false], [-1, -33, '#D4283A', true], [5, -29, '#EDE2CC', false], [10, -34, '#D84A8A', true], [-11, -36, '#2E8050', true],
  [3, -40, '#F0A020', false], [-4, -44, '#3A5AA8', false], [12, -46, '#E07A1E', true], [-14, -50, '#C8202A', false], [22, -56, '#F4E8D8', false],
  [-22, -58, '#7A3A9A', true], [7, -62, '#2A6FD0', false], [-8, -66, '#F2B21E', true], [16, -70, '#C8282A', false], [-18, -74, '#3AA04A', false], [0, -78, '#EDE2CC', true],
];

export const BadrinathExterior: React.FC<{ f: number; crowd?: boolean }> = ({ f, crowd = true }) => {
  const { plat, gw, gh, gd, ww, wh } = BD;
  const textures = useMemo(() => ({ gate: gateFront(), wing: wingFront(), court: canvasTex('bcourt', 512, (g, s) => { g.fillStyle = '#B8B0A2'; g.fillRect(0, 0, s, s); g.strokeStyle = '#8E867A'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * s / 8); g.lineTo(s, i * s / 8); g.stroke(); g.beginPath(); g.moveTo(i * s / 8 + (i % 2) * 20, 0); g.lineTo(i * s / 8 + (i % 2) * 20, s); g.stroke(); } }) }), []);
  textures.court.repeat.set(8, 8);
  const spotsL = useMemo(() => pineSpots(40, 3, [-260, -60], [-40, 260]), []), spotsR = useMemo(() => pineSpots(40, 7, [60, 260], [-40, 260]), []);
  return <>
    <hemisphereLight args={['#D8E6FF', '#6A7A50', 1.35]} />
    <directionalLight position={[-140, 220, -180]} intensity={2.5} color="#FFF4E4" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
      shadow-camera-left={-120} shadow-camera-right={120} shadow-camera-top={140} shadow-camera-bottom={-80} shadow-camera-near={10} shadow-camera-far={800} shadow-bias={-0.0006} />
    <ambientLight intensity={0.3} />
    <Clouds f={f} time="day" radius={900} height={300} />
    <Valley /><Neelkanth />
    <GreenPines spots={spotsL} /><GreenPines spots={spotsR} /><Houses /><River f={f} />
    {/* courtyard + platform */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -60]} receiveShadow><planeGeometry args={[140, 110]} /><meshToonMaterial map={textures.court} gradientMap={toonGrad()} /></mesh>
    <mesh position={[0, plat / 2, 6]} material={toon('#B9B2A6')} castShadow receiveShadow><boxGeometry args={[gw + ww * 2 + 8, plat, 50]} /></mesh>
    <Stairs />
    {/* gate tower + wings */}
    <PaintedBlock w={gw} h={gh} d={gd} front={textures.gate} side="#EAD9B6" at={[0, plat + gh / 2, 0]} />
    {[-1, 1].map((sg) => <PaintedBlock key={sg} w={ww} h={wh} d={gd + 4} front={textures.wing} side="#EAD9B6" at={[sg * (gw / 2 + ww / 2), plat + wh / 2, 4]} />)}
    {/* cornice ledges in gold / red */}
    <mesh position={[0, plat + gh + 0.6, 0]} material={toon('#C8282A')} castShadow><boxGeometry args={[gw + 3, 1.2, gd + 3]} /></mesh>
    {[-1, 1].map((sg) => <mesh key={sg} position={[sg * (gw / 2 + ww / 2), plat + wh + 0.5, 4]} material={toon('#2A6FD0')} castShadow><boxGeometry args={[ww + 2, 1, gd + 6]} /></mesh>)}
    {/* gilded roofs */}
    <GoldRoof at={[0, plat + gh + 1.2, 0]} w={gw + 2} d={gd + 2} h={14} tiers={2} />
    {[-1, 1].map((sg) => <group key={sg}><GoldRoof at={[sg * (gw / 2 + ww / 2), plat + wh + 1, 4]} w={ww} d={gd + 5} h={8} tiers={1} />
      {[-1, 1].map((k) => <Kalash key={k} at={[sg * (gw / 2 + 0.6) , plat + gh + 1.2, k * gd / 2 - 0.5]} s={0.55} />)}</group>)}
    {/* sanctum glow + bells + lamps at the door */}
    <sprite position={[0, plat + 6, -gd / 2 - 0.6]} scale={[12, 12, 1]}><spriteMaterial map={glowTex()} transparent depthWrite={false} opacity={0.85} /></sprite>
    <Bell top={[-2.6, plat + 12.6, -gd / 2 - 0.8]} s={0.75} swing={Math.sin(f / 9) * 8} chain={1.2} />
    <Bell top={[2.6, plat + 12.6, -gd / 2 - 0.8]} s={0.75} swing={Math.sin(f / 10 + 1) * 8} chain={1.2} />
    <Bell top={[0, plat + 13.6, -gd / 2 - 0.8]} s={1} swing={Math.sin(f / 8 + 2) * 6} chain={1.0} />
    {[-6.5, 6.5].map((x, i) => <Flame key={x} at={[x, plat + 1.2, -gd / 2 - 1.2]} f={f} s={0.7} seed={i * 5} />)}
    {/* flags + prayer buntings */}
    <mesh position={[3, plat + gh + 30, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.2, 0.2, 14, 6]} /></mesh>
    <Flag at={[3, plat + gh + 36, 0]} f={f} c="#F2731C" />
    {[-1, 1].map((sg) => <Bunting key={sg} a={[0, plat + gh + 22, 0]} b={[sg * (gw / 2 + ww), plat + wh, -gd / 2]} f={f} n={20} seed={sg} />)}
    {crowd && PIL.map(([x, z, c, fem], i) => <Pilgrim key={i} at={[x, 0, z]} cloth={c} female={fem} rotY={Math.PI + (hash(i) - 0.5) * 0.6} f={f} seed={i} />)}
  </>;
};
