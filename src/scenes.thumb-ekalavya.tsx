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
        <defs><linearGradient id="gld" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFF4C2" /><stop offset="0.5" stopColor="#F5C451" /><stop offset="1" stopColor="#C98A1E" /></linearGradient>
          <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.8" /></linearGradient></defs>
        <rect y={600} width={540} height={360} fill="url(#shade)" />
        <Tag x={230} y={150} w={270} text="एकलव्य को" size={50} rot={-2} />
        <Tag x={300} y={236} w={290} text="किसने मारा?" size={50} rot={1.5} />
        <g transform="translate(270,700) rotate(-2)">
          <rect x={-170} y={-24} width={340} height={44} rx={8} fill="#C8202A" stroke="#FFE7A0" strokeWidth={2.5} />
          <text textAnchor="middle" y={8} fontFamily="HindD" fontWeight={700} fontSize={23} fill="#FFFFFF">अंगूठा कटने के बाद भी ज़िंदा था!</text>
        </g>
        <text x={272} y={778} textAnchor="middle" fontFamily="Rozha" fontSize={50} fill="#1A0A02" opacity={0.85}>खुद भगवान ने?</text>
        <text x={270} y={775} textAnchor="middle" fontFamily="Rozha" fontSize={50} fill="url(#gld)">खुद भगवान ने?</text>
        <g transform="translate(270,822)">
          <rect x={-130} y={-19} width={260} height={36} rx={18} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
          <text textAnchor="middle" y={6} fontFamily="HindD" fontWeight={700} fontSize={18} fill="#3A2410">📜 महाभारत का अनसुना रहस्य</text>
        </g>
      </>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 9.5, -27], look: [0, 9, 3], fov: 46 }} />
      <Battlefield f={f} /><Clouds f={f} time="krodh" n={12} radius={300} height={100} /><Embers f={f} r={26} n={90} />
      <Character look={KRISHNA} f={f} at={[4, 0, 2]} rotY={0.35} s={0.95} expr="fierce" pose={{ arms: [{ sz: 8, el: 12 }, { sx: 160, sz: 12, el: 8, item: 'chakra' }] }} />
      <Character look={EKALAVYA} f={f} at={[-4.5, 0, 3]} rotY={-0.35} s={0.95} expr="shock" pose={{ arms: [{ sz: 10, el: 15, item: 'bow' }, GASP] }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
