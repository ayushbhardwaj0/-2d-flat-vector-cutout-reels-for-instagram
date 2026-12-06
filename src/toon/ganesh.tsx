// Ganesh-janma reel kit: Bal Ganesh (human-headed baby), Garuda, young elephant, river bank, festival decorations, glowing head-orb
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, outlineMat, glowTex, canvasTex } from './kit3d';
import { Character, Look, ArmPose, Pose } from './people';

/** Bal Ganesh before the elephant head: chubby fair baby, big head, small gold mukut, yellow dhoti, gold necklace */
export const BALAK: Look = { skin: '#F4C8A6', skinD: '#DCA684', head: 'band', hair: '#1A1210', tilak: 'red', dhoti: '#F2C020', dhotiD: '#C8961A', chest: 'bare', necklace: 'gold', belly: 0.55, headScale: 1.5, build: 0.85, height: 0.6 };
/** Bal Ganesh after the elephant head (same baby body) */
export const BALAK_GAJA: Look = { skin: '#F2B898', skinD: '#D89878', head: 'mukut', hair: '#F2B898', tilak: 'none', gaja: true, dhoti: '#F2C020', dhotiD: '#C8961A', chest: 'bare', necklace: 'gold', belly: 0.6, headScale: 1.1, build: 0.85, height: 0.6 };
export const BABY_ARMS: ArmPose[] = [{ sx: 25, sz: 20, el: 60 }, { sx: 25, sz: 20, el: 60 }];
/** Garuda: golden body, white face with a hooked eagle beak, gold mukut, red wings (Silparatna / common iconography) */
export const GARUDA: Look = { skin: '#E8B040', skinD: '#C08A24', head: 'mukut', crownScale: 0.6, hair: '#2A1A10', tilak: 'vaishnav', beak: '#F4EEDC', dhoti: '#C81E2A', dhotiD: '#981420', chest: 'kavach', necklace: 'gold', build: 1.1 };

/** hands joined in namaskar in front of the chest */
export const NAMASKAR: ArmPose = { sx: 20, sz: 28, sy: 52, el: 150 };
/** hands joined in namaskar for a standing Character (pass arms: [] to the Character and put this in the same group):
 *  elbows out, forearms rising inward, palms pressed together in front of the chest, fingers up, nails, thumbs, knuckles */
