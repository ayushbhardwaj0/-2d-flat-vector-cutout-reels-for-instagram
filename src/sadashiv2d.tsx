// 2D flat-vector Sadashiva (Panchamukha, karpur-gauram) built on the 2D Shiv puppet, + a 3-panel character sheet.
// Same iconography as the approved 3D SADASHIVA: camphor-white skin, faint blue neck, five faces (moon + Ganga only on the
// centre head), ten arms: trishul+damru, damru, agni, kapal, abhaya / pasha, mala, padma, kamandal, varada.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Img, staticFile } from 'remotion';
import { Defs, Arm, Shiv, PS, Trishul, Palm, Padma, Om, Flame } from './deva';
import { Pasha, JapMala, Kamandal } from './deva2';
import { Mouth, FaceShade, autoBlink } from './royal';
import { useFonts } from './chrome';

export const SADA_PAL = { skin: '#F6F2EA', skinD: '#DCD3C6', line: '#8A8C98', sole: '#EFE6DA' };
const NECK = '#8FA8D0';

export const Damru: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(0,-14) rotate(${Math.sin(f / 5) * 10})`}>
    <path d="M-14 -12 L14 -12 L2 0 L14 12 L-14 12 L-2 0Z" fill="#B8462E" stroke="#6A2414" strokeWidth={1.2} />
    <ellipse cy={-12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
    <ellipse cy={12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
    <path d={`M2 0 Q12 ${8 + Math.sin(f / 3) * 4} 20 ${2 + Math.sin(f / 3) * 6}`} stroke="#6A2414" strokeWidth={1} fill="none" />
    <circle cx={20} cy={2 + Math.sin(f / 3) * 6} r={2.4} fill="#6A2414" />
  </g>
);
export const Kapal: React.FC = () => (
  <g transform="translate(0,-12)">
    <path d="M-15 4 Q-16 -16 0 -18 Q16 -16 15 4 Q0 10 -15 4Z" fill="#F3EEDD" stroke="#8C8270" strokeWidth={1.2} />
    <ellipse cx={-6} cy={-6} rx={3.6} ry={4} fill="#3A2E26" /><ellipse cx={6} cy={-6} rx={3.6} ry={4} fill="#3A2E26" />
    <path d="M-2 1 L0 -2 L2 1Z" fill="#3A2E26" />
  </g>
);

/** one side face: same features as the centre face, plain jata top-knot (no moon / Ganga), turned outward by `side` */
const SideHead: React.FC<{ side: 1 | -1; calm: boolean; blink: boolean; f: number }> = ({ side, calm, blink, f }) => {
  const sk = SADA_PAL.skin, skD = SADA_PAL.skinD, ln = SADA_PAL.line, sh = side * -3;
  return (
    <g>
      <ellipse rx={34} ry={42} fill={sk} stroke={ln} strokeWidth={1.4} />
      <FaceShade />
      <ellipse cx={side * 34} cy={4} rx={6} ry={10} fill={skD} />
      <circle cx={side * 36} cy={18} r={6} fill="none" stroke="url(#rGold)" strokeWidth={2.4} />
      <path d="M-34 -16 Q-30 -40 0 -42 Q30 -40 34 -16 Q20 -28 0 -28 Q-20 -28 -34 -16Z" fill={PS.jata} />
      <path d={`M${side * 34} -14 Q${side * 40} 30 ${side * 48} 70 L${side * 38} 72 Q${side * 30} 30 ${side * 28} -6Z`} fill={PS.jata} />
      {[-14, 14].map((ex) => (
        <g key={ex} transform={`translate(${ex + sh},0) scale(1,${blink ? 0.08 : calm ? 0.4 : 1})`}>
          <path d="M-10 0 Q0 -8 10 0 Q0 6 -10 0Z" fill="#fff" />
          <circle cx={side * 3} cy={calm ? 2 : 0} r={4.3} fill="#1A1220" />
          <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={calm ? 3 : 2} fill="none" />
        </g>
      ))}
      <path d={`M${sh} 4 Q${sh - 4 * side} 16 ${sh - side} 19`} stroke={skD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <g transform={`translate(${sh},0)`}><Mouth lip="#B06A74" talk={0} calm={calm} /></g>
      {[-32, -27, -22].map((yy) => <path key={yy} d={`M${-18 + sh} ${yy} Q${sh} ${yy - 3} ${18 + sh} ${yy}`} stroke="#8E949E" strokeWidth={1.8} fill="none" />)}
      <path transform={`translate(${sh},-27) scale(0.35,1)`} d="M0 -7 Q5 0 0 7 Q-5 0 0 -7Z" fill="#C8423A" stroke="#8A1E16" strokeWidth={1} />
      <g transform="translate(0,-40)">
        <path d="M-22 0 Q-26 -26 -12 -46 Q0 -56 12 -46 Q26 -26 22 0Z" fill={PS.jata} />
        {[-14, -28].map((yy, i) => <path key={yy} d={`M${-22 + i * 4} ${yy} Q0 ${yy - 8} ${22 - i * 4} ${yy}`} stroke={PS.jataL} strokeWidth={2.2} fill="none" />)}
        <path d="M-24 -4 Q0 -10 24 -4" stroke={PS.rud} strokeWidth={4} fill="none" strokeDasharray="4 3" />
      </g>
    </g>
  );
};

/** the four side heads, outer pair first (behind), placed around the centre head at (0,-470) */
const SideHeads: React.FC<{ calm: boolean; blink?: boolean; f: number }> = ({ calm, blink, f }) => (
  <g>
    {([-1, 1] as const).map((d) => <g key={'o' + d} transform={`translate(${d * 122},-440) rotate(${d * 14}) scale(0.7)`}><SideHead side={d} calm={calm} blink={blink ?? autoBlink(f, 40 + d * 9)} f={f} /></g>)}
    {([-1, 1] as const).map((d) => <g key={'i' + d} transform={`translate(${d * 68},-458) rotate(${d * 7}) scale(0.82)`}><SideHead side={d} calm={calm} blink={blink ?? autoBlink(f, 60 + d * 13)} f={f} /></g>)}
  </g>
);

/** eight extra arms fanned behind the body, four per side (straight arms, elbow bend <= 22) */
const BackArms: React.FC<{ f: number; standing?: boolean }> = ({ f, standing }) => {
  const sk = SADA_PAL.skin, ln = SADA_PAL.line, sw = Math.sin(f / 26) * 2;
  const left = [standing ? <g transform="rotate(180)"><Palm skin={sk} line={ln} /></g> : <Palm skin={sk} line={ln} />, <Damru f={f} />, <Flame x={0} y={-6} s={0.55} f={f} />, <Kapal />];
  const right = [<Pasha />, <JapMala />, <Padma />, <Kamandal />];
  const ang = [62, 88, 114, 140];
  return (
    <g>
      {ang.map((a, i) => <Arm key={'l' + i} x={-46} y={-380} a1={a + sw} a2={-18} l1={70} l2={64} skin={sk} line={ln} band={PS.rud} item={left[i]} />)}
      {ang.map((a, i) => <Arm key={'r' + i} x={46} y={-380} a1={-a - sw} a2={18} l1={70} l2={64} skin={sk} line={ln} band={PS.rud} item={right[i]} />)}
    </g>
  );
};

export type SadaP = { x: number; y: number; s?: number; f: number; sit?: boolean; calm?: boolean; blink?: boolean; halo?: number; talk?: number; thirdEye?: number; look?: number };
/** Sadashiva 2D. sit = padmasana on a golden lotus (origin = ground under the lotus); else standing (origin = feet). */
export const Sadashiv2D: React.FC<SadaP> = ({ x, y, s = 1, f, sit = true, calm = true, blink, halo = 1, talk = 0, thirdEye = 0, look = 0 }) => {
  const sk = SADA_PAL.skin, ln = SADA_PAL.line, sw = Math.sin(f / 26) * 0.8;
  const mainArms = (
    <>
      <Arm x={-50} y={-384} a1={34 + sw} a2={-14} skin={sk} line={ln} band={PS.rud} item={<g transform="translate(0,-40) scale(0.62)"><Trishul f={f} /></g>} />
      <Arm x={50} y={-384} a1={-24 - sw} a2={6} skin={sk} line={ln} band={PS.rud} item={<g transform="translate(0,6) rotate(180)"><Palm skin={sk} line={ln} /></g>} />
    </>
  );
  return (
    <Shiv x={x} y={y} s={s} f={f} sit={sit} calm={calm} blink={blink} halo={halo} talk={talk} thirdEye={thirdEye} look={look}
      pal={SADA_PAL} neck={NECK} seat="lotus" backLayer={<BackArms f={f} standing={!sit} />} behindHead={<SideHeads calm={calm} blink={blink} f={f} />} mainArms={mainArms} />
  );
};

/** realistic deep-space backdrop (procedural nebula + Milky Way PNG from tools/make_cosmos.py) with slow drift + twinkling stars.
 *  Put it OUTSIDE the svg (it is an HTML layer), then the svg on top. */
export const CosmosBg: React.FC<{ f: number; src?: string; zoom?: number }> = ({ f, src = 'bg/cosmos1.jpg', zoom = 1 }) => (
  <AbsoluteFill style={{ overflow: 'hidden', background: '#04030a' }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.08 + f * 0.0004) * zoom}) rotate(${f * 0.01}deg)` }} />
  </AbsoluteFill>
);
const rr = (i: number, k: number) => { const x = Math.sin(i * 91.7 + k * 47.3) * 43758.5; return x - Math.floor(x); };
/** svg overlay: twinkling stars + soft divine aura (no rays) behind the deity at (cx,cy) */
export const DivineAura: React.FC<{ f: number; cx: number; cy: number; r?: number }> = ({ f, cx, cy, r = 230 }) => (
  <g>
    {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rr(i, 1) * 540} cy={rr(i, 2) * 960} r={0.6 + rr(i, 3) * 1.2} fill="#fff" opacity={0.25 + 0.65 * Math.abs(Math.sin(f / (8 + rr(i, 4) * 14) + i))} />)}
    <circle cx={cx} cy={cy} r={r} fill="url(#softGlow)" opacity={0.32 + 0.06 * Math.sin(f / 20)} />
    <circle cx={cx} cy={cy} r={r * 0.55} fill="url(#haloGlow)" opacity={0.55} />
  </g>
);

