// एकलव्य को किसने मारा? — 3D toon reel (172.9 s). Script blueprint: cold-open cry + climax, twist, क्यों?, stakes, promise,
// story, climax revisited (Kurukshetra night), answer, source + modern payoff (Khandsa temple), CTA.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive, V3, glowTex } from './toon/kit3d';
import { Character, EKALAVYA, DRONA, ARJUNA, KRISHNA, DRONA_CLAY, EKALAVYA_MURTI, KING, SOLDIER, ArmPose, Expr, Look, GASP } from './toon/people';
import { DeepForest, PalaceHall } from './toon/vidura';
import { ArcheryGround, Dog, KurukshetraNight, KhandsaTemple } from './toon/ekl';
import { Battlefield } from './toon/stam';
import { Crowd } from './toon/lok';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';

type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const useF = (t0: number) => { const f = useCurrentFrame(); return { f, t: t0 + f / FPS }; };
const FOG_N: [string, number, number] = ['#1E2A50', 80, 420];
const FOG_D: [string, number, number] = [SKY_FOG.day, 300, 1400];
const FOG_S: [string, number, number] = [SKY_FOG.sunset, 200, 900];
const FOG_K: [string, number, number] = [SKY_FOG.krodh, 150, 700];
const NISHADA_KING: Look = { ...EKALAVYA, beard: '#2A1E16', mustache: '#2A1E16', build: 1.1, quiver: false };

const Pill: React.FC<{ text: string; f: number; at?: number }> = ({ text, f, at = 4 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.5 + 34;
  return <g transform={`translate(24,${150 - (1 - k) * 10})`} opacity={k}><rect width={w} height={30} rx={15} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#3A2410">{text}</text></g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF4D8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))) }} />;
const sh2 = (f: number, dur: number, a: Shot, b: Shot) => shotPath(f, [[0, a], [dur, b]]);
const withShake = (s: Shot, f: number, at: number, amp = 0.7): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });

/* poses */
const ST: ArmPose[] = [{ sz: 8, el: 12 }, { sz: 8, el: 12 }];
const BOW_HANG: ArmPose = { sz: 10, el: 15, item: 'bow' };
const AIM: ArmPose[] = [{ sx: 85, sz: 6, el: 4, item: 'bow', itemRot: [90, 0, 0] }, { sx: 85, sz: -30, el: 75 }];
const NAMASTE: ArmPose[] = [{ sx: 55, sz: -16, el: 62 }, { sx: 55, sz: -16, el: 62 }];
const POINT_AWAY: ArmPose[] = [BOW_HANG, { sx: 60, sz: 55, el: 5 }];
const TALK_HAND: ArmPose[] = [{ sz: 8, el: 14 }, { sx: 45, sz: 12, el: 45 }];

/* reusable actors */
const P: React.FC<{ L: Look; f: number; at?: V3; rotY?: number; s?: number; expr?: Expr; talk?: number; arms?: ArmPose[]; kneel?: number; lean?: number; tilt?: number; tears?: number; blink?: boolean }> =
  ({ L, f, at = [0, 0, 0], rotY = 0, s = 0.9, expr = 'calm', talk = 0, arms = ST, kneel = 0, lean = 0, tilt = 0, tears = 0, blink }) =>
    <Character look={L} f={f} at={at} rotY={rotY} s={s} expr={expr} talk={talk} tears={tears} blink={blink ?? blinkAt(f + (L === DRONA ? 17 : 0))} pose={{ kneel, lean, headTilt: tilt, arms }} />;
const Idol: React.FC<{ f: number }> = ({ f }) => <>
  <mesh position={[5, 0.6, 4]}><boxGeometry args={[4, 1.2, 4]} /><meshToonMaterial color="#8A6A4A" /></mesh>
  <Character look={DRONA_CLAY} f={f} at={[5, 1.2, 4]} rotY={0.93} s={0.75} blink pose={{ arms: [BOW_HANG, { sz: 8, el: 12 }] }} />
</>;
const ForestTarget: React.FC = () => <group position={[-10, 0, 18]}>
  <mesh position={[0, 3, 0]}><cylinderGeometry args={[0.2, 0.2, 6, 6]} /><meshToonMaterial color="#6A4A2A" /></mesh>
  {[['#E8D8A0', 2], ['#C8202A', 1.4], ['#F4EEE2', 0.9], ['#C8202A', 0.4]].map(([c, r], i) => <mesh key={i} position={[0, 5.5, -0.3 - i * 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r as number, r as number, 0.4, 24]} /><meshToonMaterial color={c as string} /></mesh>)}
