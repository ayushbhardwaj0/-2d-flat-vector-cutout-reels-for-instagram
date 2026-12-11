// Mythology kit: flat-vector puppet characters (separate rotating parts) + backgrounds + particles.
// Design space 540x960. Characters are drawn with origin at their FEET centre (0,0), y going up negative.
import React from 'react';
import { RDefs, Mouth, FaceShade, Sparkle, Talk, RoyalMukut, autoBlink } from './royal';

export const P = {
  // gold/gems are glossy animated gradients (defined in royal.tsx RDefs, included by <Defs/>)
  gold: 'url(#rGold)', goldD: '#9A6414', goldL: 'url(#rDome)', red: 'url(#rRuby)', green: 'url(#rEmerald)', pearl: 'url(#rPearl)',
  vSkin: '#5C82D9', vSkinD: '#4565BB', vSkinL: '#86A6EC', vLine: '#22336E', hair: '#1A1630',
  dhoti: '#F4C63A', dhotiD: '#D99D1C', lip: '#9E3E52',
};

const rng = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** one arm: a1 rotates at shoulder (0 = straight down, +90 = pointing screen-left), a2 at elbow (relative). item is drawn upright at the hand. */
export const Arm: React.FC<{ x: number; y: number; a1: number; a2: number; l1?: number; l2?: number; skin: string; line: string; item?: React.ReactNode; band?: string }> = ({ x, y, a1, a2, l1 = 62, l2 = 58, skin, line, item, band = P.gold }) => (
  <g transform={`translate(${x},${y}) rotate(${a1})`}>
    <rect x={-9} y={-6} width={18} height={l1 + 10} rx={9} fill={skin} stroke={line} strokeWidth={1.4} />
    <rect x={-9.5} y={16} width={19} height={6} rx={2} fill={band} stroke={P.goldD} strokeWidth={0.8} />
    <g transform={`translate(0,${l1}) rotate(${a2})`}>
      <rect x={-8} y={-6} width={16} height={l2 + 6} rx={8} fill={skin} stroke={line} strokeWidth={1.4} />
      <rect x={-8.5} y={l2 - 14} width={17} height={5} rx={2} fill={band} />
      <rect x={-8.5} y={l2 - 8} width={17} height={3} rx={1.5} fill={P.red} />
      <g transform={`translate(0,${l2 + 4})`}>
        <ellipse rx={9} ry={10} fill={skin} stroke={line} strokeWidth={1.4} />
        {item && <g transform={`rotate(${-(a1 + a2)})`}>{item}</g>}
      </g>
    </g>
  </g>
);

export const Shankh: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(0,-10) scale(${s})`}>
    <path d="M-20 4 C-24 -12 -6 -22 10 -16 C22 -11 24 2 14 8 C6 13 -12 14 -20 4Z" fill="#FBF6EA" stroke="#8C7E6A" strokeWidth={1.3} />
    <path d="M14 8 L24 14 L18 4Z" fill="#EFE6D2" stroke="#8C7E6A" strokeWidth={1} />
    <path d="M-12 -2 C-6 -10 6 -10 10 -3 M-8 4 C-2 -2 6 -1 8 3" stroke="#B9AC95" strokeWidth={1.2} fill="none" />
    <circle cx={-18} cy={-4} r={3} fill="#F0C9A8" />
  </g>
);
export const Chakra: React.FC<{ spin: number; glow?: number; r?: number }> = ({ spin, glow = 0.6, r = 18 }) => (
  <g transform="translate(0,-16)">
    <circle r={r * 2.6} fill="url(#chakraGlow)" opacity={glow} />
    <g transform={`rotate(${spin})`}>
      <circle r={r} fill={P.gold} stroke={P.goldD} strokeWidth={2} />
      <circle r={r * 0.72} fill="#FFD25E" stroke={P.goldD} strokeWidth={1.2} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <line x1={0} y1={r * 0.2} x2={0} y2={r * 0.7} stroke={P.goldD} strokeWidth={1.4} />
          <path d={`M-3 ${-r} L0 ${-r - 6} L3 ${-r}Z`} fill={P.goldL} />
        </g>
      ))}
      <circle r={r * 0.22} fill={P.red} stroke={P.goldD} strokeWidth={1} />
    </g>
  </g>
);
export const Gada: React.FC = () => (
  <g>
    <rect x={-3.5} y={-8} width={7} height={70} rx={3} fill={P.goldD} />
    <rect x={-3.5} y={-8} width={7} height={70} rx={3} fill="url(#goldV)" opacity={0.7} />
    <g transform="translate(0,-28)">
      <ellipse rx={16} ry={20} fill={P.gold} stroke={P.goldD} strokeWidth={1.6} />
      <path d="M-15 -6 Q0 -2 15 -6 M-15 6 Q0 10 15 6" stroke={P.goldD} strokeWidth={1.4} fill="none" />
      <ellipse cx={-5} cy={-8} rx={4} ry={6} fill={P.goldL} opacity={0.7} />
      <circle cy={-22} r={4} fill={P.goldL} stroke={P.goldD} strokeWidth={1} />
    </g>
  </g>
);
export const Padma: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(0,-14) scale(${s})`}>
    <line x1={0} y1={6} x2={0} y2={36} stroke="#3E8E4E" strokeWidth={2.5} />
    {[-50, -25, 0, 25, 50].map((a, i) => (
      <path key={i} transform={`rotate(${a})`} d="M0 4 C-7 -4 -6 -14 0 -20 C6 -14 7 -4 0 4Z" fill={i === 2 ? '#F7A1BF' : '#EE7FA6'} stroke="#B84D78" strokeWidth={0.9} />
    ))}
    <circle cy={2} r={3} fill={P.goldL} />
  </g>
);

