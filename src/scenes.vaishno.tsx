// भैरव बिना यात्रा अधूरी? — Vaishno Devi & Bhairavnath (shrine sthala-katha), 3D toon reel, 135.6 s.
// Puran-Paper structure: chase cold-open (Bhairav laughing), twist (pilgrims visit Bhairav!), "क्यों?", Shridhar's bhandara,
// chase up Trikuta, Garbh Joon, cave mouth -> Mahakali (8 arms), head flies away as light (no gore), boon, today's yatra, CTA.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3 } from './toon/kit3d';
import { Character, VAISHNAVI, MAHAKALI, BHAIRAV, SHRIDHAR, GORAKH, ArmPose, Expr, Look } from './toon/people';
import { NamaskarArms, LightOrb } from './toon/ganesh';
import { StormSky, Lightning, Rain } from './toon/storm';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D } from './toon/fx';
import { SKY, SKY_FOG } from './toon/sky';
import { Lion3D, KatraGate, BhawanSet, GarbhJoon, BhairavShrine, TrikutaForest, Village, CaveMouth, CaveInside } from './toon/vaishno-sets';
import { MAN, WOMAN } from './toon/shani-sets';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';
import { toon as toonM } from './toon/kit3d';

type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sh = (f: number, dur: number, a: Shot, b: Shot): Shot => { const t = Math.min(1, Math.max(0, f / dur)); return { pos: lerpV(a.pos, b.pos, t), look: lerpV(a.look, b.look, t), fov: (a.fov ?? 50) + ((b.fov ?? 50) - (a.fov ?? 50)) * t }; };
const shk = (s: Shot, f: number, at: number, amp = 0.7): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });

const SKY_DUSK = 'linear-gradient(#3A2A5A 0%,#8A5A7A 45%,#E8A07A 100%)', FOG_DUSK: [string, number, number] = ['#C88A7A', 400, 2600];
const SKY_NIGHT = 'linear-gradient(#05070E 0%,#0E1428 60%,#1A1E30 100%)', FOG_NIGHT: [string, number, number] = ['#0E1220', 400, 3000];
const SKY_STORM = 'linear-gradient(#1A0E14 0%,#4A2026 50%,#8A4A3A 100%)', FOG_STORM: [string, number, number] = ['#3A1E22', 300, 2000];
const SKY_GOLD = 'linear-gradient(#E88A2A 0%,#F2C070 45%,#FCE8B8 100%)', FOG_GOLD: [string, number, number] = ['#FCE8B8', 500, 3000];
const SKY_D = SKY.day, FOG_D: [string, number, number] = [SKY_FOG.day, 900, 4200];

const Pill: React.FC<{ text: string; f: number; at?: number; y?: number }> = ({ text, f, at = 3, y = 252 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.2 + 36;
  return <g transform={`translate(22,${y - (1 - k) * 10})`} opacity={k}><rect x={3} y={4} width={w} height={30} rx={15} fill="#1A0C04" opacity={0.4} /><rect width={w} height={30} rx={15} fill="#FBF7EE" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#2A1608">{text}</text></g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF8E8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))), pointerEvents: 'none' }} />;

/* lights */
const L_DAY = <><hemisphereLight args={['#DCE6FF', '#5A4A3A', 1.1]} /><directionalLight position={[-50, 70, -70]} intensity={2.5} color="#FFF0DC" castShadow /><directionalLight position={[40, 30, 60]} intensity={1.2} color="#BFD4FF" /><ambientLight intensity={0.28} /></>;
const L_DUSK = <><hemisphereLight args={['#C8A0C0', '#3A2A30', 0.9]} /><directionalLight position={[-60, 30, -40]} intensity={1.8} color="#FFB880" castShadow /><directionalLight position={[40, 30, 60]} intensity={1.0} color="#8A9AFF" /><ambientLight intensity={0.25} /></>;
const L_NIGHT = <><hemisphereLight args={['#8A9AD0', '#2A2A34', 1.0]} /><directionalLight position={[-40, 60, -60]} intensity={1.0} color="#AFC0FF" /><directionalLight position={[40, 30, 60]} intensity={0.9} color="#7A8AFF" /><ambientLight intensity={0.25} /></>;
const L_STORM = <><hemisphereLight args={['#C08080', '#2A1418', 0.8]} /><directionalLight position={[-40, 60, -60]} intensity={1.4} color="#FFB0A0" /><directionalLight position={[40, 20, 50]} intensity={1.2} color="#FF6A3A" /><ambientLight intensity={0.25} /></>;
const L_MOON = <><hemisphereLight args={['#A8B8F0', '#3A3A50', 1.9]} /><directionalLight position={[-40, 120, -60]} intensity={1.6} color="#C8D4FF" /><ambientLight intensity={0.4} /></>;
const L_GOLD = <><hemisphereLight args={['#FFE8C0', '#6A4A2A', 1.2]} /><directionalLight position={[-50, 70, -70]} intensity={2.4} color="#FFE0A0" castShadow /><directionalLight position={[40, 30, 60]} intensity={1.0} color="#FFF4D0" /><ambientLight intensity={0.3} /></>;

/* poses */
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
const RELAX: ArmPose[] = [{ sx: 8, sz: 10, el: 15 }, { sx: 8, sz: 10, el: 15 }];
const RUN: ArmPose[] = [{ sx: 20, sz: 15, el: 40 }, { sx: 20, sz: 15, el: 40 }];
const DHYAN: ArmPose[] = [{ sx: 25, sz: 18, el: 70, mudra: 'gyan' }, { sx: 25, sz: 18, el: 70, mudra: 'gyan' }];
const STOP: ArmPose[] = [{ sx: 80, sz: 10, el: 10 }, { sx: 8, sz: 10, el: 15 }];
const B_TRI: ArmPose[] = [{ sx: 40, sz: 30, el: 60 }, TRI];
const B_REACH: ArmPose[] = [{ sx: 75, sz: 5, el: 15 }, TRI];
const KALI: ArmPose[] = [
  { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 10, sz: 22, el: 12, item: 'trishul', itemRot: [180, 0, 24] },
  { sx: 15, sz: 60, el: 30, item: 'sword' }, { sx: 15, sz: 60, el: 30, item: 'chakraV' },
  { sx: 10, sz: 95, el: 25, item: 'shankh' }, { sx: 10, sz: 95, el: 25, item: 'damru' },
  { sx: 5, sz: 130, el: 20, item: 'kapal' }, { sx: 5, sz: 130, el: 20, item: 'padma' },
];
const KALI_STRIKE = (k: number): ArmPose[] => KALI.map((a, i) => i === 2 ? { sx: 15 + k * 120, sz: 60 - k * 40, el: 30, item: 'sword' } : a);

/* actors */
const Kanya: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[]; talk?: boolean; walk?: number; sit?: boolean; s?: number }> = ({ f, t, at = [0, 0, 0], rotY = 0, expr = 'smile', arms = [TRI, BLESS], talk, walk = 0, sit, s = 1 }) =>
  <Character look={VAISHNAVI} f={f} at={at} rotY={rotY} s={s} expr={expr} talk={talk ? mouth('devi', t) : 0} blink={blinkAt(f + 9)} pose={{ arms, walk, sit: sit ? 1 : 0 }} />;
const Kali: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[]; talk?: boolean; s?: number }> = ({ f, t, at = [0, 0, 0], rotY = 0, expr = 'fierce', arms = KALI, talk, s = 1 }) =>
  <Character look={MAHAKALI} f={f} at={at} rotY={rotY} s={s} expr={expr} talk={talk ? mouth('devi', t) : 0} blink={blinkAt(f + 17)} pose={{ arms }} />;
