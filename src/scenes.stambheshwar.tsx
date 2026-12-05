// STAMBHESHWAR MAHADEV reel (real 3D toon, 116 s). Voice: user's MP3. Scenes follow the SRT line by line.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, Shot, lerp, ease } from './toon/kit3d';
import { Character, KARTIKEYA, TARAKA, VISHNU, VISHWAKARMA, HandItem, ArmPose } from './toon/people';
import { SeaShrine, Battlefield, Forge, Devas, GoldenPillar, Shivling } from './toon/stam';
import { Birds, Petals, SkyRays } from './kedar3d';
import { Snow } from './deva';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';

type SP = { t0: number; dur: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const SKY_SEA = 'linear-gradient(#24306A,#8A5A8A 42%,#F0A070 74%,#F6C890)';
const SKY_NIGHT = 'linear-gradient(#060A22,#18245A 55%,#3A3A70)';
const SKY_DAY = 'linear-gradient(#3A78C8,#8EC0EA 55%,#E8DCC0)';
const SKY_WAR = 'linear-gradient(#2A1238,#8A3040 50%,#F08A4A 85%)';
const SKY_GOLD = 'linear-gradient(#2A1A50,#B0605A 45%,#FFC070 80%)';
const FOG_SEA: [string, number, number] = ['#E8B0A0', 300, 1500];
const FOG_WAR: [string, number, number] = ['#C87A6A', 220, 1100];

/** small source / place tag at the top-left (like the reference reel) */
const Pill: React.FC<{ text: string; f: number; at?: number }> = ({ text, f, at = 4 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl);
  const w = text.length * 9.5 + 34;
  return <g transform={`translate(24,${150 - (1 - k) * 10})`} opacity={k}>
    <rect width={w} height={30} rx={15} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
    <circle cx={16} cy={15} r={4} fill="#C8202A" />
    <text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#3A2410">{text}</text>
  </g>;
};
const useF = (t0: number) => { const f = useCurrentFrame(); return { f, t: t0 + f / FPS }; };
const Flash: React.FC<{ f: number; a: number; b: number; c?: string; peak?: number }> = ({ f, a, b, c = '#FFF4D8', peak = 1 }) =>
  <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : peak * (1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2))) }} />;
const SPEAR_HOLD: ArmPose = { sx: 25, sz: 18, el: 70, item: 'spear', itemRot: [85, 0, 0] };