</group>;
/* Kurukshetra night with Krishna and Arjuna by the fire */
const KK_POS: V3 = [-3, 0, 4], AR_POS: V3 = [4, 0, 2];
const Night: React.FC<{ f: number; t: number; kExpr?: Expr; aExpr?: Expr; kTalk?: number; aTalk?: number; aArms?: ArmPose[]; aTears?: number }> = ({ f, kExpr = 'smile', aExpr = 'calm', kTalk = 0, aTalk = 0, aArms, aTears = 0 }) => <>
  <KurukshetraNight f={f} />
  <P L={KRISHNA} f={f} at={KK_POS} rotY={-0.6} expr={kExpr} talk={kTalk} arms={[{ sz: 8, el: 12 }, { sx: 40, sz: 10, el: 40 }]} />
  <P L={ARJUNA} f={f} at={AR_POS} rotY={0.7} expr={aExpr} talk={aTalk} tears={aTears} arms={aArms ?? [BOW_HANG, { sz: 8, el: 12 }]} />
</>;
const KK_FACE: V3 = [-3, 9.9, 4], AR_FACE: V3 = [4, 10.2, 2];

/* ======================= scenes ======================= */
/* 1 · 0–2.0 · cold-open cry "केशव!" — Arjuna's shock, impact */
const S1: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const s = withShake(sh2(f, dur, { pos: [-0.5, 10.6, -3.3], look: [4, 9.6, 2], fov: 48 }, { pos: [0.2, 10.5, -2.4], look: [4, 9.6, 2], fov: 44 }), f, 50);
  return <><Scene3D sky={SKY.night} fog={FOG_N} fadeIn={0} overlay={<Impact f={f} at={50} x={300} y={360} />}><CamRig shot={s} />
    <Night f={f} t={t} aExpr="shock" aTalk={mouth('arjuna', t)} aArms={[GASP, BOW_HANG]} /></Scene3D></>; };
/* 2 · 2.0–7.99 · "कुरुक्षेत्र की एक रात, कृष्ण ने अर्जुन से कहा, एकलव्य को मैंने मारा था" */
const S2: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const s = withShake(sh2(f, dur, { pos: [-1, 11, -16], look: [0, 8.5, 4], fov: 46 }, { pos: [-3.5, 10.4, -6.5], look: KK_FACE, fov: 38 }), f, 128, 0.6);
  return <Scene3D sky={SKY.night} fog={FOG_N} overlay={<><NameTag f={f} text="श्रीकृष्ण" x={330} y={250} at={10} hold={90} /><NameTag f={f} text="अर्जुन" x={70} y={250} at={18} hold={80} /><Impact f={f} at={128} x={270} y={330} color="#FF8A3A" /></>}>
    <CamRig shot={s} /><Night f={f} t={t} kExpr="calm" aExpr="sad" /></Scene3D>; };
/* 3 · 7.99–9.84 · "और वह भी अर्जुन के लिए" */
const S3: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [-0.5, 10.6, -3.3], look: [4, 9.6, 2], fov: 48 }, { pos: [0.2, 10.5, -2.4], look: [4, 9.6, 2], fov: 44 })} />
    <Night f={f} t={t} aExpr="shock" aArms={[GASP, BOW_HANG]} /></Scene3D>; };
/* 4 · 9.84–10.76 · "क्यों?" — quiet wide of the camp */
const S4: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [0, 22, -40], look: [0, 6, 20], fov: 50 }, { pos: [0, 24, -44], look: [0, 6, 20], fov: 50 })} /><Night f={f} t={t} /></Scene3D>; };
/* 5 · 10.76–15.51 · "वही एकलव्य जिसने गुरु के एक इशारे पर अपना अंगूठा काट दिया था" */
const S5: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<NameTag f={f} text="एकलव्य" x={330} y={260} at={8} hold={110} />}>
    <CamRig shot={sh2(f, dur, { pos: [-6, 9, -17], look: [0.8, 6.5, 2], fov: 46 }, { pos: [-4, 8.5, -13], look: [0.8, 6.5, 2], fov: 44 })} />
    <DeepForest f={f} />
    <P L={DRONA} f={f} at={[3, 0, 4]} rotY={0.6} expr="calm" arms={[BOW_HANG, { sz: 8, el: 12 }]} />
    <P L={EKALAVYA} f={f} at={[-1.5, 0, 0]} rotY={-0.64} expr="smile" kneel={1} lean={14} arms={[{ sx: 60, sz: -10, el: 40 }, { sx: 55, sz: -16, el: 62 }]} />
    <sprite position={[-0.5, 5, 0.6]} scale={[5, 5, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.5} depthWrite={false} /></sprite></Scene3D>; };
