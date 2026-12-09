// "राम ने लक्ष्मण को मृत्युदंड क्यों दिया?" — 2D flat-vector, cinematic camera (rules 52-55). Voice trimmed by O s.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Defs } from './deva';
import { Figure, BRAHMA } from './deva2';
import { RoyalRishi } from './royal';
import { BgPalace, BgGhat, BgForest } from './bgs';
import { Naag } from './animals';
import { CosmosBg, DivineAura } from './sadashiv2d';
import { Kshirsagar } from './sheet-tridev2d';
import { RAM_RAJA, LAKSHMAN, LAKSHMAN_NAMASTE, KAAL_TAPASVI, KAAL_TRUE, DURVASA, BgDwar, PetalRain, SarayuFront, KaalChakra } from './ramlak2d';
import { mouth } from './kit';
import { TOTAL } from './data';

const FPS = 30, O = 0.55;
type SP = { t0: number; dur: number };
const ease = (k: number) => { const x = Math.max(0, Math.min(1, k)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
type Cam = [number, number, number];

/** one filmed shot: eased camera move (x,y = look-at point in the 540x960 world, z = zoom), handheld float,
 *  parallax (bg moves less than the action layer), optional cosmos HTML backdrop, flash, shake and colour grade. */
const Shot: React.FC<{ dur: number; from: Cam; to?: Cam; cosmos?: boolean; bg?: React.ReactNode; children?: React.ReactNode; fg?: React.ReactNode;
  ui?: React.ReactNode; flashAt?: number[]; shakeAt?: number[]; grade?: string; dim?: number; fadeIn?: number }> =
  ({ dur, from, to, cosmos, bg, children, fg, ui, flashAt = [], shakeAt = [], grade, dim = 0, fadeIn = 0 }) => {
  const f = useCurrentFrame(), k = ease(f / Math.max(1, dur - 1)), T2 = to ?? from;
  const x = lerp(from[0], T2[0], k) + Math.sin(f / 37) * 2.2, y = lerp(from[1], T2[1], k) + Math.sin(f / 29 + 1) * 1.8, z = lerp(from[2], T2[2], k);
  let sx = 0, sy = 0;
  for (const a of shakeAt) { const d = f - a * FPS; if (d >= 0 && d < 12) { const p = 1 - d / 12; sx += Math.sin(d * 2.7) * 9 * p; sy += Math.cos(d * 3.1) * 7 * p; } }
  let fl = 0;
  for (const a of flashAt) { const d = f - a * FPS; if (d >= 0 && d < 10) fl = Math.max(fl, 1 - d / 10); }
  const zb = 1 + (z - 1) * 0.55, xb = 270 + (x - 270) * 0.6, yb = 480 + (y - 480) * 0.6;
  const op = fadeIn ? interpolate(f, [0, fadeIn], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return (
    <AbsoluteFill style={{ background: '#05040a', filter: grade, opacity: op }}>
      {cosmos && <CosmosBg f={f + 300} zoom={zb * 0.95} />}
      <svg viewBox="0 0 540 960" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Defs />
        <g transform={`translate(${270 + sx},${480 + sy})`}>
          <g transform={`scale(${zb}) translate(${-xb},${-yb})`}>{bg}</g>
          <g transform={`scale(${z}) translate(${-x},${-y})`}>{children}</g>
          <g transform={`scale(${z * 1.25}) translate(${-x},${-y})`}>{fg}</g>
        </g>
        {dim > 0 && <rect width={540} height={960} fill="#000" opacity={dim} />}
        {ui}
        {fl > 0 && <rect width={540} height={960} fill="#FFF6E0" opacity={fl * 0.85} />}
      </svg>
    </AbsoluteFill>
  );
};
/** small white pill with a bullet (names, time jumps, places, sources) */
const Pill: React.FC<{ t: string; y?: number; delay?: number }> = ({ t, y = 300, delay = 6 }) => {
  const f = useCurrentFrame(), k = ease((f - delay) / 8);
  const w = 26 + t.length * 9.6;
  return (
    <g opacity={k} transform={`translate(270,${y + (1 - k) * 8})`}>
      <rect x={-w / 2} y={-17} width={w} height={34} rx={17} fill="#FBF7EE" stroke="#161616" strokeWidth={2.5} />
      <text x={0} y={7} textAnchor="middle" fontFamily="HindD" fontWeight={700} fontSize={18} fill="#161616">{'• ' + t}</text>
    </g>
  );
};
const useAbs = (t0: number) => { const f = useCurrentFrame(); return { f, t: t0 + f / FPS }; };
const Embers: React.FC<{ f: number; c?: string; n?: number }> = ({ f, c = '#FF8A3A', n = 18 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const x = (i * 71.3) % 540 + Math.sin(f / 15 + i) * 14, y = 960 - ((f * (1 + (i % 3) * 0.5) + i * 53) % 1000); return <circle key={i} cx={x} cy={y} r={1.4 + (i % 3)} fill={c} opacity={0.6} />; })}</g>
);
const Lightning: React.FC<{ f: number; at: number; x?: number }> = ({ f, at, x = 380 }) => {
  const d = f - at; if (d < 0 || d > 7) return null;
  return <path d={`M${x} 0 L${x - 30} 140 L${x + 10} 150 L${x - 40} 320`} stroke="#E8F0FF" strokeWidth={4 - d * 0.4} fill="none" opacity={1 - d / 8} />;
};
/** night version of the court: red dramatic light */
const CourtNight: React.FC<{ f: number; throne?: boolean }> = ({ f, throne = true }) => (
  <g><BgPalace f={f} throne={throne} /><rect width={540} height={960} fill="#3A0008" opacity={0.35} /><Embers f={f} n={14} /></g>
);
/** Ayodhya in Ram Rajya: morning sky, golden domes and flags, Sarayu in front */
const Ayodhya: React.FC<{ f: number; dusk?: boolean }> = ({ f, dusk }) => (
  <g>
    <defs><linearGradient id="aySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#3A2050' : '#7FB6EA'} /><stop offset="1" stopColor={dusk ? '#F09A5A' : '#FBE6C0'} /></linearGradient></defs>
    <rect width={540} height={960} fill="url(#aySky)" />
    <circle cx={420} cy={dusk ? 420 : 170} r={46} fill={dusk ? '#FFB060' : '#FFF2C0'} opacity={0.95} />
    {Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={((i * 150 + f * 0.25) % 760) - 110} cy={120 + (i % 3) * 50} rx={70} ry={18} fill="#FFFFFF" opacity={0.75} />)}
    {[[60, 470, 70], [150, 430, 95], [270, 380, 130], [390, 430, 95], [480, 470, 70]].map(([x, y, h], i) => (
      <g key={i}>
        <rect x={x - h * 0.45} y={y} width={h * 0.9} height={560 - y} fill={i === 2 ? '#F2D9A8' : '#E8C890'} stroke="#B88A50" strokeWidth={1.2} />
        <path d={`M${x - h * 0.45} ${y} Q${x} ${y - h} ${x + h * 0.45} ${y}Z`} fill="url(#rGold)" stroke="#9A6414" strokeWidth={1} />
        <line x1={x} y1={y - h} x2={x} y2={y - h - 34} stroke="#6A4A2A" strokeWidth={2} />
        <path d={`M${x} ${y - h - 34} q14 ${4 + Math.sin(f / 6 + i) * 4} 26 ${2 + Math.sin(f / 5 + i) * 3} L${x} ${y - h - 18}Z`} fill="#E8762B" />
        {Array.from({ length: 3 }).map((_, j) => <rect key={j} x={x - h * 0.3 + j * h * 0.22} y={y + 40} width={h * 0.12} height={h * 0.3} rx={h * 0.06} fill="#7A4A22" />)}
      </g>))}
    <rect y={560} width={540} height={400} fill="#4A6A9A" />
    {Array.from({ length: 6 }).map((_, r) => <path key={r} d={Array.from({ length: 26 }).map((__, i) => `${i ? 'L' : 'M'}${-10 + i * 23} ${575 + r * 40 + Math.sin(i / 2 + f / 12 + r) * 3}`).join(' ')} stroke="#FFFFFF" strokeWidth={1.3} fill="none" opacity={0.45} />)}
  </g>
);
const walkBob = (f: number) => -Math.abs(Math.sin(f / 5)) * 6;

