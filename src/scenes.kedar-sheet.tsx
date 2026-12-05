// ASSET SHEET for the Kedarnath reel (one panel per second).
import React from 'react';
import { Stage } from './chrome';
import { useT } from './kit';
import { Defs } from './deva';
import { camLookAt, World3D } from './world3d';
import { KedarExterior, KedarInterior, Z0, TY } from './kedar-sets';
import { Birds, SkyRays, Petals } from './kedar3d';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={100} y={848} width={340} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  return <Stage dur={dur} push={0}><Defs />{body(f + 30)}<Label t={t} sub={sub} /></Stage>;
};
const LIST: React.FC<SP>[] = [
  mk('केदारनाथ मंदिर', 'धूसर पत्थर · त्रिकोण मुख · शिखर', (f) => <><KedarExterior f={f} cam={camLookAt([-8, 13, Z0 - 66], [2, 40, Z0], 62)} overSky={<SkyRays cx={270} cy={330} f={f} />} /><Birds f={f} y={150} /></>),
  mk('नंदी', 'काला पत्थर · लाल वस्त्र · गेंदे की माला', (f) => <KedarExterior f={f} cam={camLookAt([-14, 17, Z0 - 64], [6, 15, Z0 - 38], 48)} />),
  mk('मंदिर द्वार', 'दीपस्तंभ · श्रद्धालु', (f) => <KedarExterior f={f} cam={camLookAt([-8, 19, Z0 - 30], [0, 22, Z0], 54)} />),
  mk('गर्भगृह', 'घंटियाँ · दीप · पीतल का आधार', (f) => <><KedarInterior f={f} cam={camLookAt([0, 16, -26], [0, 12, 28], 58)} /><Petals f={f} n={14} /></>),
  mk('त्रिकोणी शिला', 'केदारनाथ ज्योतिर्लिंग', (f) => <><KedarInterior f={f} cam={camLookAt([-14, 13, -6], [2, 6, 25], 52)} /><Petals f={f} n={20} /></>),
  mk('घाटी', 'हिमालय · मंदाकिनी', (f) => <KedarExterior f={f} cam={camLookAt([-70, 70, 60], [0, 40, 300], 60)} />),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
