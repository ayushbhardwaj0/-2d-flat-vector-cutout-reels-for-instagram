// Story props: sleeping giant (Kumbhkaran), Zzz, thought/speech bubbles, flipping word card, golden scale (tarazu),
// travelling light orb, golden throne (Indrasan), and the INDRA look. Design space 540x960.
import React from 'react';
import { RoyalKing, Sparkle, R } from './royal';
import { Face, Mukut, Look } from './deva2';

/** floating Z z z rising from (x,y) while someone sleeps */
export const Zzz: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const k = ((f + i * 20) % 60) / 60;
      return <text key={i} x={k * 40 + i * 6} y={-k * 90} fontFamily="Rozha" fontSize={18 + k * 22} fill="#E8F0FF" opacity={Math.sin(Math.PI * k)} style={{ fontWeight: 700 }}>Z</text>;
    })}
  </g>
);

/** Kumbhkaran-style sleeping giant: a RoyalKing lying on his back on a big bed, chest rising, Zzz above.
 *  Origin = floor under the middle of the bed; head on the LEFT. wake 0..1 opens his eyes. */
export const SleepingKing: React.FC<{ x: number; y: number; s?: number; f: number; wake?: number; beard?: boolean; dhoti?: 'crimson' | 'purple'; sash?: string; zzz?: boolean }> = ({ x, y, s = 1, f, wake = 0, beard = true, dhoti = 'purple', sash = '#C0602A', zzz = true }) => {
  const breath = 1 + Math.sin(f / 16) * 0.012;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* bed */}
      <rect x={-260} y={-70} width={520} height={50} rx={14} fill="#5A1A2A" stroke="url(#rGold)" strokeWidth={4} />
      <rect x={-250} y={-20} width={20} height={20} fill="url(#rGold)" /><rect x={230} y={-20} width={20} height={20} fill="url(#rGold)" />
      <path d="M-250 -70 Q0 -84 250 -70" stroke="#8A2A44" strokeWidth={10} fill="none" />
      <ellipse cx={-112} cy={-100} rx={56} ry={26} fill="#B0286A" stroke="#6A1440" strokeWidth={1.5} />
      {/* the giant, rotated to lie on his back (feet to the right) */}
      <g transform={`translate(225,-96) rotate(-90) scale(0.62,${0.62 * breath})`}>
        <RoyalKing x={0} y={0} s={1} f={f} blink={wake < 0.5} beard={beard} dhoti={dhoti} sash={sash} belly margin={-999} />
      </g>
      {/* blanket over the legs */}
      <path d="M40 -150 Q140 -160 250 -136 L254 -76 Q140 -70 40 -78Z" fill="#3A5A9A" stroke="url(#rGold)" strokeWidth={3} opacity={0.95} />
      {zzz && wake < 0.5 && <Zzz x={-90} y={-170} f={f} />}
    </g>
  );
};

