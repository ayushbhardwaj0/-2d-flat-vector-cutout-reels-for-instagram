// Tridev Part 1 (2D, cosmos) character + set sheet: Sadashiva + Adi Shakti Ambika, Vishnu manifest, Anantashayana in Kshirsagar,
// Brahma seated in the navel lotus.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Defs, Vishnu, Om } from './deva';
import { Figure, DURGA, BRAHMA, Look } from './deva2';
import { Naag } from './animals';
import { useFonts } from './chrome';
import { Sadashiv2D, CosmosBg, DivineAura } from './sadashiv2d';

export const TRIDEV2D_SHEET_N = 4;
const Label: React.FC<{ t: string; sub: string }> = ({ t, sub }) => (
  <g><rect x={50} y={850} width={440} height={84} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={30} fill="#F5C451">{t}</text>
    <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text></g>);

/** Adi Shakti Ambika (Shiva Purana 2.1.6: many ornaments, many weapons, lotus eyes): eight arms, red-gold, tall crown, glow */
export const AMBIKA: Look = { ...DURGA, cloth: '#B8141E', clothD: '#8A0E16', sash: '#E8A21E' };

/** milky Kshirsagar: cream-white ocean with moving wave crests, mist, glow on the horizon */
export const Kshirsagar: React.FC<{ f: number; top?: number }> = ({ f, top = 600 }) => (
  <g>
    <defs>
      <linearGradient id="ksh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9D3EA" stopOpacity="0.55" /><stop offset="0.12" stopColor="#EEF0F6" /><stop offset="0.5" stopColor="#FBF8F0" /><stop offset="1" stopColor="#E2E4EE" /></linearGradient>
      <linearGradient id="kshMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0" /><stop offset="1" stopColor="#F4F2FA" stopOpacity="0.75" /></linearGradient>
    </defs>
    <rect x={-20} y={top - 90} width={580} height={92} fill="url(#kshMist)" />
    <rect x={-20} y={top} width={580} height={960 - top + 20} fill="url(#ksh)" />
    {Array.from({ length: 9 }).map((_, r) => {
      const y = top + 14 + r * r * 5.5, amp = 2 + r * 0.9, ph = f / (14 - r * 0.6) + r;
      const d = Array.from({ length: 28 }).map((__, i) => { const x = -20 + i * 22; return `${i ? 'L' : 'M'}${x} ${y + Math.sin(x / (26 + r * 6) + ph) * amp}`; }).join(' ');
      return <path key={r} d={d} stroke={r % 2 ? '#C9D2E2' : '#FFFFFF'} strokeWidth={1.4 + r * 0.35} fill="none" opacity={0.85} />;
    })}
    {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={((i * 140 + f * 0.6) % 700) - 80} cy={top + 6} rx={90} ry={10} fill="#FFFFFF" opacity={0.5} />)}
    {Array.from({ length: 26 }).map((_, i) => { const x = ((i * 53.7) % 540), y = top + 20 + ((i * 37.3) % (960 - top)); return <ellipse key={'s' + i} cx={x + Math.sin(f / 20 + i) * 6} cy={y} rx={10 + (i % 4) * 4} ry={1.6} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.abs(Math.sin(f / 9 + i))} />; })}
  </g>
);

/** Sheshnag bed: three long coils on the ocean + seven-hood canopy at the head end */
const Sheshnag: React.FC<{ f: number }> = ({ f }) => {
  const c = '#4E8FA6', d = '#1E4A5A';
  return (
    <g>
      {[0, 1, 2].map((i) => <ellipse key={i} cx={310} cy={650 - i * 16} rx={200 - i * 8} ry={20} fill={i % 2 ? '#3A7890' : c} stroke={d} strokeWidth={1.6} />)}
      {[0, 1, 2].map((i) => Array.from({ length: 12 }).map((_, k) => <path key={i + '-' + k} d={`M${130 + k * 30} ${650 - i * 16 - 6} q6 -6 12 0`} stroke="#E8D8A0" strokeWidth={1.2} fill="none" opacity={0.5} />))}
      <Naag x={150} y={652} s={1.15} f={f} hoods={7} color={c} gold />
    </g>
  );
};

/** big lotus: back petals behind, front petals in front (so a standing figure reads as seated inside it) */
const LotusBack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-70, -40, -14, 14, 40, 70].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M0 0 C-26 -30 -22 -96 0 -128 C22 -96 26 -30 0 0Z" fill={i % 2 ? '#F4A0C0' : '#EA86AC'} stroke="#B84D78" strokeWidth={1.4} />)}
  </g>
);
const LotusFront: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-100, -62, -22, 22, 62, 100].map((a, i) => <path key={i} transform={`rotate(${a * 0.55}) translate(0,6)`} d="M0 0 C-30 -20 -28 -80 0 -104 C28 -80 30 -20 0 0Z" fill={i % 2 ? '#F9B8D0' : '#F29ABD'} stroke="#B84D78" strokeWidth={1.4} />)}
    <ellipse cx={0} cy={8} rx={70} ry={14} fill="url(#rGold)" opacity={0.9} />
    <circle cy={0} r={140} fill="url(#softGlow)" opacity={0.18 + 0.06 * Math.sin(f / 12)} />
  </g>
);

