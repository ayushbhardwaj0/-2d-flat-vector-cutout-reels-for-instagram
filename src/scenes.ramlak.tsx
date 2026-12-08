// राम ने लक्ष्मण को मृत्युदंड क्यों दिया? — paper-cutout puppets (Higgsfield sheets) inside 3D Ayodhya sets. 135.6 s.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3 } from './toon/kit3d';
import { Puppet, useTextures, TexMap } from './toon/puppet';
import { AyodhyaExterior, SarayuGhat } from './toon/ayodhya';
import { PalaceHall } from './toon/vidura';
import { ForestSet } from './toon/shani-sets';
import { Clouds } from './toon/sky';
import { glowTex } from './toon/kit3d';
import * as THREE from 'three';
import { LightOrb } from './toon/ganesh';
import { StormSky, Lightning } from './toon/storm';
import { Impact, shake, addV, NameTag, FollowPill, Petals3D, Embers } from './toon/fx';
import { SKY, SKY_FOG } from './toon/sky';
import { FPS } from './theme';

type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sh = (f: number, d: number, a: Shot, b: Shot): Shot => { const t = Math.min(1, Math.max(0, f / d)); return { pos: lerpV(a.pos, b.pos, t), look: lerpV(a.look, b.look, t), fov: (a.fov ?? 40) + ((b.fov ?? 40) - (a.fov ?? 40)) * t }; };
const shk = (s: Shot, f: number, at: number, amp = 0.6): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });

const NAMES = ['ram_p1', 'ram_p2', 'ram_p3', 'ram_p4', 'ram_p5', 'ram_p6', 'ram_t1', 'ram_t2', 'ram_t3', 'ram_t4', 'ram_t5',
  'lak_p1', 'lak_p2', 'lak_p3', 'lak_p4', 'lak_p5', 'lak_p6', 'lak_t1', 'lak_t2', 'lak_t3', 'lak_t5',
  'kal_p1', 'kal_p2', 'kal_p3', 'kal_p4', 'kal_p5', 'kal_p6', 'kal_t5', 'dur_p1', 'dur_p2', 'dur_p3', 'dur_p4', 'dur_p5', 'dur_p6',
  'rishi_t1', 'rishi_t5', 'brahma_t1',
  'patch/ram_p1_mouth', 'patch/ram_p4_mouth', 'patch/ram_p1_eyes', 'patch/ram_p6_mouth', 'patch/lak_p1_mouth', 'patch/kal_p1_mouth', 'patch/kal_p3_mouth', 'patch/dur_p1_mouth', 'patch/dur_p3_mouth', 'patch/dur_p4_mouth'];

const SKY_NIGHT = 'linear-gradient(#050A1E 0%,#0E1A40 50%,#1E2E5E 100%)', FOG_NIGHT: [string, number, number] = ['#0E1630', 300, 2400];
const SKY_HALL = '#2A1810', FOG_HALL: [string, number, number] = ['#2A1810', 80, 260];
const SKY_GOLD = 'linear-gradient(#E88A2A 0%,#F2C070 45%,#FCE8B8 100%)', FOG_GOLD: [string, number, number] = ['#FCE8B8', 500, 3000];
const L_DAY = <><hemisphereLight args={['#DCE6FF', '#5A4A3A', 1.1]} /><directionalLight position={[-50, 70, -70]} intensity={2.4} color="#FFF0DC" castShadow /><directionalLight position={[40, 30, 60]} intensity={1.1} color="#BFD4FF" /><ambientLight intensity={0.3} /></>;
const L_NIGHT = <><hemisphereLight args={['#8A9AD0', '#2A2A34', 1.0]} /><directionalLight position={[-40, 60, -60]} intensity={1.2} color="#AFC0FF" /><ambientLight intensity={0.3} /></>;
const L_SUNSET = <><hemisphereLight args={['#FFD0A8', '#4A3A3A', 1.0]} /><directionalLight position={[-60, 30, 80]} intensity={2.2} color="#FFB070" castShadow /><ambientLight intensity={0.3} /></>;
const L_STORM = <><hemisphereLight args={['#C08080', '#2A1418', 0.9]} /><directionalLight position={[-40, 60, -60]} intensity={1.4} color="#FFB0A0" /><ambientLight intensity={0.3} /></>;

