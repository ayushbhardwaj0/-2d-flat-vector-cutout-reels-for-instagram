import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, RISHI, VIDURA, BRAHMA, GYAN, Look, Expr, Pose } from './toon/people';
type SP = { t0: number; dur: number };
const ST: Pose = { arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] };
const mk = (L: Look, talk: number, pose: Pose = ST, cy = 9.0, side = 0, expr: Expr = 'calm'): React.FC<SP> => () => { const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky="linear-gradient(#2A2850,#5A4A70 60%,#9A7A88)"><CamRig shot={{ pos: [side * 5, cy + 1.2, -15 + Math.abs(side) * 1.5], look: [0, cy, 0], fov: 34 }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />
    <Character look={L} f={f} expr={expr} talk={talk} blink={talk === 0} pose={pose} /></Scene3D>; };
export const SCENES = [mk(RISHI, 0), mk(RISHI, 0.6, ST, 9.0, 1), mk(RISHI, 0, { sit: 1, arms: GYAN }, 5.5), mk(VIDURA, 0), mk(BRAHMA, 0, ST, 9.5)].map((C, i) => ({ s: i, e: i + 1, C }));
