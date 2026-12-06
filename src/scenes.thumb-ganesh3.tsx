// Cover v3: Shani Dev's glance severs the boy Ganesh's head, which lifts away in golden light (no gore) — storm sky, beams of sight
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, SHANI } from './toon/people';
import { BALAK, FlyingHead, LightOrb } from './toon/ganesh';
import { Kailash } from './scenes.shiva-sheet';
import { StormSky } from './toon/storm';
import { Embers } from './toon/fx';
import * as THREE from 'three';
import { V3 } from './toon/kit3d';
/** free trishul from butt (a) to tip (b): bronze-gold shaft, three prongs at the tip, red cloth near the head */
const Trishul3D: React.FC<{ a: V3; b: V3 }> = ({ a, b }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <group position={a} quaternion={q}>
    <mesh position={[0, L / 2, 0]}><cylinderGeometry args={[0.13, 0.15, L, 10]} /><meshToonMaterial color="#8A5A2A" /></mesh>
    <mesh position={[0, L - 1.5, 0]}><sphereGeometry args={[0.3, 12, 10]} /><meshToonMaterial color="#E8B030" /></mesh>
    <mesh position={[0, L - 1.1, 0]} scale={[1.6, 0.25, 0.3]}><boxGeometry /><meshToonMaterial color="#E8B030" /></mesh>
    <mesh position={[0, L - 0.2, 0]}><coneGeometry args={[0.22, 1.9, 10]} /><meshToonMaterial color="#F2C040" /></mesh>
    {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.75, L - 0.9, 0]}><mesh position={[0, 0.7, 0]} rotation={[0, 0, sd * -0.18]}><coneGeometry args={[0.17, 1.5, 10]} /><meshToonMaterial color="#F2C040" /></mesh></group>)}
    <mesh position={[0, L - 2.3, 0]} scale={[0.35, 0.6, 0.35]}><sphereGeometry args={[1, 10, 8]} /><meshToonMaterial color="#C8202A" /></mesh>
  </group>;
};
type SP = { t0: number; dur: number };
const Box: React.FC<{ x: number; y: number; text: string; c?: 'y' | 'r' | 'w'; size?: number; rot?: number }> = ({ x, y, text, c = 'w', size = 50, rot = 0 }) => {
  const w = text.length * size * 0.43 + 34;
  return <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={-size * 0.82 + 7} width={w} height={size * 1.5} rx={7} fill="#161616" />
    <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.5} rx={7} fill={c === 'y' ? 'url(#yb)' : c === 'r' ? 'url(#rb)' : '#FBF7EE'} stroke="#161616" strokeWidth={4} />
    <text textAnchor="middle" y={size * 0.38} fontFamily="HindD" fontWeight={700} fontSize={size} fill="#161616">{text}</text>
  </g>;
};
/** impact burst (static) at the strike point */
const Burst: React.FC<{ x: number; y: number }> = ({ x, y }) => <g>
  <circle cx={x} cy={y} r={26} fill="#FFFFFF" opacity={0.9} /><circle cx={x} cy={y} r={44} fill="none" stroke="#FFE070" strokeWidth={6} opacity={0.9} />
  {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r0 = 32, r1 = 62 + (i % 3) * 22; return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />; })}
</g>;
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 90;
  return (
    <Scene3D fadeIn={0} sky="linear-gradient(#3A1A1A 0%,#9A4A22 45%,#E8A050 100%)" fog={['#B0603A', 400, 2600]}
      overlay={<>
        <defs><linearGradient id="yb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFE070" /><stop offset="1" stopColor="#F0B830" /></linearGradient>
          <linearGradient id="rb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F4A090" /><stop offset="1" stopColor="#DC5A48" /></linearGradient></defs>
        {/* Shani's glance: dark-blue beams of sight from his eyes to the boy's neck */}
        {[0, 1].map((k) => <g key={k}><line x1={386 + k * 22} y1={386} x2={170} y2={545} stroke="#3A4AE8" strokeWidth={14} strokeLinecap="round" opacity={0.35} /><line x1={386 + k * 22} y1={386} x2={170} y2={545} stroke="#C8D0FF" strokeWidth={4} strokeLinecap="round" opacity={0.95} /></g>)}
        {[0, 1].map((k) => <circle key={'e' + k} cx={386 + k * 22} cy={386} r={6} fill="#E8ECFF" />)}
        <Box x={180} y={132} text="गणेश" c="y" size={58} rot={-2} />
        <Box x={355} y={132} text="का सिर" size={50} rot={1.5} />
        <Box x={180} y={232} text="शनि ने" size={54} rot={-1} />
        <Box x={360} y={232} text="काटा?" c="r" size={60} rot={1.5} />
      </>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 9, -26], look: [0, 8.6, 2], fov: 54 }} />
      <hemisphereLight args={['#FFE8D0', '#6A3020', 1.3]} /><directionalLight position={[-40, 80, -100]} intensity={2.4} color="#FFE0C0" /><ambientLight intensity={0.45} />
      <Kailash f={f} /><StormSky f={f} centre={[0, 20, 60]} mood="krodh" /><Embers f={f} r={16} h={22} n={50} />
      {/* Shani Dev, furious glare, trishul raised in his right hand */}
      <Character look={{ ...SHANI, still: true }} f={f} at={[-3.6, 0, 0]} rotY={-0.55} s={1.05} expr="angry" look2={0.9} pose={{ lean: 6, arms: [{ sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 12, sz: 30, el: 20, item: 'shool', itemRot: [180, 0, 26] }], headTurn: -8 }} />
      {/* the boy Ganesh at the door, arms out, shocked */}
      <Character look={{ ...BALAK, still: true, height: 0.75, headScale: 1.3, hideHead: true }} f={f} at={[4.2, 0, -1]} rotY={0.5} s={1.0} expr="shock" pose={{ arms: [{ sx: 20, sz: 70, el: 10 }, { sx: 20, sz: 70, el: 10 }] }} />
      <FlyingHead f={f} at={[4.6, 11.8, -1.6]} s={1.0} spin={0.35} />
      <LightOrb at={[4.15, 7.0, -1.7]} s={1.15} f={f} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