const Bhairav: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[] | 'pray'; talk?: boolean; walk?: number; kneel?: number; tilt?: number; tears?: number }> = ({ f, t, at = [0, 0, 0], rotY = 0, expr = 'angry', arms = B_TRI, talk, walk = 0, kneel = 0, tilt = 0, tears = 0 }) =>
  <group position={at} rotation={[0, rotY, 0]}><Character look={BHAIRAV} f={f} expr={expr} tears={tears} talk={talk ? mouth('bhairav', t) : 0} blink={blinkAt(f + 31)} pose={{ arms: arms === 'pray' ? [] : arms, walk, kneel, headTilt: tilt }} />
    {arms === 'pray' && <group position={[0, -kneel * 2.4, 0]}><NamaskarArms skin={BHAIRAV.skin} skinD={BHAIRAV.skinD} b={BHAIRAV.build ?? 1} /></group>}</group>;
const Shridhar: React.FC<{ f: number; at?: V3; rotY?: number; expr?: Expr; pray?: boolean }> = ({ f, at = [0, 0, 0], rotY = 0, expr = 'smile', pray }) =>
  <group position={at} rotation={[0, rotY, 0]}><Character look={SHRIDHAR} f={f} expr={expr} blink={blinkAt(f + 5)} pose={{ arms: pray ? [] : RELAX }} />{pray && <NamaskarArms skin={SHRIDHAR.skin} skinD={SHRIDHAR.skinD} b={SHRIDHAR.build ?? 1} />}</group>;
const Gorakh: React.FC<{ f: number; at?: V3; rotY?: number; walk?: number }> = ({ f, at = [0, 0, 0], rotY = 0, walk = 0 }) =>
  <Character look={GORAKH} f={f} at={at} rotY={rotY} expr="calm" blink={blinkAt(f + 21)} pose={{ arms: [BLESS, { sx: 8, sz: 10, el: 15 }], walk }} />;