export const NamaskarArms: React.FC<{ skin: string; skinD: string; b?: number }> = ({ skin, skinD, b = 1.1 }) => {
  const sk = toon(skin), gd = toon('#F2C850'), k = b / 1.1;
  const GARUDA = { skin, skinD };
  return <group scale={[k, 1, 1]}>{[-1, 1].map((sd) => <group key={sd}>
        {bone([sd * 1.72, 8.3, 0], [sd * 2.05, 6.45, -0.55], 0.42, sk, 'ua' + sd)}{bone([sd * 2.05, 6.45, -0.55], [sd * 0.2, 7.45, -1.8], 0.34, sk, 'fa' + sd)}
        <mesh position={[sd * 1.95, 7.3, -0.3]} rotation={[0, 0, sd * 0.2]} scale={[0.5, 0.18, 0.5]} material={gd}><cylinderGeometry args={[1, 1, 1, 14]} /></mesh>
        <mesh position={[sd * 0.32, 7.5, -1.75]} rotation={[0, 0, sd * 1.0]} scale={[0.4, 0.15, 0.4]} material={gd}><cylinderGeometry args={[1, 1, 1, 14]} /></mesh>
        {/* palm (flat, pressed to the other) + four fingers side by side pointing up + thumb along the front, with pale nails and palm creases */}
        <Ink geo={new THREE.SphereGeometry(1, 14, 12)} mat={sk} position={[sd * 0.12, 7.9, -1.9]} scale={[0.12, 0.42, 0.32]} w={0.12} />
        {[[-0.2, 0.36], [-0.07, 0.42], [0.06, 0.4], [0.18, 0.32]].map(([dz, L], k) => <group key={'fg' + k}>
          <Ink geo={new THREE.CapsuleGeometry(1, 1, 4, 8)} mat={sk} position={[sd * 0.1, 8.28 + L / 2, -1.9 + dz]} scale={[0.075, L / 2, 0.065]} w={0.18} />
          <mesh position={[sd * 0.1, 8.28 + L / 2 - 0.06, -1.9 + dz]} scale={[0.08, 0.014, 0.068]} material={toon(GARUDA.skinD)}><sphereGeometry args={[1, 8, 6]} /></mesh>
          <mesh position={[sd * 0.17, 8.28 + L - 0.05, -1.9 + dz]} scale={[0.02, 0.05, 0.045]} material={toon('#F8E6C0')}><sphereGeometry args={[1, 8, 6]} /></mesh></group>)}
        {[-0.2, -0.07, 0.06, 0.18].map((dz) => <mesh key={'kn' + dz} position={[sd * 0.2, 8.25, -1.9 + dz]} scale={[0.03, 0.035, 0.05]} material={toon(GARUDA.skinD)}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
        <Ink geo={new THREE.CapsuleGeometry(1, 1, 4, 8)} mat={sk} position={[sd * 0.13, 7.95, -2.24]} rotation={[0.35, 0, sd * 0.12]} scale={[0.08, 0.26, 0.08]} w={0.15} />
        <mesh position={[sd * 0.24, 7.75, -1.95]} rotation={[0, 0, sd * 0.15]} scale={[0.01, 0.2, 0.18]} material={toon(GARUDA.skinD)}><sphereGeometry args={[1, 8, 6]} /></mesh>
</group>)}</group>;
};
/** one flat feather blade (length 1, pointing -y from the root): curved vane with a pointed tip, both sides */
const featherGeo = (() => { let c: THREE.BufferGeometry | null = null; return () => {
  if (c) return c; const sh = new THREE.Shape();
  sh.moveTo(0, 0); sh.bezierCurveTo(0.16, -0.15, 0.2, -0.6, 0.1, -0.92); sh.quadraticCurveTo(0.03, -1.0, 0, -1.02); sh.quadraticCurveTo(-0.07, -0.95, -0.12, -0.85); sh.bezierCurveTo(-0.16, -0.55, -0.12, -0.15, 0, 0);
  return (c = new THREE.ShapeGeometry(sh, 12)); }; })();
const Feather: React.FC<{ len: number; w: number; c: string; tip: string; pos: V3; rot: number; z?: number; shaft?: string; dk?: string }> = ({ len, w, c, tip, pos, rot, shaft = '#F4E6C0', dk }) => {
  const dark = dk ?? (shaft === '#F4E6C0' ? '#6A0A12' : '#1E1610');
  return <group position={pos} rotation={[0, 0, rot]} scale={[w, len, 1]}>
    <mesh geometry={featherGeo()} material={toon(c, { side: THREE.DoubleSide })} />
    {/* darker inner vane (one half of the feather, along the shaft) for a two-tone real-feather look */}
    <mesh geometry={featherGeo()} position={[-0.02, -0.02, -0.003]} scale={[0.5, 0.96, 1]} material={toon(dark, { side: THREE.DoubleSide })} />
    <mesh geometry={featherGeo()} position={[0, -0.78, -0.006]} scale={[0.8, 0.24, 1]} material={toon(tip, { side: THREE.DoubleSide })} />
    {/* rachis (shaft) + dense barb lines on both vanes */}
    <mesh position={[0, -0.48, -0.01]} scale={[0.014, 0.96, 0.01]} material={toon(shaft)}><boxGeometry /></mesh>
    {[0.14, 0.24, 0.34, 0.44, 0.54, 0.64, 0.74].map((y) => [-1, 1].map((sd) => <mesh key={y + '' + sd} position={[sd * 0.055, -y, -0.012]} rotation={[0, 0, sd * 1.0]} scale={[0.005, 0.13, 0.01]} material={toon(sd < 0 ? '#F2C8A0' : dark)}><boxGeometry /></mesh>))}
    {/* one small notch near the tip, like a real flight feather */}
    <mesh position={[0.1, -0.7, -0.013]} rotation={[0, 0, 0.6]} scale={[0.07, 0.008, 0.01]} material={toon(dark)}><boxGeometry /></mesh>
  </group>;
};
/** golden-yellow version of the layered wing (user's choice for Garuda) */
const GoldWing: React.FC<{ side: 1 | -1; f: number; s?: number; flap?: number }> = ({ side, f, s = 1, flap = 1 }) => {
  const a = Math.sin(f / 5) * 0.4 * flap, sh = '#FFF4C8';
  const P = (k: string, n: number, x0: number, dx: number, y0: number, dy: number, z: number, r0: number, dr: number, len0: number, dl: number, w: number, cs: string[], tip: string, dk: string) =>
    Array.from({ length: n }, (_, i) => <Feather key={k + i} pos={[x0 + i * dx, y0 + i * dy, z + i * 0.002]} rot={r0 + i * dr} len={len0 + i * dl} w={w} c={cs[i % cs.length]} tip={tip} shaft={sh} dk={dk} />);
  return <group scale={[side * s, s, s]} rotation={[0, 0, side * a]}>
    <mesh position={[2.4, 0.55, 0]} rotation={[0, 0, 0.18]} scale={[2.6, 0.42, 0.3]} material={toon('#E0A41C')}><sphereGeometry args={[1, 16, 10]} /></mesh>
    <mesh position={[5.3, 1.0, 0]} rotation={[0, 0, 0.12]} scale={[1.6, 0.32, 0.24]} material={toon('#D8981A')}><sphereGeometry args={[1, 14, 10]} /></mesh>
    {/* inner root: feathers hanging right beside the body so no gap shows between wing and torso */}
    {P('rt', 6, -0.2, 0.18, 0.3, 0.02, 0.14, -0.12, 0.01, 3.6, 0, 1.6, ['#D8A01C', '#E4AC24'], '#9A6610', '#B8801A')}
    {/* back filler layer: long feathers behind everything so no sky shows through */}
    {P('bk', 22, 0.4, 0.3, 0.45, 0.03, 0.12, -0.05, 0.035, 3.5, 0.02, 1.7, ['#D8A01C', '#E0A820'], '#9A6610', '#B8801A')}
    {/* primaries: two staggered rows of long fingered feathers at the tip */}
    {P('p', 14, 4.5, 0.22, 1.0, -0.015, 0.08, 0.3, 0.085, 4.5, -0.08, 1.3, ['#E8AE20', '#F2BC2A'], '#A8700E', '#C88A14')}
    {P('p2', 13, 4.6, 0.22, 1.0, -0.015, 0.07, 0.35, 0.085, 4.1, -0.08, 1.2, ['#F0B828', '#E4A81E'], '#A06A0C', '#C08410')}
    {/* secondaries: two staggered rows along the arm */}
    {P('s', 18, 0.5, 0.24, 0.45, 0.028, 0.05, -0.05, 0.022, 3.45, -0.02, 1.6, ['#F2C030', '#E8B024'], '#B47A10', '#CC9018')}
    {P('s2', 17, 0.62, 0.24, 0.45, 0.028, 0.035, -0.04, 0.022, 3.1, -0.02, 1.5, ['#F6C838', '#EEB82A'], '#BC8212', '#D09620')}
    {/* greater, median and lesser coverts, densely overlapped */}
    {P('g', 24, 0.45, 0.23, 0.62, 0.022, -0.03, -0.1, 0.006, 1.9, 0, 1.35, ['#F6CC40', '#F2C238'], '#D89A1C', '#D8A024')}
    {P('m', 26, 0.4, 0.21, 0.72, 0.02, -0.055, -0.05, 0.004, 1.3, 0, 1.15, ['#FAD650', '#F6CC44'], '#E0A828', '#E0AC30')}
    {P('l', 30, 0.35, 0.19, 0.8, 0.018, -0.08, 0, 0, 0.95, 0, 1.0, ['#FCE070', '#FAD860'], '#E8B030', '#E8B840')}
    {P('l2', 30, 0.45, 0.19, 0.95, 0.018, -0.1, 0, 0, 0.6, 0, 0.9, ['#FDE680', '#FCE070'], '#F0C040', '#F0C850')}
  </group>;
};
/** realistic layered eagle wing (built along +x): marginal + covert rows, secondaries, long fingered primaries; red with gold tips; flap 0..1 */
export const Wing: React.FC<{ side: 1 | -1; f: number; s?: number; flap?: number; pal?: 'red' | 'eagle' | 'gold' }> = ({ side, f, s = 1, flap = 1, pal = 'red' }) => {
  const E = pal === 'eagle';
  if (pal === 'gold') return <GoldWing side={side} f={f} s={s} flap={flap} />;
  const a = Math.sin(f / 5) * 0.4 * flap;
  return <group scale={[side * s, s, s]} rotation={[0, 0, side * a]}>
    {/* wing bone: smooth leading edge */}
    <mesh position={[2.4, 0.55, 0]} rotation={[0, 0, 0.18]} scale={[2.6, 0.42, 0.3]} material={toon(E ? '#4A3424' : '#B8141E')}><sphereGeometry args={[1, 16, 10]} /></mesh>
    <mesh position={[5.3, 1.0, 0]} rotation={[0, 0, 0.12]} scale={[1.6, 0.32, 0.24]} material={toon(E ? '#3E2C1E' : '#A8121A')}><sphereGeometry args={[1, 14, 10]} /></mesh>
    {/* primaries: long separated "finger" feathers at the tip */}
    {Array.from({ length: 9 }, (_, i) => <Feather key={'p' + i} pos={[4.6 + i * 0.32, 1.0 - i * 0.02, 0.06 + i * 0.01]} rot={0.35 + i * 0.12} len={4.4 - i * 0.12} w={1.3} c={E ? (i % 2 ? '#2E2620' : '#3A3028') : (i % 2 ? '#A8121A' : '#B8141E')} tip={E ? '#0E0C0C' : '#2A0A0C'} shaft={E ? '#6A5A48' : undefined} />)}
    {/* secondaries along the arm */}
    {Array.from({ length: 10 }, (_, i) => <Feather key={'s' + i} pos={[0.6 + i * 0.42, 0.45 + i * 0.05, 0.04]} rot={-0.05 + i * 0.04} len={3.4 - i * 0.04} w={1.6} c={E ? (i % 2 ? '#3A2E24' : '#46382C') : (i % 2 ? '#C81E2A' : '#B8141E')} tip={E ? '#16120E' : '#6A0A10'} shaft={E ? '#6A5A48' : undefined} />)}
    {/* greater coverts */}
    {Array.from({ length: 13 }, (_, i) => <Feather key={'g' + i} pos={[0.5 + i * 0.42, 0.62 + i * 0.04, -0.03]} rot={-0.1 + i * 0.01} len={1.8} w={1.35} c={E ? (i % 2 ? '#5A4430' : '#6A5038') : (i % 2 ? '#D8282E' : '#E03A2E')} tip={E ? '#3A2C20' : '#A8141E'} shaft={E ? '#8A7458' : undefined} />)}
    {/* median coverts: extra overlapping row */}
    {Array.from({ length: 14 }, (_, i) => <Feather key={'m' + i} pos={[0.45 + i * 0.4, 0.7 + i * 0.035, -0.055]} rot={-0.05 + i * 0.008} len={1.25} w={1.15} c={E ? (i % 2 ? '#6A5038' : '#7A5C40') : (i % 2 ? '#E0342E' : '#C8202A')} tip={E ? '#4A3624' : '#F2A030'} shaft={E ? '#8A7458' : undefined} />)}
    {/* lesser coverts / marginals near the leading edge (scale-like, golden) */}
    {Array.from({ length: 16 }, (_, i) => <Feather key={'l' + i} pos={[0.4 + i * 0.36, 0.78 + i * 0.03, -0.08]} rot={0} len={0.95} w={1.0} c={E ? (i % 2 ? '#8A6440' : '#9A7048') : (i % 2 ? '#E8A020' : '#F2B82A')} tip={E ? '#6A4A30' : '#E06A1A'} />)}
  </group>;
};

/** Garuda in flight carrying Vishnu on his shoulders. pitch tilts the body forward; rider = element seated on top */
export const Garuda: React.FC<{ f: number; at?: V3; rotY?: number; s?: number; pitch?: number; rider?: React.ReactNode; flap?: number; arm?: ArmPose }> = ({ f, at = [0, 0, 0], rotY = 0, s = 1, pitch = -0.5, rider, flap = 1, arm = NAMASKAR }) => {
  const nam = arm === NAMASKAR, arms: ArmPose[] = nam ? [] : [arm, arm];
  const pose: Pose = { arms, walk: 0 };
  const bob = Math.sin(f / 5) * 0.35 * flap;
  return <group position={[at[0], at[1] + bob, at[2]]} rotation={[0, rotY, 0]} scale={s}>
    <group rotation={[pitch, 0, 0]}>
      <Character look={GARUDA} f={f} pose={pose} expr="fierce" />
      {/* namaskar arms: elbows out to the sides, forearms rising inward, palms pressed together in front of the chest, fingers up */}
      {nam && <NamaskarArms skin={GARUDA.skin} skinD={GARUDA.skinD} />}
      {/* wings from the upper back */}
      <group position={[0, 8.0, 1.0]} rotation={[-pitch * 0.8, 0, 0]}>{[-1, 1].map((sd) => <group key={sd} position={[sd * 0.35, 0, 0]} rotation={[0, 0, sd * 0.32]}><Wing side={sd as 1 | -1} f={f} flap={flap} s={1.25} pal="gold" /></group>)}</group>
      {/* tail feathers */}
      {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[(i - 2) * 0.45, 4.2, 1.6]} rotation={[0.9, 0, (i - 2) * 0.25]} scale={[0.3, 1.6, 0.08]} material={toon(i % 2 ? '#C81E2A' : '#F2B82A')}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
      {rider && <group position={[0, 7.6, 2.4]} rotation={[-pitch, 0, 0]}>{rider}</group>}
    </group>
  </group>;
};

/** trunk tube for the elephant */
const tube = (pts: V3[], r0: number, r1: number) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const N = 40, R = 12, g = new THREE.TubeGeometry(c, N, 1, R, false), pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i <= N; i++) { const cp = c.getPointAt(i / N), r = r0 + (r1 - r0) * (i / N); for (let j = 0; j <= R; j++) { const k = i * (R + 1) + j; const v = new THREE.Vector3(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(cp).multiplyScalar(r).add(cp); pos.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
};
/** young elephant (grey, soft wrinkles, small tusks). lying = asleep on its side-belly with legs folded, eyes closed; facing -z (head toward -z) */
export const Elephant3D: React.FC<{ f: number; at?: V3; rotY?: number; s?: number; lying?: boolean; headless?: boolean }> = ({ f, at = [0, 0, 0], rotY = 0, s = 1, lying = true, headless }) => {
  const skin = toon('#8C8E98'), dark = toon('#6E707A'), pink = toon('#D8A0A0');
  const breathe = 1 + Math.sin(f / 20) * 0.02;
  const trunk = useMemo(() => tube([[0, -0.3, -1.2], [0, -1.1, -1.9], [0, -1.9, -2.6], [0.3, -2.25, -3.4], [0.8, -2.15, -3.9], [1.1, -1.9, -3.9]], 0.6, 0.22), []);
  const legY = lying ? 1.2 : 3.2;
  return <group position={at} rotation={[0, rotY, 0]} scale={s}>
    <group position={[0, legY + 1.6, 0]}>
      <group scale={[breathe, breathe, 1]}><Ink geo={new THREE.SphereGeometry(1, 28, 20)} mat={skin} scale={[2.3, 2.1, 3.3]} w={0.02} /></group>
      {/* skin folds */}
      {!headless && <group position={[0, 0.7, -3.0]} rotation={[lying ? 0.35 : 0, 0, 0]}>
        <Ink geo={new THREE.SphereGeometry(1, 24, 18)} mat={skin} scale={[1.55, 1.55, 1.5]} w={0.02} />
        {[-1, 1].map((sd) => <group key={sd} position={[sd * 1.45, 0.1, 0.4]} rotation={[0, sd * 0.5, 0]}>
          <Ink geo={new THREE.SphereGeometry(1, 16, 12)} mat={skin} scale={[0.15, 1.35, 1.2]} w={0.02} />
          <mesh scale={[0.06, 1.0, 0.85]} position={[sd * -0.08, 0, 0]} material={pink}><sphereGeometry args={[1, 12, 10]} /></mesh></group>)}
        {/* closed sleeping eyes or open */}
        {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[sd * 0.62, 0.3, -1.3]} scale={[0.22, lying ? 0.03 : 0.12, 0.05]} material={toon('#1A1214')}><sphereGeometry args={[1, 10, 8]} /></mesh>)}
        <mesh geometry={trunk} material={skin} />
        {[-1, 1].map((sd) => <mesh key={'t' + sd} position={[sd * 0.55, -0.9, -1.25]} rotation={[-1.7, 0, sd * -0.2]} scale={[0.1, 0.5, 0.1]} material={toon('#FBF6EA')}><coneGeometry args={[1, 1, 10]} /></mesh>)}
      </group>}
      {/* tail */}
      <mesh position={[0, 0.4, 3.35]} rotation={[0.4, 0, 0]} scale={[0.08, 1.2, 0.08]} material={dark}><cylinderGeometry args={[1, 0.6, 1, 6]} /></mesh>
    </group>
    {/* legs: folded under when lying */}
    {lying ? <>{/* front legs stretched forward on the ground, hind legs folded beside the belly */}
      {[-1, 1].map((sd) => <group key={'fl' + sd} position={[sd * 1.0, 0.75, -2.4]} rotation={[Math.PI / 2, 0, 0]}><Ink geo={new THREE.CapsuleGeometry(0.7, 2.6, 6, 14)} mat={skin} w={0.02} /><mesh position={[0, 1.95, 0]} scale={[0.66, 0.2, 0.66]} material={toon('#E8E2D6')}><sphereGeometry args={[1, 10, 6]} /></mesh></group>)}
      {[-1, 1].map((sd) => <group key={'hl' + sd} position={[sd * 2.0, 0.8, 1.9]} rotation={[Math.PI / 2, 0, sd * 0.3]}><Ink geo={new THREE.CapsuleGeometry(0.75, 1.8, 6, 14)} mat={skin} w={0.02} /></group>)}</>
      : [[-1.3, -1.8], [1.3, -1.8], [-1.3, 1.8], [1.3, 1.8]].map(([x, z], i) => <group key={i} position={[x, 1.8, z]}><Ink geo={new THREE.CylinderGeometry(0.75, 0.7, 3.6, 14)} mat={skin} w={0.02} /></group>)}
  </group>;
};

/** glowing golden orb of light (the severed head shown reverently as light) */
export const LightOrb: React.FC<{ at: V3; s?: number; f: number }> = ({ at, s = 1, f }) => {
  const tex = glowTex();
  return <group position={at} scale={s * (1 + Math.sin(f / 4) * 0.06)}>
    <mesh><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#FFF6D0" /></mesh>
    <sprite scale={[7, 7, 1]}><spriteMaterial map={tex} color="#FFD060" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    <sprite scale={[14, 14, 1]}><spriteMaterial map={tex} color="#FFB030" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </group>;
};

/** marigold toran + hanging garlands + diyas for the Kailash birth festival */
export const Festival: React.FC<{ f: number; at?: V3; w?: number }> = ({ f, at = [0, 0, 0], w = 30 }) => <group position={at}>
  {Array.from({ length: Math.round(w / 1.2) }, (_, i) => { const x = -w / 2 + i * 1.2, y = 16 - Math.sin((i / (w / 1.2)) * Math.PI) * 2.2; return <mesh key={i} position={[x, y, 4]} scale={0.5} material={toon(i % 2 ? '#F2A01A' : '#F2C820')}><sphereGeometry args={[1, 10, 8]} /></mesh>; })}
  {Array.from({ length: 7 }, (_, k) => <group key={'g' + k} position={[-w / 2 + 2 + k * (w - 4) / 6, 15, 4]}>{Array.from({ length: 6 }, (_, j) => <mesh key={j} position={[0, -j * 0.8 + Math.sin(f / 20 + k) * 0.05, 0]} scale={0.38} material={toon(j % 2 ? '#F2A01A' : '#E8401E')}><sphereGeometry args={[1, 8, 6]} /></mesh>)}</group>)}
</group>;

/** Pushpabhadra river bank at dusk: water plane, sandy bank, reeds, boulders */
export const RiverBank: React.FC<{ f: number }> = ({ f }) => <group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} material={toon('#C8B48A')}><planeGeometry args={[900, 900]} /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-40, 0.05, 0]} material={toon('#4A86B0', { emissive: '#1A3A50', ei: 0.2 })}><planeGeometry args={[50, 900]} /></mesh>
  {Array.from({ length: 30 }, (_, i) => <mesh key={'w' + i} position={[-40 + ((i * 37) % 44) - 22, 0.12, ((i * 53) % 300) - 150 + ((f * 0.4) % 20)]} scale={[1.6, 0.02, 0.12]} material={toon('#D8ECF4')}><boxGeometry /></mesh>)}
  {Array.from({ length: 40 }, (_, i) => { const z = -120 + i * 6, x = -13 + ((i * 7) % 5); return <group key={'r' + i} position={[x, 0, z]}>{[0, 1, 2].map((k) => <mesh key={k} position={[k * 0.4, 1.4, 0]} rotation={[0, 0, (k - 1) * 0.15 + Math.sin(f / 15 + i) * 0.05]} scale={[0.08, 2.8, 0.08]} material={toon('#5A8A3A')}><cylinderGeometry args={[0.6, 1, 1, 5]} /></mesh>)}</group>; })}
  {[[12, -20, 3], [20, 15, 2.2], [-8, 30, 1.8], [30, -50, 4]].map(([x, z, r], i) => <mesh key={'b' + i} position={[x, r * 0.5, z]} scale={[r, r * 0.7, r]} material={toon('#8A8478')}><dodecahedronGeometry args={[1, 0]} /></mesh>)}
