// Cover for "शनि पर तेल क्यों?": Shani pinned under the hill crying out, Hanuman towering behind with the gada,
// golden oil pouring onto Shani. Title tiles at the BOTTOM (user), alternate yellow/white, inside the safe zone.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, HANUMAN, SHANI } from './toon/people';
import { ForestSet, ForestLights, Mountain, ShaniLying, Lota, OilStream, Glow } from './toon/shani-sets';
import { ThumbTitle } from './toon/thumbtitle';
import { SKY } from './toon/sky';
import { Embers } from './toon/fx';

export const ShaniThumb: React.FC = () => {
  const f = 40 + useCurrentFrame();
  return <AbsoluteFill>
    <Scene3D fadeIn={0} sky={SKY.sunset} fog={['#F0C8A0', 900, 4200]} overlay={<ThumbTitle rows={[['शनि', 'पर', 'तेल'], ['क्यों?']]} pos="bottom" size={60} />}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 14, -26], look: [0, 7.2, 2], fov: 54 }} />
      <ForestLights />
      <ForestSet f={f} time="sunset" tree={false} />
      <Character look={SHANI} f={f} at={[-3.6, 0, 2]} rotY={-0.3} expr="shock" talk={0.5} blink={false} pose={{ arms: [{ sx: 70, sz: 40, el: 60 }, { sx: 70, sz: 40, el: 60 }], headTilt: -10 }} />
      <Character look={HANUMAN} f={f} at={[3.4, 0, 5]} rotY={0.1} expr="fierce" blink={false} pose={{ arms: [{ sx: 0, sz: 170, el: 5 }, { sx: 80, sz: -25, el: 15 }], headTilt: 6 }} />
      <Lota at={[1.7, 13.9, 4.2]} s={0.8} tilt={1.25} />
      <OilStream from={[0.7, 14.1, 4.0]} to={[-3.4, 12.6, 2.0]} f={f} w={0.16} />
      <Glow at={[-3.5, 12.5, 1.6]} s={8} c="#FFD060" op={0.7} />
      <Glow at={[3.2, 13, 7]} s={20} c="#FFE7A0" op={0.3} />
      <Embers f={f} centre={[1, 0, 2]} r={8} h={14} n={22} color="#FFD060" />
    </Scene3D>
  </AbsoluteFill>;
};