/* ================= scenes (times in ORIGINAL srt seconds; shifted by O in the list) ================= */
// 1 hook: Ram, angry, court at night — "लक्ष्मण,"
const S1: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 430, 2.6]} to={[270, 420, 2.9]} bg={<CourtNight f={f} />} flashAt={[0]}>
    <Figure x={270} y={840} s={0.88} f={f} look={RAM_RAJA} talk={mouth('ram', t)} />
  </Shot>); };
// 2 "मैं तुम्हें मृत्यु दंड देता हूँ" — two-shot, zoom + impact on मृत्युदंड
const S2: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 520, 1.1]} to={[270, 470, 1.35]} bg={<CourtNight f={f} throne={false} />} flashAt={[1.2]} shakeAt={[1.2]}>
    <Figure x={160} y={840} s={0.78} f={f} look={RAM_RAJA} talk={mouth('ram', t)} />
    <Figure x={400} y={850} s={0.74} f={f} look={LAKSHMAN_NAMASTE} />
  </Shot>); };
// 3 "ये शब्द खुद श्री राम के थे"
const S3: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[230, 470, 1.6]} to={[290, 450, 1.85]} bg={<CourtNight f={f} />} ui={<Pill t="श्री राम" />}>
    <Figure x={270} y={840} s={0.88} f={f} look={RAM_RAJA} />
  </Shot>); };
