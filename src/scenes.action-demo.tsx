// ACTION DEMO (12 s): storm + lightning + thunder, Ravan laughing, Rishi speaking (lip-sync),
// king striking with a gada (swish + impact + shake + flash), Ram shooting an arrow.
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt, mouth } from './kit';
import { Defs, Gada } from './deva';
import { Figure, RAM, Bow, Arrow } from './deva2';
import { BgRoyalNight, RoyalKing, RoyalRishi, Lightning, StormClouds, shake, Sparkle } from './royal';

type SP = { t0: number; dur: number };
const laughPulse = (t: number, start: number, n = 6, gap = 0.2) => { const k = (t - start) / gap; return k < 0 || k > n ? 0 : Math.max(0, Math.sin(Math.PI * (k % 1))) * 0.9; };

const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} push={0.06} origin="50% 40%">
      <Defs />
      <BgRoyalNight f={f} fire />
      <StormClouds f={f} />
      <Lightning f={f} at={[8, 52]} x={410} />
      <g transform={shake(f, [8, 52], 5)}>
        <RoyalKing x={270} y={1000} s={1.05} f={f} heads={10} angry talk={laughPulse(t, 1.0)} blink={blinkAt(f)} />
      </g>
    </Stage>
  );
};

const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} push={0.08} origin="50% 45%">
      <Defs />
      <BgRoyalNight f={f + 90} />
      <RoyalRishi x={270} y={820} s={1.3} f={f} blink={blinkAt(f + 10)} talk={mouth('rishi', t)} look={Math.sin(f / 30) * 0.6} />
    </Stage>
  );
};

const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  // raise (0.2-0.9 s) then fast straight strike at 1.4 s
  const raise = interpolate(f, [6, 26], [0, 1], clamp);
  const strike = interpolate(f, [36, 42], [0, 1], clamp);
  const a1 = -7 - 150 * raise + 120 * strike;
  const hit = 42;
  return (
    <Stage dur={dur} push={0.05}>
      <Defs />
      <BgRoyalNight f={f + 200} />
      <g transform={shake(f, [hit], 9)}>
        <RoyalKing x={270} y={900} s={0.95} f={f} beard dhoti="purple" sash="#D8A83A" angry={strike > 0}
          armR={[a1, 8]} itemR={<g transform="rotate(180) scale(1.7)"><Gada /></g>} />
        {f >= hit && f < hit + 14 && <Sparkle x={150} y={700} r={60 * (1 - (f - hit) / 14) + 10} />}
      </g>
      {f >= hit && f < hit + 5 && <rect width={540} height={960} fill="#FFF3C8" opacity={0.45 * (1 - (f - hit) / 5)} />}
    </Stage>
  );
};

const S4: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const draw = interpolate(f, [4, 14], [0, 1], clamp);
  const fly = f >= 16 ? (f - 16) * 34 : -1;
  const look = { ...RAM, arms: [
    { x: -50, a1: 30 + 58 * draw, a2: -4, front: true, item: <Bow /> },
    { x: 50, a1: -20 + 40 * draw, a2: 10, front: true, item: fly < 0 ? <Arrow /> : undefined },
  ] };
  return (
    <Stage dur={dur} push={0.04}>
      <Defs />
      <BgRoyalNight f={f + 300} />
      <Figure x={330} y={830} s={0.95} f={f} look={look as any} />
      {fly >= 0 && fly < 520 && <g transform={`translate(${170 - fly},${430}) rotate(-90)`}><Arrow /></g>}
      {fly >= 0 && fly < 520 && <path d={`M${170 - fly + 60} 430 L${170 - fly + 200} 430`} stroke="#FFE9B0" strokeWidth={2} opacity={0.5} />}
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3, C: S1 }, { s: 3, e: 6, C: S2 }, { s: 6, e: 9, C: S3 }, { s: 9, e: 12, C: S4 },
];
