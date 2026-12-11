// Cover for "महादेव भूखे क्यों?": Mahadev with an empty begging bowl on cracked famine earth (left),
// the glowing goddess Annapurna with her golden pot of rice (right). Title tiles on top, yellow/white alternate.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, SHIVA, ANNAPURNA } from './toon/people';
import { DeadTrees } from './toon/fx25';
import { Embers } from './toon/fx';
import { ThumbTitle } from './toon/thumbtitle';
import { CrackClay, DustHaze, Bones, VILLAGERS } from './scenes.anna';

export const AnnaThumb: React.FC = () => {
  const f = 40 + useCurrentFrame();
  return <AbsoluteFill>
    <Scene3D fadeIn={0} sky="linear-gradient(#7A3A18 0%,#C8702A 40%,#F2B864 75%,#FFE0A0 100%)" fog={['#E8B070', 200, 1400]}
      overlay={<ThumbTitle rows={[['महादेव', 'भूखे'], ['क्यों?']]} pos="top" size={62} />}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 8.5, -30], look: [0, 10.8, 0], fov: 48 }} />
      <hemisphereLight args={['#FFE2C0', '#5A3A20', 1.0]} /><directionalLight position={[-40, 50, -40]} intensity={2.4} color="#FFD2A0" /><directionalLight position={[40, 30, -60]} intensity={1.4} color="#FFE8C8" /><ambientLight intensity={0.3} />
      <CrackClay rep={60} /><DeadTrees n={14} r0={24} r1={120} /><DustHaze f={f} /><Bones at={[9, 0, -6]} rot={2.4} />
      <Character look={SHIVA} f={f} at={[2.6, 0, 0]} rotY={-0.15} expr="sad" blink={false} talk={0.35} pose={{ arms: [{ sx: 8, sz: 12, el: 14 }, { sx: 52, sz: -4, sy: 0, el: 58, item: 'bhiksha' }], headTilt: 0.12 }} />
      <Character look={ANNAPURNA()} f={f} at={[-3.8, 0, 3]} rotY={0.3} expr="smile" blink={false} pose={{ arms: [{ sx: 40, sz: 16, sy: -10, el: 84, item: 'ladle' }, { sx: 26, sz: 18, el: 78, item: 'annapot' }] }} />
      <pointLight position={[-4, 12, -4]} intensity={70} color="#FFD27A" distance={30} />
      <Character look={VILLAGERS[0]} f={f} at={[8.5, 0, 12]} rotY={-0.4} expr="anguish" blink={false} pose={{ sit: 1, arms: [{ sx: 22, sz: 4, el: 50, item: 'bhiksha' }, { sx: 8, sz: 12, el: 14 }], headTilt: 0.3 }} />
      <Embers f={f} centre={[-4, 0, 3]} r={6} h={16} n={26} color="#FFE6A0" />
    </Scene3D>
  </AbsoluteFill>;
};
