// ANIMALS: one quadruped rig (horse, lion, bull/Nandi, cow, golden deer, elephant) with idle / walk / gallop cycles,
// plus Rath (chariot with spinning wheel + flag), waving Flag, Naag (cobra / Sheshnag), Garuda (flying bird),
// ArrowVolley (arrow shower) and ArrowClash (two arrows meeting mid-air).
// Origin = ground under the animal's centre, facing RIGHT (flip for left). Design space 540x960.
import React from 'react';
import { Sparkle } from './royal';

export type Gait = 'idle' | 'walk' | 'gallop' | 'sit';
type Pal = { body: string; bodyD: string; light: string; line: string; mane: string; hoof: string };
export const HORSE_PAL: Record<'white' | 'brown' | 'black', Pal> = {
  white: { body: '#F4F0E8', bodyD: '#D8D0C2', light: '#FFFFFF', line: '#B8AE9E', mane: '#F2CF7A', hoof: '#6A5A48' },
  brown: { body: '#9A6238', bodyD: '#6E4224', light: '#B87A4A', line: '#4A2A14', mane: '#2A1A10', hoof: '#2A1A10' },
  black: { body: '#2A2630', bodyD: '#18161E', light: '#4A4652', line: '#0A080E', mane: '#0E0C12', hoof: '#0A080E' },
};