</group>;

/** scalloped brown body feathers */
const plumeTex = () => canvasTex('plume', 256, (g, S) => {
  g.fillStyle = '#7A5434'; g.fillRect(0, 0, S, S);
  for (let r = 0; r < 22; r++) for (let c = 0; c < 18; c++) { const x = c * S / 17 + (r % 2) * S / 34, y = r * S / 21;
    g.fillStyle = (r + c) % 3 ? '#8A6040' : '#6A4628'; g.beginPath(); g.ellipse(x, y, S / 30, S / 22, 0, 0, Math.PI); g.fill();
    g.strokeStyle = '#4A3018'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, S / 30, S / 22, 0, 0, Math.PI); g.stroke(); }
});
const bone = (a: V3, b: V3, r: number, m: THREE.Material, k: string) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); const mid = A.clone().add(B).multiplyScalar(0.5);
  return <mesh key={k} position={[mid.x, mid.y, mid.z]} quaternion={q} material={m}><capsuleGeometry args={[r, L, 6, 12]} /></mesh>; };
/** Garuda as in the user's reference painting: eagle-headed (brown feathers, orange hooked beak, gold crown), body flying level,
 *  human arms folded in namaskar, yellow dhoti legs trailing back, huge dark-brown eagle wings raised in a V behind the rider.
 *  Head points to -z. rider = Vishnu seated on his back. */
