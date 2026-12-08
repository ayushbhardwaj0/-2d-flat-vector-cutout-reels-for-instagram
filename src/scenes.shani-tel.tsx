// शनि पर तेल क्यों? — 3D toon reel (96.4 s). Folk belief: Hanuman pins proud Shani under a mountain, then soothes his wounds with oil.
// Puran-Paper structure: frontal climax cold-open (Shani crying out under the mountain, cover boxes on frame 0), twist, "क्यों?",
// modern payoff (Shani Dham on Saturday), story, climax revisited, "यही था जवाब", Shani's boon, CTA + end card.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive, V3 } from './toon/kit3d';
import { Character, SHANI, HANUMAN, ArmPose, Expr } from './toon/people';
import { NamaskarArms } from './toon/ganesh';
import { StormSky, Lightning } from './toon/storm';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D, Birds3D } from './toon/fx';
import { SKY, SKY_FOG } from './toon/sky';
import { ForestSet, ForestLights, RockSeat, Mountain, Dust, ShaniLying, Crow, Lota, OilStream, Glow, ShaniDham, ShaniShila } from './toon/shani-sets';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';

type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
// constant-speed camera move (rule 44: no eased start/stop, which reads as a freeze on every cut)
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sh = (f: number, dur: number, a: Shot, b: Shot): Shot => { const t = Math.min(1, Math.max(0, f / dur)); return { pos: lerpV(a.pos, b.pos, t), look: lerpV(a.look, b.look, t), fov: (a.fov ?? 50) + ((b.fov ?? 50) - (a.fov ?? 50)) * t }; };
const shk = (s: Shot, f: number, at: number, amp = 0.7): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });

const SKY_D = SKY.day, FOG_D: [string, number, number] = [SKY_FOG.day, 900, 4200];
const SKY_SH = 'linear-gradient(#141834 0%,#2E3466 45%,#6A6A9A 100%)';
const FOG_SH: [string, number, number] = ['#3A3E6A', 300, 2200];
const SKY_GOLD = 'linear-gradient(#E88A2A 0%,#F2C070 45%,#FCE8B8 100%)';
const FOG_G: [string, number, number] = ['#FCE8B8', 500, 3000];

