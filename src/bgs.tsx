// Situation backgrounds (540x960 design space, ground/feet zone y ~700-900). Every background moves a little.
// Pick by the SRT words of the scene: place + time of day + mood. See SKILL.md "Backgrounds by situation".
import React from 'react';

export type Time = 'day' | 'sunset' | 'night';
const rnd = (i: number, k = 1) => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5453; return v - Math.floor(v); };
const SKY: Record<Time, [string, string, string]> = {
  day: ['#3E7BC8', '#8EC0EA', '#F3E2B8'],
  sunset: ['#3A1A4A', '#C2482E', '#F6B04A'],
  night: ['#0A0C24', '#1E2452', '#3A2E5A'],
};
let uid = 0;
/** vertical 3-stop sky; ids are unique per instance */
const Sky: React.FC<{ c: [string, string, string]; h?: number }> = ({ c, h = 960 }) => {
  const id = `sky${++uid % 100000}`;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
      <rect width={540} height={h} fill={`url(#${id})`} />
    </g>
  );
};
const StarsL: React.FC<{ f: number; n?: number; maxY?: number; op?: number }> = ({ f, n = 50, maxY = 420, op = 1 }) => (
  <g opacity={op}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i, 1) * 540} cy={rnd(i, 2) * maxY} r={0.6 + rnd(i, 3) * 1.2} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 28 + i))} />)}</g>
);
const Orb: React.FC<{ x: number; y: number; r: number; c: string; glow?: string }> = ({ x, y, r, c, glow = c }) => (
  <g transform={`translate(${x},${y})`}><circle r={r * 2.6} fill={glow} opacity={0.08} /><circle r={r * 1.7} fill={glow} opacity={0.12} /><circle r={r} fill={c} /></g>
);
const sunMoon = (time: Time, x = 400, y = 200) => time === 'night' ? <Orb x={x} y={y} r={34} c="#F6E6C8" glow="#FFE8C0" /> : time === 'sunset' ? <Orb x={x} y={y + 230} r={48} c="#FFD27A" glow="#FFB050" /> : <Orb x={x} y={y - 40} r={36} c="#FFF6D0" glow="#FFF0B0" />;
const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string; op?: number }> = ({ x, y, s = 1, c = '#fff', op = 0.9 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={op}><ellipse rx={70} ry={22} fill={c} /><ellipse cx={-30} cy={-14} rx={36} ry={22} fill={c} /><ellipse cx={22} cy={-20} rx={42} ry={26} fill={c} /></g>
);
const Embers: React.FC<{ f: number; n?: number; c?: string }> = ({ f, n = 24, c = '#FFB060' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const y = 960 - ((f * (0.6 + rnd(i, 4)) + rnd(i, 5) * 960) % 960); return <circle key={i} cx={rnd(i, 6) * 540 + Math.sin(f / 25 + i) * 10} cy={y} r={1.5 + rnd(i, 7) * 2.5} fill={c} opacity={0.6} />; })}</g>
);
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = '#1F4A2C', c2 = '#2E6A3A' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-6} y={-70} width={12} height={70} fill="#4A2E1C" />
    <ellipse cy={-100} rx={48} ry={42} fill={c} /><ellipse cx={-26} cy={-78} rx={32} ry={26} fill={c} /><ellipse cx={26} cy={-80} rx={34} ry={28} fill={c} />
    <ellipse cx={-10} cy={-116} rx={26} ry={18} fill={c2} opacity={0.7} />
  </g>
);
const Waves: React.FC<{ f: number; y: number; c: string; hi?: string; rows?: number }> = ({ f, y, c, hi = '#ffffff', rows = 7 }) => (
  <g>
    <rect y={y} width={540} height={960 - y} fill={c} />
    {Array.from({ length: rows }, (_, r) => {
      const yy = y + 14 + r * r * 9, amp = 2 + r, len = 40 + r * 14, off = (f * (0.6 + r * 0.2)) % len;
      return <path key={r} d={Array.from({ length: Math.ceil(600 / len) + 1 }, (_, i) => `M${i * len - off - 30} ${yy} q${len / 4} ${-amp} ${len / 2} 0`).join(' ')} stroke={hi} strokeWidth={1 + r * 0.3} opacity={0.18 + r * 0.03} fill="none" />;
    })}
  </g>
);

