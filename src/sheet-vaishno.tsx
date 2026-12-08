// HD character sheet: Maa Vaishnavi (kanya form), Mahakali form, Bhairavnath, Pandit Shridhar — Trikuta hills
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, VAISHNAVI, MAHAKALI, BHAIRAV, SHRIDHAR, GORAKH, ArmPose } from './toon/people';
import { Lion3D, KatraGate, BhawanSet, GarbhJoon, BhairavShrine } from './toon/vaishno-sets';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { HimPeaks } from './toon/himsnow';
import { GreenPines, pineSpots } from './toon/badri';
import { Embers } from './toon/fx';

const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <>
  <hemisphereLight args={['#DCE6FF', '#5A4A3A', 1.1]} />
  <directionalLight position={[-50, 70, -70]} intensity={2.6} color="#FFF0DC" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-20} shadow-bias={-0.0005} />
  <directionalLight position={[40, 30, 60]} intensity={1.3} color="#BFD4FF" />{/* rim / back light: separates figures from the background */}
  <directionalLight position={[30, 10, -40]} intensity={0.5} color="#FFD8B0" />{/* warm fill */}
  <ambientLight intensity={0.25} />
</>;
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const Trikuta: React.FC<{ f: number }> = ({ f }) => { const sp = React.useMemo(() => pineSpots(50, 5, [-200, 200], [40, 300]), []);
  return <><Clouds f={f} time="day" radius={700} height={220} /><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#6E9A4E')}><planeGeometry args={[6000, 6000]} /></mesh><GreenPines spots={sp} /><HimPeaks dist={2600} spread={2} /></>; };
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42, sky = SKY.day): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={[SKY_FOG.day, 900, 4200]} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}<Trikuta f={f} />{body(f)}</Scene3D>;
};
// 8 arms, 4 per side: abhaya + varada low; khadga, trishul, chakra, shankh, damru, kapal/bowl fanned out above
const _K = 0;
const KALI_ARMS: ArmPose[] = [
  { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 10, sz: 22, el: 12, item: 'trishul', itemRot: [180, 0, 24] },
  { sx: 15, sz: 60, el: 30, item: 'sword' }, { sx: 15, sz: 60, el: 30, item: 'chakraV' },
  { sx: 10, sz: 95, el: 25, item: 'shankh' }, { sx: 10, sz: 95, el: 25, item: 'damru' },
  { sx: 5, sz: 130, el: 20, item: 'kapal' }, { sx: 5, sz: 130, el: 20, item: 'padma' },
]
const mkSet = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 44, sky = SKY.day, fog: [string, number, number] = [SKY_FOG.day, 900, 4200]): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}{body(f)}</Scene3D>;
};
const LIST: React.FC[] = [
  mk('माँ वैष्णवी', 'कन्या रूप · छोटी बालिका · लाल वस्त्र · छोटा मुकुट', (f) => <><Character look={VAISHNAVI} f={f} expr="smile" blink pose={{ arms: [{ sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] }, BLESS] }} /><Lion3D at={[-4.4, 0, 1.5]} s={0.66} rotY={-0.35} f={f} /></>, [0, 7.2, -25], [-1, 6.2, 0]),
  mk('माँ वैष्णवी · क्लोज़अप', 'शांत, दिव्य मुख', (f) => <Character look={VAISHNAVI} f={f} expr="smile" pose={{ arms: [BLESS, { sx: 10, sz: 12, el: 20 }] }} />, [0, 8.6, -11], [0, 8.4, 0], 40),
  mk('महाकाली रूप', 'आठ भुजाएँ · खड्ग, त्रिशूल, चक्र, शंख, डमरू · क्रोध', (f) => <><Character look={MAHAKALI} f={f} expr="fierce" pose={{ arms: KALI_ARMS }} /><Embers f={f} r={10} h={18} n={30} /></>, [0, 9.5, -36], [0, 9.5, 0], 44, 'linear-gradient(#2A1418 0%,#6A2A22 50%,#C8704A 100%)'),
  mk('भैरवनाथ', 'गोरखनाथ का शिष्य · नाथ योगी · कुंडल · रुद्राक्ष', (f) => <Character look={BHAIRAV} f={f} expr="angry" blink pose={{ arms: [{ sx: 40, sz: 30, el: 60 }, { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] }] }} />, [0, 9, -30], [0, 8.5, 0]),
  mk('भैरवनाथ · क्लोज़अप', 'घमंडी नज़र · जटा · दाढ़ी', (f) => <Character look={BHAIRAV} f={f} expr="angry" pose={{ arms: [{ sx: 40, sz: 30, el: 60 }, { sx: 12, sz: 30, el: 20 }] }} />, [0, 11.8, -12.5], [0, 11.3, 0], 40),
  mk('गुरु गोरखनाथ', 'युवा योगी · लंबे केश · लाल वस्त्र · कुंडल · रुद्राक्ष', (f) => <Character look={GORAKH} f={f} expr="calm" blink pose={{ arms: [BLESS, { sx: 10, sz: 12, el: 20 }] }} />, [0, 9, -28], [0, 8, 0]),
  mk('भक्त श्रीधर', 'गरीब वैष्णव ब्राह्मण · जनेऊ · तिलक', (f) => <Character look={SHRIDHAR} f={f} expr="smile" blink pose={{ arms: [{ sx: 35, sz: -16, sy: 25, el: 100 }, { sx: 35, sz: -16, sy: 25, el: 100 }] }} />, [0, 9, -28], [0, 8, 0]),
  mkSet('कटरा · प्रवेश द्वार', 'सफ़ेद शिखर · गुलाबी छतरियाँ · स्वागतम्', (f) => <KatraGate f={f} />, [0, 16, -88], [0, 20, 10], 54, SKY.dusk, ['#E8C8B0', 600, 3000]),
  mkSet('माता का भवन · दिन', 'त्रिकूट पर्वत पर सफ़ेद भवन', (f) => <BhawanSet f={f} />, [30, 190, -140], [0, 95, 430], 36, SKY.day, [SKY_FOG.day, 1500, 6000]),
  mkSet('माता का भवन · रात', 'रोशनी से जगमगाता भवन', (f) => <BhawanSet f={f} night />, [30, 190, -140], [0, 95, 430], 36, 'linear-gradient(#05070E 0%,#0E1428 60%,#1A1E30 100%)', ['#0E1220', 1500, 6000]),
  mkSet('अर्धकुंवारी · गर्भजून', 'सीढ़ियाँ · संकरी गुफा का मुँह', (f) => <GarbhJoon f={f} />, [1, 9, -20], [1, 1, 8], 48, '#2A2420', ['#2A2420', 60, 200]),
  mkSet('भैरव घाटी · भैरवनाथ मंदिर', 'काला पाषाण मुख · लाल चुनरी · त्रिशूल', (f) => <BhairavShrine f={f} />, [0, 8, -30], [0, 7.5, 0], 44, '#3A4050', ['#3A4050', 80, 300]),
];
export const VAISHNO_SHEET_N = LIST.length;
export const VaishnoSheet: React.FC = () => <AbsoluteFill>{LIST.map((C, i) => <Sequence key={i} from={i * 10} durationInFrames={10}><C /></Sequence>)}</AbsoluteFill>;
