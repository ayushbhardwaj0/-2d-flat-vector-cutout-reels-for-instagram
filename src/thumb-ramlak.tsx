// Cover for "राम ने लक्ष्मण को मृत्युदंड क्यों दिया?": weeping Ram + Lakshman with joined hands, Kaal behind, tiles at the bottom.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Puppet, useTextures } from './toon/puppet';
import { PalaceHall } from './toon/vidura';
import { ThumbTitle } from './toon/thumbtitle';

export const RamLakThumb: React.FC = () => {
  const f = 30 + useCurrentFrame();
  const tx = useTextures('rl', ['ram_p3', 'lak_p4', 'kal_p6']);
  if (!tx) return <AbsoluteFill />;
  return <AbsoluteFill>
    <Scene3D fadeIn={0} sky="#2A1810" fog={['#2A1810', 80, 260]} overlay={<ThumbTitle rows={[['लक्ष्मण', 'को'], ['मृत्युदंड', 'क्यों?']]} pos="bottom" size={60} y0={600} />}>
      <CamRig pullback={false} float={0} shot={{ pos: [0, 8.6, -21], look: [0, 6.2, 0], fov: 46 }} />
      <PalaceHall f={f} />
      <Puppet tx={tx} img="kal_p6" f={0} at={[0, 0, 5]} h={12.5} sway={0} />
      <Puppet tx={tx} img="ram_p3" f={0} at={[2.7, 0, 0]} h={11.5} sway={0} />
      <Puppet tx={tx} img="lak_p4" f={0} at={[-2.7, 0, 0]} h={11} sway={0} />
    </Scene3D>
  </AbsoluteFill>;
};
