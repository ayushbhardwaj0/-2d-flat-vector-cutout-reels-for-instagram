// 6 s storm demo: Rudra Shiva on a krodh storm sky, stylised cloud banks with glowing rims, rain, two lightning strikes
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath } from './toon/kit3d';
import { Character, SHIVA } from './toon/people';
import { StormSky, Rain, Lightning } from './toon/storm';
import { Embers, Impact, shake } from './toon/fx';
const Flash: React.FC<{ f: number; a: number }> = ({ f, a }) => { const k = f - a; return k < 0 || k > 6 ? null : <AbsoluteFill style={{ background: '#FFF4E0', opacity: (1 - k / 6) * 0.45 }} />; };
const C: React.FC = () => {
  const f = useCurrentFrame();
  const s = shotPath(f, [[0, { pos: [0, 10, -34], look: [0, 12, 10], fov: 50 }], [180, { pos: [0, 11, -26], look: [0, 12.5, 10], fov: 46 }]]);
  const sh = shake(f, 45, 0.8); const sh2 = shake(f, 120, 0.8);
  return <><Scene3D sky="linear-gradient(#5A1E10 0%,#B8501E 55%,#F0A050 100%)" fog={['#C8602A', 120, 600]} overlay={<Impact f={f} at={120} x={270} y={330} color="#FFB060" />}>
    <CamRig pullback={false} shot={{ ...s, pos: [s.pos[0] + sh[0] + sh2[0], s.pos[1] + sh[1] + sh2[1], s.pos[2]] }} />
    <hemisphereLight args={['#FFD0A0', '#5A2010', 1.2]} /><directionalLight position={[20, 60, -60]} intensity={2} color="#FFC890" />
    <StormSky f={f} mood="krodh" />
    <Rain f={f} centre={[0, 0, 5]} r={30} h={40} />
    <Lightning f={f} from={[13, 55, 20]} to={[8, 2, 16]} at={44} len={12} seed={3} />
    <Lightning f={f} from={[-14, 55, 20]} to={[-7, 2, 16]} at={118} len={12} seed={8} />
    <Embers f={f} r={20} n={60} />
    <Character look={SHIVA} f={f} at={[0, 0, 6]} expr="fierce" pose={{ arms: [{ sx: 20, sz: 38, el: 40, item: 'damru' }, { sx: 110, sz: 55, el: 10, item: 'trishul' }] }} />
  </Scene3D><Flash f={f} a={44} /><Flash f={f} a={118} /></>;
};
export const SCENES = [{ s: 0, e: 6, C }];
