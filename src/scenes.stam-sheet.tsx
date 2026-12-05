// STAMBHESHWAR: character + set sheet (one panel per second)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, KARTIKEYA, TARAKA, VISHNU, VISHWAKARMA } from './toon/people';
import { SeaShrine, Battlefield, Forge, Devas, GoldenPillar } from './toon/stam';
import { SkyRays } from './kedar3d';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={90} y={850} width={360} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={15} fill="#E8D9C0">{sub}</text>}
  </g>
);
const SKY_CHAR = 'linear-gradient(#2A2050,#6A4A80 50%,#D89A80)';
const SKY_WAR = 'linear-gradient(#2A1238,#8A3040 50%,#F08A4A 85%)';
const SKY_SEA = 'linear-gradient(#24306A,#8A5A8A 45%,#F0A070 80%,#F6C890)';
const mk = (t: string, sub: string, sky: string, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42, fog?: [string, number, number]): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} under={<SkyRays cx={270} cy={330} f={f} op={0.1} />} overlay={<Label t={t} sub={sub} />}>
    <CamRig shot={{ pos: cam, look, fov }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />
    {body(f)}
  </Scene3D>;
};
const CAM_C: [number, number, number] = [0, 9, -30], LOOK_C: [number, number, number] = [0, 7.5, 0];
const LIST: React.FC<SP>[] = [
  mk('कार्तिकेय', 'युवा · लाल वस्त्र · स्वर्ण मुकुट · शक्ति (भाला)', SKY_CHAR, (f) => <Character look={KARTIKEYA} f={f} expr="calm" pose={{ arms: [{ sz: 10, el: 15 }, { sx: 25, sz: 18, el: 70, item: 'spear', itemRot: [85, 0, 0] }] }} />, CAM_C, LOOK_C),
  mk('तारकासुर', 'असुरराज · शिवभक्त (त्रिपुंड, रुद्राक्ष)', SKY_WAR, (f) => <Character look={TARAKA} f={f} expr="fierce" pose={{ arms: [{ sz: 14, el: 20 }, { sx: 20, sz: 20, el: 60, item: 'sword', itemRot: [100, 0, 0] }] }} />, [0, 10, -34], [0, 8.5, 0]),
  mk('विष्णु', 'चार भुजा · शंख चक्र गदा पद्म · पीतांबर', SKY_CHAR, (f) => <Character look={VISHNU} f={f} expr="calm" pose={{ arms: [{ sx: 30, sz: 10, el: 50, item: 'padma' }, { sx: 10, sz: 14, el: 20, item: 'gada', itemRot: [150, 0, 0] }, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }] }} />, CAM_C, LOOK_C),
  mk('विश्वकर्मा', 'वृद्ध · श्वेत दाढ़ी · चार भुजा · औज़ार', SKY_CHAR, (f) => <Character look={VISHWAKARMA} f={f} expr="calm" pose={{ arms: [{ sx: 35, sz: 10, el: 40, item: 'book' }, { sx: 35, sz: 10, el: 40, item: 'chisel' }, { sz: 78, sy: 90, el: -100, item: 'scale' }, { sz: 78, sy: 90, el: -100, item: 'hammer', itemRot: [0, 0, 0] }] }} />, CAM_C, LOOK_C),
  mk('देवगण', 'तारकासुर से हारे देवता', SKY_WAR, (f) => <Devas f={f} n={5} />, [0, 8, -42], [0, 6, 0], 50),
  mk('स्तंभेश्वर (भाटा)', 'खंभों पर मंदिर · 4 फ़ीट शिवलिंग', SKY_SEA, (f) => <SeaShrine f={f} tide={-1.2} />, [26, 16, -60], [0, 4, 0], 48, ['#E8B0A0', 300, 1500]),
  mk('स्तंभेश्वर (ज्वार)', 'शिवलिंग समुद्र में डूबा', SKY_SEA, (f) => <SeaShrine f={f} tide={6.5} />, [14, 9, -34], [0, 4, 0], 48, ['#E8B0A0', 300, 1500]),
  mk('रणभूमि', 'कार्तिकेय बनाम तारकासुर', SKY_WAR, (f) => <><Battlefield f={f} /><Character look={TARAKA} f={f} at={[8, 0, 20]} rotY={-0.5} expr="angry" pose={{ arms: [{ sz: 14, el: 20 }, { sz: 14, el: 20 }] }} /><Character look={KARTIKEYA} f={f} at={[-7, 0, 6]} rotY={0.7} expr="sad" pose={{ arms: [{ sz: 10, el: 15 }, { sx: 120, sz: 10, el: 10, item: 'spear', itemRot: [50, 0, 0] }] }} /></>, [-4, 9, -30], [2, 8, 14], 50, ['#C87A6A', 200, 1100]),
  mk('विश्वनंदक स्तंभ', 'देवताओं का स्वर्ण स्तंभ · मही-सागर संगम', SKY_SEA, (f) => <><SeaShrine f={f} tide={-1} lamps={false} /><GoldenPillar at={[-30, 2, 20]} f={f} /></>, [10, 18, -80], [-12, 14, 10], 50, ['#E8B0A0', 300, 1500]),
  mk('शिल्पशाला', 'तीन शिवलिंग: प्रतिज्ञेश्वर · कपालेश्वर · कुमारेश्वर', 'linear-gradient(#0E0A24,#3A1A50 60%,#7A3A5A)', (f) => <><Forge f={f} /><Character look={VISHWAKARMA} f={f} at={[0, 0, -2]} s={0.8} pose={{ arms: [{ sx: 40, sz: 10, el: 40, item: 'chisel' }, { sx: 60, sz: 10, el: 40, item: 'hammer', itemRot: [180, 0, 0] }, { sz: 78, sy: 90, el: -100, item: 'scale' }, { sz: 78, sy: 90, el: -100, item: 'book' }] }} /></>, [0, 16, -40], [0, 6, 8], 50),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
