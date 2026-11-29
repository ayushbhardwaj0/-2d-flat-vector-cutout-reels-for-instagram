// ANANT-SHAYAN: Vishnu reclining on the coiled Sheshnag (7-hood canopy) in the ocean, Lakshmi seated at his feet.
// Origin = water line under the centre of the coils. Width ~540 at s=1 (fits the 9:16 frame at s<=0.98).
import React from 'react';
import { P, Shankh, Gada, Padma, Chakra } from './deva';
import { Face, PeacockFeather } from './deva2';
import { RoyalMukut, Sparkle, Talk } from './royal';

const VS = { skin: '#4A6AC0', skinD: '#3550A0', line: '#1A2A5E' };
const LS = { skin: '#F2C8A2', skinD: '#DFAE86', line: '#8A5A3A' };
const SN = { body: '#6A6440', dark: '#3E3A22', belly: '#D8C890', line: '#2A2814' };

/** thick limb through points (shoulder, elbow, wrist) with outline: always smooth and joined */
const Limb: React.FC<{ pts: number[][]; w: number; c: string; line: string; bands?: boolean }> = ({ pts, w, c, line, bands = true }) => {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={d} stroke={line} strokeWidth={w + 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {bands && <g transform={`translate(${a[0] + (b[0] - a[0]) * 0.8},${a[1] + (b[1] - a[1]) * 0.8}) rotate(${ang + 90})`}><rect x={-w / 2 - 1} y={-2.5} width={w + 2} height={5} rx={2} fill="url(#rGold)" /></g>}
      {bands && <g transform={`translate(${pts[0][0] + (pts[1][0] - pts[0][0]) * 0.3},${pts[0][1] + (pts[1][1] - pts[0][1]) * 0.3}) rotate(${(Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]) * 180) / Math.PI + 90})`}><rect x={-w / 2 - 1} y={-2.5} width={w + 2} height={5} rx={2} fill="url(#rGold)" /></g>}
    </g>
  );
};
const Hand: React.FC<{ x: number; y: number; r?: number; c: string; line: string }> = ({ x, y, r = 8, c, line }) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.1} fill={c} stroke={line} strokeWidth={0.8} />;

/** scaled snake coil ring (front half drawn over back half for depth) */
const Coil: React.FC<{ y: number; rx: number; ry: number; w: number; f: number; k: number }> = ({ y, rx, ry, w, f, k }) => (
  <g>
    <ellipse cy={y} rx={rx} ry={ry} fill="none" stroke={SN.line} strokeWidth={w + 3} />
    <ellipse cy={y} rx={rx} ry={ry} fill="none" stroke={SN.body} strokeWidth={w} />
    <ellipse cy={y + w * 0.22} rx={rx} ry={ry} fill="none" stroke={SN.belly} strokeWidth={w * 0.28} opacity={0.55} strokeDasharray="10 6" strokeDashoffset={-f * 0.4 * (k % 2 ? 1 : -1)} />
    <ellipse cy={y - w * 0.18} rx={rx} ry={ry} fill="none" stroke="#9A9468" strokeWidth={w * 0.2} opacity={0.5} strokeDasharray="5 9" />
  </g>
);

/** one cobra hood */
const Hood: React.FC<{ x: number; y: number; a: number; s?: number; f: number; i: number }> = ({ x, y, a, s = 1, f, i }) => (
  <g transform={`translate(${x},${y}) rotate(${a + Math.sin(f / 18 + i) * 2}) scale(${s})`}>
    <path d="M0 60 Q-8 20 0 -10" stroke={SN.line} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M0 60 Q-8 20 0 -10" stroke={SN.body} strokeWidth={19} fill="none" strokeLinecap="round" />
    <path d="M0 -44 Q-34 -34 -30 0 Q-14 12 0 10 Q14 12 30 0 Q34 -34 0 -44Z" fill={SN.body} stroke={SN.line} strokeWidth={1.5} />
    <path d="M0 -34 Q-16 -26 -14 -4 Q0 4 14 -4 Q16 -26 0 -34Z" fill={SN.belly} opacity={0.75} />
    {[-24, -16, -8].map((yy) => <path key={yy} d={`M-8 ${yy} Q0 ${yy + 3} 8 ${yy}`} stroke={SN.dark} strokeWidth={1} fill="none" opacity={0.6} />)}
    <ellipse cy={-46} rx={11} ry={9} fill={SN.body} stroke={SN.line} />
    <circle cx={-5} cy={-48} r={2} fill="#E02020" /><circle cx={5} cy={-48} r={2} fill="#E02020" />
    {Math.sin(f / 4 + i * 1.7) > 0.5 && <path d="M0 -38 L0 -30 M0 -30 l-3 4 M0 -30 l3 4" stroke="#D02030" strokeWidth={1.4} />}
  </g>
);

