// गणेश का सिर शिव ने नहीं, शनि की दृष्टि ने काटा था! — 3D toon reel (177.2 s), Brahma Vaivarta Purana · Ganapati Khanda.
// Puran-Paper house style: frontal climax cold-open, cut every ~2.5-3 s, moving camera, name / place / source pills, storm on the curse,
// golden Goloka sky for the flying head (shown reverently as a ball of light, never gore), sky-dives, petals, end card.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive, V3 } from './toon/kit3d';
import { Character, SHIVA, PARVATI, SHANI, INDRA, VISHNU, BRAHMA, BRAHMA_ARMS, GANESHA, ArmPose, Expr, Look, GASP } from './toon/people';
import { BALAK, BALAK_GAJA, BABY_ARMS, NamaskarArms, FlyingHead, Goloka, Garuda, Elephant3D, RiverBank, LightOrb, Festival } from './toon/ganesh';
import { Simhasan } from './scenes.shivparvati-throne';
import { Kailash } from './scenes.shiva-sheet';
import { LotusSeat, Hamsa, Crowd } from './toon/lok';
import { StormSky, Rain, Lightning } from './toon/storm';
import { GodRay } from './toon/coast';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds, SunGlow } from './toon/sky';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';

type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const sh = (f: number, dur: number, a: Shot, b: Shot) => shotPath(f, [[0, a], [dur, b]]);
const shk = (s: Shot, f: number, at: number, amp = 0.7): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });
const lights = <><hemisphereLight args={['#FFFFFF', '#8A7A70', 1.35]} /><directionalLight position={[-60, 90, -80]} intensity={2.4} color="#FFF4E0" castShadow /><ambientLight intensity={0.4} /></>;
const lightsDark = <><hemisphereLight args={['#C8C8FF', '#3A3048', 1.0]} /><directionalLight position={[-60, 90, -80]} intensity={1.6} color="#E0D8FF" /><ambientLight intensity={0.35} /></>;

const SKY_K = 'linear-gradient(#5E8CC8 0%,#9CC0E8 45%,#E4EEF8 100%)';
const FOG_K: [string, number, number] = ['#E4EEF8', 900, 4200];
const SKY_STORM = 'linear-gradient(#2A1E2E 0%,#5A3A3A 45%,#9A6A50 100%)';
const FOG_ST: [string, number, number] = ['#6A4A44', 400, 2600];
const SKY_GOLD = 'linear-gradient(#E88A2A 0%,#F2C070 45%,#FCE8B8 100%)';
const FOG_G: [string, number, number] = ['#FCE8B8', 300, 1600];
const SKY_DUSK = 'linear-gradient(#E8906A 0%,#F2BE90 50%,#F6DEC0 100%)';
const FOG_DU: [string, number, number] = ['#F6DEC0', 300, 1400];

/* overlays */
const Pill: React.FC<{ text: string; f: number; at?: number; y?: number }> = ({ text, f, at = 3, y = 252 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.2 + 36;
  return <g transform={`translate(22,${y - (1 - k) * 10})`} opacity={k}><rect x={3} y={4} width={w} height={30} rx={15} fill="#1A0C04" opacity={0.4} /><rect width={w} height={30} rx={15} fill="#FBF7EE" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={16} fill="#2A1808">{text}</text></g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF8E8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))), pointerEvents: 'none' }} />;
const fx = (...els: React.ReactNode[]) => <>{els}</>;

/* poses */
const BH = 4.4;
const ST: ArmPose[] = [{ sz: 8, el: 12 }, { sz: 8, el: 12 }];
const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
const TRI_UP: ArmPose = { sx: 30, sz: 50, sy: -30, el: 110, item: 'trishul', itemRot: [0, 0, -10] };
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const HOLD: ArmPose[] = [{ sx: 50, sz: 8, el: 70 }, { sx: 50, sz: 8, el: 70 }];
const PRAY: ArmPose[] = [{ sx: 35, sz: -16, sy: 25, el: 100 }, { sx: 35, sz: -16, sy: 25, el: 100 }];
/** Shani Dev with TWO arms (user): left hand in abhaya, right hand holding the plain trishul upright like a staff, foot on the ground (same grip as Shiva's approved trishul) */
const S_ARMS: ArmPose[] = [BLESS, { sx: 12, sz: 30, el: 20, item: 'shool', itemRot: [180, 0, 26] }];
const S_BOW: ArmPose[] = PRAY;
const V_ARMS: ArmPose[] = [{ sx: 30, sz: 25, sy: -30, el: 110, item: 'padma', itemRot: [0, 0, 10] }, BLESS, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }];
const V_TALK: ArmPose[] = [{ sx: 30, sz: 25, sy: -30, el: 110, item: 'padma', itemRot: [0, 0, 10] }, { sx: 45, sz: 20, el: 50 }, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }];
const I_ARMS: ArmPose[] = [{ sx: 15, sz: 12, el: 30 }, BLESS, { sx: 30, sz: 50, sy: -30, el: 110, item: 'padma', itemRot: [0, 0, -30] }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'vajra' }];
const G_ARMS: ArmPose[] = [{ sx: 30, sz: 12, el: 75, item: 'modak' }, BLESS, { sx: 30, sz: 50, sy: -30, el: 110, item: 'padma' }, { sx: 30, sz: 50, sy: -30, el: 110, item: 'parashu' }];

/* actors */
const Parvati: React.FC<{ f: number; t: number; expr?: Expr; arms?: ArmPose[]; lean?: number; tilt?: number; tears?: number; talk?: boolean }> = ({ f, t, expr = 'smile', arms = HOLD, lean = 0, tilt = 0, tears = 0, talk }) =>
  <Character look={PARVATI} f={f} at={[0, BH + 0.95, 0.1]} expr={expr} talk={talk ? mouth('parvati', t) : 0} blink={blinkAt(f + 9)} tears={tears} pose={{ bench: 'devi', benchH: BH + 0.95, arms, lean, headTilt: tilt }} />;
const BABY_AT: V3 = [0.3, BH + 1.6, -2.4];
const Baby: React.FC<{ f: number; gaja?: boolean; hide?: boolean; blink?: boolean }> = ({ f, gaja, hide, blink }) => hide ? null :
  <Character look={gaja ? BALAK_GAJA : BALAK} f={f} at={BABY_AT} s={0.55} expr="smile" blink={blink ?? blinkAt(f + 40)} pose={{ sit: 1, arms: BABY_ARMS }} />;