const Pill: React.FC<{ text: string; f: number; at?: number; y?: number }> = ({ text, f, at = 3, y = 252 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.2 + 36;
  return <g transform={`translate(22,${y - (1 - k) * 10})`} opacity={k}><rect x={3} y={4} width={w} height={30} rx={15} fill="#1A0C04" opacity={0.4} /><rect width={w} height={30} rx={15} fill="#FBF7EE" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#2A1608">{text}</text></g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF8E8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))), pointerEvents: 'none' }} />;

type Body = (f: number, d: number, t: number, tx: TexMap) => { cam: Shot; body: React.ReactNode; over?: React.ReactNode; post?: React.ReactNode; sky?: string; fog?: [string, number, number]; light?: React.ReactNode };
const SC = (fn: Body): React.FC<SP> => ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / FPS, d = Math.max(1, Math.round(dur));
  const tx = useTextures('rl', NAMES);
  if (!tx) return <AbsoluteFill style={{ background: '#000' }} />;
  const r = fn(f, d, t, tx);
  return <AbsoluteFill><Scene3D fadeIn={t0 === 0 ? 0 : 4} sky={r.sky ?? SKY.day} fog={r.fog ?? [SKY_FOG.day, 600, 3600]} overlay={r.over}><CamRig shot={r.cam} float={1.4} />{r.light ?? L_DAY}{r.body}</Scene3D>{r.post}</AbsoluteFill>;
};
/* divine realm: golden cloud floor + glowing sky */
const Divine: React.FC<{ f: number }> = ({ f }) => <>
  <hemisphereLight args={['#FFF2D0', '#C8A070', 1.2]} />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}><planeGeometry args={[3000, 3000]} /><meshBasicMaterial color="#FFF0D4" /></mesh>
  {Array.from({ length: 40 }, (_, i) => { const a = i * 2.39, r = 14 + (i % 9) * 9; return <mesh key={i} position={[Math.cos(a) * r, -0.6, Math.sin(a) * r + 30]} scale={[6 + (i % 4) * 2, 2.2, 5 + (i % 3) * 2]}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color={i % 2 ? '#FFFFFF' : '#FFF4DC'} /></mesh>; })}
  <Clouds f={f} time="sunset" radius={500} height={160} />
  <sprite position={[0, 40, 200]} scale={[220, 220, 1]}><spriteMaterial map={glowTex()} color="#FFE6A0" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
</>;
/* hall at night with lamps: palace interior (throne at z 14) */
const Hall: React.FC<{ f: number }> = ({ f }) => <PalaceHall f={f} />;
const HALL = { sky: SKY_HALL, fog: FOG_HALL, light: <></> };

/* ---------------- SCENES ---------------- */
// 1 · 0–2.2 cold open: Ram crying, calls "लक्ष्मण" (crying pose ↔ talk)
const S1 = SC((f, d, t, tx) => ({ ...HALL,
  cam: shk(sh(f, d, { pos: [0, 8.6, -13], look: [0, 8.2, 0], fov: 40 }, { pos: [0, 8.6, -11.5], look: [0, 8.2, 0], fov: 38 }), f, 2, 0.4),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p4" lip="ram_p4_mouth" who="ram" t={t} f={f} h={11} /></>, over: <Impact f={f} at={2} x={270} y={380} color="#FFD8B0" /> }));
// 2 · 2.2–5.2 "मैं तुम्हें मृत्युदंड देता हूँ" — Ram (left) & Lakshman bowing (right)
const S2 = SC((f, d, t, tx) => ({ ...HALL,
  cam: shk(sh(f, d, { pos: [0, 7, -24], look: [0, 6.2, 0], fov: 42 }, { pos: [0, 7, -21], look: [0, 6.2, 0], fov: 42 }), f, 40, 0.5),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p6" lip="ram_p6_mouth" who="ram" t={t} f={f} at={[2.9, 0, 0]} h={11} /><Puppet tx={tx} img="lak_p3" f={f} at={[-2.9, 0, 0]} h={10.6} /></> }));
// 3 · 5.2–8.2 "हाँ, ये शब्द खुद श्री राम के थे" — Lakshman, tears, smiling
const S3 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0.5, 7.8, -15], look: [0, 7, 0], fov: 40 }, { pos: [0.3, 7.8, -13], look: [0, 7.2, 0], fov: 40 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="lak_p4" f={f} h={10.6} /></> }));
// 4 · 8.2–12.8 flashback: the brothers walking through the forest of exile
const S4 = SC((f, d, t, tx) => { const k = f / d; return {
  cam: sh(f, d, { pos: [-6, 7, -26], look: [0, 6, 2], fov: 44 }, { pos: [-3, 7, -23], look: [2, 6, 2], fov: 44 }),
  body: <><ForestSet f={f} tree={false} /><Puppet tx={tx} img="ram_t3" walk={0.6} f={f} at={[-3 + k * 3, 0, 0]} h={11} /><Puppet tx={tx} img="lak_t3" walk={0.6} f={f} at={[3.5 + k * 3, 0, 1.5]} h={10.6} /></>,
  over: <Pill text="वनवास · 14 वर्ष" f={f} at={8} /> }; });
// 5 · 12.8–16 "आखिर क्यों?" — Ram eyes closed in grief, slow push
const S5 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 8, -16], look: [0, 7.6, 0], fov: 40 }, { pos: [0, 8.4, -12], look: [0, 8, 0], fov: 38 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p4" f={f} h={11} /></> }));
// 6 · 16–19.6 "क्या लक्ष्मण ने कोई अपराध किया था?" — Lakshman standing guard at the night gate
const S6 = SC((f, d, t, tx) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [6, 6, -24], look: [0, 7, 2], fov: 44 }, { pos: [3, 6, -20], look: [0, 7, 2], fov: 44 }),
  body: <><AyodhyaExterior f={f} time="night" /><Puppet tx={tx} img="lak_p1" f={f} at={[0, 2.1, -3]} h={10.6} tint="#C8CCE8" /></> }));