const VILLAGERS: [V3, Look][] = [
  [[-10, 0, -6], MAN('#E8A020')], [[-6, 0, -6], WOMAN('#C8202A', '#2E8050')], [[-2, 0, -6], MAN('#F4F0E6', '#B87A50', false)], [[2, 0, -6], WOMAN('#D84A8A', '#F2C020')],
  [[6, 0, -6], MAN('#3A6AB8')], [[-8, 0, 1], WOMAN('#2E8050', '#F2C020')], [[-4, 0, 1], MAN('#E8601E')], [[0, 0, 1], WOMAN('#F0A020', '#C8202A')], [[4, 0, 1], MAN('#7A3A9A')],
];
const Villagers: React.FC<{ f: number }> = ({ f }) => <>{VILLAGERS.map(([p, l], i) => <Character key={i} look={l} f={f + i * 11} at={p} rotY={Math.PI} expr="smile" pose={{ sit: 1, arms: [{ sx: 40, sz: 10, el: 60 }, { sx: 8, sz: 10, el: 15 }] }} />)}</>;
const TODAY: [V3, Look][] = [[[-6, 0, -9], MAN('#3A3A3A')], [[-2, 0, -11], WOMAN('#C8202A', '#F2C020')], [[3, 0, -10], MAN('#2A3A6A')], [[7, 0, -8], WOMAN('#E8A020', '#2E8050')], [[0, 0, -14], MAN('#C8282A', '#B87A50', false)]];
const Pilgrims: React.FC<{ f: number }> = ({ f }) => <>{TODAY.map(([p, l], i) => <group key={i} position={p}><Character look={l} f={f + i * 9} expr="smile" pose={{ arms: [] }} /><NamaskarArms skin={l.skin} skinD={l.skinD} b={l.build ?? 1} /></group>)}</>;

/* beheading: toon blood spray from the neck + the head flying off */
const BloodSpray: React.FC<{ f: number; from: V3; start?: number; n?: number; dir?: number; power?: number }> = ({ f, from, start = 0, n = 60, dir = -1, power = 1 }) => {
  const m = React.useMemo(() => toonM('#B0080E'), []), m2 = React.useMemo(() => toonM('#7A0408'), []);
  return <>{Array.from({ length: n }, (_, i) => {
    const born = start + (i / n) * 34; const a = f - born; if (a < 0 || a > 26) return null;
    const r1 = hs(i), r2 = hs(i, 2), r3 = hs(i, 3), tt = a / 30;
    const vx = (dir * 3 + (r1 - 0.5) * 6) * power, vy = (8 + r2 * 9) * power * (1 - i / n * 0.5), vz = (r3 - 0.5) * 5;
    const y = from[1] + vy * tt - 16 * tt * tt; if (y < 0) return null;
    const sz = 0.12 + hs(i, 4) * 0.2;
    return <mesh key={i} position={[from[0] + vx * tt, y, from[2] + vz * tt]} scale={[sz, sz * 1.5, sz]} material={i % 3 ? m : m2}><sphereGeometry args={[1, 8, 6]} /></mesh>;
  })}</>;
};
const hs = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const BloodPool: React.FC<{ f: number; at: V3; start: number; max?: number }> = ({ f, at, start, max = 3.2 }) => {
  const k = interpolate(f, [start, start + 40], [0, 1], cl); if (k <= 0) return null;
  return <mesh position={[at[0], 0.06, at[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[max * k, max * k * 0.8, 1]} material={toonM('#7A0408')}><circleGeometry args={[1, 24]} /></mesh>;
};
const NeckStump: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => <group position={at} scale={s}>
  <mesh position={[0, 0, 0]} material={toonM('#9A1010')}><cylinderGeometry args={[0.62, 0.66, 0.18, 20]} /></mesh>
  <mesh position={[0, 0.1, 0]} material={toonM('#C8202A')}><cylinderGeometry args={[0.45, 0.6, 0.06, 20]} /></mesh></group>;
const BHAIRAV_BODY: Look = { ...BHAIRAV, hideHead: true };
const BHAIRAV_HEAD: Look = { ...BHAIRAV, onlyHead: true };
const HEAD_Y = 11.0, NECK_Y = 10.0;
const FlyingHead: React.FC<{ f: number; at: V3; spin: number; expr?: Expr }> = ({ f, at, spin, expr = 'fierce' }) =>
  <group position={at} rotation={[spin * 0.4, spin, spin * 0.7]}><Character look={BHAIRAV_HEAD} f={f} at={[0, -HEAD_Y, 0]} expr={expr} pose={{ arms: B_TRI }} /></group>;

/* scene factory */
type Body = (f: number, dur: number, t: number) => { cam: Shot; body: React.ReactNode; over?: React.ReactNode; post?: React.ReactNode; sky?: string; fog?: [string, number, number]; light?: React.ReactNode };
const SC = (fn: Body): React.FC<SP> => ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / FPS, d = Math.max(1, Math.round(dur)); // dur arrives in frames
  const r = fn(f, d, t);
  return <AbsoluteFill><Scene3D fadeIn={t0 === 0 ? 0 : 4} sky={r.sky ?? SKY_D} fog={r.fog ?? FOG_D} overlay={r.over}><CamRig shot={r.cam} float={1.6} />{r.light ?? L_DAY}{r.body}</Scene3D>{r.post}</AbsoluteFill>;
};
const forestDusk = (f: number) => <TrikutaForest f={f} time="dusk" />;

/* ---------------- SCENES ---------------- */
// 1 · 0-2.63 cold open: Bhairav laughing, front close, dusk forest
const S1 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: shk(sh(f, d, { pos: [0.4, 11.6, -12.5], look: [0, 11.2, 0], fov: 38 }, { pos: [0.2, 11.6, -11], look: [0, 11.3, 0], fov: 36 }), f, 4, 0.3),
  body: <>{forestDusk(f)}<Bhairav f={f} t={t} expr="fierce" talk arms={B_REACH} /></>, over: <Impact f={f} at={3} x={270} y={360} color="#FFC8A0" /> }));