/** a leg: upper (a) then lower (b) segment from hip (0,0), angles in deg (0 = straight down, + = forward/right) */
const Leg: React.FC<{ x: number; y: number; a: number; k: number; up: number; lo: number; w: number; c: string; line: string; hoof: string; elephant?: boolean }> = ({ x, y, a, k, up, lo, w, c, line, hoof, elephant }) => {
  const r1 = (a * Math.PI) / 180, r2 = ((a - k) * Math.PI) / 180;
  const K = [Math.sin(r1) * up, Math.cos(r1) * up];
  const F = [K[0] + Math.sin(r2) * lo, K[1] + Math.cos(r2) * lo];
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0 0 L${K[0]} ${K[1]} L${F[0]} ${F[1]}`} stroke={line} strokeWidth={w + 1.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M0 0 L${K[0]} ${K[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d={`M${K[0]} ${K[1]} L${F[0]} ${F[1]}`} stroke={c} strokeWidth={elephant ? w : w * 0.62} strokeLinecap="round" fill="none" />
      {!elephant && <rect x={F[0] - w * 0.42} y={F[1] - 2} width={w * 0.84} height={w * 0.55} rx={2} fill={hoof} transform={`rotate(${-(a - k) * 0.4},${F[0]},${F[1]})`} />}
      {elephant && <path d={`M${F[0] - w / 2} ${F[1]} L${F[0] + w / 2} ${F[1]}`} stroke="#E8E0D0" strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};

type QuadSpec = {
  len: number; h: number; legUp: number; legLo: number; legW: number; pal: Pal;
  head: (bob: number, f: number) => React.ReactNode; neck?: [number, number]; // head attach point (relative to body centre)
  tail: (swing: number) => React.ReactNode; back?: (f: number) => React.ReactNode; front?: (f: number) => React.ReactNode;
  elephant?: boolean; hump?: boolean; belly?: string;
};
const CYCLE: Record<Gait, { hz: number; ph: [number, number, number, number]; sw: number; kn: number; bob: number }> = {
  idle: { hz: 0.4, ph: [0, 0, 0, 0], sw: 2, kn: 0, bob: 0.6 },
  walk: { hz: 1.1, ph: [0, 0.5, 0.25, 0.75], sw: 20, kn: 26, bob: 1.5 },
  gallop: { hz: 2.3, ph: [0, 0.12, 0.5, 0.62], sw: 40, kn: 60, bob: 5 },
  sit: { hz: 0.3, ph: [0, 0, 0, 0], sw: 0, kn: 0, bob: 0.5 },
};
/** generic 4-legged rig. phase advances with f; gait sets the leg cycle */
const Quad: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; spec: QuadSpec }> = ({ x, y, s = 1, f, gait = 'idle', flip, spec: S }) => {
  const C = CYCLE[gait];
  const p = (f / 30) * C.hz * Math.PI * 2;
  const bob = Math.sin(p * 2) * C.bob;
  const sit = gait === 'sit';
  // sitting: body rests low on the ground, legs folded underneath
  const bodyY = sit ? -S.h * 0.5 - S.legW * 0.35 + bob * 0.3 : -(S.legUp + S.legLo) - S.h * 0.3 + bob;
  const drop = bodyY - (-(S.legUp + S.legLo) - S.h * 0.3); // back/front decorations follow the body when it sits
  const hipB = -S.len / 2 + S.legW, hipF = S.len / 2 - S.legW * 1.1;
  const leg = (i: number, hx: number, far: boolean) => {
    const ph = p + C.ph[i] * Math.PI * 2;
    let a = Math.sin(ph) * C.sw, k = Math.max(0, Math.sin(ph + (i < 2 ? 0.9 : -0.9))) * C.kn;
    if (i >= 2) k = -k; // hind legs bend the other way
    if (sit) {
      // front legs: knee on the ground, lower leg tucked forward; hind legs: thigh forward, shin + hoof lying back
      if (i < 2) { a = 20; k = -65; } else { a = 41; k = 125; }
      return <Leg key={i} x={hx} y={bodyY + S.h * 0.25} a={a} k={k} up={S.h * 0.5} lo={S.h * (i < 2 ? 0.55 : 0.46)} w={S.legW} c={far ? S.pal.bodyD : S.pal.body} line={S.pal.line} hoof={S.pal.hoof} elephant={S.elephant} />;
    }
    if (gait === 'gallop' && i < 2) a += 8;
    return <Leg key={i} x={hx} y={bodyY + S.h * 0.25} a={a} k={k} up={S.legUp} lo={S.legLo} w={S.legW} c={far ? S.pal.bodyD : S.pal.body} line={S.pal.line} hoof={S.pal.hoof} elephant={S.elephant} />;
  };
  const tailSwing = Math.sin(p * (gait === 'idle' ? 1 : 1)) * (gait === 'gallop' ? 14 : 8);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <ellipse cx={0} cy={0} rx={S.len * 0.55} ry={7} fill="#000" opacity={0.18} />
      {/* far legs */}
      {leg(1, hipF + 6, true)}{leg(3, hipB + 6, true)}
      <g transform={`translate(${-S.len / 2},${bodyY - S.h * 0.15})`}>{S.tail(tailSwing)}</g>
      <g transform={`translate(0,${drop})`}>{S.back?.(f)}</g>
      {/* body */}
      <g transform={`translate(0,${bodyY})`}>
        <rect x={-S.len / 2} y={-S.h / 2} width={S.len} height={S.h} rx={S.h / 2} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />
        {S.hump && <ellipse cx={S.len * 0.28} cy={-S.h / 2} rx={S.h * 0.38} ry={S.h * 0.3} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />}
        <rect x={-S.len / 2 + 6} y={S.h * 0.05} width={S.len - 12} height={S.h * 0.42} rx={S.h * 0.2} fill={S.belly ?? S.pal.bodyD} opacity={0.55} />
        <rect x={-S.len / 2 + 10} y={-S.h / 2 + 4} width={S.len - 30} height={S.h * 0.22} rx={S.h * 0.1} fill={S.pal.light} opacity={0.55} />
      </g>
      {/* near legs */}
      {leg(0, hipF, false)}{leg(2, hipB, false)}
      {sit && <ellipse cx={hipB + S.legW * 0.9} cy={bodyY + S.h * 0.12} rx={S.h * 0.46} ry={S.h * 0.38} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />}
      {sit && <ellipse cx={hipB + S.legW * 0.6} cy={bodyY - S.h * 0.02} rx={S.h * 0.24} ry={S.h * 0.12} fill={S.pal.light} opacity={0.5} />}
      <g transform={`translate(0,${drop})`}>{S.front?.(f)}</g>
      <g transform={`translate(${(S.neck ?? [S.len / 2, -S.h * 0.2])[0]},${bodyY + (S.neck ?? [0, -S.h * 0.2])[1]})`}>{S.head(bob * 0.6 + (gait === 'gallop' ? Math.sin(p * 2 + 1) * 3 : 0), f)}</g>
    </g>
  );
};

const Bridle: React.FC = () => (
  <g><path d="M8 -46 L30 -20 L46 -14" stroke="url(#rGold)" strokeWidth={3} fill="none" /><circle cx={30} cy={-20} r={3} fill="url(#rRuby)" /></g>
);

/* ---------- HORSE ---------- */
export const Horse: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; color?: keyof typeof HORSE_PAL; flip?: boolean; divine?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', color = 'brown', flip, divine }) => {
  const pal = HORSE_PAL[color];
  return (
    <g>
      {divine && <circle cx={x} cy={y - 110 * s} r={110 * s} fill="#FFF0C0" opacity={0.14} />}
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 120, h: 50, legUp: 42, legLo: 40, legW: 13, pal,
        neck: [48, -12],
        tail: (sw) => <path d={`M0 0 Q-26 ${10 + sw * 0.3} -34 ${46 + sw} Q-20 ${30 + sw * 0.5} -4 10Z`} fill={pal.mane} />,
        head: (bob) => (
          <g transform={`rotate(${-8 + bob}) scale(1.22)`}>
            {/* neck */}
            <path d="M-14 6 L12 -52 Q22 -62 34 -54 L22 14Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            {/* mane strands */}
            {Array.from({ length: 7 }, (_, i) => { const t = i / 6; const bx = -10 + t * 24, by = 0 - t * 54; return <path key={i} d={`M${bx} ${by} Q${bx - 22 - Math.sin(f / 4 + i) * 4} ${by - 4} ${bx - 30 - Math.sin(f / 5 + i) * 6} ${by + 10} Q${bx - 16} ${by + 4} ${bx + 4} ${by + 6}Z`} fill={pal.mane} />; })}
            {/* head */}
            <path d="M14 -58 Q30 -68 44 -56 L62 -30 Q66 -22 58 -18 L46 -16 Q36 -24 26 -32Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            <path d="M18 -62 L20 -76 L28 -62Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <circle cx={36} cy={-50} r={2.4} fill="#120A06" /><circle cx={36.8} cy={-50.8} r={0.8} fill="#fff" />
            <circle cx={58} cy={-24} r={1.6} fill={pal.line} />
            <Bridle />
            <path d="M-2 -6 Q8 -2 20 2" stroke="url(#rGold)" strokeWidth={4} fill="none" />
            {[-2, 6, 14].map((bx) => <circle key={bx} cx={bx} cy={-4 + bx * 0.25} r={2.2} fill="url(#rGold)" />)}
          </g>
        ),
        front: () => <g><path d={`M-20 ${-118} L30 ${-118} L26 ${-96} L-16 ${-96}Z`} fill="#A81E2E" opacity={0.0} /></g>,
      }} />
      {divine && <Sparkle x={x + (flip ? -1 : 1) * 40 * s} y={y - 170 * s} r={9} />}
    </g>
  );
};

/* ---------- LION (Durga's vahan) ---------- */
export const Lion: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; roar?: number }> = ({ x, y, s = 1, f, gait = 'idle', flip, roar = 0 }) => {
  const pal: Pal = { body: '#E0A040', bodyD: '#B87A24', light: '#F4C870', line: '#7A4A14', mane: '#9A4A14', hoof: '#7A4A14' };
  return <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
    len: 128, h: 50, legUp: 36, legLo: 34, legW: 15, pal, neck: [52, -10],
    tail: (sw) => <g><path d={`M0 0 Q-30 ${-10 + sw} -44 ${-30 + sw}`} stroke={pal.body} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-44} cy={-32 + sw} r={7} fill={pal.mane} /></g>,
    head: (bob) => (
      <g transform={`rotate(${bob})`}>
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; const r = 40 + (i % 2) * 8 + Math.sin(f / 6 + i) * 2; return <path key={i} d={`M10 -30 L${10 + Math.cos(a) * r} ${-30 + Math.sin(a) * r} L${10 + Math.cos(a + 0.3) * 30} ${-30 + Math.sin(a + 0.3) * 30}Z`} fill={i % 2 ? '#7A3410' : pal.mane} />; })}
        <ellipse cx={18} cy={-30} rx={24} ry={26} fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
        <ellipse cx={30} cy={-20} rx={14} ry={11 + roar * 4} fill={pal.light} />
        <path d="M26 -30 L40 -28 L34 -22Z" fill="#4A2A14" />
        {roar > 0.1 && <ellipse cx={32} cy={-10} rx={8} ry={roar * 9} fill="#4A0A10" />}
        {roar > 0.1 && <path d="M26 -14 l2 5 l2 -5 M34 -14 l2 5 l2 -5" stroke="#fff" strokeWidth={1.5} />}
        <path d="M14 -42 Q20 -46 26 -40" stroke="#2A1408" strokeWidth={2.4} fill="none" /><circle cx={21} cy={-40} r={2.2} fill="#1A0A04" />
        <circle cx={0} cy={-52} r={6} fill={pal.body} stroke={pal.line} />
      </g>
    ),
  }} />;
};

/* ---------- BULL (Nandi) and COW (Kamdhenu / Gokul cows) ---------- */
export const Bull: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; cow?: boolean; divine?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, cow, divine }) => {
  const pal: Pal = cow ? { body: '#F6F0E6', bodyD: '#D8CEBE', light: '#FFFFFF', line: '#A89A86', mane: '#3A2A1E', hoof: '#3A2A1E' }
    : { body: '#EEEAE2', bodyD: '#C8C0B2', light: '#FFFFFF', line: '#8A8070', mane: '#2A2420', hoof: '#2A2420' };
  return (
    <g>
      {divine && <circle cx={x} cy={y - 90 * s} r={100 * s} fill="#FFF0C0" opacity={0.15} />}
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 130, h: 58, legUp: 30, legLo: 30, legW: 15, pal, hump: !cow, neck: [56, 0],
        tail: (sw) => <g><path d={`M0 -6 Q-10 ${20 + sw * 0.4} -6 ${54 + sw * 0.3}`} stroke={pal.bodyD} strokeWidth={3} fill="none" /><ellipse cx={-6} cy={58 + sw * 0.3} rx={4} ry={8} fill={pal.mane} /></g>,
        back: () => cow ? <g>{[[-30, 0], [10, 8], [-50, 14]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy - 90} rx={14} ry={10} fill="#8A5A3A" opacity={0.0} />)}</g> : null,
        head: (bob) => (
          <g transform={`rotate(${10 + bob})`}>
            <path d="M-6 -18 L18 -30 L26 10 L0 16Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            {/* gold bell garland */}
            <path d="M-2 0 Q12 14 26 4" stroke="url(#rGold)" strokeWidth={3} fill="none" /><circle cx={12} cy={14} r={5} fill="url(#rGold)" />
            <path d="M16 -36 Q34 -44 48 -30 L50 -8 Q42 2 30 0 Q18 -10 16 -36Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            <ellipse cx={44} cy={-8} rx={9} ry={7} fill="#E8B8A8" />
            <path d={cow ? 'M22 -36 Q18 -46 24 -50 M32 -38 Q36 -48 32 -52' : 'M20 -36 Q8 -50 16 -60 M32 -38 Q44 -50 38 -62'} stroke="#D8C8A0" strokeWidth={cow ? 3 : 5} fill="none" strokeLinecap="round" />
            <path d="M14 -30 L4 -26 L14 -22Z" fill={pal.bodyD} />
            <circle cx={30} cy={-24} r={2.4} fill="#1A120A" />
            <path d="M24 -34 L28 -30" stroke={divine ? '#C8202A' : 'none'} strokeWidth={2} />
          </g>
        ),
        front: () => cow ? <g>{[[-34, -104], [6, -96], [-56, -88]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={13} ry={9} fill="#8A5A3A" opacity={0.85} />)}</g> : <path d="M-50 -112 L30 -112 L30 -86 L-50 -86Z" fill="#B0202E" opacity={0.85} />,
      }} />
    </g>
  );
};

/* ---------- GOLDEN DEER (Maricha / Swarna Mrig) ---------- */
export const Deer: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; golden?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, golden = true }) => {
  const pal: Pal = golden ? { body: '#E8B040', bodyD: '#C08A24', light: '#FFE08A', line: '#8A5A14', mane: '#FFF0C0', hoof: '#5A3A14' }
    : { body: '#B8784A', bodyD: '#8A5430', light: '#D89A6A', line: '#5A341A', mane: '#F4EEE4', hoof: '#3A2010' };
  return (
    <g>
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 96, h: 38, legUp: 40, legLo: 42, legW: 9, pal, neck: [40, -8],
        tail: (sw) => <ellipse cx={-4} cy={-4 + sw * 0.2} rx={7} ry={10} fill={pal.mane} />,
        front: () => <g>{[[-26, -112], [-8, -116], [10, -112], [-16, -102], [2, -104]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy + (gait === 'gallop' ? 0 : 0)} r={3.4} fill={golden ? '#FFF6D0' : '#F4EEE4'} opacity={0.9} />)}</g>,
        head: (bob) => (
          <g transform={`rotate(${-6 + bob})`}>
            <path d="M-8 4 L10 -46 L24 -40 L12 10Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <path d="M8 -52 Q22 -60 32 -50 L44 -38 Q44 -32 36 -32 L22 -38Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <path d="M14 -56 Q8 -80 0 -88 M14 -66 L4 -72 M18 -56 Q26 -80 34 -90 M22 -68 L32 -72" stroke={golden ? 'url(#rGold)' : '#6A4A2A'} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <path d="M8 -52 L0 -58 L8 -48Z" fill={pal.bodyD} />
            <circle cx={24} cy={-46} r={2.2} fill="#120A06" /><circle cx={24.6} cy={-46.6} r={0.7} fill="#fff" />
          </g>
        ),
      }} />
      {golden && <><Sparkle x={x} y={y - 120 * s} r={8} /><Sparkle x={x - 30 * s} y={y - 100 * s} r={6} phase={2} /></>}
    </g>
  );
};

/* ---------- ELEPHANT (Airavat when white + 4 tusks + gold) ---------- */
export const Elephant: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; airavat?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, airavat }) => {
  const pal: Pal = airavat ? { body: '#F2EEE8', bodyD: '#D2CABE', light: '#FFFFFF', line: '#A89E90', mane: '#F2EEE8', hoof: '#E8E0D0' }
    : { body: '#8A8894', bodyD: '#6A6874', light: '#A6A4B0', line: '#4A4854', mane: '#8A8894', hoof: '#D8D0C0' };
  return <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
    len: 170, h: 100, legUp: 38, legLo: 34, legW: 30, pal, elephant: true, neck: [70, -10],
    tail: (sw) => <path d={`M0 -10 Q-12 ${20 + sw * 0.3} -8 ${44 + sw * 0.3}`} stroke={pal.bodyD} strokeWidth={4} fill="none" />,
    front: () => <g><path d="M-40 -150 L40 -150 L46 -108 L-46 -108Z" fill="#A81E2E" /><path d="M-46 -108 L46 -108" stroke="url(#rGold)" strokeWidth={5} />{[-30, -10, 10, 30].map((bx) => <circle key={bx} cx={bx} cy={-104} r={3} fill="url(#rGold)" />)}</g>,
    head: (bob) => {
      const tr = Math.sin(f / 18) * 12 + bob;
      const ear = Math.sin(f / 10) * 6;
      return (
        <g>
          <path d={`M-6 -40 Q-30 ${-50 - ear} -34 ${-4} Q-24 ${30 + ear} 0 20Z`} fill={pal.bodyD} stroke={pal.line} strokeWidth={1.2} />
          <ellipse cx={14} cy={-20} rx={40} ry={44} fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
          {/* trunk: 6 segments that curl */}
          {(() => { let px = 40, py = -6, a = 80; const segs = []; for (let i = 0; i < 7; i++) { a += 6 + tr * 0.4 * (i / 6); const nx = px + Math.cos((a * Math.PI) / 180) * 12, ny = py + Math.sin((a * Math.PI) / 180) * 12; segs.push(<path key={i} d={`M${px} ${py} L${nx} ${ny}`} stroke={pal.body} strokeWidth={22 - i * 2.2} strokeLinecap="round" />); px = nx; py = ny; } return segs; })()}
          <path d="M40 4 Q62 10 70 -2" stroke="#F6F0E2" strokeWidth={6} strokeLinecap="round" fill="none" />
          {airavat && <path d="M36 0 Q54 22 66 14" stroke="#F6F0E2" strokeWidth={5} strokeLinecap="round" fill="none" />}
          <circle cx={28} cy={-30} r={3.2} fill="#120A06" />
          {/* gold head ornament */}
          <path d="M-6 -56 Q20 -72 46 -48 L40 -30 Q18 -46 0 -40Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={1} />
          <circle cx={24} cy={-52} r={5} fill="url(#rRuby)" />
          <Sparkle x={24} y={-60} r={7} />
        </g>
      );
    },
  }} />;
};

/* ---------- FLAG ---------- */
/** waving triangular pennant (dhvaja) on a pole. Base of pole at (x,y). */
export const Flag: React.FC<{ x: number; y: number; h?: number; f: number; c?: string; len?: number; emblem?: boolean; dir?: 1 | -1 }> = ({ x, y, h = 110, f, c = '#C8202A', len = 46, emblem, dir = 1 }) => {
  const n = 10;
  const top = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t * len, Math.sin(f / 4 - t * 4) * 5 * t]; });
  const bot = top.map(([px, py], i) => [px, py + (1 - i / n) * len * 0.52]);
  const d = `M0 0 ${top.map(([px, py]) => `L${px} ${py}`).join(' ')} ${bot.reverse().map(([px, py]) => `L${px} ${py}`).join(' ')}Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0 0 L0 ${-h}`} stroke="#5A3A1E" strokeWidth={3} />
      <circle cy={-h - 3} r={4} fill="url(#rGold)" />
      <g transform={`translate(0,${-h}) scale(${dir},1)`}>
        <path d={d} fill={c} />
        <path d={d} fill="#000" opacity={0.12} transform="translate(0,3)" />
        {emblem && <circle cx={len * 0.32} cy={len * 0.14} r={5} fill="url(#rGold)" />}
      </g>
    </g>
  );
};

/* ---------- RATH (chariot) ---------- */
/** horses (2-4) pull a wooden-gold chariot with a spinning wheel and a waving flag. `rider` is drawn standing on the platform
 *  (pass a character with x=0, y=0 and its own scale). speed: 0 = standing, 1 = gallop. Origin = ground under the wheel. */
export const Rath: React.FC<{ x: number; y: number; s?: number; f: number; speed?: number; horses?: number; color?: keyof typeof HORSE_PAL; flag?: string; flip?: boolean; rider?: React.ReactNode; divine?: boolean }> = ({ x, y, s = 1, f, speed = 1, horses = 2, color = 'brown', flag = '#C8202A', flip, rider, divine }) => {
  const gait: Gait = speed > 0.6 ? 'gallop' : speed > 0.1 ? 'walk' : 'idle';
  const spin = (f * speed * 12) % 360;
  const bump = speed > 0.6 ? Math.abs(Math.sin(f / 3)) * 2 : 0;
  const rows = Math.min(horses, 4);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {/* far horses */}
      {rows > 1 && Array.from({ length: Math.ceil(rows / 2) }, (_, i) => <Horse key={`b${i}`} x={170 + i * 90 + 10} y={-14} s={0.78} f={f + 7 + i * 3} gait={gait} color={color === 'brown' ? 'black' : color} divine={divine} />)}
      {/* pole */}
      <path d="M40 -66 L300 -84" stroke="#6A3E1A" strokeWidth={5} />
      {/* near horses */}
      {Array.from({ length: Math.floor((rows + 1) / 2) }, (_, i) => <Horse key={`f${i}`} x={160 + i * 90} y={0} s={0.82} f={f + i * 4} gait={gait} color={color} divine={divine} />)}
      <g transform={`translate(0,${-bump})`}>
        {/* rider stands on the platform at (0,-78) */}
        <g transform="translate(-4,-78)">{rider}</g>
        {/* chariot body */}
        <path d="M-64 -120 L56 -120 L50 -60 L-70 -60Z" fill="#8A5A2A" stroke="#4A2A10" strokeWidth={2} />
        <path d="M-64 -120 L56 -120" stroke="url(#rGold)" strokeWidth={6} />
        <path d="M-60 -104 L50 -104 M-62 -84 L48 -84" stroke="#6A3E1A" strokeWidth={2} />
        {[-40, -10, 20].map((bx) => <circle key={bx} cx={bx} cy={-94} r={4} fill="url(#rGold)" />)}
        <Flag x={-60} y={-120} h={130} f={f} c={flag} len={52} emblem dir={-1} />
      </g>
      {/* wheel */}
      <g transform={`translate(-12,-46) rotate(${-spin})`}>
        <circle r={46} fill="none" stroke="#5A3414" strokeWidth={8} /><circle r={46} fill="none" stroke="url(#rGold)" strokeWidth={2} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 0 L${Math.cos((i * Math.PI) / 5) * 42} ${Math.sin((i * Math.PI) / 5) * 42}`} stroke="#6A3E1A" strokeWidth={3} />)}
        <circle r={8} fill="url(#rGold)" stroke="#5A3414" strokeWidth={2} />
      </g>
      {speed > 0.6 && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-60 - ((f * 6 + i * 30) % 160)} cy={-6 - (i % 3) * 6} r={8 + (i % 3) * 4} fill="#C8A070" opacity={0.25 * (1 - ((f * 6 + i * 30) % 160) / 160)} />)}
    </g>
  );
};

