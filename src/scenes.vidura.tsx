// यमराज का श्राप (माण्डव्य ऋषि → विदुर) reel (real 3D toon, 126 s). Voice: user's MP3. Scenes follow the SRT line by line.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive, V3, glowTex } from './toon/kit3d';
import { Character, YAMA, MANDAVYA, VIDURA, YUDHISHTHIRA, DHRITARASHTRA, KING, SOLDIER, THIEF, ArmPose, Expr } from './toon/people';
import { Ashram, StakeGround, Yamlok, Buffalo, PalaceHall, MaidHut, DeepForest, SoulFlow, Treasure } from './toon/vidura';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Birds } from './kedar3d';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';

type SP = { t0: number; dur: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const useF = (t0: number) => { const f = useCurrentFrame(); return { f, t: t0 + f / FPS }; };
const SKY_YAM = 'linear-gradient(#0A0408,#3A0A14 50%,#8A2A1A)';
const FOG_YAM: [string, number, number] = ['#3A0A10', 80, 320];
const FOG_MORN: [string, number, number] = [SKY_FOG.morning, 220, 1300];
const FOG_SUN: [string, number, number] = [SKY_FOG.sunset, 250, 1400];

const Pill: React.FC<{ text: string; f: number; at?: number }> = ({ text, f, at = 4 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl);
  const w = text.length * 9.5 + 34;
  return <g transform={`translate(24,${150 - (1 - k) * 10})`} opacity={k}>
    <rect width={w} height={30} rx={15} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
    <circle cx={16} cy={15} r={4} fill="#C8202A" />
    <text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#3A2410">{text}</text>
  </g>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF4D8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))) }} />;

/* poses */
const DHYAN: ArmPose[] = [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }];
const MEDITATE = { kneel: 1, arms: DHYAN };
const STAND: ArmPose[] = [{ sz: 8, el: 12 }, { sz: 8, el: 12 }];
const NAMASTE: ArmPose[] = [{ sx: 55, sz: -16, el: 62 }, { sx: 55, sz: -16, el: 62 }];
const YAMA_ARMS: ArmPose[] = [{ sx: 25, sz: 12, el: 40, item: 'pasha' }, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }];
const YAMA_AT: V3 = [0, 6.8, 16];

/* Yama seated on his throne in Yamlok */
const YamaThrone: React.FC<{ f: number; expr?: Expr; talk?: number; tilt?: number; buffalo?: boolean }> = ({ f, expr = 'calm', talk = 0, tilt = 0, buffalo = true }) => <>
  <Yamlok f={f} />
  <Character look={YAMA} f={f} at={YAMA_AT} s={0.95} expr={expr} talk={talk} blink={blinkAt(f)} pose={{ kneel: 1, headTilt: tilt, arms: YAMA_ARMS }} />
  {buffalo && <Buffalo f={f} at={[-12, 0, 2]} rotY={-0.5} s={0.6} />}
</>;
const Sage: React.FC<{ f: number; at?: V3; rotY?: number; s?: number; expr?: Expr; talk?: number; arms?: ArmPose[]; kneel?: number; blink?: boolean }> = ({ f, at = [0, 0, 0], rotY = 0, s = 0.9, expr = 'calm', talk = 0, arms = STAND, kneel = 0, blink }) =>
  <Character look={MANDAVYA} f={f} at={at} rotY={rotY} s={s} expr={expr} talk={talk} blink={blink ?? blinkAt(f + 20)} pose={{ kneel, arms }} />;

/* 1 · 0–5.25 · hook: Yamlok, push in on Dharmaraj */
const S1: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 22, -70], look: [0, 12, 14], fov: 50 }], [dur, { pos: [0, 15, -22], look: [0, 12, 14], fov: 44 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM} fadeIn={0}><CamRig shot={shot} /><YamaThrone f={f} /></Scene3D>; };
/* 2 · 5.25–8.44 · "धरती पर इंसान बनकर जन्म" — sky-dive from the clouds down to earth */
const S2: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.morning} fog={FOG_MORN} fadeIn={4}>
    <CamRig shot={camSkyDive(f, dur, [16, 8, 26], { startH: 150, startR: 220, endR: 34, endH: 18, turns: 0.35, fov1: 48 })} />
    <Ashram f={f} /><Clouds f={f} time="morning" n={10} radius={220} height={140} /></Scene3D>; };
