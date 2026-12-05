// Story FX for the 3D toon reels (learned from the Puran Paper reference):
// Impact (cold-open hit: shockwave rings + speed lines + petal burst), camera shake, character NameTag pills,
// Follow pill for the end, 3D embers for anger scenes, falling 3D petals for divine scenes.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { interpolate } from 'remotion';
import { V3, hash } from './kit3d';

const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** SVG overlay (540x960): a big hit at screen point (x,y) starting at frame `at` */
export const Impact: React.FC<{ f: number; at?: number; x?: number; y?: number; color?: string }> = ({ f, at = 0, x = 270, y = 420, color = '#FFE7A0' }) => {
  const t = f - at;
  if (t < 0 || t > 30) return null;
  const k = t / 30;
  return (
    <g>
      <rect width={540} height={960} fill="#FFF8E0" opacity={Math.max(0, 0.55 - t * 0.09)} />
      {[0, 1, 2].map((i) => { const r = 20 + (t - i * 4) * 26; return r > 0 ? <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={i === 1 ? '#FFFFFF' : color} strokeWidth={Math.max(0.5, 9 - (t - i * 4) * 0.5)} opacity={Math.max(0, 1 - (t - i * 4) / 18)} /> : null; })}
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + hash(i, 1) * 0.2, r0 = 60 + t * 18, r1 = r0 + 60 + hash(i, 2) * 90;
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#FFFFFF" strokeWidth={3 + hash(i, 3) * 3} strokeLinecap="round" opacity={Math.max(0, 0.9 - k * 1.3)} />;
      })}
      {Array.from({ length: 18 }, (_, i) => {
        const a = hash(i, 4) * Math.PI * 2, v = 8 + hash(i, 5) * 14, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 0.5 * t * t * 0.6;
        return <ellipse key={'p' + i} cx={px} cy={py} rx={7} ry={4} transform={`rotate(${t * 20 + i * 40} ${px} ${py})`} fill={['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'][i % 4]} opacity={Math.max(0, 1 - k)} />;
      })}
    </g>
  );
};

/** add to a camera position for a hit: shake(f, at, amp) -> [dx,dy,dz] */
export const shake = (f: number, at: number, amp = 0.6, len = 14): V3 => {
  const t = f - at;
  if (t < 0 || t > len) return [0, 0, 0];
  const d = amp * (1 - t / len);
  return [Math.sin(t * 2.7) * d, Math.cos(t * 3.3) * d, Math.sin(t * 1.9) * d * 0.5];
};
export const addV = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** small name pill that pops in next to a character: "• विष्णु" with a thin pointer to (px,py) */
export const NameTag: React.FC<{ f: number; text: string; x: number; y: number; px?: number; py?: number; at?: number; hold?: number }> = ({ f, text, x, y, px, py, at = 6, hold = 200 }) => {
  const k = interpolate(f, [at, at + 7, at + hold, at + hold + 8], [0, 1, 1, 0], cl);
  if (k <= 0) return null;
  const w = text.length * 10.5 + 34, s = 0.6 + 0.4 * k;
  return (
    <g opacity={k}>
      {px !== undefined && py !== undefined && <><line x1={x + w / 2} y1={y + 15} x2={px} y2={py} stroke="#FBEBC6" strokeWidth={2} /><circle cx={px} cy={py} r={4} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={1.5} /></>}
      <g transform={`translate(${x + w / 2},${y + 15}) scale(${s}) translate(${-w / 2},-15)`}>
        <rect x={3} y={4} width={w} height={30} rx={8} fill="#1A0C04" opacity={0.45} />
        <rect width={w} height={30} rx={8} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
        <circle cx={15} cy={15} r={4} fill="#4A2C12" />
        <text x={26} y={21} fontFamily="HindD" fontWeight={700} fontSize={17} fill="#2A1808">{text}</text>
      </g>
    </g>
  );
};

/** end-card follow pill: "@handle 🔔" near the top */
export const FollowPill: React.FC<{ f: number; handle?: string; at?: number }> = ({ f, handle = '@sanatan_rahasya2', at = 0 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), ring = Math.sin((f - at) / 3) * 12 * Math.max(0, 1 - (f - at) / 40);
  const w = handle.length * 10 + 70;
  return (
    <g transform={`translate(${270 - w / 2},${110 - (1 - k) * 14})`} opacity={k}>
      <rect x={3} y={5} width={w} height={40} rx={12} fill="#1A0C04" opacity={0.45} />
      <rect width={w} height={40} rx={12} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2.5} />
      <circle cx={18} cy={20} r={5} fill="#C8202A" />
      <text x={32} y={27} fontFamily="HindD" fontWeight={700} fontSize={20} fill="#2A1808">{handle}</text>
      <text x={w - 30} y={29} fontSize={22} transform={`rotate(${ring} ${w - 19} 12)`}>🔔</text>
    </g>
  );
};

/** 3D embers rising (anger / curse / Yamlok). centre = where; r = radius */
export const Embers: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number; color?: string }> = ({ f, centre = [0, 0, 0], r = 30, h = 40, n = 60, color = '#FFB060' }) => {
  const geo = useMemo(() => new THREE.SphereGeometry(1, 6, 6), []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color }), [color]);
  return (
    <group position={centre}>
      {Array.from({ length: n }, (_, i) => {
        const t = (f * (0.004 + hash(i, 6) * 0.004) + hash(i, 1)) % 1;
        return <mesh key={i} geometry={geo} material={mat} scale={0.22 * (1 - t) + 0.04} position={[(hash(i, 2) - 0.5) * 2 * r + Math.sin(f / 20 + i) * 1.5, t * h, (hash(i, 3) - 0.5) * 2 * r]} />;
      })}
    </group>
  );
};

/** 3D flower petals drifting down around a point (divine scenes, blessings, weddings) */
export const Petals3D: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 18, h = 30, n = 70 }) => {
  const geo = useMemo(() => new THREE.CircleGeometry(0.35, 6), []);
  const mats = useMemo(() => ['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })), []);
  return (
    <group position={centre}>
      {Array.from({ length: n }, (_, i) => {
        const t = (f * (0.003 + hash(i, 7) * 0.003) + hash(i, 1)) % 1;
        return <mesh key={i} geometry={geo} material={mats[i % 4]} scale={[1, 0.6, 1]}
          position={[(hash(i, 2) - 0.5) * 2 * r + Math.sin(f / 25 + i) * 2, h * (1 - t), (hash(i, 3) - 0.5) * 2 * r]} rotation={[f / 15 + i, f / 20 + i * 2, 0]} />;
      })}
    </group>
  );
};
