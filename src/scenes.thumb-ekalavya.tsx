// Instagram / YT Shorts cover (9:16) for "एकलव्य को किसने मारा?": Krishna raises the chakra against Ekalavya on a wrath sky.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, EKALAVYA, KRISHNA, GASP } from './toon/people';
import { Battlefield } from './toon/stam';
import { Embers } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';

type SP = { t0: number; dur: number };
const Tag: React.FC<{ x: number; y: number; w: number; text: string; size?: number; rot?: number }> = ({ x, y, w, text, size = 44, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 3} y={-size * 0.78 + 5} width={w} height={size * 1.45} rx={6} fill="#1A0C04" opacity={0.55} />
    <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.45} rx={6} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={3} />
    <text textAnchor="middle" y={size * 0.36} fontFamily="Rozha" fontSize={size} fill="#3A1A06">{text}</text>
  </g>
);
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 90;
  return (
    <Scene3D fadeIn={0} sky={SKY.krodh} fog={[SKY_FOG.krodh, 150, 700]}
      overlay={<>
        <defs><linearGradient id="gld" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFF8C8" /><stop offset="0.55" stopColor="#FFD23A" /><stop offset="1" stopColor="#FF9A1A" /></linearGradient>
          <radialGradient id="vig" cx="0.5" cy="0.55" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient>
          <linearGradient id="top" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
        <rect width={540} height={960} fill="url(#vig)" />
        <rect width={540} height={380} fill="url(#top)" />
        <g fontFamily="Rozha" textAnchor="middle">
          <text x={270} y={108} fontSize={60} fill="none" stroke="#000" strokeWidth={13} strokeLinejoin="round">कृष्ण का भाई था</text>
          <text x={270} y={108} fontSize={60} fill="#FFFFFF">कृष्ण का भाई था</text>
          <text x={270} y={205} fontSize={96} fill="none" stroke="#000" strokeWidth={13} strokeLinejoin="round">एकलव्य!</text>
          <text x={270} y={205} fontSize={96} fill="url(#gld)">एकलव्य!</text>
          <text x={270} y={300} fontSize={78} fill="none" stroke="#000" strokeWidth={13} strokeLinejoin="round">फिर क्यों मारा?</text>
          <text x={270} y={300} fontSize={78} fill="#FF2A2A" stroke="#FFF" strokeWidth={2}>फिर क्यों मारा?</text>
        </g>
      </>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 10.0, -18.5], look: [0, 9.0, 3], fov: 50 }} />
      <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={26} n={90} />
      <Character look={KRISHNA} f={f} at={[2.7, 0, 2]} rotY={0.3} s={0.95} expr="fierce" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 160, sz: 12, el: 8, item: 'chakra' }] }} />
      <Character look={EKALAVYA} f={f} at={[-3.4, 0, 3]} rotY={-0.3} s={0.95} expr="shock" tears={1} pose={{ arms: [{ sz: 10, el: 15, item: 'bow' }, GASP] }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