// 7 · 19.6–24.3 "जवाब आखिर में..." — the hooded figure, eyes glowing
const S7 = SC((f, d, t, tx) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [0, 7, -24], look: [0, 6.5, 0], fov: 42 }, { pos: [0, 7, -20], look: [0, 6.8, 0], fov: 40 }),
  body: <><AyodhyaExterior f={f} time="night" /><Puppet tx={tx} img="kal_p6" f={f} at={[0, 2.1, -6]} h={11} /></> }));
// 8 · 24.3–27.6 "रावण वध के बाद अयोध्या में राम राज्य था" — palace wide, bright day
const S8 = SC((f, d) => ({ light: L_DAY,
  cam: sh(f, d, { pos: [20, 30, -90], look: [0, 16, 8], fov: 46 }, { pos: [10, 22, -74], look: [0, 16, 8], fov: 46 }),
  body: <AyodhyaExterior f={f} time="day" />, over: <Pill text="अयोध्या · रामराज्य" f={f} at={8} /> }));
// 9 · 27.6–31.6 "एक दिन महल के द्वार पर एक तपस्वी आया" — Kaal walks to the gate
const S9 = SC((f, d, t, tx) => { const k = f / d; return {
  cam: sh(f, d, { pos: [-14, 8, -40], look: [0, 7, -6], fov: 44 }, { pos: [-10, 8, -34], look: [0, 7, -6], fov: 44 }),
  body: <><AyodhyaExterior f={f} time="day" /><Puppet tx={tx} img="kal_p4" walk={0.5} f={f} at={[-10 + k * 9, 0, -10]} h={11} flip /></> }; });
// 10 · 31.6–34.3 "आँखों में अजीब सी ठंडक थी" — close-up of Kaal
const S10 = SC((f, d, t, tx) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [0, 5.4, -11], look: [0, 5.2, 0], fov: 40 }, { pos: [0, 5.6, -9.5], look: [0, 5.6, 0], fov: 38 }),
  body: <><AyodhyaExterior f={f} time="night" /><group position={[0, 0, -2]}><Puppet tx={tx} img="kal_t5" f={f} h={9} shadow={false} /></group></> }));
// 11 · 34.3–40.6 Kaal to Ram: "राम, मुझे आपसे अकेले में बात करनी है..." — two-shot in the hall
const S11 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 7, -25], look: [0, 6.3, 0], fov: 42 }, { pos: [-2, 7, -22], look: [-1, 6.3, 0], fov: 42 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="kal_p1" lip="kal_p1_mouth" who="kal" t={t} f={f} at={[-2.9, 0, 0]} h={11} /><Puppet tx={tx} img="ram_p1" eyes="ram_p1_eyes" f={f} at={[2.9, 0, 0]} h={11} /></>,
  over: <NameTag f={f} text="तपस्वी" x={150} y={300} at={6} hold={60} /> }));