export const GarudaBird: React.FC<{ f: number; at?: V3; rotY?: number; s?: number; rider?: React.ReactNode; flap?: number; bank?: number }> = ({ f, at = [0, 0, 0], rotY = 0, s = 1, rider, flap = 1, bank = 0 }) => {
  const body = toon('#FFFFFF', { map: plumeTex(), key: 'plumeB' } as any), gold = toon('#E8B02A'), dhoti = toon('#F2B82A'), skin = toon('#C8945A'), beak = toon('#F0A030');
  const bob = Math.sin(f / 6) * 0.25 * flap;
  return <group position={[at[0], at[1] + bob, at[2]]} rotation={[0, rotY, bank]} scale={s}>
    {/* body */}
    <Ink geo={new THREE.SphereGeometry(1, 28, 20)} mat={body} scale={[1.7, 1.5, 3.4]} w={0.015} />
    <mesh position={[0, -0.2, -2.6]} scale={[1.35, 1.35, 1.2]} material={body}><sphereGeometry args={[1, 20, 16]} /></mesh>
    {/* neck + eagle head */}
    {bone([0, 0.6, -3.0], [0, 1.6, -3.6], 0.8, body, 'neck')}
    <group position={[0, 2.25, -3.9]} scale={1.2}>
      <Ink geo={new THREE.SphereGeometry(1, 22, 16)} mat={body} scale={[0.95, 1.0, 1.1]} w={0.02} />
      <mesh position={[0, 0.25, -0.55]} scale={[0.75, 0.55, 0.6]} material={toon('#9A7048')}><sphereGeometry args={[1, 16, 12]} /></mesh>
      {/* hooked beak */}
      <mesh position={[0, -0.05, -1.25]} rotation={[-Math.PI / 2 - 0.25, 0, 0]} scale={[0.36, 0.95, 0.32]} material={beak}><coneGeometry args={[1, 1, 16]} /></mesh>
      <mesh position={[0, -0.42, -1.6]} rotation={[-0.6, 0, 0]} scale={[0.1, 0.32, 0.12]} material={toon('#D88218')}><coneGeometry args={[1, 1, 10]} /></mesh>
      <mesh position={[0, -0.35, -0.95]} rotation={[-Math.PI / 2 + 0.25, 0, 0]} scale={[0.26, 0.6, 0.18]} material={toon('#E8C070')}><coneGeometry args={[1, 1, 12]} /></mesh>
      {/* eyes: amber with black pupil, under a feather brow */}
      {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.5, 0.32, -0.82]}><mesh scale={[0.2, 0.17, 0.08]} material={toon('#F2C030')}><sphereGeometry args={[1, 12, 10]} /></mesh>
        <mesh position={[0, 0, -0.06]} scale={0.085} material={toon('#120C08')}><sphereGeometry args={[1, 10, 8]} /></mesh>
        <mesh position={[0.03, 0.04, -0.12]} scale={0.03} material={toon('#FFFFFF')}><sphereGeometry args={[1, 6, 4]} /></mesh>
        <mesh position={[0, 0.2, -0.04]} rotation={[0, 0, sd * -0.25]} scale={[0.3, 0.07, 0.1]} material={toon('#4A3018')}><boxGeometry /></mesh></group>)}
      {/* small gold crown */}
      <group position={[0, 0.85, 0.05]}><mesh scale={[0.85, 0.35, 0.85]} material={gold}><cylinderGeometry args={[1, 1.1, 1, 16]} /></mesh>
        <mesh position={[0, 0.6, 0]} scale={[0.55, 0.9, 0.55]} material={gold}><coneGeometry args={[1, 1, 16]} /></mesh>
        <mesh position={[0, 0.15, -0.88]} scale={[0.14, 0.17, 0.06]} material={toon('#D3162A')}><sphereGeometry args={[1, 10, 8]} /></mesh>
        {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * 0.4; return <mesh key={i} position={[Math.sin(a) * 0.9, 0.45, -Math.cos(a) * 0.9]} scale={[0.1, 0.3, 0.06]} material={gold}><coneGeometry args={[1, 1, 6]} /></mesh>; })}</group>
      {/* gold earrings */}
      {[-1, 1].map((sd) => <mesh key={'k' + sd} position={[sd * 0.95, -0.2, 0]} scale={0.22} rotation={[0, Math.PI / 2, 0]} material={gold}><torusGeometry args={[1, 0.25, 8, 16]} /></mesh>)}
    </group>
    {/* necklace */}
    <mesh position={[0, 0.9, -3.3]} rotation={[1.1, 0, 0]} scale={[1.0, 1.0, 0.6]} material={gold}><torusGeometry args={[1, 0.12, 8, 24]} /></mesh>
    {/* arms folded in namaskar in front of the chest */}
    {[-1, 1].map((sd) => <group key={'a' + sd}>{bone([sd * 1.35, 0.4, -2.6], [sd * 1.1, -0.9, -3.5], 0.26, skin, 'u' + sd)}{bone([sd * 1.1, -0.9, -3.5], [sd * 0.18, -0.1, -4.25], 0.23, skin, 'f' + sd)}
      <mesh position={[sd * 1.12, -0.9, -3.5]} scale={0.36} material={gold}><torusGeometry args={[1, 0.22, 8, 16]} /></mesh>
      <mesh position={[sd * 0.1, 0.25, -4.35]} rotation={[0.3, 0, sd * 0.1]} scale={[0.12, 0.42, 0.24]} material={skin}><sphereGeometry args={[1, 10, 8]} /></mesh></group>)}
    {/* legs in a yellow dhoti trailing back, bare feet with anklets */}
    {[-1, 1].map((sd) => <group key={'l' + sd}>{bone([sd * 0.8, -0.6, 2.4], [sd * 0.9, -1.3, 4.8], 0.75, dhoti, 't' + sd)}{bone([sd * 0.9, -1.3, 4.8], [sd * 0.85, -0.7, 7.0], 0.5, dhoti, 's' + sd)}
      <mesh position={[sd * 0.85, -0.55, 7.35]} rotation={[-0.4, 0, 0]} scale={[0.32, 0.25, 0.6]} material={skin}><sphereGeometry args={[1, 10, 8]} /></mesh>
      <mesh position={[sd * 0.85, -0.65, 7.0]} rotation={[Math.PI / 2 - 0.3, 0, 0]} scale={0.42} material={gold}><torusGeometry args={[1, 0.2, 8, 16]} /></mesh></group>)}
    <mesh position={[0, -0.2, 2.0]} scale={[1.75, 1.45, 1.3]} material={dhoti}><sphereGeometry args={[1, 18, 14]} /></mesh>
    {/* tail feathers */}
    {Array.from({ length: 5 }, (_, i) => <mesh key={'tf' + i} position={[(i - 2) * 0.4, 0.5, 3.6]} rotation={[-1.2, 0, (i - 2) * 0.18]} scale={[0.32, 1.9, 0.07]} material={toon(i % 2 ? '#3A2E24' : '#5A4430')}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
    {/* wings raised in a V behind the rider */}
    {[-1, 1].map((sd) => <group key={'w' + sd} position={[sd * 1.4, 1.0, -0.8]} rotation={[0.1, sd * -0.15, sd * (0.7 + Math.sin(f / 6) * 0.18 * flap)]}><Wing side={sd as 1 | -1} f={0} flap={0} s={1.35} pal="eagle" /></group>)}
    {rider && <group position={[0, 1.45, -0.3]}>{rider}</group>}
  </group>;
};

/** Bal Ganesh's head after Shani's glance, shown reverently: the child's face with eyes closed, wrapped in a golden aura with a trail of light.
 *  at = centre of the head; s = size (1 = head about 2.4 units wide) */
export const FlyingHead: React.FC<{ f: number; at: V3; s?: number; spin?: number }> = ({ f, at, s = 1, spin = 0 }) => {
  const tex = glowTex();
  return <group position={at}>
    <sprite scale={[9 * s, 9 * s, 1]}><spriteMaterial map={tex} color="#FFD870" transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    <sprite scale={[18 * s, 18 * s, 1]}><spriteMaterial map={tex} color="#FFB040" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    <group rotation={[0, spin, Math.sin(f / 9) * 0.08]}><Character look={{ ...BALAK, onlyHead: true }} f={f} at={[0, -4.8 * s, 0]} s={s} expr="calm" blink pose={{ sit: 1, arms: BABY_ARMS }} /></group>
    {Array.from({ length: 10 }, (_, i) => <sprite key={i} position={[Math.sin(i * 2.1 + f / 7) * 0.8 * s, -1.6 * s - i * 0.9 * s, 0.6 * s + i * 0.3 * s]} scale={[(1.6 - i * 0.12) * s, (1.6 - i * 0.12) * s, 1]}><spriteMaterial map={tex} color="#FFE6A0" transparent opacity={0.7 - i * 0.06} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>)}
  </group>;
};
/** Goloka: golden divine realm - glowing cloud floor, lotus pond with open lotuses, golden light pillars, kadamba-like round trees */
export const Goloka: React.FC<{ f: number }> = ({ f }) => <group>
  {Array.from({ length: 46 }, (_, i) => { const a = i * 2.39, r = 6 + (i % 12) * 9; return <mesh key={'c' + i} position={[Math.cos(a) * r, -1.2 + (i % 3) * 0.4, Math.sin(a) * r + 14]} scale={[6 + (i % 4) * 2, 2.6, 5 + (i % 3) * 2]}><sphereGeometry args={[1, 16, 12]} /><meshToonMaterial color={i % 2 ? '#FFF4DA' : '#FCE8C0'} /></mesh>; })}
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}><circleGeometry args={[9, 40]} /><meshToonMaterial color="#7AC8E8" emissive="#3A88A8" emissiveIntensity={0.3} /></mesh>
  {Array.from({ length: 9 }, (_, i) => { const a = i * 0.7, r = 3 + (i % 3) * 2.2; return <group key={'l' + i} position={[Math.cos(a) * r, 0.3, Math.sin(a) * r]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.1, 18]} /><meshToonMaterial color="#3A9A4A" /></mesh>
    {Array.from({ length: 8 }, (_, k) => <mesh key={k} position={[Math.cos(k * 0.785) * 0.35, 0.35, Math.sin(k * 0.785) * 0.35]} rotation={[Math.sin(k * 0.785) * 0.6, 0, -Math.cos(k * 0.785) * 0.6]} scale={[0.22, 0.5, 0.1]}><sphereGeometry args={[1, 10, 8]} /><meshToonMaterial color={k % 2 ? '#F6A8C8' : '#FCC8DA'} /></mesh>)}</group>; })}
  {[[-22, 30], [24, 34], [-34, 60], [36, 64], [14, 92]].map(([x, z], i) => <group key={'t' + i} position={[x, 0, z]}>
    <mesh position={[0, 5, 0]}><cylinderGeometry args={[0.6, 0.9, 10, 8]} /><meshToonMaterial color="#8A5A30" /></mesh>
    <mesh position={[0, 12, 0]} scale={[6, 5, 6]}><sphereGeometry args={[1, 18, 14]} /><meshToonMaterial color="#4A9A3A" /></mesh>
    {Array.from({ length: 10 }, (_, k) => <mesh key={k} position={[Math.cos(k) * 4.5, 12 + Math.sin(k * 3) * 3, Math.sin(k) * 4.5 - 1]} scale={0.45}><sphereGeometry args={[1, 8, 6]} /><meshToonMaterial color="#F2C020" /></mesh>)}</group>)}
</group>;
