// 3D WORLD DEMO (16 s): low-poly 3D backgrounds with camera fly-throughs + 2D puppets standing in the world.
// To preview: copy to scenes.tsx and set TOTAL = 16, CAPS/TITLES/SFX = [] in data.ts.
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt, sp } from './kit';
import { Defs, Shiv, Snow, GodRays } from './deva';
import { RoyalKing } from './royal';
import { World3D, camPath, camOrbit, camLookAt, groundY, puppet } from './world3d';

type SP = { t0: number; dur: number };

// 1. Kedarnath: camera glides in low over the valley toward the stone temple (establishing shot)
const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const cam = camPath(f, [[0, { x: 20, y: 46, z: -40, yaw: -4, pitch: -10, fov: 62 }], [dur, { x: 4, y: 30, z: 150, yaw: -1, pitch: -6, fov: 56 }]]);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="kedarnath" time="day" cam={cam} /><Snow f={f} n={18} /></Stage>;
};

// 2. Himalaya trail: five figures walk up the path toward the camera, which drifts back ahead of them
const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const walk = f * 0.35;
  const actors = [0, 1, 2, 3, 4].map((i) => {
    const z = 40 + walk + i * 12, x = -Math.sin(z / 70) * 18 + (i % 2 ? 2 : -2);
    const bob = Math.abs(Math.sin(f / 5 + i)) * 0.6;
    return { at: [x, groundY('himalaya', 1, x, z) + bob, z] as [number, number, number], render: puppet(11, (sx, sy, s) => <RoyalKing x={sx} y={sy} s={s} f={f + i * 9} beard={i === 0} dhoti={i % 2 ? 'purple' : 'crimson'} margin={-999} />) };
  });
  const lead = 40 + walk;
  // camera walks backwards ahead of the group, a little above, looking at them (puppets face the viewer)
  const cz = lead + 95;
  const cam = camLookAt([-Math.sin(cz / 70) * 18 + 6, groundY('himalaya', 1, 0, cz) + 22, cz], [-Math.sin((lead + 20) / 70) * 18, groundY('himalaya', 1, 0, lead + 20) + 4, lead + 20], 56);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="himalaya" time="day" cam={cam} actors={actors} /><Snow f={f} n={30} /></Stage>;
};

// 3. Meadow: Shiv stands on the green slope, camera slowly orbits around him (hero shot)
const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const at: [number, number, number] = [0, groundY('meadow', 2, 0, 120), 120];
  const cam = camOrbit(f, [at[0], at[1] + 9, at[2]], 34, 2, 0.35, 160);
  const k = Math.min(1, sp(f - 6));
  return (
    <Stage dur={dur} push={0}><Defs />
      <World3D f={f} preset="meadow" time="sunset" seed={2} cam={{ ...cam, fov: 58 }}
        actors={[{ at, render: puppet(13, (sx, sy, s) => <Shiv x={sx} y={sy} s={s} f={f} blink={blinkAt(f)} calm halo={k} bless={k} />) }]} />
      <GodRays cx={270} cy={300} f={f} color="#FFE2A0" op={0.06 * k} />
    </Stage>
  );
};

// 4. Snow peaks at night: high crane shot sweeping over the ridges
const S4: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const cam = camPath(f, [[0, { x: -60, y: 70, z: -60, yaw: 18, pitch: -14, fov: 60 }], [dur, { x: 30, y: 90, z: 80, yaw: -12, pitch: -10, fov: 60 }]]);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="snowpeak" time="night" seed={3} cam={cam} /><Snow f={f} n={45} /></Stage>;
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 4, C: S1 }, { s: 4, e: 8, C: S2 }, { s: 8, e: 12, C: S3 }, { s: 12, e: 16, C: S4 },
];
