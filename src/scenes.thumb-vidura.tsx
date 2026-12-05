// Instagram / YT Shorts cover (9:16) for the "यमराज का श्राप" reel: the sage cursing Dharmaraj in Yamlok.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, YAMA, MANDAVYA } from './toon/people';
import { Yamlok, Buffalo } from './toon/vidura';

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
    <Scene3D fadeIn={0} sky="linear-gradient(#0A0408,#3A0A14 50%,#8A2A1A)" fog={['#3A0A10', 80, 320]}
      overlay={<>
        <defs><linearGradient id="gld" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFF4C2" /><stop offset="0.5" stopColor="#F5C451" /><stop offset="1" stopColor="#C98A1E" /></linearGradient>
          <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.75" /></linearGradient></defs>
        <rect y={620} width={540} height={340} fill="url(#shade)" />
        <Tag x={240} y={150} w={300} text="यमराज को भी" size={48} rot={-2} />
        <Tag x={300} y={232} w={320} text="मिला था श्राप!" size={48} rot={1.5} />
        <g transform="translate(270,690) rotate(-2)">
          <rect x={-165} y={-24} width={330} height={44} rx={8} fill="#C8202A" stroke="#FFE7A0" strokeWidth={2.5} />
          <text textAnchor="middle" y={8} fontFamily="HindD" fontWeight={700} fontSize={23} fill="#FFFFFF">इंसान बनकर जन्म लेना पड़ा</text>
        </g>
        <text x={272} y={773} textAnchor="middle" fontFamily="Rozha" fontSize={52} fill="#1A0A02" opacity={0.85}>किसने दिया? क्यों?</text>
        <text x={270} y={770} textAnchor="middle" fontFamily="Rozha" fontSize={52} fill="url(#gld)">किसने दिया? क्यों?</text>
        <g transform="translate(270,815)">
          <rect x={-130} y={-19} width={260} height={36} rx={18} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
          <text textAnchor="middle" y={6} fontFamily="HindD" fontWeight={700} fontSize={18} fill="#3A2410">📜 महाभारत का अनसुना रहस्य</text>
        </g>
      </>}>
      <CamRig shot={{ pos: [7, 8.5, -17], look: [-1.5, 10.5, 12], fov: 50 }} />
      <Yamlok f={f} />
      <Character look={YAMA} f={f} at={[0, 6.8, 16]} s={0.95} expr="sad" pose={{ kneel: 1, headTilt: 6, arms: [{ sx: 25, sz: 12, el: 40, item: 'pasha' }, { sx: 15, sz: 14, el: 25, item: 'danda', itemRot: [160, 0, 0] }] }} />
      <Buffalo f={f} at={[-12, 0, 6]} rotY={-0.6} s={0.6} />
      <Character look={MANDAVYA} f={f} at={[3.2, 0, -8.5]} rotY={-0.75} s={0.9} expr="fierce" talk={0.6} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 80, sz: 2, el: 6 }] }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
