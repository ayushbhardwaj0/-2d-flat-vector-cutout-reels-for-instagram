// LOW-POLY 3D WORLDS: a tiny software 3D renderer drawn as flat-shaded SVG polygons (no WebGL needed).
// Use as the BACKGROUND of a scene; the 2D cut-out puppets are drawn on top (or placed in the world with `actors`).
// World units: x right, y up, z forward. Ground is around y = 0. A standing person is ~10 units tall.
// <World3D f preset time cam actors /> draws sky + terrain + objects for a camera. Camera moves = fly-through.
import React, { useMemo } from 'react';

export type V3 = [number, number, number];
export type Cam = { x: number; y: number; z: number; yaw?: number; pitch?: number; fov?: number };
export type WTime = 'day' | 'sunset' | 'night' | 'dawn' | 'dusk' | 'interior';
export type Preset = 'void' | 'himalaya' | 'kedarnath' | 'meadow' | 'snowpeak' | 'forest' | 'battlefield' | 'riverside' | 'desert';
export type Poly = { p: V3[]; c: string; obj?: boolean; n?: V3; glow?: boolean; bias?: number; flat?: boolean; g?: number; o?: number };

const W = 540, H = 960;
export const hash = (a: number, b = 0, c = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
const smooth = (t: number) => t * t * (3 - 2 * t);
/** 2D value noise 0..1 */
const noise = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), xf = smooth(x - xi), zf = smooth(z - zi);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf;
};
const fbm = (x: number, z: number) => noise(x, z) * 0.55 + noise(x * 2.1, z * 2.1) * 0.3 + noise(x * 4.3, z * 4.3) * 0.15;

export const hex = (h: string): V3 => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const rgb = (c: V3) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/* ---------- palettes per time of day ---------- */
type Pal = { sky: [string, string, string]; fog: string; light: V3; amb: number; dif: number; tint: string; orb?: { c: string; dir: V3; r: number } ; stars?: boolean };
const PAL: Record<WTime, Pal> = {
  day: { sky: ['#3F7FD6', '#8DBCEB', '#DCEBF6'], fog: '#C9DDF0', light: norm([-0.5, 0.85, -0.35]), amb: 0.58, dif: 0.55, tint: '#FFFFFF', orb: { c: '#FFF8DC', dir: norm([-0.6, 0.55, 1]), r: 22 } },
  dawn: { sky: ['#5A6AB0', '#E8A0A0', '#FFE0B0'], fog: '#F2CDB8', light: norm([0.7, 0.45, 0.4]), amb: 0.55, dif: 0.55, tint: '#FFE6D0', orb: { c: '#FFE8B0', dir: norm([0.5, 0.12, 1]), r: 30 } },
  sunset: { sky: ['#3A2A6A', '#D8705A', '#FFC27A'], fog: '#E8A882', light: norm([0.75, 0.35, 0.5]), amb: 0.5, dif: 0.6, tint: '#FFD0A8', orb: { c: '#FFD890', dir: norm([0.35, 0.08, 1]), r: 34 } },
  dusk: { sky: ['#2A2C6E', '#6A5AA8', '#E6A8B8'], fog: '#B8A0C8', light: norm([0.55, 0.6, -0.55]), amb: 0.56, dif: 0.52, tint: '#F4E6F0', orb: undefined },
  interior: { sky: ['#1A0E08', '#2A160C', '#3A2010'], fog: '#2A1408', light: norm([0.2, 0.7, -0.7]), amb: 0.5, dif: 0.6, tint: '#FFD8A8', orb: undefined },
  night: { sky: ['#070B22', '#16224E', '#2E3A6A'], fog: '#2A3460', light: norm([-0.4, 0.8, 0.4]), amb: 0.42, dif: 0.45, tint: '#A8BCEC', orb: { c: '#F4ECD8', dir: norm([0.45, 0.45, 1]), r: 18 }, stars: true },
};

