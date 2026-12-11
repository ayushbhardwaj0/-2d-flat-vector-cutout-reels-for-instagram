// 10 s demo with audio: visible lips between beard and moustache (lip-sync), krodh embers, name tag, curse Impact + shake.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath } from './toon/kit3d';
import { Character, MANDAVYA, YAMA, GASP } from './toon/people';
import { Yamlok } from './toon/vidura';
import { Impact, shake, addV, NameTag, Embers, FollowPill } from './toon/fx';
import { FPS } from './theme';
import { mouth, blinkAt } from './kit';
type SP = { t0: number; dur: number };
const SKY_YAM = 'linear-gradient(#0A0408,#3A0A14 50%,#8A2A1A)';
const FOG: [string, number, number] = ['#3A0A10', 80, 320];
/* sage close-up, talking: lips clearly visible */
const A: React.FC<SP> = ({ t0, dur }) => { const f = useCurrentFrame(), t = t0 + f / FPS;
  const shot = shotPath(f, [[0, { pos: [-2.2, 9.9, 8], look: [0, 9.3, 0], fov: 36 }], [dur, { pos: [-1.4, 9.8, 5.6], look: [0, 9.4, 0], fov: 34 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG} fadeIn={0} overlay={<NameTag f={f} text="माण्डव्य ऋषि" x={40} y={190} px={200} py={300} at={4} hold={60} />}>
    <CamRig shot={shot} /><Yamlok f={f} throne={false} /><Embers f={f} centre={[0, 0, 10]} r={16} h={26} />
    <Character look={MANDAVYA} f={f} rotY={Math.PI} expr="angry" talk={mouth('mandavya', t)} blink={blinkAt(f)} pose={{ arms: [{ sx: 30, sz: 18, el: 50 }, { sx: 30, sz: 18, el: 50 }] }} /></Scene3D>; };
/* Yama shocked on the throne */
const B: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [2, 14.5, -4], look: [0, 13.4, 16], fov: 38 }], [dur, { pos: [1, 14.2, 3], look: [0, 13.6, 16], fov: 34 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG} overlay={<NameTag f={f} text="यमराज · धर्मराज" x={150} y={170} at={3} />}>
    <CamRig shot={shot} /><Yamlok f={f} />
    <Character look={YAMA} f={f} at={[0, 6.8, 16]} s={0.95} expr="shock" pose={{ kneel: 1, arms: [GASP, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }] }} /></Scene3D>; };
/* the curse: pointing finger, impact, shake, embers */
const C: React.FC<SP> = ({ t0, dur }) => { const f = useCurrentFrame(), t = t0 + f / FPS;
  const base = shotPath(f, [[0, { pos: [-13, 11, -12], look: [0, 10, 10], fov: 48 }], [dur, { pos: [-9, 11, -6], look: [0, 11, 12], fov: 44 }]]);
  return <Scene3D sky={SKY_YAM} fog={FOG} fadeOut={8} dur={dur} overlay={<><Impact f={f} at={4} x={300} y={330} color="#FF8A3A" /><FollowPill f={f} at={70} /></>}>
    <CamRig shot={{ ...base, pos: addV(base.pos, shake(f, 4, 0.8)) }} /><Yamlok f={f} /><Embers f={f} r={26} n={90} />
    <Character look={YAMA} f={f} at={[0, 6.8, 16]} s={0.95} expr="sad" tears={Math.min(1, f / 40)} pose={{ kneel: 1, headTilt: 12, arms: [{ sx: 25, sz: 12, el: 40, item: 'pasha' }, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }] }} />
    <Character look={MANDAVYA} f={f} rotY={Math.PI - 0.2} expr="fierce" talk={mouth('mandavya', t)} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 88, sz: 8, el: 4 }] }} /></Scene3D>; };
export const SCENES = [{ s: 0, e: 3.4, C: A }, { s: 3.4, e: 6.1, C: B }, { s: 6.1, e: 10, C: C }];