const Pill: React.FC<{ text: string; f: number; at?: number; y?: number }> = ({ text, f, at = 3, y = 252 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.2 + 36;
  return <g transform={`translate(22,${y - (1 - k) * 10})`} opacity={k}><rect x={3} y={4} width={w} height={30} rx={15} fill="#1A0C04" opacity={0.4} /><rect width={w} height={30} rx={15} fill="#FBF7EE" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#2A1608">{text}</text></g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF8E8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))), pointerEvents: 'none' }} />;

/* ---------- poses ---------- */
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const GADA: ArmPose = { sx: 35, sz: 40, el: 110, item: 'gadaH', itemRot: [0, 0, 40] };
const GADA_LOW: ArmPose = { sx: 10, sz: 12, el: 15, item: 'gadaH', itemRot: [90, 0, 0] };
const H_STAND: ArmPose[] = [BLESS, GADA];
const H_TALK: ArmPose[] = [{ sx: 45, sz: 20, el: 50 }, GADA_LOW];
const H_DOWN: ArmPose[] = [{ sx: 25, sz: 35, el: 20 }, { sx: 8, sz: 10, el: 10 }]; // pointing down to the feet
const H_LIFT: ArmPose[] = [{ sx: 0, sz: 168, el: 8 }, { sx: 0, sz: 168, el: 8 }];
const H_DHYAN: ArmPose[] = [{ sx: 25, sz: 18, el: 70, mudra: 'gyan' }, { sx: 25, sz: 18, el: 70, mudra: 'gyan' }];
const S_ARMS: ArmPose[] = [BLESS, { sx: 12, sz: 30, el: 20, item: 'shool', itemRot: [180, 0, 26] }];
const S_PROUD: ArmPose[] = [{ sx: 60, sz: 30, el: 40 }, { sx: 12, sz: 30, el: 20, item: 'shool', itemRot: [180, 0, 26] }];

/* ---------- actors ---------- */
const Hanuman: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[]; talk?: boolean; sit?: boolean; kneel?: number; s?: number; tilt?: number }> = ({ f, t, at = [0, 0, 0], rotY = 0, expr = 'calm', arms = H_STAND, talk, sit, kneel, s = 1, tilt = 0 }) =>
  <Character look={HANUMAN} f={f} at={at} rotY={rotY} s={s} expr={expr} talk={talk ? mouth('hanuman', t) : 0} blink={blinkAt(f + 11)} pose={{ arms, sit: sit ? 1 : 0, kneel, headTilt: tilt }} />;
const Shani: React.FC<{ f: number; t: number; at?: V3; rotY?: number; expr?: Expr; arms?: ArmPose[] | 'namaskar'; talk?: boolean; s?: number; sit?: boolean; tilt?: number }> = ({ f, t, at = [0, 0, 0], rotY = 0, expr = 'calm', arms = S_ARMS, talk, s = 1, sit, tilt = 0 }) =>
  <group position={at} rotation={[0, rotY, 0]} scale={s}><Character look={SHANI} f={f} expr={expr} talk={talk ? mouth('shani', t) : 0} blink={blinkAt(f + 23)} pose={{ arms: arms === 'namaskar' ? [] : arms, sit: sit ? 1 : 0, headTilt: tilt }} />
    {arms === 'namaskar' && <NamaskarArms skin={SHANI.skin} skinD={SHANI.skinD} b={SHANI.build ?? 1} />}</group>;
/** Shani pinned under the mountain: lying with the hill over his chest and legs, head + one arm free */
const Pinned: React.FC<{ f: number; t: number; talk?: boolean; expr?: Expr; lift?: number }> = ({ f, t, talk, expr = 'anguish', lift = 0 }) => <>
  <ShaniLying f={f} at={[0, 0, 0]} expr={expr} talk={talk ? mouth('shani', t) : 0} blink={blinkAt(f + 5)} arms={[{ sx: 95 + Math.sin(f / 6) * 14, sz: 20 + Math.sin(f / 9) * 10, el: 25 + Math.sin(f / 5) * 15 }, { sx: 20 + Math.sin(f / 7 + 1) * 10, sz: 70, el: 20 + Math.sin(f / 4) * 12 }]} />
  <Mountain at={[-2.8, 3.0 + lift * 30, 0.8]} s={0.88} rot={[0.1, 0.4, 0]} />
</>;
const ShaniAura: React.FC<{ f: number; at: V3; s?: number }> = ({ f, at, s = 1 }) => <><Glow at={at} s={16 * s + Math.sin(f / 6) * 1.2} c="#5A6AFF" op={0.55} /><Embers f={f} centre={[at[0], at[1] - 8, at[2]]} r={7 * s} h={16} n={26} color="#8A9AFF" /></>;

/* scene factory */
type Body = (f: number, dur: number, t: number) => { cam: Shot; body: React.ReactNode; over?: React.ReactNode; post?: React.ReactNode; sky?: string; fog?: [string, number, number]; dim?: number };
const SC = (fn: Body): React.FC<SP> => ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / FPS, d = Math.max(1, Math.round(dur * FPS));
  const r = fn(f, d, t);
  return <AbsoluteFill><Scene3D fadeIn={t0 === 0 ? 0 : 4} sky={r.sky ?? SKY_D} fog={r.fog ?? FOG_D} overlay={r.over}><CamRig shot={r.cam} float={1.6} /><ForestLights dim={r.dim ?? 1} />{r.body}</Scene3D>{r.post}</AbsoluteFill>;
};
const forest = (f: number) => <><ForestSet f={f} /><Birds3D f={f} centre={[0, 0, 60]} n={7} r={60} h={40} /></>;

/* ---------------- SCENES ---------------- */
// 1 · 0-2.5 cold open: Shani pinned under the mountain, crying out, front low close
const S1 = SC((f, d, t) => ({
  cam: shk(sh(f, d, { pos: [2, 8.4, -12], look: [2.5, 2.2, 0], fov: 42 }, { pos: [2.2, 8, -10.8], look: [2.5, 2.2, 0], fov: 40 }), f, 6, 0.35),
  body: <>{forest(f)}<Pinned f={f} t={t} talk /><Dust at={[-3, 0, 0]} f={f} start={30} s={0.9} /></>,
  over: <Impact f={f} at={3} x={270} y={420} color="#FFE2B0" /> }));