// 4 "उसी लक्ष्मण के लिए जो 14 साल उनकी परछाईं बनकर रहे" — vanvas flashback, walking through forest
const S4: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = f / dur; return (
  <Shot dur={dur} from={[300, 560, 1.15]} to={[240, 540, 1.3]} bg={<BgForest f={f} time="day" />} ui={<Pill t="14 वर्ष वनवास" />} grade="sepia(0.25) saturate(1.1)">
    <g transform={`translate(${lerp(-40, 60, k)},${walkBob(f)})`}><Figure x={300} y={860} s={0.62} f={f} look={{ ...RAM_RAJA, arms: LAKSHMAN.arms }} /></g>
    <g transform={`translate(${lerp(-40, 60, k)},${walkBob(f + 7)})`}><Figure x={150} y={870} s={0.6} f={f} look={LAKSHMAN} /></g>
  </Shot>); };
// 5 "आखिर क्यों?" — Lakshman close-up
const S5: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 440, 2.0]} to={[270, 425, 2.6]} bg={<CourtNight f={f} throne={false} />}>
    <Figure x={270} y={840} s={0.88} f={f} look={LAKSHMAN_NAMASTE} />
  </Shot>); };
// 6 "अपराध किया था या ये कोई और ही खेल था?" — shadow of time
const S6: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} cosmos from={[270, 460, 1.0]} to={[270, 430, 1.25]} dim={0.1}>
    <circle cx={270} cy={480} r={210} fill="url(#softGlow)" opacity={0.35} />
    <g transform="translate(270,880) scale(1.4)"><KaalChakra f={f * 2} r={170} /></g>
    <g opacity={0.85}><Figure x={270} y={860} s={0.8} f={f} look={KAAL_TRUE(f)} /></g>
  </Shot>); };
// 7 "जवाब आखिर में मिलेगा और वो आपको हिला देगा" — Sarayu teaser, crane down
const S7: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 330, 1.3]} to={[270, 560, 1.15]} bg={<BgGhat f={f} time="sunset" />} fg={<PetalRain f={f} n={14} />}>
    <Figure x={270} y={900} s={0.8} f={f} look={LAKSHMAN_NAMASTE} />
    <SarayuFront f={f} y={700} />
  </Shot>); };