/* 6 · 15.51–19.94 · "जो रिश्ते में कृष्ण का ही भाई माना जाता है" */
const S6: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<Pill text="मान्यता · हरिवंश परंपरा" f={f} />}>
    <CamRig shot={sh2(f, dur, { pos: [0, 9, -24], look: [0, 8, 0], fov: 44 }, { pos: [0, 9.2, -19], look: [0, 8.4, 0], fov: 42 })} />
    <DeepForest f={f} />
    <P L={KRISHNA} f={f} at={[-3.2, 0, 0]} rotY={-0.45} expr="smile" arms={[{ sz: 8, el: 12 }, { sx: 40, sz: 10, el: 40 }]} />
    <P L={EKALAVYA} f={f} at={[3.2, 0, 0]} rotY={0.45} expr="calm" arms={[BOW_HANG, { sz: 8, el: 12 }]} /></Scene3D>; };
/* 7 · 19.94–23.02 · "और जो जिंदा रहता तो शायद महाभारत ही बदल जाता" — Ekalavya before an army, wrath sky */
const S7: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.krodh} fog={FOG_K}><CamRig shot={sh2(f, dur, { pos: [3, 5, -16], look: [0, 9, 4], fov: 46 }, { pos: [2, 4.5, -12], look: [0, 9.5, 4], fov: 42 })} />
    <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={26} />
    <P L={EKALAVYA} f={f} expr="fierce" arms={AIM} /></Scene3D>; };
/* 8 · 23.02–28.29 · "भगवान ने अपने ही भाई को क्यों मारा? जवाब थोड़ी ही देर में।" — sky-dive onto Krishna at night */
const S8: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={camSkyDive(f, dur - 10, KK_FACE, { startH: 140, startR: 200, endR: 10, endH: 10.6, turns: 0.45, fov1: 40, endA: -0.5 })} />
    <Night f={f} t={t} kExpr="smile" /></Scene3D>; };
/* 9 · 28.29–34.23 · "हस्तिनापुर में एक ही सवाल था, सबसे बड़ा धनुर्धर कौन?" — sky-dive into the archery ground */
const S9: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={FOG_D} overlay={<><NameTag f={f} text="द्रोणाचार्य" x={330} y={300} at={dur - 60} /><NameTag f={f} text="अर्जुन" x={60} y={300} at={dur - 52} /></>}>
    <CamRig shot={camSkyDive(f, dur - 30, [0, 8, 2], { startH: 150, startR: 220, endR: 22, endH: 11, turns: 0.4, fov1: 46 })} />
    <ArcheryGround f={f} />
    <P L={DRONA} f={f} at={[-4, 0, 0]} rotY={0.4} expr="calm" arms={[BOW_HANG, { sx: 70, sz: 14, el: 10 }]} />
    <P L={ARJUNA} f={f} at={[4, 0, 4]} rotY={Math.PI - 0.2} arms={AIM} /></Scene3D>; };
/* 10 · 34.23–40.01 · "तभी जंगल से एक निषाद बालक आया…" */
const S10: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const x = interpolate(f, [0, dur * 0.6], [-14, -5], cl), walking = f < dur * 0.6;
  return <Scene3D sky={SKY.day} fog={FOG_D} overlay={<NameTag f={f} text="एकलव्य · निषाद राजकुमार" x={250} y={280} at={40} hold={120} />}>
    <CamRig shot={sh2(f, dur, { pos: [4, 10, -26], look: [-4, 7.5, 2], fov: 46 }, { pos: [1, 9.5, -20], look: [-4, 7.5, 2], fov: 42 })} />
    <ArcheryGround f={f} />
    <P L={DRONA} f={f} at={[2, 0, 4]} rotY={-0.8} expr="calm" arms={[BOW_HANG, { sz: 8, el: 12 }]} />
    <P L={EKALAVYA} f={f} at={[-x, Math.abs(Math.sin(f / 5)) * (walking ? 0.25 : 0), 0]} rotY={walking ? -1.5 : 0.9} expr="smile" arms={walking ? [{ sx: Math.sin(f / 5) * 18, sz: 8, el: 15, item: 'bow' }, { sx: -Math.sin(f / 5) * 18, sz: 8, el: 15 }] : NAMASTE} /></Scene3D>; };
/* 11 · 40.01–43.26 · Drona: "मैं केवल राजकुमारों का गुरु हूँ। जाओ।" */
const S11: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.day} fog={FOG_D}><CamRig shot={sh2(f, dur, { pos: [8, 10.5, -2.5], look: [2, 9.7, 4], fov: 40 }, { pos: [7, 10.4, -1.5], look: [2, 9.8, 4], fov: 36 })} />
    <ArcheryGround f={f} /><P L={DRONA} f={f} at={[2, 0, 4]} rotY={-0.8} expr="angry" talk={mouth('drona', t)} arms={f > 40 ? POINT_AWAY : [BOW_HANG, { sz: 8, el: 12 }]} /></Scene3D>; };