/* 1 · 0–5.4 · hook: fly in over the sea toward the pillared shrine */
const S1: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [70, 30, -150], look: [0, 4, 0], fov: 50 }], [dur, { pos: [24, 12, -52], look: [0, 4, 0], fov: 48 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} fadeIn={0} under={<SkyRays cx={330} cy={430} f={f} op={0.12} />} overlay={<Birds f={f} y={180} speed={2} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.6} /></Scene3D>; };
/* 2 · 5.4–9.9 · Gujarat coast, wide aerial */
const S2: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-90, 70, -170], look: [0, 0, 20], fov: 55 }], [dur, { pos: [-50, 45, -120], look: [0, 2, 10], fov: 52 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} under={<SkyRays cx={360} cy={420} f={f} op={0.1} />} overlay={<><Pill text="कवि कंबोई, भरूच, गुजरात" f={f} /><Birds f={f + 60} y={160} /></>}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.6} /></Scene3D>; };
/* 3 · 9.9–15.6 · the tide rises and the 4-ft Shivling disappears */
const S3: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const tide = interpolate(f, [8, dur - 10], [-0.6, 6.8], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [12, 7, -24], look: [0, 2.6, 0], fov: 46 }], [dur, { pos: [16, 10, -30], look: [0, 3, 0], fov: 48 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} overlay={<Pill text="4 फ़ीट शिवलिंग" f={f} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={tide} /></Scene3D>; };
/* 4 · 15.6–19.9 · the water goes down, the shrine comes back; "par kyun?" push-in */
const S4: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const tide = interpolate(f, [0, dur * 0.65], [6.8, -0.6], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [18, 10, -34], look: [0, 3, 0], fov: 48 }], [dur * 0.7, { pos: [10, 6, -22], look: [0, 3, 0], fov: 46 }], [dur, { pos: [3, 4.6, -11], look: [0, 3.2, 0], fov: 42 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA}><CamRig shot={shot} /><SeaShrine f={f} tide={tide} /></Scene3D>; };
/* 5 · 19.9–22.5 · cold open: Kartikeya cries out, kneeling on the battlefield */
const S5: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [0, 8.6, -21], look: [0, 7.2, 0], fov: 40 }], [dur, { pos: [0, 8.4, -17], look: [0, 7.4, 0], fov: 38 }]]);
  return <AbsoluteFill><Scene3D sky={SKY_WAR} fog={FOG_WAR} fadeIn={0} overlay={<Snow f={f} n={14} />}>
    <CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={KARTIKEYA} f={f} at={[0, 0, 0]} expr="anguish" talk={mouth('kartikeya', t)} pose={{ kneel: 1, lean: 8, headTilt: -14, arms: [{ sx: 40, sz: 25, el: 70 }, { sx: 40, sz: 25, el: 70 }] }} />
    <group position={[3, 0.3, -3]} rotation={[Math.PI / 2, 0, 0.4]}><HandItem item="spear" f={f} /></group>
  </Scene3D><Flash f={f} a={0} b={5} c="#FFE0C0" /></AbsoluteFill>; };
/* 6 · 22.5–31.4 · back to the Shivling at dusk: the hidden story; answer soon */
const S6: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const a = interpolate(f, [0, dur], [-0.5, 0.6]);
  const shot: Shot = { pos: [Math.sin(a) * 16, 6 - f * 0.004, -Math.cos(a) * 16], look: [0, 3, 0], fov: 44 };
  return <Scene3D sky={SKY_NIGHT} fog={['#2A3460', 200, 1200]} overlay={<Petals f={f} n={10} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.6} time="night" glow={0.5 + 0.2 * Math.sin(f / 12)} /></Scene3D>; };
/* 7 · 31.4–36 · Tarakasura conquered the three worlds */
const S7: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-6, 4, -26], look: [2, 12, 10], fov: 52 }], [dur, { pos: [-10, 3, -20], look: [2, 13, 10], fov: 50 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR} overlay={<Pill text="स्कंद पुराण · कौमारिका खंड" f={f} />}>
    <CamRig shot={shot} /><Battlefield f={f} />
    <Character look={TARAKA} f={f} at={[3, 0, 10]} s={1.35} rotY={-0.15} expr="fierce" blink={blinkAt(f)} pose={{ arms: [{ sx: 10, sz: 30, el: 30 }, { sx: 150, sz: 20, el: 10, item: 'sword', itemRot: [60, 0, 0] }] }} />
    <Devas f={f} at={[-4, 0, -2]} n={3} />
  </Scene3D>; };
/* 8 · 36–39.6 · the boon: only Shiva's son can kill him (Taraka laughs, low angle) */
const S8: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const laugh = Math.max(0, Math.sin(f / 2.6)) * 0.8;
  const shot = shotPath(f, [[0, { pos: [0, 7, -18], look: [0, 12.5, 0], fov: 44 }], [dur, { pos: [0, 8, -15], look: [0, 12.8, 0], fov: 40 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={TARAKA} f={f} s={1.15} expr="fierce" talk={laugh} pose={{ headTilt: -8, arms: [{ sx: 20, sz: 40, el: 40 }, { sx: 20, sz: 40, el: 40 }] }} /></Scene3D>; };
/* 9 · 39.6–42.7 · then came Kartikeya: descends in a golden glow */
const S9: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const y = interpolate(f, [0, dur * 0.7], [26, 0], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [0, 10, -34], look: [0, 14, 0], fov: 46 }], [dur, { pos: [0, 8, -26], look: [0, 8, 0], fov: 44 }]]);
  return <AbsoluteFill><Scene3D sky={SKY_GOLD} fog={FOG_WAR} under={<SkyRays cx={270} cy={360} f={f * 2} op={0.22} />}>
    <CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={{ ...KARTIKEYA, halo: '#FFE7A0' }} f={f} at={[0, y, 0]} expr="calm" blink={blinkAt(f + 20)} pose={{ arms: [{ sz: 14, el: 15 }, SPEAR_HOLD] }} />
  </Scene3D><Flash f={f} a={dur * 0.62} b={dur * 0.82} peak={0.6} /></AbsoluteFill>; };
