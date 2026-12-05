// VIDURA / MANDAVYA reel: character + set sheet (one panel per second)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, YAMA, MANDAVYA, VIDURA, YUDHISHTHIRA, DHRITARASHTRA, KING, SOLDIER, THIEF } from './toon/people';
import { Ashram, StakeGround, Yamlok, Buffalo, PalaceHall, MaidHut, DeepForest, SoulFlow } from './toon/vidura';
import { SKY, SKY_FOG } from './toon/sky';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={70} y={850} width={400} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={15} fill="#E8D9C0">{sub}</text>}
  </g>
);
const SKY_CHAR = 'linear-gradient(#1A1830,#3A3460 50%,#8A7088)';
const SKY_YAM = 'linear-gradient(#0A0408,#3A0A14 50%,#8A2A1A)';
const mk = (t: string, sub: string, sky: string, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42, fog?: [string, number, number], lights = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}>
    <CamRig shot={{ pos: cam, look, fov }} />
    {lights && <><hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} /></>}
    {body(f)}
  </Scene3D>;
};
const CAM_C: [number, number, number] = [0, 9, -30], LOOK_C: [number, number, number] = [0, 7.5, 0];
const ST = { arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] };
const LIST: React.FC<SP>[] = [
  mk('यमराज', 'मेघ-वर्ण · लाल-स्वर्ण वस्त्र · दंड + पाश · मुकुट', SKY_CHAR, (f) => <Character look={YAMA} f={f} expr="calm" pose={{ arms: [{ sx: 25, sz: 12, el: 40, item: 'pasha' }, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }] }} />, CAM_C, LOOK_C),
  mk('माण्डव्य ऋषि', 'वृद्ध तपस्वी · जटा · रुद्राक्ष · भगवा', SKY_CHAR, (f) => <Character look={MANDAVYA} f={f} expr="calm" pose={{ arms: [{ sx: 35, sz: 10, el: 60, item: 'mala' }, { sx: 20, sz: 10, el: 30 }] }} />, CAM_C, LOOK_C),
  mk('महात्मा विदुर', 'श्वेत वस्त्र · मंत्री · शांत ज्ञानी', SKY_CHAR, (f) => <Character look={VIDURA} f={f} expr="calm" pose={{ arms: [{ sx: 30, sz: 10, el: 55 }, { sx: 10, sz: 10, el: 20 }] }} />, CAM_C, LOOK_C),
  mk('धृतराष्ट्र  ·  युधिष्ठिर', 'अंधे महाराज (बाएँ) · धर्मपुत्र (दाएँ, खुली आँखें)', SKY_CHAR, (f) => <><Character look={YUDHISHTHIRA} f={f} at={[-5.5, 0, 0]} s={0.82} expr="smile" pose={ST} /><Character look={DHRITARASHTRA} f={f} at={[5.5, 0, 0]} s={0.82} expr="calm" pose={ST} /></>, [0, 8, -38], [0, 6.5, 0]),
  mk('राजा · सैनिक · चोर', 'जिसने शूल का आदेश दिया', SKY_CHAR, (f) => <><Character look={THIEF} f={f} at={[-8, 0, 2]} s={0.75} expr="fierce" pose={{ arms: [{ sx: 30, sz: 10, el: 40, item: 'bundle' }, { sz: 10, el: 15 }] }} /><Character look={KING} f={f} at={[0, 0, 0]} s={0.82} expr="angry" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 80, sz: 20, el: 5 }] }} /><Character look={SOLDIER} f={f} at={[8, 0, 2]} s={0.78} expr="angry" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 20, sz: 12, el: 30, item: 'spear', itemRot: [70, 0, 0] }] }} /></>, [0, 8, -46], [0, 6.5, 0], 44),
  mk('आश्रम (सुबह)', 'मौन तपस्या · कुटिया · यज्ञ-कुंड', SKY.morning, (f) => <><Ashram f={f} chest /><Character look={MANDAVYA} f={f} at={[0, 0, 0]} s={0.9} expr="calm" blink pose={{ kneel: 1, arms: [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }] }} /></>, [-10, 10, -30], [2, 6, 10], 50, [SKY_FOG.morning, 200, 1200], false),
  mk('शूल', 'शूल पर भी तपस्या', SKY.sunset, (f) => <><StakeGround f={f} /><Character look={MANDAVYA} f={f} at={[0, 15.6, 0]} s={0.85} expr="calm" blink pose={{ kneel: 1, arms: [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }] }} /></>, [6, 8, -34], [0, 14, 0], 50, [SKY_FOG.sunset, 250, 1300], false),
  mk('यमलोक', 'धर्मराज का दरबार · भैंसा वाहन', SKY_YAM, (f) => <><Yamlok f={f} /><Character look={YAMA} f={f} at={[0, 6.8, 16]} s={0.95} expr="calm" pose={{ kneel: 1, arms: [{ sx: 25, sz: 12, el: 40, item: 'pasha' }, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }] }} /><Buffalo f={f} at={[-12, 0, 2]} rotY={-0.5} s={0.6} /></>, [0, 14, -40], [0, 12, 10], 50, ['#3A0A10', 80, 300], false),
  mk('हस्तिनापुर राजसभा', 'अंधे राजा को सिंहासन · विदुर सलाह देते', SKY.day, (f) => <><PalaceHall f={f} /><Character look={DHRITARASHTRA} f={f} at={[0, 5.6, 14]} s={0.8} expr="calm" pose={{ kneel: 1, arms: ST.arms }} /><Character look={VIDURA} f={f} at={[-7, 0, 2]} rotY={0.6} s={0.82} expr="calm" talk={0.3} pose={{ arms: [{ sx: 50, sz: 10, el: 40 }, { sz: 8, el: 12 }] }} /></>, [6, 12, -30], [0, 8, 6], 50, undefined, false),
  mk('दासी की कुटिया', 'पालने में जन्मा बालक', SKY.night, (f) => <MaidHut f={f} />, [3, 12, -8], [0, 5.5, 4], 50, undefined, false),
  mk('वन में अंतिम क्षण', 'विदुर के प्राण युधिष्ठिर में', SKY.sunset, (f) => <><DeepForest f={f} /><Character look={VIDURA} f={f} at={[-3, 0, 1]} rotY={0.9} s={0.85} expr="calm" pose={{ arms: [{ sz: 10, el: 12 }, { sz: 10, el: 12 }] }} /><Character look={YUDHISHTHIRA} f={f} at={[6, 0, -4]} rotY={-1.2} s={0.85} expr="sad" pose={{ arms: [{ sx: 40, sz: 10, el: 30 }, { sx: 40, sz: 10, el: 30 }] }} /><SoulFlow from={[-3, 9.5, 1]} to={[6, 9, -4]} t={0.45} /></>, [2, 9, -36], [1, 8, 0], 46, [SKY_FOG.sunset, 200, 900], false),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