// 8 "रावण वध के बाद अयोध्या में राम राज्य था" — aerial Ayodhya
const S8: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 380, 1.35]} to={[270, 470, 1.05]} bg={<Ayodhya f={f} />} ui={<Pill t="अयोध्या • राम राज्य" />}>
    <g />
  </Shot>); };
// 9 "एक दिन महल के द्वार पर एक तपस्वी आया" — tapasvi walks up to the gate
const S9: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / (dur * 0.85)); return (
  <Shot dur={dur} from={[300, 520, 1.1]} to={[300, 480, 1.3]} bg={<BgDwar f={f} />}>
    <g transform={`translate(${lerp(260, 0, k)},${k < 1 ? walkBob(f) : 0})`}><Figure x={300} y={850} s={0.82} f={f} look={KAAL_TAPASVI} /></g>
  </Shot>); };
// 10 "आंखों में अजीब सी ठंडक थी" — extreme close-up on the eyes
const S10: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 450, 2.8]} to={[270, 440, 4.0]} bg={<BgDwar f={f} />} grade="saturate(0.7) hue-rotate(-10deg)">
    <Figure x={270} y={840} s={0.88} f={f} look={KAAL_TAPASVI} />
  </Shot>); };
// 11 Kaal: "राम, मुझे आपसे अकेले में बात करनी है। शर्त ये है बीच में कोई आया" — chamber two-shot
const S11: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[200, 470, 1.6]} to={[300, 470, 1.6]} bg={<BgPalace f={f} throne={false} />} ui={<Pill t="काल की शर्त" />}>
    <Figure x={160} y={850} s={0.8} f={f} look={KAAL_TAPASVI} talk={mouth('kal', t)} />
    <Figure x={390} y={850} s={0.8} f={f} look={RAM_RAJA} />
  </Shot>); };
// 12 "तो उसे मृत्यु दंड देना होगा" — Kaal close-up, red pulse
const S12: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 440, 2.2]} to={[270, 430, 2.7]} bg={<BgPalace f={f} throne={false} />} grade="saturate(0.8)" flashAt={[0.3]}>
    <rect x={-200} y={-200} width={940} height={1400} fill="#5A0010" opacity={0.25 + 0.1 * Math.sin(f / 4)} />
    <Figure x={270} y={840} s={0.88} f={f} look={KAAL_TAPASVI} talk={mouth('kal', t)} />
  </Shot>); };
// 13 "राम ने वचन दे दिया" — Ram raises his hand: vow glow
const S13: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 450, 1.8]} to={[270, 440, 2.1]} bg={<BgPalace f={f} throne={false} />}>
    <circle cx={310} cy={360} r={50 + Math.sin(f / 5) * 6} fill="url(#softGlow)" opacity={ease(f / 20)} />
    <Figure x={270} y={840} s={0.88} f={f} look={RAM_RAJA} />
  </Shot>); };
// 14 "और द्वार पर पहरा दिया लक्ष्मण ने" — doors close behind Lakshman
const S14: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 540, 1.05]} to={[270, 500, 1.25]} bg={<BgDwar f={f} open={lerp(0.4, 0, ease(f / dur))} />} ui={<Pill t="लक्ष्मण • द्वार पर पहरा" />}>
    <Figure x={270} y={860} s={0.84} f={f} look={LAKSHMAN} />
  </Shot>); };
// 15 "वो तपस्वी कोई साधारण संत नहीं था" — slow push on Kaal in shadow
const S15: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 480, 1.3]} to={[270, 440, 1.9]} bg={<BgPalace f={f} throne={false} />} dim={0.35} grade="saturate(0.6)">
    <Figure x={270} y={850} s={0.86} f={f} look={KAAL_TAPASVI} />
  </Shot>); };