// 2 · 2.5-5.32 "जिन शनिदेव से पूरी दुनिया डरती है" Shani in majesty, dark sky, crow, lightning
const S2 = SC((f, d, t) => ({ sky: SKY_SH, fog: FOG_SH, dim: 0.75,
  cam: sh(f, d, { pos: [0, 6, -30], look: [0, 10, 0], fov: 44 }, { pos: [0, 7, -24], look: [0, 10.5, 0], fov: 42 }),
  body: <><StormSky f={f} centre={[0, 20, 60]} mood="dark" /><mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[400, 32]} /><meshToonMaterial color="#2A2E44" /></mesh>
    <Shani f={f} t={t} expr="fierce" arms={S_ARMS} /><ShaniAura f={f} at={[0, 10, 2]} /><Crow at={[-5.5, 0, -1]} s={1.2} rotY={0.5} />
    <Lightning f={f} from={[-25, 80, 60]} to={[-12, 10, 40]} at={40} len={10} /></>,
  over: <NameTag f={f} text="शनिदेव" x={300} y={260} at={10} /> }));
// 3 · 5.32-7.85 "वो दर्द से तड़प रहे थे" close on the pained face under the rock
const S3 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [8, 8, -8], look: [3.5, 2.2, 0], fov: 36 }, { pos: [7.2, 7.6, -7.2], look: [3.5, 2.2, 0], fov: 34 }),
  body: <>{forest(f)}<Pinned f={f} t={t} /></> }));
// 4 · 7.85-10.69 "उनके ऊपर एक पहाड़ रखा था" drone pull-back revealing the whole hill
const S4 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [10, 10, -20], look: [0, 3, -1], fov: 44 }, { pos: [28, 30, -50], look: [0, 4, 0], fov: 46 }),
  body: <>{forest(f)}<Pinned f={f} t={t} /></> }));
// 5 · 10.69-12.26 "क्यों?" slow push on the silent hill
const S5 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [-24, 8, -30], look: [0, 6, 0], fov: 40 }, { pos: [-20, 7, -25], look: [0, 6, 0], fov: 38 }),
  body: <>{forest(f)}<Pinned f={f} t={t} /></> }));
// 6 · 12.26-15.9 Shani Dham on Saturday: devotees pouring oil
const S6 = SC((f, d) => { const a = f / d * 0.5; return {
  cam: { pos: [Math.sin(a - 0.3) * 40, 36 - f / d * 6, -Math.cos(a - 0.3) * 40], look: [0, 5, 0], fov: 42 },
  body: <ShaniDham f={f} />,
  over: <Pill text="हर शनिवार" f={f} at={8} /> }; });
// 7 · 15.9-19.44 close: oil running down the black shila, "पर क्यों?"
const S7 = SC((f, d) => ({
  cam: sh(f, d, { pos: [1, 14, -9], look: [0, 6.5, 0], fov: 40 }, { pos: [0.5, 13, -7.5], look: [0, 6.6, 0], fov: 38 }),
  body: <ShaniDham f={f} /> }));
// 8 · 19.44-21.97 "जवाब आखिर में" sky-dive down into the forest
const S8 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [0, 34, -60], look: [0, 6, 0], fov: 44 }, { pos: [2, 12, -22], look: [0, 8, 0], fov: 42 }),
  body: <>{forest(f)}<RockSeat /><Hanuman f={f} t={t} at={[0, 2.2, 0]} sit arms={H_DHYAN} expr="calm" /></> }));
// 9 · 21.97-25.32 Hanuman in meditation, Ram naam
const S9 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [3, 9, -17], look: [0, 8.5, 0], fov: 40 }, { pos: [1.5, 9.4, -14], look: [0, 8.8, 0], fov: 38 }),
  body: <>{forest(f)}<RockSeat /><Hanuman f={f} t={t} at={[0, 2.2, 0]} sit arms={H_DHYAN} expr="calm" /><Petals3D f={f} r={10} h={18} n={30} /><Glow at={[0, 9, 1.5]} s={14} c="#FFE7A0" op={0.35} /></>,
  over: <><NameTag f={f} text="हनुमान जी" x={300} y={260} at={8} /><text x={270} y={200} textAnchor="middle" fontFamily="Rozha" fontSize={44} fill="#FFD23A" stroke="#7A3A00" strokeWidth={2} opacity={interpolate(f, [20, 40], [0, 0.9], cl)}>राम</text></> }));
