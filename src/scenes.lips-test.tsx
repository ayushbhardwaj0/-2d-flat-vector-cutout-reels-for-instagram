import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, MANDAVYA, BRAHMA, VIDURA, Look } from './toon/people';
type SP = { t0: number; dur: number };
const mk = (L: Look, talk: number, side = 0): React.FC<SP> => () => { const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky="linear-gradient(#2A2850,#5A4A70 60%,#9A7A88)"><CamRig shot={{ pos: [side * 7, 10.2, -12.5 + Math.abs(side) * 2], look: [0, 8.9, 0], fov: 36 }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />
    <Character look={L} f={f} expr="calm" talk={talk} pose={{ arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] }} /></Scene3D>; };
export const SCENES = [mk(MANDAVYA, 0), mk(MANDAVYA, 0.6, 1), mk(BRAHMA, 0.3), mk(VIDURA, 0)].map((C, i) => ({ s: i, e: i + 1, C }));