/* ---------- camera ---------- */
const camBasis = (c: Cam) => {
  const y = ((c.yaw ?? 0) * Math.PI) / 180, p = ((c.pitch ?? -8) * Math.PI) / 180;
  return { cy: Math.cos(y), sy: Math.sin(y), cp: Math.cos(p), sp: Math.sin(p), focal: (H / 2) / Math.tan((((c.fov ?? 60) * Math.PI) / 180) / 2) };
};
type Basis = ReturnType<typeof camBasis>;
const toCam = (c: Cam, b: Basis, q: V3): V3 => {
  const dx = q[0] - c.x, dy = q[1] - c.y, dz = q[2] - c.z;
  const x1 = dx * b.cy - dz * b.sy, z1 = dx * b.sy + dz * b.cy;
  return [x1, dy * b.cp - z1 * b.sp, dy * b.sp + z1 * b.cp];
};
const NEAR = 0.6;
/** world point -> screen {x, y, z (depth), k (px per world unit at that depth)}; null if behind the camera */
export const project = (c: Cam, q: V3) => {
  const b = camBasis(c), v = toCam(c, b, q);
  if (v[2] < NEAR) return null;
  return { x: W / 2 + (v[0] / v[2]) * b.focal, y: H / 2 - (v[1] / v[2]) * b.focal, z: v[2], k: b.focal / v[2] };
};
/** clip a camera-space polygon against the near plane */
const clipNear = (ps: V3[]): V3[] => {
  const out: V3[] = [];
  for (let i = 0; i < ps.length; i++) {
    const a = ps[i], b = ps[(i + 1) % ps.length], ia = a[2] >= NEAR, ib = b[2] >= NEAR;
    if (ia) out.push(a);
    if (ia !== ib) { const t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); }
  }
  return out;
};

/* ---------- camera moves ---------- */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeIO = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
/** keyframed camera: keys = [[frame, cam], ...] (eased between keys). Classic fly-through. */
export const camPath = (f: number, keys: [number, Cam][]): Cam => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, a] = keys[i - 1], [f1, b] = keys[i];
    if (f <= f1) {
      const t = easeIO((f - f0) / (f1 - f0));
      return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t), yaw: lerp(a.yaw ?? 0, b.yaw ?? 0, t), pitch: lerp(a.pitch ?? -8, b.pitch ?? -8, t), fov: lerp(a.fov ?? 60, b.fov ?? 60, t) };
    }
  }
  return keys[keys.length - 1][1];
};
/** orbit around a world point (deg per frame `speed`), radius r, height h, looking at the point */
export const camOrbit = (f: number, at: V3, r = 60, h = 25, speed = 0.25, start = 180): Cam => {
  const a = ((start + f * speed) * Math.PI) / 180;
  const x = at[0] + Math.sin(a) * r, z = at[2] + Math.cos(a) * r;
  return camLookAt([x, at[1] + h, z], at);
};
/** a camera at `from` looking at `to` */
export const camLookAt = (from: V3, to: V3, fov = 60): Cam => {
  const d = sub(to, from);
  return { x: from[0], y: from[1], z: from[2], yaw: (Math.atan2(d[0], d[2]) * 180) / Math.PI, pitch: (Math.atan2(d[1], Math.hypot(d[0], d[2])) * 180) / Math.PI, fov };
};

/* ---------- geometry builders ---------- */
export const ring = (cx: number, y: number, cz: number, r: number, n: number, rot = 0, jit = 0, seed = 0): V3[] =>
  Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2, rr = r * (1 + (hash(seed, i) - 0.5) * jit); return [cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr]; });