/* 1. Swarg / Indralok / Devlok: golden spires floating on clouds, violet sky, light rays */
export const BgSwarg: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#2A1450', '#5A3A8C', '#C7A6D8']} />
    <StarsL f={f} n={30} maxY={200} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M270 120 L${-200 + i * 85} 960 L${-170 + i * 85} 960Z`} fill="#FFE9A8" opacity={0.035} />)}
    <g transform="translate(0,190)">
    {[40, 85, 125, 170, 215, 270, 325, 370, 415, 460, 505].map((x, i) => { const h = 70 + ((i * 37) % 5) * 22 + (i === 5 ? 70 : 0); return (
      <g key={i} transform={`translate(${x},${330 + Math.sin(f / 40 + i) * 2})`}>
        <rect x={-13} y={-h} width={26} height={h} fill="url(#rGold)" stroke="#9A6414" strokeWidth={0.8} />
        <path d={`M-13 ${-h} Q0 ${-h - 28} 13 ${-h}Z`} fill="url(#rGold)" />
        <path d={`M0 ${-h - 26} L0 ${-h - 46}`} stroke="#FFE7A0" strokeWidth={1.5} />
        {[0.3, 0.55, 0.8].map((k) => <circle key={k} cy={-h * k} r={2} fill="#FFF6D0" opacity={0.8} />)}
      </g>); })}
    <rect y={325} width={540} height={40} fill="#EDE6F4" />
    {Array.from({ length: 9 }, (_, i) => <Cloud key={i} x={((i * 80 + f * 0.25) % 700) - 80} y={350 + (i % 2) * 14} s={0.9} c="#F4EEF8" op={1} />)}
    </g>
    <rect y={610} width={540} height={350} fill="#6A4C96" opacity={0.45} />
    {Array.from({ length: 7 }, (_, i) => <Cloud key={i} x={((i * 110 - f * 0.4) % 760 + 760) % 760 - 110} y={760 + (i % 3) * 40} s={1.6} c="#E8DDF2" op={0.95} />)}
    <Embers f={f} n={18} c="#FFE7A0" />
  </g>
);

/* 2. Vaikunth / Ksheer Sagar: milky ocean, pastel-gold sky, lotus pads, divine glow */
export const BgVaikunth: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#1E2E6E', '#6C86C8', '#F4E2B0']} />
    <StarsL f={f} n={25} maxY={220} op={0.6} />
    <Orb x={270} y={420} r={80} c="#FFF1C8" glow="#FFE6A0" />
    {Array.from({ length: 4 }, (_, i) => <Cloud key={i} x={((i * 160 + f * 0.2) % 700) - 80} y={180 + i * 40} s={1.2} c="#F2ECFA" op={0.5} />)}
    <Waves f={f} y={560} c="#E9EEF6" hi="#9FB4D8" rows={8} />
    {[[90, 700], [420, 660], [200, 860], [470, 900]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y + Math.sin(f / 20 + i) * 3})`}>
        <ellipse rx={34} ry={9} fill="#3E8E5A" /><path d="M0 -4 Q-10 -22 0 -30 Q10 -22 0 -4Z M-4 -4 Q-20 -16 -16 -26 Q-4 -20 -4 -4Z M4 -4 Q20 -16 16 -26 Q4 -20 4 -4Z" fill="#F29BB8" />
      </g>
    ))}
  </g>
);