/* 10 · 42.7–45.3 · war: spear raised… the hand stops */
const S10: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const up = interpolate(f, [0, dur * 0.5], [0, 1], cl);
  const shot = shotPath(f, [[0, { pos: [-14, 9, -24], look: [2, 9, 10], fov: 50 }], [dur, { pos: [-12, 9, -20], look: [0, 10, 6], fov: 48 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} />
    <Character look={TARAKA} f={f} at={[6, 0, 20]} rotY={-0.6} s={1.15} expr="angry" pose={{ arms: [{ sz: 20, el: 30 }, { sx: 60, sz: 20, el: 40, item: 'sword', itemRot: [80, 0, 0] }] }} />
    <Character look={KARTIKEYA} f={f} at={[-5, 0, 4]} rotY={0.75} expr={f > dur * 0.6 ? 'sad' : 'angry'} blink={blinkAt(f)} pose={{ arms: [{ sz: 14, el: 15 }, { sx: 60 + 110 * up, sz: 12, el: 10, item: 'spear', itemRot: [180 - (60 + 110 * up) - 10, 0, 0] }] }} />
  </Scene3D>; };
/* 11 · 45.3–48.06 · because Tarakasura was a Shiva devotee: close on tripundra + rudraksh */
const S11: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 12, -16], look: [0, 11.2, 0], fov: 42 }], [dur, { pos: [0, 12.6, -10], look: [0, 12, 0], fov: 38 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={TARAKA} f={f} s={1.1} expr="calm" blink={blinkAt(f)} pose={{ headTilt: 4, arms: [{ sx: 70, sz: 0, el: 80 }, { sx: 70, sz: 0, el: 80 }] }} />
    <Shivling at={[0, 6.6, -3.2]} s={0.22} glow={0.6} f={f} /></Scene3D>; };
/* 12 · 48.06–49.7 · Vishnu: "Prahar karo, Kumar!" */
const S12: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [0, 10.5, -20], look: [0, 10.5, 0], fov: 42 }], [dur, { pos: [0, 10.8, -17], look: [0, 10.8, 0], fov: 40 }]]);
  return <Scene3D sky={SKY_GOLD} fog={FOG_WAR} under={<SkyRays cx={270} cy={300} f={f} op={0.18} />}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={VISHNU} f={f} expr="angry" talk={mouth('vishnu', t)} pose={{ arms: [{ sx: 30, sz: 10, el: 50, item: 'padma' }, { sx: 80, sz: 20, el: 5 }, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }] }} /></Scene3D>; };
