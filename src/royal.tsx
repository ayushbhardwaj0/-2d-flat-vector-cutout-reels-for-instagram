// Royal style: glossy "oil-paint" gold, jewelled crowns, softly shaded skin, dark maroon night palettes.
// Same rig idea as the kit: origin = feet centre (0,0), y up negative. Design space 540x960.
import React from 'react';

export const R = {
  goldHi: '#FFF4C2', gold: '#F0C252', goldM: '#D49A2C', goldD: '#9A6414', goldE: '#5E3A08',
  ruby: '#D3162A', emerald: '#1E9A52', pearl: '#FFF8EA',
  skin: '#8C5A3A', skinD: '#653D25', skinL: '#AE7650', line: '#3E2213',
  crimson: '#A8223C', crimsonD: '#6E1024', purple: '#5E2A8C', purpleD: '#381560',
  sashG: '#1F8048', white: '#F3EFE6',
};

/** put once per scene (after <Defs/>) */
export const RDefs: React.FC = () => (
  <defs>
    <linearGradient id="rGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={R.goldHi} /><stop offset="0.22" stopColor={R.gold} /><stop offset="0.6" stopColor={R.goldM} /><stop offset="1" stopColor={R.goldD} />
    </linearGradient>
    <linearGradient id="rGoldH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor={R.goldD} /><stop offset="0.3" stopColor={R.gold} /><stop offset="0.45" stopColor={R.goldHi} /><stop offset="0.62" stopColor={R.gold} /><stop offset="1" stopColor={R.goldD} />
    </linearGradient>
    <radialGradient id="rDome" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stopColor={R.goldHi} /><stop offset="0.25" stopColor={R.gold} /><stop offset="0.7" stopColor={R.goldM} /><stop offset="1" stopColor={R.goldD} />
    </radialGradient>
    <radialGradient id="rRuby" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#FF9C94" /><stop offset="0.35" stopColor={R.ruby} /><stop offset="1" stopColor="#5C0410" /></radialGradient>
    <radialGradient id="rEmerald" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#9CF2BE" /><stop offset="0.35" stopColor={R.emerald} /><stop offset="1" stopColor="#063A1C" /></radialGradient>
    <radialGradient id="rPearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor={R.pearl} /><stop offset="1" stopColor="#C9B89A" /></radialGradient>
    <radialGradient id="rSkin" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor={R.skinL} /><stop offset="0.55" stopColor={R.skin} /><stop offset="1" stopColor={R.skinD} /></radialGradient>
    <linearGradient id="rSkinArm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.skinD} /><stop offset="0.4" stopColor={R.skinL} /><stop offset="1" stopColor={R.skinD} /></linearGradient>
    <linearGradient id="rCrimson" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.crimsonD} /><stop offset="0.35" stopColor={R.crimson} /><stop offset="0.55" stopColor="#C23A52" /><stop offset="1" stopColor={R.crimsonD} /></linearGradient>
    <linearGradient id="rPurple" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.purpleD} /><stop offset="0.4" stopColor={R.purple} /><stop offset="0.6" stopColor="#7440A6" /><stop offset="1" stopColor={R.purpleD} /></linearGradient>
    <linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C0610" /><stop offset="0.55" stopColor="#2E0C1C" /><stop offset="1" stopColor="#40122A" /></linearGradient>
    <linearGradient id="rGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A1630" /><stop offset="1" stopColor="#24081A" /></linearGradient>
    <radialGradient id="rMoon" cx="0.4" cy="0.38" r="0.7"><stop offset="0" stopColor="#FFE3C4" /><stop offset="1" stopColor="#F0B88C" /></radialGradient>
    <radialGradient id="rBokeh"><stop offset="0" stopColor="#FFB060" stopOpacity="0.9" /><stop offset="1" stopColor="#FF7A30" stopOpacity="0" /></radialGradient>
  </defs>
);