/* 3 · 8.44–10.84 · "दासी के पुत्र बनकर" — cradle in a maid's hut */
const S3: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [5, 13, -12], look: [0, 5.5, 4], fov: 52 }], [dur, { pos: [2.5, 10, -5], look: [0, 5.5, 4], fov: 46 }]]);
  return <Scene3D sky={SKY.night}><CamRig shot={shot} /><MaidHut f={f} /></Scene3D>; };
/* 4 · 10.84–12.78 · "पर क्यों?" — fast push to Yama's face */
const S4: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [3, 16, -16], look: [0, 13.5, 16], fov: 40 }], [dur, { pos: [1, 14.5, 4], look: [0, 13.6, 16], fov: 34 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><YamaThrone f={f} expr="sad" /></Scene3D>; };
/* 5 · 12.78–15.66 · cold open: the sage's cry "आपने न्याय नहीं, अन्याय किया है" */
const S5: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-4, 10, 10], look: [0, 9, 0], fov: 40 }], [dur, { pos: [-2.5, 9.6, 6.5], look: [0, 9.2, 0], fov: 38 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><Yamlok f={f} throne={false} />
    <Sage f={f} at={[0, 0, 0]} rotY={Math.PI} expr="fierce" talk={mouth('mandavya', t)} arms={[{ sz: 10, el: 15 }, { sx: 70, sz: 12, el: 10 }]} /></Scene3D>; };
/* 6 · 15.66–24.17 · SKY-DIVE: clouds → circle down → the sage on the stake */
const S6: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_SUN}>
    <CamRig shot={camSkyDive(f, dur - 30, [0, 19, 0], { endR: 16, endH: 20, turns: 0.55, fov1: 42, startH: 160, startR: 240 })} />
    <StakeGround f={f} /><Clouds f={f} time="sunset" n={10} radius={240} height={140} />
    <Sage f={f} at={[0, 15.6, 0]} s={0.85} arms={DHYAN} kneel={1} blink /></Scene3D>; };
/* 7 · 24.17–28.88 · "महाभारत कहता है" — the sage in silent tapasya at his ashram */
const S7: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-22, 12, -34], look: [0, 5, 4], fov: 48 }], [dur, { pos: [-8, 7, -18], look: [0, 5, 0], fov: 44 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_MORN} overlay={<><Pill text="महाभारत, आदि पर्व" f={f} /><Birds f={f} y={200} /></>}>
    <CamRig shot={shot} /><Ashram f={f} /><Sage f={f} s={0.9} arms={DHYAN} kneel={1} blink /></Scene3D>; };
