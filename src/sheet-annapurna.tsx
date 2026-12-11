// HD character sheet for "महादेव भूखे हैं" (Annapurna): Shiva, Parvati, Shiva as bhikshu, the veiled goddess (back view),
// Maa Annapurna on her golden throne, Annapurna feeding Shiva, hungry villagers, hungry devas.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, SHIVA, PARVATI, ANNAPURNA, INDRA, DEVA, ArmPose, TRI_HOLD } from './toon/people';
import { MAN, WOMAN } from './toon/shani-sets';
import { Throne } from './toon/vidura';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { HimPeaks } from './toon/himsnow';
import { Embers } from './toon/fx';

const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={30} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = (warm = false) => <>
  <hemisphereLight args={[warm ? '#FFE2B8' : '#DCE6FF', '#5A4A3A', 1.1]} />
  <directionalLight position={[-50, 70, -70]} intensity={2.6} color={warm ? '#FFD8A0' : '#FFF0DC'} castShadow />
  <directionalLight position={[40, 30, 60]} intensity={1.3} color={warm ? '#FFC880' : '#BFD4FF'} />
  <directionalLight position={[30, 10, -40]} intensity={0.5} color="#FFD8B0" />
  <ambientLight intensity={0.28} />
</>;
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const DOWN: ArmPose = { sx: 8, sz: 12, el: 14 };
const BOWL_OUT: ArmPose = { sx: 48, sz: -4, sy: 0, el: 62, item: 'bhiksha' };
const POT: ArmPose = { sx: 26, sz: 18, el: 78, item: 'annapot' };
const LADLE: ArmPose = { sx: 40, sz: 16, sy: -10, el: 84, item: 'ladle' };
const LADLE_SERVE: ArmPose = { sx: 52, sz: -8, sy: 10, el: 48, item: 'ladle' };
const PRAY: ArmPose = { sx: 35, sz: -16, sy: 25, el: 100 };

const Kailash: React.FC<{ f: number }> = ({ f }) => <><Clouds f={f} time="day" radius={700} height={220} /><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#EEF2F8')}><planeGeometry args={[6000, 6000]} /></mesh><HimPeaks dist={900} spread={1.4} /></>;
const Famine: React.FC = () => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#B8865A')}><planeGeometry args={[6000, 6000]} /></mesh>
  {Array.from({ length: 40 }).map((_, i) => { const a = i * 2.4, r = 14 + (i * 7) % 60; return <mesh key={i} position={[Math.sin(a) * r, 0.03, 10 + Math.cos(a) * r]} rotation={[-Math.PI / 2, 0, a]} material={toon('#6A4222')}><planeGeometry args={[0.25, 6 + (i % 5) * 2]} /></mesh>; })}
  {[[-14, 26], [16, 30], [-24, 40], [26, 44]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><mesh position={[0, 4, 0]} material={toon('#4A3020')}><cylinderGeometry args={[0.35, 0.6, 8, 6]} /></mesh>{[-1, 1].map((d) => <mesh key={d} position={[d * 1.4, 7.4, 0]} rotation={[0, 0, d * -0.8]} material={toon('#4A3020')}><cylinderGeometry args={[0.15, 0.25, 4, 5]} /></mesh>)}</group>)}
</>;
const Kitchen: React.FC<{ f: number }> = ({ f }) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#C8A27A')}><planeGeometry args={[400, 400]} /></mesh>
  <mesh position={[0, 12, 22]} material={toon('#E8D2A8')}><boxGeometry args={[80, 24, 2]} /></mesh>
  {[-16, 0, 16].map((x, i) => <group key={i} position={[x, 0, 14]}>
    <mesh position={[0, 1, 0]} material={toon('#7A3A1A')}><cylinderGeometry args={[3.4, 3.8, 2, 10]} /></mesh>
    <mesh position={[0, 3.2, 0]} material={toon('#B07A1A')}><sphereGeometry args={[3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <mesh position={[0, 0.8, -3.6]} material={toon('#FF8A1A', { emissive: '#FF6A00', ei: 0.9 })}><coneGeometry args={[1.1, 2.2 + Math.sin(f / 3 + i) * 0.3, 6]} /></mesh>
    {[0, 1, 2].map((k) => <mesh key={k} position={[Math.sin(f / 12 + k * 2) * 0.6, 7 + k * 2.2 + ((f * 0.08 + k) % 2), 0]} material={toon('#FFFFFF')}><sphereGeometry args={[0.9 + k * 0.3, 10, 8]} /></mesh>)}
  </group>)}
</>;
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42, sky = SKY.day, fog: [string, number, number] = [SKY_FOG.day, 900, 4200], warm = false): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights(warm)}{body(f)}</Scene3D>;
};
const DUSTY = 'linear-gradient(#C8925A 0%,#E2B07A 50%,#F2D2A2 100%)', DUSTY_FOG: [string, number, number] = ['#E2B686', 120, 900];
const GOLDEN = 'linear-gradient(#5A2A10 0%,#B8661E 50%,#F2C060 100%)', GOLDEN_FOG: [string, number, number] = ['#C8803A', 120, 700];

