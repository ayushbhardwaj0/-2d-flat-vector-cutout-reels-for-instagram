// Cover for "भैरव बिना यात्रा अधूरी?": Bhairav (left, fierce) vs Mahakali (right, 8 arms) at the holy cave, title tiles at the bottom.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, MAHAKALI, BHAIRAV, ArmPose } from './toon/people';
import { CaveMouth } from './toon/vaishno-sets';
import { StormSky } from './toon/storm';
import { ThumbTitle } from './toon/thumbtitle';
import { Embers } from './toon/fx';

const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
const KALI: ArmPose[] = [
  { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 10, sz: 22, el: 12, item: 'trishul', itemRot: [180, 0, 24] },
  { sx: 15, sz: 60, el: 30, item: 'sword' }, { sx: 15, sz: 60, el: 30, item: 'chakraV' },
  { sx: 10, sz: 95, el: 25, item: 'shankh' }, { sx: 10, sz: 95, el: 25, item: 'damru' },
  { sx: 5, sz: 130, el: 20, item: 'kapal' }, { sx: 5, sz: 130, el: 20, item: 'padma' },
];
const hs = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const Blood: React.FC<{ from: [number, number, number]; n: number; dir: number; spread?: number; len?: number }> = ({ from, n, dir, spread = 1, len = 1 }) => <>{Array.from({ length: n }, (_, i) => {
  const t = (i / n) * 0.9 * len, vx = (dir * 4 + (hs(i) - 0.5) * 5) * spread, vy = 9 + hs(i, 2) * 7, vz = (hs(i, 3) - 0.5) * 4, sz = 0.14 + hs(i, 4) * 0.22;
  return <mesh key={i} position={[from[0] + vx * t, from[1] + vy * t - 9 * t * t, from[2] + vz * t]} scale={[sz, sz * 1.5, sz]}><sphereGeometry args={[1, 8, 6]} /><meshToonMaterial color={i % 3 ? '#B0080E' : '#7A0408'} /></mesh>; })}</>;
export const VaishnoThumb: React.FC = () => {
  const f = 40 + useCurrentFrame();
  return <AbsoluteFill>
    <Scene3D fadeIn={0} sky="linear-gradient(#1A0E14 0%,#4A2026 50%,#8A4A3A 100%)" fog={['#3A1E22', 300, 2000]} overlay={<><ThumbTitle rows={[['भैरव', 'बिना'], ['यात्रा', 'अधूरी?']]} pos="bottom" size={60} y0={592} /><text x={260} y={790} textAnchor="middle" fontFamily="HindD" fontWeight={700} fontSize={44} fill="#FFFFFF" stroke="#1A0A04" strokeWidth={7} paintOrder="stroke">वैष्णो देवी</text></>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 10, -30], look: [0, 4.2, 4], fov: 50 }} />
      <hemisphereLight args={['#FFC8B0', '#2A1418', 1.0]} /><directionalLight position={[-40, 60, -60]} intensity={2.0} color="#FFD0B0" /><directionalLight position={[40, 20, 50]} intensity={1.4} color="#FF6A3A" /><ambientLight intensity={0.3} />
      <CaveMouth f={f} />
      <StormSky f={f} centre={[0, 20, 60]} mood="krodh" />
      {/* headless body of Bhairav with blood from the neck */}
      <group position={[5.2, 0, 2]} rotation={[0, 0.7, -0.12]}>
        <Character look={{ ...BHAIRAV, hideHead: true }} f={f} expr="fierce" blink={false} pose={{ arms: [{ sx: 75, sz: 5, el: 15 }, TRI] }} />
        <mesh position={[0, 10, 0]}><cylinderGeometry args={[0.62, 0.66, 0.2, 20]} /><meshToonMaterial color="#A01010" /></mesh>
      </group>
      <Blood from={[5.0, 10.3, 2]} n={34} dir={0.6} len={0.7} />
      <mesh position={[5.6, 0.06, 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[3.2, 2.4, 1]}><circleGeometry args={[1, 24]} /><meshToonMaterial color="#7A0408" /></mesh>
      {/* the severed head flying, eyes wide */}
      <group position={[1.4, 12.6, -4]} rotation={[0.2, 0.45, 0.5]}><Character look={{ ...BHAIRAV, onlyHead: true }} f={f} at={[0, -11, 0]} expr="shock" talk={0.8} blink={false} pose={{ arms: [] }} /></group>
      <Blood from={[2.6, 11.6, -4]} n={18} dir={1} spread={0.5} len={0.5} />
      <Character look={MAHAKALI} f={f} at={[-3.4, 0, 4]} rotY={-0.45} expr="fierce" talk={0.4} blink={false} pose={{ arms: KALI.map((a, i) => i === 2 ? { sx: 110, sz: 75, el: 20, item: 'sword' } : a) }} />
      <Embers f={f} centre={[0, 0, 3]} r={12} h={22} n={50} color="#FF8A40" />
    </Scene3D>
  </AbsoluteFill>;
};