const SHANI_AT: V3 = [13, 0, -6];
const Shani: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[]; tilt?: number; turn?: number; look2?: number; talk?: boolean; blink?: boolean }> = ({ f, t, at = SHANI_AT, rotY = 0.55, expr = 'sad', arms = S_ARMS, tilt = 0, turn = 0, look2 = 0, talk, blink }) =>
  <group position={at} rotation={[0, rotY, 0]}><Character look={SHANI} f={f} expr={expr} look2={look2} talk={talk ? mouth('shani', t) : 0} blink={blink ?? blinkAt(f + 23)} pose={{ arms: arms === S_BOW ? [] : arms, headTilt: tilt, headTurn: turn }} />
    {arms === S_BOW && <NamaskarArms skin={SHANI.skin} skinD={SHANI.skinD} b={SHANI.build ?? 1} />}</group>;
const Crow: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => <group position={at} scale={s} rotation={[0, rotY, 0]}>
  <mesh position={[0, 1.6, 0]} scale={[0.8, 0.85, 1.25]}><sphereGeometry args={[1, 20, 14]} /><meshToonMaterial color="#1A1A22" /></mesh>
  <mesh position={[0, 2.5, -0.9]} scale={[0.5, 0.5, 0.55]}><sphereGeometry args={[1, 16, 12]} /><meshToonMaterial color="#1A1A22" /></mesh>
  <mesh position={[0, 2.45, -1.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.16, 0.6, 0.14]}><coneGeometry args={[1, 1, 10]} /><meshToonMaterial color="#2A2A30" /></mesh>
  {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * 0.25, 2.62, -1.28]} scale={0.07}><sphereGeometry args={[1, 8, 6]} /><meshToonMaterial color="#E8C020" /></mesh>
    <mesh position={[sd * 0.72, 1.7, 0.2]} rotation={[0.2, 0, sd * 0.25]} scale={[0.18, 0.75, 1.3]}><sphereGeometry args={[1, 14, 10]} /><meshToonMaterial color="#22222C" /></mesh>
    <mesh position={[sd * 0.25, 0.45, -0.1]} scale={[0.06, 0.6, 0.06]}><cylinderGeometry args={[1, 1, 1, 6]} /><meshToonMaterial color="#3A3A40" /></mesh></group>)}
  <mesh position={[0, 1.4, 1.25]} rotation={[0.6, 0, 0]} scale={[0.45, 0.08, 0.9]}><boxGeometry /><meshToonMaterial color="#1A1A22" /></mesh>
</group>;
const VISHNU_AT: V3 = [-10, 0, -7], BRAHMA_AT: V3 = [-19, 0, -1], INDRA_AT: V3 = [-14, 0, 6], SHIVA_AT: V3 = [8, 0, 6];
const Vishnu: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; talk?: boolean; arms?: ArmPose[]; walk?: number }> = ({ f, t, at = VISHNU_AT, rotY = -0.45, expr = 'smile', talk, arms = V_ARMS, walk = 0 }) =>
  <Character look={VISHNU} f={f} at={at} rotY={rotY} expr={expr} talk={talk ? mouth('vishnu', t) : 0} blink={blinkAt(f + 31)} pose={{ arms: talk ? V_TALK : arms, walk }} />;
const Brahma: React.FC<{ f: number; at?: V3; rotY?: number }> = ({ f, at = BRAHMA_AT, rotY = -0.6 }) => <group position={at} rotation={[0, rotY, 0]}>
  <LotusSeat at={[0, 0, 0]} s={1.0} kind="pink" /><Character look={BRAHMA} f={f} at={[0, 2.0, 0]} s={0.85} expr="smile" blink={blinkAt(f + 5)} pose={{ sit: 1, arms: BRAHMA_ARMS }} /><Hamsa at={[-4, 0, -2]} s={0.6} rotY={0.5} f={f} /></group>;
const Indra: React.FC<{ f: number; at?: V3; rotY?: number; expr?: Expr; walk?: number }> = ({ f, at = INDRA_AT, rotY = -0.7, expr = 'smile', walk = 0 }) =>
  <Character look={INDRA} f={f} at={at} rotY={rotY} expr={expr} blink={blinkAt(f + 13)} pose={{ arms: I_ARMS, walk }} />;
const Shiva: React.FC<{ f: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[] }> = ({ f, at = SHIVA_AT, rotY = 0.25, expr = 'calm', arms = [BLESS, TRI] }) =>
  <Character look={SHIVA} f={f} at={at} rotY={rotY} expr={expr} blink={blinkAt(f + 47)} pose={{ arms }} />;
/** palm-leaf scripture on a carved stand, glowing */
const Pothi: React.FC<{ f: number; at?: V3; s?: number }> = ({ f, at = [0, 0, 0], s = 1 }) => <group position={at} scale={s}>
  <mesh position={[0, 1.8, 0]}><cylinderGeometry args={[0.5, 0.8, 3.6, 10]} /><meshToonMaterial color="#7A4A22" /></mesh>
  <mesh position={[0, 3.8, 0]} rotation={[-0.5, 0, 0]}><boxGeometry args={[6, 0.25, 2.6]} /><meshToonMaterial color="#9A6A32" /></mesh>
  {[-1, 1].map((sd) => <group key={sd} position={[sd * 1.45, 4.05, -0.1]} rotation={[-0.5, 0, sd * -0.12]}>{Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[0, i * 0.05, 0]}><boxGeometry args={[2.7, 0.04, 2.1]} /><meshToonMaterial color={i % 2 ? '#E8D29A' : '#F0DCA8'} /></mesh>)}
    {[0.5, 0.1, -0.3, -0.7].map((z) => <mesh key={z} position={[0, 0.3, z]}><boxGeometry args={[2.2, 0.02, 0.06]} /><meshToonMaterial color="#6A3A1A" /></mesh>)}</group>)}
  <LightOrb at={[0, 5.4, -0.6]} s={0.35 + Math.sin(f / 6) * 0.03} f={f} />
</group>;
/** Kailash festival set: mountains, snow ground, throne, toran garlands */
const KailashSet: React.FC<{ f: number; festive?: boolean }> = ({ f, festive = true }) => <>
  <Kailash f={f} /><Simhasan h={BH} w={10} />{festive && <Festival f={f} at={[0, 0, 4]} w={34} />}
</>;
const Gods: React.FC<{ f: number; t: number; scared?: boolean }> = ({ f, t, scared }) => {
  const tr = scared ? Math.sin(f * 1.7) * 0.06 : 0;
  return <><Brahma f={f} at={[BRAHMA_AT[0] + tr, 0, BRAHMA_AT[2]]} /><Vishnu f={f} t={t} at={[VISHNU_AT[0] + tr, 0, VISHNU_AT[2]]} expr={scared ? 'sad' : 'smile'} /><Indra f={f} at={[INDRA_AT[0] - tr, 0, INDRA_AT[2]]} expr={scared ? 'shock' : 'smile'} /></>;
};