// 10 · 25.32-28.26 proud Shani descends from a darkening sky
const S10 = SC((f, d, t) => { const k = Math.min(1, f / (d * 0.8)); return { sky: SKY_SH, fog: FOG_SH, dim: 0.8,
  cam: sh(f, d, { pos: [0, 11, -34], look: [-2, 14, -4], fov: 46 }, { pos: [1, 9, -32], look: [0, 9, -2], fov: 46 }),
  body: <>{forest(f)}<Shani f={f} t={t} at={[-4, 14 * (1 - k), -6]} rotY={-0.3} expr="fierce" arms={S_PROUD} /><ShaniAura f={f} at={[-4, 14 * (1 - k) + 10, -4]} /><Crow at={[-9, 18 - k * 4, -8]} s={1.2} f={f} fly rotY={0.6} />
    <RockSeat at={[8, 0, 2]} /><Hanuman f={f} t={t} at={[8, 2.2, 2]} sit arms={H_DHYAN} expr="calm" rotY={0.25} /></> }; });
// 11 · 28.26-31.9 "हनुमान! अब तुम पर मेरी दृष्टि पड़ेगी" two-shot, Shani right, Hanuman left
const S11 = SC((f, d, t) => ({ dim: 0.9,
  cam: sh(f, d, { pos: [0, 10, -40], look: [0, 8, 2], fov: 44 }, { pos: [0, 10, -36], look: [0, 8, 2], fov: 44 }),
  body: <>{forest(f)}<Shani f={f} t={t} at={[-7, 0, 3]} rotY={-0.55} expr="fierce" arms={S_PROUD} talk /><ShaniAura f={f} at={[-7, 10, 5]} s={0.7} />
    <RockSeat at={[8, 0, 2]} /><Hanuman f={f} t={t} at={[8, 2.2, 2]} sit arms={H_DHYAN} expr="calm" rotY={0.45} /></> }));
// 12 · 31.9-34.8 close on Shani: "मैं तुम्हारे सिर पर बैठूंगा"
const S12 = SC((f, d, t) => ({ dim: 0.9,
  cam: sh(f, d, { pos: [-3.5, 11.2, -12.5], look: [-7, 10.6, 3], fov: 34 }, { pos: [-4.5, 11, -11], look: [-7, 10.6, 3], fov: 32 }),
  body: <>{forest(f)}<Shani f={f} t={t} at={[-7, 0, 3]} rotY={-0.55} expr="fierce" arms={S_PROUD} talk /><ShaniAura f={f} at={[-7, 10, 5]} s={0.7} /></> }));
// 13 · 34.8-37.77 Hanuman opens his eyes, calm smile: "सिर पर? ये सिर तो प्रभु राम का है"
const S13 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [4.5, 11.5, -9], look: [8, 10.5, 2], fov: 34 }, { pos: [5.5, 11.3, -8], look: [8, 10.5, 2], fov: 32 }),
  body: <>{forest(f)}<RockSeat at={[8, 0, 2]} /><Hanuman f={f} t={t} at={[8, 2.2, 2]} sit arms={H_DHYAN} expr="smile" rotY={0.45} talk /><Glow at={[8, 11, 4]} s={9} c="#FFE7A0" op={0.3} /></> }));
// 14 · 37.77-40.61 standing now, pointing to his feet: "बैठना है तो पैरों में बैठिए"
const S14 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [2, 9, -24], look: [5, 7.5, 2], fov: 40 }, { pos: [3, 8.5, -21], look: [5, 7.5, 2], fov: 38 }),
  body: <>{forest(f)}<Hanuman f={f} t={t} at={[6, 0, 2]} rotY={0.4} arms={H_DOWN} expr="smile" talk /><Shani f={f} t={t} at={[-7, 0, 3]} rotY={-0.55} expr="angry" arms={S_PROUD} /></> }));
// 15 · 40.61-44.47 Shani won't listen; shrinks into a dark orb and lands on Hanuman's head
const S15 = SC((f, d, t) => { const k = Math.min(1, Math.max(0, (f - 25) / 55)); const sx = -7 + k * 13, sy = k * 13.6, ss = 1 - k * 0.7;
  return { dim: 0.85,
    cam: sh(f, d, { pos: [0, 10, -32], look: [0, 9, 2], fov: 44 }, { pos: [2, 11, -26], look: [4, 10, 2], fov: 42 }),
    body: <>{forest(f)}<Hanuman f={f} t={t} at={[6, 0, 2]} rotY={0.25} arms={H_STAND} expr="calm" /><Shani f={f} t={t} at={[sx, sy, 3 - k * 1]} rotY={-0.55 + k * 0.6} s={ss} sit={k > 0.85} expr="fierce" arms={S_PROUD} /><ShaniAura f={f} at={[sx, sy + 9 * ss, 4]} s={ss} /></>,
    post: <Flash f={f} a={d - 10} b={d + 4} c="#C8D0FF" peak={0.6} /> }; });