// 16 "वो था स्वयं काल" — transformation into the true form, thunder
const S16: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const m = ease((f - 10) / 18); return (
  <Shot dur={dur} cosmos from={[270, 470, 1.2]} to={[270, 450, 1.45]} flashAt={[0.33, 1.4]} shakeAt={[1.4]} ui={<Pill t="स्वयं काल" />}>
    <g opacity={1 - m}><Figure x={270} y={850} s={0.86} f={f} look={KAAL_TAPASVI} /></g>
    <g opacity={m}><Figure x={270} y={850} s={0.86} f={f} look={KAAL_TRUE(f)} /></g>
    <Lightning f={f} at={42} />
  </Shot>); };
// 17 "तभी द्वार पर पहुंचे महर्षि दुर्वासा" — Durvasa storms in from the left
const S17: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / (dur * 0.8)); return (
  <Shot dur={dur} from={[230, 500, 1.1]} to={[250, 470, 1.25]} bg={<BgDwar f={f} />} ui={<Pill t="महर्षि दुर्वासा" />}>
    <g transform={`translate(${lerp(-260, 0, k)},${k < 1 ? walkBob(f) : 0})`}><Figure x={200} y={850} s={0.8} f={f} look={DURVASA} /></g>
    <Figure x={410} y={855} s={0.76} f={f} look={LAKSHMAN} />
  </Shot>); };
// 18 Durvasa: "लक्ष्मण, मुझे अभी राम से मिलना है। रोका तो"
const S18: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[290, 470, 1.35]} to={[300, 460, 1.5]} bg={<BgDwar f={f} />}>
    <Figure x={180} y={850} s={0.82} f={f} look={DURVASA} talk={mouth('dur', t)} />
    <Figure x={420} y={855} s={0.78} f={f} look={LAKSHMAN} />
  </Shot>); };
// 19 "पूरी अयोध्या को श्राप दे दूंगा" — curse threat: red storm
const S19: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 440, 2.0]} to={[270, 420, 2.6]} bg={<g><BgDwar f={f} /><rect width={540} height={960} fill="#6A0A0A" opacity={0.45} /></g>} flashAt={[0.1]} shakeAt={[0.1, 1.6]} grade="contrast(1.1)">
    <Lightning f={f} at={4} x={120} /><Lightning f={f} at={48} x={430} />
    <Figure x={270} y={840} s={0.88} f={f} look={DURVASA} talk={mouth('dur', t)} />
  </Shot>); };
// 20 "एक तरफ भाई का वचन" — Ram on the left
const S20: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[200, 460, 1.4]} to={[170, 450, 1.6]} bg={<BgPalace f={f} />} ui={<Pill t="भाई का वचन" />}>
    <Figure x={170} y={850} s={0.84} f={f} look={RAM_RAJA} />
  </Shot>); };
// 21 "दूसरी तरफ पूरी अयोध्या" — the city
const S21: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[340, 430, 1.25]} to={[260, 460, 1.1]} bg={<Ayodhya f={f} />} ui={<Pill t="पूरी अयोध्या" />}><g /></Shot>); };
// 22 "लक्ष्मण ने एक पल सोचा और खुद मौत चुन ली" — slow push into Lakshman's face
const S22: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 470, 1.3]} to={[270, 425, 2.7]} bg={<BgDwar f={f} />} grade="saturate(0.85)">
    <Figure x={270} y={850} s={0.86} f={f} look={LAKSHMAN} />
  </Shot>); };
// 23 "वो भीतर चले गए" — Lakshman walks into the dark doorway
const S23: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / dur); return (
  <Shot dur={dur} from={[270, 560, 1.0]} to={[270, 540, 1.1]} bg={<BgDwar f={f} open={0.5} />}>
    <g opacity={1 - ease((f - dur * 0.6) / (dur * 0.4)) * 0.8} transform={`translate(270,${lerp(880, 740, k) + walkBob(f)}) scale(${lerp(0.8, 0.5, k)}) translate(-270,0)`}><Figure x={270} y={0} s={1} f={f} look={LAKSHMAN} /></g>
  </Shot>); };