export type VishnuP = { x: number; y: number; s?: number; f: number; blink?: boolean; chakraGlow?: number; armsUp?: number; look?: number; halo?: number; talk?: number };
export const Vishnu: React.FC<VishnuP> = ({ x, y, s = 1, f, blink: blinkP, chakraGlow = 0.6, armsUp = 0.6, look = 0, halo = 0, talk = 0 }) => {
  const sk = P.vSkin, ln = P.vLine;
  const blink = blinkP ?? autoBlink(f, Math.round(x) + 3);
  const sw = Math.sin(f / 24) * 3;
  const br = Math.sin(f / 30) * 2.4;
  const up = 112 + armsUp * 28;
  const mala = Array.from({ length: 26 }).map((_, i) => {
    const t = i / 25, side = t < 0.5 ? -1 : 1, u = t < 0.5 ? t * 2 : (1 - t) * 2;
    const x0 = side * 40, y0 = -388, cx = side * 34, cy = -170, x1 = 0, y1 = -150;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x0;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y0;
    return { px, py, c: ['#E8473B', '#FFF6E0', '#F5B92E', '#3FA65F'][i % 4] };
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {halo > 0 && (
        <g transform="translate(0,-470)" opacity={halo}>
          <circle r={95} fill="url(#haloGlow)" />
          <circle r={66} fill="none" stroke={P.goldL} strokeWidth={3} opacity={0.9} />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={Math.cos((i / 24) * Math.PI * 2 + f / 90) * 66} cy={Math.sin((i / 24) * Math.PI * 2 + f / 90) * 66} r={2.6} fill={P.goldL} />
          ))}
        </g>
      )}
      <path d="M-40 -470 Q-62 -400 -60 -330 L-38 -340 L-30 -400 L30 -400 L38 -340 L60 -330 Q62 -400 40 -470Z" fill={P.hair} />
      <Arm x={-46} y={-384} a1={up + sw} a2={42 - sw} skin={sk} line={ln} item={<Shankh />} />
      <Arm x={46} y={-384} a1={-up + sw} a2={-42 - sw} skin={sk} line={ln} item={<Chakra spin={f * 4} glow={chakraGlow} />} />
      <rect x={-27} y={-40} width={14} height={30} fill={P.vSkinD} />
      <rect x={13} y={-40} width={14} height={30} fill={P.vSkinD} />
      <ellipse cx={-22} cy={-8} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
      <ellipse cx={22} cy={-8} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
      <rect x={-30} y={-22} width={18} height={4} rx={2} fill={P.gold} />
      <rect x={12} y={-22} width={18} height={4} rx={2} fill={P.gold} />
      <path d="M-38 -266 L38 -266 L56 -38 Q0 -22 -56 -38Z" fill={P.dhoti} stroke={P.dhotiD} strokeWidth={1.4} />
      <path d="M-8 -262 L-14 -30 Q0 -26 12 -30 L8 -262Z" fill={P.dhotiD} opacity={0.55} />
      <path d="M-30 -210 Q-40 -120 -46 -50 M30 -210 Q38 -120 44 -50 M-18 -230 Q-22 -140 -26 -40 M18 -230 Q22 -140 26 -40" stroke={P.dhotiD} strokeWidth={1.4} fill="none" opacity={0.8} />
      <path d="M-56 -38 Q0 -22 56 -38 L56 -32 Q0 -16 -56 -32Z" fill={P.gold} />
      <g transform={`translate(0,${-br})`}>
        <path d="M-52 -394 Q-60 -330 -34 -262 L34 -262 Q60 -330 52 -394 Q0 -408 -52 -394Z" fill={sk} stroke={ln} strokeWidth={1.4} />
        <path d="M-30 -350 Q-16 -338 -4 -350 M30 -350 Q16 -338 4 -350" stroke={P.vSkinD} strokeWidth={1.4} fill="none" />
        <ellipse cx={0} cy={-292} rx={2} ry={3} fill={P.vSkinD} />
        <path d="M-48 -392 Q-10 -330 34 -270 L42 -282 Q2 -340 -36 -398Z" fill={P.dhoti} stroke={P.dhotiD} strokeWidth={1} />
        <rect x={-40} y={-274} width={80} height={13} rx={4} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        {[-26, -13, 0, 13, 26].map((cx) => <circle key={cx} cx={cx} cy={-267.5} r={3} fill={cx === 0 ? P.red : P.green} />)}
        <path d="M-30 -398 Q0 -362 30 -398" stroke={P.gold} strokeWidth={5} fill="none" />
        <path d="M-36 -396 Q0 -340 36 -396" stroke={P.goldD} strokeWidth={2.5} fill="none" />
        <path d="M0 -360 L8 -350 L0 -338 L-8 -350Z" fill="#33C9B4" stroke={P.goldD} strokeWidth={1.5} />
        <path d={`M${mala.map((d) => `${d.px} ${d.py}`).join(' L')}`} stroke="#2E6B3A" strokeWidth={1.2} fill="none" />
        {mala.map((d, i) => <circle key={i} cx={d.px} cy={d.py} r={3.4} fill={d.c} stroke="#0003" strokeWidth={0.5} />)}
      </g>
      <Arm x={-50} y={-380} a1={14 + sw * 0.5} a2={-36} skin={sk} line={ln} item={<Padma />} />
      <Arm x={50} y={-380} a1={-14 + sw * 0.5} a2={30} skin={sk} line={ln} item={<Gada />} />
      <rect x={-11} y={-428} width={22} height={34} fill={P.vSkinD} />
      <g transform={`translate(${Math.sin(f / 47) * 1.5},${-466 - br * 0.7}) rotate(${sw * 0.4})`}>
        <ellipse rx={34} ry={42} fill={sk} stroke={ln} strokeWidth={1.4} />
        <FaceShade />
        <ellipse cx={-34} cy={4} rx={6} ry={10} fill={P.vSkinD} />
        <ellipse cx={34} cy={4} rx={6} ry={10} fill={P.vSkinD} />
        <circle cx={-36} cy={18} r={6} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        <circle cx={36} cy={18} r={6} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        <path d="M-36 24 l-3 8 l3 3 l3 -3Z M36 24 l-3 8 l3 3 l3 -3Z" fill={P.red} />
        <path d="M-34 -14 Q-38 30 -46 64 L-36 66 Q-30 30 -28 -6Z" fill={P.hair} />
        <path d="M34 -14 Q38 30 46 64 L36 66 Q30 30 28 -6Z" fill={P.hair} />
        <path d="M-34 -16 Q-30 -38 0 -40 Q30 -38 34 -16 Q20 -26 0 -26 Q-20 -26 -34 -16Z" fill={P.hair} />
        <path d="M-24 -10 Q-14 -16 -5 -11 M24 -10 Q14 -16 5 -11" stroke={P.hair} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        {[-14, 14].map((ex) => (
          <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : 1})`}>
            <path d="M-10 0 Q0 -8 10 0 Q0 6 -10 0Z" fill="#fff" />
            <circle cx={look * 3} cy={-0.5} r={4.3} fill="#1A1220" />
            <circle cx={look * 3 + 1.4} cy={-2} r={1.2} fill="#fff" />
            <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={2} fill="none" />
          </g>
        ))}
        <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={P.vSkinD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <Mouth lip={P.lip} talk={talk} />
        <Sparkle x={-38} y={14} r={5} phase={1} />
        <path d="M-7 -36 L-4 -16 L4 -16 L7 -36" stroke="#FFF6E0" strokeWidth={2.6} fill="none" />
        <rect x={-1.2} y={-34} width={2.4} height={16} fill={P.red} />
        <RoyalMukut y={-30} w={38} h={56} />
      </g>
    </g>
  );
};

export const Defs: React.FC = () => (
  <>
  <RDefs />
  <defs>
    <radialGradient id="chakraGlow"><stop offset="0" stopColor="#FFF3B0" stopOpacity="1" /><stop offset="0.4" stopColor="#FFC94A" stopOpacity="0.6" /><stop offset="1" stopColor="#FF9A2A" stopOpacity="0" /></radialGradient>
    <radialGradient id="haloGlow"><stop offset="0.55" stopColor="#FFE9A0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE9A0" stopOpacity="0" /></radialGradient>
    <radialGradient id="softGlow"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></radialGradient>
    <radialGradient id="fireGlow"><stop offset="0" stopColor="#FFF0A0" stopOpacity="1" /><stop offset="0.45" stopColor="#FF6A1E" stopOpacity="0.8" /><stop offset="1" stopColor="#D2201A" stopOpacity="0" /></radialGradient>
    <linearGradient id="goldV" x1="0" x2="1"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#B87412" /></linearGradient>
    <linearGradient id="skyYagya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A1208" /><stop offset="0.45" stopColor="#C23A14" /><stop offset="0.75" stopColor="#EE7A24" /><stop offset="1" stopColor="#3A0F06" /></linearGradient>
    <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1233" /><stop offset="0.6" stopColor="#26386E" /><stop offset="1" stopColor="#4B4B78" /></linearGradient>
    <linearGradient id="skyKailash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2A66" /><stop offset="0.55" stopColor="#4E74C2" /><stop offset="1" stopColor="#9DB6E6" /></linearGradient>
  </defs>
  </>
);

export const Embers: React.FC<{ f: number; n?: number }> = ({ f, n = 34 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const sp = 0.8 + rng(i) * 1.6, y = 980 - ((f * sp + rng(i, 2) * 980) % 1000), x = rng(i, 3) * 540 + Math.sin(f / 20 + i) * 10;
    return <circle key={i} cx={x} cy={y} r={1 + rng(i, 4) * 2.2} fill={rng(i, 5) > 0.5 ? '#FFC25A' : '#FF7A2A'} opacity={0.4 + 0.5 * rng(i, 6)} />;
  })}</g>
);
export const Snow: React.FC<{ f: number; n?: number }> = ({ f, n = 45 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const sp = 0.6 + rng(i) * 1.2, y = ((f * sp + rng(i, 2) * 980) % 1000) - 20, x = rng(i, 3) * 540 + Math.sin(f / 25 + i) * 14;
    return <circle key={i} cx={x} cy={y} r={1 + rng(i, 4) * 2} fill="#fff" opacity={0.5 + 0.4 * rng(i, 5)} />;
  })}</g>
);
export const Stars: React.FC<{ f: number; n?: number; maxY?: number }> = ({ f, n = 40, maxY = 520 }) => (
  <g>{Array.from({ length: n }).map((_, i) => (
    <circle key={i} cx={rng(i, 7) * 540} cy={rng(i, 8) * maxY} r={0.8 + rng(i, 9) * 1.6} fill="#fff" opacity={0.35 + 0.6 * Math.abs(Math.sin(f / (10 + rng(i) * 20) + i))} />
  ))}</g>
);
export const GodRays: React.FC<{ cx: number; cy: number; f: number; n?: number; color?: string; op?: number }> = ({ cx, cy, f, n = 16, color = '#fff', op = 0.13 }) => (
  <g transform={`translate(${cx},${cy}) rotate(${f * 0.15})`} opacity={op}>
    {Array.from({ length: n }).map((_, i) => (
      <path key={i} transform={`rotate(${(i * 360) / n})`} d="M0 0 L-28 -900 L28 -900Z" fill={color} />
    ))}
  </g>
);

export const Flame: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 0 }) => {
  const k = 1 + Math.sin(f / 3 + seed) * 0.08, w = Math.sin(f / 4 + seed * 2) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s * k})`}>
      <ellipse cy={4} rx={30} ry={10} fill="url(#softGlow)" opacity={0.8} />
      <path d={`M-18 0 Q-22 -26 ${-6 + w} -52 Q-2 -34 4 -40 Q${10 + w} -62 6 -80 Q26 -50 20 0Z`} fill="#F2541B" />
      <path d={`M-11 0 Q-14 -20 ${-2 + w} -38 Q2 -26 6 -30 Q${12 + w} -44 10 -54 Q20 -30 13 0Z`} fill="#FF9C2A" />
      <path d={`M-5 0 Q-7 -12 ${1 + w} -22 Q6 -14 8 -20 Q12 -8 7 0Z`} fill="#FFE27A" />
    </g>
  );
};
export const Toran: React.FC<{ y?: number; f: number; sag?: number }> = ({ y = 130, f, sag = 26 }) => {
  const pts = Array.from({ length: 23 }).map((_, i) => { const t = i / 22; return { x: t * 540, y: y + Math.sin(t * Math.PI) * sag + Math.sin(f / 30 + i) * 0.8 }; });
  return (
    <g>
      <path d={`M0 ${y} Q270 ${y + sag * 2} 540 ${y}`} stroke="#6B3A10" strokeWidth={1.5} fill="none" />
      {pts.map((p, i) => (
        <g key={i} transform={`translate(${p.x},${p.y})`}>
          {i % 2 === 0
            ? <><circle r={6.5} fill="#F59A1B" /><circle r={4} fill="#FFC23A" /></>
            : <path d="M0 0 Q-6 12 0 22 Q6 12 0 0Z" fill="#4E9A3A" />}
          {i % 4 === 0 && <circle cy={13} r={2.6} fill="#FFE07A" />}
        </g>
      ))}
    </g>
  );
};
export const Diya: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-14 0 Q0 12 14 0Z" fill="#B5541C" />
    <path d="M0 -2 Q-4 -10 0 -18 Q4 -10 0 -2Z" fill="#FFC84A" transform={`scale(1,${1 + Math.sin(f / 3) * 0.12})`} />
  </g>
);
export const GlowRing: React.FC<{ x: number; y: number; k: number; rx?: number }> = ({ x, y, k, rx = 110 }) => (
  <g transform={`translate(${x},${y})`} opacity={k}>
    <ellipse rx={rx * 1.2} ry={rx * 0.22} fill="url(#softGlow)" />
    <ellipse rx={rx} ry={rx * 0.16} fill="none" stroke="#FFF3C8" strokeWidth={3} />
  </g>
);

