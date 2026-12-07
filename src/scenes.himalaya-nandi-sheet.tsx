// HD sheet: Himalaya-in-winter set (snowfall, snow-loaded pines, peaks, frozen stream) + the new white NANDI (for approval)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, V3 } from './toon/kit3d';
import { Character, SHIVA, PARVATI, ArmPose, TRI_HOLD } from './toon/people';
import { HimalayaWinter, SKY_WINTER, FOG_WINTER, winterLights, SnowOverlay, Nandi3D, SnowGround, SnowPines, forestSpots, SnowFall, HimPeaks } from './toon/himsnow';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={50} y={850} width={440} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={13} fill="#E8D9C0">{sub}</text>}</g>);
const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
const DOWN: ArmPose = { sz: 10, el: 20 };
const P = (t: string, sub: string, cam: V3, look: V3, fov: number, body: (f: number) => React.ReactNode, snow2d = true): React.FC<SP> => () => {
  const f = useCurrentFrame() + 40;
  return <Scene3D fadeIn={0} sky={SKY_WINTER} fog={FOG_WINTER} overlay={<>{snow2d && <SnowOverlay f={f} />}<Label t={t} sub={sub} /></>}>
    <CamRig pullback={false} float={0} shot={{ pos: cam, look, fov }} />{winterLights}{body(f)}</Scene3D>;
};
const nearPines = forestSpots({ n: 26, r0: 10, r1: 40, arc: [0.3, Math.PI - 0.3], seed: 5, h0: 16, h1: 26 });
const LIST: React.FC<SP>[] = [
  P('हिमालय · सर्दी', 'बर्फ़बारी, बर्फ़ से लदे पेड़, पहाड़, जमी नदी, कौवे', [0, 34, -95], [0, 14, 60], 52, (f) => <HimalayaWinter f={f} />),
  P('बर्फ़ से लदे पेड़', 'हर परत पर मोटी सफ़ेद बर्फ़', [0, 12, -22], [0, 14, 30], 50, (f) => <><SnowGround /><SnowPines spots={nearPines} /><HimPeaks /><SnowFall f={f} centre={[0, 0, 0]} r={20} h={28} n={200} /></>),
  P('नंदी', 'सफ़ेद बैल · बड़ा कूबड़ · लाल तिलक', [3, 7.5, -24], [0.8, 5.2, 0], 40, (f) => <><HimalayaWinter f={f} stream={false} /><Nandi3D f={f} at={[0, 0, 0]} rotY={0.3} /></>),
  P('नंदी · चेहरा', 'शांत आँखें, छोटे सींग, माथे पर तिलक', [9.9, 7.3, -7.4], [4.3, 5.9, -1.2], 38, (f) => <><HimalayaWinter f={f} stream={false} /><Nandi3D f={f} at={[0, 0, 0]} rotY={0.3} /></>),
  P('नंदी चलते हुए', 'चाल के साथ · (विकल्प: लाल वस्त्र + घंटी)', [-4, 7, -24], [1, 5.5, 0], 42, (f) => <><HimalayaWinter f={f} stream={false} /><Nandi3D f={f} at={[(f % 60) * 0.02, 0, 0]} gait="walk" rotY={-0.15} decor /></>),
  P('महादेव · माता · नंदी', 'बर्फ़ में साथ चलते हुए', [2.4, 13, -38], [2.4, 8, 0], 46, (f) => <><HimalayaWinter f={f} stream={false} />
    <Character look={SHIVA} f={f} at={[-2.6, 0, -1]} rotY={0.1} expr="calm" pose={{ arms: [DOWN, TRI_HOLD] }} />
    <Character look={PARVATI} f={f} at={[3.2, 0, -2]} rotY={-0.1} expr="smile" pose={{ arms: [DOWN, DOWN] }} />
    <Nandi3D f={f} at={[8, 0, 8]} rotY={1.05} s={1.0} /></>),
];
export const SCENES = LIST.map((Cc, i) => ({ s: i, e: i + 1, C: Cc }));
