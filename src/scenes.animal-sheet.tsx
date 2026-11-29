// ANIMAL SHEET: one animal / battle element per 1 s scene (render one still per scene at frame i*30+12 and tile).
import React from 'react';
import { Stage } from './chrome';
import { useT } from './kit';
import { Defs, BgKailash } from './deva';
import { RoyalKing, RSword } from './royal';
import { BgYuddh, BgSwarg, BgForest, BgVillage, BgPatal, BgVaikunth, BgOcean } from './bgs';
import { Horse, Rath, Elephant, Lion, Bull, Deer, Naag, Garuda, Flag, Army, ArrowVolley, ArrowClash } from './animals';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={110} y={848} width={320} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  return <Stage dur={dur} push={0}><Defs />{body(f + 20)}<Label t={t} sub={sub} /></Stage>;
};
const rider = <RoyalKing x={0} y={0} s={0.3} f={0} beard dhoti="purple" sash="#D8A83A" armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} margin={-999} />;
const LIST: React.FC<SP>[] = [
  mk('घोड़ा', 'भूरा · सरपट दौड़', (f) => <><BgYuddh f={f} time="day" army={false} /><Horse x={260} y={760} s={1.5} f={f} gait="gallop" color="brown" /></>),
  mk('घोड़ा', 'काला · चाल', (f) => <><BgYuddh f={f} time="night" army={false} /><Horse x={260} y={760} s={1.5} f={f} gait="walk" color="black" /></>),
  mk('दिव्य श्वेत अश्व', 'उच्चैःश्रवा · सुनहरी अयाल', (f) => <><BgSwarg f={f} /><Horse x={260} y={760} s={1.5} f={f} gait="walk" color="white" divine /></>),
  mk('रथ', '2 घोड़े · घूमता पहिया · झंडा', (f) => <><BgYuddh f={f} time="day" /><Rath x={150} y={790} s={0.95} f={f} speed={1} horses={2} rider={rider} /></>),
  mk('दिव्य रथ', '4 श्वेत अश्व · पीला ध्वज', (f) => <><BgYuddh f={f} time="sunset" /><Rath x={110} y={790} s={0.8} f={f} speed={1} horses={4} color="white" flag="#E8B020" divine rider={rider} /></>),
  mk('हाथी', 'सूँड हिलती · कान फड़फड़ाते', (f) => <><BgForest f={f} time="day" /><Elephant x={250} y={790} s={1.2} f={f} gait="walk" /></>),
  mk('ऐरावत', 'इंद्र का श्वेत हाथी', (f) => <><BgSwarg f={f} /><Elephant x={250} y={790} s={1.2} f={f} gait="idle" airavat /></>),
  mk('सिंह', 'माँ दुर्गा का वाहन · दहाड़', (f) => <><BgForest f={f} time="sunset" /><Lion x={250} y={780} s={1.5} f={f} gait="idle" roar={0.5 + 0.5 * Math.sin(f / 6)} /></>),
  mk('नंदी', 'शिव जी के बैल · बैठे', (f) => <><BgKailash f={f} /><Bull x={250} y={790} s={1.4} f={f} gait="sit" divine /></>),
  mk('गाय', 'गोकुल · चलती हुई', (f) => <><BgVillage f={f} time="day" /><Bull x={250} y={790} s={1.4} f={f} gait="walk" cow /></>),
  mk('स्वर्ण मृग', 'मारीच · छलाँग', (f) => <><BgForest f={f} time="day" /><Deer x={250} y={780} s={1.6} f={f} gait="gallop" /></>),
  mk('नाग', 'फन फैलाए · लहराता', (f) => <><BgPatal f={f} /><Naag x={270} y={760} s={1.6} f={f} /></>),
  mk('शेषनाग', '5 फन · क्षीरसागर', (f) => <><BgVaikunth f={f} /><Naag x={270} y={780} s={1.5} f={f} hoods={5} color="#3A5A8A" gold /></>),
  mk('गरुड़', 'विष्णु का वाहन · उड़ान', (f) => <><BgSwarg f={f} /><Garuda x={260} y={420} s={1.6} f={f} /></>),
  mk('झंडे और सेना', 'लहराते ध्वज', (f) => <><BgYuddh f={f} time="day" army={false} /><Army f={f} y={700} c="#3A2A1A" /><Flag x={120} y={830} h={260} f={f} c="#C8202A" len={120} emblem /><Flag x={360} y={830} h={260} f={f + 9} c="#E0A020" len={120} emblem /></>),
  mk('रात का युद्ध', 'तीरों की बौछार', (f) => <><BgYuddh f={f} time="night" /><ArrowVolley f={f} start={f - 16} n={40} dur={30} /></>),
  mk('तीर टकराए', 'बीच हवा में चिंगारी', (f) => <><BgYuddh f={f} time="night" army={false} /><ArrowClash f={f} x1={60} x2={480} y={480} start={f - 40} hit={f - 3} /></>),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
