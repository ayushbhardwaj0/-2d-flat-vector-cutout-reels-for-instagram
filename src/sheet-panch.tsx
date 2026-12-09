// HD character sheet: Panchmukhi Hanuman (user reference picture, Dec 2026)
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, PANCHMUKHI, ArmPose } from './toon/people';
import { SKY, SKY_FOG, Clouds } from './toon/sky';

const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <><hemisphereLight args={['#FFFFFF', '#6A5A70', 1.35]} /><directionalLight position={[-60, 80, -100]} intensity={2.3} color="#FFF8F0" /><ambientLight intensity={0.4} /></>;
// ten arms, five on each side (even index = one side, odd = the other), from the main lower pair upward
export const PANCH_ARMS: ArmPose[] = [
  { sx: 8, sz: 14, el: 14, item: 'gadaH', itemRot: [90, 0, 0] }, { sx: 10, sz: 14, el: 18, item: 'bow' },
  { sx: 18, sz: 50, el: 40, item: 'pasha' }, { sx: 18, sz: 50, el: 40, item: 'padma' },
  { sx: 14, sz: 78, el: 34, item: 'shankh' }, { sx: 14, sz: 78, el: 34, item: 'sword' },
  { sx: 10, sz: 104, el: 30, item: 'gada' }, { sx: 10, sz: 104, el: 30, item: 'parashu' },
  { sx: 6, sz: 132, el: 22, item: 'trishul', itemRot: [180, 0, 20] }, { sx: 6, sz: 132, el: 22, item: 'bundle' },
];
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY.day} fog={[SKY_FOG.day, 900, 4200]} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}<Clouds f={f} time="day" radius={700} height={220} /><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#6AAE4E')}><planeGeometry args={[6000, 6000]} /></mesh>{body(f)}</Scene3D>;
};
const LIST: React.FC[] = [
  mk('पंचमुखी हनुमान', 'हनुमान · नरसिंह · हयग्रीव · गरुड़ · वराह · दस भुजाएँ', (f) => <Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} />, [0, 9.5, -38], [0, 8.8, 0], 44),
  mk('पाँचों मुख · क्लोज़अप', 'हर मुख पर स्वर्ण मुकुट', (f) => <Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} />, [0, 12.2, -25], [0, 11.6, 0], 44),
  mk('तिरछा दृश्य', '3/4 view', (f) => <Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} />, [-20, 10, -30], [0, 9, 0], 44),
  mk('क्रोध रूप', 'नरसिंह मुख गर्जना', (f) => <Character look={PANCHMUKHI} f={f} expr="angry" talk={0.7} pose={{ arms: PANCH_ARMS }} />, [0, 5, -30], [0, 10, 0], 48),
];
export const PANCH_SHEET_N = LIST.length;
export const PanchSheet: React.FC = () => <AbsoluteFill>{LIST.map((C, i) => <Sequence key={i} from={i * 10} durationInFrames={10}><C /></Sequence>)}</AbsoluteFill>;
