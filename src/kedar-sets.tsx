// Ready "sets" for the Kedarnath reel: exterior (temple + Nandi + pilgrims + lamps + giant snow peak) and interior (garbhagriha + shivling).
import React from 'react';
import { World3D, Cam, Poly, V3, WTime } from './world3d';
import { kedarTemple, nandi, pilgrim, lampStand, lampTops, flameActors, bunting, emblemActor, shivling, shivGarlands, sanctum, bell, diya, peak, KEDAR_VALLEY_SEED, garland } from './kedar3d';

export const Z0 = 250, TY = 12; // facade z, plinth top
const PIL: [number, number, string, boolean][] = [
  [-9, -9, '#E07A1E', false], [-5, -11, '#C8202A', true], [7, -9.5, '#E8D8C0', false], [11, -11, '#D84A8A', true], [-14, -5, '#2A7A4A', true],
  [15, -5, '#F0A020', false], [-3, -26, '#3A5AA8', false], [5, -34, '#E07A1E', true], [-18, -40, '#C8202A', false], [20, -44, '#F4E8D8', false],
];
let extCache: { polys: Poly[]; top: V3; emblem: V3 } | null = null;
const buildExt = () => {
  if (extCache) return extCache;
  const out: Poly[] = [];
  peak(out, 0, 560, 300, 380, 7, '#7C84A2', '#F4F6FB', 0.28);
  peak(out, -260, 600, 220, 300, 8, '#7C84A2', '#F4F6FB', 0.32);
  peak(out, 250, 620, 240, 320, 9, '#7C84A2', '#F4F6FB', 0.3);
  const t = kedarTemple(out, 0, TY, Z0);
  nandi(out, 6, 8, Z0 - 40, 1.0);
  PIL.forEach(([x, dz, c, fem], i) => pilgrim(out, x, dz > -14 ? TY : 8, Z0 + dz, c, 1, fem, i));
  for (const sx of [-10, 10]) lampStand(out, sx, TY, Z0 - 3, 11);
  bunting(out, t.top, [-23, TY + 28, Z0 - 1], 20); bunting(out, t.top, [23, TY + 28, Z0 - 1], 20);
  extCache = { polys: out, top: t.top, emblem: t.emblem };
  return extCache;
};
const extExtra = (o: Poly[]) => { o.push(...buildExt().polys); };

export const KedarExterior: React.FC<{ f: number; cam: Cam; time?: WTime; overSky?: React.ReactNode }> = ({ f, cam, time = 'dusk', overSky }) => {
  const e = buildExt();
  const actors = [
    emblemActor(e.emblem),
    ...flameActors(f, [...lampTops(-10, TY, Z0 - 3, 11), ...lampTops(10, TY, Z0 - 3, 11)], 1.0),
    ...garland([[3.6, 8 + 3 + 7.6, Z0 - 40 + 5.6], [6, 8 + 3 + 6.2, Z0 - 40 + 7.4], [8.4, 8 + 3 + 7.6, Z0 - 40 + 5.6]], 0.55, 0.42),
  ];
  return <World3D f={f} cam={cam} preset="kedarnath" seed={KEDAR_VALLEY_SEED} time={time} extra={extExtra} actors={actors} overSky={overSky} fog={[200, 1400, 0.55]} />;
};

/* interior: shivling at (0,0,25) */
let intCache: Poly[] | null = null;
const intExtra = (o: Poly[]) => {
  if (!intCache) { intCache = []; sanctum(intCache, 25); shivling(intCache, 0, 0, 25, 1); for (const [x, z] of [[-22, 22], [22, 22], [-27, 34], [27, 34]]) lampStand(intCache, x, 0, z, 16); diya(intCache, 0, 0, 6, 1.2); }
  o.push(...intCache);
};
export const KedarInterior: React.FC<{ f: number; cam: Cam; bells?: boolean }> = ({ f, cam, bells = true }) => {
  const dyn: Poly[] = [];
  if (bells) { bell(dyn, [-12, 46, 14], 1.3, Math.sin(f / 11) * 14, 12); bell(dyn, [12, 46, 18], 1.3, Math.sin(f / 13 + 1) * 12, 9); bell(dyn, [0, 46, 30], 1.1, Math.sin(f / 9 + 2) * 10, 16); }
  const flames = [...[[-22, 22], [22, 22], [-27, 34], [27, 34]].flatMap(([x, z]) => lampTops(x, 0, z, 16)), [0, 1.0, 6] as V3];
  const actors = [...shivGarlands(0, 0, 25, 1), ...flameActors(f, flames, 1.3)];
  const glow = <g><defs><radialGradient id="kInGlow"><stop offset="0" stopColor="#FFC060" stopOpacity="0.22" /><stop offset="1" stopColor="#FFC060" stopOpacity="0" /></radialGradient></defs><ellipse cx={270} cy={600} rx={330} ry={300} fill="url(#kInGlow)" /></g>;
  return (
    <g>
      <World3D f={f} cam={cam} preset="void" time="interior" extra={intExtra} dyn={dyn} actors={actors} noGroundFill fog={[60, 400, 0.35]} />
      {glow}
    </g>
  );
};
