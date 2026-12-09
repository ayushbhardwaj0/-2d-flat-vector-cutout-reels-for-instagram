// "राम ने लक्ष्मण को मृत्युदंड क्यों दिया?" in 2D: characters, sets and an 8-panel approval sheet.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Defs, Palm } from './deva';
import { Figure, Face, Look, Mukut, Bow, Arrow, RAM, LongHair, Kamandal } from './deva2';
import { RoyalRishi } from './royal';
import { BgPalace, BgGhat } from './bgs';
import { useFonts } from './chrome';
import { CosmosBg, DivineAura } from './sadashiv2d';
import { Kshirsagar } from './sheet-tridev2d';
import { Naag } from './animals';

/* ---------------- characters ---------------- */
const rSk = { skin: '#4F86B8', skinD: '#3D6E9E', line: '#1E3A5E' };
const lSk = { skin: '#F0C49A', skinD: '#D9A87C', line: '#8A5A3A' };
const kSk = { skin: '#9A98A4', skinD: '#7E7C88', line: '#3A3844' };
const kdSk = { skin: '#262A40', skinD: '#1A1D30', line: '#08090F' };

const Quiver: React.FC = () => (
  <g transform="translate(-40,-330) rotate(-18)">
    <rect x={-10} y={-70} width={20} height={90} rx={6} fill="#8A5A30" stroke="#5A3418" strokeWidth={1} />
    {[-6, 0, 6].map((x) => <g key={x} transform={`translate(${x},-74)`}><path d="M-3 0 L0 -12 L3 0Z" fill="#C8CDD6" /></g>)}
  </g>
);
const Danda: React.FC<{ c?: string }> = ({ c = '#6A4A2A' }) => (
  <g><rect x={-3} y={-170} width={6} height={250} rx={3} fill={c} stroke="#2A1A0A" strokeWidth={1} />
    <circle cy={-172} r={7} fill="#2A2A34" stroke="#888" strokeWidth={1} /></g>
);