// 24 Lakshman: "भैया, महर्षि दुर्वासा द्वार पर हैं" — inside the chamber, Kaal and Ram turn
const S24: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 480, 1.1]} to={[300, 470, 1.25]} bg={<BgPalace f={f} throne={false} />}>
    <Figure x={130} y={850} s={0.7} f={f} look={KAAL_TAPASVI} />
    <Figure x={275} y={850} s={0.7} f={f} look={RAM_RAJA} />
    <Figure x={430} y={860} s={0.74} f={f} look={LAKSHMAN_NAMASTE} talk={mouth('lak', t)} />
  </Shot>); };
// 25 "राम जड़ हो गए। वचन टूट चुका था" — Ram frozen, Kaal vanishes, colour drains
const S25: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const g = ease(f / (dur * 0.6)); return (
  <Shot dur={dur} from={[270, 440, 2.0]} to={[270, 430, 2.4]} bg={<BgPalace f={f} throne={false} />} grade={`saturate(${1 - g * 0.75})`} shakeAt={[1.15]}>
    <g opacity={1 - g}><Figure x={110} y={850} s={0.8} f={f} look={KAAL_TAPASVI} /></g>
    <Figure x={270} y={840} s={0.88} f={f} look={RAM_RAJA} />
  </Shot>); };
// 26 "गुरु वशिष्ठ बोले, त्याग ही मृत्यु दंड के बराबर है"
const S26: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[300, 480, 1.15]} to={[230, 470, 1.4]} bg={<BgPalace f={f} />} ui={<Pill t="गुरु वशिष्ठ" />}>
    <RoyalRishi x={190} y={850} s={0.95} f={f} sit={false} robe="#F0EBDD" pothi={false} bless={0.5} />
    <Figure x={410} y={850} s={0.78} f={f} look={RAM_RAJA} />
  </Shot>); };
// 27 Ram: "लक्ष्मण, आज से मैं तुम्हारा त्याग करता हूँ" — close-up, tears
const S27: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); const ty = (f * 1.2) % 50; return (
  <Shot dur={dur} from={[270, 450, 2.2]} to={[270, 435, 2.6]} bg={<CourtNight f={f} throne={false} />} grade="saturate(0.8)">
    <Figure x={270} y={840} s={0.88} f={f} look={RAM_RAJA} talk={mouth('ram', t)} />
    {f > 30 && [-12, 12].map((dx) => <ellipse key={dx} cx={270 + dx} cy={436 + ty} rx={1.6} ry={2.6} fill="#BFE0FF" opacity={1 - ty / 50} />)}
  </Shot>); };
// 28 Lakshman: "भैया, आपका वचन मेरे प्राणों से बड़ा है"
const S28: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 460, 1.8]} to={[270, 440, 2.3]} bg={<CourtNight f={f} throne={false} />}>
    <Figure x={270} y={840} s={0.88} f={f} look={LAKSHMAN_NAMASTE} talk={mouth('lak', t)} />
  </Shot>); };
// 29 "लक्ष्मण सीधे सरयू के तट पर गए" — walking along the ghat
const S29: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = f / dur; return (
  <Shot dur={dur} from={[220, 520, 1.15]} to={[320, 520, 1.2]} bg={<BgGhat f={f} time="sunset" />} ui={<Pill t="सरयू तट" />}>
    <g transform={`translate(${lerp(-120, 120, k)},${walkBob(f)})`}><Figure x={230} y={760} s={0.62} f={f} look={LAKSHMAN} /></g>
  </Shot>); };
// 30 "ध्यान लगाया" — meditating in the water, crane down
const S30: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 360, 1.3]} to={[270, 520, 1.5]} bg={<BgGhat f={f} time="sunset" />}>
    <circle cx={270} cy={480} r={90} fill="url(#softGlow)" opacity={0.3 + 0.1 * Math.sin(f / 8)} />
    <Figure x={270} y={900} s={0.9} f={f} look={LAKSHMAN_NAMASTE} />
    <SarayuFront f={f} y={700} />
  </Shot>); };
