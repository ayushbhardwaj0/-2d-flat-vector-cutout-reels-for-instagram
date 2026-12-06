// HD character sheet: Ganesha (with Mushak), Shani Dev (with crow), Devraj Indra (with vajra)
import React from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, GANESHA, SHANI, INDRA, ArmPose } from './toon/people';
import { Kailash } from './scenes.shiva-sheet';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Petals3D } from './toon/fx';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const lights = <><hemisphereLight args={['#FFFFFF', '#6A5A70', 1.35]} /><directionalLight position={[-60, 80, -100]} intensity={2.3} color="#FFF8F0" /><ambientLight intensity={0.4} /></>;
const mk = (t: string, sub: string, sky: string, fog: [string, number, number], body: (f: number) => React.ReactNode, cam: V3, look: V3, fov = 42): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={sky} fog={fog} overlay={<Label t={t} sub={sub} />}><CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{lights}{body(f)}</Scene3D>;
};
/** Mushak: grey mouse with pink ears, long tail, holding a laddoo */
const Mushak: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => <group position={at} scale={s} rotation={[0, rotY, 0]}>
  <mesh position={[0, 0.7, 0]} scale={[0.75, 0.6, 1.0]} material={toon('#8A8A96')}><sphereGeometry args={[1, 20, 14]} /></mesh>
  <mesh position={[0, 1.05, -0.85]} scale={[0.45, 0.42, 0.55]} material={toon('#8A8A96')}><sphereGeometry args={[1, 16, 12]} /></mesh>
  <mesh position={[0, 0.98, -1.38]} scale={0.09} material={toon('#E88A9A')}><sphereGeometry args={[1, 8, 6]} /></mesh>
  {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * 0.32, 1.45, -0.75]} scale={[0.22, 0.25, 0.06]} material={toon('#E8A0B0')}><sphereGeometry args={[1, 12, 8]} /></mesh>
    <mesh position={[sd * 0.18, 1.12, -1.2]} scale={0.06} material={toon('#111111')}><sphereGeometry args={[1, 8, 6]} /></mesh></group>)}
  <mesh position={[0.3, 0.75, -1.25]} scale={0.22} material={toon('#F2A020')}><sphereGeometry args={[1, 12, 10]} /></mesh>
  <mesh material={toon('#C88A90')}><tubeGeometry args={[new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.5, 0.9), new THREE.Vector3(0.4, 0.3, 1.6), new THREE.Vector3(1.0, 0.25, 1.9), new THREE.Vector3(1.4, 0.5, 2.2)]), 20, 0.05, 6]} /></mesh>
  <mesh position={[0, 0.85, 0.2]} scale={[0.6, 0.3, 0.55]} material={toon('#2A5AB8')}><sphereGeometry args={[1, 12, 8]} /></mesh>
</group>;
/** Kaka: black crow vahan */
const Crow: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => <group position={at} scale={s} rotation={[0, rotY, 0]}>
  <mesh position={[0, 1.6, 0]} scale={[0.8, 0.85, 1.25]} material={toon('#1A1A22')}><sphereGeometry args={[1, 20, 14]} /></mesh>
  <mesh position={[0, 2.5, -0.9]} scale={[0.5, 0.5, 0.55]} material={toon('#1A1A22')}><sphereGeometry args={[1, 16, 12]} /></mesh>
  <mesh position={[0, 2.45, -1.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.16, 0.6, 0.14]} material={toon('#2A2A30')}><coneGeometry args={[1, 1, 10]} /></mesh>
  {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * 0.25, 2.62, -1.28]} scale={0.07} material={toon('#E8C020')}><sphereGeometry args={[1, 8, 6]} /></mesh>
    <mesh position={[sd * 0.72, 1.7, 0.2]} rotation={[0.2, 0, sd * 0.25]} scale={[0.18, 0.75, 1.3]} material={toon('#22222C')}><sphereGeometry args={[1, 14, 10]} /></mesh>
    <mesh position={[sd * 0.25, 0.45, -0.1]} scale={[0.06, 0.6, 0.06]} material={toon('#3A3A40')}><cylinderGeometry args={[1, 1, 1, 6]} /></mesh></group>)}
  <mesh position={[0, 1.4, 1.25]} rotation={[0.6, 0, 0]} scale={[0.45, 0.08, 0.9]} material={toon('#1A1A22')}><boxGeometry /></mesh>
  <mesh position={[0, 2.15, -0.55]} scale={[0.55, 0.12, 0.3]} material={toon('#C99A3A')}><torusGeometry args={[1, 0.15, 8, 20]} /></mesh>
