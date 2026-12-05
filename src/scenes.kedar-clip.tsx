// KEDARNATH 10 s TEST CLIP (reference style, real 3D toon): fly from outside over Nandi through the door, into the
// garbhagriha, then a close side shot of the triangular shivling. Voice = first 11.3 s of the reference (test only).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath } from './toon/kit3d';
import { KedarExterior, KedarInterior } from './toon/kedar';
import { Birds, Petals, SkyRays } from './kedar3d';
import { Snow } from './deva';

type SP = { t0: number; dur: number };
const flash = (f: number, a: number, b: number, c = '#FFE2B0') => <AbsoluteFill style={{ background: c, opacity: interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />;

// 0 - 5.3 s: one continuous move: low behind Nandi -> rise over him -> glide up the steps -> into the doorway
const S1: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [
    [0, { pos: [16, 7, -92], look: [0, 40, 10], fov: 62 }],
    [48, { pos: [3, 20, -62], look: [0, 34, 10], fov: 58 }],
    [110, { pos: [1.5, 15, -28], look: [0, 17, 10], fov: 54 }],
    [dur, { pos: [0, 11.5, -16], look: [0, 10, 20], fov: 50 }],
  ]);
  return (
    <AbsoluteFill>
      <Scene3D dur={dur} fadeIn={0} fog={['#C8B4D8', 400, 1800]} under={<SkyRays cx={270} cy={300} f={f} op={0.14} />}
        overlay={<><g opacity={interpolate(f, [70, 105], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}><Birds f={f} y={120} speed={2.6} /></g><Snow f={f} n={22} /></>}>
        <CamRig shot={shot} /><KedarExterior f={f} />
      </Scene3D>
      {flash(f, dur - 10, dur)}
    </AbsoluteFill>
  );
};
// 5.3 - 8.0 s: inside the sanctum, slow push toward the shivling
const S2: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 19, -50], look: [0, 9, 8], fov: 55 }], [dur, { pos: [0, 15, -34], look: [0, 8, 6], fov: 52 }]]);
  return (
    <AbsoluteFill>
      <Scene3D dur={dur} fadeIn={0} sky="#1A0C06" overlay={<Petals f={f + 40} n={14} />}>
        <CamRig shot={shot} /><KedarInterior f={f} />
      </Scene3D>
      <AbsoluteFill style={{ background: '#FFE2B0', opacity: interpolate(f, [0, 8], [1, 0], { extrapolateRight: 'clamp' }) }} />
    </AbsoluteFill>
  );
};
// 8.0 - 11.6 s: low side angle on the rough triangular rock, bells swinging, petals falling
const S3: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-21, 11, -23], look: [2, 5, 0], fov: 50 }], [dur, { pos: [-15, 9, -17], look: [3, 5, 0], fov: 45 }]]);
  return (
    <Scene3D dur={dur} fadeIn={4} sky="#1A0C06" overlay={<Petals f={f + 90} n={24} />}>
      <CamRig shot={shot} /><KedarInterior f={f + 81} />
    </Scene3D>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 5.3, C: S1 }, { s: 5.3, e: 8.0, C: S2 }, { s: 8.0, e: 11.6, C: S3 },
];