// 12 · 40.6–43.5 "तो उसे मृत्युदंड देना होगा" — warning finger, close
const S12 = SC((f, d, t, tx) => ({ ...HALL,
  cam: shk(sh(f, d, { pos: [0.4, 8, -15], look: [0, 7.2, 0], fov: 40 }, { pos: [0.2, 8.2, -12.5], look: [0, 7.6, 0], fov: 38 }), f, 6, 0.3),
  body: <><Hall f={f} /><Puppet tx={tx} img="kal_p3" lip="kal_p3_mouth" who="kal" t={t} f={f} h={11} /></> }));
// 13 · 43.5–46.1 "राम ने वचन दे दिया" — Ram raises his hand
const S13 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 7.6, -16], look: [0, 6.8, 0], fov: 40 }, { pos: [0, 7.6, -14], look: [0, 7, 0], fov: 40 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p5" f={f} h={11} /></> }));
// 14 · 46.1–48.5 "और द्वार पर पहरा दिया लक्ष्मण ने" — Lakshman at the closed palace gate, day
const S14 = SC((f, d, t, tx) => ({
  cam: sh(f, d, { pos: [0, 9, -44], look: [0, 10, 4], fov: 46 }, { pos: [0, 8.6, -38], look: [0, 9.4, 4], fov: 46 }),
  body: <><AyodhyaExterior f={f} time="day" /><Puppet tx={tx} img="lak_p1" f={f} at={[0, 2.1, -3]} h={10.6} /></>,
  over: <NameTag f={f} text="लक्ष्मण" x={300} y={300} at={6} /> }));
// 15 · 48.5–51.6 "वो तपस्वी कोई साधारण संत नहीं था" — glowing eyes, dark
const S15 = SC((f, d, t, tx) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [0, 6.6, -17], look: [0, 6.4, 0], fov: 42 }, { pos: [0, 7, -13], look: [0, 7, 0], fov: 40 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="kal_p6" f={f} h={11} tint="#B8C0E8" /></> }));
// 16 · 51.6–54.0 "वो था स्वयं काल" — hood back, thunder + flash
const S16 = SC((f, d, t, tx) => ({ sky: SKY.krodh, fog: ['#3A1E22', 300, 2000], light: L_STORM,
  cam: shk(sh(f, d, { pos: [0, 4, -20], look: [0, 8, 0], fov: 46 }, { pos: [0, 4.4, -17], look: [0, 8, 0], fov: 46 }), f, 2, 0.6),
  body: <><StormSky f={f} centre={[0, 20, 60]} mood="dark" /><mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[800, 800]} /><meshBasicMaterial color="#2A1A1A" /></mesh><Puppet tx={tx} img="kal_p5" f={f} h={12} glow="#6A7AFF" /><Lightning f={f} from={[-20, 60, 40]} to={[-8, 10, 20]} at={4} len={10} /></>,
  over: <><Impact f={f} at={4} x={270} y={360} color="#C8D0FF" /><NameTag f={f} text="काल" x={300} y={280} at={10} /></>, post: <Flash f={f} a={0} b={8} c="#E0E8FF" peak={0.7} /> }));
// 17 · 54.0–56.2 "तभी द्वार पर पहुँचे महर्षि दुर्वासा" — Durvasa storms in
const S17 = SC((f, d, t, tx) => { const k = f / d; return {
  cam: sh(f, d, { pos: [14, 8, -40], look: [0, 7, -8], fov: 44 }, { pos: [10, 8, -34], look: [0, 7, -8], fov: 44 }),
  body: <><AyodhyaExterior f={f} time="day" /><Puppet tx={tx} img="dur_p5" walk={1} f={f} at={[12 - k * 10, 0, -12]} h={11} /><Puppet tx={tx} img="lak_p1" f={f} at={[-3, 2.1, -3]} h={10.6} /></>,
  over: <NameTag f={f} text="महर्षि दुर्वासा" x={330} y={300} at={4} /> }; });
