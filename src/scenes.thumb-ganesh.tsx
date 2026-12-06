// Bright click-bait cover for the Ganesh-janma reel: Shani's glance, baby Ganesh's head flying away in gold light, Parvati in shock on Kailash
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, SHANI, PARVATI, GASP } from './toon/people';
import { FlyingHead } from './toon/ganesh';
import { Kailash } from './scenes.shiva-sheet';
import { Simhasan } from './scenes.shivparvati-throne';
import { Clouds } from './toon/sky';
type SP = { t0: number; dur: number };
const Box: React.FC<{ x: number; y: number; text: string; c?: 'y' | 'r' | 'w'; size?: number; rot?: number }> = ({ x, y, text, c = 'w', size = 50, rot = 0 }) => {
  const w = text.length * size * 0.43 + 34;
  return <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={-size * 0.82 + 7} width={w} height={size * 1.5} rx={7} fill="#161616" />
    <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.5} rx={7} fill={c === 'y' ? 'url(#yb)' : c === 'r' ? 'url(#rb)' : '#FBF7EE'} stroke="#161616" strokeWidth={4} />
    <text textAnchor="middle" y={size * 0.38} fontFamily="HindD" fontWeight={700} fontSize={size} fill="#161616">{text}</text>
  </g>;
};
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 90;
  return (
    <Scene3D fadeIn={0} sky="linear-gradient(#5E8CC8 0%,#9CC0E8 45%,#E4EEF8 100%)" fog={['#E4EEF8', 900, 4200]}
      overlay={<>
        <defs><linearGradient id="yb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFE070" /><stop offset="1" stopColor="#F0B830" /></linearGradient>
          <linearGradient id="rb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F4A090" /><stop offset="1" stopColor="#DC5A48" /></linearGradient></defs>
        <Box x={190} y={132} text="गणेश" c="y" size={58} rot={-2} />
        <Box x={360} y={132} text="का सिर" size={50} rot={1.5} />
        <Box x={175} y={232} text="किसने" size={54} rot={-1} />
        <Box x={350} y={232} text="काटा?" c="r" size={60} rot={1.5} />
      </>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 10.2, -27], look: [0, 8.6, 2], fov: 54 }} />
      <hemisphereLight args={['#FFFFFF', '#8A7A70', 1.4]} /><directionalLight position={[-40, 80, -100]} intensity={2.4} color="#FFF8EC" /><ambientLight intensity={0.45} />
      <Kailash f={f} /><Clouds f={f} time="day" n={10} radius={260} height={80} />
      <group position={[9.5, 0, 12]} rotation={[0, -0.45, 0]}><Simhasan h={4.4} w={8} />
        <Character look={PARVATI} f={f} at={[0, 5.35, 0.1]} expr="shock" tears={1} pose={{ bench: 'devi', benchH: 5.35, arms: [GASP, { sx: 70, sz: 30, el: 10 }], headTilt: -12 }} /></group>
      <FlyingHead f={f} at={[2.2, 12.8, 2]} s={1.2} spin={-0.4} />
      <Character look={{ ...SHANI, still: true }} f={f} at={[-2.8, 0, -6]} rotY={0.55} s={1.0} expr="angry" look2={-0.8} pose={{ arms: [{ sx: 30, sz: 25, sy: -30, el: 110 }, { sz: 10, el: 14 }], headTurn: 10, headTilt: -8 }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
