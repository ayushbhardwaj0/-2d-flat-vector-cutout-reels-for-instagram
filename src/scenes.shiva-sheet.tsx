// Lord Shiva: HD character sheet on Kailash (front with trishul, face close-up, meditation on tiger skin, rudra)
import React from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, toon, V3 } from './toon/kit3d';
import { Character, SHIVA, GYAN, HandItem, tigerTex } from './toon/people';
import { peakGeo } from './toon/kedar';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Embers } from './toon/fx';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={50} y={850} width={440} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
/** Kailash: snowy Himalayan range close behind, the pyramid of Kailash in the middle, a dark rock ledge in front */
export const Kailash: React.FC<{ f: number }> = ({ f }) => {
  const list = React.useMemo(() => [
    { p: [0, 0, 1300] as V3, r: 330, h: 470, s: 7, sl: 0.3 }, { p: [-560, 0, 1250] as V3, r: 320, h: 330, s: 2, sl: 0.4 }, { p: [580, 0, 1280] as V3, r: 330, h: 370, s: 3, sl: 0.38 },
    { p: [-1050, 0, 1500] as V3, r: 400, h: 360, s: 6, sl: 0.4 }, { p: [1100, 0, 1550] as V3, r: 400, h: 390, s: 8, sl: 0.4 }, { p: [-260, 0, 900] as V3, r: 230, h: 180, s: 4, sl: 0.55 }, { p: [300, 0, 950] as V3, r: 230, h: 200, s: 5, sl: 0.55 },
  ].map((q) => ({ ...q, g: peakGeo(q.r, q.h, q.s, q.sl) })), []);
  return <>
    {list.map((q, i) => <mesh key={i} geometry={q.g} material={toon('#ffffff', { vc: true, flat: true })} position={[q.p[0], q.h / 2 - 20, q.p[2]]} />)}
    <mesh position={[0, -1, 40]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[4000, 1800]} /><meshToonMaterial color="#E8ECF4" /></mesh>
  </>;
};
export const Rock: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => <group position={at} scale={s}>
  <mesh scale={[7.5, 1.9, 5.5]} position={[0, 0, 0]}><dodecahedronGeometry args={[1, 1]} /><meshToonMaterial color="#3A3C44" /></mesh>
  <mesh scale={[5, 1.2, 4]} position={[2, -0.8, -1]}><dodecahedronGeometry args={[1, 0]} /><meshToonMaterial color="#2E3038" /></mesh></group>;