// 16 · 44.47-47.8 Shani on his head; Hanuman's eyes narrow, the hill beside him starts to rise
const S16 = SC((f, d, t) => { const k = Math.min(1, f / d);
  return { cam: sh(f, d, { pos: [-6, 6, -26], look: [3, 10, 2], fov: 44 }, { pos: [-4, 5, -22], look: [3, 11, 2], fov: 44 }),
    body: <>{forest(f)}<Hanuman f={f} t={t} at={[3, 0, 2]} arms={H_STAND} expr="fierce" /><Shani f={f} t={t} at={[3, 13.6, 2]} s={0.3} sit expr="fierce" arms={S_PROUD} /><ShaniAura f={f} at={[3, 16.5, 2]} s={0.3} />
      <Mountain at={[-14, -6 + k * 8, 14]} s={1.2} /><Dust at={[-14, 0, 14]} f={f} start={10} s={1.1} /></>,
    post: shake(f, 10, 1)[0] > 99 ? null : null }; });
// 17 · 47.8-49.77 low angle: Hanuman lifts the giant hill overhead, Shani squeezed between
const S17 = SC((f, d, t) => { const k = Math.min(1, f / (d * 0.6));
  return { cam: shk(sh(f, d, { pos: [0, 6, -44], look: [0, 14, 0], fov: 48 }, { pos: [0, 6, -40], look: [0, 14.5, 0], fov: 48 }), f, 24, 0.6),
    body: <>{forest(f)}<Hanuman f={f} t={t} at={[0, 0, 0]} arms={H_LIFT} expr="fierce" /><Shani f={f} t={t} at={[0, 13.4, 0.5]} s={0.3} expr="shock" arms={[{ sx: 0, sz: 150, el: 20 }, { sx: 0, sz: 150, el: 20 }]} />
      <group scale={1.3}><Mountain at={[0, 13.6 + k * 2.6, 0]} /></group></>,
    over: <Impact f={f} at={24} x={270} y={300} /> }; });
// 18 · 49.77-52.38 wide: Shani pinned under the hill, dust, boom
const S18 = SC((f, d, t) => ({
  cam: shk(sh(f, d, { pos: [16, 14, -34], look: [0, 4, 0], fov: 44 }, { pos: [12, 12, -28], look: [0, 4, 0], fov: 44 }), f, 8, 0.9),
  body: <>{forest(f)}<Pinned f={f} t={t} /><Hanuman f={f} t={t} at={[-12, 0, -2]} rotY={-0.9} arms={H_STAND} expr="fierce" /><Dust at={[0, 0, 0]} f={f} start={2} s={1.2} /></> }));
// 19 · 52.38-55.67 Shani begs: "क्षमा करो हनुमान। मैं वचन देता हूँ"
const S19 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [3, 8.6, -10], look: [3.5, 2.2, 0], fov: 36 }, { pos: [3.2, 8.2, -9], look: [3.5, 2.2, 0], fov: 34 }),
  body: <>{forest(f)}<Pinned f={f} t={t} talk expr="sad" /></> }));
// 20 · 55.67-58.3 "राम भक्तों को कभी नहीं सताऊंगा" OTS from behind Hanuman
const S20 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [6, 16, -26], look: [-2, 4, -2], fov: 42 }, { pos: [5, 15, -24], look: [-2, 4, -2], fov: 40 }),
  body: <>{forest(f)}<Pinned f={f} t={t} talk expr="sad" /><Hanuman f={f} t={t} at={[-8, 0, -6]} rotY={-1.1} arms={H_STAND} expr="calm" /></> }));
// 21 · 58.3-60.6 Hanuman lifts the hill away; Shani freed
const S21 = SC((f, d, t) => { const k = Math.min(1, f / d);
  return { cam: sh(f, d, { pos: [10, 12, -30], look: [0, 6, 0], fov: 44 }, { pos: [8, 14, -28], look: [0, 9, 0], fov: 46 }),
    body: <>{forest(f)}<ShaniLying f={f} expr="sad" /><Mountain at={[-2.8 - k * 4, 3.0 + k * 26, 0.8]} s={0.88} rot={[0.1, 0.4, 0]} /><Hanuman f={f} t={t} at={[-10, 0, -2]} rotY={-0.9} arms={[{ sx: 0, sz: 150, el: 20 }, BLESS]} expr="calm" /><Dust at={[0, 0, 0]} f={f} start={0} /></> }; });
