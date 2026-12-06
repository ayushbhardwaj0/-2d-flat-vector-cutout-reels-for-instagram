// Ekalavya reel: HD character + set sheet
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, EKALAVYA, DRONA, ARJUNA, KRISHNA, DRONA_CLAY, EKALAVYA_MURTI } from './toon/people';
import { DeepForest } from './toon/vidura';
import { ArcheryGround, Dog, KurukshetraNight, KhandsaTemple } from './toon/ekl';
import { SKY, SKY_FOG } from './toon/sky';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={60} y={850} width={420} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={14} fill="#E8D9C0">{sub}</text>}</g>);
const SKY_C = 'linear-gradient(#1A1830,#3A3460 50%,#8A7088)';
const mk = (t: string, sub: string, sky: string, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42, fog?: [string, number, number], lights = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig shot={{ pos: cam, look, fov }} />
    {lights && <><hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} /></>}{body(f)}</Scene3D>;
};
const C: [number, number, number] = [0, 9, -30], L: [number, number, number] = [0, 7.5, 0];
const BOW = { sz: 10, el: 15, item: 'bow' as const };
const LIST: React.FC<SP>[] = [
  mk('एकलव्य', 'निषाद राजकुमार · साँवला रंग · जटाएँ · लाल पट्टी + पंख · धनुष, तरकश', SKY_C, (f) => <Character look={EKALAVYA} f={f} expr="calm" pose={{ arms: [BOW, { sz: 10, el: 20 }] }} />, C, L),
  mk('द्रोणाचार्य', 'श्वेत वस्त्र · सफ़ेद जटा-दाढ़ी · जनेऊ · धनुष, तरकश', SKY_C, (f) => <Character look={DRONA} f={f} expr="calm" pose={{ arms: [BOW, { sx: 30, sz: 10, el: 50 }] }} />, C, L),
  mk('अर्जुन', 'किरीट मुकुट · स्वर्ण कवच · गांडीव, तरकश', SKY_C, (f) => <Character look={ARJUNA} f={f} expr="calm" pose={{ arms: [{ sx: 80, sz: 10, el: 5, item: 'bow', itemRot: [90, 0, 0] }, { sx: 80, sz: -25, el: 60 }] }} />, C, L),
  mk('श्रीकृष्ण', 'नीला रंग · मोर-पंख मुकुट · पीतांबर · वैजयंती · बाँसुरी', SKY_C, (f) => <Character look={KRISHNA} f={f} expr="smile" pose={{ arms: [{ sx: 60, sz: -30, el: 70, item: 'flute' }, { sx: 55, sz: -18, el: 75 }] }} />, C, L),
  mk('वन में अभ्यास', 'द्रोण की मिट्टी की मूर्ति के आगे एकलव्य', SKY.sunset, (f) => <><DeepForest f={f} /><mesh position={[5, 0.6, 4]}><boxGeometry args={[4, 1.2, 4]} /><meshToonMaterial color="#8A6A4A" /></mesh><Character look={DRONA_CLAY} f={f} at={[5, 1.2, 4]} rotY={-0.6} s={0.75} blink pose={{ arms: [{ sz: 10, el: 15, item: 'bow' }, { sz: 8, el: 12 }] }} /><Character look={EKALAVYA} f={f} at={[-3, 0, -2]} rotY={0.9} s={0.85} expr="fierce" pose={{ arms: [{ sx: 85, sz: 6, el: 4, item: 'bow', itemRot: [90, 0, 0] }, { sx: 85, sz: -30, el: 70 }] }} /></>, [-2, 9, -28], [1, 7, 2], 46, [SKY_FOG.sunset, 200, 900], false),
  mk('पांडवों का कुत्ता', 'मुँह में सात बाण, खरोंच तक नहीं', SKY.day, (f) => <><ArcheryGround f={f} /><Dog at={[0, 0, 0]} f={f} rotY={1.25} s={1.3} arrows /></>, [-15, 6, -17], [0, 4.0, 0], 38, [SKY_FOG.day, 300, 1400], false),
  mk('हस्तिनापुर', 'द्रोण की धनुर्विद्या-शाला', SKY.day, (f) => <><ArcheryGround f={f} /><Character look={DRONA} f={f} at={[-4, 0, 0]} rotY={0.4} s={0.9} expr="calm" talk={0.2} pose={{ arms: [BOW, { sx: 70, sz: 14, el: 10 }] }} /><Character look={ARJUNA} f={f} at={[4, 0, 4]} rotY={Math.PI - 0.2} s={0.9} expr="calm" pose={{ arms: [{ sx: 80, sz: 10, el: 5, item: 'bow', itemRot: [90, 0, 0] }, { sx: 80, sz: -25, el: 60 }] }} /></>, [-6, 12, -30], [0, 8, 10], 48, [SKY_FOG.day, 300, 1400], false),
  mk('कुरुक्षेत्र की रात', 'शिविर · मशालें · कृष्ण और अर्जुन', SKY.night, (f) => <><KurukshetraNight f={f} /><Character look={KRISHNA} f={f} at={[-3, 0, 4]} rotY={-0.6} s={0.9} expr="smile" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 40, sz: 10, el: 40 }] }} /><Character look={ARJUNA} f={f} at={[4, 0, 2]} rotY={0.7} s={0.9} expr="sad" pose={{ arms: [{ sz: 8, el: 12, item: 'bow' }, { sz: 8, el: 12 }] }} /></>, [0, 10, -26], [0, 8, 6], 46, ['#1E2A50', 80, 400], false),
  mk('एकलव्य मंदिर, खांडसा', 'गुरुग्राम · दुनिया का इकलौता एकलव्य मंदिर', SKY.day, (f) => <KhandsaTemple f={f}><mesh position={[0, 1.8, 0.5]}><boxGeometry args={[3, 1.2, 3]} /><meshToonMaterial color="#C8202A" /></mesh><Character look={EKALAVYA_MURTI} f={f} at={[0, 2.4, 0.5]} s={0.42} blink pose={{ arms: [{ sz: 10, el: 15, item: 'bow' }, { sx: 55, sz: -18, el: 75 }] }} /></KhandsaTemple>, [4, 8, -14], [0, 6, 12], 50, [SKY_FOG.day, 300, 1400], false),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
