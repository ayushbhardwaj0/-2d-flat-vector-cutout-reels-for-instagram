// Stylised storm (latest Mahadev reference reel): flat layered cloud puffs with glowing rim lines, rain streaks, branching lightning + flash
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, glowTex } from './kit3d';
const hash = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const basic = (c: string, o = 1, add = false) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1 || add, opacity: o, depthWrite: !add, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
/** one bank of cartoon cloud puffs facing the camera (-z), with a glowing rim on each puff's upper edge */
export const CloudBank: React.FC<{ at?: V3; w?: number; n?: number; r?: number; fill?: string; dark?: string; rim?: string; f: number; seed?: number; drift?: number }> =
  ({ at = [0, 0, 0], w = 60, n = 14, r = 5, fill = '#E07A34', dark = '#A84A1E', rim = '#FFF08A', f, seed = 1, drift = 0.02 }) => {
  const disc = useMemo(() => new THREE.CircleGeometry(1, 40), []);
  const arcG = useMemo(() => new THREE.RingGeometry(0.93, 1.0, 40, 1, Math.PI * 0.08, Math.PI * 0.84), []);
  const mFill = useMemo(() => basic(fill), [fill]), mDark = useMemo(() => basic(dark), [dark]), mRim = useMemo(() => basic(rim), [rim]);
  return <group position={[at[0] + Math.sin(f / 90 + seed) * drift * 40, at[1], at[2]]}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i / (n - 1) - 0.5) * w + (hash(i, seed) - 0.5) * r, y = Math.abs(Math.sin(i * 1.7 + seed)) * r * 0.9, s = r * (0.7 + hash(i, seed + 2) * 0.6), z = -hash(i, seed + 3) * 0.6;
      return <group key={i} position={[x, y, z]}>
        <mesh geometry={disc} material={mDark} position={[0.25 * s, -0.25 * s, 0.05]} scale={s * 1.02} />
        <mesh geometry={disc} material={mFill} scale={s} />
        <mesh geometry={arcG} material={mRim} position={[0, 0, -0.02]} scale={s} />
      </group>;
    })}
    <mesh material={mFill} position={[0, -r * 0.9, 0.1]} scale={[w + r * 2, r * 1.6, 1]}><planeGeometry /></mesh>
  </group>;
};
/** several banks at different depths = parallax storm sky */
export const StormSky: React.FC<{ f: number; centre?: V3; mood?: 'krodh' | 'dark' }> = ({ f, centre = [0, 0, 0], mood = 'krodh' }) => {
  const P = mood === 'krodh' ? { fill: '#D9702E', dark: '#9A4018', rim: '#FFE98A', fill2: '#B8561E', dark2: '#7A3010' } : { fill: '#5A5A78', dark: '#3A3A54', rim: '#C8D8FF', fill2: '#46465E', dark2: '#2E2E44' };
  return <group position={centre}>
    <CloudBank f={f} at={[0, 34, 70]} w={150} n={16} r={11} fill={P.fill2} dark={P.dark2} rim={P.rim} seed={7} />
    <CloudBank f={f} at={[0, 18, 45]} w={110} n={14} r={8} fill={P.fill} dark={P.dark} rim={P.rim} seed={3} />
    <CloudBank f={f} at={[0, -2, 22]} w={70} n={12} r={5.5} fill={P.fill} dark={P.dark} rim={P.rim} seed={11} />
  </group>;
};
/** diagonal rain streaks */
export const Rain: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number; color?: string }> = ({ f, centre = [0, 0, 0], r = 30, h = 40, n = 220, color = '#FFD8B0' }) => {
  const geo = useMemo(() => new THREE.BoxGeometry(0.05, 2.2, 0.05), []), mat = useMemo(() => basic(color, 0.45), [color]);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 14 + hash(i, 4)) % 1); return <mesh key={i} geometry={geo} material={mat} position={[(hash(i) - 0.5) * r * 2 + t * 5, h * (1 - t) - 5, (hash(i, 2) - 0.2) * r]} rotation={[0, 0, 0.2]} />; })}</group>;
};
/** branching lightning bolt from (top) to (bottom); visible while f is inside [at, at+len], flickering */
export const Lightning: React.FC<{ f: number; from: V3; to: V3; at: number; len?: number; seed?: number; color?: string }> = ({ f, from, to, at, len = 10, seed = 1, color = '#FFF6D0' }) => {
  const segs = useMemo(() => {
    const pts: THREE.Vector3[] = []; const A = new THREE.Vector3(...from), B = new THREE.Vector3(...to); const N = 14;
    for (let i = 0; i <= N; i++) { const p = A.clone().lerp(B, i / N); if (i > 0 && i < N) p.x += (hash(i, seed) - 0.5) * 6; pts.push(p); }
    const branches: THREE.Vector3[][] = [];
    for (let b = 0; b < 3; b++) { const k = 3 + Math.floor(hash(b, seed + 9) * 8); const s = pts[k].clone(); const br = [s];
      for (let j = 1; j < 5; j++) br.push(s.clone().add(new THREE.Vector3((hash(j + b, seed) - 0.3) * 5 * j * (b % 2 ? 1 : -1), -j * 3, 0))); branches.push(br); }
    const strip = (P: THREE.Vector3[], w: number) => { const pos: number[] = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1]; const d = c.clone().sub(a); const nrm = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(w);
      pos.push(a.x - nrm.x, a.y - nrm.y, a.z, a.x + nrm.x, a.y + nrm.y, a.z, c.x + nrm.x, c.y + nrm.y, c.z, a.x - nrm.x, a.y - nrm.y, a.z, c.x + nrm.x, c.y + nrm.y, c.z, c.x - nrm.x, c.y - nrm.y, c.z); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return g; };
    return { main: strip(pts, 0.32), glow: strip(pts, 0.95), br: branches.map((b) => strip(b, 0.14)) };
  }, [from[0], from[1], to[0], to[1], seed]);
  const k = f - at; if (k < 0 || k > len) return null;
  const vis = k < 2 || (k > 3 && k < 6) || (k > 7 && k < 8.5) ? 1 : 0.25;
  return <group>
    <mesh geometry={segs.glow} material={basic('#FFD890', 0.5 * vis, true)} />
    <mesh geometry={segs.main} material={basic(color, vis)} />
    {segs.br.map((g, i) => <mesh key={i} geometry={g} material={basic(color, 0.85 * vis)} />)}
    <sprite position={[to[0], to[1] + 2, to[2]]} scale={[18, 18, 1]}><spriteMaterial map={glowTex()} color="#FFE8B0" transparent opacity={0.6 * vis} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </group>;
};