// ---------------- 3-panel sheet: seated on lotus (Kailash), five-face close-up, standing ----------------
export const SADA2D_SHEET_N = 3;
const Label: React.FC<{ t: string; sub: string }> = ({ t, sub }) => (
  <g><rect x={50} y={850} width={440} height={84} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text></g>);

export const Sadashiv2DSheet: React.FC = () => {
  useFonts();
  const fr = useCurrentFrame(), panel = Math.min(SADA2D_SHEET_N - 1, Math.floor(fr / 10)), f = 40 + fr;
  return (
    <AbsoluteFill style={{ background: '#0c0a14' }}>
      <CosmosBg f={f} zoom={panel === 1 ? 1.15 : 1} />
      <svg viewBox="0 0 540 960" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Defs />
        {panel === 0 && <>
          <DivineAura f={f} cx={270} cy={440} />
          <Sadashiv2D x={270} y={820} s={0.86} f={f} />
          <Om x={270} y={86} f={f} size={40} />
          <Label t="सदाशिव (पद्मासन)" sub="ब्रह्मांड में • कर्पूर-गौर • पाँच मुख • दस भुजाएँ" />
        </>}
        {panel === 1 && <>
          <DivineAura f={f} cx={270} cy={460} r={300} />
          <Sadashiv2D x={270} y={1150} s={1.45} f={f} calm={false} />
          <Label t="पंचमुख क्लोज़-अप" sub="ईशान • तत्पुरुष • अघोर • वामदेव • सद्योजात" />
        </>}
        {panel === 2 && <>
          <DivineAura f={f} cx={270} cy={480} />
          <ellipse cx={270} cy={834} rx={110} ry={18} fill="url(#softGlow)" opacity={0.8} />
          <Sadashiv2D x={270} y={830} s={0.92} f={f} sit={false} calm={false} />
          <Label t="सदाशिव (खड़े)" sub="त्रिशूल • अभय • आठ भुजाओं में आयुध" />
        </>}
      </svg>
    </AbsoluteFill>
  );
};