/* scene factory */
type Body = (f: number, dur: number, t: number) => { cam: Shot; body: React.ReactNode; over?: React.ReactNode; post?: React.ReactNode; sky?: string; fog?: [string, number, number]; dark?: boolean };
const SC = (fn: Body): React.FC<SP> => ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / FPS, d = Math.max(1, Math.round(dur * FPS));
  const r = fn(f, d, t);
  return <AbsoluteFill><Scene3D sky={r.sky ?? SKY_K} fog={r.fog ?? FOG_K} overlay={r.over}><CamRig shot={r.cam} />{r.dark ? lightsDark : lights}{r.body}</Scene3D>{r.post}</AbsoluteFill>;
};
const stormSet = (f: number) => <><StormSky f={f} centre={[0, 20, 60]} mood="dark" /><Rain f={f} r={40} h={50} n={160} color="#C8C8E0" /></>;

/* ---------------- SCENES ---------------- */
// 1 · 0-1.5 cold open: Shani's eyes, front ECU, storm, impact
const S1 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: shk(sh(f, d, { pos: [0.3, 10.4, -11], look: [0, 11.2, 0], fov: 34 }, { pos: [0.1, 10.4, -9.8], look: [0, 11.2, 0], fov: 33 }), f, 4, 0.4),
  body: <><Kailash f={f} />{stormSet(f)}<Shani f={f} t={t} at={[0, 0, 0]} rotY={0} expr="angry" look2={-0.6} /><Embers f={f} centre={[0, 0, 0]} r={14} h={20} n={30} color="#9AA8FF" /></>,
  over: <Impact f={f} at={3} x={270} y={330} color="#C8D0FF" /> }));
// 2 · 1.5-3.08 his glance falls on the child in the mother's lap (OTS from behind Shani)
const S2 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [17, 13.5, -24], look: [0, 8.5, -1], fov: 38 }, { pos: [15.5, 13, -22], look: [0, 8.8, -1], fov: 36 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Shani f={f} t={t} at={[9, 0, -9]} rotY={0.9} expr="sad" look2={-0.5} /></> }));
// 3 · 3.08-4.26 the child, white flash at the end
const S3 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0.5, 9.6, -12], look: [0.3, 8.6, -2], fov: 34 }, { pos: [0.4, 9.3, -10], look: [0.3, 8.6, -2], fov: 32 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} expr="smile" /><Baby f={f} /></>,
  post: <Flash f={f} a={d - 8} b={d + 6} /> }));
// 4 · 4.26-6.44 the head, as a ball of light, shoots up into a stormy sky
const S4 = SC((f, d, t) => { const k = Math.min(1, f / d); return { sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [0, 10, -26], look: [0, 12, 0], fov: 48 }, { pos: [0, 14, -24], look: [0, 30, 0], fov: 52 }),
  body: <><Kailash f={f} />{stormSet(f)}<Simhasan h={BH} w={10} /><Parvati f={f} t={t} expr="shock" arms={[GASP, HOLD[1]]} /><Baby f={f} hide /><FlyingHead f={f} at={[0.3, 9.2 + k * 30, -2.4 - k * 6]} s={0.75} spin={k * 2} />
    <Lightning f={f} from={[-30, 80, 60]} to={[-18, 10, 40]} at={18} len={10} /></>,
  over: <Impact f={f} at={20} x={270} y={300} />, post: <Flash f={f} a={-2} b={8} /> }; });
// 5 · 6.44-8.38 "everyone knows Mahadev..." Shiva in anger, trishul raised
const S5 = SC((f, d) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [2, 9, -24], look: [0, 10, 0], fov: 42 }, { pos: [1, 10, -19], look: [0, 10.5, 0], fov: 40 }),
  body: <><Kailash f={f} /><StormSky f={f} centre={[0, 20, 60]} mood="krodh" /><Shiva f={f} at={[0, 0, 0]} rotY={0} expr="angry" arms={[{ sx: 20, sz: 20, el: 30 }, TRI_UP]} /><Embers f={f} r={16} h={22} /></> }));
// 6 · 8.38-10.68 low angle on the raised trishul, lightning
const S6 = SC((f, d) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: shk(sh(f, d, { pos: [-3, 3, -12], look: [1.5, 15, 0], fov: 50 }, { pos: [-2.5, 4, -10], look: [1.5, 16, 0], fov: 48 }), f, 25, 0.5),
  body: <><Kailash f={f} /><StormSky f={f} centre={[0, 20, 60]} mood="krodh" /><Shiva f={f} at={[0, 0, 0]} rotY={0} expr="angry" arms={[{ sx: 20, sz: 20, el: 30 }, TRI_UP]} />
    <Lightning f={f} from={[18, 90, 70]} to={[6, 20, 40]} at={24} len={10} /></> }));
// 7 · 11.38-13.8 "but one Purana says something else": glowing scripture
const S7 = SC((f, d) => ({ sky: 'linear-gradient(#2A2040 0%,#5A4A78 50%,#9A88B8 100%)', fog: ['#5A4A78', 100, 600], dark: true,
  cam: sh(f, d, { pos: [0, 7, -12], look: [0, 4, 0], fov: 40 }, { pos: [0, 6, -8.5], look: [0, 4.2, 0], fov: 38 }),
  body: <><Pothi f={f} /><Embers f={f} r={8} h={10} n={24} color="#E8D0FF" /></> }));
// 8 · 13.8-15.52 "क्यों?" quiet wide of Kailash
const S8 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0, 30, -90], look: [0, 18, 40], fov: 44 }, { pos: [0, 26, -80], look: [0, 16, 40], fov: 42 }),
  body: <><KailashSet f={f} /><Clouds f={f} time="day" n={10} radius={260} height={90} /><Parvati f={f} t={t} /><Baby f={f} /></> }));
// 9 · 15.52-20.04 sky-dive onto the birth festival, devas of three worlds
const S9 = SC((f, d, t) => ({ cam: camSkyDive(f, d, [0, 9, -1], { startH: 140, startR: 220, endR: 30, endH: 13, turns: 0.45 }),
  body: <><KailashSet f={f} /><Clouds f={f} time="day" n={14} radius={220} height={80} /><Parvati f={f} t={t} /><Baby f={f} /><Gods f={f} t={t} /><Shiva f={f} /><Petals3D f={f} r={22} h={26} n={50} /></>,
  over: <Pill text="तीनों लोकों के देवता" f={f} at={60} /> }));
