// test: sky-dive onto Mandavya meditating on the stake (clouds -> circle down -> close-up)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, camSkyDive } from './toon/kit3d';
import { Character, MANDAVYA } from './toon/people';
import { StakeGround } from './toon/vidura';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
type SP = { t0: number; dur: number };
const A: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 300, 1500]}>
    <CamRig shot={camSkyDive(f, dur - 25, [0, 19, 0], { endR: 16, endH: 20, turns: 0.55, fov1: 42, startH: 160, startR: 240 })} />
    <StakeGround f={f} />
    <Clouds f={f} time="sunset" n={10} radius={240} height={140} />
    <Character look={MANDAVYA} f={f} at={[0, 15.6, 0]} s={0.85} expr="calm" blink pose={{ kneel: 1, arms: [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }] }} />
  </Scene3D>; };
export const SCENES = [{ s: 0, e: 7, C: A }];
