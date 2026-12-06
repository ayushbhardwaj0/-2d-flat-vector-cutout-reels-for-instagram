// Bright divine realms + crowds (learned from the Puran Paper reference, built in our own 3D toon style):
// SwargLok = central floating island with terraced gardens and a golden dome pavilion, smaller floating islands with
// shrines and waterfalls, clouds below; Crowd = rows of devotees walking (temple / festival / ending scenes).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, hash } from './kit3d';
import { Clouds, SunGlow } from './sky';
import { Tree } from './vidura';
import { Pilgrim } from './kedar';
import { Birds3D } from './fx';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';

/** golden dome pavilion: pillars ring + dome + spire */
export const Pavilion: React.FC<{ at: V3; s?: number; dome?: string }> = ({ at, s = 1, dome = GOLD_L }) => (
  <group position={at} scale={s}>
    <mesh position={[0, 0.6, 0]} material={toon('#F2ECE0')} castShadow receiveShadow><cylinderGeometry args={[7, 7.6, 1.2, 32]} /></mesh>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 5.8, 4.6, Math.sin(a) * 5.8]} material={toon('#FFF6E4')} castShadow><cylinderGeometry args={[0.38, 0.45, 7, 10]} /></mesh>; })}
    <mesh position={[0, 8.4, 0]} material={toon(GOLD)}><cylinderGeometry args={[6.8, 6.8, 0.9, 32]} /></mesh>
    <Ink geo={useMemo(() => new THREE.SphereGeometry(6.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), [])} mat={toon(dome, { emissive: '#6A3A00', ei: 0.15 })} position={[0, 8.8, 0]} w={0.02} />
    <mesh position={[0, 15.6, 0]} material={toon(GOLD)}><coneGeometry args={[0.7, 3, 12]} /></mesh>
    <mesh position={[0, 17.4, 0]} material={toon('#D3162A')}><sphereGeometry args={[0.45, 12, 10]} /></mesh>
  </group>
);

/** spire shrine (green or white shikhara) */
const Shrine: React.FC<{ at: V3; s?: number; c?: string }> = ({ at, s = 1, c = '#2E9A5A' }) => (
  <group position={at} scale={s}>
    <mesh position={[0, 2, 0]} material={toon('#F4EEE2')} castShadow><boxGeometry args={[5, 4, 5]} /></mesh>
    {[0, 1, 2, 3].map((k) => <mesh key={k} position={[0, 4.6 + k * 1.8, 0]} material={toon(k % 2 ? GOLD : c, { flat: true })}><cylinderGeometry args={[2.8 - k * 0.6, 3.1 - k * 0.6, 1.8, 12]} /></mesh>)}
    <mesh position={[0, 12.4, 0]} material={toon(GOLD_L)}><coneGeometry args={[0.6, 2.4, 10]} /></mesh>
  </group>
);