</group>;
/** soft white cloud floor of Swarg */
const CloudFloor: React.FC = () => <>{Array.from({ length: 40 }, (_, i) => { const a = i * 2.4, r = 4 + (i % 10) * 9; return <mesh key={i} position={[Math.cos(a) * r, -1.5 + (i % 3) * 0.4, Math.sin(a) * r + 10]} scale={[6 + (i % 4) * 2, 3, 5 + (i % 3) * 2]} material={toon('#FFFFFF')}><sphereGeometry args={[1, 16, 10]} /></mesh>; })}<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={toon('#F4F8FF')}><planeGeometry args={[800, 800]} /></mesh></>;
const Seat: React.FC<{ c?: string }> = ({ c = '#C81E2A' }) => <><mesh position={[0, 0.8, 0]} material={toon('#C99A3A')}><boxGeometry args={[9, 1.6, 6.5]} /></mesh><mesh position={[0, 1.75, 0]} material={toon(c)}><boxGeometry args={[8.4, 0.35, 6]} /></mesh></>;
const G_ARMS: ArmPose[] = [{ sx: 30, sz: 12, el: 75, item: 'modak' }, { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'padma' }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'parashu' }];
const S_ARMS: ArmPose[] = [{ sx: 18, sz: 18, el: 45 }, { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'gada', itemRot: [0, 0, -35] }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'shool' }];
const I_ARMS: ArmPose[] = [{ sx: 15, sz: 12, el: 30 }, { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'padma', itemRot: [0, 0, -30] }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'vajra' }];
const SKY_K = 'linear-gradient(#4A5260 0%,#7A8494 40%,#C8CED8 100%)';
const LIST: React.FC<SP>[] = [
  mk('श्री गणेश', 'गजमुख · टूटा दाँत · लंबोदर · पीतांबर · परशु, कमल, मोदक, अभय · मूषक', SKY_K, ['#C8CED8', 900, 4200], (f) => <><Kailash f={f} /><Seat /><Character look={GANESHA} f={f} at={[0, 1.95, 0]} expr="smile" blink pose={{ sit: 1, arms: G_ARMS }} /><Mushak at={[3.6, 0, -3.2]} s={0.9} rotY={-0.5} /></>, [0, 10, -30], [0, 8, 0], 44),
  mk('गणेश · क्लोज़अप', 'त्रिपुंड + लाल त्रिशूल तिलक · स्वर्ण मुकुट · कुंडल', SKY_K, ['#C8CED8', 900, 4200], (f) => <><Kailash f={f} /><Seat /><Character look={GANESHA} f={f} at={[0, 1.95, 0]} expr="smile" pose={{ sit: 1, arms: G_ARMS }} /></>, [0, 10.8, -13], [0, 10.5, 0], 44),
  mk('शनि देव', 'नील वर्ण · स्वर्ण मुकुट · नीले वस्त्र · त्रिशूल, गदा, अभय · काक वाहन', 'linear-gradient(#141830 0%,#2A3058 50%,#5A5A80 100%)', ['#2A3058', 300, 1400], (f) => <><Seat c="#1E2856" /><Character look={SHANI} f={f} at={[0, 1.95, 0]} expr="calm" blink pose={{ sit: 1, arms: S_ARMS }} /><Crow at={[-4.6, 0, -2.5]} s={1.0} rotY={0.5} /></>, [0, 10, -30], [0, 8, 0], 44),
  mk('शनि देव · क्लोज़अप', 'गंभीर दृष्टि · राजपूती मूँछ · त्रिपुंड', 'linear-gradient(#141830 0%,#2A3058 50%,#5A5A80 100%)', ['#2A3058', 300, 1400], (f) => <><Seat c="#1E2856" /><Character look={SHANI} f={f} at={[0, 1.95, 0]} expr="calm" pose={{ sit: 1, arms: S_ARMS }} /></>, [0, 10.4, -12], [0, 9.9, 0], 40),
  mk('शनि देव · बिना मूँछ', 'गंभीर दृष्टि · त्रिपुंड', 'linear-gradient(#141830 0%,#2A3058 50%,#5A5A80 100%)', ['#2A3058', 300, 1400], (f) => <><Seat c="#1E2856" /><Character look={{ ...SHANI, mustache: undefined }} f={f} at={[0, 1.95, 0]} expr="calm" pose={{ sit: 1, arms: S_ARMS }} /></>, [0, 10.4, -12], [0, 9.9, 0], 40),
  mk('देवराज इंद्र', 'स्वर्ण वर्ण · किरीट · पीत-लाल राजवस्त्र · वज्र, कमल · स्वर्गलोक', SKY.day, [SKY_FOG.day, 300, 1400], (f) => <><CloudFloor /><Clouds f={f} time="day" n={12} radius={200} height={30} /><Petals3D f={f} r={12} h={24} n={40} /><Character look={INDRA} f={f} expr="calm" blink pose={{ arms: I_ARMS }} /></>, [0, 10, -32], [0, 9, 0], 44),
  mk('इंद्र · क्लोज़अप', 'वज्र की नीली चमक · राजसी मुकुट', SKY.day, [SKY_FOG.day, 300, 1400], (f) => <><CloudFloor /><Clouds f={f} time="day" n={12} radius={200} height={30} /><Character look={INDRA} f={f} expr="smile" pose={{ arms: I_ARMS }} /></>, [0, 12.6, -13], [0, 12, 0], 42),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