// 18 · 56.2–60.6 "लक्ष्मण! मुझे अभी राम से मिलना है!" — confrontation at the gate
const S18 = SC((f, d, t, tx) => ({
  cam: sh(f, d, { pos: [0, 7.6, -30], look: [0, 7, -4], fov: 42 }, { pos: [0, 7.6, -27], look: [0, 7, -4], fov: 42 }),
  body: <><AyodhyaExterior f={f} time="day" /><Puppet tx={tx} img="dur_p3" lip="dur_p3_mouth" who="dur" t={t} f={f} at={[2.9, 0, -7]} h={11} /><Puppet tx={tx} img="lak_p1" f={f} at={[-2.9, 0, -6]} h={10.6} flip /></> }));
// 19 · 60.6–63.4 "रोका तो पूरी अयोध्या को श्राप दे दूँगा!" — staff raised, angry sky
const S19 = SC((f, d, t, tx) => ({ sky: SKY.krodh, fog: ['#5A2A1A', 400, 2400], light: L_STORM,
  cam: shk(sh(f, d, { pos: [0, 3.4, -20], look: [0, 9, -4], fov: 48 }, { pos: [0, 3.8, -17], look: [0, 9, -4], fov: 46 }), f, 4, 0.6),
  body: <><AyodhyaExterior f={f} time="dusk" /><StormSky f={f} centre={[0, 30, 60]} mood="krodh" /><Puppet tx={tx} img="dur_p4" lip="dur_p4_mouth" who="dur" t={t} f={f} at={[0, 0, -6]} h={12} /><Lightning f={f} from={[20, 70, 40]} to={[8, 20, 20]} at={8} len={10} /></>,
  over: <Impact f={f} at={4} x={270} y={330} color="#FFB080" /> }));
// 20 · 63.4–65.4 "एक तरफ भाई का वचन" — Ram & Kaal inside (brother's promise)
const S20 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 7, -24], look: [0, 6.3, 0], fov: 42 }, { pos: [0, 7, -22], look: [0, 6.3, 0], fov: 42 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="kal_p1" f={f} at={[-2.9, 0, 0]} h={11} /><Puppet tx={tx} img="ram_p1" eyes="ram_p1_eyes" f={f} at={[2.9, 0, 0]} h={11} /></> }));
// 21 · 65.4–68.0 "दूसरी तरफ पूरी अयोध्या" — city wide under the angry sky
const S21 = SC((f, d) => ({ sky: SKY.dusk, fog: ['#C88A7A', 500, 3000], light: L_SUNSET,
  cam: sh(f, d, { pos: [-30, 60, -150], look: [0, 10, 60], fov: 50 }, { pos: [-16, 50, -130], look: [0, 10, 60], fov: 50 }),
  body: <AyodhyaExterior f={f} time="dusk" /> }));
// 22 · 68.0–72.6 "लक्ष्मण ने एक पल सोचा... और खुद मौत चुन ली" — eyes closed, hands joined
const S22 = SC((f, d, t, tx) => ({ sky: SKY.dusk, fog: ['#C88A7A', 300, 2400], light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 7.6, -18], look: [0, 7, -3], fov: 40 }, { pos: [0, 8, -14], look: [0, 7.6, -3], fov: 38 }),
  body: <><AyodhyaExterior f={f} time="dusk" /><Puppet tx={tx} img="lak_p3" f={f} at={[0, 2.1, -3]} h={10.6} /></> }));
// 23 · 72.6–74.2 "वो भीतर चले गए" — Lakshman walks through the opened gate
const S23 = SC((f, d, t, tx) => { const k = f / d; return {
  cam: sh(f, d, { pos: [-12, 8, -30], look: [0, 8, 2], fov: 44 }, { pos: [-9, 8, -26], look: [0, 8, 2], fov: 44 }),
  body: <><AyodhyaExterior f={f} time="day" open /><Puppet tx={tx} img="lak_p6" walk={0.7} f={f} at={[-4 + k * 4, 2.1, -4 + k * 5]} h={10.6} /></> }; });
