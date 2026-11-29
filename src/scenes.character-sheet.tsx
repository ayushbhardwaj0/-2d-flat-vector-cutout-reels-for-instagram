// CHARACTER SHEET: one character per 1 s scene. To make a sheet: copy this file to scenes.tsx, set TOTAL = 18 and
// CAPS/TITLES/SFX = [] in data.ts, render one still per scene at frame i*30+12 and tile them with PIL.
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt } from './kit';
import { Defs, Vishnu, Shiv } from './deva';
import { Figure, KRISHNA, RAM, GANESH, HANUMAN, PARVATI, DURGA, LAKSHMI, SARASWATI, BRAHMA, ASUR } from './deva2';
import { BgRoyalNight, RoyalKing, RoyalRishi, RSword, Lightning, StormClouds } from './royal';
import { AnantShayan } from './anant';
import { BgVaikunth } from './bgs';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={120} y={848} width={300} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={34} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (label: string, sub: string, body: (f: number) => React.ReactNode, storm = false): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  const F = f + 20;
  return (
    <Stage dur={dur} push={0}>
      <Defs />
      <BgRoyalNight f={F} />
      {storm && <><StormClouds f={F} /><Lightning f={F} at={[F - 2]} x={460} flash={0.2} /></>}
      {body(F)}
      <Label t={label} sub={sub} />
    </Stage>
  );
};
const fig = (look: (f: number) => any, s = 0.95, talk = 0) => (f: number) => <Figure x={270} y={820} s={s} f={f} look={look(f)} talk={talk} />;

const LIST: React.FC<SP>[] = [
  mk('विष्णु', '4 हाथ · शंख चक्र गदा पद्म', (f) => <Vishnu x={270} y={830} s={0.9} f={f} armsUp={0.7} talk={0.7} />),
  mk('अनंतशयन', 'शेषनाग पर विष्णु · लक्ष्मी', (f) => <><BgVaikunth f={f} /><AnantShayan x={262} y={790} s={0.92} f={f} /></>),
  mk('शिव', '2 हाथ · त्रिशूल डमरू · ध्यान', (f) => <Shiv x={270} y={810} s={0.95} f={f} sit calm />),
  mk('शिव', 'खड़े · आशीर्वाद · बोलते हुए', (f) => <Shiv x={270} y={830} s={0.92} f={f} bless={1} talk={0.6} />),
  mk('ब्रह्मा', '3 मुख दिखते · पोथी कमंडल', fig(() => BRAHMA)),
  mk('कृष्ण', 'मोरपंख · बाँसुरी', fig(KRISHNA)),
  mk('राम', 'धनुष बाण · तरकश', fig(() => RAM, 0.95, 0.5)),
  mk('योद्धा राम', 'सोने का कवच', fig(() => ({ ...RAM, chest: 'kavach' }))),
  mk('हनुमान', 'गदा · पूँछ', fig(HANUMAN)),
  mk('गणेश', '4 हाथ · मोदक · मूषक', fig(GANESH)),
  mk('पार्वती', 'कमल · आशीर्वाद', fig(() => PARVATI)),
  mk('दुर्गा', '8 हाथ · अस्त्र-शस्त्र', fig(() => DURGA)),
  mk('लक्ष्मी', '4 हाथ · कमल · स्वर्ण मुद्रा', fig(LAKSHMI)),
  mk('सरस्वती', 'वीणा · पुस्तक · माला', fig(() => SARASWATI)),
  mk('ऋषि', 'बैठे · ताड़पत्र पोथी', (f) => <RoyalRishi x={270} y={800} s={1.25} f={f} blink={blinkAt(f)} talk={0.6} />),
  mk('ऋषि', 'खड़े · आशीर्वाद · हँसते', (f) => <RoyalRishi x={270} y={830} s={1.0} f={f} sit={false} bless={1} laugh />),
  mk('रावण', 'दशानन · तलवार', (f) => <RoyalKing x={270} y={1010} s={1.05} f={f} heads={10} angry armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} />, true),
  mk('राजा', 'मुकुट · रत्न · बोलते हुए', (f) => <RoyalKing x={270} y={900} s={0.95} f={f} beard dhoti="purple" sash="#D8A83A" talk={0.8} />),
  mk('असुर', 'सींग · अग्नि केश · हँसी', fig(ASUR)),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
