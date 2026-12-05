// DETAILED 3D ASSETS (high-detail, reference "Kedarnath ka rahasya" look) for World3D:
// brick-textured Kedarnath temple, seated Nandi statue, pilgrims, triangular Kedarnath shivling with marigold garlands,
// gold lamp stands, temple bells, garbhagriha interior. All are builders that push polygons into `out` (use in World3D extra/dyn),
// plus 2D sprites (flames, beads, birds, petals) placed in the world with actors.
import React from 'react';
import { Poly, V3, ring, loft, fix, box, hash, project, Cam, Actor, peak } from './world3d';

let G = 1000;
const nextG = () => ++G;
export const KEDAR_VALLEY_SEED = 99; // preset="kedarnath" with this seed = the valley without the simple temple

/* ---------- primitives ---------- */
/** smooth-ish ellipsoid (nu x nv facets) */
export const ellipsoid = (out: Poly[], c: V3, r: V3, col: string, nu = 14, nv = 9, rotY = 0) => {
  const cy = Math.cos(rotY), sy = Math.sin(rotY);
  const pt = (u: number, v: number): V3 => {
    const th = (u / nu) * Math.PI * 2, ph = (v / nv) * Math.PI - Math.PI / 2;
    const x = Math.cos(ph) * Math.cos(th) * r[0], y = Math.sin(ph) * r[1], z = Math.cos(ph) * Math.sin(th) * r[2];
    return [c[0] + x * cy + z * sy, c[1] + y, c[2] - x * sy + z * cy];
  };
  for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++)
    out.push(fix({ p: [pt(u, v), pt(u + 1, v), pt(u + 1, v + 1), pt(u, v + 1)], c: col, obj: true }, c));
};
/** brick-textured planar face. O = origin corner, U/V = unit axes in the plane, outline = region in (u,v), N = outward normal */
export const brickFace = (out: Poly[], O: V3, U: V3, V: V3, N: V3, outline: [number, number][], inside: (u: number, v: number) => boolean,
  o: { bw?: number; bh?: number; gap?: number; mortar?: string; cols?: string[]; bias?: number } = {}) => {
  const { bw = 4.2, bh = 2.1, gap = 0.28, mortar = '#5E5C5E', cols = ['#9A9894', '#A8A6A2', '#8E8C8A', '#B2AFAA', '#A09C98'], bias } = o;
  const g = nextG();
  const P = (u: number, v: number, lift = 0): V3 => [O[0] + U[0] * u + V[0] * v + N[0] * lift, O[1] + U[1] * u + V[1] * v + N[1] * lift, O[2] + U[2] * u + V[2] * v + N[2] * lift];
  out.push({ p: outline.map(([u, v]) => P(u, v)), c: mortar, obj: true, n: N, g, o: 0, bias });
  const us = outline.map((q) => q[0]), vs = outline.map((q) => q[1]);
  const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
  let row = 0;
  for (let v = v0; v < v1 - 0.01; v += bh, row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let u = u0 - off; u < u1; u += bw) {
      const a = Math.max(u, u0) + gap / 2, b = Math.min(u + bw, u1) - gap / 2, c = v + gap / 2, d = Math.min(v + bh, v1) - gap / 2;
      if (b - a < 0.6 || d - c < 0.4) continue;
      if (!(inside(a, c) && inside(b, c) && inside(b, d) && inside(a, d))) continue;
      const col = cols[Math.floor(hash(u * 3.1, v * 7.3, row) * cols.length)];
      out.push({ p: [P(a, c, 0.12), P(b, c, 0.12), P(b, d, 0.12), P(a, d, 0.12)], c: col, obj: true, n: N, g, o: 1, bias });
    }
  }
};
const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1], NX: V3 = [-1, 0, 0], NZ: V3 = [0, 0, -1];
const goldC = '#E8B23A', goldD = '#B07A1A';