export const BgYagya: React.FC<{ f: number; toran?: boolean }> = ({ f, toran = true }) => (
  <>
    <rect width={540} height={960} fill="url(#skyYagya)" />
    <circle cx={270} cy={300} r={44} fill="#FFE2A8" opacity={0.85} />
    <circle cx={270} cy={300} r={120} fill="url(#softGlow)" opacity={0.35} />
    <path d="M0 640 L90 590 L170 625 L260 585 L350 630 L440 595 L540 635 L540 960 L0 960Z" fill="#5A1A0C" />
    <path d="M0 700 Q270 670 540 700 L540 960 L0 960Z" fill="#2C0C05" />
    {[[60, 690], [470, 690], [150, 705], [390, 705]].map(([x, y], i) => <Flame key={i} x={x} y={y} s={0.45} f={f} seed={i} />)}
    <Embers f={f} />
    {toran && <Toran f={f} />}
  </>
);
export const BgNight: React.FC<{ f: number }> = ({ f }) => (
  <>
    <rect width={540} height={960} fill="url(#skyNight)" />
    <Stars f={f} />
    <circle cx={420} cy={250} r={30} fill="#F6F0DA" />
    <circle cx={420} cy={250} r={90} fill="url(#softGlow)" opacity={0.25} />
    <path d="M0 690 L110 640 L200 675 L300 630 L420 680 L540 650 L540 960 L0 960Z" fill="#1A1E3C" />
    <path d="M0 730 Q270 705 540 730 L540 960 L0 960Z" fill="#11132A" />
  </>
);
export const BgKailash: React.FC<{ f: number }> = ({ f }) => (
  <>
    <rect width={540} height={960} fill="url(#skyKailash)" />
    <GodRays cx={270} cy={430} f={f} />
    <circle cx={110} cy={210} r={22} fill="#F6F0DA" />
    <path d="M-20 700 L110 470 L180 560 L270 400 L370 560 L440 480 L560 700Z" fill="#EAF1FF" />
    <path d="M110 470 L140 520 L120 520 L150 570 L110 700 L-20 700Z M270 400 L300 470 L280 470 L320 560 L270 700 L180 560Z M440 480 L470 540 L450 540 L560 700 L440 700Z" fill="#B9CBEE" />
    <path d="M0 700 Q270 680 540 700 L540 960 L0 960Z" fill="#DCE7FA" />
    {[[40, 720, 1], [500, 715, 0.9], [90, 740, 0.7], [455, 745, 0.75]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
        <rect x={-4} y={-10} width={8} height={14} fill="#4A3426" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 7} ${-10 - k * 24} L0 ${-50 - k * 24} L${30 - k * 7} ${-10 - k * 24}Z`} fill="#24533F" />)}
        <path d="M-16 -40 L0 -50 L16 -40 L0 -44Z M-12 -64 L0 -74 L12 -64 L0 -68Z" fill="#fff" opacity={0.8} />
      </g>
    ))}
    <Snow f={f} />
  </>
);

// ---------------- SHIV ----------------
export const PS = { skin: '#8DB3E6', skinD: '#6E95CF', line: '#2F4A7A', jata: '#2A1F2E', jataL: '#4A3A48', tiger: '#E8962E', tigerD: '#2B1A10', rud: '#7A3E22', snake: '#3E8E5A', snakeD: '#256B40', ash: '#F4F1EA' };

export const Trishul: React.FC<{ damru?: boolean; f?: number }> = ({ damru = true, f = 0 }) => (
  <g>
    <rect x={-3} y={-210} width={6} height={520} rx={3} fill="#8A6A4A" stroke="#5A4030" strokeWidth={1} />
    <g transform="translate(0,-210)">
      <path d="M0 -62 L6 -30 L4 0 L-4 0 L-6 -30Z" fill="#D9DDE6" stroke="#7D8494" strokeWidth={1.2} />
      <path d="M-4 -4 Q-30 -6 -30 -48 L-24 -50 Q-20 -18 -4 -14Z M4 -4 Q30 -6 30 -48 L24 -50 Q20 -18 4 -14Z" fill="#D9DDE6" stroke="#7D8494" strokeWidth={1.2} />
      <path d="M-30 -48 L-27 -60 L-24 -50Z M30 -48 L27 -60 L24 -50Z" fill="#EEF0F5" />
      <rect x={-10} y={-2} width={20} height={8} rx={2} fill={P.gold} />
    </g>
    {damru && (
      <g transform={`translate(0,-178) rotate(${Math.sin(f / 6) * 8})`}>
        <path d="M-14 -12 L14 -12 L2 0 L14 12 L-14 12 L-2 0Z" fill="#B8462E" stroke="#6A2414" strokeWidth={1.2} />
        <ellipse cy={-12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
        <ellipse cy={12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
        <path d={`M2 0 Q12 ${8 + Math.sin(f / 3) * 4} 20 ${2 + Math.sin(f / 3) * 6}`} stroke="#6A2414" strokeWidth={1} fill="none" />
        <circle cx={20} cy={2 + Math.sin(f / 3) * 6} r={2.4} fill="#6A2414" />
        <path d="M-6 -16 L4 -26 L10 -20" stroke="#D2352B" strokeWidth={2} fill="none" />
      </g>
    )}
  </g>
);
/** open palm facing viewer (abhaya mudra / blessing) */
export const Palm: React.FC<{ skin: string; line: string }> = ({ skin, line }) => (
  <g transform="translate(0,-6)">
    {[-7, -2.5, 2.5, 7].map((x, i) => <rect key={i} x={x - 2.4} y={-24 + Math.abs(i - 1.5) * 3} width={4.8} height={18} rx={2.4} fill={skin} stroke={line} strokeWidth={1} />)}
    <rect x={-10} y={-4} width={4.6} height={14} rx={2.3} fill={skin} stroke={line} strokeWidth={1} transform="rotate(35,-8,6)" />
    <ellipse cy={4} rx={9.5} ry={10} fill={skin} stroke={line} strokeWidth={1} />
    <circle cy={3} r={2.4} fill="#D2352B" opacity={0.8} />
  </g>
);

export type ShivP = { x: number; y: number; s?: number; f: number; blink?: boolean; calm?: boolean; thirdEye?: number; look?: number; halo?: number; bless?: number; sit?: boolean; talk?: number;
  /** standing pose of the trishul arm: hold (default), raise (over the head, wind-up), empty (thrown: arm forward, open hand) */
  trishulArm?: 'hold' | 'raise' | 'empty';
  /** Sadashiva etc: skin palette, neck colour, seat, extra layers behind the body / behind the main head, replacement for the two main arms */
  pal?: { skin: string; skinD: string; line: string; sole?: string }; neck?: string; seat?: 'rock' | 'lotus'; backLayer?: React.ReactNode; behindHead?: React.ReactNode; mainArms?: React.ReactNode };
/** gyan mudra hand resting on the knee (thumb + index ring) */
export const Mudra: React.FC<{ skin: string; line: string }> = ({ skin, line }) => (
  <g>
    <ellipse cx={0} cy={4} rx={10} ry={8} fill={skin} stroke={line} strokeWidth={1} />
    {[-5, 0, 5].map((x) => <rect key={x} x={x - 2.3} y={6} width={4.6} height={12} rx={2.3} fill={skin} stroke={line} strokeWidth={0.9} />)}
    <circle cx={-9} cy={6} r={4.2} fill="none" stroke={line} strokeWidth={2.2} />
    <circle cx={-9} cy={6} r={4.2} fill="none" stroke={skin} strokeWidth={1.2} />
  </g>
);
/** Shiv: light-blue skin, jata with moon + Ganga, tripundra + third eye, neelkanth with snake, rudraksh, trishul with damru, tiger-skin.
 *  sit = padmasana meditation on a rock with tiger-skin, hands in gyan mudra on the knees, trishul planted beside (origin = ground under the rock).
 *  calm = half-closed meditative eyes; thirdEye 0..1 = third eye opens with red-fire glow (anger); bless 0..1 raises the right hand (standing only). */
export const Shiv: React.FC<ShivP> = ({ x, y, s = 1, f, blink: blinkP, calm = false, thirdEye = 0, look = 0, halo = 0, bless = 1, sit = false, talk = 0, trishulArm = 'hold', pal, neck = '#3E5FA8', seat = 'rock', backLayer, behindHead, mainArms }) => {
  const blink = blinkP ?? autoBlink(f, Math.round(x) + 11);
  const sk = pal?.skin ?? PS.skin, ln = pal?.line ?? PS.line, skD = pal?.skinD ?? PS.skinD, sole = pal?.sole ?? '#B9CFF0';
  const sw = Math.sin(f / 26) * (sit ? 1.2 : 2.5), br = Math.sin(f / 32) * 2.6;
  const ganga = Array.from({ length: 6 }).map((_, i) => ((f * 2 + i * 14) % 84));
  const dy = sit ? 150 : 0;
  const stripes = (pts: number[][], w = 4.2) => pts.map(([sx, sy], i) => (
    <path key={i} d={`M${sx - 7} ${sy} Q${sx} ${sy - 5} ${sx + 7} ${sy + 2}`} stroke={PS.tigerD} strokeWidth={w} fill="none" strokeLinecap="round" />
  ));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sit && seat === 'lotus' && <LotusSeat f={f} />}
      {sit && seat === 'rock' && (
        <>
          <g transform="translate(-150,-300)"><Trishul f={f} /></g>
          <path d="M-150 0 Q-160 -46 -110 -62 Q0 -84 110 -62 Q160 -46 150 0Z" fill="#7D8696" stroke="#4E5666" strokeWidth={1.5} />
          <path d="M-120 -30 Q-60 -44 0 -40 M40 -50 Q90 -48 120 -26" stroke="#5F6878" strokeWidth={2} fill="none" />
          <path d="M-128 -58 Q0 -80 128 -58 L136 -36 L118 -42 L104 -30 Q0 -48 -104 -30 L-118 -42 L-136 -36Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.2} />
          {stripes([[-100, -54], [-60, -62], [-20, -66], [20, -66], [60, -62], [100, -54]], 3.4)}
        </>
      )}
      <g transform={`translate(0,${dy})`}>
        {halo > 0 && (
          <g transform="translate(0,-480)" opacity={halo}>
            <circle r={100} fill="url(#haloGlow)" />
            <circle r={70} fill="none" stroke="#FFF3C8" strokeWidth={3} />
            {Array.from({ length: 28 }).map((_, i) => (
              <path key={i} transform={`rotate(${i * (360 / 28) + f * 0.3})`} d="M-3 -74 L0 -86 L3 -74Z" fill={P.goldL} />
            ))}
          </g>
        )}
        <path d="M-42 -500 Q-74 -420 -70 -300 L-46 -310 L-36 -410 L36 -410 L46 -310 L70 -300 Q74 -420 42 -500Z" fill={PS.jata} />
        {backLayer}
        {[-60, -52, 52, 60].map((hx, i) => <path key={i} d={`M${hx} -420 Q${hx + (hx < 0 ? -4 : 4)} -360 ${hx} -310`} stroke={PS.jataL} strokeWidth={2} fill="none" />)}
        {!sit && trishulArm === 'hold' && <Arm x={-50} y={-384} a1={42 + sw * 0.4} a2={-46} skin={sk} line={ln} band={PS.rud} item={<Trishul f={f} />} />}
        {!sit && trishulArm === 'raise' && <Arm x={-50} y={-384} a1={158} a2={-12} skin={sk} line={ln} band={PS.rud} item={<Trishul f={f} />} />}
        {!sit && trishulArm === 'empty' && <Arm x={-50} y={-384} a1={112} a2={-8} skin={sk} line={ln} band={PS.rud} item={<Palm skin={sk} line={ln} />} />}
        {!sit && (
          <>
            <rect x={-28} y={-150} width={22} height={130} rx={10} fill={sk} stroke={ln} strokeWidth={1.3} />
            <rect x={6} y={-150} width={22} height={130} rx={10} fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={-18} cy={-10} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={18} cy={-10} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
            {[-18, 18].map((ax) => <g key={ax}>{[-6, 0, 6].map((d) => <circle key={d} cx={ax + d} cy={-28} r={2.6} fill={PS.rud} />)}</g>)}
            <path d="M-40 -270 L40 -270 L50 -130 Q0 -112 -50 -130Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.4} />
            {stripes([[-32, -240], [-14, -200], [10, -235], [28, -190], [-36, -170], [0, -160], [34, -150], [-20, -140]])}
            <path d="M-50 -130 L-44 -116 L-36 -128 L-26 -114 L-16 -124 L-6 -112 L4 -122 L14 -112 L24 -124 L34 -114 L44 -126 L50 -130 Q0 -112 -50 -130Z" fill={PS.tiger} />
          </>
        )}
        <g transform={`translate(0,${-br})`}>
          <path d="M-54 -396 Q-62 -330 -36 -266 L36 -266 Q62 -330 54 -396 Q0 -410 -54 -396Z" fill={sk} stroke={ln} strokeWidth={1.4} />
          <path d="M-32 -352 Q-17 -340 -4 -352 M32 -352 Q17 -340 4 -352" stroke={skD} strokeWidth={1.4} fill="none" />
          <ellipse cx={0} cy={-296} rx={2} ry={3} fill={skD} />
          {[-332, -326, -320].map((yy) => <path key={yy} d={`M-24 ${yy} Q0 ${yy + 3} 24 ${yy}`} stroke={PS.ash} strokeWidth={1.6} fill="none" opacity={0.7} />)}
          <path d="M-40 -394 Q-6 -330 30 -268" stroke={PS.ash} strokeWidth={2} fill="none" />
          <rect x={-42} y={-278} width={84} height={11} rx={4} fill={PS.rud} />
          {[[-34, -396, 0, -330], [-40, -396, 0, -300]].map(([x0, y0, cx, cy], m) => (
            <g key={m}>{Array.from({ length: 15 }).map((_, i) => {
              const t = i / 14, px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * -x0;
              const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (cy + (cy - y0)) + t * t * y0;
              return <circle key={i} cx={px} cy={py} r={m ? 3.6 : 3} fill={PS.rud} stroke="#4A2010" strokeWidth={0.6} />;
            })}</g>
          ))}
        </g>
        {sit && (
          <>
            <path d="M-30 -276 Q-90 -270 -112 -232 Q-118 -212 -96 -206 Q-60 -222 -20 -230Z" fill={sk} stroke={ln} strokeWidth={1.4} />
            <path d="M30 -276 Q90 -270 112 -232 Q118 -212 96 -206 Q60 -222 20 -230Z" fill={sk} stroke={ln} strokeWidth={1.4} />
            <path d="M-44 -280 L44 -280 L58 -246 Q0 -232 -58 -246Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.2} />
            {stripes([[-34, -268], [-6, -262], [24, -268], [44, -254]], 3.4)}
            <path d="M-104 -214 Q-40 -238 34 -232 L38 -214 Q-30 -216 -98 -200Z" fill={skD} stroke={ln} strokeWidth={1.3} />
            <path d="M104 -224 Q40 -246 -34 -240 L-38 -222 Q30 -226 98 -210Z" fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={36} cy={-224} rx={14} ry={8} fill={sole} stroke={ln} strokeWidth={1.2} transform="rotate(-10,36,-224)" />
            <ellipse cx={-36} cy={-232} rx={14} ry={8} fill={sole} stroke={ln} strokeWidth={1.2} transform="rotate(10,-36,-232)" />
            {[[-96, -214], [96, -222]].map(([ax, ay], i) => <g key={i}>{[-6, 0, 6].map((d) => <circle key={d} cx={ax + d * 0.6} cy={ay + d} r={2.4} fill={PS.rud} />)}</g>)}
            {mainArms ?? <>
            <Arm x={-50} y={-384} a1={24 + sw * 0.2} a2={-6} skin={sk} line={ln} band={PS.rud} item={<Mudra skin={sk} line={ln} />} />
            <Arm x={50} y={-384} a1={-24 - sw * 0.2} a2={6} skin={sk} line={ln} band={PS.rud} item={<g transform="scale(-1,1)"><Mudra skin={sk} line={ln} /></g>} />
            </>}
          </>
        )}
        {!sit && <Arm x={50} y={-384} a1={-28 - 30 * bless + sw * 0.3} a2={-110 * bless - 20} skin={sk} line={ln} band={PS.rud} item={<Palm skin={sk} line={ln} />} />}
        <rect x={-12} y={-432} width={24} height={40} fill={neck} />
        <path d="M-22 -402 Q0 -388 22 -402 Q30 -410 26 -418" stroke={PS.snake} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-22 -402 Q-30 -410 -26 -420" stroke={PS.snakeD} strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`translate(28,${-424 + Math.sin(f / 10) * 1.5})`}>
          <ellipse rx={9} ry={6} fill={PS.snake} stroke={PS.snakeD} strokeWidth={1} />
          <circle cx={3} cy={-2} r={1.4} fill="#111" />
          <path d={`M8 1 l6 ${Math.sin(f / 2) > 0 ? 2 : -1} m-6 -2 l6 -2`} stroke="#D2352B" strokeWidth={1} />
        </g>
        <g transform={`translate(0,${-br * 0.7})`}>{behindHead}</g>
        <g transform={`translate(${Math.sin(f / 47) * 1.4},${-470 - br * 0.7}) rotate(${sw * 0.4})`}>
          <ellipse rx={34} ry={42} fill={sk} stroke={ln} strokeWidth={1.4} />
          <FaceShade />
          <ellipse cx={-34} cy={4} rx={6} ry={10} fill={skD} />
          <ellipse cx={34} cy={4} rx={6} ry={10} fill={skD} />
          <circle cx={-36} cy={18} r={6} fill="none" stroke={P.gold} strokeWidth={2.4} />
          <circle cx={36} cy={18} r={6} fill="none" stroke={P.gold} strokeWidth={2.4} />
          <path d="M-34 -14 Q-40 30 -48 70 L-38 72 Q-30 30 -28 -6Z M34 -14 Q40 30 48 70 L38 72 Q30 30 28 -6Z" fill={PS.jata} />
          <path d="M-34 -16 Q-30 -40 0 -42 Q30 -40 34 -16 Q20 -28 0 -28 Q-20 -28 -34 -16Z" fill={PS.jata} />
          <path d="M-24 -10 Q-14 -15 -5 -11 M24 -10 Q14 -15 5 -11" stroke={PS.jata} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          {[-14, 14].map((ex) => (
            <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : calm ? 0.4 : 1})`}>
              <path d="M-10 0 Q0 -8 10 0 Q0 6 -10 0Z" fill="#fff" />
              <circle cx={look * 3} cy={calm ? 2 : 0} r={4.3} fill="#1A1220" />
              <circle cx={look * 3 + 1.4} cy={-1.6} r={1.2} fill="#fff" />
              <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={calm ? 3 : 2} fill="none" />
            </g>
          ))}
          <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={skD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
          <Mouth lip="#8E4A5A" talk={talk} calm={calm} />
          {[-32, -27, -22].map((yy) => <path key={yy} d={`M-18 ${yy} Q0 ${yy - 3} 18 ${yy}`} stroke={PS.ash} strokeWidth={2} fill="none" />)}
          {thirdEye > 0 && <circle cy={-27} r={18 * thirdEye} fill="url(#fireGlow)" opacity={thirdEye} />}
          <g transform={`translate(0,-27) scale(${0.35 + 0.65 * thirdEye},1)`}>
            <path d="M0 -7 Q5 0 0 7 Q-5 0 0 -7Z" fill={thirdEye > 0.05 ? '#FFF0C0' : '#C8423A'} stroke="#8A1E16" strokeWidth={1} />
            {thirdEye > 0.05 && <circle r={2.4} fill="#E8301E" />}
          </g>
          <g transform="translate(0,-40)">
            <path d="M-26 0 Q-34 -40 -16 -74 Q0 -92 16 -74 Q34 -40 26 0Z" fill={PS.jata} />
            {[-16, -36, -56].map((yy, i) => <path key={yy} d={`M${-24 + i * 4} ${yy} Q0 ${yy - 8} ${24 - i * 4} ${yy}`} stroke={PS.jataL} strokeWidth={2.4} fill="none" />)}
            <path d="M-26 -4 Q0 -10 26 -4" stroke={PS.rud} strokeWidth={4} fill="none" strokeDasharray="4 3" />
            <path d="M-30 -58 A16 16 0 1 0 -6 -82 A12 12 0 1 1 -30 -58Z" fill="#F7F2DC" stroke="#CFC7A6" strokeWidth={1} />
            <path d="M12 -84 Q18 -100 10 -112" stroke="#8FD3F5" strokeWidth={4} fill="none" strokeLinecap="round" />
            {ganga.map((g, i) => <circle key={i} cx={10 + Math.sin(g / 10) * 6} cy={-112 - g * 0.5} r={2.2 - g / 60} fill="#BDEBFF" opacity={1 - g / 84} />)}
          </g>
        </g>
      </g>
    </g>
  );
};