/** solid between rings (each ring same n); last ring may be a single apex point */
export const loft = (out: Poly[], rings: V3[][], cols: string[], center: V3) => {
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1], n = A.length;
    for (let i = 0; i < n; i++) {
      const a = A[i], b = A[(i + 1) % n];
      if (B.length === 1) out.push(fix({ p: [a, b, B[0]], c: cols[k], obj: true }, center));
      else out.push(fix({ p: [a, b, B[(i + 1) % n], B[i]], c: cols[k], obj: true }, center));
    }
  }
};
/** orient the face normal outward from `center` (lighting is then independent of winding) */
export const fix = (q: Poly, center: V3): Poly => {
  let n = norm(cross(sub(q.p[1], q.p[0]), sub(q.p[2], q.p[0])));
  const m = q.p.reduce((s, v) => [s[0] + v[0] / q.p.length, s[1] + v[1] / q.p.length, s[2] + v[2] / q.p.length] as V3, [0, 0, 0] as V3);
  if (dot(n, sub(m, center)) < 0) n = [-n[0], -n[1], -n[2]];
  q.n = n; return q;
};
export const box = (out: Poly[], x: number, y: number, z: number, w: number, h: number, d: number, c: string, top = c) => {
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y + h, ctr: V3 = [x, y + h / 2, z];
  const f = (p: V3[], col: string) => out.push(fix({ p, c: col, obj: true }, ctr));
  f([[x0, y, z0], [x1, y, z0], [x1, y1, z0], [x0, y1, z0]], c);
  f([[x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]], c);
  f([[x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0]], c);
  f([[x1, y, z0], [x1, y, z1], [x1, y1, z1], [x1, y1, z0]], c);
  f([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top);
};
export const pine = (out: Poly[], x: number, y: number, z: number, h: number, seed: number, snow = false) => {
  const g = ['#1F5A36', '#24673C', '#2B7444', '#1A4E30'][Math.floor(hash(seed, 3) * 4)];
  loft(out, [ring(x, y, z, h * 0.05, 5), ring(x, y + h * 0.3, z, h * 0.05, 5)], ['#5A3A22'], [x, y + h * 0.15, z]);
  const tiers = 3;
  for (let t = 0; t < tiers; t++) {
    const yb = y + h * (0.22 + t * 0.24), r = h * (0.36 - t * 0.09), top = yb + h * (0.42 - t * 0.04);
    loft(out, [ring(x, yb, z, r, 6, seed + t, 0.25, seed * 7 + t), [[x, top, z]]], [snow && t === tiers - 1 ? '#EEF3F8' : g], [x, yb + h * 0.1, z]);
  }
};
export const bushTree = (out: Poly[], x: number, y: number, z: number, h: number, seed: number, col = '#3E8A3A') => {
  loft(out, [ring(x, y, z, h * 0.06, 5), ring(x, y + h * 0.45, z, h * 0.05, 5)], ['#6A4428'], [x, y + h * 0.2, z]);
  const cy = y + h * 0.68, r = h * 0.34;
  loft(out, [[[x, cy - r * 0.8, z]], ring(x, cy - r * 0.2, z, r, 7, seed, 0.3, seed), ring(x, cy + r * 0.45, z, r * 0.75, 7, seed + 0.4, 0.3, seed + 1), [[x, cy + r * 1.05, z]]].map((r0) => r0) as V3[][], [col, col, col], [x, cy, z]);
};
export const rock = (out: Poly[], x: number, y: number, z: number, r: number, seed: number, col = '#7C7F88') => {
  loft(out, [ring(x, y - r * 0.2, z, r, 6, seed, 0.4, seed), ring(x, y + r * 0.5, z, r * 0.7, 6, seed + 0.5, 0.4, seed + 3), [[x + r * 0.1, y + r * 0.9, z]]], [col, col], [x, y + r * 0.3, z]);
};
/** jagged snow-capped peak */
export const peak = (out: Poly[], x: number, z: number, r: number, h: number, seed: number, rockC = '#6E7894', snowC = '#F1F5FB', snowLine = 0.45) => {
  const n = 9, base = ring(x, -4, z, r, n, seed, 0.35, seed), mid = ring(x, h * snowLine, z, r * (1 - snowLine) * 0.95, n, seed + 0.3, 0.5, seed + 9);
  const hi = ring(x, h * (snowLine + (1 - snowLine) * 0.55), z, r * 0.22, n, seed + 0.6, 0.6, seed + 4);
  loft(out, [base, mid, hi, [[x + r * 0.05, h, z]]], [rockC, snowC, snowC], [x, h * 0.3, z]);
};
/** Kedarnath-style stone temple: plinth, garbhagriha with stepped shikhara + kalash, front mandapa with sloped roof, flag. Faces -z (toward camera). */
export const temple = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const st = '#8E8A86', stD = '#6E6A68', stL = '#A8A49E';
  box(out, x, y, z, 26 * s, 2 * s, 34 * s, stD, stL);
  box(out, x, y + 2 * s, z, 22 * s, 1.5 * s, 30 * s, stD, stL);
  box(out, x, y + 3.5 * s, z + 5 * s, 16 * s, 12 * s, 16 * s, st);
  let yy = y + 15.5 * s;
  for (let i = 0; i < 5; i++) { const w = (16 - i * 2.2) * s; box(out, x, yy, z + 5 * s, w, 3 * s, w, i % 2 ? st : stL); yy += 3 * s; }
  loft(out, [ring(x, yy, z + 5 * s, 5.4 * s, 4, Math.PI / 4), [[x, yy + 9 * s, z + 5 * s]]], [stL], [x, yy + 3 * s, z + 5 * s]);
  loft(out, [ring(x, yy + 8.5 * s, z + 5 * s, 1.2 * s, 6), ring(x, yy + 10.5 * s, z + 5 * s, 1.5 * s, 6), [[x, yy + 12.5 * s, z + 5 * s]]], ['#E0B040', '#F2C852'], [x, yy + 10 * s, z + 5 * s]);
  box(out, x, y + 3.5 * s, z - 7 * s, 14 * s, 8 * s, 10 * s, st);
  const r0 = y + 11.5 * s, x0 = x - 8 * s, x1 = x + 8 * s, z0 = z - 13 * s, z1 = z - 1 * s, ctr: V3 = [x, r0 + 2 * s, z - 7 * s];
  out.push(fix({ p: [[x0, r0, z0], [x1, r0, z0], [x1, r0 + 5 * s, z1], [x0, r0 + 5 * s, z1]], c: stL, obj: true }, ctr));
  out.push(fix({ p: [[x0, r0, z0], [x0, r0 + 5 * s, z1], [x0, r0, z1]], c: stD, obj: true }, ctr));
  out.push(fix({ p: [[x1, r0, z0], [x1, r0 + 5 * s, z1], [x1, r0, z1]], c: stD, obj: true }, ctr));
  box(out, x, y + 3.5 * s, z - 12.05 * s, 5 * s, 6 * s, 0.2 * s, '#2A2020');
  box(out, x + 9 * s, y + 3.5 * s, z - 13 * s, 0.4 * s, 20 * s, 0.4 * s, '#5A3A22');
  out.push({ p: [[x + 9 * s, y + 23.5 * s, z - 13 * s], [x + 15 * s, y + 21.5 * s, z - 13 * s], [x + 9 * s, y + 19.5 * s, z - 13 * s]], c: '#F07A1E', obj: true, n: [0, 0, -1] });
};
export const hut = (out: Poly[], x: number, y: number, z: number, s = 1, wall = '#C89A5A', roof = '#8A5A2A') => {
  box(out, x, y, z, 10 * s, 6 * s, 8 * s, wall);
  const r0 = y + 6 * s, ctr: V3 = [x, r0 + 2, z];
  out.push(fix({ p: [[x - 6 * s, r0, z - 5 * s], [x + 6 * s, r0, z - 5 * s], [x + 6 * s, r0 + 4 * s, z], [x - 6 * s, r0 + 4 * s, z]], c: roof, obj: true }, ctr));
  out.push(fix({ p: [[x - 6 * s, r0, z + 5 * s], [x + 6 * s, r0, z + 5 * s], [x + 6 * s, r0 + 4 * s, z], [x - 6 * s, r0 + 4 * s, z]], c: roof, obj: true }, ctr));
  box(out, x, y, z - 4.05 * s, 2.4 * s, 4 * s, 0.2 * s, '#3A2414');
};