// 24 · 74.2–77.7 "भैया, महर्षि दुर्वासा द्वार पर हैं" — Lakshman speaks, Ram turns
const S24 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 7, -24], look: [0, 6.3, 0], fov: 42 }, { pos: [0, 7, -21], look: [0, 6.3, 0], fov: 42 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="lak_p1" lip="lak_p1_mouth" who="lak" t={t} f={f} at={[-2.9, 0, 0]} h={10.6} /><Puppet tx={tx} img="ram_p1" eyes="ram_p1_eyes" f={f} at={[2.9, 0, 0]} h={11} /><Puppet tx={tx} img="kal_p1" f={f} at={[0, 0, 8]} h={11} opacity={Math.max(0, 1 - f / 40)} /></> }));
// 25 · 77.7–81.4 "राम जड़ हो गए। वचन टूट चुका था।" — Ram frozen, slow push + heartbeat shake
const S25 = SC((f, d, t, tx) => ({ ...HALL,
  cam: shk(sh(f, d, { pos: [0, 8, -18], look: [0, 7.6, 0], fov: 40 }, { pos: [0, 8.6, -12], look: [0, 8.4, 0], fov: 36 }), f, 52, 0.4),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p1" eyes="ram_p1_eyes" f={f} h={11} sway={0.2} /></>, post: <Flash f={f} a={50} b={60} c="#000" peak={0.35} /> }));
// 26 · 81.4–86.0 "गुरु वशिष्ठ बोले: त्याग ही मृत्युदंड के बराबर है" — the guru
const S26 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0, 7.6, -17], look: [0, 7, 0], fov: 40 }, { pos: [0, 7.8, -14.5], look: [0, 7.2, 0], fov: 40 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="rishi_t1" f={f} h={11} /></>, over: <NameTag f={f} text="गुरु वशिष्ठ" x={300} y={300} at={6} /> }));
// 27 · 86.0–90.0 "लक्ष्मण, आज से मैं तुम्हारा त्याग करता हूँ" — Ram weeping
const S27 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [0.4, 8.4, -14], look: [0, 8, 0], fov: 40 }, { pos: [0.2, 8.6, -12], look: [0, 8.2, 0], fov: 38 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="ram_p4" lip="ram_p4_mouth" who="ram" t={t} f={f} h={11} /></> }));
// 28 · 90.0–94.2 "भैया, आपका वचन मेरे प्राणों से बड़ा है" — Lakshman, tears, smiling
const S28 = SC((f, d, t, tx) => ({ ...HALL,
  cam: sh(f, d, { pos: [-0.4, 8, -14], look: [0, 7.6, 0], fov: 40 }, { pos: [-0.2, 8.2, -12], look: [0, 7.8, 0], fov: 38 }),
  body: <><Hall f={f} /><Puppet tx={tx} img="lak_p1" lip="lak_p1_mouth" who="lak" t={t} f={f} h={10.6} /></> }));
// 29 · 94.2–97.8 "लक्ष्मण सीधे सरयू के तट पर गए" — walking down the ghat at sunset
const S29 = SC((f, d, t, tx) => { const k = f / d; return { sky: SKY.sunset, fog: [SKY_FOG.sunset, 400, 3000], light: L_SUNSET,
  cam: sh(f, d, { pos: [-16, 9, -20], look: [0, 4, 10], fov: 46 }, { pos: [-12, 8, -16], look: [2, 4, 12], fov: 46 }),
  body: <><SarayuGhat f={f} time="sunset" /><Puppet tx={tx} img="lak_p6" walk={0.7} f={f} at={[-4 + k * 6, 2.1 - k * 1.5, -2 + k * 6]} h={10.6} tint="#FFE4CC" /></>,
  over: <Pill text="सरयू तट" f={f} at={6} /> }; });
// 30 · 97.8–100.2 "ध्यान लगाया और जल में विलीन हो गए" — meditating on the water, fading into light
const S30 = SC((f, d, t, tx) => { const k = interpolate(f, [d * 0.3, d], [1, 0], cl); return { sky: SKY.sunset, fog: [SKY_FOG.sunset, 400, 3000], light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 6, -16], look: [0, 4, 14], fov: 44 }, { pos: [0, 7, -12], look: [0, 5, 14], fov: 42 }),
  body: <><SarayuGhat f={f} time="sunset" /><Puppet tx={tx} img="lak_p5" f={f} at={[0, -1.2 + (1 - k) * 2, 16]} h={6.4} glow="#FFD080" opacity={k} shadow={false} /><LightOrb at={[0, 3 + (1 - k) * 10, 16]} s={0.6 + (1 - k) * 1.8} f={f} /></> }; });
