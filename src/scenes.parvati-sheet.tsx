// Mata Parvati: HD character sheet on Kailash (front, face close-up, seated with Shiva, 3/4 view)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3 } from './toon/kit3d';
import { Character, PARVATI, SHIVA, GYAN, ArmPose } from './toon/people';
import { Kailash, Rock, TigerRug } from './scenes.shiva-sheet';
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
/** two arms: left holds a lotus, right raised in abhaya (blessing) */
const ARMS: ArmPose[] = [{ sx: 30, sz: 14, el: 55, item: 'padma' }, { sx: 35, sz: 28, el: 78 }];
const LIST: React.FC<SP>[] = [
  mk('माता पार्वती', 'गौर वर्ण · लाल साड़ी, सुनहरा बॉर्डर · स्वर्ण मुकुट · सिंदूर, बिंदी, नथ, झुमके · कमल + अभय मुद्रा', (f) => <Character look={PARVATI} f={f} expr="smile" blink pose={{ arms: ARMS }} />, [0, 9, -30], [0, 8, 0], 42),
  mk('मुख · क्लोज़अप', 'माँग में सिंदूर · माँग-टीका · लाल बिंदी · नथ · झुमके', (f) => <Character look={PARVATI} f={f} expr="smile" pose={{ arms: ARMS }} />, [0, 10.6, -12], [0, 10.0, 0], 42),
  mk('शिव-पार्वती · कैलाश', 'दोनों अभय मुद्रा में · माता शिव जी के बाईं ओर', (f) => <>
    <Character look={SHIVA} f={f} at={[2.6, 0, 0]} rotY={-0.1} expr="calm" blink pose={{ arms: [{ sx: 35, sz: 28, el: 78 }, { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] }] }} />
    <Character look={PARVATI} f={f} at={[-2.6, 0, 0.3]} rotY={0.12} expr="smile" pose={{ arms: [{ sx: 15, sz: 12, el: 30 }, { sx: 35, sz: 28, el: 78 }] }} /></>, [0, 10.5, -24], [0, 9.2, 0], 44),
  mk('तीन-चौथाई दृश्य', 'लंबे केश · पल्लू · सुनहरी चोली-बॉर्डर', (f) => <Character look={PARVATI} f={f} rotY={-0.65} expr="smile" blink pose={{ arms: ARMS }} />, [-14, 9, -26], [0, 8, 0], 42),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
