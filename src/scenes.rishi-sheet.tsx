// Sheet: old rishi (standing + padmasana on gold lotus), middle-aged rishi, Brahma (4 heads) on pink lotus with hamsa, Brahma walking
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, RISHI, RISHI_YUVA, BRAHMA, BRAHMA_ARMS, GYAN } from './toon/people';
import { LotusSeat, Hamsa } from './toon/lok';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={70} y={850} width={400} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={15} fill="#E8D9C0">{sub}</text>}</g>);
const SKY = 'linear-gradient(#1A1830,#3A3460 50%,#8A7088)';
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY} overlay={<Label t={t} sub={sub} />}><CamRig shot={{ pos: cam, look, fov }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />{body(f)}</Scene3D>;
};
const LIST: React.FC<SP>[] = [
  mk('वृद्ध ऋषि', 'खुली सफ़ेद जटा · लंबी दाढ़ी · भगवा उत्तरीय · दो रुद्राक्ष माला', (f) => <Character look={RISHI} f={f} expr="calm" pose={{ arms: [{ sx: 35, sz: 10, el: 60, item: 'mala' }, { sx: 15, sz: 10, el: 25 }] }} />, [0, 9, -30], [0, 7.5, 0]),
  mk('ऋषि · पद्मासन', 'स्वर्ण कमल पर ध्यान · ज्ञान मुद्रा', (f) => <><LotusSeat at={[0, 0, 0]} s={1.3} kind="gold" /><Character look={RISHI} f={f} at={[0, 2.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></>, [0, 9, -24], [0, 6.5, 0]),
  mk('मध्यम आयु के ऋषि', 'काली जटा-दाढ़ी · त्रिपुंड · पीला उत्तरीय', (f) => <><mesh position={[0, 0.8, 0]}><boxGeometry args={[9, 1.6, 6]} /><meshToonMaterial color="#8A8680" /></mesh><Character look={RISHI_YUVA} f={f} at={[0, 1.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></>, [0, 8.5, -22], [0, 6, 0]),
  mk('ब्रह्मा जी', 'चार मुख · कमल, वेद, माला, कमंडल · गुलाबी कमल · हंस', (f) => <><LotusSeat at={[0, 0, 0]} s={1.5} kind="pink" /><Character look={BRAHMA} f={f} at={[0, 3.0, 0]} expr="calm" pose={{ sit: 1, arms: BRAHMA_ARMS }} /><Hamsa at={[-3.6, 0, -8]} s={0.85} rotY={0.7} f={f} /></>, [0, 11, -30], [0, 8, 0], 44),
  mk('ब्रह्मा जी (चलते हुए)', 'चलने वाले सीन में पैर', (f) => <Character look={BRAHMA} f={f} expr="calm" pose={{ arms: [{ sz: 10, el: 30, item: 'mala' }, { sx: 20, sz: 12, el: 40, item: 'kamandal' }, { sz: 62, sy: 90, el: -95, item: 'padma' }, { sz: 62, sy: 90, el: -95, item: 'book' }] }} />, [0, 9.5, -34], [0, 8, 0], 44),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
