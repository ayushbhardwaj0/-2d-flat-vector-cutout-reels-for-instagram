// Sets + props for "शनि पर तेल क्यों?": Hanuman's forest clearing, the mountain he lifts, Shani Dham (open-air black shila,
// Shingnapur-style, devotees pouring oil on Saturday), oil pot + oil stream, Shani lying (pinned / wounded), crow vahan.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, hash, glowTex, canvasTex, toonGrad, Flame } from './kit3d';
import { Clouds, SkyTime } from './sky';
import { Valley, Pilgrim, Flag, Bell } from './kedar';
import { GreenPines, pineSpots } from './badri';
import { Character, SHANI, Expr, ArmPose, Look } from './people';
import { NamaskarArms } from './ganesh';

/* ---------------- forest clearing where Hanuman meditates ---------------- */
export const ForestLights: React.FC<{ dim?: number }> = ({ dim = 1 }) => <>
  <hemisphereLight args={['#E8F0FF', '#5A6A40', 1.3 * dim]} />
  <directionalLight position={[-80, 120, -90]} intensity={2.3 * dim} color="#FFF2DC" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
    shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={500} shadow-bias={-0.0006} />
  <ambientLight intensity={0.3 * dim} />
</>;
const BigTree: React.FC<{ at: V3; s?: number; f: number }> = ({ at, s = 1, f }) => {
  const sway = Math.sin(f / 40) * 0.02;
  return <group position={at} scale={s}>
    <Ink geo={useMemo(() => new THREE.CylinderGeometry(1.4, 2.4, 16, 12), [])} mat={toon('#6A4426')} position={[0, 8, 0]} w={0.03} />
    {[[-3, 13, 0, 0.6], [3, 14, 1, -0.6], [0, 15, -2, 0.2]].map(([x, y, z, r], i) => <mesh key={i} position={[x * 0.6, y, z]} rotation={[0, 0, r]} material={toon('#6A4426')}><cylinderGeometry args={[0.5, 0.8, 8, 8]} /></mesh>)}
    <group rotation={[sway, 0, sway]}>
      {[[0, 22, 0, 9], [-7, 19, 2, 7], [7, 19.5, -1, 7.5], [-3, 24, -4, 6.5], [4, 23, 4, 6.5], [0, 18, -6, 6]].map(([x, y, z, r], i) =>
        <mesh key={i} position={[x, y, z]} scale={[r, r * 0.72, r]} material={toon(i % 2 ? '#3F8A3A' : '#4E9A42', { flat: true })} castShadow><icosahedronGeometry args={[1, 1]} /></mesh>)}
    </group>
  </group>;
};
export const RockSeat: React.FC<{ at?: V3; s?: number }> = ({ at = [0, 0, 0], s = 1 }) => <group position={at} scale={s}>
  <mesh position={[0, 0.9, 0.6]} scale={[4.2, 1.6, 3.6]} material={toon('#8E867C', { flat: true })} castShadow receiveShadow><dodecahedronGeometry args={[1, 1]} /></mesh>
  <mesh position={[2.6, 0.5, 2.4]} scale={[1.6, 1.0, 1.4]} material={toon('#7E766C', { flat: true })}><dodecahedronGeometry args={[1, 0]} /></mesh>
</group>;
export const ForestSet: React.FC<{ f: number; time?: SkyTime; tree?: boolean }> = ({ f, time = 'day', tree = true }) => {
  const L = useMemo(() => pineSpots(60, 11, [-260, -35], [-20, 300]), []), R = useMemo(() => pineSpots(60, 17, [35, 260], [-20, 300]), []);
  const B = useMemo(() => pineSpots(40, 23, [-80, 80], [70, 300]), []);
  return <>
    <Clouds f={f} time={time} radius={700} height={220} />
    <Valley />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow><circleGeometry args={[34, 48]} /><meshToonMaterial color="#7AB656" gradientMap={toonGrad()} /></mesh>
    <GreenPines spots={L} /><GreenPines spots={R} /><GreenPines spots={B} />
    {tree && <BigTree at={[-9, 0, 10]} s={1.1} f={f} />}
    {Array.from({ length: 18 }, (_, i) => { const a = i * 2.1, r = 14 + (i % 6) * 3; return <mesh key={i} position={[Math.cos(a) * r, 0.3, Math.sin(a) * r]} scale={[0.6, 0.5, 0.6]} material={toon(i % 3 ? '#E8C83A' : '#F2F2F2')}><sphereGeometry args={[1, 8, 6]} /></mesh>; })}
  </>;
};