/* 8 · 28.88–32.58 · thieves run in and hide the stolen wealth */
const S8: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const run = (k: number) => interpolate(f, [0, dur], [k, k - 26], cl);
  const bob = (i: number) => Math.abs(Math.sin(f / 3 + i)) * 0.6;
  const shot = shotPath(f, [[0, { pos: [-30, 9, -10], look: [4, 4, 14], fov: 50 }], [dur, { pos: [-24, 8, -4], look: [2, 4, 14], fov: 48 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_MORN}><CamRig shot={shot} /><Ashram f={f} chest={f > dur * 0.45} />
    <Sage f={f} s={0.9} arms={DHYAN} kneel={1} blink />
    {[0, 1].map((i) => <Character key={i} look={THIEF} f={f + i * 9} at={[run(20 + i * 5), bob(i), 16 + i * 4]} rotY={-Math.PI / 2} s={0.8} expr="fierce" blink={false}
      pose={{ lean: 14, arms: [{ sx: 40 + Math.sin(f / 3 + i) * 30, sz: 10, el: 40, item: i === 0 && f < dur * 0.45 ? 'bundle' : 'none' }, { sx: -30 - Math.sin(f / 3 + i) * 30, sz: 10, el: 30 }] }} />)}
  </Scene3D>; };
/* 9 · 32.58–34.6 · soldier: "बोलो साधु, चोर किधर गए?" */
const S9: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-9, 10, -12], look: [-2, 8.5, 0], fov: 42 }], [dur, { pos: [-7, 9.6, -9], look: [-2, 8.6, 0], fov: 40 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_MORN}><CamRig shot={shot} /><Ashram f={f} chest />
    <Sage f={f} at={[3, 0, 6]} s={0.9} arms={DHYAN} kneel={1} blink />
    <Character look={SOLDIER} f={f} at={[-3, 0, 0]} rotY={0.6} s={0.95} expr="angry" talk={mouth('soldier', t)} blink={blinkAt(f)}
      pose={{ arms: [{ sx: 75, sz: 14, el: 10 }, { sx: 20, sz: 12, el: 30, item: 'spear', itemRot: [70, 0, 0] }] }} /></Scene3D>; };
/* 10 · 34.6–36.04 · "पर ऋषि मौन रहे" — eyes closed, unmoved */
const S10: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 7.5, -10], look: [0, 6.8, 0], fov: 40 }], [dur, { pos: [0, 7.2, -7.5], look: [0, 6.8, 0], fov: 38 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_MORN}><CamRig shot={shot} /><Ashram f={f} /><Sage f={f} s={0.9} arms={DHYAN} kneel={1} blink /></Scene3D>; };
/* 11 · 36.04–38.0 · "धन मिला" — the soldiers find the chest */
const S11: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [2, 6, 2], look: [8, 1.6, 14], fov: 44 }], [dur, { pos: [4, 5, 6], look: [8, 1.8, 14], fov: 40 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_MORN}><CamRig shot={shot} /><Ashram f={f} chest />
    <Character look={SOLDIER} f={f} at={[13, 0, 17]} rotY={-2.2} s={0.95} expr="angry" blink={blinkAt(f)} pose={{ lean: 18, arms: [{ sx: 60, sz: 10, el: 20 }, { sz: 10, el: 20, item: 'spear', itemRot: [70, 0, 0] }] }} /></Scene3D>; };
/* 12 · 38.0–41.44 · the king orders: onto the stake! */
const S12: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [8, 12, -24], look: [0, 10, 12], fov: 46 }], [dur, { pos: [3, 11.5, -6], look: [0, 10.5, 14], fov: 40 }]]);
  const up = interpolate(f, [20, 40], [0, 1], cl);
  return <><Scene3D sky={SKY.day}><CamRig shot={shot} /><PalaceHall f={f} />
    <Character look={KING} f={f} at={[0, 5.6, 14]} s={0.82} expr="angry" blink={blinkAt(f)} pose={{ kneel: 1, arms: [{ sz: 8, el: 30 }, { sx: 20 + up * 70, sz: 14, el: 30 - up * 25 }] }} /></Scene3D><Flash f={f} a={64} b={72} c="#FF3A2A" peak={0.25} /></>; };
/* 13 · 41.44–47.68 · the thieves died, the sage did not — tapasya on the stake, dusk to night */
const S13: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const a = f / dur * 1.6 - 0.8;
  const shot: { pos: V3; look: V3; fov: number } = { pos: [Math.sin(a) * 30, 14 + f / dur * 4, -Math.cos(a) * 30], look: [0, 16, 0], fov: 46 };
  return <Scene3D sky={SKY.sunset} fog={FOG_SUN}><CamRig shot={shot} /><StakeGround f={f} />
    <Sage f={f} at={[0, 15.6, 0]} s={0.85} arms={DHYAN} kneel={1} blink />
    <sprite position={[0, 19.5, 0]} scale={[14, 14, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.25 + 0.15 * Math.sin(f / 8)} depthWrite={false} /></sprite></Scene3D>; };