export const Gem: React.FC<{ x?: number; y?: number; r: number; c?: 'ruby' | 'emerald' }> = ({ x = 0, y = 0, r, c = 'ruby' }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r + 1.6} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.6} />
    <circle r={r} fill={c === 'ruby' ? 'url(#rRuby)' : 'url(#rEmerald)'} />
    <ellipse cx={-r * 0.35} cy={-r * 0.38} rx={r * 0.32} ry={r * 0.22} fill="#fff" opacity={0.85} />
  </g>
);
export const Pearl: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 2 }) => <circle cx={x} cy={y} r={r} fill="url(#rPearl)" />;

/** Dome crown with a pointed finial: glossy gold, jewelled panel, pearl + ruby band. */
export const RoyalMukut: React.FC<{ y?: number; w?: number; h?: number }> = ({ y = -30, w = 38, h = 46 }) => {
  const band = 9;
  return (
    <g transform={`translate(0,${y})`}>
      {/* finial */}
      <path d={`M-7 ${-h + 2} L0 ${-h - 30} L7 ${-h + 2}Z`} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.9} />
      <circle cy={-h - 32} r={3.6} fill="url(#rDome)" stroke={R.goldE} strokeWidth={0.6} />
      <Gem y={-h - 12} r={2.6} />
      {/* dome */}
      <path d={`M${-w} ${-band} Q${-w - 2} ${-h * 0.75} ${-w * 0.4} ${-h} Q0 ${-h - 8} ${w * 0.4} ${-h} Q${w + 2} ${-h * 0.75} ${w} ${-band}Z`} fill="url(#rDome)" stroke={R.goldE} strokeWidth={1.1} />
      {/* front arched panel */}
      <path d={`M${-w * 0.62} ${-band} L0 ${-h - 4} L${w * 0.62} ${-band}`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={1} />
      <path d={`M${-w * 0.42} ${-band - 2} L0 ${-h + 10} L${w * 0.42} ${-band - 2}`} fill="none" stroke={R.goldD} strokeWidth={1} />
      {/* pearl edge along the panel */}
      {Array.from({ length: 7 }, (_, i) => { const k = (i + 1) / 8; return <React.Fragment key={i}><Pearl x={-w * 0.62 * (1 - k)} y={-band - (h - band + 4) * k} r={1.4} /><Pearl x={w * 0.62 * (1 - k)} y={-band - (h - band + 4) * k} r={1.4} /></React.Fragment>; })}
      {/* side flares */}
      <path d={`M${-w} ${-band} Q${-w - 10} ${-h * 0.45} ${-w - 4} ${-h * 0.62} Q${-w + 6} ${-h * 0.4} ${-w + 8} ${-band}Z`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.8} />
      <path d={`M${w} ${-band} Q${w + 10} ${-h * 0.45} ${w + 4} ${-h * 0.62} Q${w - 6} ${-h * 0.4} ${w - 8} ${-band}Z`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.8} />
      <Gem y={-h * 0.42} r={5.2} />
      <Gem y={-h * 0.72} r={2.6} c="emerald" />
      <Gem x={-w * 0.78} y={-h * 0.32} r={2.4} /><Gem x={w * 0.78} y={-h * 0.32} r={2.4} />
      {/* gloss streak: the oil-paint shine */}
      <path d={`M${-w * 0.78} ${-h * 0.35} Q${-w * 0.7} ${-h * 0.82} ${-w * 0.25} ${-h * 0.95}`} stroke="#FFFBE6" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* band */}
      <rect x={-w - 2} y={-band - 1} width={w * 2 + 4} height={band + 3} rx={3} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1} />
      {Array.from({ length: 9 }, (_, i) => { const cx = -w + 4 + i * ((w * 2 - 8) / 8); return i % 2 ? <Pearl key={i} x={cx} y={-band / 2 + 0.5} r={2.3} /> : <Gem key={i} x={cx} y={-band / 2 + 0.5} r={i === 4 ? 3 : 2} c={i === 4 ? 'ruby' : 'ruby'} />; })}
    </g>
  );
};

