// Coastal / temple-ground environment kit (Puran Paper style): sand ground, rangoli, coconut palms, smoke puffs, falling leaves, snow, god-ray beam
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, canvasTex, glowTex, V3 } from './kit3d';
const hash = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
/** warm sand with soft streaks and pebbles */
export const sandTex = () => canvasTex('sand', 512, (c, S) => {
  c.fillStyle = '#D9A86A'; c.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) { c.fillStyle = i % 3 ? 'rgba(170,115,60,0.18)' : 'rgba(245,205,150,0.25)'; c.beginPath(); c.ellipse(hash(i) * S, hash(i, 2) * S, 6 + hash(i, 3) * 26, 2 + hash(i, 4) * 5, hash(i, 5) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(120,80,45,0.5)'; c.beginPath(); c.arc(hash(i, 6) * S, hash(i, 7) * S, 1 + hash(i, 8) * 2.5, 0, 7); c.fill(); }
});
export const SandGround: React.FC<{ size?: number }> = ({ size = 900 }) => {
  const t = sandTex(); t.repeat.set(size / 40, size / 40);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={toon('#FFFFFF', { map: t, key: 'sandG' })}><planeGeometry args={[size, size]} /></mesh>;
};
/** big ritual rangoli: concentric red / white / green rings, petals and diyas around */
export const Rangoli: React.FC<{ at?: V3; r?: number; f: number }> = ({ at = [0, 0, 0], r = 9, f }) => <group position={at}>
  {[[r, r - 0.5, '#C8202A'], [r - 0.9, r - 1.3, '#FBF7EE'], [r - 2.2, r - 2.8, '#2E9A4A'], [r - 3.6, r - 4.0, '#F2C020'], [r - 5.2, r - 5.8, '#C8202A']].map(([a, b, c], i) =>
    <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03 + i * 0.002, 0]} material={toon(c as string)}><ringGeometry args={[b as number, a as number, 64]} /></mesh>)}
  {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, rr = r - 3.0; return <mesh key={'p' + i} rotation={[-Math.PI / 2, 0, -a]} position={[Math.cos(a) * rr, 0.04, Math.sin(a) * rr]} scale={[0.5, 1.1, 1]} material={toon(i % 2 ? '#E8501E' : '#FBF7EE')}><circleGeometry args={[0.6, 12]} /></mesh>; })}
  {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <group key={'d' + i} position={[Math.cos(a) * (r + 0.8), 0, Math.sin(a) * (r + 0.8)]}>
    <mesh position={[0, 0.2, 0]} material={toon('#A8501E')}><cylinderGeometry args={[0.35, 0.2, 0.4, 12]} /></mesh>
    <mesh position={[0, 0.65 + Math.sin(f / 4 + i) * 0.04, 0]} scale={[0.14, 0.32, 0.14]} material={toon('#FFC040', { emissive: '#FF9A20', ei: 0.9 })}><coneGeometry args={[1, 1, 8]} /></mesh></group>; })}