/** one floating island: grass top + hanging rock + optional waterfall */
const Island: React.FC<{ at: V3; r: number; seed: number; f: number; fall?: boolean; children?: React.ReactNode }> = ({ at, r, seed, f, fall, children }) => {
  const rock = useMemo(() => { const g = new THREE.ConeGeometry(r, r * 1.6, 10, 3); g.rotateX(Math.PI); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const k = 1 + (hash(seed, i, 2) - 0.5) * 0.25; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return g; }, [r, seed]);
  const bob = Math.sin(f / 45 + seed) * 0.6;
  return (
    <group position={[at[0], at[1] + bob, at[2]]}>
      <Ink geo={rock} mat={toon('#9A7A5A', { flat: true })} position={[0, -r * 0.8, 0]} w={0.02} />
      <mesh position={[0, 0.3, 0]} material={toon('#5EA844')} receiveShadow><cylinderGeometry args={[r * 1.02, r * 0.98, 0.8, 24]} /></mesh>
      {fall && <mesh position={[r * 0.95, -r * 0.9, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[r * 0.25, r * 1.9]} /><meshBasicMaterial color="#EAF6FF" transparent opacity={0.75 + 0.1 * Math.sin(f / 4)} /></mesh>}
      {children}
    </group>
  );
};

/** Swarg / Vaikunth: bright floating realm. Main island centre at (0,0,0), top surface y≈0.7 */
export const SwargLok: React.FC<{ f: number }> = ({ f }) => (
  <group>
    <hemisphereLight args={['#DDEEFF', '#8A7A5A', 1.15]} />
    <directionalLight position={[120, 200, -160]} intensity={2.3} color="#FFF4DE" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-80} shadow-camera-right={80} shadow-camera-top={80} shadow-camera-bottom={-80} shadow-camera-far={900} />
    <ambientLight intensity={0.35} />
    <Clouds f={f} time="day" radius={500} height={60} n={18} />
    <Clouds f={f} time="day" radius={160} height={-30} n={14} />
    <SunGlow at={[-300, 260, 1200]} time="day" size={60} />
    {/* main island with terraces */}
    <Island at={[0, 0, 0]} r={46} seed={1} f={0}>
      {[0, 1, 2, 3].map((k) => (
        <group key={k} position={[0, 0.7 + k * 3, 6]}>
          <mesh material={toon(k % 2 ? '#F2ECE0' : '#E8DCC6')} receiveShadow castShadow><cylinderGeometry args={[30 - k * 6.5, 30 - k * 6.5, 3, 40]} /></mesh>
          <mesh position={[0, 1.6, 0]} material={toon('#6AB84E')} receiveShadow><cylinderGeometry args={[29.4 - k * 6.5, 29.4 - k * 6.5, 0.3, 40]} /></mesh>
          {Array.from({ length: 26 - k * 5 }, (_, i) => { const a = (i / (26 - k * 5)) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * (28 - k * 6.5), 2.6, Math.sin(a) * (28 - k * 6.5)]} material={toon(i % 2 ? '#3E8A34' : '#4E9A3C', { flat: true })}><icosahedronGeometry args={[1.3, 1]} /></mesh>; })}
          {Array.from({ length: 30 - k * 5 }, (_, i) => { const a = (i / (30 - k * 5)) * Math.PI * 2; return <mesh key={'r' + i} position={[Math.cos(a) * (29.6 - k * 6.5), 2.2, Math.sin(a) * (29.6 - k * 6.5)]} material={toon(GOLD)}><cylinderGeometry args={[0.18, 0.18, 1.6, 6]} /></mesh>; })}
        </group>
      ))}
      <Pavilion at={[0, 12.7, 6]} s={0.9} />
      <mesh position={[0, 1, -22]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#F4EEE2')}><planeGeometry args={[7, 30]} /></mesh>
      {[-1, 1].map((sd) => [0, 1, 2].map((k) => <Tree key={sd + '' + k} at={[sd * (36 + k * 2), 0.7, -10 + k * 14]} s={0.8} seed={k + (sd > 0 ? 5 : 0)} />))}
    </Island>
    {/* satellite islands */}
    <Island at={[-70, 26, 60]} r={14} seed={2} f={f} fall><Shrine at={[0, 0.7, 0]} s={0.9} /></Island>
    <Island at={[78, 38, 80]} r={16} seed={3} f={f} fall><Pavilion at={[0, 0.7, 0]} s={0.6} /></Island>
    <Island at={[40, 55, 160]} r={12} seed={4} f={f}><Shrine at={[0, 0.7, 0]} s={0.8} c="#F4EEE2" /></Island>
    <Island at={[-50, 64, 170]} r={10} seed={5} f={f} fall><Tree at={[0, 0.7, 0]} s={0.9} seed={9} /></Island>
    <Island at={[-110, 10, -20]} r={9} seed={6} f={f}><Tree at={[0, 0.7, 0]} s={0.7} seed={3} /></Island>
    <Island at={[112, 6, -10]} r={8} seed={7} f={f} fall />
    <Birds3D f={f} centre={[0, 10, 10]} n={14} r={26} h={13} />
    {/* birds */}
    {Array.from({ length: 6 }, (_, i) => { const a = f / 80 + i; return <mesh key={i} position={[Math.cos(a) * 50, 40 + i * 3, 40 + Math.sin(a) * 50]} rotation={[0, -a, Math.sin(f / 4 + i) * 0.5]} material={toon('#FFFFFF')}><boxGeometry args={[2, 0.1, 0.5]} /></mesh>; })}
  </group>
);