// 2 · 2.63-5.71 "कहाँ भागोगी कन्या?" the little goddess running up the trail, Bhairav behind
const S2 = SC((f, d, t) => { const k = f / d; return { sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [9, 8, 78], look: [0, 6, 54], fov: 46 }, { pos: [7, 8, 82], look: [0, 6, 60], fov: 46 }),
  body: <>{forestDusk(f)}<Kanya f={f} t={t} at={[0.5, 0, 56 + k * 10]} rotY={Math.PI} walk={1} arms={RUN} expr="calm" /><Bhairav f={f} t={t} at={[-1, 0, 40 + k * 10]} rotY={Math.PI} walk={1} talk expr="fierce" arms={B_REACH} /></> }; });
// 3 · 5.71-9.05 "इस पर्वत के आगे कोई रास्ता नहीं है" low menacing angle
const S3 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [-3, 3, -14], look: [0, 12, 0], fov: 46 }, { pos: [-2, 3.4, -12], look: [0, 12.5, 0], fov: 44 }),
  body: <>{forestDusk(f)}<Bhairav f={f} t={t} expr="fierce" talk arms={B_TRI} /></> }));
// 4 · 9.05-13.72 "वो पीछा कर रहा था… माता का।"
const S4 = SC((f, d, t) => { const k = f / d; return { sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [26, 22, 108], look: [0, 5, 74], fov: 44 }, { pos: [20, 18, 112], look: [0, 5, 80], fov: 44 }),
  body: <>{forestDusk(f)}<Kanya f={f} t={t} at={[0, 0, 78 + k * 8]} rotY={Math.PI} walk={1} arms={RUN} /><Bhairav f={f} t={t} at={[-1, 0, 62 + k * 8]} rotY={Math.PI} walk={1} arms={B_TRI} /></> }; });
// 5 · 13.72-18.4 "आज लाखों भक्त उसी के दर्शन करने जाते हैं" Bhairav murti today, pilgrims
const S5 = SC((f, d, t) => ({ sky: '#3A4050', fog: ['#3A4050', 80, 300],
  cam: sh(f, d, { pos: [0, 9, -34], look: [0, 7, 0], fov: 46 }, { pos: [0, 8.5, -28], look: [0, 7.5, 0], fov: 44 }),
  body: <><BhairavShrine f={f} /><Pilgrims f={f} /></>, over: <Pill text="भैरव घाटी · आज" f={f} at={8} /> }));
// 6 · 18.4-23.75 "उसके दर्शन के बिना माँ वैष्णो देवी की यात्रा अधूरी मानी जाती है" Bhawan far
const S6 = SC((f, d) => ({ light: L_DAY,
  cam: sh(f, d, { pos: [40, 190, -160], look: [0, 85, 430], fov: 46 }, { pos: [20, 185, -130], look: [0, 88, 430], fov: 44 }),
  body: <BhawanSet f={f} />, over: <Pill text="माँ वैष्णो देवी भवन" f={f} at={10} /> }));
// 7 · 23.75-25.74 "आखिर क्यों?"
const S7 = SC((f, d) => ({ sky: SKY.dusk, fog: ['#E8C8B0', 600, 3000],
  cam: sh(f, d, { pos: [0, 18, -96], look: [0, 22, 10], fov: 52 }, { pos: [0, 17, -84], look: [0, 22, 10], fov: 50 }),
  body: <KatraGate f={f} time="dusk" /> }));
// 8 · 25.74-27.91 "जवाब आखिर में" Bhawan at night
const S8 = SC((f, d) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_MOON,
  cam: sh(f, d, { pos: [40, 120, -40], look: [0, 60, 380], fov: 42 }, { pos: [26, 110, -10], look: [0, 60, 380], fov: 40 }),
  body: <BhawanSet f={f} night /> }));
// 9 · 27.91-31.93 Shridhar in Hansali village under Trikuta
const S9 = SC((f, d) => ({
  cam: sh(f, d, { pos: [6, 10, -26], look: [0, 8, 4], fov: 42 }, { pos: [4, 10, -22], look: [0, 8.5, 4], fov: 40 }),
  body: <><Village f={f} bhandara={false} /><Shridhar f={f} at={[0, 0, 6]} pray /></>, over: <NameTag f={f} text="भक्त श्रीधर" x={300} y={260} at={8} /> }));
// 10 · 31.93-37.17 a divine girl appears and asks for a bhandara
const S10 = SC((f, d, t) => { const k = interpolate(f, [0, 20], [0, 1], cl); return {
  cam: sh(f, d, { pos: [0, 9, -30], look: [0, 6, 4], fov: 44 }, { pos: [0, 8.5, -26], look: [0, 6, 4], fov: 42 }),
  body: <><Village f={f} bhandara={false} /><Shridhar f={f} at={[5, 0, 6]} rotY={-0.6} pray /><group scale={0.4 + k * 0.6}><Kanya f={f} t={t} at={[-5, 0, 6]} rotY={0.5} arms={[BLESS, { sx: 8, sz: 10, el: 15 }]} /></group><LightOrb at={[-3.5, 6, 6]} s={1.2 * (1 - k * 0.5)} f={f} /><Petals3D f={f} r={10} h={18} n={30} /></> }; });
