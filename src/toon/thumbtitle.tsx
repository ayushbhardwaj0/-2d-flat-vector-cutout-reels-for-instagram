// Puran Paper style thumbnail title (user, Dec 2026): one 3D tile per word, colours alternate
// YELLOW, WHITE, YELLOW, WHITE... word by word (the count carries on into the next row), 2 rows (max 3),
// always inside the SAFE ZONE so nothing is hidden on Instagram/YouTube.
//
// Frame is 540x960 (9:16). Instagram profile grid shows only the centre 3:4 part (y 120..840),
// the Reels player covers the top ~110 px (header) and the bottom ~210 px (caption, music, buttons),
// and the right side icons sit at x > 470. So title text lives in x 50..470, y 160..720:
//   pos="top"    -> first row centre y=205, next rows +88 (like "शिव के घर में / विष्णु क्यों?")
//   pos="bottom" -> last row centre y=680, rows above -88 (like "रेत का शिवलिंग / नहीं हिला?")
// Never place title tiles above y=160 or below y=720.
import React from 'react';

export const SAFE = { x0: 50, x1: 470, y0: 160, y1: 720, gridTop: 120, gridBottom: 840 };

const Tile: React.FC<{ x: number; y: number; w: number; h: number; size: number; text: string; rot: number; yellow: boolean }> = ({ x, y, w, h, size, text, rot, yellow }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    {/* soft drop shadow */}
    <rect x={-w / 2 + 3} y={-h / 2 + 9} width={w} height={h} rx={7} fill="#000" opacity={0.35} />
    {/* 3D slab under the face (bevel) */}
    <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={7} fill={yellow ? '#9A6214' : '#8C7A5A'} stroke="#3A2208" strokeWidth={2.5} />
    {/* face: parchment gradient, gold-brown rim, dark outline */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={7} fill={yellow ? 'url(#ppYel)' : 'url(#ppWht)'} stroke="#3A2208" strokeWidth={2.5} />
    <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={5} fill="none" stroke="#C8922E" strokeWidth={3} />
    {/* top shine */}
    <rect x={-w / 2 + 8} y={-h / 2 + 7} width={w - 16} height={h * 0.22} rx={4} fill="#FFFFFF" opacity={0.45} />
    {/* word: dark brown with a light emboss */}
    <text textAnchor="middle" y={size * 0.36 + 1.5} fontFamily="Rozha" fontSize={size} fill="#FFFFFF" opacity={0.7}>{text}</text>
    <text textAnchor="middle" y={size * 0.36} fontFamily="Rozha" fontSize={size} fill="#3A2208">{text}</text>
  </g>
);

/** rows: e.g. [['शिव','के','घर','में'],['विष्णु','क्यों?']]. One tile per word. */
export const ThumbTitle: React.FC<{ rows: string[][]; pos?: 'top' | 'bottom'; size?: number; y0?: number }> = ({ rows, pos = 'top', size = 54, y0 }) => {
  const gap = 10, rowGap = 88, h = size * 1.32;
  const tileW = (t: string) => Math.max(size * 1.15, [...t.replace(/[ा-्ँ-ः]/g, '')].length * size * 0.52 + 30);
  const firstY = y0 ?? (pos === 'top' ? 205 : 680 - (rows.length - 1) * rowGap);
  let n = 0;
  return <g>
    <defs><linearGradient id="ppYel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#FFE47A" /><stop offset="0.5" stopColor="#F5C23C" /><stop offset="1" stopColor="#DC9A28" /></linearGradient>
      <linearGradient id="ppWht" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#FBF7EC" /><stop offset="1" stopColor="#E8DFC8" /></linearGradient></defs>
    {rows.map((r, ri) => {
      let ws = r.map(tileW), total = ws.reduce((a, b) => a + b, 0) + gap * (r.length - 1);
      const maxW = SAFE.x1 - SAFE.x0, k = total > maxW ? maxW / total : 1;   // shrink a long row to stay inside
      ws = ws.map((w) => w * k); total *= k;
      let x = 260 - total / 2;   // centred slightly left of 270 to keep clear of the right-side Reels icons
      const y = Math.min(y0 != null ? SAFE.gridBottom - 50 : SAFE.y1, Math.max(SAFE.y0, firstY + ri * rowGap));
      return r.map((t, i) => { const cx = x + ws[i] / 2; x += ws[i] + gap * k; const odd = n++ % 2, rot = odd ? 2.2 : -2.2;
        return <Tile key={ri + '-' + i} x={cx} y={y} w={ws[i]} h={h * k} size={size * k} text={t} rot={rot} yellow={!odd} />; });
    })}
  </g>;
};

/** debug: shows what Instagram grid / Reels UI hides (for preview only, never in the final cover) */
export const SafeGuide: React.FC = () => <g opacity={0.9}>
  <rect y={0} width={540} height={120} fill="#E0002A" opacity={0.25} /><rect y={840} width={540} height={120} fill="#E0002A" opacity={0.25} />
  <rect x={SAFE.x0} y={SAFE.y0} width={SAFE.x1 - SAFE.x0} height={SAFE.y1 - SAFE.y0} fill="none" stroke="#00E060" strokeWidth={3} strokeDasharray="10 8" />
</g>;