/* ---------- NAAG (cobra / Sheshnag) ---------- */
export const Naag: React.FC<{ x: number; y: number; s?: number; f: number; hoods?: number; color?: string; gold?: boolean }> = ({ x, y, s = 1, f, hoods = 1, color = '#2E6A4A', gold }) => {
  const sway = Math.sin(f / 14) * 8;
  const dark = '#1A3A2A';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <ellipse key={i} cy={-10 - i * 14} rx={60 - i * 14} ry={16 - i * 2} fill={i % 2 ? dark : color} stroke={dark} strokeWidth={1.5} />)}
      <path d={`M0 -40 Q${sway} -90 ${sway * 0.5} -140`} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M0 -40 Q${sway} -90 ${sway * 0.5} -140`} stroke="#E8D8A0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${sway * 0.5},-150)`}>
        {Array.from({ length: hoods }, (_, i) => { const a = hoods === 1 ? 0 : -64 + (128 * i) / (hoods - 1); return (
          <g key={i} transform={`rotate(${a}) translate(0,${hoods > 1 ? -34 : 0}) scale(${hoods > 1 ? 0.8 : 1})`}>
            <path d="M0 -40 Q-36 -30 -30 4 Q-14 16 0 14 Q14 16 30 4 Q36 -30 0 -40Z" fill={color} stroke={dark} strokeWidth={1.5} />
            <path d="M0 -30 Q-16 -20 -14 0 Q0 8 14 0 Q16 -20 0 -30Z" fill="#E8D8A0" opacity={0.6} />
            {gold && <path d="M-10 -22 L0 -32 L10 -22" stroke="url(#rGold)" strokeWidth={2.5} fill="none" />}
            <ellipse cx={0} cy={-38} rx={12} ry={9} fill={color} stroke={dark} />
            <circle cx={-5} cy={-40} r={2} fill="#E02020" /><circle cx={5} cy={-40} r={2} fill="#E02020" />
            {Math.sin(f / 3 + i) > 0.3 && <path d="M0 -30 L0 -22 M0 -22 l-3 4 M0 -22 l3 4" stroke="#D02030" strokeWidth={1.4} />}
          </g>); })}
      </g>
    </g>
  );
};