// 11 · 37.17-40.73 the bhandara; Gorakhnath arrives with disciple Bhairavnath
const S11 = SC((f, d, t) => { const k = f / d; return {
  cam: sh(f, d, { pos: [20, 16, -36], look: [0, 5, 0], fov: 46 }, { pos: [16, 14, -30], look: [-4, 5, 0], fov: 44 }),
  body: <><Village f={f} /><Villagers f={f} /><Gorakh f={f} at={[-22 + k * 6, 0, -14]} rotY={-1.2} walk={1} /><Bhairav f={f} t={t} at={[-26 + k * 6, 0, -10]} rotY={-1.2} walk={1} arms={B_TRI} /></>,
  over: <NameTag f={f} text="भैरवनाथ" x={110} y={300} at={30} /> }; });
// 12 · 40.73-45.24 "उसकी आंखों में भूख थी, पर भोजन की नहीं" Bhairav close, eyes on the girl
const S12 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [1.2, 11.4, -11], look: [0, 11.2, 0], fov: 36 }, { pos: [0.8, 11.3, -9.5], look: [0, 11.2, 0], fov: 34 }),
  body: <><Village f={f} /><Bhairav f={f} t={t} expr="fierce" arms={B_TRI} tilt={-6} /></> }));
// 13 · 45.24-50.53 the little goddess, firm: "भैरव, यह भक्ति का भंडारा है…"
const S13 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [0.6, 8, -17], look: [0, 6.6, 0], fov: 40 }, { pos: [0.4, 8, -15.5], look: [0, 6.7, 0], fov: 40 }),
  body: <><Village f={f} /><Kanya f={f} t={t} talk expr="calm" arms={STOP} /></> }));
// 14 · 50.53-54.64 Bhairav mocks: "हठ? मैंने सिद्धियां पाई हैं, कन्या"
const S14 = SC((f, d, t) => ({ sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [-1.2, 11.6, -12], look: [0, 11.2, 0], fov: 38 }, { pos: [-0.8, 11.5, -10.5], look: [0, 11.2, 0], fov: 36 }),
  body: <><Village f={f} /><Bhairav f={f} t={t} talk expr="fierce" arms={[{ sx: 60, sz: 20, el: 70 }, TRI]} /></> }));
// 15 · 54.64-57.74 "आज देखता हूँ तुम कौन हो?" two-shot, he steps closer
const S15 = SC((f, d, t) => { const k = f / d; return { sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [0, 9, -30], look: [0, 7, 2], fov: 44 }, { pos: [0, 9, -27], look: [0, 7, 2], fov: 43 }),
  body: <><Village f={f} /><Kanya f={f} t={t} at={[-6, 0, 2]} rotY={-0.7} expr="calm" arms={STOP} /><Bhairav f={f} t={t} at={[7 - k * 2, 0, 2]} rotY={0.8} talk walk={0.6} expr="fierce" arms={B_REACH} /></> }; });
// 16 · 57.74-61.61 she walks to the mountain, he follows
const S16 = SC((f, d, t) => { const k = f / d; return { sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
  cam: sh(f, d, { pos: [-12, 9, 88], look: [0, 6, 62], fov: 46 }, { pos: [-9, 9, 92], look: [0, 6, 68], fov: 46 }),
  body: <>{forestDusk(f)}<Kanya f={f} t={t} at={[0, 0, 62 + k * 10]} rotY={Math.PI} walk={1} arms={RUN} /><Bhairav f={f} t={t} at={[-1, 0, 46 + k * 10]} rotY={Math.PI} walk={1} arms={B_TRI} /></> }; });
// 17 · 61.61-64.22 "चढ़ाई, जंगल, अंधेरा" night forest
const S17 = SC((f, d, t) => { const k = f / d; return { sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [6, 7, 104], look: [0, 6, 86], fov: 42 }, { pos: [4, 7, 106], look: [0, 6, 90], fov: 42 }),
  body: <><TrikutaForest f={f} time="night" /><Kanya f={f} t={t} at={[0, 0, 84 + k * 8]} rotY={Math.PI} walk={1} arms={RUN} /></> }; });
// 18 · 64.22-69.45 nine months of tapasya inside the little cave
const S18 = SC((f, d, t) => ({ sky: '#1A1410', fog: ['#1A1410', 60, 200], light: <></>,
  cam: sh(f, d, { pos: [0, 6.5, -14], look: [0, 3.6, 4], fov: 46 }, { pos: [0, 6, -11.5], look: [0, 3.6, 4], fov: 44 }),
  body: <><CaveInside f={f} /><Kanya f={f} t={t} at={[0, 0, 4]} sit arms={DHYAN} expr="calm" /></>, over: <Pill text="अर्धकुंवारी" f={f} at={10} /> }));
// 19 · 69.45-73.92 "आज वही गुफा कहलाती है गर्भजून" today
const S19 = SC((f, d) => ({ sky: '#2A2420', fog: ['#2A2420', 60, 200], light: <></>,
  cam: sh(f, d, { pos: [1, 10, -22], look: [1, 1, 8], fov: 48 }, { pos: [1, 8.5, -17], look: [1, 0.5, 8], fov: 46 }),
  body: <GarbhJoon f={f} />, over: <Pill text="गर्भजून · आज" f={f} at={10} /> }));