/* 13 · 49.7–52.8 · the spear flies, flash, Tarakasura falls */
const S13: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const hit = 22, fly = interpolate(f, [4, hit], [0, 1], cl), fall = interpolate(f, [hit, hit + 22], [0, 1], { ...cl, easing: ease });
  const sp: [number, number, number] = [lerp(-4, 5, fly), lerp(11, 13, fly), lerp(2, 18, fly)];
  const shot = shotPath(f, [[0, { pos: [-18, 9, -12], look: [2, 10, 12], fov: 52 }], [dur, { pos: [-16, 8, -6], look: [5, 6, 18], fov: 50 }]]);
  return <AbsoluteFill><Scene3D sky={SKY_WAR} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} />
    <group position={[6, 0, 20]} rotation={[-fall * 1.45, -0.6, 0]}><Character look={TARAKA} f={f} s={1.15} expr={f > hit ? 'anguish' : 'angry'} pose={{ arms: [{ sx: 20 + fall * 60, sz: 40, el: 20 }, { sx: 20 + fall * 60, sz: 40, el: 20 }] }} /></group>
    <Character look={KARTIKEYA} f={f} at={[-5, 0, 4]} rotY={0.75} expr="angry" pose={{ lean: 6, arms: [{ sz: 14, el: 15 }, { sx: 150, sz: 12, el: 0 }] }} />
    {f >= 4 && f < hit && <group position={sp} rotation={[1.3, 0.5, 0]}><HandItem item="spear" f={f} /></group>}
  </Scene3D><Flash f={f} a={hit - 2} b={hit + 6} /></AbsoluteFill>; };
/* 14 · 52.8–54.4 · the devas won */
const S14: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 8, -34], look: [0, 7, 0], fov: 50 }], [dur, { pos: [0, 8, -30], look: [0, 7, 0], fov: 48 }]]);
  return <Scene3D sky={SKY_GOLD} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} army={false} /><Devas f={f} n={5} cheer={1} /></Scene3D>; };
/* 15 · 54.4–57.65 · …but Kartikeya lost, to his own heart: alone, kneeling, camera pulls back */
const S15: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 8.5, -14], look: [0, 7.5, 0], fov: 40 }], [dur, { pos: [6, 14, -36], look: [0, 6, 0], fov: 46 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR} overlay={<Snow f={f} n={10} />}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={KARTIKEYA} f={f} expr="sad" blink={blinkAt(f)} pose={{ kneel: 1, lean: 14, headTilt: 18, arms: [{ sx: 20, sz: 18, el: 40 }, { sx: 20, sz: 18, el: 40 }] }} />
    <group position={[3.5, 0.3, -2]} rotation={[Math.PI / 2, 0, 0.6]}><HandItem item="spear" f={f} /></group></Scene3D>; };
/* 16 · 57.65–62.45 · Kartikeya: "I killed my father's devotee… how will this sin be washed?" */
const S16: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [2, 8.4, -13], look: [0, 7.8, 0], fov: 40 }], [dur, { pos: [0, 8.2, -10.5], look: [0, 7.9, 0], fov: 38 }]]);
  return <Scene3D sky={SKY_WAR} fog={FOG_WAR}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={KARTIKEYA} f={f} expr="sad" talk={mouth('kartikeya', t)} blink={blinkAt(f)} pose={{ kneel: 1, lean: 6, headTilt: -6, arms: [{ sx: 35, sz: 20, el: 60 }, { sx: 35, sz: 20, el: 60 }] }} /></Scene3D>; };
/* 17 · 62.45–69.46 · Vishnu consoles him: install Shivlingas */
const S17: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const shot = shotPath(f, [[0, { pos: [-9, 7, -20], look: [2, 9, 6], fov: 48 }], [dur, { pos: [-6, 8, -15], look: [2, 10, 6], fov: 44 }]]);
  return <Scene3D sky={SKY_GOLD} fog={FOG_WAR} under={<SkyRays cx={330} cy={300} f={f} op={0.14} />}><CamRig shot={shot} /><Battlefield f={f} army={false} />
    <Character look={VISHNU} f={f} at={[3, 0, 8]} rotY={-0.25} expr="calm" talk={mouth('vishnu', t)} blink={blinkAt(f)} pose={{ arms: [{ sx: 30, sz: 10, el: 50, item: 'padma' }, { sx: 55, sz: 15, el: 30 }, { sz: 78, sy: 90, el: -105, item: 'shankh' }, { sz: 78, sy: 90, el: -105, item: 'chakra', itemRot: [0, 90, 0] }] }} />
    <Character look={KARTIKEYA} f={f} at={[-3, 0, 0]} rotY={2.6} expr="sad" pose={{ kneel: 1, headTilt: -10, arms: [{ sx: 30, sz: 15, el: 60 }, { sx: 30, sz: 15, el: 60 }] }} /></Scene3D>; };
