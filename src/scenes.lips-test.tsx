import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, MANDAVYA, YUDHISHTHIRA, YAMA, Look, Expr } from './toon/people';
type SP = { t0: number; dur: number };
const mk = (L: Look, talk: number, expr: Expr = 'calm', side = 0): React.FC<SP> => () => { const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky="linear-gradient(#2A2850,#5A4A70 60%,#9A7A88)"><CamRig shot={{ pos: [side * 3, 10.6, -6 + Math.abs(side)], look: [0, 10.1, 0], fov: 30 }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />
    <Character look={L} f={f} expr={expr} talk={talk} pose={{ arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] }} /></Scene3D>; };
export const SCENES = [mk(MANDAVYA, 0), mk(MANDAVYA, 0.65), mk(MANDAVYA, 0.3, 'angry', 1), mk(YUDHISHTHIRA, 0, 'smile'), mk(YAMA, 0.5)].map((C, i) => ({ s: i, e: i + 1, C }));