// 20 · 73.92-78.13 nine months later Bhairav reaches the cave mouth (storm)
const S20 = SC((f, d, t) => { const k = f / d; return { sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
  cam: sh(f, d, { pos: [-14, 8, -26], look: [0, 6, 6], fov: 46 }, { pos: [-10, 8, -22], look: [0, 6, 6], fov: 44 }),
  body: <><CaveMouth f={f} /><StormSky f={f} centre={[0, 20, 60]} mood="dark" /><Bhairav f={f} t={t} at={[-5, 0, -9 + k * 5]} rotY={-0.5} walk={1} arms={B_TRI} expr="fierce" /><Lightning f={f} from={[-30, 80, 60]} to={[-14, 20, 40]} at={60} len={10} /></> }; });
// 21 · 78.13-81.62 "बस भैरव! अब तूने माँ का धैर्य देखा"
const S21 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
  cam: shk({ pos: [0, 7, -14], look: [0, 6.5, 6], fov: 42 }, f, 2, 0.4),
  body: <><CaveMouth f={f} /><Kanya f={f} t={t} at={[0, 0, 6]} talk expr="angry" arms={STOP} /><Embers f={f} centre={[0, 0, 6]} r={8} h={12} n={20} color="#FF8A40" /></> }));
// 22 · 81.62-83.6 "अब माँ का क्रोध देख" transformation flash
const S22 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
  cam: sh(f, d, { pos: [0, 7.5, -12], look: [0, 7, 6], fov: 40 }, { pos: [0, 7.5, -10], look: [0, 7, 6], fov: 40 }),
  body: <><CaveMouth f={f} /><Kanya f={f} t={t} at={[0, 0, 6]} talk expr="fierce" arms={STOP} /><Embers f={f} centre={[0, 0, 6]} r={6} h={14} n={40} color="#FF6A30" /></>,
  post: <Flash f={f} a={d - 14} b={d + 6} c="#FFE0C0" /> }));
// 23 · 83.6-86.97 Mahakali: eight arms, storm, low angle
const S23 = SC((f, d, t) => ({ sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
  cam: shk(sh(f, d, { pos: [0, 3, -30], look: [0, 12, 4], fov: 50 }, { pos: [0, 4, -26], look: [0, 12, 4], fov: 48 }), f, 3, 0.5),
  body: <><CaveMouth f={f} /><StormSky f={f} centre={[0, 20, 60]} mood="krodh" /><Kali f={f} t={t} at={[0, 0, 4]} /><Embers f={f} centre={[0, 0, 4]} r={12} h={22} n={50} color="#FF6A30" /><Lightning f={f} from={[30, 80, 60]} to={[14, 20, 40]} at={30} len={10} /></>,
  over: <><Impact f={f} at={2} x={270} y={380} color="#FFB080" /><NameTag f={f} text="महाकाली" x={300} y={260} at={14} /></> }));
// 24 · 86.97-88.63 "एक ही वार" Mahakali swings the sword at Bhairav
const S24 = SC((f, d, t) => { const k = interpolate(f, [d * 0.35, d - 4], [0, 1], cl); return { sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
  cam: shk(sh(f, d, { pos: [-1, 9, -24], look: [0, 8, 4], fov: 46 }, { pos: [-1, 9, -21], look: [0, 8, 4], fov: 46 }), f, d - 6, 0.8),
  body: <><CaveMouth f={f} /><Kali f={f} t={t} at={[-4.5, 0, 5]} rotY={-0.7} arms={KALI_STRIKE(k)} /><Bhairav f={f} t={t} at={[4, 0, 2]} rotY={1.35} expr="fierce" arms={B_REACH} /></>,
  post: <Flash f={f} a={d - 6} b={d + 4} c="#FFE8E0" peak={0.7} /> }; });
// 25 · 88.63-90.4 the cut: head flies off, blood from the neck
const BX: V3 = [4, 0, 2];
const S25 = SC((f, d, t) => { const k = Math.min(1, f / d); const head: V3 = [BX[0] + k * 16, HEAD_Y + 0.4 + Math.sin(Math.min(1, k * 1.2) * Math.PI * 0.8) * 9 + k * 4, BX[2] + k * 22];
  return { sky: SKY_STORM, fog: FOG_STORM, light: L_STORM,
    cam: shk(sh(f, d, { pos: [-2, 9.5, -22], look: [3, 9, 4], fov: 48 }, { pos: [0, 11, -24], look: [8, 12, 10], fov: 50 }), f, 0, 0.9),
    body: <><CaveMouth f={f} /><Kali f={f} t={t} at={[-4.5, 0, 5]} rotY={-0.7} arms={KALI_STRIKE(1)} />
      <group position={BX} rotation={[0, 1.35, 0]}><group rotation={[0, 0, -Math.min(0.25, f / 120)]}><Character look={BHAIRAV_BODY} f={f} expr="fierce" pose={{ arms: B_REACH }} /><NeckStump at={[0, NECK_Y, 0]} /></group></group>
      <BloodSpray f={f} from={[BX[0], NECK_Y + 0.2, BX[2]]} dir={1} n={70} />
      <BloodSpray f={f} from={head} start={2} n={16} dir={1} power={0.35} />
      <BloodPool f={f} at={[BX[0] + 1.2, 0, BX[2]]} start={14} />
      <FlyingHead f={f} at={head} spin={f * 0.32} /></>,
    over: <Impact f={f} at={0} x={330} y={330} color="#FFB0A0" /> }; });