/* 12 · 43.26–45.52 · "बालक लौट गया पर हारा नहीं" */
const S12: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [2, 14], cl);
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [2, 9, -14], look: [0, 6, 8], fov: 46 }, { pos: [1, 9, -12], look: [0, 6, 10], fov: 44 })} />
    <DeepForest f={f} /><P L={EKALAVYA} f={f} at={[0, Math.abs(Math.sin(f / 5)) * 0.25, z]} rotY={Math.PI} expr="sad" arms={[{ sx: Math.sin(f / 5) * 18, sz: 8, el: 15, item: 'bow' }, { sx: -Math.sin(f / 5) * 18, sz: 8, el: 15 }]} /></Scene3D>; };
/* 13a · 45.52–49.09 · "जंगल में द्रोण की मिट्टी की मूर्ति बनाई" */
const S13a: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const a = interpolate(f, [0, dur], [-0.2, 0.6]);
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<NameTag f={f} text="द्रोण की मिट्टी की मूर्ति" x={200} y={250} at={20} hold={70} />}>
    <CamRig shot={{ pos: [5 + Math.sin(a) * 12, 8.5, 4 - Math.cos(a) * 12], look: [5, 6.5, 4], fov: 42 }} />
    <DeepForest f={f} /><Idol f={f} /><P L={EKALAVYA} f={f} at={[-3, 0, -2]} rotY={-2.21} expr="calm" kneel={1} arms={NAMASTE} /></Scene3D>; };
/* 13b · 49.09–52.30 · "और उसी को गुरु मानकर अभ्यास करने लगा" — aiming at a target */
const S13b: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [8, 9, -12], look: [-3, 8, 4], fov: 46 }, { pos: [6, 9, -9], look: [-3, 8.5, 4], fov: 42 })} />
    <DeepForest f={f} /><Idol f={f} /><ForestTarget /><P L={EKALAVYA} f={f} at={[-3, 0, -2]} rotY={-2.7} expr="fierce" arms={AIM} /></Scene3D>; };
/* 14 · 52.30–55.68 · "एक दिन पांडवों का कुत्ता भौंका" */
const S14: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const z = interpolate(f, [0, dur * 0.7], [12, 5], cl);
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<NameTag f={f} text="पांडवों का कुत्ता" x={300} y={300} at={10} hold={70} />}>
    <CamRig shot={sh2(f, dur, { pos: [-10, 5, -6], look: [0, 3.5, 6], fov: 44 }, { pos: [-8, 4.6, -3], look: [0, 3.8, 6], fov: 40 })} />
    <DeepForest f={f} /><Dog at={[0, 0, z]} f={f} rotY={0} s={1.2} walk={f < dur * 0.7} bark={f > dur * 0.4 ? 1 : 0} /></Scene3D>; };
/* 15 · 55.68–60.46 · "पलक झपकते सात बाण उसके मुंह में भर गए। खरोंच तक नहीं।" */
const S15: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const s = withShake(sh2(f, dur, { pos: [-9, 6.5, -7], look: [0, 5.0, 1.8], fov: 40 }, { pos: [-8, 6.2, -5.5], look: [0, 5.1, 1.8], fov: 38 }), f, 15, 0.4);
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<><Impact f={f} at={15} x={330} y={420} /><Pill text="सात बाण · खरोंच तक नहीं" f={f} at={50} /></>}>
    <CamRig shot={s} /><DeepForest f={f} /><Dog at={[0, 0, 5]} f={f} rotY={0} s={1.2} arrows={f > 15} bark={f <= 15 ? 1 : 0} /></Scene3D>; };
/* 16 · 60.46–64.86 · Arjuna: "गुरुदेव, आपने कहा था…" */
const S16: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.day} fog={FOG_D}><CamRig shot={sh2(f, dur, { pos: [-4, 10.4, -6], look: [3, 9.4, 3], fov: 42 }, { pos: [-3, 10.3, -4.5], look: [3, 9.5, 3], fov: 38 })} />
    <ArcheryGround f={f} />
    <P L={DRONA} f={f} at={[-3, 0, 4]} rotY={-2.3} arms={[BOW_HANG, { sz: 8, el: 12 }]} />
    <P L={ARJUNA} f={f} at={[3, 0, 3]} rotY={1.2} expr="angry" talk={mouth('arjuna', t)} arms={[BOW_HANG, { sx: 45, sz: 12, el: 45 }]} />
    <Dog at={[6, 0, 8]} f={f} rotY={1.4} s={0.9} arrows /></Scene3D>; };