/* ---------- GARUDA / bird (flying) ---------- */
export const Garuda: React.FC<{ x: number; y: number; s?: number; f: number; flip?: boolean; eagle?: boolean }> = ({ x, y, s = 1, f, flip, eagle }) => {
  const flap = Math.sin(f / 4);
  const body = eagle ? '#6A4A2A' : '#C8402A', wing = eagle ? '#4A3018' : '#E8A030', head = eagle ? '#F4F0E6' : '#2E8A4A';
  const W = (side: 1 | -1) => (
    <g transform={`scale(1,${side}) rotate(${-flap * 30})`}>
      <path d="M0 0 Q40 -50 110 -40 Q90 -20 100 -10 Q70 -14 60 0Z" fill={wing} stroke="#5A3010" strokeWidth={1} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${50 + i * 14} ${-30 + i * 4} L${66 + i * 14} ${-8 + i * 2}`} stroke="#5A3010" strokeWidth={1} opacity={0.5} />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y + flap * 6}) scale(${flip ? -s : s},${s})`}>
      <g transform="translate(-10,0)">{W(-1)}</g>
      <ellipse rx={46} ry={16} fill={body} stroke="#5A1A10" strokeWidth={1} />
      <path d="M-44 0 L-74 -12 L-70 0 L-74 12Z" fill={wing} />
      <g transform="translate(44,-8)">
        <circle r={14} fill={head} stroke="#1A3A20" />
        {!eagle && <path d="M-10 -12 L0 -26 L10 -12" fill="url(#rGold)" />}
        <path d="M10 -2 L26 4 L10 8Z" fill="#E8A020" /><circle cx={4} cy={-4} r={2.2} fill="#120A06" />
      </g>
      {W(1)}
    </g>
  );
};