/* 3. Ashram: forest hermitage, thatched hut, small yagya kund, river; day / sunset / night */
export const BgAshram: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => (
  <g>
    <Sky c={SKY[time]} />
    {time === 'night' && <StarsL f={f} />}
    {sunMoon(time)}
    {Array.from({ length: 3 }, (_, i) => <Cloud key={i} x={((i * 220 + f * 0.3) % 760) - 110} y={150 + i * 50} s={1.1} op={time === 'night' ? 0.15 : 0.6} />)}
    <path d="M0 560 Q140 470 280 540 Q420 470 540 540 L540 960 L0 960Z" fill={time === 'night' ? '#1A2A24' : '#3E6E42'} />
    {[20, 90, 470, 520].map((x, i) => <Tree key={i} x={x} y={600 + (i % 2) * 20} s={1.2} c={time === 'night' ? '#122A1E' : '#245A30'} />)}
    <path d="M0 650 L540 650 L540 960 L0 960Z" fill={time === 'night' ? '#24321E' : '#6E8E3E'} />
    <path d="M0 760 Q270 730 540 780 L540 830 Q270 790 0 820Z" fill={time === 'night' ? '#20385A' : '#6EA6D0'} />
    <path d={`M0 790 Q270 ${770 + Math.sin(f / 10) * 3} 540 800`} stroke="#fff" opacity={0.3} strokeWidth={1.5} fill="none" />
    <g transform="translate(420,650)">
      <rect x={-50} y={-50} width={100} height={50} fill="#A0703A" /><path d="M-66 -46 L0 -100 L66 -46Z" fill="#C9A45A" stroke="#8A6A30" strokeWidth={2} />
      {[-40, -20, 0, 20, 40].map((x) => <path key={x} d={`M${x * 1.4} -48 L${x * 0.2} -96`} stroke="#8A6A30" strokeWidth={1} />)}
      <rect x={-14} y={-34} width={28} height={34} fill="#3A2414" />
    </g>
    <g transform="translate(130,690)">
      <path d="M-26 0 L26 0 L20 -14 L-20 -14Z" fill="#8A4A24" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 10} -14 Q${-6 + i * 10 + Math.sin(f / 4 + i) * 3} -34 ${-2 + i * 8} ${-46 - Math.sin(f / 5 + i) * 6}`} stroke={i === 1 ? '#FFD25A' : '#F26A1E'} strokeWidth={6} strokeLinecap="round" fill="none" />)}
    </g>
    {time !== 'night' && Array.from({ length: 3 }, (_, i) => { const bx = ((f * 1.2 + i * 120) % 700) - 80; return <path key={i} d={`M${bx} ${220 + i * 18} q6 -6 12 0 q6 -6 12 0`} stroke="#2A2A2A" strokeWidth={1.5} fill="none" />; })}
  </g>
);

/* 4. Yuddh-bhoomi (Kurukshetra / battle): smoky red sky, banners, spear silhouettes, flying arrows, dust */
export const BgYuddh: React.FC<{ f: number; time?: Time; army?: boolean }> = ({ f, time = 'sunset', army = true }) => {
  const night = time === 'night', day = time === 'day';
  const sil = night ? '#0E1226' : day ? '#3A2A1A' : '#200A06';
  return (
  <g>
    <Sky c={night ? ['#060A1E', '#141E44', '#2A2A4A'] : day ? ['#6A9AD0', '#B8D0E0', '#E8D8B0'] : ['#2A0A0A', '#8A2A14', '#E07A2A']} />
    {night && <StarsL f={f} n={70} maxY={520} />}
    {night ? <Orb x={420} y={170} r={30} c="#F6E6C8" /> : !day && <Orb x={140} y={330} r={46} c="#FFB060" glow="#FF8030" />}
    {!day && Array.from({ length: 5 }, (_, i) => <Cloud key={i} x={((i * 150 + f * 0.6) % 760) - 110} y={200 + i * 40} s={1.6} c={night ? '#10142E' : '#3A1410'} op={0.55} />)}
    <path d="M0 600 L540 600 L540 960 L0 960Z" fill={night ? '#1E1A24' : day ? '#C8A470' : '#5A2A16'} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={(i * 110 + 40) % 540} cy={700 + (i % 3) * 70} rx={90} ry={14} fill="#000" opacity={0.08} />)}
    {army && Array.from({ length: 26 }, (_, i) => { const x = i * 22 - 10 + (i % 2) * 6; return (
      <g key={i} transform={`translate(${x},${600 + (i % 3) * 6})`} opacity={0.85}>
        <rect x={-5} y={-34} width={10} height={34} fill={sil} /><circle cy={-40} r={6} fill={sil} />
        <path d={`M4 -30 L${8 + (i % 2) * 2} -78`} stroke={sil} strokeWidth={1.5} />
      </g>); })}
    {army && [60, 220, 380, 500].map((x, i) => (
      <g key={i} transform={`translate(${x},590)`}><path d="M0 0 L0 -110" stroke={sil} strokeWidth={2.5} />
        <path d={`M0 -110 Q${20 + Math.sin(f / 6 + i) * 6} -104 40 ${-96 + Math.sin(f / 5 + i) * 4} L0 -84Z`} fill={i % 2 ? '#E0A020' : '#C02020'} /></g>
    ))}
    {!night && <rect y={600} width={540} height={360} fill="#C0602A" opacity={day ? 0.04 : 0.12 + 0.05 * Math.sin(f / 20)} />}
    {!day && <Embers f={f} n={night ? 10 : 20} c="#FFB060" />}
  </g>
  );
};

/* 5. Rajmahal / Raj-sabha (Ayodhya, Hastinapur court): pillars, arches, throne, lamps, carpet */
export const BgPalace: React.FC<{ f: number; throne?: boolean }> = ({ f, throne = true }) => (
  <g>
    <Sky c={['#2A0C10', '#5A1C1C', '#7A2E1E']} />
    {[60, 200, 340, 480].map((x, i) => <path key={i} d={`M${x - 55} 560 L${x - 55} 230 Q${x} 140 ${x + 55} 230 L${x + 55} 560Z`} fill="#3A1212" stroke="url(#rGold)" strokeWidth={3} />)}
    {[0, 130, 270, 410, 540].map((x, i) => (
      <g key={i}><rect x={x - 16} y={150} width={32} height={560} fill="#E8D2A8" /><rect x={x - 16} y={150} width={8} height={560} fill="#fff" opacity={0.3} />
        <rect x={x - 22} y={140} width={44} height={16} fill="url(#rGold)" /><rect x={x - 22} y={700} width={44} height={16} fill="url(#rGold)" /></g>
    ))}
    {[130, 410].map((x, i) => (
      <g key={i} transform={`translate(${x + 70},${200 + Math.sin(f / 30 + i) * 3})`}><path d="M0 -60 L0 0" stroke="#C99A3A" strokeWidth={1.5} />
        <path d="M-12 0 L12 0 L6 14 L-6 14Z" fill="url(#rGold)" /><ellipse cy={-4} rx={4} ry={8 + Math.sin(f / 3) * 1.5} fill="#FFD25A" /><circle r={30} fill="#FFC060" opacity={0.08} /></g>
    ))}
    <path d="M0 0 Q90 60 60 300 L0 300Z M540 0 Q450 60 480 300 L540 300Z" fill="#8A1A2A" />
    <rect y={700} width={540} height={260} fill="#4A1616" />
    <path d="M200 700 L340 700 L420 960 L120 960Z" fill="#A81E2E" /><path d="M210 700 L330 700 L404 960 L136 960Z" fill="none" stroke="url(#rGold)" strokeWidth={2} />
    {throne && <g transform="translate(270,690)"><path d="M-60 0 L-60 -140 Q0 -190 60 -140 L60 0Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={2} /><rect x={-46} y={-60} width={92} height={40} fill="#A81E2E" /><circle cy={-140} r={10} fill="url(#rRuby)" /></g>}
  </g>
);

/* 6. Lanka: golden fortress city on a hill by the sea, red night sky */
export const BgLanka: React.FC<{ f: number; burning?: boolean }> = ({ f, burning = false }) => (
  <g>
    <Sky c={burning ? ['#2A0606', '#A0301A', '#F08A2A'] : ['#14060E', '#3A0E22', '#6A1A30']} />
    <StarsL f={f} n={30} maxY={260} op={burning ? 0.2 : 0.8} />
    <Orb x={420} y={150} r={30} c={burning ? '#FFC080' : '#F6C9A0'} />
    <path d="M0 560 Q120 360 270 380 Q420 360 540 560Z" fill="#2A0E14" />
    {[150, 190, 230, 270, 310, 350, 390].map((x, i) => { const h = 60 + (i === 3 ? 90 : (i % 3) * 25); const base = 420 + Math.abs(i - 3) * 22; return (
      <g key={i} transform={`translate(${x},${base})`}><rect x={-15} y={-h} width={30} height={h} fill="url(#rGold)" /><path d={`M-15 ${-h} Q0 ${-h - 34} 15 ${-h}Z`} fill="url(#rGold)" />
        {[0.3, 0.6].map((k) => <rect key={k} x={-4} y={-h * k - 6} width={8} height={10} fill="#FFE7A0" opacity={0.8} />)}</g>); })}
    <Waves f={f} y={560} c={burning ? '#4A1410' : '#1A0E2A'} hi={burning ? '#FF9A50' : '#C06080'} />
    {burning && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${130 + i * 45} 470 Q${140 + i * 45 + Math.sin(f / 4 + i) * 8} ${400 - (i % 3) * 30} ${150 + i * 45} ${370 - (i % 3) * 30 - Math.sin(f / 5 + i) * 10} Q${160 + i * 45} 420 ${170 + i * 45} 470Z`} fill={i % 2 ? '#FF6A1E' : '#FFB030'} opacity={0.85} />)}
    <Embers f={f} n={burning ? 40 : 14} />
  </g>
);