// 10 · 20.04-23.4 mother Jagadamba with the child
const S10 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-3, 11.5, -17], look: [0, 10, 0], fov: 38 }, { pos: [-1, 11.2, -14.5], look: [0, 10, 0], fov: 36 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Petals3D f={f} r={10} h={18} n={30} /><GodRay at={[0, 0, 2]} f={f} k={0.6} /></>,
  over: <NameTag f={f} text="जगदंबा पार्वती" x={300} y={260} at={8} /> }));
// 11 · 23.4-26.03 one deva won't look: Shani, head bowed
const S11 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [3, 11, -32], look: [11, 9, -5], fov: 38 }, { pos: [5, 11, -29], look: [11.5, 9.5, -5], fov: 36 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Shani f={f} t={t} tilt={22} turn={20} blink /></> }));
// 12 · 26.03-27.52 close: eyes down, turning away
const S12 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [8, 10.6, -17], look: [12.6, 10.9, -5.5], fov: 34 }, { pos: [8.6, 10.6, -16], look: [12.8, 10.9, -5.5], fov: 33 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} tilt={24} turn={25 + f * 0.2} blink /></> }));
// 13 · 27.52-29.66 "आखिर क्यों?" wide with Shani apart
const S13 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-2, 22, -50], look: [3, 8, 0], fov: 44 }, { pos: [0, 20, -46], look: [3, 8, 0], fov: 42 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Gods f={f} t={t} /><Shani f={f} t={t} tilt={22} turn={20} blink /><Shiva f={f} /></> }));
// 14 · 29.66-32.19 "answer soon": through the clouds
const S14 = SC((f, d) => ({ cam: sh(f, d, { pos: [-40, 50, -160], look: [0, 220, 1200], fov: 50 }, { pos: [-20, 45, -130], look: [0, 210, 1200], fov: 48 }),
  body: <><Kailash f={f} /><Clouds f={f} time="day" n={10} radius={300} height={140} centre={[0, 0, 400]} /></> }));
// 15 · 32.19-33.92 drone over the festival on Kailash
const S15 = SC((f, d, t) => { const a = f / d * 0.6; return { cam: { pos: [Math.sin(a) * 30, 46 - f / d * 6, -34 + Math.cos(a) * 2], look: [0, 4, 0], fov: 46 },
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Gods f={f} t={t} /><Shiva f={f} /><Petals3D f={f} r={26} h={30} n={60} /></>,
  over: <Pill text="कैलाश" f={f} at={6} /> }; });
// 16 · 33.92-36.32 Punyak vrat: mother on the throne, god-ray
const S16 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [6, 9, -24], look: [0, 8.5, 0], fov: 40 }, { pos: [3, 9.5, -20], look: [0, 9, 0], fov: 38 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><GodRay at={[0, 0, 1]} f={f} k={0.8} /><Petals3D f={f} r={10} h={18} n={30} /></>,
  over: <Pill text="पुण्यक व्रत का फल" f={f} at={6} /> }));
// 17 · 36.32-39.2 the divine child, close
const S17 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0.4, 9.2, -10.5], look: [0.3, 8.4, -2], fov: 34 }, { pos: [0.3, 9.0, -9], look: [0.3, 8.4, -2], fov: 32 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Petals3D f={f} r={6} h={14} n={24} /></>,
  over: <NameTag f={f} text="बाल गणेश" x={200} y={270} at={10} /> }));
// 18-20 · Brahma, Vishnu, Indra arrive (1 s each)
const S18 = SC((f, d) => ({ cam: sh(f, d, { pos: [BRAHMA_AT[0] + 4, 10, BRAHMA_AT[2] - 14], look: [BRAHMA_AT[0], 7.5, BRAHMA_AT[2]], fov: 38 }, { pos: [BRAHMA_AT[0] + 3.5, 9.8, BRAHMA_AT[2] - 12.5], look: [BRAHMA_AT[0], 7.5, BRAHMA_AT[2]], fov: 36 }),
  body: <><KailashSet f={f} /><Brahma f={f} /><Petals3D f={f} centre={BRAHMA_AT} r={8} h={16} n={20} /></>, over: <NameTag f={f} text="ब्रह्मा" x={310} y={270} at={2} /> }));
const S19 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [VISHNU_AT[0] + 5, 11, VISHNU_AT[2] - 13], look: [VISHNU_AT[0], 9.8, VISHNU_AT[2]], fov: 38 }, { pos: [VISHNU_AT[0] + 4.5, 10.8, VISHNU_AT[2] - 11.5], look: [VISHNU_AT[0], 9.8, VISHNU_AT[2]], fov: 36 }),
  body: <><KailashSet f={f} /><Vishnu f={f} t={t} at={[VISHNU_AT[0] + 1.2 - f * 0.04, 0, VISHNU_AT[2] + 3 - f * 0.1]} rotY={-0.4} walk={1} /></>, over: <NameTag f={f} text="विष्णु" x={310} y={270} at={2} /> }));
const S20 = SC((f, d) => ({ cam: sh(f, d, { pos: [INDRA_AT[0] + 5, 11.5, INDRA_AT[2] - 13], look: [INDRA_AT[0], 10.5, INDRA_AT[2]], fov: 38 }, { pos: [INDRA_AT[0] + 4.5, 11.3, INDRA_AT[2] - 11.5], look: [INDRA_AT[0], 10.5, INDRA_AT[2]], fov: 36 }),
  body: <><KailashSet f={f} /><Indra f={f} at={[INDRA_AT[0] + 1.2 - f * 0.04, 0, INDRA_AT[2] + 3 - f * 0.1]} rotY={-0.4} walk={1} /></>, over: <NameTag f={f} text="देवराज इंद्र" x={300} y={270} at={2} /> }));