/* ---------------- the mountain Hanuman lifts (rocky hill with trees) ---------------- */
export const Mountain: React.FC<{ at: V3; s?: number; rot?: V3 }> = ({ at, s = 1, rot = [0, 0, 0] }) => <group position={at} scale={s} rotation={rot}>
  <mesh scale={[7, 4.5, 6]} material={toon('#8A7A6A', { flat: true })} castShadow><dodecahedronGeometry args={[1, 1]} /></mesh>
  <mesh position={[1, 3.6, 0]} scale={[4.6, 3.6, 4.2]} material={toon('#7A6A5A', { flat: true })} castShadow><dodecahedronGeometry args={[1, 1]} /></mesh>
  <mesh position={[-2.4, 2.6, 1]} scale={[3, 2.4, 3]} material={toon('#6E8A4A', { flat: true })}><dodecahedronGeometry args={[1, 1]} /></mesh>
  {[[-3, 4.2, 0], [2, 6.6, 1], [4, 3.4, -2], [-1, 6.4, -1], [0.5, 7.4, 0.5], [-4.5, 2.6, 2], [3.2, 5.4, 2.5]].map((p, i) => <group key={i} position={p as V3}>
    <mesh position={[0, 0.9, 0]} scale={[1.1, 2.2, 1.1]} material={toon(i % 2 ? '#2E7A44' : '#3E8A3A', { flat: true })}><coneGeometry args={[1, 1, 7]} /></mesh>
    <mesh position={[0, 1.9, 0]} scale={[0.8, 1.6, 0.8]} material={toon('#3E9A4A', { flat: true })}><coneGeometry args={[1, 1, 7]} /></mesh></group>)}
</group>;
/** dust cloud puff ring (impact) */
export const Dust: React.FC<{ at: V3; f: number; start: number; s?: number }> = ({ at, f, start, s = 1 }) => {
  const k = Math.max(0, (f - start) / 40); if (k <= 0 || k > 1.4) return null;
  return <group position={at} scale={s}>{Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, r = 3 + k * 9;
    return <mesh key={i} position={[Math.cos(a) * r, 1 + k * 2 + (i % 3), Math.sin(a) * r]} scale={2 + k * 3}><sphereGeometry args={[1, 10, 8]} /><meshToonMaterial color="#C8B49A" transparent opacity={Math.max(0, 0.75 - k * 0.55)} gradientMap={toonGrad()} /></mesh>; })}</group>;
};

/* ---------------- Shani lying on his back (pinned / wounded); head toward +z ---------------- */
export const ShaniLying: React.FC<{ f: number; at?: V3; rotY?: number; expr?: Expr; talk?: number; blink?: boolean; arms?: ArmPose[]; raise?: number }> = ({ f, at = [0, 0, 0], rotY = 0, expr = 'anguish', talk = 0, blink = false, arms, raise = 0 }) =>
  <group position={at} rotation={[0, rotY, 0]}>
    {/* lying across the frame: feet to screen-right (-x), head to screen-left (+x), face up */}
    <group rotation={[0, Math.PI / 2, 0]}><group position={[0, 1.3, -6]} rotation={[Math.PI / 2 - raise, 0, 0]}>
      <Character look={SHANI} f={f} expr={expr} talk={talk} blink={blink} pose={{ arms: arms ?? [{ sx: 20 + Math.sin(f / 11) * 8, sz: 70, el: 20 + Math.sin(f / 8) * 8 }, { sx: 20 + Math.sin(f / 13 + 2) * 8, sz: 70, el: 20 }], headTurn: Math.sin(f / 17) * 12, headTilt: Math.sin(f / 23) * 6 }} />
    </group></group>
  </group>;

