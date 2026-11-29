// More deities, built on one shared body rig so all characters match Vishnu/Shiv.
// Origin = feet centre (0,0); y negative upward. Head centre at (0,-466). Shoulders at (+-50,-384).
import React from 'react';
import { P, Arm, Shankh, Chakra, Gada, Padma, Trishul, Palm } from './deva';
import { Mouth, FaceShade, Sparkle, Talk, Kavach } from './royal';

export const Sword: React.FC = () => (
  <g>
    <rect x={-10} y={-4} width={20} height={6} rx={2} fill={P.gold} />
    <rect x={-3} y={0} width={6} height={16} rx={2} fill="#6B3A1A" />
    <path d="M-5 -4 L-6 -120 Q0 -136 6 -120 L5 -4Z" fill="#DDE2EA" stroke="#7D8494" strokeWidth={1.2} />
    <path d="M0 -8 L0 -122" stroke="#AEB5C2" strokeWidth={1.2} />
  </g>
);
export const Parshu: React.FC = () => (
  <g>
    <rect x={-3} y={-90} width={6} height={130} rx={3} fill="#8A5A30" />
    <path d="M3 -86 Q34 -96 40 -66 Q30 -58 3 -64Z" fill="#DDE2EA" stroke="#7D8494" strokeWidth={1.2} />
  </g>
);
export const Pasha: React.FC = () => (
  <g fill="none" stroke="#C9861A" strokeWidth={3}>
    <ellipse cy={-24} rx={14} ry={18} />
    <path d="M0 -6 Q6 10 -2 22" />
  </g>
);
export const Modak: React.FC = () => (
  <g transform="translate(0,-6)">
    <path d="M-18 0 Q0 16 18 0Z" fill={P.gold} stroke={P.goldD} strokeWidth={1.2} />
    {[-9, 0, 9].map((x, i) => <path key={i} d={`M${x - 6} ${-1 - (i === 1 ? 6 : 0)} Q${x} ${-16 - (i === 1 ? 6 : 0)} ${x + 6} ${-1 - (i === 1 ? 6 : 0)}Z`} fill="#FFF3D6" stroke="#C9A86A" strokeWidth={0.8} />)}
  </g>
);
export const Book: React.FC = () => (
  <g transform="translate(0,-10)">
    <rect x={-16} y={-12} width={32} height={22} rx={2} fill="#B5462E" stroke="#6A2414" strokeWidth={1.2} />
    <rect x={-13} y={-9} width={26} height={16} fill="#F3E3C0" />
    {[-4, 0, 4].map((y) => <line key={y} x1={-10} y1={y - 1} x2={10} y2={y - 1} stroke="#B89A6A" strokeWidth={1} />)}
  </g>
);
export const Kamandal: React.FC = () => (
  <g transform="translate(0,6)">
    <path d="M-14 0 Q-16 20 0 22 Q16 20 14 0 Q10 -8 0 -8 Q-10 -8 -14 0Z" fill="#9A6A3A" stroke="#5A3A1A" strokeWidth={1.2} />
    <path d="M-8 -6 Q0 -22 8 -6" stroke="#5A3A1A" strokeWidth={2} fill="none" />
    <path d="M14 4 L24 -4" stroke="#5A3A1A" strokeWidth={3} strokeLinecap="round" />
  </g>
);
export const JapMala: React.FC = () => (
  <g transform="translate(0,8)">{Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 10} cy={Math.sin(a) * 14} r={2.6} fill="#7A3E22" />;
  })}</g>
);
export const Bow: React.FC = () => (
  <g>
    <path d="M0 -150 Q-34 0 0 150" stroke="#7A4A1E" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M0 -150 Q-34 0 0 150" stroke={P.gold} strokeWidth={2} fill="none" strokeDasharray="10 14" />
    <line x1={0} y1={-150} x2={0} y2={150} stroke="#EDE6D6" strokeWidth={1.2} />
  </g>
);
export const Arrow: React.FC = () => (
  <g>
    <line x1={0} y1={-70} x2={0} y2={60} stroke="#7A4A1E" strokeWidth={3} />
    <path d="M-5 -66 L0 -82 L5 -66Z" fill="#C8CDD6" />
    <path d="M0 52 L-6 64 M0 52 L6 64" stroke="#D2352B" strokeWidth={2.4} />
  </g>
);
export const Flute: React.FC = () => (
  <g>
    <rect x={-4} y={-74} width={8} height={130} rx={4} fill="#9A6A3A" stroke="#5A3A1A" strokeWidth={1} />
    {[-50, -36, -22, -8].map((y) => <circle key={y} cy={y} r={1.8} fill="#3A2410" />)}
    <rect x={-5} y={-60} width={10} height={4} fill={P.gold} /><rect x={-5} y={30} width={10} height={4} fill={P.gold} />
  </g>
);
export const Coins: React.FC<{ f: number }> = ({ f }) => (
  <g>{[0, 1, 2, 3].map((i) => { const y = ((f * 2 + i * 22) % 88); return <ellipse key={i} cx={(i % 2 ? 5 : -5)} cy={14 + y} rx={5} ry={4} fill={P.gold} stroke={P.goldD} strokeWidth={0.8} opacity={1 - y / 88} />; })}</g>
);
export const Shield: React.FC = () => (
  <g><circle r={26} fill="#5A3A2A" stroke={P.goldD} strokeWidth={3} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 14} cy={Math.sin(a / 57.3) * 14} r={3} fill={P.gold} />)}<circle r={5} fill={P.gold} /></g>
);
export const Veena: React.FC = () => (
  <g transform="rotate(-62)">
    <rect x={-170} y={-5} width={240} height={10} rx={5} fill="#8A4A22" stroke="#4A2410" strokeWidth={1} />
    <circle cx={-150} cy={14} r={20} fill="#B8662E" stroke="#4A2410" strokeWidth={1.2} />
    <ellipse cx={60} cy={10} rx={36} ry={30} fill="#B8662E" stroke="#4A2410" strokeWidth={1.2} />
    <ellipse cx={60} cy={10} rx={22} ry={18} fill="#9A4E22" />
    {[-2, 1, 4].map((y) => <line key={y} x1={-170} y1={y} x2={90} y2={y} stroke="#F3E3C0" strokeWidth={0.6} />)}
    {[-120, -90, -60, -30, 0].map((x) => <rect key={x} x={x} y={-8} width={3} height={6} fill={P.gold} />)}
  </g>
);