/* 17 · 64.86–65.98 · "द्रोण जंगल पहुंचे" */
const S17: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [-14, -9], cl), b = Math.abs(Math.sin(f / 5)) * 0.25, sw = (k: number) => [{ sx: k * Math.sin(f / 5) * 18, sz: 8, el: 15, item: 'bow' as const }, { sx: -k * Math.sin(f / 5) * 18, sz: 8, el: 15 }];
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={{ pos: [4, 8, z + 18], look: [0, 7, z], fov: 46 }} />
    <DeepForest f={f} /><P L={DRONA} f={f} at={[-1.5, b, z]} rotY={Math.PI} expr="calm" arms={sw(1)} /><P L={ARJUNA} f={f} at={[2.5, b, z - 2]} rotY={Math.PI} expr="calm" arms={sw(-1)} /></Scene3D>; };
/* 18 · 65.98–70.0 · Ekalavya: "गुरुदेव, मैं आपका ही शिष्य हूँ, एकलव्य।" */
const S18: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [4, 7.8, -8], look: [-0.8, 5.8, 1.2], fov: 46 }, { pos: [3.2, 7.5, -6.6], look: [-1.0, 5.9, 0.8], fov: 44 })} />
    <DeepForest f={f} /><Idol f={f} />
    <P L={EKALAVYA} f={f} at={[-1.5, 0, 0]} rotY={-0.64} expr="smile" talk={mouth('ekalavya', t)} kneel={1} arms={NAMASTE} />
    <P L={DRONA} f={f} at={[3, 0, 4]} rotY={0.6} arms={[BOW_HANG, { sz: 8, el: 12 }]} /></Scene3D>; };
/* 19 · 70.0–74.44 · Drona: "तो गुरु दक्षिणा दो… अंगूठा चाहिए।" */
const S19: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [-1.2, 10.4, -2.2], look: [3, 9.3, 4], fov: 48 }, { pos: [-0.6, 10.3, -1.4], look: [3, 9.4, 4], fov: 44 })} />
    <DeepForest f={f} /><P L={DRONA} f={f} at={[3, 0, 4]} rotY={0.6} expr="angry" talk={mouth('drona', t)} arms={[BOW_HANG, { sx: 50, sz: 10, el: 30 }]} /></Scene3D>; };
/* 20a · 74.44–78.6 · "एकलव्य मुस्कुराया और बिना एक पल सोचे" */
const S20a: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [4, 7.8, -8], look: [-1.5, 5.6, 0], fov: 44 }, { pos: [3.2, 7.5, -6.6], look: [-1.5, 5.7, 0], fov: 42 })} />
    <DeepForest f={f} /><P L={EKALAVYA} f={f} at={[-1.5, 0, 0]} rotY={-0.64} expr="smile" kneel={1} arms={NAMASTE} /></Scene3D>; };
/* 20b · 78.6–81.87 · "अंगूठा काट कर गुरु के चरणों में रख दिया" — symbolic, no gore: offering glow at the guru's feet */
const S20b: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <><Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={sh2(f, dur, { pos: [-2.5, 4.5, -3.5], look: [2.4, 2.2, 3.2], fov: 50 }, { pos: [-1.5, 4, -2.5], look: [2.4, 2.0, 3.2], fov: 46 })} />
    <DeepForest f={f} />
    <P L={DRONA} f={f} at={[3, 0, 4]} rotY={0.6} expr="sad" arms={[BOW_HANG, { sz: 8, el: 12 }]} />
    <mesh position={[2.0, 0.15, 2.7]} rotation={[-Math.PI / 2, 0, 0.4]}><circleGeometry args={[0.9, 6]} /><meshToonMaterial color="#3A8A34" /></mesh>
    <sprite position={[2.0, 0.8, 2.7]} scale={[4, 4, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.8} depthWrite={false} /></sprite>
    <Petals3D f={f} centre={[1, 0, 2]} r={5} h={10} n={30} /></Scene3D><Flash f={f} a={0} b={10} peak={0.8} /></>; };
/* 21 · 81.87–84.39 · "पर कहानी यहीं खत्म नहीं हुई" — rise from the forest into the clouds */
const S21: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S}><CamRig shot={camSkyDive(Math.max(0, dur - f), dur, [0, 6, 2], { startH: 150, startR: 200, endR: 14, endH: 8, turns: 0.3 })} />
    <DeepForest f={f} /><Clouds f={f} time="sunset" n={10} radius={200} height={130} /><P L={EKALAVYA} f={f} at={[-0.5, 0, 0.8]} rotY={0.9} blink kneel={1} lean={30} /></Scene3D>; };
/* 22a · 84.39–89.59 · "मान्यता है एकलव्य कृष्ण के चाचा देवश्रवा का पुत्र था" */
const S22a: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} overlay={<><Pill text="मान्यता · हरिवंश परंपरा" f={f} /><NameTag f={f} text="देवश्रवा · कृष्ण के चाचा" x={180} y={280} at={20} hold={110} /></>}>
    <CamRig shot={sh2(f, dur, { pos: [0, 12, -26], look: [0, 9, 10], fov: 46 }, { pos: [0, 11, -18], look: [0, 9, 12], fov: 42 })} />
    <PalaceHall f={f} /><Character look={KING} f={f} at={[0, 5.6, 14]} s={0.8} expr="smile" pose={{ kneel: 1, arms: [{ sx: 50, sz: -20, el: 70, item: 'bundle' }, { sx: 50, sz: -20, el: 70 }] }} /></Scene3D>; };