export const TridevSheet2D: React.FC = () => {
  useFonts();
  const fr = useCurrentFrame(), panel = Math.min(TRIDEV2D_SHEET_N - 1, Math.floor(fr / 10)), f = 40 + fr;
  return (
    <AbsoluteFill style={{ background: '#05040c' }}>
      <CosmosBg f={f} />
      <svg viewBox="0 0 540 960" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Defs />
        {panel === 0 && <>
          <DivineAura f={f} cx={270} cy={470} r={300} />
          <Sadashiv2D x={180} y={800} s={0.6} f={f} />
          <ellipse cx={400} cy={796} rx={80} ry={14} fill="url(#softGlow)" opacity={0.9} />
          <Figure x={400} y={790} s={0.62} f={f} look={AMBIKA} />
          <Label t="सदाशिव और आदिशक्ति अंबिका" sub="सृष्टि से पहले, ब्रह्मांड के बाहर" />
        </>}
        {panel === 1 && <>
          <DivineAura f={f} cx={270} cy={430} r={280} />
          <ellipse cx={270} cy={812} rx={120} ry={18} fill="url(#softGlow)" opacity={0.9} />
          <Vishnu x={270} y={808} s={0.9} f={f} halo={1} armsUp={0.5} chakraGlow={1} />
          <Om x={270} y={110} f={f} size={36} />
          <Label t="भगवान विष्णु प्रकट" sub="नीला वर्ण • चार भुजाएँ • शंख, चक्र, गदा, पद्म" />
        </>}
        {panel === 2 && <>
          <Kshirsagar f={f} top={560} />
          <Sheshnag f={f} />
          <g transform="translate(480,622) rotate(-82)"><Vishnu x={0} y={0} s={0.6} f={f} armsUp={0} chakraGlow={0.8} blink /></g>
          <Label t="क्षीर सागर • शेषशायी नारायण" sub="दूध जैसा समुद्र • शेषनाग की शय्या • योगनिद्रा" />
        </>}
        {panel === 3 && <>
          <Kshirsagar f={f} top={820} />
          <path d={`M270 980 C ${250 + Math.sin(f / 30) * 10} 900 300 800 270 690`} stroke="#3E8E4E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <DivineAura f={f} cx={270} cy={480} r={260} />
          <LotusBack x={270} y={690} s={1.25} />
          <clipPath id="brClip"><rect x={0} y={0} width={540} height={668} /></clipPath>
          <g clipPath="url(#brClip)"><Figure x={270} y={790} s={0.66} f={f} look={BRAHMA} /></g>
          <LotusFront x={270} y={700} s={1.05} f={f} />
          <Label t="कमल पर ब्रह्मा" sub="विष्णु की नाभि से कमल • चार मुख • वेद, माला, कमंडल" />
        </>}
      </svg>
    </AbsoluteFill>
  );
};

/** 8 s motion test: breathing, blinking, sway, camera push / drift (no story) */
export const BreathTest: React.FC = () => {
  useFonts();
  const fr = useCurrentFrame(), f = fr, A = fr < 120;
  const k = A ? fr / 120 : (fr - 120) / 120;
  const e = k * k * (3 - 2 * k);
  const zoom = A ? 1 + 0.18 * e : 1.25 - 0.2 * e, cx = A ? 270 - 20 * e : 270, cy = A ? 560 : 500 - 30 * e;
  return (
    <AbsoluteFill style={{ background: '#05040c' }}>
      <CosmosBg f={f} zoom={1 + 0.05 * e} />
      <svg viewBox="0 0 540 960" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Defs />
        <g transform={`translate(270,480) scale(${zoom}) translate(${-cx},${-cy + 80})`}>
          {A ? <>
            <DivineAura f={f} cx={270} cy={470} r={300} />
            <Sadashiv2D x={180} y={800} s={0.6} f={f} />
            <ellipse cx={400} cy={796} rx={80} ry={14} fill="url(#softGlow)" opacity={0.9} />
            <Figure x={400} y={790} s={0.62} f={f} look={AMBIKA} />
          </> : <>
            <DivineAura f={f} cx={270} cy={430} r={280} />
            <ellipse cx={270} cy={812} rx={120} ry={18} fill="url(#softGlow)" opacity={0.9} />
            <Vishnu x={270} y={808} s={0.9} f={f} halo={1} armsUp={0.5} chakraGlow={1} />
          </>}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