// 31 · 100.2–102.6 "देवताओं ने फूल बरसाए" — petals over the river, light rising
const S31 = SC((f, d) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 10, -10], look: [0, 20, 20], fov: 50 }, { pos: [0, 12, -6], look: [0, 26, 20], fov: 50 }),
  body: <><SarayuGhat f={f} time="sunset" /><LightOrb at={[0, 14 + f * 0.2, 20]} s={2.6} f={f} /><Petals3D f={f} centre={[0, 0, 8]} r={20} h={40} n={90} /></> }));
// 32 · 102.6–104.1 "यही था जवाब" — Kaal's face, source pill
const S32 = SC((f, d, t, tx) => ({ sky: SKY_NIGHT, fog: FOG_NIGHT, light: L_NIGHT,
  cam: sh(f, d, { pos: [0, 5.4, -11], look: [0, 5.2, 0], fov: 40 }, { pos: [0, 5.6, -9.8], look: [0, 5.6, 0], fov: 38 }),
  body: <><Hall f={f} /><group position={[0, 0, -2]}><Puppet tx={tx} img="kal_t5" f={f} h={9} shadow={false} /></group></>,
  over: <Pill text="वाल्मीकि रामायण · उत्तरकांड" f={f} at={2} /> }));
// 33 · 104.1–107.6 "काल असल में ब्रह्मा जी का संदेश लाया था" — Brahma in Swarga
const S33 = SC((f, d, t, tx) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: <></>,
  cam: sh(f, d, { pos: [0, 9, -24], look: [0, 8, 4], fov: 44 }, { pos: [0, 9, -20], look: [0, 8, 4], fov: 42 }),
  body: <><Divine f={f} /><Puppet tx={tx} img="brahma_t1" f={f} at={[0, 0, 4]} h={12} glow="#FFE090" /><Petals3D f={f} r={16} h={24} n={30} /></>,
  over: <NameTag f={f} text="ब्रह्मा जी" x={300} y={300} at={6} /> }));
// 34 · 107.6–111.7 "धरती पर राम का समय पूरा हो चुका था" — Ram blessing, golden light
const S34 = SC((f, d, t, tx) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 7.6, -20], look: [0, 7, 0], fov: 42 }, { pos: [0, 8, -16], look: [0, 7.6, 0], fov: 40 }),
  body: <><AyodhyaExterior f={f} time="sunset" /><Puppet tx={tx} img="ram_t2" f={f} at={[0, 2.1, -4]} h={11} glow="#FFD080" /></> }));
// 35 · 111.7–115.0 "शेषनाग के अवतार लक्ष्मण को सबसे पहले लौटना था" — Lakshman rising in light
const S35 = SC((f, d, t, tx) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: <></>,
  cam: sh(f, d, { pos: [0, 8, -20], look: [0, 9, 4], fov: 44 }, { pos: [0, 10, -18], look: [0, 12, 4], fov: 44 }),
  body: <><Divine f={f} /><Puppet tx={tx} img="lak_p5" f={f} at={[0, 2 + f * 0.03, 4]} h={7} glow="#FFE090" shadow={false} /><Petals3D f={f} r={14} h={24} n={30} /></> }));
// 36 · 115.0–118.8 "लक्ष्मण के बिना राम भी नहीं रुके" — Ram walks to the river
const S36 = SC((f, d, t, tx) => { const k = f / d; return { sky: SKY.sunset, fog: [SKY_FOG.sunset, 400, 3000], light: L_SUNSET,
  cam: sh(f, d, { pos: [14, 8, -18], look: [0, 4, 10], fov: 46 }, { pos: [10, 8, -14], look: [-2, 4, 12], fov: 46 }),
  body: <><SarayuGhat f={f} time="sunset" /><Puppet tx={tx} img="ram_t4" walk={0.6} f={f} at={[3 - k * 4, 2.1 - k * 1.4, -2 + k * 6]} h={11} tint="#FFE4CC" flip /></> }; });