/* 14 · 47.68–53.12 · the truth is out: the stake is cut, the king falls at his feet */
const S14: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-20, 9, -16], look: [0, 6, 0], fov: 46 }], [dur, { pos: [-13, 7.5, -10], look: [0, 6, 0], fov: 42 }]]);
  return <Scene3D sky={SKY.dusk} fog={FOG_SUN} overlay={f > dur * 0.5 ? <Pill text="अणि (शूल की नोक) शरीर में ही रह गई" f={f} at={dur * 0.5} /> : undefined}>
    <CamRig shot={shot} /><StakeGround f={f} centre={false} />
    <mesh position={[3, 1.2, 4]} rotation={[0, 0, 1.45]} castShadow><cylinderGeometry args={[0.4, 0.5, 13, 8]} /><meshToonMaterial color="#5A3C22" /></mesh>
    <Sage f={f} at={[0, 0, 2]} rotY={0.3} expr="calm" arms={[{ sz: 10, el: 12 }, { sx: 70, sz: 16, el: 30 }]} />
    <Character look={KING} f={f} at={[-1, 0, -5]} rotY={Math.PI + 0.3} s={0.85} expr="sad" blink={blinkAt(f)} pose={{ kneel: 1, lean: 22, arms: NAMASTE }} /></Scene3D>; };
/* 15 · 53.12–56.41 · leaving the body, the sage walks straight into Yamlok */
const S15: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const z = interpolate(f, [0, dur], [-30, -6], cl);
  const shot = shotPath(f, [[0, { pos: [4, 9, -48], look: [0, 10, 10], fov: 50 }], [dur, { pos: [3, 9, -22], look: [0, 10, 14], fov: 46 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><YamaThrone f={f} />
    <Sage f={f} at={[0, Math.abs(Math.sin(f / 5)) * 0.25, z]} rotY={Math.PI} arms={[{ sx: Math.sin(f / 5) * 18, sz: 8, el: 15 }, { sx: -Math.sin(f / 5) * 18, sz: 8, el: 15 }]} />
    <sprite position={[0, 8, z]} scale={[16, 16, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.18} depthWrite={false} /></sprite></Scene3D>; };
/* 16 · 56.41–59.78 · "धर्मराज, मैंने कौन सा पाप किया था?" */
const S16: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-6, 10, -10], look: [0, 10, 12], fov: 44 }], [dur, { pos: [-5, 10, -7], look: [0, 10.5, 14], fov: 42 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><YamaThrone f={f} buffalo={false} />
    <Sage f={f} at={[0, 0, 0]} rotY={Math.PI - 0.25} expr="angry" talk={mouth('mandavya', t)} arms={[{ sz: 10, el: 15 }, { sx: 50, sz: 16, el: 40 }]} /></Scene3D>; };
/* 17 · 59.78–65.18 · Yama: "बचपन में आपने एक कीड़े को तिनके से छेदा था" */
const S17: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [2, 14.5, -6], look: [0, 13, 16], fov: 40 }], [dur, { pos: [1, 14, 3], look: [0, 13.4, 16], fov: 36 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM} overlay={<Pill text="बचपन की एक भूल" f={f} at={20} />}><CamRig shot={shot} /><YamaThrone f={f} talk={mouth('yama', t)} /></Scene3D>; };
/* 18 · 65.18–71.16 · the sage's fury: "इतनी बड़ी सजा? अन्याय किया है!" */
const S18: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-3, 9.6, 9], look: [0, 9, 0], fov: 40 }], [dur, { pos: [-1.8, 9.4, 5.8], look: [0, 9.2, 0], fov: 36 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><Yamlok f={f} throne={false} />
    <Sage f={f} at={[0, 0, 0]} rotY={Math.PI} expr="fierce" talk={mouth('mandavya', t)} arms={[{ sx: 30, sz: 18, el: 50 }, { sx: 30, sz: 18, el: 50 }]} /></Scene3D>; };
/* 19 · 71.16–74.98 · the curse — pointing finger, flash; Dharmaraj is struck */
const S19: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-14, 11, -12], look: [0, 10, 10], fov: 48 }], [dur, { pos: [-10, 11, -6], look: [0, 11, 12], fov: 44 }]]);
  return <><Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><YamaThrone f={f} expr={f > 8 ? 'sad' : 'calm'} tilt={f > 8 ? 12 : 0} buffalo={false} />
    <Sage f={f} at={[0, 0, 0]} rotY={Math.PI - 0.2} expr="fierce" talk={mouth('mandavya', t)} arms={[{ sz: 10, el: 15 }, { sx: 88, sz: 8, el: 4 }]} /></Scene3D><Flash f={f} a={0} b={10} peak={0.85} /></>; };