type ArmSpec = { x: number; a1: number; a2: number; item?: React.ReactNode; front?: boolean; y?: number };
type Lower = 'dhoti' | 'saree' | 'langot' | 'short';
export type Look = {
  skin: string; skinD: string; line: string;
  lower: Lower; cloth: string; clothD: string; border?: string;
  sash?: string;
  female?: boolean; stout?: boolean;
  arms: ArmSpec[];
  head: React.ReactNode;
  back?: React.ReactNode;
  front?: React.ReactNode;
  base?: React.ReactNode;
  chest?: 'gold' | 'rudraksh' | 'armor' | 'kavach' | 'none';
};
export const Figure: React.FC<{ x: number; y: number; s?: number; f: number; look: Look; talk?: number }> = ({ x, y, s = 1, f, look: L, talk = 0 }) => {
  const br = Math.sin(f / 30) * 1.2;
  const sw = Math.sin(f / 24) * 2;
  const arm = (a: ArmSpec, i: number) => <Arm key={i} x={a.x} y={a.y ?? -384} a1={a.a1 + sw * 0.4} a2={a.a2} skin={L.skin} line={L.line} item={a.item} />;
  const shoulders = L.female ? 44 : 52;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {L.back}
      {L.arms.filter((a) => !a.front).map(arm)}
      {L.base}
      {(L.lower === 'langot' || L.lower === 'short') && (
        <>
          <rect x={-30} y={-180} width={24} height={165} rx={11} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
          <rect x={6} y={-180} width={24} height={165} rx={11} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
        </>
      )}
      <ellipse cx={-20} cy={-9} rx={17} ry={7} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
      <ellipse cx={20} cy={-9} rx={17} ry={7} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
      <rect x={-30} y={-22} width={20} height={4} rx={2} fill={P.gold} /><rect x={10} y={-22} width={20} height={4} rx={2} fill={P.gold} />
      {L.lower === 'dhoti' && (
        <>
          <path d="M-38 -270 L38 -270 L56 -36 Q0 -20 -56 -36Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-8 -266 L-14 -28 Q0 -24 12 -28 L8 -266Z" fill={L.clothD} opacity={0.5} />
          <path d="M-30 -210 Q-40 -120 -46 -50 M30 -210 Q38 -120 44 -50" stroke={L.clothD} strokeWidth={1.4} fill="none" />
          <path d="M-56 -36 Q0 -20 56 -36 L56 -30 Q0 -14 -56 -30Z" fill={L.border ?? P.gold} />
        </>
      )}
      {L.lower === 'saree' && (
        <>
          <path d="M-34 -276 L34 -276 L64 -22 Q0 -8 -64 -22Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-6 -272 L-20 -16 M6 -272 L4 -12 M14 -270 L24 -14" stroke={L.clothD} strokeWidth={1.6} fill="none" />
          <path d="M-64 -22 Q0 -8 64 -22 L64 -12 Q0 2 -64 -12Z" fill={L.border ?? P.gold} />
          {[-40, -10, 20, 48].map((bx) => <circle key={bx} cx={bx} cy={-60 - Math.abs(bx) * 0.2} r={2.2} fill={L.border ?? P.gold} />)}
        </>
      )}
      {L.lower === 'langot' && (
        <>
          <path d="M-42 -276 L42 -276 L46 -176 Q0 -156 -46 -176Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-12 -190 L-6 -120 L6 -120 L12 -190Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1} />
        </>
      )}
      {L.lower === 'short' && <path d="M-42 -276 L42 -276 L50 -160 Q0 -146 -50 -160Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />}
      <g transform={`translate(0,${-br})`}>
        {L.female ? (
          <>
            <path d="M-44 -392 Q-52 -336 -30 -272 L30 -272 Q52 -336 44 -392 Q0 -404 -44 -392Z" fill={L.skin} stroke={L.line} strokeWidth={1.4} />
            <path d="M-44 -390 Q0 -400 44 -390 L42 -338 Q0 -326 -42 -338Z" fill={L.clothD} />
            <path d="M-42 -338 Q0 -326 42 -338" stroke={L.border ?? P.gold} strokeWidth={2.4} fill="none" />
            <path d="M-46 -394 Q-4 -330 38 -276 L48 -300 Q8 -350 -30 -400Z" fill={L.sash ?? L.cloth} stroke={L.border ?? P.gold} strokeWidth={2} />
          </>
        ) : (
          <>
            <path d={`M-${shoulders} -394 Q-60 -330 -34 -264 L34 -264 Q60 -330 ${shoulders} -394 Q0 -408 -${shoulders} -394Z`} fill={L.skin} stroke={L.line} strokeWidth={1.4} />
            {L.stout && <ellipse cx={0} cy={-300} rx={58} ry={54} fill={L.skin} stroke={L.line} strokeWidth={1.4} />}
            {L.stout && <ellipse cx={0} cy={-290} rx={3} ry={4} fill={L.skinD} />}
            {!L.stout && <path d="M-30 -350 Q-16 -338 -4 -350 M30 -350 Q16 -338 4 -350" stroke={L.skinD} strokeWidth={1.4} fill="none" />}
            {L.chest === 'armor' && <path d="M-50 -392 Q0 -404 50 -392 L44 -300 Q0 -286 -44 -300Z" fill="#4A4F5A" stroke="#2A2E36" strokeWidth={1.6} />}
            {L.chest === 'armor' && [-24, 0, 24].map((ax) => <circle key={ax} cx={ax} cy={-350} r={5} fill={P.gold} />)}
            {L.chest === 'kavach' && <Kavach />}
            {L.sash && L.chest !== 'kavach' && <path d="M-48 -392 Q-10 -330 34 -270 L42 -282 Q2 -340 -36 -398Z" fill={L.sash} stroke="#0002" strokeWidth={1} />}
          </>
        )}
        <rect x={-40} y={-278} width={80} height={12} rx={4} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        {(L.chest ?? 'gold') === 'gold' && (
          <>
            <path d="M-28 -398 Q0 -364 28 -398" stroke={P.gold} strokeWidth={5} fill="none" />
            <path d="M-34 -396 Q0 -344 34 -396" stroke={P.goldD} strokeWidth={2.4} fill="none" />
            <circle cx={0} cy={-352} r={4} fill={P.red} stroke={P.goldD} strokeWidth={1} />
          </>
        )}
        {L.chest === 'rudraksh' && Array.from({ length: 15 }).map((_, i) => { const t = i / 14, px = -36 + 72 * t, py = -396 + Math.sin(t * Math.PI) * 70; return <circle key={i} cx={px} cy={py} r={3.2} fill="#7A3E22" />; })}
      </g>
      {L.arms.filter((a) => a.front).map(arm)}
      <rect x={-11} y={-430} width={22} height={36} fill={L.skinD} />
      <g transform={`translate(0,-466) rotate(${sw * 0.3})`}><Talk value={talk}>{L.head}</Talk></g>
      {L.front}
    </g>
  );
};