export const RoyalFace: React.FC<{ blink?: boolean; angry?: boolean; beard?: boolean; look?: number }> = ({ blink, angry, beard, look = 0 }) => (
  <g>
    <path d="M-15 30 L-14 60 L14 60 L15 30Z" fill={R.skinD} />
    <ellipse cx={-31} cy={4} rx={5.5} ry={10} fill={R.skinD} /><ellipse cx={31} cy={4} rx={5.5} ry={10} fill={R.skinD} />
    <path d="M-30 -18 Q-32 22 -14 40 Q0 48 14 40 Q32 22 30 -18 Q28 -40 0 -42 Q-28 -40 -30 -18Z" fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
    <path d="M-30 -20 Q0 -30 30 -20 L30 -26 Q0 -36 -30 -26Z" fill="#1A0E0A" />
    {/* earrings: gold hoops */}
    {[-31, 31].map((ex) => <circle key={ex} cx={ex} cy={18} r={6} fill="none" stroke="url(#rGoldH)" strokeWidth={3} />)}
    {/* tilak: white lines + red dot */}
    {[-21, -17, -13].map((yy) => <path key={yy} d={`M-14 ${yy} Q0 ${yy - 2} 14 ${yy}`} stroke={R.white} strokeWidth={1.6} fill="none" />)}
    <circle cy={-8} r={2.4} fill={R.ruby} />
    {/* brows + eyes */}
    <path d={angry ? 'M-22 -10 L-6 -4 M22 -10 L6 -4' : 'M-22 -6 Q-13 -11 -5 -6 M22 -6 Q13 -11 5 -6'} stroke="#1A0E0A" strokeWidth={angry ? 3 : 2.4} fill="none" strokeLinecap="round" />
    {[-13, 13].map((ex) => (
      <g key={ex} transform={`translate(${ex},3) scale(1,${blink ? 0.08 : 1})`}>
        <path d="M-8 0 Q0 -6 8 0 Q0 5 -8 0Z" fill="#F7EEDF" />
        <circle cx={look * 2.5} r={3.2} fill="#2A140A" />
        <circle cx={look * 2.5 + 1} cy={-1.1} r={0.9} fill="#fff" />
        <path d="M-9 0 Q0 -7 9 0" stroke="#120806" strokeWidth={1.8} fill="none" />
      </g>
    ))}
    <path d="M0 6 Q-3 16 -4 18 Q0 20 4 18" stroke={R.skinD} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    {/* curled mustache */}
    <path d="M-2 24 Q-10 20 -18 24 Q-22 26 -22 21 Q-12 28 -2 26Z M2 24 Q10 20 18 24 Q22 26 22 21 Q12 28 2 26Z" fill="#140A06" />
    {beard ? <path d="M-24 18 Q-24 50 0 58 Q24 50 24 18 Q18 34 0 34 Q-18 34 -24 18Z" fill="#140A06" /> : <path d="M-6 31 Q0 34 6 31" stroke="#5A2A20" strokeWidth={2} fill="none" strokeLinecap="round" />}
    {/* soft cheek light */}
    <ellipse cx={-14} cy={-22} rx={9} ry={4} fill="#fff" opacity={0.08} />
  </g>
);

/** Rigged arm, drawn as ONE smooth continuous limb (no broken joints).
 *  a1 = shoulder angle (0 = hanging straight down, + = toward screen-left), a2 = elbow bend relative to a1.
 *  Elbow bend is limited to +-MAX_BEND so arms always read straight and natural, never zig-zag. */