// 21 · 42.44-45.54 all bless the child (from behind the devas)
const S21 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-24, 14, 2], look: [0, 8.5, -1], fov: 40 }, { pos: [-21, 13, -2], look: [0, 8.5, -1], fov: 38 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Gods f={f} t={t} /><Petals3D f={f} r={14} h={20} n={50} /></> }));
// 22 · 45.54-49.08 one deva apart, head bowed (wide over the gods to Shani)
const S22 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-6, 12, -30], look: [10, 8, -5], fov: 40 }, { pos: [-2, 11.5, -27], look: [11, 8.5, -5], fov: 38 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Gods f={f} t={t} /><Shani f={f} t={t} tilt={22} turn={20} blink /><Crow at={[SHANI_AT[0] + 3.5, 0, SHANI_AT[2] + 1]} s={0.9} rotY={0.6} /></> }));
// 23 · 49.08-51.44 Shani close, eyes down, silent
const S23 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [9, 10.8, -18], look: [12.8, 10.9, -6], fov: 34 }, { pos: [9.5, 10.8, -17], look: [12.8, 10.9, -6], fov: 33 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} tilt={18} turn={10} blink /></> }));
// 24 · 51.44-53.78 Surya-putra Shanidev: low-angle hero with the crow
const S24 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [SHANI_AT[0] - 5, 4, SHANI_AT[2] - 16], look: [SHANI_AT[0], 9, SHANI_AT[2]], fov: 44 }, { pos: [SHANI_AT[0] - 4, 5, SHANI_AT[2] - 14], look: [SHANI_AT[0], 9.5, SHANI_AT[2]], fov: 42 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} rotY={0.3} expr="calm" /><Crow at={[SHANI_AT[0] + 3.5, 0, SHANI_AT[2] + 1]} s={0.9} rotY={0.6} /><SunGlow at={[60, 120, 400]} time="day" size={50} /></>,
  over: <NameTag f={f} text="सूर्य पुत्र शनिदेव" x={180} y={260} at={4} /> }));
// 25 · 53.78-57.28 Parvati asks (talks)
const S25 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-1.5, 13.6, -13], look: [0, 10.9, 0], fov: 34 }, { pos: [-1, 13.4, -12], look: [0, 10.9, 0], fov: 33 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} talk expr="calm" /><Baby f={f} /></> }));
// 26 · 57.28-59.94 OTS over Parvati to Shani
const S26 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-5, 14, -2], look: [12, 9.5, -6], fov: 40 }, { pos: [-4, 13.8, -3], look: [12.5, 9.8, -6], fov: 38 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} talk expr="calm" /><Baby f={f} /><Shani f={f} t={t} tilt={20} turn={15} blink /></> }));
// 27 · 59.94-62.86 "Mata, forgive me" — Shani, hands joined
const S27 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [8, 10.5, -18], look: [12.8, 9.5, -6], fov: 36 }, { pos: [9, 10.5, -16], look: [12.8, 9.8, -6], fov: 34 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} talk arms={S_BOW} tilt={10} /></> }));
// 28 · 62.86-65.78 "my wife cursed me": close, darker light
const S28 = SC((f, d, t) => ({ sky: 'linear-gradient(#3A4A70 0%,#6A7AA0 50%,#B8C0D8 100%)', fog: ['#8A94B0', 400, 2600], dark: true,
  cam: sh(f, d, { pos: [9.6, 10.8, -16.5], look: [13, 11, -6], fov: 32 }, { pos: [10, 10.8, -15.5], look: [13, 11, -6], fov: 31 }),
  body: <><KailashSet f={f} festive={false} /><Shani f={f} t={t} talk arms={S_BOW} tilt={8} /></> }));
// 29 · 65.78-69.18 "whoever I look at directly": eyes ECU
const S29 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [11.6, 10.6, -10.5], look: [13, 10.5, -6], fov: 26 }, { pos: [11.9, 10.6, -9.8], look: [13, 10.5, -6], fov: 24 }),
  body: <><Kailash f={f} />{stormSet(f)}<Shani f={f} t={t} talk expr="angry" /></> }));
// 30 · 69.18-72.27 "...will come to harm": storm + lightning
const S30 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: shk(sh(f, d, { pos: [6, 6, -24], look: [13, 11, -6], fov: 44 }, { pos: [7, 7, -21], look: [13, 11, -6], fov: 42 }), f, 45, 0.6),
  body: <><Kailash f={f} />{stormSet(f)}<Shani f={f} t={t} talk expr="angry" rotY={0.3} /><Crow at={[SHANI_AT[0] + 3.5, 0, SHANI_AT[2] + 1]} s={0.9} rotY={0.6} />
    <Lightning f={f} from={[30, 90, 60]} to={[18, 10, 30]} at={44} len={10} /></>, over: <Impact f={f} at={45} x={330} y={330} color="#C8D0FF" /> }));
// 31-33 · Parvati: "this child is part of the Lord... look and bless"
const S31 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [2, 11.5, -16], look: [0, 10, 0], fov: 36 }, { pos: [1, 11.3, -14], look: [0, 10, 0], fov: 35 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} talk expr="smile" /><Baby f={f} /><GodRay at={[0, 0, 1]} f={f} k={0.5} /></> }));
const S32 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0.6, 13.4, -12], look: [0, 11.0, 0], fov: 32 }, { pos: [0.4, 13.3, -11.2], look: [0, 11.0, 0], fov: 31 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} talk expr="calm" /><Baby f={f} /></> }));
const S33 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [5, 13, -38], look: [5.5, 8.5, -3], fov: 46 }, { pos: [5, 12.5, -35], look: [5.5, 8.5, -3], fov: 44 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} talk expr="smile" arms={[HOLD[0], { sx: 45, sz: 30, el: 20 }]} /><Baby f={f} /><Shani f={f} t={t} tilt={18} turn={10} blink /></> }));
// 34 · 80.87-83.94 fearful side-glance from the corner of the eye
const S34 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [10.4, 11, -12.5], look: [13, 10.5, -6], fov: 28 }, { pos: [10.8, 11, -11.8], look: [13, 10.5, -6], fov: 27 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} expr="sad" tilt={12} turn={10} look2={interpolate(f, [10, 40], [0, -0.9], cl)} /></> }));
// 35 · 83.94-87.39 OTS from Shani to the child, slow push
const S35 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [15.5, 12.2, -10], look: [0.3, 8.5, -2.4], fov: 30 }, { pos: [14.5, 12, -9.5], look: [0.3, 8.6, -2.4], fov: 24 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} /><Baby f={f} /><Shani f={f} t={t} expr="sad" look2={-0.9} /></> }));
// 36 · 87.39-90.88 the instant: flash, impact, storm breaks
const S36 = SC((f, d, t) => ({ sky: f < 20 ? SKY_K : SKY_STORM, fog: f < 20 ? FOG_K : FOG_ST, dark: f >= 20,
  cam: shk(sh(f, d, { pos: [0.5, 10, -16], look: [0.3, 8.8, -2], fov: 36 }, { pos: [0.5, 11, -20], look: [0.3, 10, -2], fov: 40 }), f, 22, 0.8),
  body: <><KailashSet f={f} />{f >= 20 && stormSet(f)}<Parvati f={f} t={t} expr={f < 20 ? 'smile' : 'shock'} /><Baby f={f} hide={f >= 20} />{f >= 20 && <FlyingHead f={f} at={[0.3, 9.2 + (f - 20) * 0.22, -2.4 - (f - 20) * 0.05]} s={0.6} spin={(f - 20) * 0.05} />}</>,
  over: <Impact f={f} at={20} x={270} y={360} />, post: <Flash f={f} a={14} b={30} /> }));