/* 20 · 74.98–80.32 · from that day: a child's deeds up to 14 are not sin */
const S20: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 13, -4], look: [0, 13, 16], fov: 40 }], [dur, { pos: [0, 18, -40], look: [0, 12, 14], fov: 46 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM} overlay={<Pill text="14 वर्ष तक का कर्म = पाप नहीं" f={f} at={40} />}><CamRig shot={shot} /><YamaThrone f={f} expr="sad" tilt={14} /></Scene3D>; };
/* 21 · 80.32–84.10 · Hastinapur: a boy is born in a maid's home */
const S21: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [8, 16, -14], look: [0, 6, 4], fov: 52 }], [dur, { pos: [3, 11, -7], look: [0, 5.6, 4], fov: 46 }]]);
  return <Scene3D sky={SKY.night} overlay={<Pill text="हस्तिनापुर" f={f} />}><CamRig shot={shot} /><MaidHut f={f} /></Scene3D>; };
/* 22 · 84.10–87.86 · so wise that the king himself sought his counsel */
const S22: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-22, 10, -6], look: [-2, 8, 10], fov: 48 }], [dur, { pos: [-18, 9.5, -2], look: [-2, 8.5, 10], fov: 44 }]]);
  return <Scene3D sky={SKY.day}><CamRig shot={shot} /><PalaceHall f={f} />
    <Character look={DHRITARASHTRA} f={f} at={[0, 5.6, 14]} s={0.8} expr="calm" pose={{ kneel: 1, headTurn: -20, arms: STAND }} />
    <Character look={VIDURA} f={f} at={[-6, 0, 7]} rotY={Math.PI + 0.7} s={0.85} expr="calm" talk={0.15 + 0.25 * Math.abs(Math.sin(f / 4))} blink={blinkAt(f)} pose={{ arms: [{ sx: 50 + Math.sin(f / 10) * 10, sz: 10, el: 40 }, { sz: 8, el: 12 }] }} /></Scene3D>; };
/* 23 · 87.86–92.25 · but a maid's son — the throne was never his */
const S23: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-18, 10, -6], look: [-1, 9, 8], fov: 48 }], [dur, { pos: [-15, 9.5, -3], look: [-1, 9.5, 8], fov: 44 }]]);
  return <Scene3D sky={SKY.day}><CamRig shot={shot} /><PalaceHall f={f} />
    <Character look={DHRITARASHTRA} f={f} at={[0, 5.6, 14]} s={0.8} expr="calm" pose={{ kneel: 1, arms: STAND }} />
    <Character look={VIDURA} f={f} at={[-3.5, 0, 2]} rotY={Math.PI + 0.25} s={0.85} expr="sad" blink={blinkAt(f)} pose={{ headTilt: -6, arms: [{ sx: 30, sz: -10, el: 50 }, { sx: 30, sz: -10, el: 50 }] }} /></Scene3D>; };