/* 22b · 89.59–93.91 · "जो बचपन में जंगल में छूट गया और निषादों ने उसे पाला" */
const S22b: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_S} overlay={<NameTag f={f} text="निषादराज हिरण्यधनु" x={250} y={270} at={30} hold={90} />}>
    <CamRig shot={sh2(f, dur, { pos: [-10, 8, -16], look: [0, 4, 2], fov: 46 }, { pos: [-7, 7, -12], look: [0, 4.5, 2], fov: 42 })} />
    <DeepForest f={f} />
    <group position={[0.5, 0, -1]}><mesh position={[0, 0.5, 0]}><cylinderGeometry args={[1.4, 1.1, 1, 14]} /><meshToonMaterial color="#B08A4A" /></mesh><mesh position={[0, 1.0, 0]} scale={[1.1, 0.4, 0.8]}><sphereGeometry args={[1, 16, 10]} /><meshToonMaterial color="#F4EEE2" /></mesh>
      <sprite position={[0, 1.6, 0]} scale={[4, 4, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.55} depthWrite={false} /></sprite></group>
    <P L={NISHADA_KING} f={f} at={[3, 0, 1]} rotY={-1.0} expr="smile" lean={interpolate(f, [0, dur], [0, 20], cl)} arms={[{ sx: 50, sz: 8, el: 30 }, { sx: 50, sz: 8, el: 30 }]} /></Scene3D>; };
/* 23 · 93.91–98.09 · "बड़ा होकर वह कृष्ण के शत्रु जरासंध की सेना में जा मिला" */
const SOLDIERS: V3[] = [[-6, 0, 6], [6, 0, 7], [-10, 0, 12], [10, 0, 13], [-3, 0, 14], [3, 0, 15]];
const S23: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.krodh} fog={FOG_K} overlay={<NameTag f={f} text="जरासंध की सेना" x={200} y={250} at={15} hold={90} />}>
    <CamRig shot={sh2(f, dur, { pos: [0, 12, -26], look: [0, 7, 6], fov: 48 }, { pos: [0, 10, -20], look: [0, 7.5, 6], fov: 46 })} />
    <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={30} />
    {SOLDIERS.map((p, i) => <P key={i} L={SOLDIER} f={f + i * 7} at={p} expr="angry" arms={[{ sz: 8, el: 12 }, { sx: 20, sz: 12, el: 30, item: 'spear', itemRot: [70, 0, 0] }]} />)}
    <P L={EKALAVYA} f={f} at={[0, 0, 0]} expr="fierce" arms={[BOW_HANG, { sz: 8, el: 12 }]} /></Scene3D>; };
/* 24 · 98.09–101.87 · "और युद्ध में कृष्ण ने उसे मार गिराया" — Krishna's strike (impact), no gore */
const S24: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const up = interpolate(f, [10, 55], [0, 1], cl);
  const s = withShake(sh2(f, dur, { pos: [-12, 9, -12], look: [0, 8, 2], fov: 46 }, { pos: [-9, 8.5, -9], look: [0, 8.5, 2], fov: 42 }), f, 66, 0.9);
  return <><Scene3D sky={SKY.krodh} fog={FOG_K} overlay={<Impact f={f} at={66} x={300} y={360} color="#FFB060" />}><CamRig shot={s} />
    <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={26} n={90} />
    <P L={KRISHNA} f={f} at={[-3, 0, 0]} rotY={-1.0} expr="calm" arms={[{ sz: 8, el: 12 }, { sx: 20 + up * 140, sz: 10, el: 10 }]} />
    {f < 66 && <P L={EKALAVYA} f={f} at={[5, 0, 4]} rotY={1.6} expr="fierce" arms={AIM} />}</Scene3D></>; };
/* 25a · 101.87–106.0 · "बरसों बाद कुरुक्षेत्र, घटोत्कच वीरगति को प्राप्त हुआ" — sky-dive into the night camp */
const S25a: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N} overlay={<Pill text="कुरुक्षेत्र · युद्ध की 14वीं रात" f={f} at={20} />}>
    <CamRig shot={camSkyDive(f, dur, [0, 8, 4], { startH: 140, startR: 200, endR: 20, endH: 11, turns: 0.4, fov1: 46 })} /><Night f={f} t={t} kExpr="smile" aExpr="sad" /></Scene3D>; };