// 37 · 90.88-93.48 the head flies up through golden clouds (tracking beside it)
const S37 = SC((f, d) => { const k = f / d; return { sky: SKY_GOLD, fog: FOG_G,
  cam: { pos: [-4, 54.5 + k * 28, -10 + k * 8], look: [0, 54 + k * 28, 4 + k * 8], fov: 44 },
  body: <><Clouds f={f} time="sunset" n={22} radius={120} height={40} centre={[0, 40, 20]} /><FlyingHead f={f} at={[0, 54 + k * 28, 4 + k * 8]} s={1.1} spin={-0.3 + k * 0.6} /><SunGlow at={[0, 180, 300]} time="sunset" size={90} /></> }; });
// 37b · 93.48-95.22 straight to Goloka: the head comes down gently onto a lotus in the golden realm
const S37b = SC((f, d) => { const k = Math.min(1, f / (d - 8)); return { sky: 'linear-gradient(#F6B04A 0%,#FAD890 45%,#FFF4DC 100%)', fog: ['#FFF0D0', 200, 900],
  cam: sh(f, d, { pos: [0, 14, -30], look: [0, 13, 4], fov: 46 }, { pos: [0, 8, -20], look: [0, 3.5, 2], fov: 42 }),
  body: <><Goloka f={f} /><GodRay at={[0, 0, 2]} f={f} k={0.35} /><FlyingHead f={f} at={[0, 17 - k * 14, 4 - k * 2]} s={1.0} spin={(1 - k) * 0.5} /><Petals3D f={f} r={14} h={22} n={40} /></>,
  over: <Pill text="गोलोक" f={f} at={4} /> }; });
// 38 · 95.22-96.82 "मेरा पुत्र!"
const S38 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: shk(sh(f, d, { pos: [0.4, 11.5, -12], look: [0, 10.8, 0], fov: 32 }, { pos: [0.3, 11.5, -10.5], look: [0, 10.8, 0], fov: 30 }), f, 3, 0.4),
  body: <><Kailash f={f} />{stormSet(f)}<Simhasan h={BH} w={10} /><Parvati f={f} t={t} talk expr="shock" arms={[GASP, { sx: 60, sz: 25, el: 10 }]} tears={0.6} /></> }));
// 39 · 96.82-100.1 she faints (karuna)
const S39 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [6, 12, -18], look: [0, 9, 0], fov: 38 }, { pos: [5, 11, -16], look: [0, 8, 0], fov: 36 }),
  body: <><Kailash f={f} />{stormSet(f)}<Simhasan h={BH} w={10} /><Parvati f={f} t={t} expr="anguish" tears={1} lean={-interpolate(f, [10, 50], [0, 28], cl)} tilt={interpolate(f, [10, 50], [0, -25], cl)} arms={[{ sz: 20, el: 10 }, { sz: 20, el: 10 }]} /></> }));
// 40 · 100.1-103.61 festival turns to grief: wide, storm over Kailash
const S40 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [0, 34, -70], look: [0, 10, 0], fov: 44 }, { pos: [0, 28, -60], look: [0, 10, 0], fov: 42 }),
  body: <><Kailash f={f} />{stormSet(f)}<KailashSet f={f} /><Parvati f={f} t={t} expr="anguish" tears={1} lean={-28} tilt={-25} arms={[{ sz: 20, el: 10 }, { sz: 20, el: 10 }]} /><Gods f={f} t={t} scared /><Shiva f={f} expr="sad" /><Shani f={f} t={t} tilt={25} turn={20} blink /></> }));
// 41 · 103.61-105.33 Mahadev silent
const S41 = SC((f, d) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: sh(f, d, { pos: [SHIVA_AT[0] - 2, 11.5, SHIVA_AT[2] - 14], look: [SHIVA_AT[0], 10, SHIVA_AT[2]], fov: 36 }, { pos: [SHIVA_AT[0] - 1.5, 11.3, SHIVA_AT[2] - 12.5], look: [SHIVA_AT[0], 10, SHIVA_AT[2]], fov: 34 }),
  body: <><Kailash f={f} />{stormSet(f)}<Shiva f={f} expr="sad" arms={[{ sz: 8, el: 12 }, TRI]} /></> }));
// 42 · 105.33-107.5 the devas tremble
const S42 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_ST, dark: true,
  cam: shk(sh(f, d, { pos: [-6, 11, -24], look: [-14, 8, -2], fov: 40 }, { pos: [-7, 11, -21], look: [-14, 8, -2], fov: 38 }), f, 10, 0.3),
  body: <><Kailash f={f} />{stormSet(f)}<Gods f={f} t={t} scared /></> }));
// 43 · 107.5-110.19 Vishnu mounts Garuda and rises
const S43 = SC((f, d, t) => { const k = Math.min(1, f / d); return { sky: SKY_K, fog: FOG_K,
  cam: sh(f, d, { pos: [0, 12, -64], look: [0, 12, 0], fov: 46 }, { pos: [0, 18, -60], look: [0, 18, 0], fov: 46 }),
  body: <><Kailash f={f} /><Clouds f={f} time="day" n={14} radius={220} height={60} /><Garuda f={f} at={[0, 2 + k * 10, 0]} pitch={-0.35} rider={<Character look={VISHNU} f={f} at={[0, 0, 0]} s={0.75} expr="calm" pose={{ sit: 1, arms: V_ARMS }} />} /></>,
  over: <NameTag f={f} text="गरुड़" x={330} y={300} at={10} /> }; });
// 44 · 110.19-112.4 flying north through the clouds (tracking)
const S44 = SC((f, d) => ({ sky: SKY.day, fog: [SKY_FOG.day, 300, 1400],
  cam: sh(f, d, { pos: [-30, 70, -40], look: [0, 60, 0], fov: 46 }, { pos: [-24, 66, -46], look: [0, 60, 0], fov: 46 }),
  body: <><Clouds f={f} time="day" n={24} radius={160} height={50} centre={[0, 30, 0]} /><Garuda f={f} at={[0, 55, 0]} rotY={0.5} pitch={-0.7} rider={<Character look={VISHNU} f={f} at={[0, 0, 0]} s={0.75} expr="calm" pose={{ sit: 1, arms: V_ARMS }} />} /></>,
  over: <Pill text="उत्तर दिशा" f={f} at={6} /> }));
