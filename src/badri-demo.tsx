import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath } from './toon/kit3d';
import { BadrinathExterior } from './toon/badri';
import { SKY } from './toon/sky';
import { Birds } from './kedar3d';

const Shot: React.FC<{ dur: number; keys: [number, { pos: [number, number, number]; look: [number, number, number]; fov?: number }][] }> = ({ dur, keys }) => {
  const f = useCurrentFrame();
  return <Scene3D dur={dur} fadeIn={4} sky={SKY.day} fog={['#DCE8F2', 1200, 5000]} overlay={<Birds f={f} y={150} speed={2.4} />}>
    <CamRig shot={shotPath(f, keys)} /><BadrinathExterior f={f} />
  </Scene3D>;
};
const SH: [number, Parameters<typeof Shot>[0]['keys']][] = [
  [105, [[0, { pos: [-45, 30, -230], look: [0, 50, 0], fov: 50 }], [105, { pos: [-20, 40, -150], look: [0, 30, 0], fov: 48 }]]],
  [90, [[0, { pos: [0, 12, -110], look: [0, 30, 0], fov: 55 }], [90, { pos: [0, 16, -72], look: [0, 34, 0], fov: 55 }]]],
  [90, [[0, { pos: [55, 30, -70], look: [0, 40, 0], fov: 45 }], [90, { pos: [30, 38, -60], look: [0, 48, 0], fov: 45 }]]],
];
export const BADRI_TOTAL = SH.reduce((a, s) => a + s[0], 0);
export const BadriDemo: React.FC = () => { let t = 0; return <AbsoluteFill>{SH.map(([d, k], i) => { const s = t; t += d; return <Sequence key={i} from={s} durationInFrames={d}><Shot dur={d} keys={k} /></Sequence>; })}</AbsoluteFill>; };