</group>;
/** coconut palm: curved segmented trunk, drooping fronds, coconuts; sways in the wind */
export const Palm: React.FC<{ at: V3; h?: number; lean?: number; rotY?: number; f: number; seed?: number }> = ({ at, h = 18, lean = 0.25, rotY = 0, f, seed = 0 }) => {
  const trunk = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(lean * h * 0.15, h * 0.35, 0), new THREE.Vector3(lean * h * 0.45, h * 0.7, 0), new THREE.Vector3(lean * h * 0.6, h, 0)]), 30, 0.45, 8), [h, lean]);
  const frond = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.9, 3.5, 0, 7.5); s.quadraticCurveTo(-0.9, 3.5, 0, 0); return new THREE.ShapeGeometry(s, 8); }, []);
  const sway = Math.sin(f / 35 + seed) * 0.05;
  const top: V3 = [lean * h * 0.6, h, 0];
  return <group position={at} rotation={[0, rotY, sway]}>
    <mesh geometry={trunk} material={toon('#8A6A44')} castShadow />
    {Array.from({ length: Math.floor(h / 1.4) }, (_, i) => { const t = i / (h / 1.4); return <mesh key={i} position={[lean * h * 0.6 * t * t, t * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon('#6E5232')}><torusGeometry args={[0.47, 0.07, 6, 16]} /></mesh>; })}
    <group position={top}>
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + seed; return <group key={'f' + i} rotation={[0, a, 0]}><mesh geometry={frond} rotation={[-(1.0 + hash(i, seed + 3) * 0.6) - Math.sin(f / 22 + i) * 0.05, 0, 0]} material={toon(i % 2 ? '#3E9A3A' : '#2E8030', { side: THREE.DoubleSide })} /></group>; })}
      {[0, 1, 2].map((k) => <mesh key={'c' + k} position={[Math.cos(k * 2.1) * 0.55, -0.6, Math.sin(k * 2.1) * 0.55]} material={toon('#6A8A2E')}><sphereGeometry args={[0.42, 12, 10]} /></mesh>)}
    </group>
  </group>;
};
/** grove of palms placed in a ring / band around a centre, leaving the middle open */
export const PalmGrove: React.FC<{ f: number; n?: number; r0?: number; r1?: number; centre?: V3; seed?: number; arc?: [number, number] }> = ({ f, n = 30, r0 = 26, r1 = 70, centre = [0, 0, 0], seed = 1, arc = [0, Math.PI * 2] }) => <>
  {Array.from({ length: n }, (_, i) => { const a = arc[0] + hash(i, seed) * (arc[1] - arc[0]), r = r0 + hash(i, seed + 1) * (r1 - r0);
    return <Palm key={i} f={f} seed={i} at={[centre[0] + Math.cos(a) * r, 0, centre[2] + Math.sin(a) * r]} h={14 + hash(i, seed + 2) * 10} lean={0.1 + hash(i, seed + 3) * 0.35} rotY={hash(i, seed + 4) * 6.28} />; })}
</>;
/** cartoon smoke puffs rising from a point */
export const SmokePuffs: React.FC<{ at: V3; f: number; n?: number; s?: number }> = ({ at, f, n = 6, s = 1 }) => <group position={at}>
  {Array.from({ length: n }, (_, i) => { const t = ((f / 90 + i / n) % 1); return <mesh key={i} position={[Math.sin(i * 2.3) * 0.8 * s + t * 1.5 * s, t * 9 * s, Math.cos(i * 1.7) * 0.6 * s]} scale={(0.9 + t * 1.8) * s} material={toon(t > 0.6 ? '#C8C8CC' : '#9A9AA2')}><sphereGeometry args={[1, 12, 10]} /></mesh>; })}
</group>;
/** falling, tumbling leaves (green + yellow) around a centre */
export const Leaves3D: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 16, h = 26, n = 60 }) => {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.35, 0.5, 0, 1.1); s.quadraticCurveTo(-0.35, 0.5, 0, 0); return new THREE.ShapeGeometry(s, 4); }, []);
  const mats = useMemo(() => ['#4E9A3A', '#7AB43A', '#E8B030', '#C8902A'].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })), []);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 260 + hash(i, 9)) % 1);
    return <mesh key={i} geometry={geo} material={mats[i % 4]} position={[(hash(i) - 0.5) * r * 2 + Math.sin(f / 30 + i) * 1.5, h * (1 - t), (hash(i, 2) - 0.5) * r * 2]} rotation={[f / 20 + i, f / 27 + i * 2, f / 33]} />; })}</group>;
};
/** snow / sleet streaks for Kailash weather */
export const Snow: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 20, h = 30, n = 160 }) => {
  const geo = useMemo(() => new THREE.BoxGeometry(0.06, 0.9, 0.06), []), mat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.8 }), []);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 40 + hash(i, 4)) % 1); return <mesh key={i} geometry={geo} material={mat} position={[(hash(i) - 0.5) * r * 2 + t * 4, h * (1 - t), (hash(i, 2) - 0.5) * r * 2]} rotation={[0, 0, 0.35]} />; })}</group>;
};
/** divine light column from the sky onto a point */
export const GodRay: React.FC<{ at: V3; f: number; k?: number; h?: number }> = ({ at, f, k = 1, h = 120 }) => <group position={at}>
  <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[3.2 * k, 5.5 * k, h, 32, 1, true]} /><meshBasicMaterial color="#FFF6D8" transparent opacity={0.16 * k} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
  <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[1.4 * k, 2.4 * k, h, 24, 1, true]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.22 * k} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
  <sprite position={[0, 6, 0]} scale={[26 * k, 26 * k, 1]}><spriteMaterial map={glowTex()} color="#FFF0C0" transparent opacity={0.4 * k} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
</group>;