/* 18 · 69.46–76.1 · Vishwakarma shapes three Shivlingas (they appear one by one) */
const S18: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useF(t0);
  const n = t < 71.0 ? 0 : t < 73.2 ? 1 : t < 74.15 ? 2 : 3;
  const names = ['प्रतिज्ञेश्वर', 'कपालेश्वर', 'कुमारेश्वर'];
  const shot = shotPath(f, [[0, { pos: [0, 12, -24], look: [0, 6.5, 8], fov: 52 }], [dur, { pos: [0, 13, -29], look: [0, 6.5, 8], fov: 54 }]]);
  return <Scene3D sky="linear-gradient(#0E0A24,#3A1A50 60%,#7A3A5A)" overlay={<>{names.slice(0, n).map((nm, i) => <g key={i} transform={`translate(${[150, 270, 390][i]},${700})`}><rect x={-62} y={-16} width={124} height={30} rx={8} fill="#140610" opacity={0.8} stroke="#F5C451" /><text textAnchor="middle" y={6} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#F5C451">{nm}</text></g>)}</>}>
    <CamRig shot={shot} /><Forge f={f} lingas={n} />
    <Character look={VISHWAKARMA} f={f} at={[0, 0, 14]} s={0.95} blink={blinkAt(f)} pose={{ arms: [{ sx: 40 + Math.sin(f / 3) * 15, sz: 10, el: 40, item: 'chisel' }, { sx: 60 + Math.max(0, Math.sin(f / 3)) * 40, sz: 10, el: 40, item: 'hammer', itemRot: [180, 0, 0] }, { sz: 78, sy: 90, el: -100, item: 'scale' }, { sz: 78, sy: 90, el: -100, item: 'book' }] }} /></Scene3D>; };
/* 19 · 76.1–81.7 · where the Mahi meets the sea, the devas raise a golden pillar */
const S19: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const rise = interpolate(f, [dur * 0.45, dur * 0.85], [0, 1], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [60, 60, -150], look: [-20, 4, 20], fov: 55 }], [dur, { pos: [20, 24, -80], look: [-24, 12, 20], fov: 50 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} under={<SkyRays cx={260} cy={360} f={f} op={0.14} />} overlay={<Pill text="मही-सागर संगम" f={f} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.8} lamps={false} /><GoldenPillar at={[-30, 2, 20]} rise={rise} f={f} />
    <Devas f={f} at={[-30, 2, -2]} n={3} /></Scene3D>; };
/* 20 · 81.7–84.3 · Stambheshwar Mahadev appears beside the pillar */
const S20: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const g = interpolate(f, [0, dur * 0.6], [0.2, 1.2], cl);
  const shot = shotPath(f, [[0, { pos: [8, 6, -20], look: [-6, 6, 6], fov: 48 }], [dur, { pos: [5, 5, -14], look: [-4, 5, 4], fov: 46 }]]);
  return <AbsoluteFill><Scene3D sky={SKY_GOLD} fog={FOG_SEA} under={<SkyRays cx={300} cy={420} f={f * 2} op={0.25} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.8} glow={g} lamps={false} /><GoldenPillar at={[-30, 2, 20]} f={f} /></Scene3D>
    <Flash f={f} a={0} b={10} peak={0.5} /></AbsoluteFill>; };
