// HD character sheet: Hanuman ji (3D toon) — full, close-up, lifting the mountain
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, HANUMAN, ArmPose } from './toon/people';
import { SKY, SKY_FOG, Clouds } from './toon/sky';

const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <><hemisphereLight args={['#FFFFFF', '#6A5A70', 1.35]} /><directionalLight position={[-60, 80, -100]} intensity={2.3} color="#FFF8F0" /><ambientLight intensity={0.4} /></>;
const GADA_ARMS: ArmPose[] = [{ sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 35, sz: 40, el: 110, item: 'gadaH', itemRot: [0, 0, 40] }];
const GADA_LOW: ArmPose[] = [{ sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 10, sz: 12, el: 15, item: 'gadaH', itemRot: [90, 0, 0] }];
const LIFT_ARMS: ArmPose[] = [{ sx: 0, sz: 168, el: 8 }, { sx: 0, sz: 168, el: 8 }];
const Rock: React.FC<{ at: V3 }> = ({ at }) => <group position={at}>
  <mesh scale={[7, 4.5, 6]} material={toon('#8A7A6A', { flat: true })}><dodecahedronGeometry args={[1, 1]} /></mesh>
  <mesh position={[1, 3.5, 0]} scale={[4, 3.5, 4]} material={toon('#7A6A5A', { flat: true })}><dodecahedronGeometry args={[1, 1]} /></mesh>
  {[[-3, 4, 0], [2, 6, 1], [4, 3, -2], [-1, 6.5, -1]].map((p, i) => <mesh key={i} position={p as V3} scale={[1.2, 2.2, 1.2]} material={toon('#3E8A3A', { flat: true })}><coneGeometry args={[1, 1, 7]} /></mesh>)}
</group>;
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42): React.FC => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY.day} fog={[SKY_FOG.day, 900, 4200]} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}<Clouds f={f} time="day" radius={700} height={220} /><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#6AAE4E')}><planeGeometry args={[6000, 6000]} /></mesh>{body(f)}</Scene3D>;
};
const LIST: React.FC[] = [
  mk('हनुमान जी', 'वानर मुख · स्वर्ण मुकुट · लाल धोती · जनेऊ · स्वर्ण गदा · लंबी पूँछ', (f) => <Character look={HANUMAN} f={f} expr="smile" blink pose={{ arms: GADA_ARMS }} />, [0, 9, -34], [0, 8, 0], 44),
  mk('हनुमान जी · क्लोज़अप', 'सिंदूरी वानर मुख · राम भक्त तिलक', (f) => <Character look={HANUMAN} f={f} expr="smile" pose={{ arms: GADA_LOW }} />, [0, 12.2, -13], [0, 11.6, 0], 42),
  mk('हनुमान जी · पीछे से', 'पूँछ का रूप', (f) => <Character look={HANUMAN} f={f} expr="calm" pose={{ arms: GADA_ARMS }} />, [-24, 10, 22], [0, 8, 0], 44),
  mk('पहाड़ उठाते हुए', 'स्क्रिप्ट 1 का दृश्य', (f) => <><Character look={HANUMAN} f={f} expr="angry" pose={{ arms: LIFT_ARMS }} /><group scale={1.3}><Rock at={[0, 14.6, 0]} /></group></>, [0, 14, -52], [0, 16, 0], 46),
];
export const HANUMAN_SHEET_N = LIST.length;
export const HanumanSheet: React.FC = () => <AbsoluteFill>{LIST.map((C, i) => <Sequence key={i} from={i * 10} durationInFrames={10}><C /></Sequence>)}</AbsoluteFill>;