/* ---------- temple bell (hangs from `top`, swings by `ang` degrees around x) ---------- */
export const bell = (out: Poly[], top: V3, s = 1, ang = 0, chain = 6) => {
  const a = (ang * Math.PI) / 180;
  const at = (dy: number): V3 => [top[0], top[1] - Math.cos(a) * dy, top[2] + Math.sin(a) * dy];
  const k = chain;
  box(out, top[0], top[1] - k, top[2], 0.25, k, 0.25, '#7A5A2A');
  const c0 = at(k), rr = (dy: number, r: number) => ring(c0[0], c0[1] - Math.cos(a) * dy, c0[2] + Math.sin(a) * dy, r, 12);
  loft(out, [[[c0[0], c0[1] + 0.2, c0[2]]], rr(0.4 * s, 0.9 * s), rr(1.6 * s, 1.3 * s), rr(3 * s, 1.7 * s), rr(3.6 * s, 2.4 * s)].map((x) => x) as V3[][], [goldC, '#F2C24A', goldC, goldD], c0);
};
/* ---------- gold lamp stand (deepstambh). flames drawn by flameActors(lampTops(...)) ---------- */
export const lampStand = (out: Poly[], x: number, y: number, z: number, h = 16) => {
  loft(out, [ring(x, y, z, 2.2, 10), ring(x, y + 0.8, z, 1.8, 10), ring(x, y + 1.2, z, 0.6, 10), ring(x, y + h, z, 0.45, 10), [[x, y + h + 0.2, z]]], [goldD, goldC, '#F0C048', goldC], [x, y + 2, z]);
  for (const [k, r] of [[0.55, 2.4], [0.78, 1.8], [1, 1.3]] as [number, number][]) {
    const yy = y + h * k;
    loft(out, [ring(x, yy - 0.4, z, 0.5, 10), ring(x, yy, z, r, 10), ring(x, yy + 0.25, z, r, 10), [[x, yy + 0.25, z]]], [goldD, goldC, '#F6CC58'], [x, yy, z]);
  }
};
export const lampTops = (x: number, y: number, z: number, h = 16): V3[] => {
  const t: V3[] = [[x, y + h + 0.6, z]];
  for (const [k, r] of [[0.55, 2.4], [0.78, 1.8]] as [number, number][]) for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; t.push([x + Math.cos(a) * r * 0.85, y + h * k + 0.6, z + Math.sin(a) * r * 0.85]); }
  return t;
};
/** flickering flames at world points */
export const flameActors = (f: number, pts: V3[], size = 1.1): Actor[] => pts.map((p, i) => ({
  at: p, bias: 3, render: (sx, sy, k) => {
    const s = Math.min(size * k, 7), fl = 1 + Math.sin(f / 2.3 + i * 1.7) * 0.12;
    return <g transform={`translate(${sx},${sy}) scale(${s},${s * fl})`}>
      <circle cy={-0.9} r={2.6} fill="#FFB040" opacity={0.18} /><circle cy={-0.9} r={1.5} fill="#FFC860" opacity={0.25} />
      <path d={`M0 0.3 Q-0.75 -0.5 ${Math.sin(f / 3 + i) * 0.15} -2.1 Q0.75 -0.5 0 0.3Z`} fill="#FF9A2A" />
      <path d="M0 0.2 Q-0.4 -0.4 0 -1.2 Q0.4 -0.4 0 0.2Z" fill="#FFF0A0" />
    </g>;
  },
}));
/** marigold / bead garland along a 3D polyline: round 2D beads sized by distance */
export const garland = (pts: V3[], every = 0.75, r = 0.5, cols = ['#FF8A1E', '#FFB020', '#E8501E']): Actor[] => {
  const out: Actor[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / every));
    for (let j = 0; j < n; j++) {
      const t = j / n, p: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const c = cols[(i * 7 + j) % cols.length];
      out.push({ at: p, bias: 8, render: (sx, sy, k) => <g><circle cx={sx} cy={sy} r={r * k} fill={c} /><circle cx={sx - r * k * 0.3} cy={sy - r * k * 0.3} r={r * k * 0.35} fill="#FFE08A" opacity={0.7} /></g> });
    }
  }
  return out;
};