/* 21 · 84.3–91.1 · belief: since then the sea itself bathes Mahadev twice a day */
const S21: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const tide = interpolate(f, [10, dur], [-0.6, 3.6], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [6, 4.5, -12], look: [0, 3, 0], fov: 42 }], [dur, { pos: [9, 5.5, -16], look: [0, 3, 0], fov: 44 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} overlay={<><Pill text="मान्यता" f={f} /><Petals f={f} n={12} /></>}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={tide} glow={0.5} /></Scene3D>; };
/* 22 · 91.1–96.7 · that is why it disappears: it does not drown, it bathes */
const S22: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const tide = interpolate(f, [0, dur * 0.8], [3.6, 7.2], { ...cl, easing: ease });
  const shot = shotPath(f, [[0, { pos: [14, 8, -30], look: [0, 3, 0], fov: 46 }], [dur, { pos: [30, 34, -70], look: [0, 4, 0], fov: 50 }]]);
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} under={<SkyRays cx={330} cy={430} f={f} op={0.12} />} overlay={<Birds f={f} y={170} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={tide} glow={0.3} /></Scene3D>; };
/* 23 · 96.7–101.7 · today darshan follows the tide: devotees walk out at low tide */
const S23: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [10, 9, -80], look: [0, 3, -20], fov: 48 }], [dur, { pos: [8, 8, -64], look: [0, 3, -10], fov: 46 }]]);
  return <Scene3D sky={SKY_DAY} fog={['#D8E4F0', 300, 1500]} overlay={<Pill text="आज भी" f={f} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-1.2} time="day" pilgrims /></Scene3D>; };
/* 24 · 101.7–107.3 · lesson: true repentance, worship of Rudra (Shivling at night with diyas) */
const S24: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 5, -15], look: [0, 3, 0], fov: 40 }], [dur, { pos: [0, 5.6, -19], look: [0, 3.2, 0], fov: 42 }]]);
  return <Scene3D sky={SKY_NIGHT} fog={['#2A3460', 200, 1200]} overlay={<Pill text="स्कंद पुराण" f={f} />}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={-0.6} time="night" glow={0.6} /></Scene3D>; };
/* 25 · 107.3–116.2 · CTA: sunset orbit, hold */
const S25: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const a = interpolate(f, [0, dur], [-0.9, 0.2]);
  const shot: Shot = { pos: [Math.sin(a) * 46, 18, -Math.cos(a) * 46], look: [0, 5, 0], fov: 50 };
  return <Scene3D sky={SKY_SEA} fog={FOG_SEA} under={<SkyRays cx={300} cy={420} f={f} op={0.14} />} overlay={<Birds f={f} y={170} />} fadeOut={20} dur={dur}>
    <CamRig shot={shot} /><SeaShrine f={f} tide={1.2} glow={0.4} /></Scene3D>; };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 5.4, C: S1 }, { s: 5.4, e: 9.88, C: S2 }, { s: 9.88, e: 15.56, C: S3 }, { s: 15.56, e: 19.88, C: S4 },
  { s: 19.88, e: 22.52, C: S5 }, { s: 22.52, e: 31.4, C: S6 }, { s: 31.4, e: 36.0, C: S7 }, { s: 36.0, e: 39.6, C: S8 },
  { s: 39.6, e: 42.75, C: S9 }, { s: 42.75, e: 45.28, C: S10 }, { s: 45.28, e: 48.0, C: S11 }, { s: 48.0, e: 49.7, C: S12 },
  { s: 49.7, e: 52.81, C: S13 }, { s: 52.81, e: 54.37, C: S14 }, { s: 54.37, e: 57.62, C: S15 }, { s: 57.62, e: 62.45, C: S16 },
  { s: 62.45, e: 69.46, C: S17 }, { s: 69.46, e: 76.1, C: S18 }, { s: 76.1, e: 81.71, C: S19 }, { s: 81.71, e: 84.26, C: S20 },
  { s: 84.26, e: 91.12, C: S21 }, { s: 91.12, e: 96.67, C: S22 }, { s: 96.67, e: 101.67, C: S23 }, { s: 101.67, e: 107.26, C: S24 },
  { s: 107.26, e: 116.2, C: S25 },
];