/** tiger-skin rug: striped hide with white fur edge, four leg flaps and the tiger's head at the front */
export const TigerRug: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => {
  const shape = (k: number) => { const p: [number, number][] = [[0, 3.6], [1.0, 3.0], [2.2, 3.4], [3.9, 3.3], [3.2, 2.0], [3.0, 0], [3.2, -1.8], [4.0, -3.0], [2.4, -3.0], [1.2, -3.4], [0, -3.4], [-1.2, -3.4], [-2.4, -3.0], [-4.0, -3.0], [-3.2, -1.8], [-3.0, 0], [-3.2, 2.0], [-3.9, 3.3], [-2.2, 3.4], [-1.0, 3.0]];
    const sh = new THREE.Shape(); p.forEach(([x, y], i) => i ? sh.lineTo(x * k, y * k) : sh.moveTo(x * k, y * k)); sh.closePath(); return new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.04, bevelSegments: 2 }); };
  const hide = React.useMemo(() => shape(1), []), fur = React.useMemo(() => shape(1.07), []);
  const t = tigerTex(); t.repeat.set(0.18, 0.18);
  const tm = toon('#FFFFFF', { map: t, key: 'tigerRug' });
  return <group position={at} scale={s}>
    <group rotation={[Math.PI / 2, 0, 0]}><mesh geometry={fur} position={[0, 0, 0.06]}><meshToonMaterial color="#F6F2EA" /></mesh><mesh geometry={hide} material={tm} /></group>
    {/* tiger head lying at the front edge: long orange skull with black stripes, white brow + cheek fur, amber eyes, broad pink-black nose, white muzzle */}
    <group position={[0, 0.5, -3.8]} rotation={[0.08, 0, 0]}>
      <mesh scale={[1.1, 0.68, 1.2]} material={tm}><sphereGeometry args={[1, 24, 16]} /></mesh>
      {[-0.42, -0.2, 0, 0.2, 0.42].map((x, i) => <mesh key={i} scale={[0.05, 0.035, 0.5 - Math.abs(x) * 0.5]} position={[x, 0.63, -0.05 - Math.abs(x) * 0.2]} rotation={[0, x * 0.9, 0]}><boxGeometry /><meshToonMaterial color="#1A0E08" /></mesh>)}
      <mesh scale={[0.5, 0.32, 0.6]} position={[0, -0.12, -0.85]}><sphereGeometry args={[1, 16, 12]} /><meshToonMaterial color="#F6F2EA" /></mesh>
      <mesh scale={[0.26, 0.12, 0.14]} position={[0, 0.12, -1.33]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#1A0E08" /></mesh>
      <mesh scale={[0.2, 0.09, 0.12]} position={[0, 0.14, -1.37]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#C87878" /></mesh>
      <mesh scale={[0.16, 0.12, 0.45]} position={[0, 0.36, -0.95]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#E2852A" /></mesh>
      {[-1, 1].map((sd) => <group key={sd}>
        <mesh scale={[0.22, 0.26, 0.1]} position={[sd * 0.72, 0.6, 0.35]} rotation={[0.3, 0, sd * -0.3]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#E2852A" /></mesh>
        <mesh scale={[0.13, 0.15, 0.08]} position={[sd * 0.72, 0.6, 0.28]} rotation={[0.3, 0, sd * -0.3]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#F6F2EA" /></mesh>
        <mesh scale={[0.2, 0.07, 0.16]} position={[sd * 0.42, 0.5, -0.78]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#F6F2EA" /></mesh>
        <mesh scale={[0.14, 0.07, 0.06]} position={[sd * 0.4, 0.4, -0.96]} rotation={[0, 0, sd * -0.3]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#E8A020" /></mesh>
        <mesh scale={[0.025, 0.055, 0.04]} position={[sd * 0.4, 0.4, -1.01]}><sphereGeometry args={[1, 8, 6]} /><meshToonMaterial color="#111111" /></mesh>
        <mesh scale={[0.17, 0.018, 0.02]} position={[sd * 0.4, 0.46, -0.99]} rotation={[0, 0, sd * -0.3]}><boxGeometry /><meshToonMaterial color="#111111" /></mesh>
        <mesh scale={[0.55, 0.3, 0.55]} position={[sd * 0.85, -0.2, -0.5]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#F6F2EA" /></mesh>
        {[0, 1, 2].map((k) => <mesh key={k} scale={[0.28, 0.03, 0.03]} position={[sd * (0.95 + k * 0.05), -0.05 - k * 0.12, -0.55]} rotation={[0, 0, sd * (0.4 - k * 0.2)]}><boxGeometry /><meshToonMaterial color="#1A0E08" /></mesh>)}
      </group>)}
    </group>
  </group>;
};
const lights = <><hemisphereLight args={['#FFFFFF', '#5A5A70', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF8F0" /><ambientLight intensity={0.35} /></>;
const SKY_K = 'linear-gradient(#4A5260 0%,#7A8494 40%,#C8CED8 100%)';
const FOG_K: [string, number, number] = ['#C8CED8', 900, 4200];
const mk = (t: string, sub: string, sky: string, fog: [string, number, number] | undefined, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42, lit = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lit && lights}{body(f)}</Scene3D>;
};
const TRI = { sx: 12, sz: 30, el: 20, item: 'trishul' as const, itemRot: [180, 0, 26] as [number, number, number] };
const BLESS = { sx: 70, sz: 16, el: 80 };
/** trishul planted in the rock beside the seated Shiva */
const PlantedTrishul: React.FC<{ at: V3; f: number }> = ({ at, f }) => <group position={at} rotation={[Math.PI, 0, 0]}><HandItem item="trishul" f={f} /></group>;
const LIST: React.FC<SP>[] = [
  mk('महादेव शिव', 'जटा · अर्धचंद्र · गंगा · त्रिनेत्र · नीलकंठ · वासुकि · त्रिशूल-डमरू · मृगछाल', SKY_K, FOG_K, (f) => <><Kailash f={f} /><Character look={SHIVA} f={f} expr="calm" blink pose={{ arms: [BLESS, TRI] }} /></>, [0, 9.5, -32], [0, 8.5, 0], 42),
  mk('मुख · क्लोज़अप', 'त्रिपुंड + तीसरी आँख · कुंडल · नाग · रुद्राक्ष', SKY_K, FOG_K, (f) => <><Kailash f={f} /><Character look={SHIVA} f={f} expr="smile" pose={{ arms: [BLESS, TRI] }} /></>, [0, 12.2, -12], [0, 11.2, 0], 40),
  mk('ध्यान · कैलाश', 'बाघंबर पर पद्मासन · ज्ञान मुद्रा · त्रिशूल पास में', SKY_K, FOG_K, (f) => <><Kailash f={f} /><Rock at={[0, 0, 0]} /><TigerRug at={[0, 1.95, -0.6]} s={1.25} />
    <Character look={SHIVA} f={f} at={[0, 2.1, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /><PlantedTrishul at={[-5.0, 1.9, 1.0]} f={f} /></>, [0, 9.5, -26], [0, 7, 0]),
  mk('रुद्र रूप', 'क्रोध · त्रिनेत्र से अग्नि · त्रिशूल उठा हुआ', SKY.krodh, [SKY_FOG.krodh, 150, 700], (f) => <><Clouds f={f} time="krodh" n={12} radius={260} height={90} /><Embers f={f} r={20} n={80} />
    <Character look={SHIVA} f={f} expr="fierce" pose={{ arms: [{ sx: 40, sz: 30, el: 30, item: 'damru' }, { sx: 125, sz: 30, el: 10, item: 'trishul' }] }} /></>, [4, 12, -36], [0, 11, 0], 46),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
