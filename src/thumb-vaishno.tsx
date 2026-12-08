// Cover for "भैरव बिना यात्रा अधूरी?": Bhairav (left, fierce) vs Mahakali (right, 8 arms) at the holy cave, title tiles at the bottom.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, MAHAKALI, BHAIRAV, ArmPose } from './toon/people';
import { CaveMouth } from './toon/vaishno-sets';
import { StormSky } from './toon/storm';
import { ThumbTitle } from './toon/thumbtitle';
import { Embers } from './toon/fx';

const TRI: ArmPose = { sx: 12, sz: 30, el: 20, item: 'trishul', itemRot: [180, 0, 26] };
const KALI: ArmPose[] = [
  { sx: 30, sz: 25, sy: -30, el: 110 }, { sx: 10, sz: 22, el: 12, item: 'trishul', itemRot: [180, 0, 24] },
  { sx: 15, sz: 60, el: 30, item: 'sword' }, { sx: 15, sz: 60, el: 30, item: 'chakraV' },
  { sx: 10, sz: 95, el: 25, item: 'shankh' }, { sx: 10, sz: 95, el: 25, item: 'damru' },
  { sx: 5, sz: 130, el: 20, item: 'kapal' }, { sx: 5, sz: 130, el: 20, item: 'padma' },
];
export const VaishnoThumb: React.FC = () => {
  const f = 40 + useCurrentFrame();
  return <AbsoluteFill>
    <Scene3D fadeIn={0} sky="linear-gradient(#1A0E14 0%,#4A2026 50%,#8A4A3A 100%)" fog={['#3A1E22', 300, 2000]} overlay={<><ThumbTitle rows={[['भैरव', 'बिना'], ['यात्रा', 'अधूरी?']]} pos="bottom" size={60} y0={592} /><text x={260} y={790} textAnchor="middle" fontFamily="HindD" fontWeight={700} fontSize={44} fill="#FFFFFF" stroke="#1A0A04" strokeWidth={7} paintOrder="stroke">वैष्णो देवी</text></>}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 10, -30], look: [0, 4.2, 4], fov: 50 }} />
      <hemisphereLight args={['#FFC8B0', '#2A1418', 1.0]} /><directionalLight position={[-40, 60, -60]} intensity={2.0} color="#FFD0B0" /><directionalLight position={[40, 20, 50]} intensity={1.4} color="#FF6A3A" /><ambientLight intensity={0.3} />
      <CaveMouth f={f} />
      <StormSky f={f} centre={[0, 20, 60]} mood="krodh" />
      <Character look={BHAIRAV} f={f} at={[4.8, 0, 1]} rotY={0.5} expr="fierce" talk={0.6} blink={false} pose={{ arms: [{ sx: 75, sz: 5, el: 15 }, TRI], headTilt: -4 }} />
      <Character look={MAHAKALI} f={f} at={[-3.4, 0, 4]} rotY={-0.3} expr="fierce" talk={0.3} blink={false} pose={{ arms: KALI }} />
      <Embers f={f} centre={[0, 0, 3]} r={12} h={22} n={50} color="#FF8A40" />
    </Scene3D>
  </AbsoluteFill>;
};