export const MAX_BEND = 28;
export const RArm: React.FC<{ x: number; y: number; a1: number; a2: number; item?: React.ReactNode; fist?: boolean; bendLimit?: number }> = ({ x, y, a1, a2, item, fist, bendLimit = MAX_BEND }) => {
  const L1 = 86, L2 = 82;
  const b = Math.max(-bendLimit, Math.min(bendLimit, a2));
  const r1 = (a1 * Math.PI) / 180, r2 = ((a1 + b) * Math.PI) / 180;
  const E = [-Math.sin(r1) * L1, Math.cos(r1) * L1];
  const W = [E[0] - Math.sin(r2) * L2, E[1] + Math.cos(r2) * L2];
  const at = (t: number, A: number[], B: number[]) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  const band = (pt: number[], ang: number, w: number, h: number, k: React.Key) => (
    <rect key={k} x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.5} transform={`translate(${pt[0]},${pt[1]}) rotate(${ang})`} />
  );
  const up = at(0.32, [0, 0], E), wr1 = at(0.8, E, W), wr2 = at(0.88, E, W);
  return (
    <g transform={`translate(${x},${y})`}>
      {/* outline, then skin, then a soft highlight: same path so shoulder-elbow-wrist stay joined */}
      <path d={`M0 0 L${E[0]} ${E[1]} L${W[0]} ${W[1]}`} stroke={R.line} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M0 0 L${E[0]} ${E[1]}`} stroke={R.skin} strokeWidth={22.4} strokeLinecap="round" fill="none" />
      <path d={`M${E[0]} ${E[1]} L${W[0]} ${W[1]}`} stroke={R.skin} strokeWidth={19} strokeLinecap="round" fill="none" />
      <circle cx={E[0]} cy={E[1]} r={10.4} fill={R.skin} />
      <path d={`M${-Math.cos(r1) * 5} ${-Math.sin(r1) * 5} L${E[0] - Math.cos(r1) * 5} ${E[1] - Math.sin(r1) * 5}`} stroke={R.skinL} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d={`M${E[0] - Math.cos(r2) * 4} ${E[1] - Math.sin(r2) * 4} L${W[0] - Math.cos(r2) * 4} ${W[1] - Math.sin(r2) * 4}`} stroke={R.skinL} strokeWidth={4} strokeLinecap="round" opacity={0.4} />
      {/* armlet with gem, bracelets */}
      {band(up, a1, 25, 6, 'u')}
      <g transform={`translate(${up[0]},${up[1]}) rotate(${a1})`}><path d="M-5 -3 L0 -10 L5 -3Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.5} /><Gem y={-5.5} r={1.8} c="emerald" /></g>
      {band(wr1, a1 + b, 21, 4.4, 'w1')}{band(wr2, a1 + b, 21, 3.4, 'w2')}
      {/* hand: follows the forearm direction */}
      <g transform={`translate(${W[0]},${W[1]}) rotate(${a1 + b})`}>
        <g transform="translate(0,6)">{item}</g>
        {fist
          ? <g><ellipse cy={6} rx={10} ry={11} fill={R.skin} stroke={R.line} strokeWidth={0.8} /><path d="M-7 2 Q0 5 7 2 M-7 8 Q0 11 7 8" stroke={R.skinD} strokeWidth={1} fill="none" /></g>
          : <g><path d="M-9 -2 Q-10 12 -7 22 Q0 27 7 22 Q10 12 9 -2Z" fill={R.skin} stroke={R.line} strokeWidth={0.8} />
              <path d="M-4 14 L-4 23 M0 15 L0 25 M4 14 L4 23" stroke={R.skinD} strokeWidth={1} strokeLinecap="round" />
              <path d="M8 2 Q14 8 12 14" stroke={R.skin} strokeWidth={5} strokeLinecap="round" fill="none" /></g>}
      </g>
      {/* round shoulder cap hides the join with the torso */}
      <circle r={13} fill="url(#rSkin)" />
    </g>
  );
};

export const RSword: React.FC = () => (
  <g transform="translate(0,-2)">
    <path d="M-3 -6 L-3 -150 L0 -162 L3 -150 L3 -6Z" fill="#DCE2EA" stroke="#7A8698" strokeWidth={0.8} />
    <path d="M0 -10 L0 -150" stroke="#fff" strokeWidth={0.9} opacity={0.7} />
    <path d="M-16 -8 Q0 -14 16 -8 L16 -4 Q0 -9 -16 -4Z" fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.6} />
    <Gem y={-8} r={2.4} />
  </g>
);

type KingP = { x: number; y: number; s?: number; f: number; blink?: boolean; angry?: boolean; beard?: boolean; dhoti?: 'crimson' | 'purple'; sash?: string; armL?: [number, number]; armR?: [number, number]; itemR?: React.ReactNode; itemL?: React.ReactNode; heads?: number; look?: number };

/** Royal king figure (Ravan with heads=10, any king/asur-raja with heads=1). Arms default to hands-on-hips. */
export const RoyalKing: React.FC<KingP> = ({ x, y, s = 1, f, blink, angry, beard, dhoti = 'crimson', sash = R.sashG, armL = [7, -4], armR = [-7, 4], itemR, itemL, heads = 1, look = 0 }) => {
  const breathe = Math.sin(f / 22) * 1.5;
  const sway = Math.sin(f / 37) * 1.2;
  const headY = -482;
  const extra = Math.max(0, heads - 1);
  const side = Array.from({ length: extra }, (_, i) => { const n = Math.floor(i / 2) + 1; const dir = i % 2 ? 1 : -1; return { n, dir }; }).sort((a, b) => b.n - a.n);
  const head = (key: React.Key, dx: number, sc: number) => (
    <g key={key} transform={`translate(${dx},${headY + breathe * 0.5}) scale(${sc})`}>
      <RoyalFace blink={blink} angry={angry} beard={beard} look={look} />
      <RoyalMukut y={-28} w={34} h={42} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${sway})`}>
      {/* back arm (screen-right, viewer) */}
      <RArm x={60} y={-400 + breathe} a1={armR[0]} a2={armR[1]} item={itemR} fist={!!itemR} />
      {/* dhoti */}
      <path d="M-64 -230 L64 -230 Q74 -110 70 0 L-70 0 Q-74 -110 -64 -230Z" fill={`url(#r${dhoti === 'crimson' ? 'Crimson' : 'Purple'})`} />
      {[-38, -14, 10, 34].map((xx) => <path key={xx} d={`M${xx} -220 Q${xx + 3} -110 ${xx - 2} -4`} stroke="#000" strokeOpacity={0.14} strokeWidth={2} fill="none" />)}
      {[[-16, -150], [0, -140], [16, -150], [0, -110]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={1.6} fill={R.pearl} />)}
      <path d="M-70 -8 L70 -8 L70 0 L-70 0Z" fill="url(#rGoldH)" />
      {/* torso */}
      <path d={`M-62 ${-412 + breathe} Q-72 -320 -56 -236 L56 -236 Q72 -320 62 ${-412 + breathe} Q0 ${-430 + breathe} -62 ${-412 + breathe}Z`} fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
      <path d="M-40 -370 Q-20 -352 -4 -366 M40 -370 Q20 -352 4 -366" stroke={R.skinD} strokeWidth={2} fill="none" opacity={0.7} />
      <path d="M0 -350 L0 -260 M-18 -320 Q0 -316 18 -320 M-16 -292 Q0 -288 16 -292" stroke={R.skinD} strokeWidth={1.4} fill="none" opacity={0.55} />
      <path d="M-62 -412 Q-74 -416 -80 -400 Q-70 -392 -60 -396Z M62 -412 Q74 -416 80 -400 Q70 -392 60 -396Z" fill={R.skinL} opacity={0.5} />
      {/* sash */}
      <path d="M-50 -404 L-34 -410 L58 -244 L40 -238Z" fill={sash} stroke={R.goldM} strokeWidth={2} />
      {/* necklace: gold torque + pearl strands + emerald pendant */}
      <path d="M-28 -424 Q0 -398 28 -424" stroke="url(#rGoldH)" strokeWidth={4} fill="none" />
      {[0, 1, 2].map((k) => <g key={k}>{Array.from({ length: 13 }, (_, i) => { const tt = i / 12; const px = -32 - k * 4 + tt * (64 + k * 8); const py = -420 + Math.sin(tt * Math.PI) * (26 + k * 9); return <Pearl key={i} x={px} y={py} r={2} />; })}</g>)}
      <path d="M-7 -396 L7 -396 L0 -382Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.6} /><Gem y={-392} r={2.6} c="emerald" />
      {/* belt */}
      <rect x={-68} y={-246} width={136} height={16} rx={5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.8} />
      {Array.from({ length: 9 }, (_, i) => <Pearl key={i} x={-56 + i * 14} y={-238} r={1.8} />)}
      <Gem y={-238} r={5} />
      {/* heads: side heads behind, smaller, then the main head */}
      {side.map(({ n, dir }, i) => head(`s${i}`, dir * n * 62, 1.1))}
      {head('main', 0, 1.24)}
      {/* front arm (screen-left) */}
      <RArm x={-60} y={-400 + breathe} a1={armL[0]} a2={armL[1]} item={itemL} fist={!!itemL} />
    </g>
  );
};

