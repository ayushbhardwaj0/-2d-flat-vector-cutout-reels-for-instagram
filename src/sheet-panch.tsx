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
  // even = screen-right (bow, lotus, sword, axe, mountain), odd = screen-left (big gada down, shield, shankh, raised gada, trishul)
  { sx: 10, sz: 16, el: 22, item: 'bow' }, { sx: 4, sz: 18, el: 8, item: 'gadaH', itemRot: [180, 0, 0] },
  { sx: 18, sz: 48, el: 40, item: 'padma' }, { sx: 18, sz: 48, el: 40, item: 'dhal' },
  { sx: 14, sz: 76, el: 34, item: 'sword' }, { sx: 14, sz: 76, el: 34, item: 'shankh' },
  { sx: 10, sz: 102, el: 30, item: 'parashu' }, { sx: 10, sz: 102, el: 30, item: 'gada' },
  { sx: 6, sz: 130, el: 26, item: 'parvat' }, { sx: 6, sz: 130, el: 22, item: 'trishul', itemRot: [180, 0, 20] },
];
const Garlands: React.FC = () => <group position={[0, 0, 10]}>
  <mesh position={[0, 16, 8]} material={toon('#E8D2A8')}><boxGeometry args={[60, 36, 1]} /></mesh>
  <mesh position={[0, 14, 7.4]} material={toon('#C8A070')}><boxGeometry args={[22, 26, 0.4]} /></mesh>
  <mesh position={[0, 27, 7.3]} material={toon('#C8A070', { side: 2 })}><circleGeometry args={[11, 32, 0, Math.PI]} /></mesh>
  {[-14, 14].map((x) => <mesh key={x} position={[x, 14, 6]} material={toon('#D8BC90')}><boxGeometry args={[3, 30, 3]} /></mesh>)}
  <mesh position={[0, 0.5, -10]} material={toon('#8A6A4A')}><boxGeometry args={[9, 1, 7]} /></mesh>
  {Array.from({ length: 9 }, (_, j) => Array.from({ length: 18 }, (_, i) => { const x = -16 + j * 4, y = 31 - i * 1.3; return <mesh key={j + '-' + i} position={[x, y, 0]} material={toon(i % 3 === 2 ? '#F2C020' : '#F08A1E')}><sphereGeometry args={[0.55, 10, 8]} /></mesh>; }))}
  {Array.from({ length: 30 }, (_, i) => { const a = i / 29 * Math.PI; return <mesh key={'sw' + i} position={[-17 + i * 34 / 29, 31 - Math.sin(a) * 3, -0.5]} material={toon(i % 2 ? '#F2C020' : '#F08A1E')}><sphereGeometry args={[0.6, 10, 8]} /></mesh>; })}
</group>;
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY.day} fog={[SKY_FOG.day, 900, 4200]} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}<Clouds f={f} time="day" radius={700} height={220} /><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#6AAE4E')}><planeGeometry args={[6000, 6000]} /></mesh>{body(f)}<Garlands /></Scene3D>;
};
const LIST: React.FC[] = [
  mk('पंचमुखी हनुमान', 'हनुमान · नरसिंह · हयग्रीव · गरुड़ · वराह · दस भुजाएँ', (f) => <group position={[0, 1, 0]}><Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} /></group>, [0, 9.5, -38], [0, 8.8, 0], 44),
  mk('पाँचों मुख · क्लोज़अप', 'हर मुख पर स्वर्ण मुकुट', (f) => <Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} />, [0, 12.2, -25], [0, 11.6, 0], 44),
  mk('तिरछा दृश्य', '3/4 view', (f) => <Character look={PANCHMUKHI} f={f} expr="calm" pose={{ arms: PANCH_ARMS }} />, [-20, 10, -30], [0, 9, 0], 44),
  mk('क्रोध रूप', 'नरसिंह मुख गर्जना', (f) => <Character look={PANCHMUKHI} f={f} expr="angry" talk={0.7} pose={{ arms: PANCH_ARMS }} />, [0, 5, -30], [0, 10, 0], 48),
];
export const PANCH_SHEET_N = LIST.length;
export const PanchSheet: React.FC = () => <AbsoluteFill>{LIST.map((C, i) => <Sequence key={i} from={i * 10} durationInFrames={10}><C /></Sequence>)}</AbsoluteFill>;
