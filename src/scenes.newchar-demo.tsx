// Demo (14.6 s) with the new characters: 4-headed Brahma on the pink lotus in Swarg (sky-dive), old rishi in padmasana
// on the gold lotus, middle-aged rishi (disciple), thieves, soldier with lip-sync. Voice = the user's MP3 (24.0–34.6 s).
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive } from './toon/kit3d';
import { Character, RISHI, RISHI_YUVA, BRAHMA, BRAHMA_ARMS, GYAN, THIEF, SOLDIER } from './toon/people';
import { Ashram } from './toon/vidura';
import { SwargLok, LotusSeat, Hamsa } from './toon/lok';
import { NameTag, Petals3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Birds } from './kedar3d';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';
type SP = { t0: number; dur: number };
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const FOG_M: [string, number, number] = [SKY_FOG.morning, 220, 1300];
const Pill: React.FC<{ text: string; f: number; at?: number }> = ({ text, f, at = 4 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), w = text.length * 9.5 + 34;
  return <g transform={`translate(24,${150 - (1 - k) * 10})`} opacity={k}><rect width={w} height={30} rx={15} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} /><circle cx={16} cy={15} r={4} fill="#C8202A" /><text x={28} y={21} fontFamily="HindD" fontWeight={700} fontSize={15} fill="#3A2410">{text}</text></g>;
};
/* 1 · Brahma in Swarg: sky-dive onto the lotus */
const S1: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={[SKY_FOG.day, 300, 1400]} fadeIn={0} overlay={<NameTag f={f} text="ब्रह्मा जी · सृष्टि के रचयिता" x={110} y={200} at={dur - 40} />}>
    <CamRig shot={camSkyDive(f, dur - 12, [0, 20.5, -1.5], { startH: 150, startR: 220, endR: 20, endH: 21, turns: 0.4, fov1: 46 })} />
    <SwargLok f={f} /><Petals3D f={f} centre={[0, 12, -2]} r={14} h={22} />
    <LotusSeat at={[0, 11.6, -1.5]} s={1.25} kind="pink" />
    <Character look={BRAHMA} f={f} at={[0, 14.1, -1.5]} s={0.85} expr="calm" blink={blinkAt(f)} pose={{ sit: 1, arms: BRAHMA_ARMS }} />
    <Hamsa at={[-4.2, 11.6, -6]} s={0.7} rotY={0.6} f={f} /></Scene3D>; };
/* 2 · "महाभारत कहता है, मांडव्य ऋषि मौन व्रत में तपस्या कर रहे थे" — old rishi in padmasana on the gold lotus */
const S2: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-16, 13, -26], look: [0, 6, 0], fov: 46 }], [dur, { pos: [-5, 8.5, -15], look: [0, 6.6, 0], fov: 40 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_M} overlay={<><Pill text="महाभारत, आदि पर्व" f={f} /><NameTag f={f} text="माण्डव्य ऋषि" x={330} y={250} at={40} /><Birds f={f} y={200} /></>}>
    <CamRig shot={shot} /><Ashram f={f} /><Clouds f={f} time="morning" n={10} radius={260} height={120} />
    <LotusSeat at={[0, 0, 0]} s={1.3} kind="gold" />
    <Character look={RISHI} f={f} at={[0, 2.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></Scene3D>; };
/* 3 · thieves hide the wealth near the two meditating rishis (master + middle-aged disciple) */
const S3: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const run = (k: number) => interpolate(f, [0, dur], [k, k - 30], cl);
  const shot = shotPath(f, [[0, { pos: [-26, 10, -22], look: [0, 5, 8], fov: 50 }], [dur, { pos: [-22, 9, -16], look: [0, 5, 8], fov: 48 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_M} overlay={<NameTag f={f} text="शिष्य (मध्यम आयु के ऋषि)" x={250} y={330} at={10} hold={70} />}>
    <CamRig shot={shot} /><Ashram f={f} chest={f > dur * 0.5} />
    <LotusSeat at={[0, 0, 0]} s={1.3} kind="gold" /><Character look={RISHI} f={f} at={[0, 2.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} />
    <mesh position={[-8, 0.8, 3]}><boxGeometry args={[6, 1.6, 5]} /><meshToonMaterial color="#8A8680" /></mesh>
    <Character look={RISHI_YUVA} f={f} at={[-8, 1.6, 3]} s={0.85} rotY={-0.3} expr="calm" blink pose={{ sit: 1, arms: GYAN }} />
    {[0, 1].map((i) => <Character key={i} look={THIEF} f={f + i * 9} at={[run(22 + i * 5), Math.abs(Math.sin(f / 3 + i)) * 0.6, 16 + i * 4]} rotY={-Math.PI / 2} s={0.8} expr="fierce"
      pose={{ lean: 14, arms: [{ sx: 40 + Math.sin(f / 3 + i) * 30, sz: 10, el: 40, item: i === 0 && f < dur * 0.5 ? 'bundle' : 'none' }, { sx: -30 - Math.sin(f / 3 + i) * 30, sz: 10, el: 30 }] }} />)}</Scene3D>; };
/* 4 · soldier (lip-sync): "बोलो साधु, चोर किधर गए?" — the rishis stay silent */
const S4: React.FC<SP> = ({ t0, dur }) => { const f = useCurrentFrame(), t = t0 + f / FPS;
  const shot = shotPath(f, [[0, { pos: [-15, 10.5, -18], look: [-1, 7.5, 2], fov: 46 }], [dur, { pos: [-13, 10, -15], look: [-1, 7.8, 2], fov: 44 }]]);
  return <Scene3D sky={SKY.morning} fog={FOG_M} fadeOut={10} dur={dur}><CamRig shot={shot} /><Ashram f={f} chest />
    <LotusSeat at={[3, 0, 6]} s={1.3} kind="gold" /><Character look={RISHI} f={f} at={[3, 2.6, 6]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} />
    <Character look={SOLDIER} f={f} at={[-3, 0, 0]} rotY={0.6} s={0.95} expr="angry" talk={mouth('soldier', t)} blink={blinkAt(f)}
      pose={{ arms: [{ sx: 75, sz: 14, el: 10 }, { sx: 20, sz: 12, el: 30, item: 'spear', itemRot: [70, 0, 0] }] }} /></Scene3D>; };
export const SCENES = [{ s: 0, e: 3.6, C: S1 }, { s: 3.6, e: 8.38, C: S2 }, { s: 8.38, e: 12.08, C: S3 }, { s: 12.08, e: 14.6, C: S4 }];