/** maroon night: stars, peach moon with soft rings, palace silhouettes, floating embers */
export const BgRoyalNight: React.FC<{ f: number; fire?: boolean }> = ({ f, fire = false }) => {
  const rnd = (i: number, k: number) => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5; return v - Math.floor(v); };
  return (
    <g>
      <rect width={540} height={960} fill="url(#rSky)" />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={rnd(i, 1) * 540} cy={rnd(i, 2) * 360} r={0.6 + rnd(i, 3) * 1.1} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(f / 30 + i))} />)}
      <g transform="translate(392,170)">
        <circle r={110} fill="#FFD0B0" opacity={0.05} /><circle r={72} fill="#FFD0B0" opacity={0.08} />
        <circle r={44} fill="url(#rMoon)" />
        <circle cx={-10} cy={6} r={6} fill="#E0A27A" opacity={0.35} /><circle cx={12} cy={-12} r={4} fill="#E0A27A" opacity={0.3} />
      </g>
      <rect y={300} width={540} height={660} fill="#3A1024" opacity={0.75} />
      {[[60, 520, 60, 170], [150, 470, 48, 220], [380, 490, 54, 200], [470, 530, 64, 160]].map(([cx, top, w, h], i) => (
        <g key={i} opacity={0.5}>
          <rect x={cx - w / 2} y={top} width={w} height={h} fill="#5A1C30" />
          <path d={`M${cx - w / 2} ${top} Q${cx} ${top - w * 0.9} ${cx + w / 2} ${top}Z`} fill="#5A1C30" />
          {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={top + 30 + k * 40} r={3} fill="#FFB060" opacity={0.6} />)}
        </g>
      ))}
      <rect y={700} width={540} height={260} fill="url(#rGround)" />
      {fire && [40, 500].map((fx) => (
        <g key={fx} transform={`translate(${fx},720)`}>
          {[[-30, 120, '#E8501E'], [-12, 150, '#F7862A'], [6, 130, '#E8501E'], [-4, 90, '#FFD25A']].map(([dx, h, c], i) => (
            <path key={i} d={`M${Number(dx) - 18} 0 L${Number(dx) + Math.sin(f / 6 + i) * 4} ${-Number(h) - Math.sin(f / 5 + i * 2) * 10} L${Number(dx) + 18} 0Z`} fill={String(c)} />
          ))}
          <rect x={-60} y={0} width={120} height={60} fill="#6A2414" />
        </g>
      ))}
      {Array.from({ length: 22 }, (_, i) => {
        const yy = 960 - ((f * (0.6 + rnd(i, 4)) + rnd(i, 5) * 960) % 960);
        return <circle key={i} cx={rnd(i, 6) * 540 + Math.sin(f / 25 + i) * 10} cy={yy} r={2 + rnd(i, 7) * 4} fill="url(#rBokeh)" opacity={0.7} />;
      })}
    </g>
  );
};
