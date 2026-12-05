// Instagram cover (9:16) for the Stambheshwar reel: Shivling half under the sea, glowing at sunset, with title text.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { SeaShrine } from './toon/stam';
import { SkyRays, Birds } from './kedar3d';

type SP = { t0: number; dur: number };
const Tag: React.FC<{ x: number; y: number; w: number; text: string; size?: number; rot?: number; light?: boolean }> = ({ x, y, w, text, size = 44, rot = 0, light }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 3} y={-size * 0.78 + 5} width={w} height={size * 1.45} rx={6} fill="#1A0C04" opacity={0.55} />
    <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.45} rx={6} fill={light ? '#FFFFFF' : '#FBEBC6'} stroke="#4A2C12" strokeWidth={3} />
    <text textAnchor="middle" y={size * 0.36} fontFamily="Rozha" fontSize={size} fill="#3A1A06">{text}</text>
  </g>
);
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 90;
  return (
    <Scene3D fadeIn={0} sky="linear-gradient(#1E2460,#7A4A86 38%,#F08A60 66%,#FFD08A)" fog={['#F0B090', 260, 1400]}
      under={<SkyRays cx={270} cy={470} f={f} op={0.22} />}
      overlay={<>
        <Birds f={f} y={330} speed={2} />
        <defs><linearGradient id="gld" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFF4C2" /><stop offset="0.5" stopColor="#F5C451" /><stop offset="1" stopColor="#C98A1E" /></linearGradient>
          <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></linearGradient></defs>
        <rect y={630} width={540} height={330} fill="url(#shade)" />
        <Tag x={250} y={175} w={330} text="समुद्र में गायब" size={48} rot={-2} />
        <Tag x={290} y={258} w={390} text="होने वाला शिव मंदिर" size={44} rot={1.5} />
        <g transform="translate(270,688) rotate(-2)">
          <rect x={-150} y={-24} width={300} height={44} rx={8} fill="#C8202A" stroke="#FFE7A0" strokeWidth={2.5} />
          <text textAnchor="middle" y={8} fontFamily="HindD" fontWeight={700} fontSize={23} fill="#FFFFFF">दिन में 2 बार डूबता है!</text>
        </g>
        <text x={272} y={773} textAnchor="middle" fontFamily="Rozha" fontSize={50} fill="#1A0A02" opacity={0.85}>स्तंभेश्वर महादेव</text>
        <text x={270} y={770} textAnchor="middle" fontFamily="Rozha" fontSize={50} fill="url(#gld)">स्तंभेश्वर महादेव</text>
        <g transform="translate(270,815)">
          <rect x={-150} y={-19} width={300} height={36} rx={18} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
          <text textAnchor="middle" y={6} fontFamily="HindD" fontWeight={700} fontSize={18} fill="#3A2410">📍 कवि कंबोई, भरूच, गुजरात</text>
        </g>
      </>}>
      <CamRig shot={{ pos: [-16, 3.3, -23], look: [0, 4.4, 0], fov: 24 }} />
      <SeaShrine f={f} tide={2.4} glow={1.1} lamps={false} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