/* 24 · 92.25–94.49 · reveal: "वो थे महात्मा विदुर" */
const S24: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 9.4, -16], look: [0, 9, 0], fov: 40 }], [dur, { pos: [0, 9.6, -9], look: [0, 9.3, 0], fov: 36 }]]);
  return <><Scene3D sky={SKY.day} overlay={<Pill text="महात्मा विदुर" f={f} at={2} />}><CamRig shot={shot} /><PalaceHall f={f} />
    <Character look={VIDURA} f={f} at={[0, 0, 0]} s={0.9} expr="calm" blink={blinkAt(f)} pose={{ arms: [{ sx: 30, sz: 10, el: 55 }, { sx: 10, sz: 10, el: 20 }] }} /></Scene3D><Flash f={f} a={0} b={8} c="#FFF1C0" peak={0.7} /></>; };
/* 25 · 94.49–98.61 · "स्वयं यमराज — जो पूरे संसार का न्याय करते थे" */
const S25: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-30, 30, -50], look: [0, 12, 14], fov: 50 }], [dur, { pos: [-8, 16, -24], look: [0, 12, 14], fov: 46 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM}><CamRig shot={shot} /><YamaThrone f={f} /></Scene3D>; };
/* 26 · 98.61–102.71 · a whole life spent bearing injustice — Vidura alone in the hall */
const S26: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 14, -30], look: [0, 7, 0], fov: 46 }], [dur, { pos: [0, 24, -44], look: [0, 6, 0], fov: 50 }]]);
  return <Scene3D sky={SKY.day}><CamRig shot={shot} /><PalaceHall f={f} />
    <Character look={VIDURA} f={f} at={[0, 0, 0]} rotY={Math.PI} s={0.85} expr="sad" blink={blinkAt(f)} pose={{ headTilt: 10, arms: STAND }} /></Scene3D>; };
/* 27 · 102.71–106.7 · SKY-DIVE into the forest: Vidura's last moment, Yudhishthira arrives */
const S27: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 200, 900]}>
    <CamRig shot={camSkyDive(f, dur, [0.8, 8.5, -7], { startH: 150, startR: 220, endR: 17, endH: 10.5, turns: 0.45, fov1: 46, endA: 0 })} />
    <DeepForest f={f} /><Clouds f={f} time="sunset" n={10} radius={220} height={140} />
    <Character look={VIDURA} f={f} at={[-2, 0, -6]} rotY={-0.9} s={0.85} expr="calm" pose={{ arms: STAND }} />
    <Character look={YUDHISHTHIRA} f={f} at={[3.5, 0, -8]} rotY={1.1} s={0.85} expr="calm" blink={blinkAt(f)} pose={{ arms: [{ sx: 30, sz: 10, el: 30 }, { sx: 30, sz: 10, el: 30 }] }} /></Scene3D>; };
/* 28 · 106.7–110.44 · his life-light flows into Yudhishthira — son of Yama */
const S28: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const k = interpolate(f, [6, dur - 10], [0, 1], cl);
  const shot = shotPath(f, [[0, { pos: [0.8, 9.5, -24], look: [0.8, 8.6, -7], fov: 46 }], [dur, { pos: [2, 9.4, -20], look: [2, 8.8, -7.5], fov: 42 }]]);
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 200, 900]} overlay={f > dur * 0.5 ? <Pill text="युधिष्ठिर = यमराज (धर्म) के पुत्र" f={f} at={dur * 0.5} /> : undefined}>
    <CamRig shot={shot} /><DeepForest f={f} />
    <Character look={VIDURA} f={f} at={[-2, 0, -6]} rotY={-0.9} s={0.85} expr="calm" blink={k > 0.3} pose={{ headTilt: k * 10, arms: STAND }} />
    <Character look={YUDHISHTHIRA} f={f} at={[3.5, 0, -8]} rotY={1.1} s={0.85} expr="calm" blink={blinkAt(f)} pose={{ arms: [{ sx: 30, sz: 10, el: 30 }, { sx: 30, sz: 10, el: 30 }] }} />
    <SoulFlow from={[-2, 9.2, -6]} to={[3.5, 8.8, -8]} t={k} /></Scene3D>; };
