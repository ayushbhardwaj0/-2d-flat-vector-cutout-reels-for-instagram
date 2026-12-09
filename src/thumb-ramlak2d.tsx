// 2D cover for "राम ने लक्ष्मण को मृत्युदंड क्यों दिया?": angry Ram (left) and Lakshman with folded hands (right),
// Kaal's dark true form with the wheel of time looming between them, red court; Puran Paper tiles at the top.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Defs } from './deva';
import { Figure } from './deva2';
import { BgPalace } from './bgs';
import { useFonts } from './chrome';
import { ThumbTitle } from './toon/thumbtitle';
import { RAM_RAJA, LAKSHMAN_NAMASTE, KAAL_TRUE } from './ramlak2d';

export const RamLak2DThumb: React.FC = () => {
  useFonts();
  const f = 40;
  return (
    <AbsoluteFill style={{ background: '#1a0505' }}>
      <svg viewBox="0 0 540 960" width={1080} height={1920}>
        <Defs />
        <BgPalace f={f} throne={false} />
        <rect width={540} height={960} fill="#5A0008" opacity={0.45} />
        <radialGradient id="tg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FF5A2A" stopOpacity="0.55" /><stop offset="1" stopColor="#FF5A2A" stopOpacity="0" /></radialGradient>
        <circle cx={270} cy={470} r={260} fill="url(#tg)" />
        <g opacity={0.92}><Figure x={270} y={900} s={1.0} f={f} look={KAAL_TRUE(f)} /></g>
        <rect y={560} width={540} height={400} fill="#000" opacity={0.25} />
        <Figure x={140} y={990} s={0.95} f={f} look={RAM_RAJA} talk={0.8} />
        <Figure x={405} y={995} s={0.92} f={f} look={LAKSHMAN_NAMASTE} />
        {[-12, 12].map((dx, i) => <ellipse key={dx} cx={405 + dx * 0.92} cy={570 + i * 8} rx={2.2} ry={3.6} fill="#BFE0FF" />)}
        <rect width={540} height={960} fill="none" stroke="#000" strokeWidth={0} />
        <ThumbTitle rows={[['लक्ष्मण', 'को'], ['मृत्युदंड', 'क्यों?']]} pos="top" size={58} />
      </svg>
    </AbsoluteFill>
  );
};