// 31 "और जल में विलीन हो गए। देवताओं ने फूल बरसाए" — sinks into the light, petals
const S31: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / (dur * 0.8)); return (
  <Shot dur={dur} from={[270, 520, 1.3]} to={[270, 480, 1.15]} bg={<BgGhat f={f} time="sunset" />} fg={<PetalRain f={f} n={30} />}>
    <circle cx={270} cy={690} r={60 + k * 120} fill="url(#softGlow)" opacity={0.25 + k * 0.5} />
    <g transform={`translate(0,${k * 340})`} opacity={1 - k * 0.6}><Figure x={270} y={900} s={0.9} f={f} look={LAKSHMAN_NAMASTE} /></g>
    <SarayuFront f={f} y={700} />
  </Shot>); };
// 32 "यही था जवाब" — golden flash, source pill
const S32: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} cosmos from={[270, 480, 1.0]} to={[270, 480, 1.15]} flashAt={[0]} ui={<Pill t="वाल्मीकि रामायण • उत्तर कांड" y={560} delay={2} />}>
    <DivineAura f={f} cx={270} cy={480} r={260} />
  </Shot>); };
// 33 "काल असल में ब्रह्मा जी का संदेश लाया था" — Brahma on the lotus in the cosmos
const S33: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} cosmos from={[270, 520, 1.0]} to={[270, 470, 1.3]} ui={<Pill t="ब्रह्मा जी का संदेश" />}>
    <DivineAura f={f} cx={270} cy={480} r={260} />
    <g transform="translate(270,700)">{[-70, -40, -14, 14, 40, 70].map((a, i) => <path key={i} transform={`rotate(${a}) scale(1.2)`} d="M0 0 C-26 -30 -22 -96 0 -128 C22 -96 26 -30 0 0Z" fill={i % 2 ? '#F4A0C0' : '#EA86AC'} stroke="#B84D78" strokeWidth={1.4} />)}</g>
    <clipPath id="b33"><rect x={0} y={0} width={540} height={672} /></clipPath>
    <g clipPath="url(#b33)"><Figure x={270} y={800} s={0.68} f={f} look={BRAHMA} /></g>
    <g transform="translate(270,712)">{[-100, -62, -22, 22, 62, 100].map((a, i) => <path key={i} transform={`rotate(${a * 0.55}) translate(0,6)`} d="M0 0 C-30 -20 -28 -80 0 -104 C28 -80 30 -20 0 0Z" fill={i % 2 ? '#F9B8D0' : '#F29ABD'} stroke="#B84D78" strokeWidth={1.4} />)}</g>
    <g opacity={0.8}><Figure x={460} y={820} s={0.42} f={f} look={KAAL_TAPASVI} /></g>
  </Shot>); };
// 34 "धरती पर राम का समय पूरा हो चुका था" — Ram on the throne, wheel of time behind
const S34: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 470, 1.2]} to={[270, 450, 1.5]} bg={<BgPalace f={f} />} grade="sepia(0.2)">
    <g transform="translate(270,880)" opacity={0.6}><KaalChakra f={f} r={190} /></g>
    <Figure x={270} y={840} s={0.86} f={f} look={RAM_RAJA} />
  </Shot>); };
// 35 "शेषनाग के अवतार लक्ष्मण को सबसे पहले लौटना था" — Kshirsagar, Sheshnag rising behind Lakshman
const S35: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / (dur * 0.7)); return (
  <Shot dur={dur} cosmos from={[270, 560, 1.0]} to={[270, 480, 1.2]} ui={<Pill t="शेषनाग अवतार" />}>
    <Kshirsagar f={f} top={640} />
    <DivineAura f={f} cx={270} cy={450} r={260} />
    <g transform={`translate(0,${(1 - k) * 260})`}><Naag x={270} y={740} s={2.1} f={f} hoods={7} color="#4E8FA6" gold /></g>
    <Figure x={270} y={830} s={0.72} f={f} look={LAKSHMAN_NAMASTE} />
  </Shot>); };
