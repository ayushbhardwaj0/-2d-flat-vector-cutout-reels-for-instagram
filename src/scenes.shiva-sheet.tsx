// Lord Shiva: HD character sheet (front with trishul, face close-up, meditation on Kailash, rudra/third eye)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, SHIVA, GYAN } from './toon/people';
import { Peaks } from './toon/kedar';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Embers } from './toon/fx';
import * as THREE from 'three';
/** mrig-chhaal: deer-hide seat (tan hide with head/leg flaps and white spots) */
const DeerSkin: React.FC<{ at: [number, number, number]; s?: number }> = ({ at, s = 1 }) => {
  const geo = React.useMemo(() => { const p: [number, number][] = [[0, 3.4], [0.8, 2.9], [1.6, 3.4], [1.7, 2.4], [2.6, 1.8], [3.6, 2.4], [3.3, 1.2], [3.0, -0.6], [3.7, -1.8], [2.6, -1.9], [1.6, -2.9], [0.4, -3.3], [-0.4, -3.3], [-1.6, -2.9], [-2.6, -1.9], [-3.7, -1.8], [-3.0, -0.6], [-3.3, 1.2], [-3.6, 2.4], [-2.6, 1.8], [-1.7, 2.4], [-1.6, 3.4], [-0.8, 2.9]];
    const sh = new THREE.Shape(); p.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath();
    return new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.05, bevelSegments: 2 }); }, []);
  const spots = React.useMemo(() => Array.from({ length: 30 }, (_, i) => [Math.sin(i * 2.3) * 2.6, Math.cos(i * 1.7) * 2.4, 0.18 + (i % 3) * 0.06] as [number, number, number]), []);
  return <group position={at} rotation={[Math.PI / 2, 0, 0]} scale={s}>
    <mesh geometry={geo}><meshToonMaterial color="#9A6A3C" /></mesh>
    {spots.map(([x, y, r], i) => <mesh key={i} position={[x, y, -0.04]} scale={[r, r * 0.8, 0.05]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#F4ECDC" /></mesh>)}
    <mesh position={[0, 0, -0.07]} scale={[0.5, 2.6, 0.04]}><sphereGeometry args={[1, 12, 8]} /><meshToonMaterial color="#8A5A30" /></mesh>
  </group>;
};
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={50} y={850} width={440} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <><hemisphereLight args={['#FFF4E8', '#4A4A60', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF4E8" /><ambientLight intensity={0.35} /></>;
const mk = (t: string, sub: string, sky: string, fog: [string, number, number] | undefined, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42, lit = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lit && lights}{body(f)}</Scene3D>;
};
const TRI = { sx: 12, sz: 30, el: 20, item: 'trishul' as const, itemRot: [180, 0, -28] as [number, number, number] };
const BLESS = { sx: 70, sz: 16, el: 80 };
const KAIL = (f: number) => <><Peaks /><Clouds f={f} time="day" n={8} radius={320} height={110} /></>;
const LIST: React.FC<SP>[] = [
  mk('महादेव शिव', 'जटा · अर्धचंद्र · गंगा · त्रिनेत्र · नीलकंठ · वासुकि · त्रिशूल-डमरू · बाघंबर', SKY.day, [SKY_FOG.day, 400, 2200], (f) => <>{KAIL(f)}<Character look={SHIVA} f={f} expr="calm" blink pose={{ arms: [TRI, BLESS] }} /></>, [0, 9.5, -32], [0, 8.5, 0], 42),
  mk('मुख · क्लोज़अप', 'त्रिपुंड + तीसरी आँख · शांत मुस्कान · कुंडल · रुद्राक्ष', SKY.day, [SKY_FOG.day, 400, 2200], (f) => <>{KAIL(f)}<Character look={SHIVA} f={f} expr="smile" pose={{ arms: [TRI, BLESS] }} /></>, [0, 12.2, -12], [0, 11.2, 0], 40),
  mk('ध्यान · कैलाश', 'बाघंबर पर पद्मासन · ज्ञान मुद्रा', SKY.day, [SKY_FOG.day, 400, 2200], (f) => <>{KAIL(f)}
    <mesh position={[0, 0.8, 0]}><boxGeometry args={[10, 1.6, 7]} /><meshToonMaterial color="#8A8E98" /></mesh>
    <DeerSkin at={[0, 1.62, -0.5]} s={1.35} />
    <Character look={SHIVA} f={f} at={[0, 1.7, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></>, [0, 9, -24], [0, 6.5, 0]),
  mk('रुद्र रूप', 'क्रोध · त्रिनेत्र से अग्नि · त्रिशूल उठा हुआ', SKY.krodh, [SKY_FOG.krodh, 150, 700], (f) => <><Clouds f={f} time="krodh" n={12} radius={260} height={90} /><Embers f={f} r={20} n={80} />
    <Character look={SHIVA} f={f} expr="fierce" pose={{ arms: [{ sx: 125, sz: 30, el: 10, item: 'trishul' }, { sx: 40, sz: 30, el: 30, item: 'damru' }] }} /></>, [-4, 12, -36], [0, 11, 0], 46),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