// 45 · 112.4-114.32 Pushpabhadra river, drone at dusk
const S45 = SC((f, d) => ({ sky: SKY_DUSK, fog: FOG_DU,
  cam: sh(f, d, { pos: [20, 40, -70], look: [-10, 0, 0], fov: 46 }, { pos: [16, 30, -56], look: [-6, 0, 0], fov: 44 }),
  body: <><RiverBank f={f} /><Elephant3D f={f} at={[0, 0, 0]} rotY={1.25} s={1.1} /><SunGlow at={[-200, 60, 400]} time="sunset" size={70} /></>,
  over: <Pill text="पुष्पभद्रा नदी" f={f} at={4} /> }));
// 46 · 114.32-117.98 the young elephant asleep, head to the north
const S46 = SC((f, d) => ({ sky: SKY_DUSK, fog: FOG_DU,
  cam: sh(f, d, { pos: [9, 8, -34], look: [-2, 3, 0], fov: 44 }, { pos: [7, 7, -28], look: [-2, 3, 0], fov: 42 }),
  body: <><RiverBank f={f} /><Elephant3D f={f} at={[0, 0, 0]} rotY={1.25} s={1.1} /></>,
  over: <Pill text="उत्तर की ओर सिर" f={f} at={8} /> }));
// 47 · 117.98-121.25 Vishnu: "this head is right for the child"
const S47 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DU,
  cam: sh(f, d, { pos: [-2, 11, -36], look: [-4, 7.5, -3], fov: 44 }, { pos: [-2, 10.5, -33], look: [-4, 7.8, -3], fov: 42 }),
  body: <><RiverBank f={f} /><Elephant3D f={f} at={[0, 0, 0]} rotY={1.25} s={1.1} /><Vishnu f={f} t={t} at={[-7 - Math.max(0, 40 - f) * 0.05, 0, -6 - Math.max(0, 40 - f) * 0.08]} rotY={0.5} expr="calm" talk={f >= 15} walk={f < 40 ? 1 : 0} /></> }));
// 48 · 121.25-123.03 Sudarshan flies (flash cut, no gore)
const S48 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DU,
  cam: sh(f, d, { pos: [-2, 11, -34], look: [-4, 8.5, -3], fov: 44 }, { pos: [-1, 10.5, -32], look: [-2, 7, 0], fov: 46 }),
  body: <><RiverBank f={f} /><Elephant3D f={f} at={[0, 0, 0]} rotY={1.25} s={1.1} /><Vishnu f={f} t={t} at={[-7, 0, -6]} rotY={0.5} expr="calm" arms={[V_ARMS[0], BLESS, V_ARMS[2], { sx: 90, sz: 30, el: 0 }]} /><LightOrb at={[-5 + f * 0.12, 12 - f * 0.12, -5 + f * 0.1]} s={0.6} f={f} /></>,
  post: <Flash f={f} a={d - 10} b={d + 4} c="#FFF2C0" /> }));
// 49 · 123.03-125.48 back to Kailash carrying the gaja-mukh (golden glow)
const S49 = SC((f, d) => ({ sky: SKY.day, fog: [SKY_FOG.day, 300, 1400],
  cam: sh(f, d, { pos: [20, 64, -50], look: [0, 60, 0], fov: 46 }, { pos: [14, 62, -56], look: [0, 58, 0], fov: 46 }),
  body: <><Clouds f={f} time="day" n={24} radius={160} height={50} centre={[0, 30, 0]} /><Garuda f={f} at={[0, 55, 0]} rotY={-0.4} pitch={-0.7} rider={<><Character look={VISHNU} f={f} at={[0, 0, 0]} s={0.75} expr="calm" pose={{ sit: 1, arms: V_ARMS }} /><LightOrb at={[3, 5, -2]} s={0.7} f={f} /></>} /></> }));
// 50 · 125.48-128.49 Vishnu joins the head: golden light on the child
const S50 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-8, 12, -22], look: [0, 8.5, -2], fov: 38 }, { pos: [-6, 11.5, -19], look: [0, 8.5, -2], fov: 36 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} expr="sad" tears={0.5} /><Baby f={f} hide={f < 45} gaja={f >= 45} blink /><Vishnu f={f} t={t} at={[-6, 0, -6]} rotY={-0.6} expr="calm" arms={[V_ARMS[0], { sx: 70, sz: 35, el: 10 }, V_ARMS[2], V_ARMS[3]]} />
    <LightOrb at={[0.3, 9.5, -2.4]} s={interpolate(f, [0, 40, 60], [0.5, 1.1, 0.01], cl)} f={f} /><GodRay at={[0.3, 0, -2]} f={f} k={0.9} /></>,
  post: <Flash f={f} a={38} b={54} c="#FFF2C0" /> }));
// 51 · 128.49-132.15 the child opens his eyes
const S51 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0.4, 9.6, -11], look: [0.3, 8.8, -2.4], fov: 32 }, { pos: [0.3, 9.4, -9.5], look: [0.3, 8.8, -2.4], fov: 30 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} expr="smile" /><Baby f={f} gaja blink={f < 40} /><Petals3D f={f} r={6} h={14} n={36} /></> }));
// 52 · 132.15-135.59 "यही था जवाब": golden wide with god-rays
const S52 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 14, -30], look: [0, 9, 0], fov: 42 }, { pos: [0, 12.5, -24], look: [0, 9, 0], fov: 40 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} expr="smile" /><Baby f={f} gaja /><GodRay at={[0, 0, 1]} f={f} k={1} /><Petals3D f={f} r={12} h={20} n={40} /></> }));
// 53 · 135.59-138.22 "Shani's sight separated it" — Shani bows, hands joined
const S53 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [8, 10.5, -18], look: [12.8, 9.5, -6], fov: 36 }, { pos: [9, 10.5, -16], look: [12.8, 9.8, -6], fov: 34 }),
  body: <><KailashSet f={f} /><Shani f={f} t={t} arms={S_BOW} tilt={18} expr="sad" blink /><Crow at={[SHANI_AT[0] + 3.5, 0, SHANI_AT[2] + 1]} s={0.9} rotY={0.6} /></> }));
// 54 · 138.22-141.96 Vishnu gave new life — blessing
const S54 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [VISHNU_AT[0] + 4, 11, VISHNU_AT[2] - 13], look: [VISHNU_AT[0], 10, VISHNU_AT[2]], fov: 38 }, { pos: [VISHNU_AT[0] + 3.5, 10.8, VISHNU_AT[2] - 11.5], look: [VISHNU_AT[0], 10, VISHNU_AT[2]], fov: 36 }),
  body: <><KailashSet f={f} /><Vishnu f={f} t={t} /><Petals3D f={f} centre={VISHNU_AT} r={8} h={16} n={24} /></> }));