// 22 · 60.6-64.0 "पर शनिदेव का पूरा शरीर घायल था" Shani lying hurt
const S22 = SC((f, d, t) => ({ dim: 0.9,
  cam: sh(f, d, { pos: [2, 10, -16], look: [1, 2, 0], fov: 40 }, { pos: [2, 9, -14], look: [1.5, 2, 0], fov: 38 }),
  body: <>{forest(f)}<ShaniLying f={f} expr="anguish" /></> }));
// 23 · 64.0-66.9 Hanuman kneels and pours oil on the wounds
const S23 = SC((f, d, t) => ({
  cam: sh(f, d, { pos: [3, 9, -14], look: [1.5, 3.5, 2], fov: 42 }, { pos: [3, 8.6, -12.5], look: [1.5, 3.5, 2], fov: 40 }),
  body: <>{forest(f)}<ShaniLying f={f} expr="sad" /><Hanuman f={f} t={t} at={[1.5, 0, 5.5]} rotY={0} sit arms={[{ sx: 75, sz: 8, el: 20 }, { sx: 60, sz: 18, el: 40 }]} expr="calm" />
    <Lota at={[2.4, 4.4, 2.6]} s={0.6} tilt={1.0} /><OilStream from={[1.6, 4.6, 2.4]} to={[1.5, 2.5, 0.2]} f={f} /><Glow at={[1.5, 2.6, 0]} s={6} c="#FFD060" op={0.6} /></> }));
// 24 · 66.9-69.53 golden glow, pain gone, Shani sits up relieved
const S24 = SC((f, d, t) => { const k = Math.min(1, f / (d * 0.7));
  return { cam: sh(f, d, { pos: [2, 10, -17], look: [1.5, 4, 2], fov: 42 }, { pos: [2, 9.6, -15.5], look: [1.5, 4.2, 2], fov: 40 }),
    body: <>{forest(f)}<ShaniLying f={f} expr={k > 0.5 ? 'smile' : 'calm'} /><Glow at={[0, 3, -2]} s={10 + k * 6} c="#FFD060" op={0.6} /><Petals3D f={f} r={10} h={18} n={30} /><Hanuman f={f} t={t} at={[1.5, 0, 5.5]} rotY={0} sit arms={[BLESS, { sx: 60, sz: 18, el: 40 }]} expr="smile" /></> }; });
// 25 · 69.53-70.93 "यही था जवाब" both standing, golden sky, impact
const S25 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 9, -36], look: [0, 9, 0], fov: 44 }, { pos: [0, 9, -33], look: [0, 9, 0], fov: 44 }),
  body: <>{forest(f)}<Hanuman f={f} t={t} at={[6, 0, 0]} rotY={0.3} arms={H_STAND} expr="smile" /><Shani f={f} t={t} at={[-6, 0, 0]} rotY={-0.3} arms="namaskar" expr="smile" /><Petals3D f={f} r={14} h={22} n={40} /></>,
  over: <Impact f={f} at={2} x={270} y={380} />, post: <Flash f={f} a={-2} b={8} /> }));
// 26 · 70.93-73.4 Shani's boon, wide: "आज से जो मुझे तेल चढ़ाएगा"
const S26 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [-3, 9, -24], look: [-1, 9, 0], fov: 42 }, { pos: [-2, 9.5, -20], look: [-1, 9.5, 0], fov: 40 }),
  body: <>{forest(f)}<Shani f={f} t={t} at={[0, 0, 0]} rotY={0} arms={S_ARMS} expr="smile" talk /><ShaniAura f={f} at={[0, 10, 2]} s={0.8} /></> }));
// 27 · 73.4-76.1 close: "उसके कष्ट मैं स्वयं हर लूंगा"
const S27 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0.8, 11.2, -12.5], look: [0, 10.6, 0], fov: 34 }, { pos: [0.4, 11, -11], look: [0, 10.6, 0], fov: 32 }),
  body: <>{forest(f)}<Shani f={f} t={t} at={[0, 0, 0]} rotY={0} arms={S_ARMS} expr="smile" talk /><Glow at={[0, 11, 2]} s={10} c="#FFD060" op={0.35} /></> }));
