// Renders our own 2D characters as transparent PNG cut-outs (one per frame) for the 2.5D look: flat cut-outs in a 3D world.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Defs, Shiv } from './deva';
import { Figure, Face, Look, RISHI } from './deva2';
import { LAKSHMAN } from './ramlak2d';
import { useFonts } from './chrome';

const vSk = { skin: '#C08A5C', skinD: '#A27048', line: '#5A3418' };
const VILLAGER = (cloth: string, sash: string, turban: string): Look => ({
  ...vSk, lower: 'dhoti', cloth, clothD: '#00000022', sash,
  back: <g />,
  arms: [{ x: -50, a1: 26, a2: -10, front: true }, { x: 50, a1: -26, a2: 10, front: true }] as any,
  head: <Face {...vSk} mustache="#2A1A10" hair="#1A1410"><path d="M-30 -30 Q-32 -62 0 -66 Q32 -62 30 -30 Q0 -40 -30 -30Z" fill={turban} stroke="#00000055" strokeWidth={1.4} /></Face>,
});
const VILLAGER_F = (cloth: string): Look => ({ ...LAKSHMAN, ...vSk, back: <g />, cloth, clothD: '#00000022', sash: '#F4C63A', arms: [{ x: -50, a1: 22, a2: -8, front: true }, { x: 50, a1: -22, a2: 8, front: true }] as any,
  head: <Face {...vSk} female hair="#1A1410" /> });
export const CUTOUTS = ['shiv_hold', 'shiv_raise', 'shiv_empty', 'rishi', 'vil_a', 'vil_b', 'vil_c', 'vil_f'];

export const CutoutExport: React.FC = () => {
  useFonts();
  const i = useCurrentFrame(), f = 40, n = CUTOUTS[i];
  return (
    <AbsoluteFill style={{ background: 'transparent' }}>
      <svg viewBox={n?.startsWith('shiv') ? "-60 -330 660 1290" : "0 -40 540 960"} width={1080} height={1920}>
        <Defs />
        {n?.startsWith('shiv') && <Shiv x={270} y={900} s={1.55} f={f} calm={false} halo={0} trishulArm={n.slice(5) as any} blink={false} />}
        {n === 'rishi' && <Figure x={270} y={900} s={1.6} f={f} look={RISHI} />}
        {n === 'vil_a' && <Figure x={270} y={900} s={1.6} f={f} look={VILLAGER('#F2EDE2', '#C2561A', '#E8762B')} />}
        {n === 'vil_b' && <Figure x={270} y={900} s={1.6} f={f} look={VILLAGER('#E9D9A8', '#2E6AA8', '#F4F0E6')} />}
        {n === 'vil_c' && <Figure x={270} y={900} s={1.6} f={f} look={VILLAGER('#D8C8B0', '#8A2A2A', '#C8202A')} />}
        {n === 'vil_f' && <Figure x={270} y={900} s={1.6} f={f} look={VILLAGER_F('#C8202A')} />}
      </svg>
    </AbsoluteFill>
  );
};