/** big golden lotus seat (origin = ground under it) */
export const LotusSeat: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <ellipse cx={0} cy={-6} rx={190} ry={30} fill="url(#softGlow)" opacity={0.7} />
    {[-150, -105, -60, -15, 30, 75, 120].map((x, i) => <path key={'b' + i} transform={`translate(${x + 15},-16)`} d="M-26 0 Q-22 -40 0 -58 Q22 -40 26 0 Q0 10 -26 0Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={1.2} />)}
    {[-126, -84, -42, 0, 42, 84, 126].map((x, i) => <path key={'f' + i} transform={`translate(${x},-6)`} d="M-24 0 Q-20 -44 0 -64 Q20 -44 24 0 Q0 12 -24 0Z" fill="#F6A6C4" stroke="#B84D78" strokeWidth={1.2} />)}
    {[-126, -84, -42, 0, 42, 84, 126].map((x, i) => <path key={'v' + i} d={`M${x} -12 L${x} -50`} stroke="#E07AA2" strokeWidth={1.4} />)}
    <ellipse cx={0} cy={-58} rx={150} ry={16} fill="url(#rGold)" stroke="#9A6414" strokeWidth={1.2} opacity={0.95} />
    <ellipse cx={0} cy={-62} rx={150} ry={60} fill="url(#haloGlow)" opacity={0.25 + 0.1 * Math.sin(f / 14)} />
  </g>
);

/** floating glowing Om for meditation scenes */
export const Om: React.FC<{ x: number; y: number; f: number; k?: number; size?: number }> = ({ x, y, f, k = 1, size = 54 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 18) * 4})`} opacity={k * (0.75 + 0.25 * Math.sin(f / 12))}>
    <circle r={size * 0.9} fill="url(#softGlow)" opacity={0.6} />
    <text textAnchor="middle" dy={size * 0.35} fontFamily="Rozha" fontSize={size} fill="#FFE9A8">ॐ</text>
  </g>
);