/* 25b · 106.0–108.95 · "पर कृष्ण के चेहरे पर मुस्कान थी" */
const S25b: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [0.9, 10.4, -1.8], look: [-3, 9.3, 4], fov: 48 }, { pos: [0.4, 10.3, -0.8], look: [-3, 9.3, 4], fov: 44 })} /><Night f={f} t={t} kExpr="smile" /></Scene3D>; };
/* 26 · 108.95–115.43 · Arjuna: "केशव, हमने अपना बेटा खोया है…" */
const S26: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [-0.5, 10.6, -3.3], look: [4, 9.6, 2], fov: 48 }, { pos: [0.2, 10.5, -2.4], look: [4, 9.6, 2], fov: 44 })} />
    <Night f={f} t={t} aExpr="angry" aTalk={mouth('arjuna', t)} aTears={Math.min(1, f / 60)} aArms={[BOW_HANG, { sx: 45, sz: 12, el: 45 }]} /></Scene3D>; };
/* 27 · 115.43–122.88 · Krishna: "पार्थ, तुम्हारे हित के लिए ही…" */
const S27: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [2, 11, -10], look: [-1, 9, 4], fov: 44 }, { pos: [0.9, 10.4, -1.8], look: [-3, 9.3, 4], fov: 48 })} />
    <Night f={f} t={t} kExpr="calm" kTalk={mouth('krishna', t)} aExpr="sad" /></Scene3D>; };
/* 28a · 122.88–126.72 · "यही था जवाब" — Krishna in golden light */
const S28a: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N} overlay={<Pill text="यही था जवाब" f={f} at={4} />}><CamRig shot={sh2(f, dur, { pos: [0.9, 10.4, -1.8], look: [-3, 9.3, 4], fov: 48 }, { pos: [0.4, 10.3, -0.8], look: [-3, 9.3, 4], fov: 44 })} />
    <Night f={f} t={t} kExpr="smile" />
    <sprite position={[-3, 10.2, 5]} scale={[16, 16, 1]}><spriteMaterial map={glowTex()} color="#FFD870" transparent opacity={0.6} depthWrite={false} /></sprite></Scene3D>; };
/* 28b · 126.72–131.76 · "एकलव्य जीवित होता तो कौरवों के साथ खड़ा होता…" */
const S28b: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.krodh} fog={FOG_K}><CamRig shot={sh2(f, dur, { pos: [0, 11, -24], look: [0, 7, 6], fov: 48 }, { pos: [0, 9, -16], look: [0, 8, 6], fov: 44 })} />
    <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={30} />
    {SOLDIERS.map((p, i) => <P key={i} L={SOLDIER} f={f + i * 7} at={p} expr="angry" arms={[{ sz: 8, el: 12 }, { sx: 20, sz: 12, el: 30, item: 'spear', itemRot: [70, 0, 0] }]} />)}
    <P L={EKALAVYA} f={f} expr="fierce" arms={AIM} /></Scene3D>; };
/* 29 · 131.76–137.58 · "एक अंगूठे से अर्जुन सबसे बड़ा धनुर्धर बना और एक वध से धर्म बचा" */
const S29: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={FOG_D}><CamRig shot={sh2(f, dur, { pos: [-6, 9.5, 14], look: [0, 8.5, 2], fov: 44 }, { pos: [-4, 9.5, 11], look: [0, 8.8, 2], fov: 40 })} />
    <ArcheryGround f={f} /><Petals3D f={f} centre={[0, 0, 4]} r={12} h={22} />
    <P L={ARJUNA} f={f} at={[0, 0, 2]} rotY={Math.PI - 0.5} expr="smile" arms={AIM} />
    <sprite position={[0, 9, 4]} scale={[18, 18, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.4} depthWrite={false} /></sprite></Scene3D>; };
/* 30 · 137.58–142.30 · "महाभारत के द्रोण पर्व में यह बात खुद श्री कृष्ण ने कही है" */
const S30: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N} overlay={<Pill text="महाभारत · द्रोण पर्व" f={f} />}><CamRig shot={sh2(f, dur, { pos: [0, 12, -22], look: [0, 8, 4], fov: 46 }, { pos: [0, 11, -16], look: [0, 8.5, 4], fov: 44 })} />
    <Night f={f} t={t} kExpr="calm" aExpr="calm" /></Scene3D>; };
/* 31a · 142.30–148.61 · "आज के गुरुग्राम के खांडसा गांव में एकलव्य का दुनिया का इकलौता मंदिर" — sky-dive to the temple */
const Murti: React.FC<{ f: number }> = ({ f }) => <><mesh position={[0, 1.8, 0.5]}><boxGeometry args={[3, 1.2, 3]} /><meshToonMaterial color="#C8202A" /></mesh>
  <Character look={EKALAVYA_MURTI} f={f} at={[0, 2.4, 0.5]} s={0.42} blink pose={{ arms: [BOW_HANG, { sx: 55, sz: -18, el: 75 }] }} /></>;