/* ---------- KEDARNATH TEMPLE (grey stone slabs, gabled front with emblem, robust conical shikhara) ---------- */
// front facade at z = z0, centred on x, ground (plinth top) at y.
export const KT = { hallW: 42, hallD: 34, wallH: 28, gableH: 16 };
export const kedarTemple = (out: Poly[], x: number, y: number, z0: number) => {
  const { hallW: w, hallD: d, wallH: h, gableH: gh } = KT, hw = w / 2;
  // plinth + front steps
  box(out, x, y - 4, z0 + 20, 66, 4, 74, '#7A7874', '#9A9894');
  for (let i = 0; i < 4; i++) box(out, x, y - 4 + i, z0 - 6 - (3 - i) * 2.4, 30, 1, 2.6, '#8A8884', '#A8A6A2');
  // front facade: rectangle + triangular gable, door hole left out of the bricks
  const door = (u: number, v: number) => Math.abs(u) < 6.2 && v < 17;
  const insideF = (u: number, v: number) => !door(u, v) && Math.abs(u) <= hw + 0.01 && (v <= h + 0.01 || v <= h + gh * (1 - Math.abs(u) / hw) + 0.01);
  brickFace(out, [x, y, z0], X, Y, NZ, [[-hw, 0], [hw, 0], [hw, h], [0, h + gh], [-hw, h], [-hw, 0]], insideF, { bw: 4.6, bh: 2.2 });
  // gable cornice (projecting stone band) + side pilasters
  const cor = (u0: number, v0: number, u1: number, v1: number) => { const g = nextG(); const A: V3 = [x + u0, y + v0, z0 - 1.2], B: V3 = [x + u1, y + v1, z0 - 1.2]; out.push({ p: [A, B, [B[0], B[1] + 1.4, B[2]], [A[0], A[1] + 1.4, A[2]]], c: '#B4B0AA', obj: true, n: NZ, g, o: 0 }); out.push({ p: [A, B, [B[0], B[1], z0], [A[0], A[1], z0]], c: '#7E7A76', obj: true, n: [0, -1, 0], g, o: 0 }); };
  cor(-hw - 1.5, h, 0, h + gh + 0.6); cor(0, h + gh + 0.6, hw + 1.5, h);
  cor(-hw - 1, h - 1.2, hw + 1, h - 1.2);
  box(out, x - hw - 0.6, y, z0 - 0.6, 3, h, 3, '#8E8A86', '#A8A49E'); box(out, x + hw + 0.6, y, z0 - 0.6, 3, h, 3, '#8E8A86', '#A8A49E');
  // side walls (bricks) + back wall
  brickFace(out, [x - hw, y, z0], Z, Y, NX, [[0, 0], [d, 0], [d, h], [0, h]], (u, v) => u >= -0.01 && u <= d + 0.01 && v <= h + 0.01, { bw: 4.6, bh: 2.2 });
  brickFace(out, [x + hw, y, z0], Z, Y, X, [[0, 0], [d, 0], [d, h], [0, h]], (u, v) => u >= -0.01 && u <= d + 0.01 && v <= h + 0.01, { bw: 4.6, bh: 2.2 });
  // roof: two stone-slab slopes from the gable ridge back to the shikhara
  for (const sgn of [-1, 1]) {
    const g = nextG(), N: V3 = [sgn * 0.7, 0.71, 0];
    const A: V3 = [x, y + h + gh, z0], B: V3 = [x + sgn * (hw + 1.5), y + h, z0], C: V3 = [x + sgn * (hw + 1.5), y + h, z0 + d], D: V3 = [x, y + h + gh, z0 + d];
    out.push({ p: [A, B, C, D], c: '#6E6C6A', obj: true, n: N, g, o: 0 });
    for (let i = 0; i < 9; i++) { const t0 = i / 9, t1 = (i + 0.85) / 9; const L = (t: number, s: number): V3 => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 0.1, A[2] + d * t]; out.push({ p: [L(0, t0), L(0, t1), L(1, t1), L(1, t0)], c: i % 2 ? '#8A8784' : '#7C7976', obj: true, n: N, g, o: 1 }); }
  }
  // door: dark frame opening with warm glow inside, gold frame
  const gD = nextG();
  out.push({ p: [[x - 6.2, y, z0 + 0.05], [x + 6.2, y, z0 + 0.05], [x + 6.2, y + 17, z0 + 0.05], [x - 6.2, y + 17, z0 + 0.05]], c: '#24160E', flat: true, obj: true, g: gD, o: 0 });
  out.push({ p: [[x - 4, y + 2, z0 + 0.03], [x + 4, y + 2, z0 + 0.03], [x + 4, y + 13, z0 + 0.03], [x - 4, y + 13, z0 + 0.03]], c: '#B8661E', flat: true, obj: true, g: gD, o: 1 });
  out.push({ p: [[x - 2.5, y + 2, z0 + 0.02], [x + 2.5, y + 2, z0 + 0.02], [x + 1, y + 6, z0 + 0.02], [x - 1, y + 4.6, z0 + 0.02]], c: '#3A2A22', flat: true, obj: true, g: gD, o: 2 });
  for (const [bx, by, bw, bh] of [[-6.9, 0, 1.4, 18], [6.9, 0, 1.4, 18], [0, 17, 15.2, 1.4]]) box(out, x + bx, y + by, z0 - 0.5, bw, bh, 1, goldC, '#F4CC5A');
  // SHIKHARA: robust stepped conical tower behind the hall
  const sz = z0 + d + 14, sw = 30;
  brickFace(out, [x - sw / 2, y, sz - sw / 2], X, Y, NZ, [[0, 0], [sw, 0], [sw, h + 6], [0, h + 6]], (u, v) => u > -0.01 && u < sw + 0.01 && v < h + 6.01, { bw: 4.6, bh: 2.2 });
  for (const sgn of [-1, 1]) brickFace(out, [x + sgn * sw / 2, y, sz - sw / 2], Z, Y, [sgn, 0, 0], [[0, 0], [sw, 0], [sw, h + 6], [0, h + 6]], (u, v) => u > -0.01 && u < sw + 0.01 && v < h + 6.01, { bw: 4.6, bh: 2.2 });
  let yy = y + h + 6, ww = sw + 2;
  for (let i = 0; i < 9; i++) {
    box(out, x, yy, sz, ww, 1.1, ww, '#7A7672', '#A6A29C');
    const nw = ww - 2.6;
    const g = nextG();
    // sloped tier faces (4 sides) with a slab line
    const c0: V3[] = [[x - ww / 2 + 1, yy + 1.1, sz - ww / 2 + 1], [x + ww / 2 - 1, yy + 1.1, sz - ww / 2 + 1], [x + ww / 2 - 1, yy + 1.1, sz + ww / 2 - 1], [x - ww / 2 + 1, yy + 1.1, sz + ww / 2 - 1]];
    const c1: V3[] = [[x - nw / 2, yy + 4.6, sz - nw / 2], [x + nw / 2, yy + 4.6, sz - nw / 2], [x + nw / 2, yy + 4.6, sz + nw / 2], [x - nw / 2, yy + 4.6, sz + nw / 2]];
    for (let k = 0; k < 4; k++) out.push(fix({ p: [c0[k], c0[(k + 1) % 4], c1[(k + 1) % 4], c1[k]], c: i % 2 ? '#9C9894' : '#8E8A86', obj: true, g, o: 0 }, [x, yy + 2, sz]));
    yy += 4.6; ww = nw;
  }
  ellipsoid(out, [x, yy + 1.4, sz], [ww * 0.55, 1.8, ww * 0.55], '#8E8A86', 14, 6);
  loft(out, [ring(x, yy + 2.8, sz, 1.4, 12), ring(x, yy + 4.2, sz, 2.2, 12), ring(x, yy + 5.6, sz, 1.2, 12), ring(x, yy + 6.4, sz, 0.5, 12), [[x, yy + 9, sz]]], [goldD, goldC, '#F4CC5A', goldC], [x, yy + 5, sz]);
  // flag on a pole at the top
  box(out, x + 2, yy + 3, sz, 0.35, 16, 0.35, '#6A4A2A');
  out.push({ p: [[x + 2, yy + 19, sz], [x + 11, yy + 16.5, sz - 1], [x + 2, yy + 14, sz]], c: '#F07A1E', obj: true, n: NZ, flat: true });
  return { top: [x, yy + 8, sz] as V3, emblem: [x, y + h + gh * 0.42, z0 - 0.8] as V3, door: [x, y, z0] as V3 };
};
/** prayer-flag strings (small triangles) from a point down to the facade corners */
export const bunting = (out: Poly[], from: V3, to: V3, n = 18, f = 0) => {
  const cols = ['#E8402A', '#F0A020', '#2A7AD8', '#F4E8D8', '#3AA04A'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, sag = Math.sin(t * Math.PI) * 6;
    const p: V3 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - sag, from[2] + (to[2] - from[2]) * t];
    const sw = Math.sin(f / 5 + i) * 0.4;
    out.push({ p: [[p[0] - 0.9, p[1], p[2]], [p[0] + 0.9, p[1], p[2]], [p[0] + sw, p[1] - 2.2, p[2] - 0.3]], c: cols[i % cols.length], obj: true, n: NZ, flat: true, bias: 3 });
  }
};
/** round emblem on the gable: stone disc with a gold trishul (2D, sized by distance) */
export const emblemActor = (at: V3, r = 4.2): Actor => ({
  at, bias: 6, render: (sx, sy, k) => <g transform={`translate(${sx},${sy}) scale(${k})`}>
    <circle r={r} fill="#6E6A66" /><circle r={r * 0.82} fill="#9A9690" /><circle r={r * 0.82} fill="none" stroke="#5A5652" strokeWidth={0.25} />
    <path d={`M0 ${r * 0.6} L0 ${-r * 0.55} M${-r * 0.32} ${-r * 0.1} Q${-r * 0.32} ${r * 0.18} 0 ${r * 0.2} Q${r * 0.32} ${r * 0.18} ${r * 0.32} ${-r * 0.1} M${-r * 0.32} ${-r * 0.1} L${-r * 0.32} ${-r * 0.42} M${r * 0.32} ${-r * 0.1} L${r * 0.32} ${-r * 0.42}`} stroke="#D8A030" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
  </g>,
});