/* ---------- presets: height function + colours + objects ---------- */
type World = { polys: Poly[]; h: (x: number, z: number) => number };
const GRID = { x0: -380, x1: 380, z0: -380, z1: 760, step: 22 };
const buildWorld = (preset: Preset, seed: number): World => {
  const polys: Poly[] = [];
  if (preset === 'void') return { polys, h: () => 0 };
  const S = seed * 13.7;
  const river = (x: number, z: number) => Math.abs(x - (Math.sin(z / 90 + S) * 40 + 70));
  const cfg = {
    himalaya: { amp: 26, freq: 1 / 110, rise: 0.07, ground: ['#5E9A48', '#6FAE52', '#4E8A3E'], high: '#8A8E80', snow: 42, trees: 130, rocks: 40, peaks: true, river: true },
    kedarnath: { amp: 20, freq: 1 / 120, rise: 0.06, ground: ['#5E9A48', '#6FAE52', '#4E8A3E'], high: '#8A8E80', snow: 40, trees: 90, rocks: 34, peaks: true, river: true },
    meadow: { amp: 12, freq: 1 / 130, rise: 0.03, ground: ['#6FB24E', '#82C05A', '#5EA044'], high: '#6FAE52', snow: 999, trees: 60, rocks: 18, peaks: true, river: false },
    snowpeak: { amp: 18, freq: 1 / 120, rise: 0.06, ground: ['#E6EDF6', '#F4F7FB', '#D2DCEA'], high: '#C8D2E2', snow: -99, trees: 70, rocks: 45, peaks: true, river: false },
    forest: { amp: 14, freq: 1 / 120, rise: 0.03, ground: ['#3E7A34', '#4A8A3C', '#356C2E'], high: '#3E7A34', snow: 999, trees: 260, rocks: 24, peaks: false, river: false },
    battlefield: { amp: 6, freq: 1 / 140, rise: 0.02, ground: ['#9A6A40', '#A8784A', '#8A5E38'], high: '#7A5A3A', snow: 999, trees: 0, rocks: 18, peaks: false, river: false },
    riverside: { amp: 10, freq: 1 / 120, rise: 0.03, ground: ['#6FAE52', '#7CB85A', '#5E9A48'], high: '#7A8A60', snow: 999, trees: 90, rocks: 26, peaks: true, river: true },
    desert: { amp: 10, freq: 1 / 100, rise: 0.02, ground: ['#E0B070', '#EABE80', '#D4A262'], high: '#C89A5A', snow: 999, trees: 0, rocks: 10, peaks: false, river: false },
  }[preset];
  const flat = (x: number, z: number) => (preset === 'kedarnath' ? Math.max(0, 1 - Math.hypot(x, z - 260) / 70) : 0); // temple plateau
  const h = (x: number, z: number) => {
    let y = (fbm(x * cfg.freq + S, z * cfg.freq) - 0.45) * cfg.amp * 2 + Math.max(0, z - 120) * cfg.rise + Math.abs(x) * cfg.rise * 0.35;
    if (cfg.river) { const r = river(x, z); if (r < 26) y -= (1 - r / 26) * 5; }
    if (preset === 'himalaya' || preset === 'snowpeak') { const p = Math.abs(x + Math.sin(z / 70) * 18); if (p < 14) y = y * 0.6; } // trail valley
    const fl = flat(x, z); y = y * (1 - fl) + 8 * fl;
    return y;
  };
  // terrain grid (two triangles per cell, flat shaded)
  const { x0, x1, z0, z1, step } = GRID;
  for (let z = z0; z < z1; z += step) for (let x = x0; x < x1; x += step) {
    const a: V3 = [x, h(x, z), z], b: V3 = [x + step, h(x + step, z), z], c: V3 = [x + step, h(x + step, z + step), z + step], d: V3 = [x, h(x, z + step), z + step];
    for (const [tri, k] of [[[a, b, c], 0], [[a, c, d], 1]] as [V3[], number][]) {
      const my = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, mz = (tri[0][2] + tri[1][2] + tri[2][2]) / 3;
      let c0 = cfg.ground[Math.floor(hash(x, z, k) * 3)];
      if (my > cfg.snow) c0 = hash(x, z, 9) > 0.3 ? '#EEF3F9' : '#D8E2EE';
      else if (my > cfg.snow - 10) c0 = cfg.high;
      if (cfg.river && river(mx, mz) < 12) c0 = hash(x, z, k) > 0.5 ? '#4E9AD8' : '#5AA8E2';
      let n = norm(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0]))); if (n[1] < 0) n = [-n[0], -n[1], -n[2]];
      polys.push({ p: tri, c: c0, n });
    }
  }
  // far mountain range (always beyond the grid)
  // mountain range in a full ring around the valley, so every camera direction shows peaks on the horizon
  if (cfg.peaks) for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + hash(i, seed) * 0.15, R = 820 + hash(i, 2, seed) * 260;
    const x = Math.sin(a) * R, z = 200 + Math.cos(a) * R;
    const big = (preset === 'meadow' || preset === 'riverside' ? 0.75 : 1) * (0.75 + 0.5 * Math.max(0, Math.cos(a)));
    peak(polys, x, z, 120 + hash(i, 4) * 80, (140 + hash(i, 5, seed) * 150) * big, i + seed, preset === 'meadow' ? '#5E8A6A' : '#6E7894', '#F1F5FB', preset === 'meadow' ? 0.62 : 0.42);
  }
  if (preset === 'snowpeak') for (let i = 0; i < 6; i++) peak(polys, -200 + i * 80, 400 + hash(i, 8) * 150, 60, 90 + hash(i, 9) * 60, i + 50);
  // trees + rocks scattered (not on the trail / river / temple plateau)
  const free = (x: number, z: number) => !(cfg.river && river(x, z) < 22) && Math.abs(x + Math.sin(z / 70) * 18) > 22 && flat(x, z) < 0.05;
  for (let i = 0; i < cfg.trees; i++) {
    const x = (hash(i, 11, seed) - 0.5) * 700, z = -340 + hash(i, 12, seed) * 1060;
    if (!free(x, z)) continue;
    const y = h(x, z), size = 14 + hash(i, 13) * 12;
    if (y > cfg.snow + 6) continue;
    if (preset === 'meadow' || preset === 'riverside') bushTree(polys, x, y, z, size, i); else pine(polys, x, y, z, size + 4, i, preset === 'snowpeak' || y > cfg.snow - 12);
  }
  for (let i = 0; i < cfg.rocks; i++) {
    const x = (hash(i, 21, seed) - 0.5) * 700, z = -340 + hash(i, 22, seed) * 1060;
    if (!free(x, z)) continue;
    rock(polys, x, h(x, z), z, 2 + hash(i, 23) * 5, i, preset === 'desert' ? '#B8905A' : preset === 'snowpeak' ? '#8A93A6' : '#7C7F88');
  }
  if (preset === 'kedarnath' && seed !== 99) {
    temple(polys, 0, 8, 270, 1.4);
    for (let i = 0; i < 6; i++) hut(polys, (i % 2 ? 1 : -1) * (48 + i * 10), 8, 230 + i * 14, 0.9, '#B8B0A0', '#6A5A4A');
  }
  if (preset === 'meadow' || preset === 'riverside') for (let i = 0; i < 3; i++) hut(polys, -120 + i * 110, h(-120 + i * 110, 300 + i * 40), 300 + i * 40, 1.1);
  return { polys, h };
};