// 55 · 141.96-146.5 Vishnu's boon: first worship for this child (all devas)
const S55 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-14, 15, -34], look: [-2, 8.5, -2], fov: 42 }, { pos: [-11, 14, -30], look: [-2, 8.5, -2], fov: 40 }),
  body: <><KailashSet f={f} /><Parvati f={f} t={t} expr="smile" /><Baby f={f} gaja /><Brahma f={f} /><Vishnu f={f} t={t} talk /><Indra f={f} /><Shiva f={f} expr="smile" /><Petals3D f={f} r={22} h={26} n={50} /></> }));
// 56 · 146.5-151.95 source: Brahma Vaivarta Purana, Ganapati Khanda
const S56 = SC((f, d) => ({ sky: 'linear-gradient(#5A3A20 0%,#A8784A 50%,#E8C890 100%)', fog: ['#A8784A', 100, 600],
  cam: sh(f, d, { pos: [0, 7.5, -12], look: [0, 4.2, 0], fov: 40 }, { pos: [0, 6.2, -8], look: [0, 4.2, 0], fov: 38 }),
  body: <><Pothi f={f} /><Embers f={f} r={8} h={10} n={24} color="#FFE0A0" /></>,
  over: <Pill text="ब्रह्मवैवर्त पुराण • गणपति खंड" f={f} at={6} /> }));
// 57 · 151.95-158.65 today: every puja begins with Shri Ganeshaya Namah
const S57 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 22, -46], look: [0, 9, 0], fov: 44 }, { pos: [0, 18, -34], look: [0, 9.5, 0], fov: 42 }),
  body: <><KailashSet f={f} festive /><Character look={GANESHA} f={f} at={[0, BH, 0]} expr="smile" blink={blinkAt(f)} pose={{ sit: 1, arms: G_ARMS }} /><Crowd f={f} at={[0, 0, -26]} rows={2} cols={10} gap={4} speed={0} /><GodRay at={[0, 0, 0]} f={f} k={0.8} /><Petals3D f={f} r={16} h={22} n={40} /></>,
  over: <Pill text="हर पूजा · हर विवाह · हर शुभ काम" f={f} at={8} /> }));
// 58 · 158.65-165.7 Ganesha close, blessing (share line)
const S58 = SC((f, d) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 12.5, -20], look: [0, 11, 0], fov: 40 }, { pos: [0, 12.2, -17], look: [0, 11, 0], fov: 38 }),
  body: <><KailashSet f={f} /><Character look={GANESHA} f={f} at={[0, BH, 0]} expr="smile" blink={blinkAt(f)} pose={{ sit: 1, arms: G_ARMS }} /><Petals3D f={f} r={10} h={18} n={36} /></> }));
// 59 · 165.7-177.2 end card: follow + Ganpati Bappa Morya
const S59 = SC((f, d) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 13, -30], look: [0, 10, 0], fov: 42 }, { pos: [0, 12.5, -26], look: [0, 10, 0], fov: 40 }),
  body: <><KailashSet f={f} /><Character look={GANESHA} f={f} at={[0, BH, 0]} expr="smile" blink={blinkAt(f)} pose={{ sit: 1, arms: G_ARMS }} /><GodRay at={[0, 0, 0]} f={f} k={0.8} /><Petals3D f={f} r={14} h={22} n={50} /></>,
  over: <g transform="translate(0,150)"><FollowPill f={f} at={140} /></g> }));

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 1.5, C: S1 }, { s: 1.5, e: 3.08, C: S2 }, { s: 3.08, e: 4.26, C: S3 }, { s: 4.26, e: 6.44, C: S4 },
  { s: 6.44, e: 8.38, C: S5 }, { s: 8.38, e: 11.38, C: S6 }, { s: 11.38, e: 13.8, C: S7 }, { s: 13.8, e: 15.52, C: S8 },
  { s: 15.52, e: 20.04, C: S9 }, { s: 20.04, e: 23.4, C: S10 }, { s: 23.4, e: 26.03, C: S11 }, { s: 26.03, e: 27.52, C: S12 },
  { s: 27.52, e: 29.66, C: S13 }, { s: 29.66, e: 32.19, C: S14 }, { s: 32.19, e: 33.92, C: S15 }, { s: 33.92, e: 36.32, C: S16 },
  { s: 36.32, e: 39.2, C: S17 }, { s: 39.2, e: 40.27, C: S18 }, { s: 40.27, e: 41.35, C: S19 }, { s: 41.35, e: 42.44, C: S20 },
  { s: 42.44, e: 45.54, C: S21 }, { s: 45.54, e: 49.08, C: S22 }, { s: 49.08, e: 51.44, C: S23 }, { s: 51.44, e: 53.78, C: S24 },
  { s: 53.78, e: 57.28, C: S25 }, { s: 57.28, e: 59.94, C: S26 }, { s: 59.94, e: 62.86, C: S27 }, { s: 62.86, e: 65.78, C: S28 },
  { s: 65.78, e: 69.18, C: S29 }, { s: 69.18, e: 72.27, C: S30 }, { s: 72.27, e: 75.62, C: S31 }, { s: 75.62, e: 78.24, C: S32 },
  { s: 78.24, e: 80.87, C: S33 }, { s: 80.87, e: 83.94, C: S34 }, { s: 83.94, e: 87.39, C: S35 }, { s: 87.39, e: 90.88, C: S36 },
  { s: 90.88, e: 93.48, C: S37 }, { s: 93.48, e: 95.22, C: S37b }, { s: 95.22, e: 96.82, C: S38 }, { s: 96.82, e: 100.1, C: S39 }, { s: 100.1, e: 103.61, C: S40 },
  { s: 103.61, e: 105.33, C: S41 }, { s: 105.33, e: 107.5, C: S42 }, { s: 107.5, e: 110.19, C: S43 }, { s: 110.19, e: 112.4, C: S44 },
  { s: 112.4, e: 114.32, C: S45 }, { s: 114.32, e: 117.98, C: S46 }, { s: 117.98, e: 121.25, C: S47 }, { s: 121.25, e: 123.03, C: S48 },
  { s: 123.03, e: 125.48, C: S49 }, { s: 125.48, e: 128.49, C: S50 }, { s: 128.49, e: 132.15, C: S51 }, { s: 132.15, e: 135.59, C: S52 },
  { s: 135.59, e: 138.22, C: S53 }, { s: 138.22, e: 141.96, C: S54 }, { s: 141.96, e: 146.5, C: S55 }, { s: 146.5, e: 151.95, C: S56 },
  { s: 151.95, e: 158.65, C: S57 }, { s: 158.65, e: 165.7, C: S58 }, { s: 165.7, e: 177.2, C: S59 },
];