/* ---------- NANDI statue (dark stone, seated, faces +z toward the temple) ---------- */
export const nandi = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const st = '#3A3840', stL = '#4E4C56';
  box(out, x, y, z, 11 * s, 3 * s, 17 * s, '#7E7A76', '#9C9894');
  box(out, x, y + 3 * s, z, 10.4 * s, 0.4 * s, 16.4 * s, '#C8202A', '#D8303A');
  const b = y + 3 * s;
  ellipsoid(out, [x, b + 4.4 * s, z - 0.5 * s], [4.6 * s, 4.2 * s, 7.6 * s], st, 24, 14);
  ellipsoid(out, [x, b + 7.6 * s, z + 3.2 * s], [3 * s, 2.4 * s, 3.2 * s], stL, 18, 10); // hump
  ellipsoid(out, [x, b + 8.6 * s, z + 8 * s], [2.4 * s, 2.8 * s, 3.2 * s], st, 18, 12, 0); // head
  ellipsoid(out, [x, b + 7.2 * s, z + 10.6 * s], [1.7 * s, 1.5 * s, 1.4 * s], stL, 10, 6); // muzzle
  for (const sg of [-1, 1]) {
    loft(out, [ring(x + sg * 1.5 * s, b + 10.6 * s, z + 7.6 * s, 0.45 * s, 8), [[x + sg * 2.8 * s, b + 12.6 * s, z + 7.4 * s]]], ['#6A6670'], [x + sg * 2 * s, b + 11.5 * s, z + 7.5 * s]);
    ellipsoid(out, [x + sg * 2.6 * s, b + 9.4 * s, z + 7.0 * s], [0.9 * s, 0.4 * s, 0.6 * s], st, 10, 6);
    ellipsoid(out, [x + sg * 4 * s, b + 1.4 * s, z + 3.6 * s], [1.4 * s, 1.1 * s, 3.2 * s], stL, 16, 8); // folded front legs
    ellipsoid(out, [x + sg * 4.2 * s, b + 2.2 * s, z - 4.4 * s], [1.7 * s, 2 * s, 3 * s], stL, 16, 8); // hind thighs
  }
  // red cloth with gold border over the back
  const g = nextG(), cz0 = z - 3.8 * s, cz1 = z + 2.2 * s;
  for (const sg of [-1, 1]) {
    out.push({ p: [[x, b + 8.7 * s, cz0], [x, b + 8.7 * s, cz1], [x + sg * 5 * s, b + 4.2 * s, cz1], [x + sg * 5 * s, b + 4.2 * s, cz0]], c: '#C8202A', obj: true, n: [sg * 0.7, 0.7, 0], g, o: 0, bias: 4 });
    out.push({ p: [[x + sg * 4.6 * s, b + 4.6 * s, cz0], [x + sg * 4.6 * s, b + 4.6 * s, cz1], [x + sg * 5.1 * s, b + 3.6 * s, cz1], [x + sg * 5.1 * s, b + 3.6 * s, cz0]], c: goldC, obj: true, n: [sg, 0.2, 0], g, o: 1, bias: 4 });
  }
  return { neck: [x, b + 7.4 * s, z + 6.4 * s] as V3 };
};

