// DEMO: realistic sky (gradient + white 3D clouds, no ray stripes) and the sky-dive camera (clouds -> circle down -> close-up)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, camSkyDive } from './toon/kit3d';
import { Character, KARTIKEYA } from './toon/people';
import { SeaShrine, Battlefield } from './toon/stam';
import { SKY, SKY_FOG } from './toon/sky';
import { blinkAt } from './kit';

type SP = { t0: number; dur: number };
const A: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 400, 1800]}><CamRig shot={camSkyDive(f, dur, [0, 3.4, 0], { endR: 14, endH: 4.6, turns: 0.5 })} /><SeaShrine f={f} tide={-0.6} /></Scene3D>; };
const B: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={'linear-gradient(#2A2A52 0%,#5A4A6E 30%,#B4787A 58%,#E8A070 80%,#F6C48A 100%)'} fog={['#D8A088', 300, 1500]}>
    <CamRig shot={camSkyDive(f, dur, [0, 10.6, 0], { endR: 15, endH: 10.8, turns: 0.5 })} /><Battlefield f={f} />
    <Character look={KARTIKEYA} f={f} blink={blinkAt(f)} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 25, sz: 18, el: 70, item: 'spear', itemRot: [85, 0, 0] }] }} /></Scene3D>; };
const C: React.FC<SP> = () => { const f = useCurrentFrame() + 40;
  return <Scene3D sky={SKY.day} fog={[SKY_FOG.day, 400, 1800]}><CamRig shot={{ pos: [-60, 40, -150], look: [0, 30, 100], fov: 55 }} /><SeaShrine f={f} tide={-1} time="day" pilgrims /></Scene3D>; };
export const SCENES = [{ s: 0, e: 5, C: A }, { s: 5, e: 10, C: B }, { s: 10, e: 11, C: C }];
