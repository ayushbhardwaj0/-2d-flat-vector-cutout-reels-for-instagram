// Ganesh-janma reel kit: Bal Ganesh (human-headed baby), Garuda, young elephant, river bank, festival decorations, glowing head-orb
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, outlineMat, glowTex } from './kit3d';
import { Character, Look, ArmPose, Pose } from './people';

/** Bal Ganesh before the elephant head: chubby fair baby, big head, small gold mukut, yellow dhoti, gold necklace */
export const BALAK: Look = { skin: '#F4C8A6', skinD: '#DCA684', head: 'band', hair: '#1A1210', tilak: 'red', dhoti: '#F2C020', dhotiD: '#C8961A', chest: 'bare', necklace: 'gold', belly: 0.55, headScale: 1.5, build: 0.85, height: 0.6 };
/** Bal Ganesh after the elephant head (same baby body) */
export const BALAK_GAJA: Look = { skin: '#F2B898', skinD: '#D89878', head: 'mukut', hair: '#F2B898', tilak: 'none', gaja: true, dhoti: '#F2C020', dhotiD: '#C8961A', chest: 'bare', necklace: 'gold', belly: 0.6, headScale: 1.1, build: 0.85, height: 0.6 };
export const BABY_ARMS: ArmPose[] = [{ sx: 25, sz: 20, el: 60 }, { sx: 25, sz: 20, el: 60 }];
/** Garuda: golden body, white face with a hooked eagle beak, gold mukut, red wings (Silparatna / common iconography) */
export const GARUDA: Look = { skin: '#E8B040', skinD: '#C08A24', head: 'mukut', crownScale: 0.6, hair: '#2A1A10', tilak: 'vaishnav', beak: '#F4EEDC', dhoti: '#C81E2A', dhotiD: '#981420', chest: 'kavach', necklace: 'gold', build: 1.1 };

/** one flat feather blade (length 1, pointing -y from the root): curved vane with a pointed tip, both sides */
const featherGeo = (() => { let c: THREE.BufferGeometry | null = null; return () => {
  if (c) return c; const sh = new THREE.Shape();
  sh.moveTo(0, 0); sh.bezierCurveTo(0.16, -0.15, 0.2, -0.6, 0.1, -0.92); sh.quadraticCurveTo(0.03, -1.0, 0, -1.02); sh.quadraticCurveTo(-0.07, -0.95, -0.12, -0.85); sh.bezierCurveTo(-0.16, -0.55, -0.12, -0.15, 0, 0);
  return (c = new THREE.ShapeGeometry(sh, 12)); }; })();
const Feather: React.FC<{ len: number; w: number; c: string; tip: string; pos: V3; rot: number; z?: number }> = ({ len, w, c, tip, pos, rot }) => <group position={pos} rotation={[0, 0, rot]} scale={[w, len, 1]}>
  <mesh geometry={featherGeo()} material={toon(c, { side: THREE.DoubleSide })} />
  <mesh geometry={featherGeo()} position={[0, -0.78, -0.005]} scale={[0.8, 0.24, 1]} material={toon(tip, { side: THREE.DoubleSide })} />
  {/* rachis (shaft) + a few barb lines */}
  <mesh position={[0, -0.48, -0.01]} scale={[0.012, 0.96, 0.01]} material={toon('#F4E6C0')}><boxGeometry /></mesh>
  {[0.25, 0.45, 0.65].map((y) => [-1, 1].map((sd) => <mesh key={y + '' + sd} position={[sd * 0.05, -y, -0.012]} rotation={[0, 0, sd * 0.9]} scale={[0.006, 0.12, 0.01]} material={toon('#7A0E14')}><boxGeometry /></mesh>))}
</group>;
/** realistic layered eagle wing (built along +x): marginal + covert rows, secondaries, long fingered primaries; red with gold tips; flap 0..1 */
export const Wing: React.FC<{ side: 1 | -1; f: number; s?: number; flap?: number }> = ({ side, f, s = 1, flap = 1 }) => {
  const a = Math.sin(f / 5) * 0.4 * flap;
  return <group scale={[side * s, s, s]} rotation={[0, 0, a]}>
    {/* wing bone: smooth leading edge */}
    <mesh position={[2.4, 0.55, 0]} rotation={[0, 0, 0.18]} scale={[2.6, 0.42, 0.3]} material={toon('#B8141E')}><sphereGeometry args={[1, 16, 10]} /></mesh>
    <mesh position={[5.3, 1.0, 0]} rotation={[0, 0, 0.12]} scale={[1.6, 0.32, 0.24]} material={toon('#A8121A')}><sphereGeometry args={[1, 14, 10]} /></mesh>
    {/* primaries: long separated "finger" feathers at the tip */}
    {Array.from({ length: 9 }, (_, i) => <Feather key={'p' + i} pos={[4.6 + i * 0.32, 1.0 - i * 0.02, 0.06 + i * 0.01]} rot={0.35 + i * 0.12} len={4.4 - i * 0.12} w={1.3} c={i % 2 ? '#A8121A' : '#B8141E'} tip="#2A0A0C" />)}
    {/* secondaries along the arm */}
    {Array.from({ length: 10 }, (_, i) => <Feather key={'s' + i} pos={[0.6 + i * 0.42, 0.45 + i * 0.05, 0.04]} rot={-0.05 + i * 0.04} len={3.4 - i * 0.04} w={1.6} c={i % 2 ? '#C81E2A' : '#B8141E'} tip="#6A0A10" />)}
    {/* greater coverts */}
    {Array.from({ length: 13 }, (_, i) => <Feather key={'g' + i} pos={[0.5 + i * 0.42, 0.62 + i * 0.04, -0.03]} rot={-0.1 + i * 0.01} len={1.8} w={1.35} c={i % 2 ? '#D8282E' : '#E03A2E'} tip="#A8141E" />)}
    {/* lesser coverts / marginals near the leading edge (scale-like, golden) */}
    {Array.from({ length: 16 }, (_, i) => <Feather key={'l' + i} pos={[0.4 + i * 0.36, 0.78 + i * 0.03, -0.08]} rot={0} len={0.95} w={1.0} c={i % 2 ? '#E8A020' : '#F2B82A'} tip="#E06A1A" />)}
  </group>;
};

/** Garuda in flight carrying Vishnu on his shoulders. pitch tilts the body forward; rider = element seated on top */
export const Garuda: React.FC<{ f: number; at?: V3; rotY?: number; s?: number; pitch?: number; rider?: React.ReactNode; flap?: number }> = ({ f, at = [0, 0, 0], rotY = 0, s = 1, pitch = -0.5, rider, flap = 1 }) => {
  const arms: ArmPose[] = [{ sx: 40, sz: 10, el: 80 }, { sx: 40, sz: 10, el: 80 }];
  const pose: Pose = { arms, walk: 0 };
  const bob = Math.sin(f / 5) * 0.35 * flap;
  return <group position={[at[0], at[1] + bob, at[2]]} rotation={[0, rotY, 0]} scale={s}>
    <group rotation={[pitch, 0, 0]}>
      <Character look={GARUDA} f={f} pose={pose} expr="fierce" />
      {/* wings from the upper back */}
      <group position={[0, 8.0, 1.0]} rotation={[-pitch * 0.8, 0, 0]}>{[-1, 1].map((sd) => <group key={sd} position={[sd * 0.8, 0, 0]}><Wing side={sd as 1 | -1} f={f} flap={flap} s={1.2} /></group>)}</group>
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