/* ---------- pilgrim (simple 3D devotee) ---------- */
export const pilgrim = (out: Poly[], x: number, y: number, z: number, cloth: string, s = 1, female = false, seed = 0) => {
  loft(out, [ring(x, y, z, (female ? 1.7 : 1.3) * s, 10), ring(x, y + 4 * s, z, 1.2 * s, 10), ring(x, y + 6.6 * s, z, 1.35 * s, 10), ring(x, y + 7.4 * s, z, 0.7 * s, 10), [[x, y + 7.6 * s, z]]], [cloth, cloth, cloth, cloth], [x, y + 4 * s, z]);
  ellipsoid(out, [x, y + 8.6 * s, z], [1 * s, 1.15 * s, 1 * s], '#C88A5A', 10, 7);
  ellipsoid(out, [x, y + 9.1 * s, z + 0.15 * s], [1.05 * s, 0.85 * s, 1.05 * s], female ? cloth : hash(seed, 5) > 0.5 ? '#F0E8D8' : '#2A1A14', 10, 6);
};

/* ---------- KEDARNATH SHIVLING: rough triangular dark rock (the bull's hump) on a brass base ---------- */
/** height of the rock at (u,w) in local units: ridge rising from left to a peak right of centre, steep right side */
export const shivH = (u: number, w: number, H = 11) => {
  const L = 15, Wd = 8;
  const e = 1 - (u / L) ** 2 - (w / Wd) ** 2; if (e <= 0) return 0;
  const tri = u < 4 ? (u + L) / (4 + L) : Math.max(0, 1 - (u - 4) / (L - 4) * 1.15);
  const ridge = Math.exp(-((w / (Wd * 0.62)) ** 2));
  const rough = (hash(Math.round(u * 1.3), Math.round(w * 1.3), 3) - 0.5) * 0.8;
  return Math.max(0, H * tri * ridge * Math.min(1, e * 2.2) + rough * Math.min(1, e * 3));
};
export const shivling = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const nu = 30, nw = 16, L = 15, Wd = 8;
  const P = (i: number, j: number): V3 => { const u = -L + (2 * L * i) / nu, w = -Wd + (2 * Wd * j) / nw; return [x + u * s, y + 0.9 * s + shivH(u, w) * s, z + w * s]; };
  const cols = ['#322E2C', '#36312E'];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
    if (a[1] + b[1] + c[1] + d[1] - 4 * (y + 0.9 * s) < 0.05) continue;
    const col = cols[Math.floor(hash(i, j, 11) * cols.length)];
    for (const tri of [[a, b, c], [a, c, d]]) out.push(fix({ p: tri, c: col, obj: true, bias: 2 }, [x, y - 6 * s, z]));
  }
  // brass base ring (jalaheri)
  const ringPts = (r: number, yy: number, n = 28): V3[] => Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2; return [x + Math.cos(t) * (L + r) * s, yy, z + Math.sin(t) * (Wd + r) * s]; });
  loft(out, [ringPts(1.6, y, 28), ringPts(1.6, y + 0.9 * s, 28), ringPts(-0.2, y + 0.9 * s, 28)], [goldD, goldC], [x, y - 2, z]);
};
/** garlands draped over the shivling ridge (actors) */
export const shivGarlands = (x: number, y: number, z: number, s = 1): Actor[] => {
  const line = (u0: number, w0: number, u1: number, w1: number, n = 22): V3[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = u0 + (u1 - u0) * t, w = w0 + (w1 - w0) * t; return [x + u * s, y + 1.2 * s + shivH(u, w) * s, z + w * s]; });
  return [
    ...garland(line(-12, -2.2, 4, -1.6), 0.7 * s, 0.42 * s),
    ...garland(line(-6, -6.6, 4.5, -0.4, 16), 0.7 * s, 0.42 * s, ['#FFB020', '#FF8A1E']),
    ...garland(line(1, -6.8, 9, -0.8, 14), 0.7 * s, 0.42 * s, ['#E8501E', '#FF8A1E', '#FFB020']),
    ...garland(line(-14, -5, 13, -5.5, 30), 0.8 * s, 0.45 * s),
  ];
};