/** cloud-shaped thought bubble with any content centred at (x,y); k 0..1 = appear */
export const ThoughtBubble: React.FC<{ x: number; y: number; k?: number; w?: number; h?: number; tail?: [number, number]; children?: React.ReactNode }> = ({ x, y, k = 1, w = 150, h = 110, tail = [-60, 90], children }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <circle cx={tail[0] * 0.55} cy={tail[1] * 0.55} r={9} fill="#FFF8EA" opacity={0.95} />
    <circle cx={tail[0]} cy={tail[1]} r={5} fill="#FFF8EA" opacity={0.95} />
    {[[-w * 0.35, -h * 0.25, h * 0.38], [0, -h * 0.38, h * 0.42], [w * 0.35, -h * 0.25, h * 0.38], [-w * 0.42, h * 0.12, h * 0.33], [w * 0.42, h * 0.12, h * 0.33], [0, h * 0.2, h * 0.38]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF8EA" />)}
    <ellipse rx={w * 0.5} ry={h * 0.42} fill="#FFF8EA" />
    {children}
  </g>
);

/** speech bubble with text (Devanagari ok), tail pointing to (tx,ty) relative to the bubble centre */
export const SpeechBubble: React.FC<{ x: number; y: number; text: string; k?: number; tx?: number; ty?: number; size?: number; color?: string }> = ({ x, y, text, k = 1, tx = -60, ty = 70, size = 30, color = '#7A1020' }) => {
  const w = Math.max(110, text.length * size * 0.55);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <path d={`M${-w / 2 + 30} 20 L${tx} ${ty} L${-w / 2 + 60} 20Z`} fill="#FFF8EA" stroke="#C99A3A" strokeWidth={2} />
      <rect x={-w / 2} y={-34} width={w} height={60} rx={22} fill="#FFF8EA" stroke="#C99A3A" strokeWidth={2.5} />
      <text y={8} textAnchor="middle" fontFamily="Rozha" fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

/** golden throne (Indrasan / simhasan) */
export const Throne: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0.5 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={-90} rx={110} ry={110} fill="#FFE7A0" opacity={0.18 * glow} />
    <path d="M-70 0 L-70 -150 Q-70 -210 0 -222 Q70 -210 70 -150 L70 0Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={2} />
    <path d="M-52 -60 L-52 -150 Q-52 -194 0 -202 Q52 -194 52 -150 L52 -60Z" fill="#A81E2E" />
    <rect x={-84} y={-66} width={168} height={30} rx={8} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1.5} />
    <rect x={-76} y={-36} width={16} height={36} fill="url(#rGold)" /><rect x={60} y={-36} width={16} height={36} fill="url(#rGold)" />
    <circle cy={-200} r={12} fill="url(#rRuby)" stroke={R.goldE} strokeWidth={1.5} />
    <Sparkle x={0} y={-214} r={10} /><Sparkle x={-50} y={-150} r={7} phase={2} />
  </g>
);

/** a word card that flips (like a coin) from `from` to `to` around frame `at` */
export const WordFlip: React.FC<{ x: number; y: number; f: number; at: number; from: string; to: string; size?: number }> = ({ x, y, f, at, from, to, size = 54 }) => {
  const d = 8; // flip duration in frames
  const k = Math.max(-1, Math.min(1, (f - at) / d));
  const sx = Math.abs(Math.cos((Math.max(0, Math.min(1, (f - at + d) / (2 * d)))) * Math.PI));
  const showTo = f >= at;
  return (
    <g transform={`translate(${x},${y}) scale(${Math.max(0.04, sx)},1)`}>
      <rect x={-170} y={-60} width={340} height={110} rx={20} fill={showTo ? '#3A0A14' : '#2A1A06'} stroke="url(#rGold)" strokeWidth={5} />
      <text y={size * 0.35} textAnchor="middle" fontFamily="Rozha" fontSize={size} fill={showTo ? '#FF8A7A' : '#F5C451'}>{showTo ? to : from}</text>
      {k > -1 && k < 1 && <rect x={-170} y={-60} width={340} height={110} rx={20} fill="#fff" opacity={0.25 * (1 - Math.abs(k))} />}
    </g>
  );
};

/** golden balance scale (tarazu); tilt -1..1 (+ = right pan down); optional text on each pan */
export const Tarazu: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: string; right?: string }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = tilt * 14;
  const pan = (side: -1 | 1, label?: string) => {
    const px = side * 120, py = -Math.sin((a * Math.PI) / 180) * 120 * side;
    return (
      <g transform={`translate(${px},${py})`}>
        <path d="M0 0 L-46 90 M0 0 L46 90" stroke="url(#rGold)" strokeWidth={2.5} />
        <path d="M-62 90 Q0 130 62 90Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
        {label && <text y={84} textAnchor="middle" fontFamily="Rozha" fontSize={24} fill="#FFF4C2" stroke="#3A1A06" strokeWidth={0.6}>{label}</text>}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-8} y={0} width={16} height={260} fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
      <path d="M-70 270 L70 270 L50 248 L-50 248Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
      <circle cy={-6} r={14} fill="url(#rDome)" stroke={R.goldE} strokeWidth={1.5} />
      <g transform={`rotate(${a})`}><rect x={-130} y={-6} width={260} height={10} rx={5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1} /></g>
      {pan(-1, left)}{pan(1, right)}
      <Sparkle x={0} y={-24} r={10} />
    </g>
  );
};

/** glowing orb that travels from (x1,y1) to (x2,y2) between frames a..b, with a sparkle trail */
export const LightOrb: React.FC<{ f: number; a: number; b: number; x1: number; y1: number; x2: number; y2: number; c?: string }> = ({ f, a, b, x1, y1, x2, y2, c = '#FFF4C2' }) => {
  if (f < a) return null;
  const k = Math.min(1, (f - a) / (b - a));
  const e = 1 - (1 - k) * (1 - k);
  const x = x1 + (x2 - x1) * e, y = y1 + (y2 - y1) * e - Math.sin(Math.PI * e) * 60;
  return (
    <g>
      {[0.08, 0.16, 0.24].map((d, i) => { const ee = Math.max(0, e - d); return <circle key={i} cx={x1 + (x2 - x1) * ee} cy={y1 + (y2 - y1) * ee - Math.sin(Math.PI * ee) * 60} r={10 - i * 3} fill={c} opacity={0.4 - i * 0.1} />; })}
      <circle cx={x} cy={y} r={30} fill={c} opacity={0.25} /><circle cx={x} cy={y} r={14} fill="#fff" opacity={0.9} />
      <Sparkle x={x} y={y} r={18} />
    </g>
  );
};

/* ---------- INDRA: king of the devas (fair skin, gold kavach, royal crown, vajra) ---------- */
export const Vajra: React.FC = () => (
  <g>
    <rect x={-4} y={-30} width={8} height={60} rx={3} fill="url(#rGold)" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(0,${d * 34}) scale(1,${d})`}><path d="M0 0 Q-16 -10 -8 -30 Q0 -20 0 -36 Q0 -20 8 -30 Q16 -10 0 0Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={1} /></g>)}
    <circle r={7} fill="url(#rRuby)" />
  </g>
);
const iSk = { skin: '#EDB98C', skinD: '#D69A6A', line: '#7A4A28' };
export const INDRA: Look = {
  ...iSk, lower: 'dhoti', cloth: '#E8B020', clothD: '#B8860B', chest: 'kavach',
  arms: [
    { x: -50, a1: 24, a2: -10, front: true, item: <Vajra /> },
    { x: 50, a1: -18, a2: 8, front: true },
  ],
  head: <Face {...iSk} tilak="red" mustache="#2A1A10"><Mukut y={-30} w={36} h={48} /></Face>,
};
/** Indra frightened (wide eyes) */
export const INDRA_SCARED: Look = { ...INDRA, head: <Face {...iSk} tilak="red" mustache="#2A1A10" eyes="big"><Mukut y={-30} w={36} h={48} /></Face> };