const S31a: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={FOG_D} overlay={<Pill text="गुरुग्राम · खांडसा गाँव" f={f} at={dur - 60} />}>
    <CamRig shot={camSkyDive(f, dur - 10, [0, 7, 14], { startH: 150, startR: 220, endR: 22, endH: 9, turns: 0.4, fov1: 48 })} />
    <KhandsaTemple f={f}><Murti f={f} /></KhandsaTemple><Crowd f={f} at={[0, 0, -16]} rows={3} cols={4} speed={0.02} /></Scene3D>; };
/* 31b · 148.61–154.34 · "जहां माना जाता है उसका अंगूठा आज भी धरती में समाया है" */
const S31b: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={FOG_D} overlay={<NameTag f={f} text="एकलव्य मंदिर" x={300} y={280} at={10} hold={120} />}>
    <CamRig shot={sh2(f, dur, { pos: [1, 5, -2], look: [0, 4, 14.5], fov: 44 }, { pos: [0.6, 4.6, 4], look: [0, 4, 14.5], fov: 40 })} />
    <KhandsaTemple f={f}><Murti f={f} /></KhandsaTemple><Petals3D f={f} centre={[0, 0, 12]} r={6} h={12} n={40} /></Scene3D>; };
/* 32 · 154.34–158.09 · "क्या कृष्ण का यह फैसला सही था? Comment में बताइए।" */
const S32: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  return <Scene3D sky={SKY.night} fog={FOG_N}><CamRig shot={sh2(f, dur, { pos: [0.9, 10.4, -1.8], look: [-3, 9.3, 4], fov: 48 }, { pos: [0.4, 10.3, -0.8], look: [-3, 9.3, 4], fov: 44 })} /><Night f={f} t={t} kExpr="smile" /></Scene3D>; };
/* 33 · 158.09–172.9 · CTA: rise from the temple into the clouds, follow pill */
const S33: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={FOG_D} fadeOut={30} dur={dur} overlay={<FollowPill f={f} at={180} />}>
    <CamRig shot={camSkyDive(Math.max(0, dur - 60 - f), dur - 60, [0, 7, 14], { startH: 150, startR: 220, endR: 22, endH: 9, turns: 0.45, fov1: 48 })} />
    <KhandsaTemple f={f}><Murti f={f} /></KhandsaTemple><Crowd f={f} at={[0, 0, -16]} rows={3} cols={4} speed={0.02} /><Clouds f={f} time="day" n={10} radius={220} height={130} /></Scene3D>; };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 2.0, C: S1 }, { s: 2.0, e: 7.99, C: S2 }, { s: 7.99, e: 9.84, C: S3 }, { s: 9.84, e: 10.76, C: S4 },
  { s: 10.76, e: 15.51, C: S5 }, { s: 15.51, e: 19.94, C: S6 }, { s: 19.94, e: 23.02, C: S7 }, { s: 23.02, e: 28.29, C: S8 },
  { s: 28.29, e: 34.23, C: S9 }, { s: 34.23, e: 40.01, C: S10 }, { s: 40.01, e: 43.26, C: S11 }, { s: 43.26, e: 45.52, C: S12 },
  { s: 45.52, e: 49.09, C: S13a }, { s: 49.09, e: 52.3, C: S13b }, { s: 52.3, e: 55.68, C: S14 }, { s: 55.68, e: 60.46, C: S15 },
  { s: 60.46, e: 64.86, C: S16 }, { s: 64.86, e: 65.98, C: S17 }, { s: 65.98, e: 70.0, C: S18 }, { s: 70.0, e: 74.44, C: S19 },
  { s: 74.44, e: 78.6, C: S20a }, { s: 78.6, e: 81.87, C: S20b }, { s: 81.87, e: 84.39, C: S21 }, { s: 84.39, e: 89.59, C: S22a },
  { s: 89.59, e: 93.91, C: S22b }, { s: 93.91, e: 98.09, C: S23 }, { s: 98.09, e: 101.87, C: S24 }, { s: 101.87, e: 106.0, C: S25a },
  { s: 106.0, e: 108.95, C: S25b }, { s: 108.95, e: 115.43, C: S26 }, { s: 115.43, e: 122.88, C: S27 }, { s: 122.88, e: 126.72, C: S28a },
  { s: 126.72, e: 131.76, C: S28b }, { s: 131.76, e: 137.58, C: S29 }, { s: 137.58, e: 142.3, C: S30 }, { s: 142.3, e: 148.61, C: S31a },
  { s: 148.61, e: 154.34, C: S31b }, { s: 154.34, e: 158.09, C: S32 }, { s: 158.09, e: 172.9, C: S33 },
];
