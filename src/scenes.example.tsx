import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs, Vishnu, BgYagya, BgNight, BgKailash, GlowRing, GodRays } from './deva';

type SP = { t0: number; dur: number };

// S1: Vishnu rises from the ground in the yagya fire light
const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const k = sp(f - 4, { damping: 16, stiffness: 60, mass: 1 });
  return (
    <Stage dur={dur}>
      <Defs />
      <BgYagya f={f} />
      <GlowRing x={270} y={758} k={Math.min(1, k)} />
      <Vishnu x={270} y={760 + (1 - Math.min(1, k)) * 320} s={0.92} f={f} blink={blinkAt(f)} armsUp={Math.min(1, k)} />
    </Stage>
  );
};

// S2: close-up, Sudarshan chakra blazes
const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const glow = interpolate(f, [10, 50], [0.4, 1.4], clamp);
  return (
    <Stage dur={dur} push={0.08} origin="65% 40%">
      <Defs />
      <BgNight f={f} />
      <GodRays cx={410} cy={300} f={f * 3} color="#FFD36A" op={0.12 * glow} n={20} />
      <Vishnu x={250} y={1040} s={1.32} f={f} blink={blinkAt(f + 40)} chakraGlow={glow} armsUp={1} look={0.6} />
    </Stage>
  );
};

// S3: Kailash light, halo, gentle float
const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const h = Math.min(1, sp(f - 8));
  return (
    <Stage dur={dur}>
      <Defs />
      <BgKailash f={f} />
      <Vishnu x={270} y={770 + Math.sin(f / 20) * 6} s={0.9} f={f} blink={blinkAt(f + 20)} halo={h} armsUp={0.8} />
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 4.0, C: S1 },
  { s: 4.0, e: 8.0, C: S2 },
  { s: 8.0, e: 12.0, C: S3 },
];
