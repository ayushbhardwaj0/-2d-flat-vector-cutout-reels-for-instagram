// REALISTIC SKY for the 3D toon reels: natural gradients per time of day + soft white 3D cumulus clouds + a gentle sun / moon glow.
// Rule: never draw "ray fan" stripes in the sky. Use SKY[time] as the Scene3D `sky`, and put <Clouds time /> inside the 3D scene.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { hash, glowTex, V3 } from './kit3d';

export type SkyTime = 'day' | 'morning' | 'sunset' | 'dusk' | 'night' | 'krodh';
/** CSS sky gradients (top -> horizon), tuned to look like a real sky, not purple stripes */
export const SKY: Record<SkyTime, string> = {
  day: 'linear-gradient(#2F6FC4 0%,#5C97DA 30%,#9CC4EC 62%,#D8E8F4 85%,#EEF3F4 100%)',
  morning: 'linear-gradient(#4A7EC8 0%,#88B2E0 35%,#D6E2EE 65%,#F8E2C8 88%,#FCEBD2 100%)',
  sunset: 'linear-gradient(#2E4C8E 0%,#5E78B4 28%,#C8949A 55%,#F2B07A 75%,#FFD49A 90%,#FFE8BC 100%)',
  dusk: 'linear-gradient(#1C2A5A 0%,#3E5090 35%,#9A7EA0 62%,#E8A880 85%,#F6C898 100%)',
  night: 'linear-gradient(#050A1E 0%,#0E1A40 45%,#1E2E5E 80%,#2A3A6A 100%)',
  /** anger / curse / divine wrath: dark storm red */
  krodh: 'linear-gradient(#12040A 0%,#3A0A14 30%,#7A1418 60%,#C8401A 88%,#E8702A 100%)',
};
/** fog colour that matches each sky's horizon */
export const SKY_FOG: Record<SkyTime, string> = { day: '#DCE8F2', morning: '#F2E2D0', sunset: '#F0C8A0', dusk: '#D8B0A0', night: '#1E2A50', krodh: '#5A1414' };

const CLOUD_COL: Record<SkyTime, [string, string]> = {
  day: ['#FFFFFF', '#C9D6E6'], morning: ['#FFFFFF', '#DCDCE6'], sunset: ['#FFFFFF', '#E2D2D6'], dusk: ['#FFFFFF', '#C8C0D4'], night: ['#5A6A9A', '#2A365E'], krodh: ['#5A2A30', '#24080E'],
};
let puff: THREE.SphereGeometry | null = null;
const toonCache: Record<string, THREE.MeshToonMaterial> = {};
const cloudMat = (c: string) => {
  if (!toonCache[c]) {
    const t = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 215, 215, 215, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    toonCache[c] = new THREE.MeshToonMaterial({ color: c, gradientMap: t, fog: true });
  }
  return toonCache[c];
};

/** one cumulus: a flat-bottomed cluster of soft puffs; bottom puffs darker (shade colour) */
const Cumulus: React.FC<{ at: V3; s: number; seed: number; top: string; base: string }> = ({ at, s, seed, top, base }) => {
  const g = puff ?? (puff = new THREE.SphereGeometry(1, 20, 14));
  const parts = useMemo(() => {
    const n = 7 + Math.floor(hash(seed, 1) * 6), out: { p: V3; r: number; low: boolean }[] = [];
    for (let i = 0; i < n; i++) {
      const x = (hash(seed, i, 2) - 0.5) * 3.2, z = (hash(seed, i, 3) - 0.5) * 1.4;
      const r = 0.55 + hash(seed, i, 4) * 0.75 * (1 - Math.abs(x) / 2.2);
      out.push({ p: [x, r * 0.55 + hash(seed, i, 5) * 0.4, z], r, low: false });
    }
    for (let i = 0; i < 4; i++) out.push({ p: [(i - 1.5) * 0.9, 0.18, 0], r: 0.6, low: true }); // flat dark base
    return out;
  }, [seed]);
  return (
    <group position={at} scale={[s, s * 0.62, s]}>
      {parts.map((q, i) => <mesh key={i} geometry={g} material={cloudMat(q.low ? base : top)} position={q.p} scale={[q.r * 1.15, q.r, q.r]} />)}
    </group>
  );
};

/** a field of drifting clouds in a wide ring far from the camera. centre = where the action is; n = how many */
export const Clouds: React.FC<{ f: number; time?: SkyTime; centre?: V3; n?: number; radius?: number; height?: number; drift?: number }> = ({ f, time = 'day', centre = [0, 0, 0], n = 16, radius = 520, height = 120, drift = 0.06 }) => {
  const [top, base] = CLOUD_COL[time];
  const list = useMemo(() => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + hash(i, 9) * 0.5, r = radius * (0.65 + hash(i, 8) * 0.6);
    return { a, r, y: height * (0.7 + hash(i, 7) * 0.7), s: 18 + hash(i, 6) * 26 };
  }), [n, radius, height]);
  const near = useMemo(() => Array.from({ length: Math.round(n * 0.6) }, (_, i) => {
    const a = (i / (n * 0.6)) * Math.PI * 2 + hash(i, 19), r = radius * (0.22 + hash(i, 18) * 0.3);
    return { a, r, y: height * (0.85 + hash(i, 17) * 0.5), s: 10 + hash(i, 16) * 14 };
  }), [n, radius, height]);
  if (time === 'night' && n > 6) return null;
  return (
    <group position={centre}>
      {near.map((c, i) => <Cumulus key={'n' + i} seed={i + 40} top={top} base={base} s={c.s}
        at={[Math.sin(c.a) * c.r + f * drift, c.y, Math.cos(c.a) * c.r]} />)}
      {list.map((c, i) => <Cumulus key={i} seed={i + 1} top={top} base={base} s={c.s}
        at={[Math.sin(c.a + f * drift * 0.001) * c.r + f * drift, c.y, Math.cos(c.a) * c.r]} />)}
    </group>
  );
};

/** soft sun (or moon) glow low on the horizon, no rays */
export const SunGlow: React.FC<{ at: V3; time?: SkyTime; size?: number }> = ({ at, time = 'sunset', size = 60 }) => {
  const c = time === 'night' ? '#E8ECFF' : time === 'day' ? '#FFFBEA' : '#FFE0A8';
  return (
    <group position={at}>
      <sprite scale={[size * 5, size * 5, 1]}><spriteMaterial map={glowTex()} color={c} transparent opacity={0.45} depthWrite={false} fog={false} /></sprite>
      <mesh><sphereGeometry args={[size * 0.35, 24, 16]} /><meshBasicMaterial color={c} fog={false} /></mesh>
    </group>
  );
};
