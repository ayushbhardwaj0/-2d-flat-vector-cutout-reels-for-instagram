// Cover (9:16): Mandavya rishi meditating on the stake at sunset, low heroic angle, catchy text.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, glowTex } from './toon/kit3d';
import { Character, MANDAVYA } from './toon/people';
import { StakeGround } from './toon/vidura';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { Birds } from './kedar3d';

type SP = { t0: number; dur: number };
const Tag: React.FC<{ x: number; y: number; w: number; text: string; size?: number; rot?: number }> = ({ x, y, w, text, size = 44, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 3} y={-size * 0.78 + 5} width={w} height={size * 1.45} rx={6} fill="#1A0C04" opacity={0.55} />
    <rect x={-w / 2} y={-size * 0.78} width={w} height={size * 1.45} rx={6} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={3} />
    <text textAnchor="middle" y={size * 0.36} fontFamily="Rozha" fontSize={size} fill="#3A1A06">{text}</text>
  </g>
);
const Cover: React.FC<SP> = () => {
  const f = useCurrentFrame() + 60;
  return (
    <Scene3D fadeIn={0} sky={SKY.sunset} fog={[SKY_FOG.sunset, 250, 1400]}
      overlay={<>
        <Birds f={f} y={330} speed={2} />
        <defs><linearGradient id="gld" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFF4C2" /><stop offset="0.5" stopColor="#F5C451" /><stop offset="1" stopColor="#C98A1E" /></linearGradient>
          <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.78" /></linearGradient></defs>
        <rect y={600} width={540} height={360} fill="url(#shade)" />
        <Tag x={235} y={120} w={330} text="बिना अपराध शूल पर!" size={42} rot={-2} />
        <Tag x={300} y={196} w={300} text="फिर भी नहीं मरे" size={44} rot={1.5} />
        <g transform="translate(270,680) rotate(-2)">
          <rect x={-172} y={-24} width={344} height={44} rx={8} fill="#C8202A" stroke="#FFE7A0" strokeWidth={2.5} />
          <text textAnchor="middle" y={8} fontFamily="HindD" fontWeight={700} fontSize={23} fill="#FFFFFF">और यमराज को दे दिया श्राप 😨</text>
        </g>
        <text x={272} y={765} textAnchor="middle" fontFamily="Rozha" fontSize={54} fill="#1A0A02" opacity={0.85}>कौन थे ये ऋषि?</text>
        <text x={270} y={762} textAnchor="middle" fontFamily="Rozha" fontSize={54} fill="url(#gld)">कौन थे ये ऋषि?</text>
        <g transform="translate(270,812)">
          <rect x={-130} y={-19} width={260} height={36} rx={18} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
          <text textAnchor="middle" y={6} fontFamily="HindD" fontWeight={700} fontSize={18} fill="#3A2410">📜 महाभारत का अनसुना रहस्य</text>
        </g>
      </>}>
      <CamRig shot={{ pos: [4, 18.5, -28], look: [0, 19.6, 0], fov: 38 }} />
      <StakeGround f={f} />
      <Clouds f={f} time="sunset" n={10} radius={240} height={140} />
      <sprite position={[0, 19, 10]} scale={[30, 30, 1]}><spriteMaterial map={glowTex()} color="#FFE2A0" transparent opacity={0.75} depthWrite={false} fog={false} /></sprite>
      <Character look={MANDAVYA} f={f} at={[0, 15.6, 0]} s={0.85} expr="calm" blink pose={{ kneel: 1, arms: [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }] }} />
    </Scene3D>
  );
};
export const SCENES = [{ s: 0, e: 1, C: Cover }];
