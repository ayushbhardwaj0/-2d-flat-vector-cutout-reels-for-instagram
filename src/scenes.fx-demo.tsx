// DEMO of the Puran-Paper-inspired upgrades: cold-open Impact + shake, krodh sky + embers, SwargLok floating realm,
// sun halo, NameTag pills, Petals3D, tears + shock, Crowd, FollowPill.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive } from './toon/kit3d';
import { Character, MANDAVYA, VIDURA, YUDHISHTHIRA, BRAHMA, GASP } from './toon/people';
import { Ashram } from './toon/vidura';
import { SwargLok, Crowd, Pavilion } from './toon/lok';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';

type SP = { t0: number; dur: number };
const DHYAN = [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }];
/* A · cold open on the biggest moment: the curse hits */
const A: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const sh = shake(f, 4, 0.7);
  const shot = shotPath(f, [[0, { pos: [-3, 10, -16], look: [0, 9, 0], fov: 42 }], [dur, { pos: [-2, 9.6, -11], look: [0, 9.2, 0], fov: 40 }]]);
  return <Scene3D sky={SKY.krodh} fog={[SKY_FOG.krodh, 120, 600]} fadeIn={0} overlay={<Impact f={f} at={4} x={330} y={330} />}>
    <CamRig shot={{ ...shot, pos: addV(shot.pos, sh) }} />
    <Ashram f={f} /><Clouds f={f} time="krodh" n={14} radius={300} height={90} /><Embers f={f} r={25} />
    <Character look={MANDAVYA} f={f} s={0.95} expr="fierce" talk={0.5} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 88, sz: 8, el: 4 }] }} /></Scene3D>; };
/* B · sky-dive into the bright floating Swarg, Brahma with sun halo + name tag + petals */
const B: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={[SKY_FOG.day, 300, 1400]} overlay={<NameTag f={f} text="ब्रह्मा · सृष्टि के रचयिता" x={150} y={250} px={270} py={330} at={dur - 45} />}>
    <CamRig shot={camSkyDive(f, dur - 30, [0, 20, -2.5], { startH: 170, startR: 260, endR: 22, endH: 21, turns: 0.45, fov1: 44 })} />
    <SwargLok f={f} /><Petals3D f={f} centre={[0, 10, -2]} r={16} h={26} />
    <Character look={BRAHMA} f={f} at={[0, 11.6, -2.5]} s={0.95} expr="calm" pose={{ arms: [{ sx: 40, sz: 12, el: 40, item: 'book' }, { sx: 60, sz: 10, el: 30 }] }} /></Scene3D>; };
/* C · calm → anger: flash, sky turns krodh red, embers rise */
const C: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const angry = f > dur * 0.4;
  const shot = shotPath(f, [[0, { pos: [-14, 9, -26], look: [0, 6, 0], fov: 46 }], [dur, { pos: [-8, 8, -16], look: [0, 6.5, 0], fov: 42 }]]);
  return <Scene3D sky={angry ? SKY.krodh : SKY.morning} fog={angry ? [SKY_FOG.krodh, 120, 600] : [SKY_FOG.morning, 220, 1300]} overlay={<Impact f={f} at={Math.round(dur * 0.4)} x={270} y={380} color="#FF7A3A" />}>
    <CamRig shot={shot} /><Ashram f={f} /><Clouds f={f} time={angry ? 'krodh' : 'morning'} n={14} radius={300} height={100} />
    {angry && <Embers f={f} r={22} />}
    <Character look={MANDAVYA} f={f} s={0.9} expr={angry ? 'fierce' : 'calm'} blink={!angry} pose={angry ? { arms: [{ sx: 30, sz: 18, el: 50 }, { sx: 30, sz: 18, el: 50 }] } : { kneel: 1, arms: DHYAN }} /></Scene3D>; };
/* D · emotions: tears (Vidura) and shock with hand to mouth (Yudhishthira), with name tags */
const D: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 9.6, -24], look: [0, 8.6, 0], fov: 40 }], [dur, { pos: [0, 9.6, -21], look: [0, 8.8, 0], fov: 38 }]]);
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 200, 900]} overlay={<><NameTag f={f} text="विदुर" x={355} y={300} px={360} py={370} at={4} /><NameTag f={f} text="युधिष्ठिर" x={40} y={300} px={150} py={370} at={10} /></>}>
    <CamRig shot={shot} /><Ashram f={f} time="sunset" />
    <Character look={VIDURA} f={f} at={[-2.3, 0, 0]} rotY={-0.3} s={0.85} expr="sad" tears={Math.min(1, f / 30)} pose={{ headTilt: 6, arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] }} />
    <Character look={YUDHISHTHIRA} f={f} at={[2.3, 0, 0]} rotY={0.3} s={0.85} expr="shock" pose={{ arms: [GASP, { sz: 8, el: 12 }] }} /></Scene3D>; };
/* E · ending: crowd walking to the temple + follow pill */
const E: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 24, -34], look: [0, 8, 34], fov: 50 }], [dur, { pos: [0, 28, -30], look: [0, 8, 40], fov: 52 }]]);
  return <Scene3D sky={SKY.morning} fog={[SKY_FOG.morning, 200, 1200]} fadeOut={20} dur={dur} overlay={<FollowPill f={f} at={10} />}>
    <CamRig shot={shot} /><Ashram f={f} bare /><Pavilion at={[0, 0, 42]} s={1.5} />
    <Crowd f={f} at={[0, 0, -6]} rows={7} cols={5} /><Petals3D f={f} centre={[0, 0, 10]} r={20} h={24} /></Scene3D>; };
export const SCENES = [{ s: 0, e: 2.5, C: A }, { s: 2.5, e: 7, C: B }, { s: 7, e: 9.5, C: C }, { s: 9.5, e: 12, C: D }, { s: 12, e: 15, C: E }];