/* ---------- the renderer ---------- */
export type Actor = { at: V3; render: (sx: number, sy: number, k: number) => React.ReactNode; bias?: number };
export type WorldProps = { f: number; cam: Cam; preset?: Preset; time?: WTime; seed?: number; actors?: Actor[]; clouds?: boolean; extra?: (out: Poly[], h: (x: number, z: number) => number) => void; dyn?: Poly[]; fog?: [number, number, number]; overSky?: React.ReactNode; noGroundFill?: boolean };

export const World3D: React.FC<WorldProps> = ({ f, cam, preset = 'himalaya', time = 'day', seed = 1, actors = [], clouds = true, extra, dyn = [], fog: fogP = [120, 900, 0.85], overSky, noGroundFill }) => {
  const world = useMemo(() => buildWorld(preset, seed), [preset, seed]);
  const extraPolys = useMemo(() => { const o: Poly[] = []; extra?.(o, world.h); return o; }, [extra, world]);
  const P = PAL[time];
  const b = camBasis(cam);
  const fogC = hex(P.fog), tint = hex(P.tint);
  const items: { z: number; el: React.ReactNode; g?: number; o?: number }[] = [];
  // drifting low-poly clouds
  const cl: Poly[] = [];
  if (clouds && time !== 'night' && time !== 'interior') for (let i = 0; i < 7; i++) {
    const x = ((hash(i, 31, seed) * 900 + f * 0.25) % 900) - 450, z = 300 + hash(i, 32) * 500, y = 110 + hash(i, 33) * 60, r = 26 + hash(i, 34) * 22;
    loft(cl, [[[x, y - r * 0.25, z]], ring(x, y, z, r, 7, i, 0.3, i), ring(x, y + r * 0.3, z, r * 0.6, 7, i + 1, 0.3, i + 2), [[x, y + r * 0.5, z]]], ['#FFFFFF', '#F4F6FA', '#FFFFFF'], [x, y, z]);
  }
  const all = world.polys.concat(extraPolys, cl, dyn);
  for (let i = 0; i < all.length; i++) {
    const q = all[i];
    const cp = q.p.map((v) => toCam(cam, b, v));
    if (cp.every((v) => v[2] < NEAR)) continue;
    const cc = cp.some((v) => v[2] < NEAR) ? clipNear(cp) : cp;
    if (cc.length < 3) continue;
    const pts = cc.map((v) => [W / 2 + (v[0] / v[2]) * b.focal, H / 2 - (v[1] / v[2]) * b.focal]);
    let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (const [x, y] of pts) { if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
    if (maxx < -20 || minx > W + 20 || maxy < -20 || miny > H + 20) continue;
    const zAvg = cc.reduce((s, v) => s + v[2], 0) / cc.length;
    const dist = Math.hypot(q.p[0][0] - cam.x, q.p[0][1] - cam.y, q.p[0][2] - cam.z);
    const lit = q.flat ? 1 : P.amb + P.dif * Math.max(0, dot(q.n ?? [0, 1, 0], P.light));
    const jit = 0.95 + hash(i, 77) * 0.1;
    let col = hex(q.c).map((v) => v * lit * jit) as V3;
    col = [col[0] * tint[0] / 255, col[1] * tint[1] / 255, col[2] * tint[2] / 255];
    const fog = Math.min(fogP[2], Math.max(0, (dist - fogP[0]) / fogP[1]));
    col = mix(col, fogC, fog);
    const fill = rgb(col);
    items.push({ g: q.g, o: q.o, z: zAvg - (q.bias ?? (q.obj ? 2.5 : 0)), el: <path key={i} d={'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z'} fill={fill} stroke={fill} strokeWidth={0.7} strokeLinejoin="round" /> });
  }
  actors.forEach((a, i) => {
    const p = project(cam, a.at);
    if (p) items.push({ z: p.z - (a.bias ?? 6), el: <g key={`a${i}`}>{a.render(p.x, p.y, p.k)}</g> });
  });
  // grouped polys (a wall + its bricks) share one depth and keep their build order inside the group
  const gz: Record<number, [number, number]> = {};
  for (const it of items) if (it.g !== undefined) { const a = gz[it.g] ?? (gz[it.g] = [0, 0]); a[0] += it.z; a[1]++; }
  for (const it of items) if (it.g !== undefined) it.z = gz[it.g][0] / gz[it.g][1];
  items.sort((u, v) => (v.z - u.z) || ((u.o ?? 0) - (v.o ?? 0)));
  // sky
  const sid = `wsky${preset}${time}`;
  const horizonY = H / 2 + Math.tan(((cam.pitch ?? -8) * Math.PI) / 180) * b.focal;
  let orb: React.ReactNode = null;
  if (P.orb) {
    const d = P.orb.dir, op = project({ ...cam, x: 0, y: 0, z: 0 }, [d[0] * 1000, d[1] * 1000, d[2] * 1000]);
    if (op) orb = <g transform={`translate(${op.x},${op.y})`}><circle r={P.orb.r * 3.2} fill={P.orb.c} opacity={0.1} /><circle r={P.orb.r * 1.8} fill={P.orb.c} opacity={0.18} /><circle r={P.orb.r} fill={P.orb.c} /></g>;
  }
  return (
    <g>
      <defs><linearGradient id={sid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={P.sky[0]} /><stop offset={Math.max(0.1, Math.min(0.9, horizonY / H - 0.25))} stopColor={P.sky[1]} /><stop offset={Math.max(0.15, Math.min(0.98, horizonY / H))} stopColor={P.sky[2]} /><stop offset="1" stopColor={P.sky[2]} />
      </linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${sid})`} />
      {P.stars && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={hash(i, 1) * W} cy={hash(i, 2) * Math.max(80, horizonY)} r={0.6 + hash(i, 3) * 1.2} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 25 + i))} />)}
      {orb}
      {overSky}
      {!noGroundFill && <rect y={Math.max(0, horizonY)} width={W} height={H} fill={rgb(mix(hex(cfgGround(preset)), fogC, 0.35))} />}
      {items.map((it) => it.el)}
    </g>
  );
};
const cfgGround = (p: Preset) => (p === 'snowpeak' ? '#E6EDF6' : p === 'battlefield' ? '#9A6A40' : p === 'desert' ? '#E0B070' : p === 'forest' ? '#3E7A34' : '#5E9A48');

/** ground height of a preset at (x,z): stand actors on the terrain with at={[x, groundY('himalaya',1,x,z), z]} */
const cache: Record<string, World> = {};
export const groundY = (preset: Preset, seed: number, x: number, z: number) => {
  const k = preset + seed; if (!cache[k]) cache[k] = buildWorld(preset, seed);
  return cache[k].h(x, z);
};

/** helper to draw a 2D puppet standing at a world point: puppet origin = feet; worldH = height in world units (person ~10). natural = puppet height in design px at s=1 (~560 for Figure/RoyalKing). */
export const puppet = (worldH: number, node: (x: number, y: number, s: number) => React.ReactNode, natural = 560) =>
  (sx: number, sy: number, k: number) => node(sx, sy, (worldH * k) / natural);
