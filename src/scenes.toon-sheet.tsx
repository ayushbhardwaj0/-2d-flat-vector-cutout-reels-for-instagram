// 3D TOON ASSET SHEET (Kedarnath): one panel per second.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { KedarExterior, KedarInterior } from './toon/kedar';
import { Birds, Petals, SkyRays } from './kedar3d';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={100} y={848} width={340} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const ext = (t: string, sub: string, pos: [number, number, number], look: [number, number, number], fov = 50, birds = false): React.FC<SP> => () => {
  const f = useCurrentFrame() + 40;
  return <Scene3D fadeIn={0} fog={['#C8B4D8', 400, 1800]} under={<SkyRays cx={270} cy={300} f={f} op={0.14} />} overlay={<>{birds && <Birds f={f} y={140} />}<Label t={t} sub={sub} /></>}>
    <CamRig shot={{ pos, look, fov }} /><KedarExterior f={f} /></Scene3D>;
};
const int = (t: string, sub: string, pos: [number, number, number], look: [number, number, number], fov = 50): React.FC<SP> => () => {
  const f = useCurrentFrame() + 40;
  return <Scene3D fadeIn={0} sky="#1A0C06" overlay={<><Petals f={f} n={18} /><Label t={t} sub={sub} /></>}>
    <CamRig shot={{ pos, look, fov }} /><KedarInterior f={f} /></Scene3D>;
};
const LIST: React.FC<SP>[] = [
  ext('केदारनाथ मंदिर', 'धूसर पत्थर · त्रिकोण मुख · शिखर', [16, 7, -92], [0, 40, 10], 62, true),
  ext('नंदी', 'काला पत्थर · लाल वस्त्र · गेंदे की माला', [-14, 12, -72], [8, 9, -44], 42),
  ext('मंदिर द्वार', 'दीपस्तंभ · घंटियाँ · श्रद्धालु', [4, 14, -38], [0, 14, 0], 50),
  int('गर्भगृह', 'घंटियाँ · दीप · पीतल का आधार', [0, 15, -40], [0, 9, 8], 55),
  int('त्रिकोणी शिला', 'केदारनाथ ज्योतिर्लिंग', [-16, 10, -20], [2, 5, 0], 48),
  ext('घाटी', 'हिमालय · हिमशिखर', [-90, 70, -220], [0, 60, 200], 55, true),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