type FaceP = { skin: string; skinD: string; line: string; hair?: string; eyes?: 'normal' | 'calm' | 'angry' | 'big'; tilak?: 'vaishnav' | 'bindi' | 'red' | 'none' | 'tripundra'; beard?: string; mustache?: string; fangs?: boolean; lip?: string; earring?: boolean; female?: boolean; blink?: boolean; noHairTop?: boolean; laugh?: boolean };
export const Face: React.FC<FaceP & { children?: React.ReactNode }> = ({ skin, skinD, line, hair = '#1A1630', eyes = 'normal', tilak = 'none', beard, mustache, fangs, lip = '#9E3E52', earring = true, female, blink, noHairTop, laugh, children }) => (
  <g>
    <ellipse rx={female ? 32 : 34} ry={female ? 40 : 42} fill={skin} stroke={line} strokeWidth={1.4} />
    <FaceShade rx={female ? 32 : 34} ry={female ? 40 : 42} />
    <ellipse cx={-33} cy={4} rx={6} ry={10} fill={skinD} /><ellipse cx={33} cy={4} rx={6} ry={10} fill={skinD} />
    {earring && <><circle cx={-35} cy={18} r={female ? 7 : 6} fill={P.gold} stroke={P.goldD} strokeWidth={1} /><circle cx={35} cy={18} r={female ? 7 : 6} fill={P.gold} stroke={P.goldD} strokeWidth={1} /><Sparkle x={-37} y={14} r={5} phase={1} /></>}
    {!noHairTop && <path d="M-33 -16 Q-30 -38 0 -40 Q30 -38 33 -16 Q20 -26 0 -26 Q-20 -26 -33 -16Z" fill={hair} />}
    {!noHairTop && <path d="M-33 -14 Q-38 30 -44 60 L-35 62 Q-30 30 -27 -6Z M33 -14 Q38 30 44 60 L35 62 Q30 30 27 -6Z" fill={hair} />}
    <path d={eyes === 'angry' ? 'M-25 -16 L-5 -8 M25 -16 L5 -8' : 'M-24 -10 Q-14 -16 -5 -11 M24 -10 Q14 -16 5 -11'} stroke={beard && !mustache ? beard : hair} strokeWidth={eyes === 'angry' ? 3.4 : 2.4} fill="none" strokeLinecap="round" />
    {[-14, 14].map((ex) => (
      <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : laugh ? 0.3 : eyes === 'calm' ? 0.4 : 1})`}>
        <path d={eyes === 'big' ? 'M-11 0 Q0 -10 11 0 Q0 7 -11 0Z' : 'M-10 0 Q0 -8 10 0 Q0 6 -10 0Z'} fill={eyes === 'angry' ? '#FFE0C8' : '#fff'} />
        <circle cy={0} r={4.3} fill={eyes === 'angry' ? '#B01E14' : '#1A1220'} />
        <circle cx={1.4} cy={-1.6} r={1.2} fill="#fff" />
        <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={female ? 2.6 : 2} fill="none" />
        {female && <path d={`M${ex < 0 ? -11 : 11} 0 l${ex < 0 ? -4 : 4} -3`} stroke="#100c18" strokeWidth={1.6} />}
      </g>
    ))}
    <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={skinD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    {mustache && <path d="M-14 24 Q-6 20 0 24 Q6 20 14 24 Q10 30 0 26 Q-10 30 -14 24Z" fill={mustache} />}
    {beard && <path d="M-30 14 Q-32 64 0 84 Q32 64 30 14 Q20 40 0 40 Q-20 40 -30 14Z" fill={beard} stroke="#0002" strokeWidth={1} />}
    {laugh ? <g><path d="M-12 25 Q0 42 12 25 Q0 29 -12 25Z" fill="#3A0C14" stroke={lip} strokeWidth={2} strokeLinejoin="round" /><path d="M-10 26 Q0 29 10 26 L9 29 Q0 31 -9 29Z" fill="#F6F0E6" /></g>
      : <Mouth lip={beard ? '#5A2A28' : lip} w={beard ? 6 : 8} calm={eyes === 'calm' && !beard} />}
    {fangs && <path d="M-9 30 L-6 40 L-3 30Z M9 30 L6 40 L3 30Z" fill="#fff" stroke="#888" strokeWidth={0.6} />}
    {tilak === 'vaishnav' && <><path d="M-7 -36 L-4 -16 L4 -16 L7 -36" stroke="#FFF6E0" strokeWidth={2.6} fill="none" /><rect x={-1.2} y={-34} width={2.4} height={16} fill={P.red} /></>}
    {tilak === 'bindi' && <><circle cy={-18} r={3.6} fill={P.red} /><path d="M0 -40 L0 -30" stroke={P.red} strokeWidth={2.4} /></>}
    {tilak === 'red' && <path d="M0 -36 L0 -16" stroke={P.red} strokeWidth={3.4} strokeLinecap="round" />}
    {tilak === 'tripundra' && [-32, -27, -22].map((yy) => <path key={yy} d={`M-18 ${yy} Q0 ${yy - 3} 18 ${yy}`} stroke="#F4F1EA" strokeWidth={2} fill="none" />)}
    {children}
  </g>
);
export const Mukut: React.FC<{ y?: number; w?: number; h?: number }> = ({ y = -32, w = 38, h = 44 }) => (
  <g transform={`translate(0,${y})`}>
    <path d={`M${-w} 0 L${-w + 4} ${-h * 0.55} L${-w * 0.5} ${-h * 0.35} L0 ${-h} L${w * 0.5} ${-h * 0.35} L${w - 4} ${-h * 0.55} L${w} 0Z`} fill={P.gold} stroke={P.goldD} strokeWidth={1.4} />
    <rect x={-w} y={-6} width={w * 2} height={8} rx={3} fill={P.goldD} />
    {[-w * 0.55, 0, w * 0.55].map((cx, i) => <circle key={i} cx={cx} cy={-h * (i === 1 ? 0.55 : 0.25)} r={i === 1 ? 4.5 : 3.2} fill={i === 1 ? P.red : P.green} stroke={P.goldD} strokeWidth={0.8} />)}
    {[-24, -12, 0, 12, 24].map((cx) => <circle key={cx} cx={cx} cy={-2} r={2.2} fill={P.pearl} />)}
    <Sparkle x={0} y={-h} r={8} /><Sparkle x={-w * 0.55} y={-h * 0.3} r={5} phase={3} />
  </g>
);
export const DeviCrown: React.FC<{ tall?: number }> = ({ tall = 1 }) => (
  <g transform="translate(0,-30)">
    <path d={`M-36 0 Q-40 ${-40 * tall} -14 ${-62 * tall} Q0 ${-80 * tall} 14 ${-62 * tall} Q40 ${-40 * tall} 36 0Z`} fill={P.gold} stroke={P.goldD} strokeWidth={1.4} />
    <path d={`M-24 -8 Q-26 ${-36 * tall} 0 ${-56 * tall} Q26 ${-36 * tall} 24 -8`} fill="none" stroke={P.goldD} strokeWidth={2} />
    <circle cy={-30 * tall} r={6} fill={P.red} stroke={P.goldD} strokeWidth={1} />
    {[-18, 18].map((cx) => <circle key={cx} cx={cx} cy={-18 * tall} r={3.4} fill={P.green} />)}
    <circle cy={-74 * tall} r={4} fill={P.goldL} stroke={P.goldD} strokeWidth={1} />
    <Sparkle x={0} y={-74 * tall} r={8} /><Sparkle x={-18} y={-30 * tall} r={5} phase={2} />
    <rect x={-36} y={-6} width={72} height={8} rx={3} fill={P.goldD} />
    {[-24, -12, 0, 12, 24].map((cx) => <circle key={cx} cx={cx} cy={-2} r={2.2} fill={P.pearl} />)}
  </g>
);
export const PeacockFeather: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(14,-70) rotate(${18 + Math.sin(f / 20) * 4})`}>
    <path d="M0 0 L0 -70" stroke="#3E7A3A" strokeWidth={1.6} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${-8 - i * 6} l${i % 2 ? 9 : -9} -6`} stroke="#3FA65F" strokeWidth={1.4} />)}
    <ellipse cy={-74} rx={13} ry={17} fill="#2E9E5B" />
    <ellipse cy={-72} rx={9} ry={12} fill={P.gold} />
    <ellipse cy={-71} rx={6} ry={8} fill="#1F8FB8" />
    <ellipse cy={-70} rx={3.4} ry={4.6} fill="#1A2A66" />
  </g>
);
const LongHair: React.FC<{ c: string; w?: number; to?: number }> = ({ c, w = 62, to = -300 }) => (
  <path d={`M-40 -490 Q-${w + 8} -420 -${w} ${to} L-38 ${to - 10} L-30 -400 L30 -400 L38 ${to - 10} L${w} ${to} Q${w + 8} -420 40 -490Z`} fill={c} />
);

/** tapered tube along a polyline: returns a closed path (width w0 at start -> w1 at end) */
const taper = (pts: number[][], w0: number, w1: number) => {
  const n = pts.length, L: string[] = [], R: string[] = [];
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(n - 1, i + 1)];
    const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
    L.push(`${(x - (dy / d) * w).toFixed(1)} ${(y + (dx / d) * w).toFixed(1)}`);
    R.push(`${(x + (dy / d) * w).toFixed(1)} ${(y - (dx / d) * w).toFixed(1)}`);
  });
  return `M${L.join(' L')} L${R.reverse().join(' L')}Z`;
};

const vSk = { skin: '#3E5DB0', skinD: '#2F4A94', line: '#1A2A5E' };
export const KRISHNA = (f: number): Look => ({
  ...vSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#E8473B',
  back: <LongHair c="#1A1630" />,
  arms: [
    { x: -50, a1: -76, a2: -64, front: true },
    { x: 50, a1: -42, a2: -133, front: true },
  ],
  head: <Face {...vSk} tilak="vaishnav" lip="#B04A5A"><Mukut y={-30} w={32} h={34} /><PeacockFeather f={f} /></Face>,
  front: <g transform="translate(70,-410) rotate(-66)"><Flute /></g>,
});
const rSk = { skin: '#4F86B8', skinD: '#3D6E9E', line: '#1E3A5E' };
export const RAM: Look = {
  ...rSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#E8762B',
  back: <><LongHair c="#1A1630" /><g transform="translate(40,-330) rotate(18)"><rect x={-10} y={-70} width={20} height={90} rx={6} fill="#8A5A30" />{[-6, 0, 6].map((x) => <g key={x} transform={`translate(${x},-74)`}><path d="M-3 0 L0 -12 L3 0Z" fill="#C8CDD6" /></g>)}</g></>,
  arms: [
    { x: -50, a1: 30, a2: -10, front: true, item: <Bow /> },
    { x: 50, a1: -20, a2: 10, front: true, item: <Arrow /> },
  ],
  head: <Face {...rSk} tilak="red"><Mukut y={-30} w={34} h={58} /></Face>,
};
const gSk = { skin: '#E9A27A', skinD: '#D0845A', line: '#7A4228' };
export const GANESH = (f: number): Look => {
  const flap = Math.sin(f / 8) * 6;
  return {
    ...gSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#D2352B', stout: true,
    base: <g transform="translate(70,-6)"><ellipse rx={22} ry={12} fill="#8A8F9A" /><circle cx={20} cy={-6} r={9} fill="#8A8F9A" /><circle cx={22} cy={-14} r={4} fill="#B8BCC6" /><circle cx={26} cy={-6} r={1.6} fill="#111" /><path d="M-22 0 Q-34 4 -38 -6" stroke="#8A8F9A" strokeWidth={2} fill="none" /></g>,
    arms: [
      { x: -50, a1: 130, a2: 40, item: <Parshu /> },
      { x: 50, a1: -130, a2: -40, item: <Pasha /> },
      { x: -56, a1: 30, a2: 100, front: true, item: <Palm skin={gSk.skin} line={gSk.line} /> },
      { x: 56, a1: -30, a2: 60, front: true, item: <Modak /> },
    ],
    head: (
      <g>
        <ellipse cx={-52} cy={0} rx={30 + flap * 0.3} ry={44} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} transform={`rotate(${-10 - flap},-30,0)`} />
        <ellipse cx={52} cy={0} rx={30 + flap * 0.3} ry={44} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} transform={`rotate(${10 + flap},30,0)`} />
        <ellipse cx={-50} cy={2} rx={18} ry={30} fill="#F2B89A" transform={`rotate(${-10 - flap},-30,0)`} />
        <ellipse cx={50} cy={2} rx={18} ry={30} fill="#F2B89A" transform={`rotate(${10 + flap},30,0)`} />
        <ellipse cy={-6} rx={36} ry={40} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} />
        {(() => {
          const sway = Math.sin(f / 14) * 3;
          const c = [[0, 4], [1, 24], [3, 44], [7, 62], [14, 78], [24 + sway * 0.3, 90], [36 + sway * 0.6, 96], [47 + sway, 93], [54 + sway, 82], [53 + sway, 71], [47 + sway, 66]];
          return (
            <g>
              <path d="M-22 22 Q-30 28 -30 34" stroke="#FFF8E8" strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d="M-8 30 Q-2 38 6 32" stroke={gSk.line} strokeWidth={1.6} fill="#B5545A" />
              <path d={taper(c, 30, 8)} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} strokeLinejoin="round" />
              {c.slice(1, 7).map(([x, y], i) => <path key={i} d={`M${x - 9 + i} ${y - 1} Q${x} ${y + 3} ${x + 9 - i} ${y - 1}`} stroke={gSk.skinD} strokeWidth={1.2} fill="none" transform={`rotate(${i * 9},${x},${y})`} />)}
              <circle cx={50 + sway} cy={68} r={1.8} fill={gSk.skinD} />
              <path d="M16 20 Q32 28 30 46" stroke="#FFF8E8" strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d="M16 20 Q32 28 30 46" stroke="#D8CDB8" strokeWidth={1} fill="none" />
            </g>
          );
        })()}
        {[-15, 15].map((ex) => <g key={ex} transform={`translate(${ex},2)`}><path d="M-8 0 Q0 -6 8 0 Q0 5 -8 0Z" fill="#fff" /><circle r={3.6} fill="#1A1220" /><path d="M-9 0 Q0 -7 9 0" stroke="#100c18" strokeWidth={1.8} fill="none" /></g>)}
        {[-28, -23, -18].map((yy) => <path key={yy} d={`M-16 ${yy} Q0 ${yy - 3} 16 ${yy}`} stroke={P.red} strokeWidth={2} fill="none" />)}
        <circle cy={-14} r={3} fill={P.red} />
        <Mukut y={-38} w={30} h={40} />
      </g>
    ),
  };
};
const hSk = { skin: '#E07A34', skinD: '#C2622A', line: '#6A3214' };
export const HANUMAN = (f: number): Look => ({
  ...hSk, lower: 'langot', cloth: '#D2352B', clothD: '#A82525', chest: 'gold',
  back: <path d={`M30 -250 Q120 -260 110 -380 Q104 -470 ${150 + Math.sin(f / 12) * 6} -520`} stroke={hSk.skin} strokeWidth={11} fill="none" strokeLinecap="round" />,
  arms: [
    { x: -50, a1: 40, a2: -110, front: true, item: <Palm skin={hSk.skin} line={hSk.line} /> },
    { x: 50, a1: -160, a2: 0, item: <g transform="rotate(180)"><Gada /></g> },
  ],
  head: (
    <g>
      <ellipse rx={36} ry={42} fill={hSk.skin} stroke={hSk.line} strokeWidth={1.4} />
      <ellipse cx={-38} cy={0} rx={9} ry={12} fill={hSk.skinD} /><ellipse cx={38} cy={0} rx={9} ry={12} fill={hSk.skinD} />
      <circle cx={-40} cy={14} r={6} fill={P.gold} /><circle cx={40} cy={14} r={6} fill={P.gold} />
      <ellipse cy={18} rx={24} ry={20} fill="#F6C690" stroke={hSk.line} strokeWidth={1} />
      <path d="M-26 -12 Q-14 -20 -4 -12 M26 -12 Q14 -20 4 -12" stroke="#5A2A10" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {[-13, 13].map((ex) => <g key={ex} transform={`translate(${ex},-3)`}><ellipse rx={8} ry={6} fill="#fff" /><circle r={4} fill="#1A1220" /><circle cx={1.2} cy={-1.4} r={1.1} fill="#fff" /></g>)}
      <ellipse cy={10} rx={6} ry={3} fill="#5A2A10" />
      <path d="M-12 24 Q0 32 12 24" stroke="#5A2A10" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M0 -36 L0 -18" stroke="#FF7A1A" strokeWidth={5} strokeLinecap="round" />
      <Mukut y={-34} w={30} h={38} />
    </g>
  ),
});
const fSk = { skin: '#F2C8A2', skinD: '#DFAE86', line: '#8A5A3A' };
export const PARVATI: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#D2352B', clothD: '#A82525', sash: '#D2352B', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  arms: [
    { x: -44, a1: 24, a2: -70, front: true, item: <Padma /> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown /></Face>,
};
export const DURGA: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#C8202A', clothD: '#961820', sash: '#C8202A', border: P.gold,
  back: <><circle cy={-470} r={110} fill="url(#haloGlow)" /><LongHair c="#1A1630" w={64} to={-240} /></>,
  arms: [
    { x: -44, a1: 150, a2: 10, item: <Trishul damru={false} /> },
    { x: 44, a1: -150, a2: -10, item: <Chakra spin={0} glow={0.5} /> },
    { x: -44, a1: 110, a2: 20, item: <Sword /> },
    { x: 44, a1: -110, a2: -20, item: <Shankh /> },
    { x: -44, a1: 75, a2: 10, item: <Bow /> },
    { x: 44, a1: -75, a2: -10, item: <Gada /> },
    { x: -44, a1: 24, a2: -70, front: true, item: <Padma /> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female eyes="big" tilak="red" lip="#C0303A"><DeviCrown tall={1.35} /></Face>,
};
export const LAKSHMI = (f: number): Look => ({
  ...fSk, female: true, lower: 'saree', cloth: '#E8578E', clothD: '#C23C72', sash: '#E8578E', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  base: <g transform="translate(0,4)">{[-60, -36, -12, 12, 36, 60].map((x, i) => <path key={i} transform={`translate(${x},0) rotate(${x / 3})`} d="M0 0 C-12 -10 -10 -30 0 -38 C10 -30 12 -10 0 0Z" fill={i % 2 ? '#F7A1BF' : '#EE7FA6'} stroke="#B84D78" strokeWidth={1} />)}</g>,
  arms: [
    { x: -44, a1: 140, a2: 30, item: <Padma s={1.3} /> },
    { x: 44, a1: -140, a2: -30, item: <Padma s={1.3} /> },
    { x: -44, a1: 24, a2: -80, front: true, item: <g><Palm skin={fSk.skin} line={fSk.line} /><Coins f={f} /></g> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown tall={1.15} /></Face>,
});
export const SARASWATI: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#F7F4EC', clothD: '#D9D2C0', sash: '#F7F4EC', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  arms: [
    { x: -44, a1: 140, a2: 30, item: <Book /> },
    { x: 44, a1: -140, a2: -30, item: <JapMala /> },
    { x: -44, a1: 30, a2: -40, front: true },
    { x: 44, a1: -10, a2: -60, front: true },
  ],
  front: <g transform="translate(0,-300)"><Veena /></g>,
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown tall={0.8} /><circle cx={-24} cy={-30} r={6} fill="#fff" /></Face>,
};
const bSk = { skin: '#F0B98A', skinD: '#D89C6C', line: '#7A4A28' };
const brahmaHead = <Face {...bSk} tilak="red" beard="#F2EEE6" mustache="#F2EEE6" hair="#E8E2D6"><Mukut y={-32} w={30} h={40} /></Face>;
export const BRAHMA: Look = {
  ...bSk, lower: 'dhoti', cloth: '#E0622B', clothD: '#B84A1E', sash: '#F4C63A',
  back: <><g transform="translate(-46,-470) scale(0.82)">{brahmaHead}</g><g transform="translate(46,-470) scale(0.82)">{brahmaHead}</g></>,
  arms: [
    { x: -50, a1: 130, a2: 40, item: <JapMala /> },
    { x: 50, a1: -130, a2: -40, item: <Book /> },
    { x: -50, a1: 24, a2: -60, front: true, item: <Kamandal /> },
    { x: 50, a1: -24, a2: -90, front: true, item: <Padma /> },
  ],
  head: brahmaHead,
};
export const RISHI: Look = {
  ...bSk, lower: 'dhoti', cloth: '#E8962E', clothD: '#C2741A', sash: '#E8962E', chest: 'rudraksh',
  arms: [
    { x: -50, a1: 24, a2: -60, front: true, item: <Kamandal /> },
    { x: 50, a1: -24, a2: -90, front: true, item: <JapMala /> },
  ],
  head: (
    <Face {...bSk} tilak="tripundra" beard="#F2EEE6" mustache="#F2EEE6" hair="#E8E2D6" earring={false}>
      <path d="M-20 -34 Q-24 -64 0 -72 Q24 -64 20 -34Z" fill="#E8E2D6" stroke="#B8B0A0" strokeWidth={1} />
      <path d="M-20 -40 Q0 -46 20 -40" stroke="#7A3E22" strokeWidth={3} fill="none" />
    </Face>
  ),
};
const aSk = { skin: '#4E5E3E', skinD: '#3A4830', line: '#1E2618' };
export const ASUR = (f: number): Look => ({
  ...aSk, lower: 'short', cloth: '#7A1A14', clothD: '#4A0E0A', chest: 'armor',
  back: <g transform="translate(0,-500)">{Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`rotate(${-60 + i * 15})`} d={`M-8 0 Q0 ${-50 - Math.sin(f / 4 + i) * 8} 8 0Z`} fill={i % 2 ? '#E8401E' : '#FF8A1E'} />)}</g>,
  arms: [
    { x: -52, a1: 150, a2: 20, item: <Sword /> },
    { x: 52, a1: -40, a2: -60, front: true, item: <Shield /> },
  ],
  head: (
    <Face {...aSk} hair="#2A1A10" eyes="angry" fangs mustache="#1A1008" lip="#5A1A1A">
      <path d="M-28 -30 Q-56 -50 -50 -86 Q-40 -56 -20 -40Z M28 -30 Q56 -50 50 -86 Q40 -56 20 -40Z" fill="#EDE2C8" stroke="#8A7A5A" strokeWidth={1.2} />
    </Face>
  ),
});