// 28 · 76.1-79.76 "इसीलिए मान्यता है, शनिवार को तेल चढ़ाइए" Shani Dham again
const S28 = SC((f, d) => { const a = -f / d * 0.5; return {
  cam: { pos: [Math.sin(a + 0.4) * 34, 32, -Math.cos(a + 0.4) * 34], look: [0, 5, 0], fov: 40 },
  body: <ShaniDham f={f} />,
  over: <Pill text="मान्यता" f={f} at={6} /> }; });
// 29 · 79.76-84.52 Hanuman Chalisa: Shani bows to Hanuman, petals
const S29 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [8, 9, -36], look: [0, 9, 0], fov: 44 }, { pos: [5, 9.5, -32], look: [0, 9, 0], fov: 44 }),
  body: <>{forest(f)}<Hanuman f={f} t={t} at={[5, 0, 2]} rotY={0.5} arms={H_STAND} expr="smile" /><Shani f={f} t={t} at={[-6, 0, 0]} rotY={-0.6} arms="namaskar" expr="smile" tilt={10} /><Petals3D f={f} r={14} h={24} n={50} /><Glow at={[5, 11, 4]} s={14} c="#FFE7A0" op={0.35} /></>,
  over: <Pill text="हनुमान चालीसा" f={f} at={60} /> }));
// 30 · 84.52-88.78 share CTA: Shani Dham at dusk with lamps
const S30 = SC((f, d) => ({ sky: 'linear-gradient(#E8906A 0%,#F2BE90 50%,#F6DEC0 100%)', fog: ['#F6DEC0', 400, 2600], dim: 0.85,
  cam: sh(f, d, { pos: [10, 34, -40], look: [0, 5, 0], fov: 40 }, { pos: [8, 30, -34], look: [0, 6, 0], fov: 38 }),
  body: <ShaniDham f={f} time="sunset" /> }));
// 31 · 88.78-96.4 end card: both deities, follow pill
const S31 = SC((f, d, t) => ({ sky: SKY_GOLD, fog: FOG_G,
  cam: sh(f, d, { pos: [0, 10, -40], look: [0, 9, 0], fov: 44 }, { pos: [0, 10, -36], look: [0, 9.5, 0], fov: 44 }),
  body: <>{forest(f)}<Hanuman f={f} t={t} at={[5.5, 0, 0]} rotY={0.25} arms={H_STAND} expr="smile" /><Shani f={f} t={t} at={[-5.5, 0, 0]} rotY={-0.25} arms={S_ARMS} expr="smile" /><Petals3D f={f} r={16} h={26} n={60} /></>,
  over: <FollowPill f={f} at={60} /> }));

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 2.5, C: S1 }, { s: 2.5, e: 5.32, C: S2 }, { s: 5.32, e: 7.85, C: S3 }, { s: 7.85, e: 10.69, C: S4 }, { s: 10.69, e: 12.26, C: S5 },
  { s: 12.26, e: 15.9, C: S6 }, { s: 15.9, e: 19.44, C: S7 }, { s: 19.44, e: 21.97, C: S8 }, { s: 21.97, e: 25.32, C: S9 }, { s: 25.32, e: 28.26, C: S10 },
  { s: 28.26, e: 31.9, C: S11 }, { s: 31.9, e: 34.8, C: S12 }, { s: 34.8, e: 37.77, C: S13 }, { s: 37.77, e: 40.61, C: S14 }, { s: 40.61, e: 44.47, C: S15 },
  { s: 44.47, e: 47.8, C: S16 }, { s: 47.8, e: 49.77, C: S17 }, { s: 49.77, e: 52.38, C: S18 }, { s: 52.38, e: 55.67, C: S19 }, { s: 55.67, e: 58.3, C: S20 },
  { s: 58.3, e: 60.6, C: S21 }, { s: 60.6, e: 64.0, C: S22 }, { s: 64.0, e: 66.9, C: S23 }, { s: 66.9, e: 69.53, C: S24 }, { s: 69.53, e: 70.93, C: S25 },
  { s: 70.93, e: 73.4, C: S26 }, { s: 73.4, e: 76.1, C: S27 }, { s: 76.1, e: 79.76, C: S28 }, { s: 79.76, e: 84.52, C: S29 }, { s: 84.52, e: 88.78, C: S30 },
  { s: 88.78, e: 96.4, C: S31 },
];