// 25b · 90.4-92.43 "...दूर पहाड़ पर जा गिरा" the head lands far away on the hill path
const S25b = SC((f, d) => { const land = Math.round(d * 0.5), k = Math.min(1, f / land);
  const head: V3 = f < land ? [-22 * (1 - k), 3 + Math.sin(k * Math.PI * 0.5 + Math.PI * 0.5) * 26, 70 - k * 28] : [Math.min(2, (f - land) * 0.1), 3, 42];
  return { sky: SKY_DUSK, fog: FOG_DUSK, light: L_DUSK,
    cam: shk(sh(f, d, { pos: [0, 9, 8], look: [-4, 9, 46], fov: 50 }, { pos: [0, 7, 14], look: [0, 3, 42], fov: 46 }), f, land, 0.9),
    body: <><TrikutaForest f={f} time="dusk" dense={false} />
      <FlyingHead f={f} at={head} spin={f < land ? f * 0.3 : land * 0.3 + Math.min(1.2, (f - land) * 0.08)} />
      {f < land && <BloodSpray f={f} from={head} n={14} dir={-1} power={0.3} />}
      <BloodSpray f={f} from={[0.5, 1, 42]} start={land} n={22} dir={1} power={0.4} />
      <BloodPool f={f} at={[1.5, 0, 42]} start={land + 2} max={2.4} />
      <Embers f={f} centre={[0, 0, 42]} r={6} h={4} n={f > land ? 18 : 0} color="#C8B090" /></>,
    over: <Impact f={f} at={land} x={270} y={560} color="#FFD0A0" /> }; });
// 26 · 92.43-95.33 Bhairav's soul kneels, weeping: "माँ, मैं अंधा हो गया था"
const S26 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [1, 8.5, -22], look: [1, 6.4, 4], fov: 44 }, { pos: [1, 8.3, -19.5], look: [1, 6.4, 4], fov: 42 }),
  body: <><CaveMouth f={f} storm={false} /><Bhairav f={f} t={t} at={[3.6, 0, -3]} rotY={-0.35} kneel={1} arms="pray" expr="sad" tears={0.8} talk tilt={-8} /><Embers f={f} centre={[0, 0, 0]} r={6} h={14} n={24} color="#FFE0A0" /></> }));
// 27 · 95.33-98.63 "मुझे क्षमा कर दो माँ, मुक्ति दे दो" wide with Mahakali
const S27 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [0, 10, -34], look: [0, 8, 4], fov: 44 }, { pos: [0, 10, -30], look: [0, 8, 4], fov: 44 }),
  body: <><CaveMouth f={f} storm={false} /><Kali f={f} t={t} at={[-6, 0, 6]} rotY={-0.5} expr="calm" /><Bhairav f={f} t={t} at={[6, 0, 0]} rotY={0.8} kneel={1} arms="pray" expr="sad" tears={0.8} talk /></> }));
// 28 · 98.63-103.52 "माँ अपने बच्चे को कभी खाली हाथ नहीं लौटाती" the kanya form again, compassionate
const S28 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [-1, 8, -18], look: [-1.2, 6.4, 0], fov: 42 }, { pos: [-0.8, 8, -16.5], look: [-1.2, 6.5, 0], fov: 42 }),
  body: <><CaveMouth f={f} storm={false} /><Kanya f={f} t={t} talk expr="smile" arms={[TRI, BLESS]} /><Lion3D at={[-4.6, 0, 1.5]} s={0.66} rotY={-0.35} f={f} /><Petals3D f={f} r={10} h={18} n={30} /></> }));
// 29 · 103.52-108.31 "जा भैरव, आज से जो मेरे दर्शन के बाद तेरे दर्शन नहीं करेगा"
const S29 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [-12, 10, -30], look: [0, 6, 2], fov: 44 }, { pos: [-9, 10, -26], look: [0, 6, 2], fov: 42 }),
  body: <><CaveMouth f={f} storm={false} /><Kanya f={f} t={t} at={[-5, 0, 4]} rotY={-0.6} talk expr="smile" arms={[TRI, BLESS]} /><Lion3D at={[-9.5, 0, 6]} s={0.66} rotY={-0.6} f={f} /><Bhairav f={f} t={t} at={[6, 0, 0]} rotY={0.9} kneel={1} arms="pray" expr="smile" /><Petals3D f={f} r={14} h={20} n={40} /></> }));
// 30 · 108.31-111.41 "उसकी यात्रा पूरी नहीं होगी" the shrine glows
const S30 = SC((f, d) => ({ sky: '#3A4050', fog: ['#3A4050', 80, 300],
  cam: sh(f, d, { pos: [0, 8.5, -22], look: [0, 8, 0], fov: 42 }, { pos: [0, 8.5, -18], look: [0, 8.2, 0], fov: 40 }),
  body: <><BhairavShrine f={f} /><Embers f={f} centre={[0, 0, 0]} r={8} h={14} n={24} color="#FFD080" /></> }));