/* 7. Samudra / ocean: sun or moon on the horizon with its reflection, moving waves */
export const BgOcean: React.FC<{ f: number; time?: Time }> = ({ f, time = 'sunset' }) => {
  const sea = time === 'day' ? '#2E6EA6' : time === 'sunset' ? '#2A2650' : '#0E1636';
  const orbC = time === 'night' ? '#F6E6C8' : '#FFD27A';
  return (
    <g>
      <Sky c={time === 'sunset' ? ['#1A1E4A', '#5A4A8A', '#F0A070'] : SKY[time]} h={560} />
      {time === 'night' && <StarsL f={f} maxY={500} />}
      <Orb x={270} y={time === 'day' ? 200 : 520} r={56} c={orbC} />
      <rect y={556} width={540} height={10} fill={orbC} opacity={0.6} />
      <Waves f={f} y={560} c={sea} hi={orbC} rows={8} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={270 - 50 + Math.sin(f / 8 + i) * 12 - i * 1.5} y={570 + i * 22} width={100 + i * 3} height={3} fill={orbC} opacity={0.5 - i * 0.03} />)}
    </g>
  );
};

/* 8. Brahmand / cosmos: deep space, nebula, galaxy swirl, planets (creation, time, cosmic form) */
export const BgCosmos: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#05040E', '#120A2A', '#1A0A24']} />
    <StarsL f={f} n={120} maxY={960} />
    {[[150, 300, 180, '#5A2A9A'], [400, 620, 220, '#2A4A9A'], [300, 450, 140, '#9A2A6A']].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.18} />)}
    <g transform={`translate(270,460) rotate(${f * 0.3})`} opacity={0.5}>
      {Array.from({ length: 4 }, (_, a) => <path key={a} transform={`rotate(${a * 90})`} d="M0 0 Q60 -20 90 30 Q100 80 50 110" stroke="#C8B4FF" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />)}
      <circle r={20} fill="#FFF0D0" opacity={0.8} />
    </g>
    <Orb x={90} y={760} r={34} c="#C86A3A" /><Orb x={460} y={190} r={20} c="#7AA6E0" />
    <g transform="translate(460,190)"><ellipse rx={36} ry={7} fill="none" stroke="#C8D8F0" strokeWidth={2} opacity={0.7} /></g>
  </g>
);

