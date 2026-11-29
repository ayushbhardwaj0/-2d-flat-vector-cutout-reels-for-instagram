// ANIMALS + BATTLE DEMO (16.5 s)
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs, GodRays, GlowRing } from './deva';
import { Figure, RAM, DURGA, Bow, Arrow } from './deva2';
import { RoyalKing, RSword, Lightning, StormClouds, shake } from './royal';
import { BgYuddh, BgSwarg, BgForest } from './bgs';
import { Rath, Lion, Army, Flag, ArrowVolley, ArrowClash } from './animals';

type SP = { t0: number; dur: number };
const rider = (f: number) => <RoyalKing x={0} y={0} s={0.3} f={f} beard dhoti="purple" sash="#D8A83A" armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} margin={-999} />;

const S1: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, dur], [80, 150], clamp); return (
  <Stage dur={dur} push={0.03}><Defs /><BgYuddh f={f} time="day" army={false} />
    <Army f={f} y={640} c="#4A3420" s={1.3} />
    <Rath x={x} y={800} s={1.05} f={f} speed={1} horses={2} rider={rider(f)} /></Stage>); };
const S2: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.05} origin="50% 40%"><Defs /><BgYuddh f={f} time="night" />
    <ArrowVolley f={f} start={4} n={40} dur={32} /><ArrowVolley f={f} start={40} n={34} dur={32} dir={-1} /></Stage>); };
const S3: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0);
  const look = { ...RAM, chest: 'kavach' as const, arms: [
    { x: -50, a1: 88, a2: -4, front: true, item: <Bow /> },
    { x: 50, a1: 60, a2: 10, front: true }] };
  return (
  <Stage dur={dur} push={0.04}><Defs /><BgYuddh f={f} time="night" army={false} /><StormClouds f={f} color="#0C1028" />
    <Lightning f={f} at={[50]} x={270} flash={0.3} />
    <g transform="translate(110,0) scale(-1,1) translate(-110,0)"><Figure x={110} y={880} s={0.74} f={f} look={look as any} /></g>
    <RoyalKing x={455} y={880} s={0.6} f={f} angry blink={blinkAt(f)} armL={[90, 0]} itemL={<g transform="rotate(90)"><Bow /></g>} margin={-999} />
    <ArrowClash f={f} x1={215} x2={370} y={610} start={12} hit={24} />
    <ArrowClash f={f} x1={215} x2={370} y={600} start={40} hit={52} /></Stage>); };
const S4: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 3)); const roar = f > 30 && f < 70 ? 0.6 + 0.4 * Math.sin(f / 3) : 0; return (
  <Stage dur={dur} push={0.06} origin="50% 50%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={200} cy={380} f={f * 3} color="#FFB040" op={0.1 * k} n={20} />
    <GlowRing x={150} y={760} k={k} /><Figure x={150} y={760} s={0.7} f={f} look={DURGA} />
    <Lion x={375} y={830} s={1.2} f={f} gait="idle" roar={roar} flip /></Stage>); };
const S5: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, dur], [70, 120], clamp); return (
  <Stage dur={dur} push={0.04}><Defs /><BgSwarg f={f} />
    <Rath x={x} y={860} s={0.95} f={f} speed={1} horses={4} color="white" flag="#E8B020" divine rider={rider(f)} /></Stage>); };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3.5, C: S1 }, { s: 3.5, e: 6.5, C: S2 }, { s: 6.5, e: 9.5, C: S3 }, { s: 9.5, e: 13, C: S4 }, { s: 13, e: 16.5, C: S5 },
];