const LIST: React.FC[] = [
  mk('महादेव (कैलाश)', 'नीलकंठ · जटा · चंद्र · त्रिशूल-डमरू · "भोजन भी माया है"', (f) => <><Kailash f={f} /><Character look={SHIVA} f={f} expr="calm" blink pose={{ arms: [TRI_HOLD, BLESS] }} /></>, [0, 9, -30], [0, 8.5, 0]),
  mk('माता पार्वती (रूठी हुई)', '"अगर अन्न माया है, तो मैं भी माया हूँ"', (f) => <><Kailash f={f} /><Character look={PARVATI} f={f} expr="sad" blink pose={{ arms: [DOWN, DOWN], headTurn: -0.25 }} /></>, [0, 8.6, -26], [0, 8, 0]),
  mk('भिक्षु रूप महादेव', 'भूखे, थके · हाथ में ख़ाली भिक्षापात्र · अकाल', (f) => <><Famine /><Character look={SHIVA} f={f} expr="sad" blink pose={{ arms: [DOWN, BOWL_OUT], headTilt: 0.12 }} /></>, [3, 8.6, -24], [0, 8, 0], 42, DUSTY, DUSTY_FOG),
  mk('महादेव · क्लोज़अप', 'पहला फ़्रेम: "भिक्षां देहि! महादेव भूखे हैं!"', (f) => <><Famine /><Character look={SHIVA} f={f} expr="anguish" pose={{ arms: [DOWN, BOWL_OUT], headTilt: 0.12 }} talk={0.3} /></>, [1.2, 11, -10.5], [0.3, 10.6, 0], 40, DUSTY, DUSTY_FOG),
  mk('रहस्यमयी देवी (चेहरा छुपा)', 'काशी की रसोई · पीछे से · सुनहरी आभा', (f) => <><Kitchen f={f} /><Character look={{ ...ANNAPURNA(), halo: undefined }} f={f} at={[0, 0, 6]} rotY={Math.PI * 0.82} pose={{ arms: [LADLE, POT] }} /><pointLight position={[0, 12, 12]} intensity={60} color="#FFD27A" distance={40} /><Embers f={f} r={10} h={14} n={18} /></>, [-6, 9, -16], [0, 9, 6], 44, GOLDEN, GOLDEN_FOG, true),
  mk('माँ अन्नपूर्णा', 'सोने के सिंहासन पर · सोने का अन्नपात्र और कलछी · लाल बनारसी साड़ी', (f) => <><Kitchen f={f} /><group position={[0, 0, 4]}><Throne h={2.4} seat="#B8141E" step={['#E8C890', '#D8B478']} /></group><Character look={ANNAPURNA()} f={f} at={[0, 2.4 + 3.2, 4]} expr="smile" blink pose={{ arms: [LADLE, POT], bench: 'devi', benchH: 0 }} /></>, [0, 13, -34], [0, 11, 4], 44, GOLDEN, GOLDEN_FOG, true),
  mk('अन्नपूर्णा · भिक्षा', 'माँ अपने हाथों से महादेव को भोजन देती हैं', (f) => <><Kitchen f={f} /><Character look={ANNAPURNA()} f={f} at={[4.2, 0, 1]} rotY={-0.5} expr="smile" pose={{ arms: [LADLE_SERVE, POT] }} /><Character look={SHIVA} f={f} at={[-4.2, 0, 1]} rotY={0.5} expr="calm" pose={{ arms: [DOWN, BOWL_OUT] }} /></>, [0, 9.5, -30], [0, 8, 0], 44, GOLDEN, GOLDEN_FOG, true),
  mk('भूखे लोग (अकाल)', 'सूखी धरती · खाली हाथ · हाथ जोड़कर प्रार्थना', (f) => <><Famine />{([[-6, MAN('#8A6A4A')], [0, WOMAN('#8A3A2A', '#6A5A3A')], [6, MAN('#6A5A4A', '#B87A50', false)]] as [number, any][]).map(([x, L], i) => <Character key={i} look={L} f={f + i * 9} at={[x, 0, 0]} expr="sad" blink pose={{ arms: [PRAY, PRAY] }} />)}</>, [0, 8, -30], [0, 7, 0], 44, DUSTY, DUSTY_FOG),
  mk('भूखे देवता', 'इंद्र और देवगण · स्वर्ग में भी अन्न नहीं', (f) => <><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#F4F6FA')}><planeGeometry args={[6000, 6000]} /></mesh><Clouds f={f} time="day" radius={260} height={20} /><Character look={INDRA} f={f} at={[-4, 0, 0]} expr="sad" blink pose={{ arms: [PRAY, PRAY] }} /><Character look={DEVA('#E8A020')} f={f + 7} at={[4, 0, 1]} expr="sad" blink pose={{ arms: [PRAY, PRAY] }} /></>, [0, 9, -30], [0, 8, 0], 44, 'linear-gradient(#8AA6D8 0%,#C8D8F0 60%,#F2EEE6 100%)'),
];
export const ANNA_SHEET_N = LIST.length;
export const AnnapurnaSheet: React.FC = () => <AbsoluteFill>{LIST.map((C, i) => <Sequence key={i} from={i * 10} durationInFrames={10}><C /></Sequence>)}</AbsoluteFill>;