/* ---------- garbhagriha interior: stone-tile floor, warm brick walls with wooden beams, ceiling ---------- */
export const sanctum = (out: Poly[], cz = 25) => {
  const wallCols = ['#8A5A32', '#7E5230', '#94643A', '#734A2A', '#9A6A40'];
  // floor tiles
  for (let i = -6; i < 6; i++) for (let j = -3; j < 7; j++) {
    const x0 = i * 7, z0 = cz - 25 + j * 7, c = ['#5A3A24', '#64422A', '#4E3220'][Math.floor(hash(i, j, 2) * 3)];
    out.push({ p: [[x0 + 0.15, 0, z0 + 0.15], [x0 + 6.85, 0, z0 + 0.15], [x0 + 6.85, 0, z0 + 6.85], [x0 + 0.15, 0, z0 + 6.85]], c, n: [0, 1, 0], bias: -40 });
  }
  brickFace(out, [-42, 0, cz + 20], X, Y, NZ, [[0, 0], [84, 0], [84, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -60 });
  brickFace(out, [-36, 0, cz - 30], Z, Y, X, [[0, 0], [50, 0], [50, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -50 });
  brickFace(out, [36, 0, cz - 30], Z, Y, NX, [[0, 0], [50, 0], [50, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -50 });
  for (const yy of [16, 26, 36]) box(out, 0, yy, cz + 19, 84, 1.2, 1.6, '#6A3A1A', '#C8862E');
  out.push({ p: [[-40, 46, cz - 30], [40, 46, cz - 30], [40, 46, cz + 20], [-40, 46, cz + 20]], c: '#2A1A10', n: [0, -1, 0], bias: -70 });
};
/** small clay diya on the floor (flame via flameActors) */
export const diya = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  loft(out, [ring(x, y, z, 0.6 * s, 10), ring(x, y + 0.5 * s, z, 1.4 * s, 10), ring(x, y + 0.7 * s, z, 1.5 * s, 10), [[x, y + 0.6 * s, z]]], ['#9A4A1E', '#B85A24', '#4A2410'], [x, y + 0.3, z]);
};

/* ---------- 2D overlays ---------- */
/** flock of birds crossing the sky (flapping V shapes) */
export const Birds: React.FC<{ f: number; n?: number; y?: number; speed?: number; dir?: 1 | -1 }> = ({ f, n = 9, y = 260, speed = 2.2, dir = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const x = dir > 0 ? -60 + ((f * speed + i * 47 + hash(i, 1) * 80) % 700) : 600 - ((f * speed + i * 47) % 700);
    const yy = y + hash(i, 2) * 160 - i * 6 + Math.sin(f / 9 + i) * 6, s = 0.7 + hash(i, 3) * 0.9, w = Math.sin(f / 2.2 + i * 1.3);
    return <g key={i} transform={`translate(${x},${yy}) scale(${dir * s},${s})`}>
      <path d={`M-14 ${-6 * w} Q-7 ${-2 - 4 * w} 0 0 Q7 ${-2 - 4 * w} 14 ${-6 * w}`} stroke="#3A3440" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M-13 ${-6 * w} Q-7 ${-3 - 4 * w} 0 -1`} stroke="#E8E4F0" strokeWidth={1.2} fill="none" />
    </g>;
  })}</g>
);
/** falling flower petals (marigold / rose) */
export const Petals: React.FC<{ f: number; n?: number }> = ({ f, n = 26 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const sp = 0.8 + hash(i, 4) * 1.3, y = ((f * sp * 2.2 + hash(i, 5) * 1000) % 1020) - 40, x = hash(i, 6) * 540 + Math.sin(f / 14 + i) * 18;
    const c = ['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'][i % 4];
    return <ellipse key={i} cx={x} cy={y} rx={3 + hash(i, 7) * 2} ry={1.6} fill={c} transform={`rotate(${f * 4 + i * 40},${x},${y})`} opacity={0.9} />;
  })}</g>
);
/** soft light rays behind a point (sky) */
export const SkyRays: React.FC<{ cx: number; cy: number; f: number; op?: number }> = ({ cx, cy, f, op = 0.12 }) => (
  <g opacity={op}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${cx},${cy}) rotate(${i * 25.7 + Math.sin(f / 60) * 4})`} d="M-14 0 L-60 -700 L60 -700 L14 0Z" fill="#FFF4E0" />)}</g>
);
export { peak, project };
export type { Cam };
