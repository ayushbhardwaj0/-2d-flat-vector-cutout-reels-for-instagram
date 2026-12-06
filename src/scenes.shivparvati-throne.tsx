// Shiva and Parvati seated together on an ornate gold simhasan (from the user's reference picture)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, SHIVA, PARVATI, HandItem } from './toon/people';
import { Kailash } from './scenes.shiva-sheet';
type SP = { t0: number; dur: number };
const GOLD = '#E8B030', GOLD_L = '#FFD860', GOLD_D = '#B07A18';
/** ornate gold divan: layered carved base, scroll ends, turned legs, purple velvet cushion */
export const Simhasan: React.FC<{ at?: V3; w?: number; h?: number }> = ({ at = [0, 0, 0], w = 16, h = 4.4 }) => <group position={at}>
  {[[0.35, w + 1.2, 5.2, GOLD_D], [0.9, w + 0.6, 4.8, GOLD], [1.6, w, 4.4, GOLD_L], [2.4, w + 0.4, 4.6, GOLD], [3.15, w + 0.9, 5.0, GOLD_D], [3.75, w + 1.3, 5.4, GOLD]].map(([y, ww, d, c], i) =>
    <mesh key={i} position={[0, y as number, 0]} material={toon(c as string)}><boxGeometry args={[ww as number, i % 2 ? 0.55 : 0.7, d as number]} /></mesh>)}
  {Array.from({ length: 14 }, (_, i) => <mesh key={'c' + i} position={[-w / 2 + 0.6 + i * (w - 1.2) / 13, 2.4, -2.35]} material={toon(GOLD_L)}><sphereGeometry args={[0.28, 12, 8]} /></mesh>)}
  {Array.from({ length: 13 }, (_, i) => <mesh key={'s' + i} position={[-w / 2 + 1.1 + i * (w - 2.2) / 12, 1.6, -2.25]} rotation={[0, 0, 0]} material={toon(GOLD_D)}><torusGeometry args={[0.32, 0.08, 6, 16]} /></mesh>)}
  {[-1, 1].map((sd) => <group key={sd}>
    <mesh position={[sd * (w / 2 + 0.5), 3.3, -0.3]} rotation={[0, Math.PI / 2, 0]} material={toon(GOLD_L)}><torusGeometry args={[1.0, 0.35, 10, 24, Math.PI * 1.5]} /></mesh>
    {[-1, 1].map((dz) => <mesh key={dz} position={[sd * (w / 2 - 0.2), 0.0, dz * 1.9]} material={toon(GOLD_D)}><cylinderGeometry args={[0.55, 0.8, 0.9, 16]} /></mesh>)}
  </group>)}
  <mesh position={[0, h - 0.05, 0.3]} material={toon('#3A1460')}><boxGeometry args={[w + 0.6, 0.7, 4.6]} /></mesh>
  <mesh position={[0, h + 0.28, 0.3]} scale={[w / 2 + 0.2, 0.25, 2.3]} material={toon('#4A1E78')}><sphereGeometry args={[1, 32, 12]} /></mesh>
</group>;
const lights = <><hemisphereLight args={['#FFFFFF', '#6A5A70', 1.35]} /><directionalLight position={[-60, 80, -100]} intensity={2.3} color="#FFF8F0" /><ambientLight intensity={0.4} /></>;
const SKY_K = 'linear-gradient(#4A5260 0%,#7A8494 40%,#C8CED8 100%)';
const FOG_K: [string, number, number] = ['#C8CED8', 900, 4200];
const BH = 4.4;
const Couple: React.FC<{ f: number }> = ({ f }) => <>
  <Simhasan h={BH} w={14} />
  <Character look={SHIVA} f={f} at={[3.1, BH + 0.95, 0.0]} rotY={-0.1} expr="smile" pose={{ bench: 'shiva', benchH: BH + 0.95, arms: [{ sx: 18, sz: 20, sy: -30, el: 112 }, { sx: 40, sz: 35, el: 50 }] }} />
  <group position={[6.3, -5.1, -3.3]} rotation={[Math.PI, 0, 0]}><group position={[0, -9.6, 0]}><HandItem item="trishul" f={f} /></group></group>
  <Character look={PARVATI} f={f} at={[-3.1, BH + 0.95, 0.1]} rotY={0.1} expr="smile" pose={{ bench: 'devi', benchH: BH + 0.95, arms: [{ sx: 30, sz: 30, el: 70, item: 'padma', itemRot: [90, 0, -30] }, { sx: 30, sz: 25, sy: -30, el: 110 }] }} />
</>;
const mk = (cam: V3, look: V3, fov: number, kail = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY_K} fog={FOG_K}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}{kail && <Kailash f={f} />}<Couple f={f} /></Scene3D>;
};
export const SCENES = [
  { s: 0, e: 1, C: mk([0, 11, -36], [0, 9.5, 0], 44) },
  { s: 1, e: 2, C: mk([0, 13.5, -20], [0, 12.5, 0], 44) },
];
