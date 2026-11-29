// ANANT-SHAYAN demo (6 s): Vishnu on Sheshnag with Lakshmi, Ksheer Sagar
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt, sp } from './kit';
import { Defs, GodRays } from './deva';
import { BgVaikunth } from './bgs';
import { AnantShayan } from './anant';
type SP = { t0: number; dur: number };
const A: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 4)); return (
  <Stage dur={dur} push={0.07} origin="45% 60%"><Defs /><BgVaikunth f={f} />
    <GodRays cx={150} cy={430} f={f * 2} color="#FFE7A0" op={0.09 * k} n={20} />
    <AnantShayan x={262} y={790} s={0.92} f={f} blink={blinkAt(f)} halo={0.6 + 0.4 * k} /></Stage>); };
export const SCENES = [{ s: 0, e: 6, C: A }];
