import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs } from './deva';
import { RDefs, RoyalKing, BgRoyalNight, RSword } from './royal';

type SP = { t0: number; dur: number };

const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const k = Math.min(1, sp(f - 4));
  return (
    <Stage dur={dur} push={0.05}>
      <Defs /><RDefs />
      <BgRoyalNight f={f} />
      <RoyalKing x={380 + (1 - k) * 200} y={900} s={0.95} f={f} blink={blinkAt(f + 30)} beard dhoti="purple" sash="#D8A83A" look={-0.6} />
    </Stage>
  );
};

const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const up = interpolate(f, [8, 30], [0, 1], clamp);
  return (
    <Stage dur={dur} push={0.07} origin="50% 40%">
      <Defs /><RDefs />
      <BgRoyalNight f={f} fire />
      <RoyalKing x={270} y={1000} s={1.05} f={f} blink={blinkAt(f)} angry heads={10}
        armL={[7 + 143 * up, -4 + 14 * up]} itemL={<g transform="rotate(180)"><RSword /></g>} />
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 6.0, C: S1 },
  { s: 6.0, e: 12.0, C: S2 },
];