/** Shri Ram as king of Ayodhya (Ram Rajya): shyam-blue, gold crown, yellow pitambar, bow on back, open hand for speaking */
export const RAM_RAJA: Look = {
  ...RAM,
  back: <><LongHair c="#1A1630" /><g transform="translate(40,-330) rotate(18)"><path d="M0 -110 Q24 0 0 110" stroke="#7A4A1E" strokeWidth={5} fill="none" /><line x1={0} y1={-110} x2={0} y2={110} stroke="#EDE6D6" strokeWidth={1} /></g></>,
  arms: [
    { x: -50, a1: 18, a2: -8, front: true, item: <Palm skin={rSk.skin} line={rSk.line} /> },
    { x: 50, a1: -34, a2: -60, front: true, item: <Palm skin={rSk.skin} line={rSk.line} /> },
  ],
};
/** Lakshman: fair golden skin, smaller crown, saffron-red dhoti, quiver on back, bow + arrow (gate guard) */
export const LAKSHMAN: Look = {
  ...lSk, lower: 'dhoti', cloth: '#D9532B', clothD: '#A83A1C', sash: '#F4C63A',
  back: <><LongHair c="#1A1630" /><Quiver /></>,
  arms: [
    { x: -50, a1: 22, a2: -6, front: true, item: <Bow /> },
    { x: 50, a1: -20, a2: 10, front: true, item: <Arrow /> },
  ],
  head: <Face {...lSk} tilak="red"><Mukut y={-30} w={30} h={48} /></Face>,
};
/** Lakshman with folded hands (dhyan at Sarayu / "भैया, आपका वचन…") */
export const LAKSHMAN_NAMASTE: Look = {
  ...LAKSHMAN,
  arms: [
    { x: -50, a1: -15, a2: -130, front: true, item: <Palm skin={lSk.skin} line={lSk.line} /> },
    { x: 50, a1: 15, a2: 130, front: true, item: <Palm skin={lSk.skin} line={lSk.line} /> },
  ],
  head: <Face {...lSk} tilak="red" eyes="calm"><Mukut y={-30} w={30} h={48} /></Face>,
};
/** Kaal disguised as a tapasvi: ash-grey skin, black robe, long dark jata, rudraksh, staff, cold pale eyes */
export const KAAL_TAPASVI: Look = {
  ...kSk, lower: 'dhoti', cloth: '#2E2B36', clothD: '#1C1A22', sash: '#3E3A48', chest: 'rudraksh',
  back: <><LongHair c="#141218" w={62} to={-230} /><circle cy={-466} r={70} fill="#7FA8FF" opacity={0.06} /></>,
  arms: [
    { x: -50, a1: 14, a2: -4, front: true, item: <Danda /> },
    { x: 50, a1: -20, a2: 6, front: true, item: <Palm skin={kSk.skin} line={kSk.line} /> },
  ],
  head: (
    <Face {...kSk} eyes="calm" hair="#141218" beard="#2A2830" mustache="#2A2830" tilak="tripundra" earring={false}>
      <path d="M-22 -34 Q-26 -70 0 -78 Q26 -70 22 -34Z" fill="#141218" />
      {[-14, 14].map((x) => <circle key={x} cx={x} cy={1} r={2.2} fill="#BFE0FF" />)}
    </Face>
  ),
};
/** Kaal true form: near-black blue skin, burning eyes, dark crown, black-gold robe, kaal-danda; wheel of time behind */
export const KaalChakra: React.FC<{ f: number; r?: number }> = ({ f, r = 150 }) => (
  <g transform={`translate(0,-440) rotate(${f * 0.6})`}>
    <circle r={r} fill="none" stroke="#C99A3A" strokeWidth={6} opacity={0.85} />
    <circle r={r * 0.82} fill="none" stroke="#6A4A1A" strokeWidth={3} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 6) * r} y2={Math.sin((i * Math.PI) / 6) * r} stroke="#C99A3A" strokeWidth={2.5} opacity={0.7} />)}
    <circle r={r * 0.2} fill="#1A1208" stroke="#C99A3A" strokeWidth={3} />
    <circle r={r * 1.15} fill="url(#softGlow)" opacity={0.15} />
  </g>
);
export const KAAL_TRUE = (f: number): Look => ({
  ...kdSk, lower: 'dhoti', cloth: '#14121C', clothD: '#08070C', sash: '#C99A3A', chest: 'gold',
  back: <><KaalChakra f={f} /><LongHair c="#05050A" w={66} to={-220} />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={Math.sin(f / 20 + i * 1.7) * 90} cy={-200 - ((f * 1.5 + i * 40) % 300)} r={30 + (i % 3) * 10} fill="#000" opacity={0.25} />)}</>,
  arms: [
    { x: -50, a1: 30, a2: -12, front: true, item: <Danda c="#1A1A22" /> },
    { x: 50, a1: -40, a2: -70, front: true, item: <Palm skin={kdSk.skin} line={kdSk.line} /> },
  ],
  head: (
    <Face {...kdSk} eyes="angry" hair="#05050A">
      <Mukut y={-30} w={34} h={56} />
      {[-14, 14].map((x) => <circle key={x} cx={x} cy={0} r={6} fill="#FF7A1A" opacity={0.55 + 0.3 * Math.sin(f / 4)} />)}
    </Face>
  ),
});

/** Maharshi Durvasa: partial avatar of Shiva, born of his anger — dark matted jata, grey beard, angry red eyes,
 *  saffron robe, rudraksh, kamandal + raised danda (threatening a curse) */
const dSk = { skin: '#C08A5C', skinD: '#A27048', line: '#5A3418' };
export const DURVASA: Look = {
  ...dSk, lower: 'dhoti', cloth: '#C2561A', clothD: '#963E10', sash: '#C2561A', chest: 'rudraksh',
  back: <LongHair c="#2A2420" w={66} to={-250} />,
  arms: [
    { x: -50, a1: 24, a2: -40, front: true, item: <Kamandal /> },
    { x: 50, a1: -120, a2: -20, front: true, item: <Danda /> },
  ],
  head: (
    <Face {...dSk} eyes="angry" tilak="tripundra" beard="#CFCAC0" mustache="#CFCAC0" hair="#2A2420" earring={false}>
      <path d="M-24 -32 Q-30 -76 0 -86 Q30 -76 24 -32Z" fill="#2A2420" />
      <path d="M-22 -44 Q0 -52 22 -44" stroke="#7A3E22" strokeWidth={3} fill="none" strokeDasharray="4 3" />
    </Face>
  ),
};

