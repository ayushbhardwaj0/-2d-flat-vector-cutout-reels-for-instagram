// 15 s demo of the Puran-Paper-style upgrades: 2.5 s shots, drone / low-angle hero / extreme close-up / over-shoulder / aerial tracking / god-ray, coastal temple-ground kit
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, V3 } from './toon/kit3d';
import { Character, SHIVA, PARVATI, ArmPose } from './toon/people';
import { SandGround, Rangoli, PalmGrove, Palm, SmokePuffs, Leaves3D, GodRay, Snow } from './toon/coast';
import { Petals3D, Birds3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Kailash } from './scenes.shiva-sheet';
import { mouth } from './kit';
type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const sh = (f: number, dur: number, a: Shot, b: Shot) => shotPath(f, [[0, a], [dur, b]]);
const lights = <><hemisphereLight args={['#FFFFFF', '#A08A60', 1.35]} /><directionalLight position={[-60, 90, -80]} intensity={2.4} color="#FFF4E0" castShadow /><ambientLight intensity={0.4} /></>;
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
/** coastal temple ground: sand, rangoli with diyas, palm groves, sea behind, birds, smoke from the havan */
const Coast: React.FC<{ f: number }> = ({ f }) => <>
  <SandGround size={260} /><Rangoli f={f} r={9} />
  <PalmGrove f={f} n={26} r0={22} r1={60} arc={[-0.2, Math.PI + 0.2]} seed={3} />
  <PalmGrove f={f} n={10} r0={18} r1={30} arc={[Math.PI + 0.6, 2 * Math.PI - 0.6]} seed={7} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 400]}><planeGeometry args={[2400, 560]} /><meshToonMaterial color="#2EB4C4" /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 134]}><planeGeometry args={[2400, 10]} /><meshToonMaterial color="#E8F8FA" /></mesh>
  <SmokePuffs at={[-7, 0, 6]} f={f} /><Clouds f={f} time="day" n={10} radius={260} height={90} />
  <Birds3D f={f} centre={[0, 0, 10]} n={10} r={30} h={16} />
  <Leaves3D f={f} r={18} h={26} />
</>;
const S = (t: string, Comp: (f: number, dur: number) => React.ReactNode, sky = SKY.day, fog: [string, number, number] = [SKY_FOG.day, 300, 1400]): React.FC<SP> => ({ dur }) => {
  const f = useCurrentFrame();
  return <Scene3D sky={sky} fog={fog}>{lights}{Comp(f, dur)}</Scene3D>;
};
const T0 = 0, L = 2.5;
export const SCENES = [
  // 1 · low-angle hero from behind, camera cranes up past his shoulder; leaves falling
  { s: 0, e: 2.5, C: S('hero', (f, d) => <><CamRig shot={sh(f, d, { pos: [3.5, 2.2, 10], look: [0, 12, -6], fov: 52 }, { pos: [2.6, 7, 8.5], look: [0, 11, -8], fov: 48 })} /><Coast f={f} />
    <Character look={SHIVA} f={f} expr="calm" pose={{ arms: [BLESS, TRI] }} /></>) },
  // 2 · drone top-down over the rangoli, slow rotation
  { s: 2.5, e: 5, C: S('drone', (f, d) => { const a = f / d * 0.5; return <><CamRig pullback={false} shot={{ pos: [Math.sin(a) * 0.5, 46 - f / d * 8, Math.cos(a) * 0.5 - 0.6], look: [0, 0, 0], fov: 44 }} /><Coast f={f} />
    <Character look={SHIVA} f={f} expr="calm" pose={{ arms: [BLESS, TRI] }} /></>; }) },
  // 3 · extreme face close-up, push in, lips moving
  { s: 5, e: 7.5, C: S('cu', (f, d) => <><CamRig pullback={false} shot={sh(f, d, { pos: [0.3, 10.9, -9], look: [0, 10.8, 0], fov: 34 }, { pos: [0.1, 10.9, -6.8], look: [0, 10.8, 0], fov: 32 })} /><Coast f={f} />
    <Character look={SHIVA} f={f} expr="smile" talk={0.35 + 0.35 * Math.abs(Math.sin(f / 3))} pose={{ arms: [BLESS, TRI] }} /></>) },
  // 4 · over Parvati's shoulder onto Shiva
  { s: 7.5, e: 10, C: S('ots', (f, d) => <><CamRig pullback={false} shot={sh(f, d, { pos: [-9.5, 13.5, 9], look: [1.5, 10, -5], fov: 44 }, { pos: [-8.8, 13.2, 8.2], look: [1.5, 10, -5], fov: 42 })} /><Coast f={f} />
    <Character look={SHIVA} f={f} at={[1.5, 0, -5]} rotY={Math.PI - 0.35} expr="smile" pose={{ arms: [BLESS, TRI] }} />
    <Character look={PARVATI} f={f} at={[-2.2, 0, 3]} rotY={0.4} expr="smile" pose={{ arms: [{ sz: 10, el: 20 }, { sz: 10, el: 20 }] }} /></>) },
  // 5 · aerial tracking over the coast toward snowy Kailash
  { s: 10, e: 12.5, C: S('aerial', (f, d) => <><CamRig pullback={false} shot={sh(f, d, { pos: [-60, 55, -80], look: [-10, 10, 40], fov: 52 }, { pos: [30, 48, -10], look: [40, 12, 120], fov: 50 })} /><Coast f={f} />
    <group position={[0, 0, 300]} scale={0.6}><Kailash f={f} /></group><Snow f={f} centre={[30, 20, 80]} r={60} h={60} n={120} /></>) },
  // 6 · god-ray from the sky onto Shiva and Parvati, petals
  { s: 12.5, e: 15, C: S('ray', (f, d) => <><CamRig shot={sh(f, d, { pos: [0, 9, -26], look: [0, 10, 0], fov: 46 }, { pos: [0, 10, -21], look: [0, 10.5, 0], fov: 44 })} /><Coast f={f} />
    <GodRay at={[0, 0, 0]} f={f} k={Math.min(1, f / 20)} /><Petals3D f={f} centre={[0, 0, 0]} r={12} h={24} n={70} />
    <Character look={SHIVA} f={f} at={[2.6, 0, 0]} rotY={-0.1} expr="smile" pose={{ arms: [{ ...BLESS, sy: -30 }, TRI] }} />
    <Character look={PARVATI} f={f} at={[-2.6, 0, 0.3]} rotY={0.12} expr="smile" pose={{ arms: [{ sx: 30, sz: 30, el: 70, item: 'padma', itemRot: [90, 0, -30] }, BLESS] }} /></>) },
];