// 31 · 111.41-117.14 "यही था जवाब… माँ ने उसे भी मुक्ति दे दी" golden light rising
const S31 = SC((f, d, t) => { const k = f / d; return { sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [0, 10, -34], look: [0, 10, 4], fov: 46 }, { pos: [0, 14, -30], look: [0, 16, 4], fov: 46 }),
  body: <><CaveMouth f={f} storm={false} /><Kanya f={f} t={t} at={[-5, 0, 4]} rotY={-0.4} arms={[TRI, BLESS]} /><Lion3D at={[-9.5, 0, 6]} s={0.66} rotY={-0.6} f={f} /><LightOrb at={[3, 8 + k * 26, 6]} s={1.4} f={f} /><Petals3D f={f} r={16} h={26} n={50} /></>,
  over: <Impact f={f} at={2} x={270} y={380} />, post: <Flash f={f} a={-2} b={8} /> }; });
// 32 · 117.14-121.19 "मान्यता है, इसीलिए आज भी भवन के दर्शन के बाद" Bhawan at night
const S32 = SC((f, d) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_MOON,
  cam: sh(f, d, { pos: [-40, 120, -40], look: [0, 60, 380], fov: 42 }, { pos: [-26, 110, -10], look: [0, 60, 380], fov: 40 }),
  body: <BhawanSet f={f} night />, over: <Pill text="मान्यता" f={f} at={6} /> }));
// 33 · 121.19-125.53 "यात्री भैरव घाटी जाते हैं, जहाँ भैरव का सिर गिरा था"
const S33 = SC((f, d) => ({ sky: '#3A4050', fog: ['#3A4050', 80, 300],
  cam: sh(f, d, { pos: [8, 10, -32], look: [0, 7, 0], fov: 46 }, { pos: [4, 9, -26], look: [0, 7.5, 0], fov: 44 }),
  body: <><BhairavShrine f={f} /><Pilgrims f={f} /></>, over: <Pill text="भैरव घाटी" f={f} at={6} /> }));
// 34 · 125.53-129.08 CTA: send to a friend going to Vaishno Devi — Katra gate crowd
const S34 = SC((f, d) => ({ sky: SKY.dusk, fog: ['#E8C8B0', 600, 3000],
  cam: sh(f, d, { pos: [0, 16, -88], look: [0, 20, 10], fov: 54 }, { pos: [0, 15, -76], look: [0, 20, 10], fov: 52 }),
  body: <KatraGate f={f} time="dusk" /> }));
// 35 · 129.08-135.6 end card: the little goddess with her lion
const S35 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_GOLD,
  cam: sh(f, d, { pos: [0, 7.4, -26], look: [-1, 6.2, 0], fov: 46 }, { pos: [0, 7.4, -22], look: [-1, 6.4, 0], fov: 44 }),
  body: <><TrikutaForest f={f} /><Kanya f={f} t={t} arms={[TRI, BLESS]} /><Lion3D at={[-4.6, 0, 1.5]} s={0.66} rotY={-0.35} f={f} /><Petals3D f={f} r={12} h={22} n={50} /></>,
  over: <FollowPill f={f} at={70} /> }));

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 2.63, C: S1 }, { s: 2.63, e: 5.71, C: S2 }, { s: 5.71, e: 9.05, C: S3 }, { s: 9.05, e: 13.72, C: S4 }, { s: 13.72, e: 18.4, C: S5 },
  { s: 18.4, e: 23.75, C: S6 }, { s: 23.75, e: 25.74, C: S7 }, { s: 25.74, e: 27.91, C: S8 }, { s: 27.91, e: 31.93, C: S9 }, { s: 31.93, e: 37.17, C: S10 },
  { s: 37.17, e: 40.73, C: S11 }, { s: 40.73, e: 45.24, C: S12 }, { s: 45.24, e: 50.53, C: S13 }, { s: 50.53, e: 54.64, C: S14 }, { s: 54.64, e: 57.74, C: S15 },
  { s: 57.74, e: 61.61, C: S16 }, { s: 61.61, e: 64.22, C: S17 }, { s: 64.22, e: 69.45, C: S18 }, { s: 69.45, e: 73.92, C: S19 }, { s: 73.92, e: 78.13, C: S20 },
  { s: 78.13, e: 81.62, C: S21 }, { s: 81.62, e: 83.6, C: S22 }, { s: 83.6, e: 86.97, C: S23 }, { s: 86.97, e: 88.63, C: S24 }, { s: 88.63, e: 90.4, C: S25 }, { s: 90.4, e: 92.43, C: S25b },
  { s: 92.43, e: 95.33, C: S26 }, { s: 95.33, e: 98.63, C: S27 }, { s: 98.63, e: 103.52, C: S28 }, { s: 103.52, e: 108.31, C: S29 }, { s: 108.31, e: 111.41, C: S30 },
  { s: 111.41, e: 117.14, C: S31 }, { s: 117.14, e: 121.19, C: S32 }, { s: 121.19, e: 125.53, C: S33 }, { s: 125.53, e: 129.08, C: S34 }, { s: 129.08, e: 135.6, C: S35 },
];