/* ---------------- crow vahan ---------------- */
export const Crow: React.FC<{ at: V3; s?: number; rotY?: number; f?: number; fly?: boolean }> = ({ at, s = 1, rotY = 0, f = 0, fly }) => {
  const w = fly ? Math.sin(f / 2.5) * 0.7 : 0;
  return <group position={at} scale={s} rotation={[0, rotY, 0]}>
    <mesh position={[0, 1.6, 0]} scale={[0.8, 0.85, 1.25]} material={toon('#1A1A22')}><sphereGeometry args={[1, 20, 14]} /></mesh>
    <mesh position={[0, 2.5, -0.9]} scale={[0.5, 0.5, 0.55]} material={toon('#1A1A22')}><sphereGeometry args={[1, 16, 12]} /></mesh>
    <mesh position={[0, 2.45, -1.55]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.16, 0.6, 0.14]} material={toon('#2A2A30')}><coneGeometry args={[1, 1, 10]} /></mesh>
    {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * 0.25, 2.62, -1.28]} scale={0.07} material={toon('#E8C020')}><sphereGeometry args={[1, 8, 6]} /></mesh>
      <group position={[sd * 0.6, 1.9, 0.1]} rotation={[0, 0, sd * (fly ? 1.1 + w : 0.25)]}><mesh position={[sd * 0.2, -0.3, 0]} scale={[0.18, 0.95, 1.3]} material={toon('#22222C')}><sphereGeometry args={[1, 14, 10]} /></mesh></group>
      {!fly && <mesh position={[sd * 0.25, 0.45, -0.1]} scale={[0.06, 0.6, 0.06]} material={toon('#3A3A40')}><cylinderGeometry args={[1, 1, 1, 6]} /></mesh>}</group>)}
    <mesh position={[0, 1.4, 1.25]} rotation={[0.6, 0, 0]} scale={[0.45, 0.08, 0.9]} material={toon('#1A1A22')}><boxGeometry /></mesh>
  </group>;
};

/* ---------------- oil: brass lota + golden stream + glow ---------------- */
export const Lota: React.FC<{ at: V3; s?: number; tilt?: number }> = ({ at, s = 1, tilt = 0 }) => {
  const geo = useMemo(() => new THREE.LatheGeometry([[0.01, 0], [0.7, 0.05], [1.05, 0.6], [1.0, 1.2], [0.55, 1.6], [0.5, 1.9], [0.75, 2.1], [0.01, 2.1]].map(([r, y]) => new THREE.Vector2(r, y)), 24), []);
  return <group position={at} scale={s} rotation={[0, 0, tilt]}><Ink geo={geo} mat={toon('#D89A2E', { emissive: '#5A3A00', ei: 0.2 })} w={0.05} /><mesh position={[0, 2.08, 0]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#E8B030', { emissive: '#A06A00', ei: 0.6 })}><circleGeometry args={[0.7, 20]} /></mesh></group>;
};
export const OilStream: React.FC<{ from: V3; to: V3; f: number; w?: number }> = ({ from, to, f, w = 0.14 }) => {
  const A = new THREE.Vector3(...from), B = new THREE.Vector3(...to), d = B.clone().sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); const e = new THREE.Euler().setFromQuaternion(q);
  return <group position={[A.x, A.y, A.z]} rotation={[e.x, e.y, e.z]}>
    <mesh position={[0, len / 2, 0]} material={toon('#F2B21E', { emissive: '#C07A00', ei: 0.7 })}><cylinderGeometry args={[w * (0.9 + Math.sin(f) * 0.08), w * 0.7, len, 10]} /></mesh>
    {Array.from({ length: 5 }, (_, i) => { const y = ((f * 0.25 + i / 5) % 1) * len; return <mesh key={i} position={[0, y, 0]} scale={w * 1.6} material={toon('#FFD23A', { emissive: '#E0A000', ei: 0.8 })}><sphereGeometry args={[1, 8, 6]} /></mesh>; })}
  </group>;
};
export const Glow: React.FC<{ at: V3; s?: number; c?: string; op?: number }> = ({ at, s = 8, c = '#FFD060', op = 0.7 }) =>
  <sprite position={at} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color={c} transparent opacity={op} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;

