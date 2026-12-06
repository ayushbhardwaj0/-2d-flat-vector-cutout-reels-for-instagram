// Sadashiva (Panchamukha Shiva): HD character sheet — five faces, ten arms, on Kailash
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3 } from './toon/kit3d';
import { Character, SADASHIVA, ArmPose } from './toon/people';
import { LotusSeat } from './toon/lok';
import { Kailash } from './scenes.shiva-sheet';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <><hemisphereLight args={['#FFFFFF', '#5A5A70', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF8F0" /><ambientLight intensity={0.35} /></>;
const SKY_K = 'linear-gradient(#4A5260 0%,#7A8494 40%,#C8CED8 100%)';
const FOG_K: [string, number, number] = ['#C8CED8', 900, 4200];
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY_K} fog={FOG_K} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}<Kailash f={f} />{body(f)}</Scene3D>;
};
/** ten arms: [left, right] pairs, main pair lowest; right hand (odd index) always holds the trishul */
const TEN: ArmPose[] = [
  { sx: 10, sz: 16, el: 35, item: 'kamandal' }, { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] },
  { sx: 8, sz: 48, el: 75, item: 'kapal' }, { sx: 8, sz: 48, el: 80 },
  { sx: 6, sz: 66, el: 75, item: 'agni' }, { sx: 6, sz: 66, el: 75, item: 'damru' },
  { sx: 4, sz: 84, el: 72, item: 'pasha' }, { sx: 4, sz: 84, el: 72, item: 'mala' },
  { sx: 2, sz: 102, el: 68 }, { sx: 2, sz: 102, el: 68, item: 'padma' },
];
const SEAT: ArmPose[] = [{ sx: 18, sz: 18, el: 45, mudra: 'gyan' }, { sx: 18, sz: 18, el: 45, mudra: 'gyan' }, ...TEN.slice(2, 10)];
const Platform: React.FC = () => <group>
  <mesh position={[0, -0.6, 0]}><cylinderGeometry args={[6.5, 7.2, 1.2, 40]} /><meshToonMaterial color="#5A5C64" /></mesh>
  <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3.5, 5.8, 40]} /><meshToonMaterial color="#6E707A" /></mesh>
  <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[5.9, 6.2, 40]} /><meshToonMaterial color="#C99A3A" /></mesh></group>;
const LIST: React.FC<SP>[] = [
  mk('सदाशिव · पंचमुख', 'पाँच मुख · दस भुजाएँ · त्रिशूल, डमरू, अग्नि, कपाल, पाश, माला, कमल, कमंडल · अभय', (f) => <><Platform /><Character look={SADASHIVA} f={f} expr="calm" blink pose={{ arms: TEN }} /></>, [0, 10, -36], [0, 9.5, 0], 44),
  mk('पाँच मुख', 'सद्योजात · वामदेव · अघोर · तत्पुरुष · ईशान — हर मुख पर त्रिनेत्र और चंद्र', (f) => <Character look={SADASHIVA} f={f} expr="calm" blink pose={{ arms: TEN }} />, [0, 12.5, -15], [0, 11.6, 0], 46),
  mk('ध्यान · कमल आसन', 'स्वर्ण कमल पर पद्मासन · ज्ञान मुद्रा · आठ भुजाओं में आयुध', (f) => <><LotusSeat at={[0, 0, 0]} s={1.7} kind="gold" /><Character look={SADASHIVA} f={f} at={[0, 3.1, 0]} expr="calm" blink pose={{ sit: 1, arms: SEAT }} /></>, [0, 11, -30], [0, 8.5, 0], 44),
  mk('तीन-चौथाई दृश्य', 'पीछे लंबी जटाएँ · नाग · मृगछाल', (f) => <><Platform /><Character look={SADASHIVA} f={f} rotY={-0.6} expr="calm" blink pose={{ arms: TEN }} /></>, [-16, 10, -30], [0, 9, 0], 44),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