// 36 "लक्ष्मण के बिना राम भी नहीं रुके" — Ram alone at the ghat, night
const S36: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} from={[270, 430, 1.0]} to={[270, 470, 1.35]} bg={<BgGhat f={f} time="night" />} grade="saturate(0.8)">
    <Figure x={270} y={760} s={0.66} f={f} look={RAM_RAJA} />
  </Shot>); };
// 37 "कुछ ही दिन बाद श्री राम भी सरयू में समा गए" — Ram into the water, light rises
const S37: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); const k = ease(f / (dur * 0.85)); return (
  <Shot dur={dur} from={[270, 500, 1.25]} to={[270, 420, 1.1]} bg={<BgGhat f={f} time="night" />} fg={<PetalRain f={f} n={22} />}>
    <rect x={262} y={0} width={16} height={700} fill="#FFE9A8" opacity={k * 0.5} />
    <circle cx={270} cy={690} r={60 + k * 140} fill="url(#softGlow)" opacity={0.2 + k * 0.6} />
    <g transform={`translate(0,${k * 340})`} opacity={1 - k * 0.5}><Figure x={270} y={900} s={0.9} f={f} look={RAM_RAJA} /></g>
    <SarayuFront f={f} y={700} />
  </Shot>); };
// 38 CTA "अपने उस भाई को ये भेजिए…" — Ram and Lakshman together in the cosmos
const S38: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} cosmos from={[270, 520, 1.05]} to={[270, 480, 1.25]} fadeIn={8}>
    <DivineAura f={f} cx={270} cy={440} r={300} />
    <Figure x={180} y={850} s={0.78} f={f} look={RAM_RAJA} />
    <Figure x={380} y={855} s={0.74} f={f} look={LAKSHMAN_NAMASTE} />
  </Shot>); };
// 39 follow + "जय श्री राम"
const S39: React.FC<SP> = ({ t0, dur }) => { const { f } = useAbs(t0); return (
  <Shot dur={dur} cosmos from={[270, 480, 1.25]} to={[270, 470, 1.4]} fg={<PetalRain f={f} n={20} />} ui={<Pill t="@sanatan_rahasya2" y={600} />}>
    <DivineAura f={f} cx={270} cy={440} r={300} />
    <Figure x={180} y={850} s={0.78} f={f} look={RAM_RAJA} />
    <Figure x={380} y={855} s={0.74} f={f} look={LAKSHMAN_NAMASTE} />
  </Shot>); };

const RAW: [number, number, React.FC<SP>][] = [
  [0, 2.2, S1], [2.2, 5.2, S2], [5.2, 8.2, S3], [8.2, 12.8, S4], [12.8, 16.0, S5], [16.0, 19.6, S6], [19.6, 24.3, S7], [24.3, 27.6, S8],
  [27.6, 31.6, S9], [31.6, 34.3, S10], [34.3, 40.6, S11], [40.6, 43.5, S12], [43.5, 46.1, S13], [46.1, 48.5, S14], [48.5, 51.6, S15],
  [51.6, 54.0, S16], [54.0, 56.2, S17], [56.2, 60.6, S18], [60.6, 63.4, S19], [63.4, 65.4, S20], [65.4, 68.0, S21], [68.0, 72.6, S22],
  [72.6, 74.2, S23], [74.2, 77.7, S24], [77.7, 81.4, S25], [81.4, 86.0, S26], [86.0, 90.0, S27], [90.0, 94.2, S28], [94.2, 97.8, S29],
  [97.8, 100.2, S30], [100.2, 102.6, S31], [102.6, 104.1, S32], [104.1, 107.6, S33], [107.6, 111.7, S34], [111.7, 115.0, S35],
  [115.0, 118.8, S36], [118.8, 122.6, S37], [122.6, 127.0, S38], [127.0, 999, S39],
];
export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = RAW.map(([s, e, C]) => ({ s: Math.max(0, +(s - O).toFixed(2)), e: Math.min(TOTAL, +(e - O).toFixed(2)), C }));