// 37 · 118.8–122.6 "कुछ ही दिन बाद श्री राम भी सरयू में समा गए" — Ram glowing over the water
const S37 = SC((f, d, t, tx) => { const k = interpolate(f, [d * 0.3, d], [1, 0.15], cl); return { sky: SKY_GOLD, fog: FOG_GOLD, light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 6, -16], look: [0, 5, 14], fov: 44 }, { pos: [0, 8, -12], look: [0, 8, 14], fov: 42 }),
  body: <><SarayuGhat f={f} time="sunset" /><Puppet tx={tx} img="ram_p5" f={f} at={[0, -1 + (1 - k) * 4, 16]} h={9} glow="#FFE090" opacity={k} shadow={false} /><LightOrb at={[0, 6 + (1 - k) * 10, 16]} s={1 + (1 - k) * 2} f={f} /><Petals3D f={f} centre={[0, 0, 12]} r={14} h={26} n={40} /></> }; });
// 38 · 122.6–127.0 CTA: "अपने उस भाई को ये भेजिए..." — the brothers together in Swarga
const S38 = SC((f, d, t, tx) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: <></>,
  cam: sh(f, d, { pos: [0, 7.4, -26], look: [0, 6.4, 4], fov: 42 }, { pos: [0, 7.4, -23], look: [0, 6.4, 4], fov: 42 }),
  body: <><Divine f={f} /><Puppet tx={tx} img="ram_t2" f={f} at={[2.6, 0, 4]} h={11} glow="#FFE090" /><Puppet tx={tx} img="lak_t1" f={f} at={[-2.6, 0, 4]} h={10.6} glow="#FFE090" /><Petals3D f={f} r={16} h={24} n={40} /></> }));
// 39 · 127.0–135.6 end card: follow + "जय श्री राम"
const S39 = SC((f, d, t, tx) => ({ sky: SKY_GOLD, fog: FOG_GOLD, light: L_SUNSET,
  cam: sh(f, d, { pos: [0, 8, -30], look: [0, 7, 4], fov: 44 }, { pos: [0, 8, -25], look: [0, 7, 4], fov: 44 }),
  body: <><AyodhyaExterior f={f} time="sunset" /><Puppet tx={tx} img="ram_t2" f={f} at={[2.6, 2.1, -4]} h={11} /><Puppet tx={tx} img="lak_t1" f={f} at={[-2.6, 2.1, -4]} h={10.6} /><Petals3D f={f} centre={[0, 0, -4]} r={16} h={24} n={50} /></>,
  over: <FollowPill f={f} at={60} /> }));

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 2.2, C: S1 }, { s: 2.2, e: 5.2, C: S2 }, { s: 5.2, e: 8.2, C: S3 }, { s: 8.2, e: 12.8, C: S4 }, { s: 12.8, e: 16.0, C: S5 },
  { s: 16.0, e: 19.6, C: S6 }, { s: 19.6, e: 24.3, C: S7 }, { s: 24.3, e: 27.6, C: S8 }, { s: 27.6, e: 31.6, C: S9 }, { s: 31.6, e: 34.3, C: S10 },
  { s: 34.3, e: 40.6, C: S11 }, { s: 40.6, e: 43.5, C: S12 }, { s: 43.5, e: 46.1, C: S13 }, { s: 46.1, e: 48.5, C: S14 }, { s: 48.5, e: 51.6, C: S15 },
  { s: 51.6, e: 54.0, C: S16 }, { s: 54.0, e: 56.2, C: S17 }, { s: 56.2, e: 60.6, C: S18 }, { s: 60.6, e: 63.4, C: S19 }, { s: 63.4, e: 65.4, C: S20 },
  { s: 65.4, e: 68.0, C: S21 }, { s: 68.0, e: 72.6, C: S22 }, { s: 72.6, e: 74.2, C: S23 }, { s: 74.2, e: 77.7, C: S24 }, { s: 77.7, e: 81.4, C: S25 },
  { s: 81.4, e: 86.0, C: S26 }, { s: 86.0, e: 90.0, C: S27 }, { s: 90.0, e: 94.2, C: S28 }, { s: 94.2, e: 97.8, C: S29 }, { s: 97.8, e: 100.2, C: S30 },
  { s: 100.2, e: 102.6, C: S31 }, { s: 102.6, e: 104.1, C: S32 }, { s: 104.1, e: 107.6, C: S33 }, { s: 107.6, e: 111.7, C: S34 }, { s: 111.7, e: 115.0, C: S35 },
  { s: 115.0, e: 118.8, C: S36 }, { s: 118.8, e: 122.6, C: S37 }, { s: 122.6, e: 127.0, C: S38 }, { s: 127.0, e: 135.6, C: S39 },
];