/* ---------------- sets ---------------- */
/** Ayodhya palace gate (dwar): carved sandstone wall, huge gold-studded doors (slightly open), torches, steps; dusk */
export const BgDwar: React.FC<{ f: number; open?: number }> = ({ f, open = 0.15 }) => (
  <g>
    <defs><linearGradient id="dwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1838" /><stop offset="0.6" stopColor="#B4583A" /><stop offset="1" stopColor="#F0A860" /></linearGradient></defs>
    <rect width={540} height={960} fill="url(#dwSky)" />
    <rect x={0} y={150} width={540} height={600} fill="#C8925A" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={0} y={160 + i * 50} width={540} height={1.5} fill="#8A5A30" opacity={0.4} />)}
    {[40, 500].map((x) => <g key={x}><rect x={x - 26} y={120} width={52} height={640} fill="#D9A86A" stroke="#8A5A30" strokeWidth={2} /><path d={`M${x - 34} 120 L${x + 34} 120 L${x + 22} 80 L${x - 22} 80Z`} fill="url(#rGold)" /><circle cx={x} cy={70} r={12} fill="url(#rGold)" /></g>)}
    <path d="M110 760 L110 300 Q270 120 430 300 L430 760Z" fill="#7A3A1A" stroke="url(#rGold)" strokeWidth={8} />
    <path d="M130 760 L130 310 Q270 150 410 310 L410 760Z" fill="#1A0A06" />
    {[[-1, 130], [1, 410]].map(([d, x]) => (
      <g key={d} transform={`translate(${x},0) scale(${1 - open * 0.8 * 1},1)`}>
        <path d={d < 0 ? 'M0 760 L0 310 Q70 210 140 170 L140 760Z' : 'M0 760 L0 310 Q-70 210 -140 170 L-140 760Z'} fill="#8A4A1E" stroke="#4A2410" strokeWidth={2} />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={d * (22 + (i % 5) * 26)} cy={330 + Math.floor(i / 5) * 72} r={5} fill="url(#rGold)" />)}
      </g>
    ))}
    {[86, 454].map((x, i) => (
      <g key={x} transform={`translate(${x},420)`}><rect x={-4} y={0} width={8} height={60} fill="#4A2A14" />
        <path d={`M-10 0 Q-12 ${-24 - Math.sin(f / 3 + i) * 4} 0 ${-38 - Math.sin(f / 2 + i) * 6} Q12 -24 10 0Z`} fill="#FF9A2A" /><ellipse cy={-12} rx={5} ry={10} fill="#FFE07A" />
        <circle cy={-14} r={60} fill="#FFB050" opacity={0.12 + 0.04 * Math.sin(f / 5 + i)} /></g>
    ))}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={60 - i * 20} y={760 + i * 22} width={420 + i * 40} height={22} fill={i % 2 ? '#B07A44' : '#C48A50'} stroke="#7A4A22" strokeWidth={1} />)}
    <rect y={848} width={540} height={112} fill="#9A6A3A" />
  </g>
);
/** flowers raining from the sky (devatas) */
export const PetalRain: React.FC<{ f: number; n?: number }> = ({ f, n = 28 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const x = ((i * 97.3) % 560) + Math.sin(f / 18 + i) * 20 - 10, y = ((f * (1.6 + (i % 4) * 0.4) + i * 61) % 1000) - 40; return (
    <path key={i} transform={`translate(${x},${y}) rotate(${f * 3 + i * 40})`} d="M0 -6 Q5 0 0 6 Q-5 0 0 -6Z" fill={i % 3 ? '#F47AA0' : '#FFC24A'} opacity={0.9} />); })}</g>
);
/** Sarayu water in front, used to sink a character waist-deep (draw after the character) */
export const SarayuFront: React.FC<{ f: number; y: number }> = ({ f, y }) => (
  <g>
    <rect x={-10} y={y} width={560} height={960 - y} fill="#3A4A7A" opacity={0.92} />
    {Array.from({ length: 6 }).map((_, r) => <path key={r} d={Array.from({ length: 26 }).map((__, i) => `${i ? 'L' : 'M'}${-10 + i * 23} ${y + 6 + r * 18 + Math.sin(i / 2 + f / 10 + r) * 3}`).join(' ')} stroke="#FFD8A0" strokeWidth={1.4} fill="none" opacity={0.55 - r * 0.07} />)}
  </g>
);