/* ---------------- Shani Dham: open-air black shila on a marble platform (Shingnapur style) ---------------- */
const marble = () => canvasTex('shaniMarble', 512, (c, S) => { c.fillStyle = '#EDE8DE'; c.fillRect(0, 0, S, S); c.strokeStyle = '#B8B0A2'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(0, i * S / 4); c.lineTo(S, i * S / 4); c.stroke(); c.beginPath(); c.moveTo(i * S / 4, 0); c.lineTo(i * S / 4, S); c.stroke(); } for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,110,100,${hash(i) * 0.08})`; c.fillRect(hash(i, 2) * S, hash(i, 3) * S, 8, 3); } });
export const ShaniShila: React.FC<{ at?: V3; f: number; wet?: number }> = ({ at = [0, 0, 0], f, wet = 1 }) => {
  const geo = useMemo(() => { const g = new THREE.CapsuleGeometry(1.25, 5.2, 8, 20); g.scale(1, 1, 0.8); return g; }, []);
  return <group position={at}>
    <mesh position={[0, 0.5, 0]} material={toon('#2A2A2E')} castShadow><cylinderGeometry args={[2.6, 2.9, 1, 20]} /></mesh>
    <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#C8901E', { emissive: '#7A4A00', ei: 0.5 })}><circleGeometry args={[2.5, 28]} /></mesh>
    <Ink geo={geo} mat={toon('#1C1C24')} position={[0, 4.6, 0]} w={0.03} />
    {/* oil sheen running down */}
    {[-0.6, 0, 0.55].map((x, i) => <mesh key={i} position={[x, 4.2, -1.0]} scale={[0.12, 2.2 * wet, 0.04]} material={toon('#6A4A1A', { emissive: '#3A2400', ei: 0.4 })}><sphereGeometry args={[1, 10, 8]} /></mesh>)}
    <mesh position={[0.3, 6.8, -0.75]} scale={[0.35, 0.7, 0.12]} material={toon('#FFFFFF', { emissive: '#FFFFFF', ei: 0.4 })}><sphereGeometry args={[1, 8, 6]} /></mesh>
    {/* sindoor + flower garland */}
    {Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * Math.PI; return <mesh key={i} position={[Math.cos(t) * 1.35, 6.2 - Math.sin(t) * 1.8, -Math.sin(t) * 0.9]} scale={0.24} material={toon(i % 2 ? '#F2A020' : '#E8601E')}><sphereGeometry args={[1, 8, 6]} /></mesh>; })}
  </group>;
};
type DevRole = 'pour' | 'touch' | 'pray' | 'hold';
export const MAN = (robe: string, skin = '#C98A5C', must = true): Look => ({ skin, skinD: '#A86E44', head: 'man', hair: '#17110E', tilak: 'red', mustache: must ? '#17110E' : undefined, dhoti: '#F4F0E6', dhotiD: '#D8CFBE', chest: 'robe', robe, necklace: 'none', build: 0.95 });
export const WOMAN = (saree: string, blouse: string, skin = '#D49A6E'): Look => ({ skin, skinD: '#B47A50', head: 'woman', hair: '#120C0A', tilak: 'none', female: true, dhoti: saree, dhotiD: saree, blouse, border: '#E8B02A', chest: 'drape', drape: saree, necklace: 'none', build: 0.9, height: 0.95 });
/** a devotee (full character rig): faces the shila; pour = both hands tip a brass lota so oil flows onto the stone; touch = right hand rubs oil on the stone */
const Devotee: React.FC<{ at: V3; f: number; look: Look; role: DevRole; dist?: number; seed: number }> = ({ at, f, look, role, dist = 4, seed }) => {
  const rotY = Math.atan2(at[0], at[2]);
  const rub = Math.sin(f / 5 + seed) * 6;
  const arms: ArmPose[] = role === 'pour' ? [{ sx: 78, sz: -8, el: 35 }, { sx: 78, sz: -8, el: 35 }]
    : role === 'touch' ? [{ sx: 10, sz: 10, el: 15 }, { sx: 80 + rub, sz: 5, el: 10 }]
    : role === 'pray' ? [] : [{ sx: 55, sz: -5, el: 70 }, { sx: 10, sz: 10, el: 15 }];
  const hy = (look.height ?? 1) * 8.6;
  return <group position={at} rotation={[0, rotY, 0]}>
    <Character look={look} f={f + seed * 13} expr={role === 'pray' ? 'calm' : 'smile'} blink={(f + seed * 7) % 96 < 4} pose={{ arms }} />
    {role === 'pray' && <NamaskarArms skin={look.skin} skinD={look.skinD} b={look.build ?? 1} />}
    {role === 'pour' && <><Lota at={[0.2, hy - 0.2, -3.2]} s={0.55} tilt={-1.15} /><OilStream from={[-0.7, hy + 0.5, -3.5]} to={[-0.3, hy - 1.2, -(dist - 1.4)]} f={f + seed} w={0.09} /></>}
    {role === 'hold' && <Lota at={[-0.9, hy - 1.6, -2.4]} s={0.5} />}
  </group>;
};
export const ShaniDham: React.FC<{ f: number; crowd?: boolean; time?: SkyTime; lamps?: boolean }> = ({ f, crowd = true, time = 'day', lamps = true }) => {
  const m = useMemo(() => { const t = marble(); t.repeat.set(6, 6); return t; }, []);
  const vill = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ x: (hash(i, 1) - 0.5) * 300, z: 60 + hash(i, 2) * 160, w: 9 + hash(i, 3) * 8, h: 6 + hash(i, 4) * 8, c: ['#F4EEE2', '#EAD7B0', '#D8E4F0', '#F2DCC8', '#C8E0C0'][i % 5], r: ['#C8282A', '#2A6FD0', '#8A5A3A', '#E8A020'][i % 4] })), []);
  const inner: [V3, Look, DevRole, number][] = [
    [[-3.9, 2.0, 1.4], MAN('#F2A020'), 'pour', 4.1], [[3.9, 2.0, 1.6], WOMAN('#C8202A', '#E8A020'), 'pour', 4.2], [[1.1, 2.0, 2.6], MAN('#F4F0E6', '#B87A50', false), 'touch', 2.8],
  ];
  const outer: [V3, Look, DevRole][] = [
    [[-9, 1.2, 9], WOMAN('#2E8050', '#F2C020'), 'pray'], [[-3, 1.2, 11], MAN('#3A6AB8'), 'hold'], [[4, 1.2, 11.5], WOMAN('#D84A8A', '#3A2A8A'), 'hold'], [[10, 1.2, 9], MAN('#E8601E', '#B87A50'), 'pray'],
    [[-11, 1.2, 2], MAN('#F4F0E6', '#C8905E', false), 'pray'], [[11.5, 1.2, 1.5], WOMAN('#F0A020', '#C8202A'), 'hold'], [[0, 1.2, 15], MAN('#7A3A9A'), 'pray'],
  ];
  return <>
    <Clouds f={f} time={time} radius={800} height={240} />
    <Valley />
    {vill.map((q, i) => <group key={i} position={[q.x, 0, q.z]} rotation={[0, hash(i, 9) - 0.5, 0]}>
      <mesh position={[0, q.h / 2, 0]} material={toon(q.c)} castShadow receiveShadow><boxGeometry args={[q.w, q.h, q.w * 0.8]} /></mesh>
      <mesh position={[0, q.h + 0.5, 0]} material={toon(q.r)}><boxGeometry args={[q.w + 1, 1, q.w * 0.8 + 1]} /></mesh></group>)}
    <mesh position={[0, 0.6, 0]} receiveShadow castShadow><boxGeometry args={[30, 1.2, 30]} /><meshToonMaterial map={m} gradientMap={toonGrad()} /></mesh>
    <mesh position={[0, 1.6, 0]} receiveShadow castShadow><boxGeometry args={[12, 0.8, 12]} /><meshToonMaterial map={m} gradientMap={toonGrad()} /></mesh>
    {[[-6.2, -6.2], [6.2, -6.2], [-6.2, 6.2], [6.2, 6.2]].map(([x, z], i) => <mesh key={i} position={[x, 2.4, z]} material={toon('#C8A040')}><cylinderGeometry args={[0.2, 0.2, 1.6, 8]} /></mesh>)}
    <ShaniShila at={[0, 2.0, 0]} f={f} />
    {/* saffron flag on a tall pole behind, bell, lamps */}
    <mesh position={[7, 12, 8]} material={toon('#7A5A3A')}><cylinderGeometry args={[0.22, 0.28, 22, 8]} /></mesh>
    <Flag at={[7, 21.5, 8]} f={f} c="#F2731C" />
    <Bell top={[-6.2, 9, -6.2]} s={0.6} swing={Math.sin(f / 9) * 10} chain={1} />
    <mesh position={[-6.2, 5.4, -6.2]} material={toon('#7A5A3A')}><boxGeometry args={[0.3, 6, 0.3]} /></mesh>
    <mesh position={[-6.2, 8.5, -5.4]} material={toon('#7A5A3A')}><boxGeometry args={[0.3, 0.3, 1.8]} /></mesh>
    {lamps && [[-3.5, -4.2], [3.5, -4.2], [-4.5, 0], [4.5, 0]].map(([x, z], i) => <group key={i}><mesh position={[x, 2.25, z]} scale={[0.6, 0.25, 0.6]} material={toon('#C8901E')}><sphereGeometry args={[1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh><Flame at={[x, 2.5, z]} f={f} s={0.45} seed={i * 7} /></group>)}
    {crowd && inner.map(([p, l, r, d], i) => <Devotee key={'in' + i} at={p} look={l} role={r} dist={d} f={f} seed={i} />)}
    {crowd && outer.map(([p, l, r], i) => <Devotee key={'out' + i} at={p} look={l} role={r} f={f} seed={i + 5} />)}
  </>;
};