/* ---------- arrows in battle ---------- */
/** a shower of arrows crossing the sky from `from` side, starting at local frame `start`; night or day */
export const ArrowVolley: React.FC<{ f: number; start?: number; n?: number; dir?: 1 | -1; y0?: number; y1?: number; dur?: number }> = ({ f, start = 0, n = 26, dir = 1, y0 = 120, y1 = 720, dur = 40 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const r = (k: number) => { const v = Math.sin(i * 51.7 + k * 13.1) * 9999.1; return v - Math.floor(v); };
    const t = (f - start - r(1) * 18) / dur;
    if (t < 0 || t > 1) return null;
    const sx = dir > 0 ? -60 + r(2) * 160 : 600 - r(2) * 160, ex = dir > 0 ? 260 + r(3) * 300 : 280 - r(3) * 300;
    const sy = y0 + r(4) * 120, ey = y1 - r(5) * 140;
    const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t - Math.sin(Math.PI * t) * 120;
    const vx = ex - sx, vy = ey - sy - Math.cos(Math.PI * t) * 120 * Math.PI;
    const ang = (Math.atan2(vy, vx) * 180) / Math.PI;
    return <g key={i} transform={`translate(${px},${py}) rotate(${ang})`}>
      <path d="M-26 0 L10 0" stroke="#E8E0D0" strokeWidth={1.8} /><path d="M10 0 l-6 -3 l0 6Z" fill="#DCE2EA" /><path d="M-26 0 l-5 -3 M-26 0 l-5 3" stroke="#D02030" strokeWidth={1.4} />
    </g>;
  })}</g>
);
/** two arrows fired from (x1,y) and (x2,y) meet in the middle at local frame `hit` with a spark (sfx: arrow, then clang/flash) */
export const ArrowClash: React.FC<{ f: number; x1: number; x2: number; y: number; start: number; hit: number }> = ({ f, x1, x2, y, start, hit }) => {
  const k = Math.max(0, Math.min(1, (f - start) / (hit - start)));
  const mid = (x1 + x2) / 2;
  if (f < start) return null;
  if (f < hit) return (
    <g>
      <g transform={`translate(${x1 + (mid - x1) * k},${y})`}><path d="M-30 0 L8 0" stroke="#E8E0D0" strokeWidth={2} /><path d="M8 0 l-6 -3 l0 6Z" fill="#DCE2EA" /></g>
      <g transform={`translate(${x2 + (mid - x2) * k},${y}) scale(-1,1)`}><path d="M-30 0 L8 0" stroke="#E8E0D0" strokeWidth={2} /><path d="M8 0 l-6 -3 l0 6Z" fill="#DCE2EA" /></g>
    </g>
  );
  const e = f - hit;
  if (e > 16) return null;
  return <g><Sparkle x={mid} y={y} r={40 * (1 - e / 16) + 8} /><circle cx={mid} cy={y} r={12 + e * 4} fill="none" stroke="#FFE7A0" strokeWidth={3} opacity={1 - e / 16} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${mid} ${y} l${Math.cos(i * 1.6) * (10 + e * 5)} ${Math.sin(i * 1.6) * (10 + e * 5)}`} stroke="#fff" strokeWidth={1.5} opacity={1 - e / 16} />)}</g>;
};
/** row of army silhouettes with spears and flags (day or night colours) */
export const Army: React.FC<{ f: number; y: number; c?: string; flagC?: string; n?: number; s?: number }> = ({ f, y, c = '#200A06', flagC = '#E0A020', n = 24, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = i * (560 / n) - 10 + (i % 2) * 6; return (
    <g key={i} transform={`translate(${x},${y + (i % 3) * 5 + Math.sin(f / 10 + i) * 0.8}) scale(${s})`}>
      <rect x={-5} y={-34} width={10} height={34} fill={c} /><circle cy={-40} r={6} fill={c} /><path d={`M5 -28 L${9 + (i % 2) * 2} -80`} stroke={c} strokeWidth={1.6} />
      {i % 5 === 2 && <Flag x={0} y={-34} h={60} f={f + i * 5} c={flagC} len={26} />}
    </g>); })}</g>
);
