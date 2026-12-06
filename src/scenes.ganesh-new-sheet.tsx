// HD character sheet: Ganesha (with Mushak), Shani Dev (with crow), Devraj Indra (with vajra)
import React from 'react';
import * as THREE from 'three';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3, toon } from './toon/kit3d';
import { Character, GANESHA, SHANI, INDRA, ArmPose, PARVATI, VISHNU, SHIVA } from './toon/people';
import { BALAK, BALAK_GAJA, BABY_ARMS, Garuda, GarudaBird, Elephant3D, RiverBank, LightOrb } from './toon/ganesh';
import { Simhasan } from './scenes.shivparvati-throne';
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
const BH = 4.4;
const PARV = (f: number, baby: React.ReactNode) => <><Kailash f={f} /><Simhasan h={BH} w={10} />
  <Character look={PARVATI} f={f} at={[0, BH + 0.95, 0.1]} expr="smile" pose={{ bench: 'devi', benchH: BH + 0.95, arms: [{ sx: 50, sz: 8, el: 70 }, { sx: 50, sz: 8, el: 70 }] }} />{baby}</>;
const V_ARMS: ArmPose[] = [{ sx: 30, sz: 10, el: 50, item: 'padma' }, { sx: 30, sz: 25, sy: -30, el: 110 }, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }];
const SH_ARMS: ArmPose[] = [{ sx: 12, sz: 30, el: 20 }, { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] }];
const LIST: React.FC<SP>[] = [
  mk('महादेव · मौन', 'कैलाश पर शांत खड़े · उत्सव शोक में बदला', SKY_K, ['#C8CED8', 900, 4200], (f) => <><Kailash f={f} /><Character look={SHIVA} f={f} at={[0, 0, 0]} expr="sad" pose={{ arms: SH_ARMS }} /></>, [0, 9, -30], [0, 7.5, 0], 44),
  mk('बाल गणेश · माता की गोद', 'पुण्यक व्रत का फल · कैलाश पर उत्सव', SKY_K, ['#C8CED8', 900, 4200], (f) => PARV(f, <Character look={BALAK} f={f} at={[0.3, BH + 1.6, -2.4]} s={0.55} expr="smile" pose={{ sit: 1, arms: BABY_ARMS }} />), [0, 12, -30], [0, 9, 0], 44),
  mk('बाल गणेश · क्लोज़अप', 'मानव मुख वाला दिव्य बालक', SKY_K, ['#C8CED8', 900, 4200], (f) => PARV(f, <Character look={BALAK} f={f} at={[0.3, BH + 1.6, -2.4]} s={0.55} expr="smile" pose={{ sit: 1, arms: BABY_ARMS }} />), [0, 11.5, -16], [0, 10.5, 0], 40),
  mk('गरुड़ पर भगवान विष्णु', 'गरुड़ की पीठ पर विराजमान · चील जैसे विशाल पंख', 'linear-gradient(#E89A3A 0%,#F2C070 45%,#F8E2B0 100%)', ['#F8E2B0', 300, 1400], (f) => <GarudaBird f={f} at={[0, 0, 0]} rotY={-0.6} rider={<Character look={VISHNU} f={f} at={[0, 0, 0]} s={0.6} rotY={0.35} expr="smile" pose={{ sit: 1, arms: V_ARMS }} />} />, [0, 6, -30], [0, 4.5, 0], 44),
  mk('गरुड़ · क्लोज़अप', 'गरुड़ मुख · नमस्कार मुद्रा', 'linear-gradient(#E89A3A 0%,#F2C070 45%,#F8E2B0 100%)', ['#F8E2B0', 300, 1400], (f) => <GarudaBird f={f} at={[0, 0, 0]} rotY={-0.35} flap={0.4} />, [-5, 5, -22], [0, 2.5, -2], 40),
  mk('पुष्पभद्रा नदी · युवा हाथी', 'उत्तर की ओर सिर करके सोया', 'linear-gradient(#E8A070 0%,#F0C8A0 50%,#F4E0C8 100%)', ['#F4E0C8', 300, 1400], (f) => <><RiverBank f={f} /><Elephant3D f={f} at={[0, 0, 0]} rotY={1.25} s={1.1} /></>, [9, 8, -34], [-2, 3, 0], 44),
  mk('गजमुख बाल गणेश', 'विष्णु ने जोड़ा हाथी का सिर · नया जीवन', SKY_K, ['#C8CED8', 900, 4200], (f) => PARV(f, <><Character look={BALAK_GAJA} f={f} at={[0.3, BH + 1.6, -2.4]} s={0.55} expr="smile" pose={{ sit: 1, arms: BABY_ARMS }} /><LightOrb at={[4, 15, -2]} s={0.5} f={f} /></>), [0, 11.5, -17], [0, 10.5, 0], 40),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