/* ---------------- approval sheet ---------------- */
export const RAMLAK2D_SHEET_N = 8;
const Label: React.FC<{ t: string; sub: string }> = ({ t, sub }) => (
  <g><rect x={40} y={850} width={460} height={84} rx={14} fill="#140610" opacity={0.88} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={28} fill="#F5C451">{t}</text>
    <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text></g>);

export const RamLak2DSheet: React.FC = () => {
  useFonts();
  const fr = useCurrentFrame(), panel = Math.min(RAMLAK2D_SHEET_N - 1, Math.floor(fr / 10)), f = 40 + fr;
  const cosmos = panel === 3 || panel === 7;
  return (
    <AbsoluteFill style={{ background: '#05040c' }}>
      {cosmos && <CosmosBg f={f} />}
      <svg viewBox="0 0 540 960" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Defs />
        {panel === 0 && <>
          <BgPalace f={f} />
          <Figure x={270} y={830} s={0.9} f={f} look={RAM_RAJA} talk={0.6} />
          <Label t="श्री राम (राजा राम)" sub="राजसभा, अयोध्या • श्याम वर्ण • मुकुट • पीतांबर" />
        </>}
        {panel === 1 && <>
          <BgDwar f={f} />
          <Figure x={270} y={840} s={0.88} f={f} look={LAKSHMAN} />
          <Label t="लक्ष्मण (द्वार के पहरे पर)" sub="गौर वर्ण • धनुष-बाण • तरकश • महल का द्वार" />
        </>}
        {panel === 2 && <>
          <BgDwar f={f} open={0.35} />
          <Figure x={270} y={840} s={0.88} f={f} look={KAAL_TAPASVI} />
          <Label t="काल (तपस्वी के वेश में)" sub="राख जैसा रंग • काला वस्त्र • दंड • आँखों में ठंडक" />
        </>}
        {panel === 3 && <>
          <rect width={540} height={960} fill="#000" opacity={0.45} />
          <Figure x={270} y={840} s={0.88} f={f} look={KAAL_TRUE(f)} />
          <Label t="काल (असली रूप)" sub="समय का स्वरूप • काल चक्र • जलती आँखें • काला तेज" />
        </>}
        {panel === 4 && <>
          <BgDwar f={f} />
          <Figure x={270} y={840} s={0.88} f={f} look={DURVASA} talk={0.5} />
          <Label t="महर्षि दुर्वासा (क्रोध में)" sub="शिव के अंश • काली जटा • लाल आँखें • उठा हुआ दंड" />
        </>}
        {panel === 5 && <>
          <BgPalace f={f} throne={false} />
          <RoyalRishi x={270} y={840} s={1.0} f={f} sit={false} robe="#F0EBDD" pothi={false} bless={0.6} />
          <Label t="गुरु वशिष्ठ" sub="राजगुरु • श्वेत वस्त्र • शांत • 'त्याग ही मृत्युदंड'" />
        </>}
        {panel === 6 && <>
          <BgGhat f={f} time="sunset" />
          <Figure x={270} y={900} s={0.9} f={f} look={LAKSHMAN_NAMASTE} />
          <SarayuFront f={f} y={700} />
          <PetalRain f={f} />
          <Label t="सरयू तट • लक्ष्मण का ध्यान" sub="जल में विलीन • देवता फूल बरसाते हैं" />
        </>}
        {panel === 7 && <>
          <Kshirsagar f={f} top={640} />
          <DivineAura f={f} cx={270} cy={450} r={260} />
          <Naag x={270} y={740} s={2.1} f={f} hoods={7} color="#4E8FA6" gold />
          <Figure x={270} y={830} s={0.72} f={f} look={LAKSHMAN_NAMASTE} />
          <Label t="शेषनाग के अवतार लक्ष्मण" sub="ब्रह्मा जी का संदेश • लक्ष्मण को पहले लौटना था" />
        </>}
      </svg>
    </AbsoluteFill>
  );
};