export const AnantShayan: React.FC<{ x: number; y: number; s?: number; f: number; blink?: boolean; talk?: number; talkL?: number; lakshmi?: boolean; feather?: boolean; halo?: number }> =
({ x, y, s = 1, f, blink, talk = 0, talkL = 0, lakshmi = true, feather = true, halo = 1 }) => {
  const br = Math.sin(f / 30) * 1.2;
  const HX = -134, HY = -240; // Vishnu head centre (chin sits on the shoulder line)
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* back coils + rising neck of Sheshnag + 7-hood canopy behind Vishnu's head */}
      <Coil y={-30} rx={235} ry={38} w={34} f={f} k={0} />
      <path d={`M-196 -60 Q-226 -210 -150 -310`} stroke={SN.line} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d={`M-196 -60 Q-226 -210 -150 -310`} stroke={SN.body} strokeWidth={38} fill="none" strokeLinecap="round" />
      <path d={`M-192 -70 Q-218 -210 -148 -302`} stroke={SN.belly} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* hoods: an arch of 7 heads over Vishnu, centre hood highest, all leaning forward (toward +x) like an umbrella */}
      {[3, 2, 4, 1, 5, 0, 6].map((i) => { const a = -46 + (112 * i) / 6; const rad = ((a - 90) * Math.PI) / 180; return <Hood key={i} i={i} f={f} x={-140 + Math.cos(rad) * 84} y={-326 + Math.sin(rad) * 58 + Math.abs(i - 3) * 5} a={a * 0.85 + 18} s={1.0} />; })}
      {/* middle + top coil = the bed */}
      <Coil y={-62} rx={215} ry={34} w={32} f={f} k={1} />
      <Coil y={-90} rx={195} ry={30} w={30} f={f} k={2} />
      {/* tail curling out to the right */}
      <path d={`M190 -40 Q250 -60 262 ${-92 + Math.sin(f / 12) * 6} Q266 -110 250 -112`} stroke={SN.line} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M190 -40 Q250 -60 262 ${-92 + Math.sin(f / 12) * 6} Q266 -110 250 -112`} stroke={SN.body} strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* cushion + bed cloth */}
      <ellipse cx={-160} cy={-158} rx={46} ry={34} fill="#B0286A" stroke="#6A1440" strokeWidth={1.5} />
      <ellipse cx={-160} cy={-158} rx={22} ry={16} fill="#2A4A9A" stroke="url(#rGold)" strokeWidth={3} />
      <path d="M-180 -104 L180 -104 L170 -88 L-190 -88Z" fill="#7A1A4A" opacity={0.9} />
      <path d="M-180 -104 L180 -104" stroke="url(#rGold)" strokeWidth={3} />

      {/* ---- VISHNU reclining ---- */}
      <g transform={`translate(0,${br})`}>

        {/* legs in yellow pitambar, extended to the right */}
        <path d="M-60 -170 Q40 -178 150 -138 L160 -112 Q40 -110 -60 -112Z" fill="#F2B82A" stroke="#B07A10" strokeWidth={1.5} />
        <path d="M-40 -150 Q50 -150 140 -126" stroke="#C88A14" strokeWidth={2} fill="none" />
        <path d="M-50 -132 Q40 -128 150 -118" stroke="#C88A14" strokeWidth={1.5} fill="none" opacity={0.7} />
        <path d="M-56 -112 L-30 -112 L-20 -92 L-46 -90Z" fill="#2A5AA8" />
        <ellipse cx={168} cy={-126} rx={16} ry={9} fill={VS.skin} stroke={VS.line} />
        <ellipse cx={162} cy={-114} rx={15} ry={8} fill={VS.skin} stroke={VS.line} />
        <path d="M150 -132 L156 -110" stroke="url(#rGold)" strokeWidth={3} />
        {/* torso: half-raised, leaning on the cushion */}
        <path d="M-150 -196 Q-150 -150 -120 -112 L-50 -114 Q-36 -150 -60 -196 Q-104 -214 -150 -196Z" fill={VS.skin} stroke={VS.line} strokeWidth={1.2} />
        {/* neck: one thick piece from under the chin into the shoulders, so head and body stay joined */}
        <path d={`M${HX + 4} ${HY + 22} Q${HX + 10} ${HY + 44} -112 -192`} stroke={VS.line} strokeWidth={27} strokeLinecap="round" fill="none" />
        <path d={`M${HX + 4} ${HY + 22} Q${HX + 10} ${HY + 44} -112 -192`} stroke={VS.skin} strokeWidth={24} strokeLinecap="round" fill="none" />
        <path d={`M${HX + 12} ${HY + 30} Q${HX + 18} ${HY + 44} -104 -194`} stroke={VS.skinD} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
        <path d="M-130 -170 Q-112 -160 -96 -170" stroke={VS.skinD} strokeWidth={1.5} fill="none" />
        <path d="M-150 -190 Q-100 -150 -56 -122" stroke="#E8762B" strokeWidth={9} fill="none" />
        {/* necklaces + vaijayanti mala */}
        <path d="M-128 -202 Q-104 -176 -78 -200" stroke="url(#rGold)" strokeWidth={5} fill="none" />
        <path d={`M-134 -200 Q-110 ${-120} -64 -200`} stroke="#2E8A4A" strokeWidth={2} fill="none" />
        {Array.from({ length: 12 }, (_, i) => { const t = i / 11; return <circle key={i} cx={-134 + 70 * t} cy={-200 + Math.sin(t * Math.PI) * 76} r={3} fill={['#E8402A', '#F2E8D8', '#E8A020'][i % 3]} />; })}
        <path d="M-118 -114 L-52 -116" stroke="url(#rGold)" strokeWidth={6} />
        {/* LEFT shoulder (cushion side), arm 1: upper arm down onto the cushion, long forearm lying forward along the bed */}
        <Limb pts={[[-140, -190], [-178, -146], [-96, -100]]} w={16} c={VS.skin} line={VS.line} />
        <Hand x={-89} y={-98} c={VS.skin} line={VS.line} />
        {/* LEFT shoulder, arm 2: rises up on the far side of the head holding the spinning Sudarshan chakra */}
        <Limb pts={[[-142, -198], [-184, -226], [-196, -270]]} w={15} c={VS.skinD} line={VS.line} />
        <Hand x={-197} y={-276} c={VS.skinD} line={VS.line} />
        <g transform="translate(-197,-298)"><circle r={26} fill="url(#chakraGlow)" opacity={0.8} /><Chakra spin={f * 6} glow={0.9} r={17} /></g>
        {/* RIGHT shoulder, arm 3: upper arm forward, forearm lifts the shankh */}
        <Limb pts={[[-70, -198], [-30, -206], [-8, -244]]} w={17} c={VS.skin} line={VS.line} />
        <Hand x={-5} y={-250} c={VS.skin} line={VS.line} />
        <g transform="translate(0,-264) rotate(-10) scale(1.1)"><Shankh /></g>
        {/* RIGHT shoulder, arm 4: rests along the body on the knee */}
        <Limb pts={[[-68, -188], [6, -176], [84, -170]]} w={16} c={VS.skin} line={VS.line} />
        <Hand x={91} y={-169} c={VS.skin} line={VS.line} />
        {/* head with halo and royal crown */}
        <circle cx={HX} cy={HY - 10} r={58 * halo} fill="#FFE8A0" opacity={0.35} />
        <circle cx={HX} cy={HY - 10} r={46 * halo} fill="#FFF2C0" opacity={0.4} />
        <g transform={`translate(${HX},${HY}) rotate(-8) scale(0.92)`}>
          <Talk value={talk}><Face {...VS} tilak="vaishnav" eyes="calm" blink={blink} lip="#B04A5A"><RoyalMukut y={-30} w={36} h={52} />{feather && <PeacockFeather f={f} />}</Face></Talk>
        </g>
        <Sparkle x={HX + 30} y={HY - 92} r={9} />
      </g>

      {/* front coil over the bed edge */}
      <Coil y={-14} rx={245} ry={26} w={26} f={f} k={3} />

      {/* ---- LAKSHMI seated at his feet ---- */}
      {lakshmi && (
        <g transform={`translate(196,${-96 + br * 0.6})`}>
          <circle cy={-142} r={44} fill="#FFE8A0" opacity={0.35} />
          {/* seated: saree spread in a rounded mound with gold-bordered pleats */}
          <path d="M-66 0 Q-74 -36 -44 -52 Q0 -64 44 -52 Q74 -36 70 0Z" fill="#C81E2E" stroke="#8A1020" strokeWidth={1.5} />
          {[-40, -20, 0, 20, 40].map((px) => <path key={px} d={`M${px * 0.4} -50 Q${px * 0.9} -24 ${px * 1.3} 0`} stroke="#9A1424" strokeWidth={1.6} fill="none" />)}
          <path d="M-66 0 Q0 8 70 0" stroke="url(#rGold)" strokeWidth={5} fill="none" />
          <path d="M-56 -30 Q0 -40 60 -30" stroke="#E8B020" strokeWidth={2.2} fill="none" />
          {/* torso + green blouse + pallu */}
          <path d="M-28 -52 Q-34 -88 -26 -116 L26 -116 Q34 -88 28 -52Z" fill="#C81E2E" stroke="#8A1020" strokeWidth={1} />
          <path d="M-26 -118 Q0 -124 26 -118 L25 -96 Q0 -90 -25 -96Z" fill="#2E8A4A" />
          <path d="M-14 -96 Q0 -92 14 -96 L12 -76 Q0 -72 -12 -76Z" fill={LS.skin} />
          <path d="M-28 -118 Q0 -84 22 -54 L32 -60 Q10 -94 -16 -122Z" fill="#E03040" stroke="url(#rGold)" strokeWidth={2} />
          <path d="M-18 -122 Q0 -104 18 -122" stroke="url(#rGold)" strokeWidth={4} fill="none" />
          {Array.from({ length: 9 }, (_, i) => { const t = i / 8; return <circle key={i} cx={-16 + 32 * t} cy={-120 + Math.sin(t * Math.PI) * 18} r={1.8} fill="url(#rPearl)" />; })}
          {/* back arms: lotus (left) and blessing (right), angled out like a fan */}
          <Limb pts={[[-24, -112], [-52, -134], [-60, -164]]} w={10} c={LS.skin} line={LS.line} />
          <g transform="translate(-62,-176)"><Padma s={1.05} /></g>
          <Limb pts={[[24, -112], [52, -132], [58, -160]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={58} y={-166} r={7} c={LS.skin} line={LS.line} />
          {/* front arms: left reaches to press his feet, right rests on her knee */}
          <Limb pts={[[-22, -102], [-42, -80], [-70, -64]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={-74} y={-62} r={7} c={LS.skin} line={LS.line} />
          <Limb pts={[[22, -102], [34, -76], [26, -50]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={25} y={-46} r={7} c={LS.skin} line={LS.line} />
          {/* head */}
          <g transform="translate(0,-150) scale(0.78)"><Talk value={talkL}><Face {...LS} female tilak="bindi" lip="#C0303A" eyes="calm" blink={blink}><RoyalMukut y={-28} w={35} h={46} /></Face></Talk></g>
        </g>
      )}
      {lakshmi && <g transform={`translate(${118},${-60})`}><Padma s={0.9} /></g>}
    </g>
  );
};