/* 29 · 110.44–112.02 · "धर्म, धर्म में लौट गया" — Yudhishthira glows */
const S29: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-4.5, 9.8, -12.5], look: [3.5, 9.2, -8], fov: 38 }], [dur, { pos: [-3, 9.6, -11.5], look: [3.5, 9.3, -8], fov: 34 }]]);
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 200, 900]}><CamRig shot={shot} /><DeepForest f={f} />
    <Character look={YUDHISHTHIRA} f={f} at={[3.5, 0, -8]} rotY={1.1} s={0.85} expr="smile" blink={blinkAt(f)} pose={{ arms: NAMASTE }} />
    <sprite position={[3.5, 9, -8]} scale={[12, 12, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.3 + 0.1 * Math.sin(f / 5)} depthWrite={false} /></sprite></Scene3D>; };
/* 30 · 112.02–116.35 · "कर्म का नियम देवताओं को भी नहीं छोड़ता" — Dharmaraj, wide */
const S30: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 14, -20], look: [0, 12, 14], fov: 44 }], [dur, { pos: [0, 30, -70], look: [0, 12, 14], fov: 50 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG_YAM} overlay={<Pill text="महाभारत" f={f} />}><CamRig shot={shot} /><YamaThrone f={f} /></Scene3D>; };
/* 31 · 116.35–126.1 · CTA: the stake at sunset, camera rises back into the clouds (reverse sky-dive) */
const S31: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={FOG_SUN} fadeOut={30} dur={dur} overlay={<Birds f={f} y={220} />}>
    <CamRig shot={camSkyDive(Math.max(0, dur - 40 - f), dur - 40, [0, 19, 0], { endR: 18, endH: 20, turns: 0.5, fov1: 44, startH: 160, startR: 240 })} />
    <StakeGround f={f} /><Clouds f={f} time="sunset" n={10} radius={240} height={140} />
    <Sage f={f} at={[0, 15.6, 0]} s={0.85} arms={DHYAN} kneel={1} blink /></Scene3D>; };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 5.25, C: S1 }, { s: 5.25, e: 8.44, C: S2 }, { s: 8.44, e: 10.84, C: S3 }, { s: 10.84, e: 12.78, C: S4 },
  { s: 12.78, e: 15.66, C: S5 }, { s: 15.66, e: 24.17, C: S6 }, { s: 24.17, e: 28.88, C: S7 }, { s: 28.88, e: 32.58, C: S8 },
  { s: 32.58, e: 34.6, C: S9 }, { s: 34.6, e: 36.04, C: S10 }, { s: 36.04, e: 38.0, C: S11 }, { s: 38.0, e: 41.44, C: S12 },
  { s: 41.44, e: 47.68, C: S13 }, { s: 47.68, e: 53.12, C: S14 }, { s: 53.12, e: 56.41, C: S15 }, { s: 56.41, e: 59.78, C: S16 },
  { s: 59.78, e: 65.18, C: S17 }, { s: 65.18, e: 71.16, C: S18 }, { s: 71.16, e: 74.98, C: S19 }, { s: 74.98, e: 80.32, C: S20 },
  { s: 80.32, e: 84.1, C: S21 }, { s: 84.1, e: 87.86, C: S22 }, { s: 87.86, e: 92.25, C: S23 }, { s: 92.25, e: 94.49, C: S24 },
  { s: 94.49, e: 98.61, C: S25 }, { s: 98.61, e: 102.71, C: S26 }, { s: 102.71, e: 106.7, C: S27 }, { s: 106.7, e: 110.44, C: S28 },
  { s: 110.44, e: 112.02, C: S29 }, { s: 112.02, e: 116.35, C: S30 }, { s: 116.35, e: 126.1, C: S31 },
];