/** rows of devotees walking toward +z (away from a camera at -z) or toward -z (dir=-1) */
export const Crowd: React.FC<{ f: number; at?: V3; rows?: number; cols?: number; gap?: number; dir?: 1 | -1; speed?: number }> = ({ f, at = [0, 0, 0], rows = 6, cols = 5, gap = 4.2, dir = 1, speed = 0.05 }) => {
  const CL = ['#E07A1E', '#D4283A', '#F4E8D8', '#D84A8A', '#2E8050', '#F0A020', '#3A5AA8', '#7A3A9A', '#FFFFFF'];
  return (
    <group position={at}>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const z = r * gap * 1.3 + dir * f * speed * (0.8 + hash(i, 3) * 0.4) * 10;
        const x = (c - (cols - 1) / 2) * gap + (hash(i, 1) - 0.5) * 1.6;
        return <Pilgrim key={i} f={f} seed={i} at={[x, Math.abs(Math.sin(f / 5 + i)) * 0.25, z]} rotY={dir > 0 ? Math.PI : 0} cloth={CL[i % CL.length]} female={hash(i, 2) > 0.55} />;
      })}
    </group>
  );
};

/** lotus seat: rings of petals around a seed disc. colour 'pink' (Brahma / Lakshmi) or 'gold' (rishi). Top surface y ≈ 1.6*s */
export const LotusSeat: React.FC<{ at: V3; s?: number; kind?: 'pink' | 'gold' }> = ({ at, s = 1, kind = 'pink' }) => {
  const petal = useMemo(() => { const g = new THREE.SphereGeometry(1, 16, 12); g.scale(0.55, 1, 0.22); g.translate(0, 1, 0); return g; }, []);
  const [c1, c2, c3] = kind === 'pink' ? ['#F48AB4', '#E8609A', '#FFC8DC'] : ['#F7CB55', '#E9A92E', '#FFE8A0'];
  return (
    <group position={at} scale={s}>
      {kind === 'gold' && <mesh position={[0, 0.25, 0]} material={toon('#C88A1E')}><cylinderGeometry args={[4.6, 4.2, 0.5, 32]} /></mesh>}
      {([[16, 2.0, 1.15, c2, 0.3], [12, 1.5, 0.75, c1, 0.6], [9, 0.9, 0.35, c3, 0.9]] as [number, number, number, string, number][]).map(([n, r, tilt, c, y], k) =>
        Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + k * 0.25; return (
          <group key={k + '-' + i} rotation={[0, a, 0]}><mesh geometry={petal} material={toon(c)} position={[r, y, 0]} rotation={[0, 0, -tilt]} scale={[1.5 - k * 0.3, 1.6 - k * 0.45, 1.5]} /></group>); }))}
      <mesh position={[0, 1.0, 0]} material={toon(kind === 'pink' ? '#F2C040' : '#FFF0B0')}><cylinderGeometry args={[1.9, 1.7, 0.5, 28]} /></mesh>
    </group>
  );
};

/** hamsa (swan), Brahma's vahan */
export const Hamsa: React.FC<{ at: V3; s?: number; rotY?: number; f: number }> = ({ at, s = 1, rotY = 0, f }) => {
  const neck = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.6, -1.4), new THREE.Vector3(0, 1.8, -1.9), new THREE.Vector3(0, 3.0, -1.4), new THREE.Vector3(0, 3.6, -1.9)]), 20, 0.32, 10), []);
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 24, 16), [])} mat={toon('#FFFFFF')} scale={[1.3, 1.0, 2.0]} position={[0, 0.9, 0]} w={0.04} />
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.0, 1.3, 0.3]} rotation={[0.3, 0, sd * 0.4 + Math.sin(f / 20) * 0.05 * sd]} scale={[0.4, 0.9, 1.6]} material={toon('#F2F2F6')}><sphereGeometry args={[1, 16, 12]} /></mesh>)}
      <mesh geometry={neck} material={toon('#FFFFFF')} />
      <mesh position={[0, 3.65, -2.0]} material={toon('#FFFFFF')}><sphereGeometry args={[0.48, 16, 12]} /></mesh>
      <mesh position={[0, 3.55, -2.6]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#F08A1E')}><coneGeometry args={[0.18, 0.7, 10]} /></mesh>
      {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[sd * 0.3, 3.75, -2.25]} material={toon('#14100E')}><sphereGeometry args={[0.07, 8, 6]} /></mesh>)}
      <mesh position={[0, 4.15, -2.0]} material={toon(GOLD)}><coneGeometry args={[0.22, 0.5, 8]} /></mesh>
    </group>
  );
};
