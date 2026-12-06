// Bright click-bait cover for the Ekalavya reel: daylight, yellow/white reference-style word boxes
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, EKALAVYA, KRISHNA, GASP } from './toon/people';
import { ArcheryGround } from './toon/ekl';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
type SP = { t0: number; dur: number };
const Box: React.FC<{ x: number; y: number; text: string; yel?: boolean; size?: number; rot?: number }> = ({ x, y, text, yel, size = 50, rot = 0 }) => {
  const w = text.length * size * 0.43 + 34;
  return <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 6} y={-size * 0.82 + 7} width={w} height={size * 1.5} rx={7} fill="#161616" />
    <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.5} rx={7} fill={yel ? 'url(#yb)' : '#FBF7EE'} stroke="#161616" strokeWidth={4} />
    <text textAnchor="middle" y={size * 0.38} fontFamily="HindD" fontWeight={700} fontSize={size} fill="#161616">{text}</text>
  </g>;
};
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 90;
  return (
    <Scene3D fadeIn={0} sky={SKY.day} fog={[SKY_FOG.day, 300, 1400]}
      overlay={<>
        <defs><linearGradient id="yb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFE89A" /><stop offset="1" stopColor="#EFC45A" /></linearGradient></defs>
        <Box x={185} y={118} text="कृष्ण" yel size={54} rot={-2} />
        <Box x={345} y={118} text="का भाई" size={46} rot={1.5} />
        <Box x={270} y={210} text="एकलव्य!" yel size={64} rot={-1} />
        <Box x={170} y={302} text="फिर" size={46} rot={2} />
        <Box x={340} y={302} text="क्यों मारा?" yel size={50} rot={-2} />
      </>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 10.5, -22], look: [0, 10.4, 3], fov: 54 }} />
      <hemisphereLight args={['#FFFFFF', '#88A070', 1.4]} /><directionalLight position={[-40, 80, -100]} intensity={2.4} color="#FFF8EC" /><ambientLight intensity={0.45} />
      <ArcheryGround f={f} /><Clouds f={f} time="day" n={10} radius={260} height={80} />
      <Character look={KRISHNA} f={f} at={[2.9, 0, 2]} rotY={0.3} s={0.95} expr="fierce" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 160, sz: 12, el: 8, item: 'chakra' }] }} />
      <Character look={EKALAVYA} f={f} at={[-3.4, 0, 3]} rotY={-0.3} s={0.95} expr="shock" tears={1} pose={{ arms: [{ sz: 10, el: 15, item: 'bow' }, GASP] }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