/* 9. Van / forest (vanvas, hunting, wandering): layered trees, light shafts; fireflies at night */
export const BgForest: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => {
  const dark = time === 'night';
  return (
    <g>
      <Sky c={dark ? ['#06100C', '#0E2018', '#16301E'] : time === 'sunset' ? ['#3A2A1A', '#A0602A', '#E0A050'] : ['#6AA0C0', '#A8D0B0', '#D8E8B0']} />
      {!dark && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${120 + i * 70} 0 L${60 + i * 90} 960 L${100 + i * 90} 960 L${150 + i * 70} 0Z`} fill="#FFF6C8" opacity={0.06 + 0.02 * Math.sin(f / 30 + i)} />)}
      {[0, 1, 2].map((layer) => Array.from({ length: 7 }, (_, i) => <Tree key={`${layer}-${i}`} x={i * 90 - 20 + layer * 40} y={540 + layer * 90} s={1.1 + layer * 0.35} c={dark ? ['#0A1C12', '#0E2618', '#12301C'][layer] : ['#3E7A4A', '#2E6A3A', '#1E5A2C'][layer]} />))}
      <path d="M0 760 L540 760 L540 960 L0 960Z" fill={dark ? '#0E1E12' : '#4A6E2A'} />
      <path d="M220 960 Q260 860 270 760 L290 760 Q300 860 360 960Z" fill={dark ? '#2A2A1A' : '#B89A5A'} opacity={0.7} />
      {dark && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={rnd(i, 8) * 540 + Math.sin(f / 18 + i) * 14} cy={420 + rnd(i, 9) * 420 + Math.cos(f / 22 + i) * 10} r={2} fill="#D8FF7A" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
    </g>
  );
};

/* 10. Mandir / temple interior: shikhara arch, diyas, hanging bells, warm glow */
export const BgTemple: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#1A0806', '#4A1A0A', '#7A3414']} />
    <path d="M90 960 L90 300 Q270 60 450 300 L450 960Z" fill="#2A0E06" stroke="url(#rGold)" strokeWidth={4} />
    <circle cx={270} cy={420} r={140} fill="#FFB050" opacity={0.08} /><circle cx={270} cy={420} r={90} fill="#FFC870" opacity={0.08} />
    {[150, 390].map((x, i) => (
      <g key={i} transform={`translate(${x},180) rotate(${Math.sin(f / 15 + i) * 6})`}><path d="M0 0 L0 60" stroke="#C99A3A" strokeWidth={1.5} /><path d="M-12 84 Q-12 60 0 60 Q12 60 12 84Z" fill="url(#rGold)" /><circle cy={86} r={3} fill="#9A6414" /></g>
    ))}
    {Array.from({ length: 9 }, (_, i) => { const x = 60 + i * 52; return (
      <g key={i} transform={`translate(${x},760)`}><path d="M-10 0 Q0 8 10 0Z" fill="#C86A2A" /><ellipse cy={-6} rx={3} ry={7 + Math.sin(f / 3 + i) * 1.6} fill="#FFD25A" /><circle cy={-6} r={16} fill="#FFC060" opacity={0.12} /></g>); })}
    <rect y={770} width={540} height={190} fill="#3A1408" />
    <Embers f={f} n={12} c="#FFD070" />
  </g>
);

/* 11. Patal / asur-lok: dark cavern, lava cracks, smoke (asur plotting, curse, underworld) */
export const BgPatal: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#040806', '#0E1A12', '#1A120A']} />
    <path d="M0 0 L120 0 L90 200 L40 260 L0 230Z M540 0 L420 0 L450 220 L500 280 L540 250Z" fill="#06100A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 100} 0 L${i * 100 + 20} ${80 + (i % 3) * 30} L${i * 100 + 40} 0Z`} fill="#06100A" />)}
    <ellipse cx={270} cy={560} rx={300} ry={220} fill="#2E6A3A" opacity={0.25} />
    <path d="M0 0 L140 0 L100 240 L50 320 L0 290Z M540 0 L400 0 L440 260 L500 330 L540 300Z" fill="#1E3424" />
    <path d="M0 640 Q270 600 540 650 L540 960 L0 960Z" fill="#241610" />
    <ellipse cx={270} cy={780} rx={260} ry={90} fill="#FF5A1A" opacity={0.1 + 0.04 * Math.sin(f / 8)} />
    {[[60, 700, 200, 760], [300, 720, 480, 800], [140, 840, 360, 900]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${(a + c) / 2} ${(b + d) / 2 - 10} L${c} ${d}`} stroke="#FF5A1A" strokeWidth={3 + Math.sin(f / 6 + i)} opacity={0.8} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => <Cloud key={i} x={((i * 120 + f * 0.4) % 760) - 110} y={560 - (f * 0.3 + i * 40) % 300} s={1.4} c="#2A3A2A" op={0.35} />)}
    <rect width={540} height={960} fill="#3A8A3A" opacity={0.05 + 0.03 * Math.sin(f / 12)} />
    <Embers f={f} n={16} c="#FF7A2A" />
  </g>
);

/* 12. Ganga ghat / river: steps, flowing river, floating diyas, temple silhouettes; sunrise/sunset/night */
export const BgGhat: React.FC<{ f: number; time?: Time }> = ({ f, time = 'sunset' }) => (
  <g>
    <Sky c={time === 'day' ? SKY.day : time === 'night' ? SKY.night : ['#2A1A3A', '#C0603A', '#F6C070']} h={520} />
    {time === 'night' && <StarsL f={f} maxY={400} />}
    {sunMoon(time, 130, 260)}
    {[[60, 360, 70], [150, 330, 90], [420, 340, 80], [490, 370, 60]].map(([x, y, h], i) => (
      <g key={i} fill="#2A1A22"><rect x={x - 22} y={y} width={44} height={160} /><path d={`M${x - 22} ${y} Q${x} ${y - h} ${x + 22} ${y}Z`} /><rect x={x - 1} y={y - h - 16} width={2} height={18} /></g>
    ))}
    <rect y={480} width={540} height={40} fill="#3A2A2A" />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={0} y={480 + i * 10} width={540} height={2} fill="#000" opacity={0.25} />)}
    <Waves f={f} y={520} c={time === 'night' ? '#141E3A' : '#4A4A7A'} hi="#FFD8A0" rows={8} />
    {Array.from({ length: 8 }, (_, i) => { const x = ((rnd(i, 3) * 540 + f * (0.4 + rnd(i, 4) * 0.4)) % 600) - 30; const y = 580 + rnd(i, 5) * 320; return (
      <g key={i} transform={`translate(${x},${y + Math.sin(f / 12 + i) * 3})`}><path d="M-10 0 Q0 7 10 0Z" fill="#C86A2A" /><ellipse cy={-5} rx={2.5} ry={6} fill="#FFD25A" /><circle cy={-4} r={14} fill="#FFC060" opacity={0.15} /></g>); })}
  </g>
);

/* 13. Gaon / Gokul / Vrindavan: green fields, hills, huts, kadamba tree, cows grazing */
export const BgVillage: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => (
  <g>
    <Sky c={SKY[time]} />
    {time === 'night' && <StarsL f={f} />}
    {sunMoon(time)}
    {Array.from({ length: 3 }, (_, i) => <Cloud key={i} x={((i * 230 + f * 0.3) % 760) - 110} y={140 + i * 50} s={1.2} op={time === 'night' ? 0.12 : 0.75} />)}
    <path d="M0 540 Q140 440 280 520 Q420 440 540 520 L540 960 L0 960Z" fill={time === 'night' ? '#1A2A1E' : '#5E9A4A'} />
    <path d="M0 620 Q270 580 540 630 L540 960 L0 960Z" fill={time === 'night' ? '#22341E' : '#7EB84E'} />
    {[80, 470].map((x, i) => (
      <g key={i} transform={`translate(${x},600)`}><rect x={-34} y={-36} width={68} height={36} fill="#C89A5A" /><path d="M-44 -32 Q0 -80 44 -32Z" fill="#A87A3A" /><rect x={-9} y={-24} width={18} height={24} fill="#5A3A1E" /></g>
    ))}
    <Tree x={360} y={660} s={1.6} c={time === 'night' ? '#14301C' : '#2E7A3A'} c2="#4E9A4A" />
    {[[180, 690], [250, 720]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y}) scale(${i ? -1 : 1},1)`}><ellipse rx={22} ry={11} fill="#F4EEE4" /><rect x={-16} y={4} width={4} height={14} fill="#F4EEE4" /><rect x={12} y={4} width={4} height={14} fill="#F4EEE4" />
        <g transform={`translate(22,${-6 + Math.sin(f / 15 + i) * 3})`}><ellipse rx={8} ry={6} fill="#F4EEE4" /><path d="M-2 -6 l-3 -5 M4 -6 l3 -5" stroke="#8A6A4A" strokeWidth={1.5} /></g>
        <circle cx={-6} cy={-2} r={4} fill="#8A6A4A" opacity={0.6} /></g>
    ))}
  </g>
);
