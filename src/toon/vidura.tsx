// Vidura / Mandavya reel sets (real 3D toon): forest ashram, execution ground with wooden stakes (shool),
// Yamlok court (dark, fire, Yama's throne + black water buffalo), Hastinapur palace hall, maid's hut with cradle, deep forest.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, brickTex, tileTex, Flame, V3, fbm, hash, glowTex, worldBox } from './kit3d';
import { Clouds, SunGlow, SkyTime } from './sky';
import { Birds3D } from './fx';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';

/* ---------- ground: flat play area, hills beyond, vertex colours ---------- */
const useGround = (cols: string[], flat = 70, hill = 26, size = 1400) => useMemo(() => {
  const g = new THREE.PlaneGeometry(size, size, 140, 140); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute, col: number[] = [], C = cols.map((c) => new THREE.Color(c));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    p.setY(i, r < flat ? 0 : (fbm(x / 60, z / 60) - 0.35) * hill * Math.min(1, (r - flat) / 160) + Math.max(0, r - 320) * 0.3);
    const n = fbm(x / 9, z / 9), k = n > 0.62 ? C[2] : n > 0.45 ? C[0] : C[1]; col.push(k.r, k.g, k.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}, [cols.join(), flat, hill, size]); // eslint-disable-line

const DayLights: React.FC<{ time?: SkyTime }> = ({ time = 'morning' }) => {
  const warm = time === 'sunset' || time === 'dusk';
  return (<>
    <hemisphereLight args={[warm ? '#FFC8A0' : '#CFE4FF', warm ? '#4A3030' : '#4A5A3A', 1.05]} />
    <directionalLight position={warm ? [220, 70, 300] : [120, 200, 160]} intensity={warm ? 2.1 : 2.3} color={warm ? '#FFA070' : '#FFF2DA'} castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={900} />
    <directionalLight position={[-150, 100, -200]} intensity={0.5} color={warm ? '#8A7AC8' : '#A8C8FF'} />
    <ambientLight intensity={0.28} />
  </>);
};

/* ---------- tree: trunk + clustered foliage ---------- */
export const Tree: React.FC<{ at: V3; s?: number; seed?: number; kind?: 'round' | 'banyan' | 'pine'; dark?: boolean }> = ({ at, s = 1, seed = 1, kind = 'round', dark }) => {
  const greens = dark ? ['#2E5A2E', '#244A26', '#3A6A34'] : ['#4E8A3A', '#3E7430', '#62A044'];
  const sph = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const h = 9 + hash(seed, 1) * 5;
  return (
    <group position={at} scale={s} rotation={[0, hash(seed, 2) * 6, 0]}>
      <Ink geo={useMemo(() => new THREE.CylinderGeometry(0.55, 1.0, h, 10), [h])} mat={toon('#6A4A2E')} position={[0, h / 2, 0]} w={0.04} />
      {kind === 'banyan' && Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[Math.cos(i) * 3.5, h * 0.45, Math.sin(i) * 3.5]} material={toon('#7A5A3A')}><cylinderGeometry args={[0.12, 0.12, h * 0.9, 5]} /></mesh>)}
      {kind === 'pine'
        ? [0, 1, 2, 3].map((k) => <Ink key={k} geo={useMemo(() => new THREE.ConeGeometry(1, 1, 10), [])} mat={toon(greens[k % 3], { flat: true })} position={[0, h * 0.5 + k * 2.6, 0]} scale={[4.6 - k * 0.9, 4.2, 4.6 - k * 0.9]} w={0.03} />)
        : Array.from({ length: kind === 'banyan' ? 9 : 6 }, (_, i) => {
            const a = hash(seed, i, 3) * 6.28, r = (kind === 'banyan' ? 4.5 : 2.6) * hash(seed, i, 4);
            const sz = (kind === 'banyan' ? 3.6 : 2.8) + hash(seed, i, 5) * 1.8;
            return <Ink key={i} geo={sph} mat={toon(greens[i % 3], { flat: true })} position={[Math.cos(a) * r, h + (hash(seed, i, 6) - 0.3) * 3, Math.sin(a) * r]} scale={[sz * 1.15, sz * 0.85, sz * 1.15]} w={0.025} />;
          })}
    </group>
  );
};

/* ---------- kutiya (hut) ---------- */
export const Hut: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => (
  <group position={at} scale={s} rotation={[0, rotY, 0]}>
    <Ink geo={useMemo(() => new THREE.CylinderGeometry(5, 5.3, 6, 24, 1), [])} mat={toon('#B8865A')} position={[0, 3, 0]} w={0.02} />
    <Ink geo={useMemo(() => new THREE.ConeGeometry(7.4, 6.5, 24, 3), [])} mat={toon('#C8A060', { flat: true })} position={[0, 9.1, 0]} w={0.03} />
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 7.2, 5.9, Math.sin(a) * 7.2]} rotation={[0, -a, 0]} material={toon('#A8844A')}><boxGeometry args={[0.15, 0.8, 1.9]} /></mesh>; })}
    <mesh position={[0, 2.4, -5.15]} material={toon('#2A1A12')}><boxGeometry args={[2.4, 4.4, 0.4]} /></mesh>
    <mesh position={[0, 0.1, -6.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#9A7A50')}><circleGeometry args={[2.2, 20]} /></mesh>
  </group>
);

/* ---------- wooden stake (shool) ---------- */
export const Stake: React.FC<{ at: V3; h?: number; tilt?: number }> = ({ at, h = 14, tilt = 0 }) => (
  <group position={at} rotation={[0, 0, tilt]}>
    <Ink geo={useMemo(() => new THREE.CylinderGeometry(0.35, 0.55, h, 8), [h])} mat={toon('#5A3C22')} position={[0, h / 2, 0]} w={0.05} />
    <Ink geo={useMemo(() => new THREE.ConeGeometry(0.35, 1.8, 8), [])} mat={toon('#4A3018')} position={[0, h + 0.9, 0]} w={0.05} />
    <mesh position={[0, 0.4, 0]} material={toon('#5A4A3A', { flat: true })}><dodecahedronGeometry args={[1.4, 0]} /></mesh>
  </group>
);

/* ---------- treasure: chest + spilled coins ---------- */
export const Treasure: React.FC<{ at: V3; open?: number }> = ({ at, open = 0.6 }) => (
  <group position={at}>
    <Ink geo={useMemo(() => new THREE.BoxGeometry(3.4, 2, 2.2), [])} mat={toon('#6A3A1E')} position={[0, 1, 0]} w={0.04} />
    <group position={[0, 2, 1.1]} rotation={[-open * 1.4, 0, 0]}><Ink geo={useMemo(() => new THREE.BoxGeometry(3.4, 0.5, 2.2), [])} mat={toon('#7A4424')} position={[0, 0.25, -1.1]} w={0.04} /></group>
    {[0, 1].map((i) => <mesh key={i} position={[0, 1, 0]} material={toon(GOLD)}><boxGeometry args={[3.5, 0.2, 2.3 - i * 0.01]} /></mesh>)}
    <mesh position={[0, 1.95, 0]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.4 })}><sphereGeometry args={[1.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 6, 0.08, -1.5 - hash(i, 2) * 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon(GOLD_L)}><cylinderGeometry args={[0.3, 0.3, 0.1, 12]} /></mesh>)}
    <sprite position={[0, 2.6, 0]} scale={[6, 6, 1]}><spriteMaterial map={glowTex()} color="#FFD060" transparent opacity={0.35} depthWrite={false} /></sprite>
  </group>
);

/* ---------- forest ashram (morning) ---------- */
export const Ashram: React.FC<{ f: number; time?: SkyTime; chest?: boolean; bare?: boolean }> = ({ f, time = 'morning', chest, bare }) => {
  const ground = useGround(['#6E9A44', '#5A8638', '#8AAE56']);
  const trees: [number, number, number, 'round' | 'banyan' | 'pine'][] = [[-28, 18, 1.2, 'round'], [30, 22, 1.1, 'round'], [-45, 55, 1.4, 'pine'], [48, 60, 1.3, 'round'], [-14, 70, 1.5, 'round'], [20, 85, 1.6, 'pine'], [-70, 30, 1.6, 'round'], [75, 35, 1.5, 'pine'], [-60, 100, 2, 'round'], [70, 110, 2, 'round'], [0, 120, 2.2, 'pine'], [-35, -30, 1.3, 'round'], [38, -34, 1.2, 'round']];
  return (
    <group>
      <DayLights time={time} />
      <Clouds f={f} time={time} radius={620} height={150} />
      <Birds3D f={f} centre={[0, 0, 25]} n={14} r={26} h={13} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <mesh position={[0, 0.05, 6]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#B89A6A')} receiveShadow><circleGeometry args={[18, 40]} /></mesh>
      {!bare && <><Hut at={[16, 0, 26]} rotY={-0.5} />
      <Tree at={[-9, 0, 9]} s={1.25} seed={7} kind="banyan" /></>}
      {trees.filter(([x, z]) => !bare || Math.abs(x) > 40 || z < 0).map(([x, z, s, k], i) => <Tree key={i} at={[x, 0, z]} s={s} seed={i + 2} kind={k} />)}
      {/* deer-skin seat + small yagya kund with fire */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0.3]} material={toon('#C89A6A')}><circleGeometry args={[3.2, 7]} /></mesh>
      <group position={[-6, 0, -6]}><mesh position={[0, 0.5, 0]} material={toon('#9A6A44')}><boxGeometry args={[3, 1, 3]} /></mesh><Flame at={[0, 1.1, 0]} f={f} s={0.7} /></group>
      {/* kamandal */}
      <mesh position={[3.4, 0.9, -1.5]} material={toon('#8A4A20')}><sphereGeometry args={[0.8, 16, 12]} /></mesh>
      {chest && <Treasure at={[8, 0, 14]} />}
      {/* butterflies / leaves drifting */}
      {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[Math.sin(f / 50 + i) * 20, 6 + Math.sin(f / 30 + i * 2) * 3, 10 + Math.cos(f / 60 + i) * 15]} material={toon(i % 2 ? '#F2C040' : '#FFFFFF')}><boxGeometry args={[0.4, 0.05, 0.3]} /></mesh>)}
    </group>
  );
};

/* ---------- execution ground: dry field at dusk, row of stakes ---------- */
export const StakeGround: React.FC<{ f: number; centre?: boolean }> = ({ f, centre = true }) => {
  const ground = useGround(['#9A7A52', '#866846', '#AE8E62'], 70, 34);
  return (
    <group>
      <DayLights time="sunset" />
      <Clouds f={f} time="sunset" radius={650} height={140} />
      <SunGlow at={[200, 60, 1250]} time="sunset" size={75} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {[-24, -16, 16, 24].map((x, i) => <Stake key={i} at={[x, 0, 12 + (i % 2) * 6]} h={13} tilt={(hash(i, 3) - 0.5) * 0.08} />)}
      {centre && <Stake at={[0, 0, 0]} h={15} />}
      {[[-40, 40], [44, 50], [-70, 90], [80, 100]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} s={1.3} seed={i + 30} dark />)}
      {Array.from({ length: 22 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 140, 0.5, 10 + hash(i, 2) * 120]} material={toon('#6A5A4A', { flat: true })}><dodecahedronGeometry args={[0.8 + hash(i, 4) * 1.8, 0]} /></mesh>)}
      {/* crows */}
      {Array.from({ length: 5 }, (_, i) => { const a = f / 60 + i * 1.25; return <mesh key={i} position={[Math.cos(a) * 22, 30 + i * 2, 20 + Math.sin(a) * 22]} rotation={[0, -a, Math.sin(f / 4 + i) * 0.5]} material={toon('#1A1416')}><boxGeometry args={[2.2, 0.1, 0.6]} /></mesh>; })}
    </group>
  );
};

/* ---------- water buffalo (Yama's vahan) ---------- */
export const Buffalo: React.FC<{ at: V3; s?: number; rotY?: number; f: number }> = ({ at, s = 1, rotY = 0, f }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 32, 22), []);
  const leg = useMemo(() => new THREE.CapsuleGeometry(0.7, 3.2, 6, 14), []);
  const horn = useMemo(() => new THREE.TorusGeometry(2.2, 0.38, 10, 24, Math.PI * 1.05), []);
  const m = toon('#24222A'), mL = toon('#34323C'), breathe = Math.sin(f / 20) * 0.05;
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <Ink geo={sph} mat={m} scale={[4.2, 3.4 + breathe, 7]} position={[0, 6.2, 0]} w={0.025} />
      <Ink geo={sph} mat={mL} scale={[3.4, 3.2, 3]} position={[0, 7, -5]} w={0.03} />
      <group position={[0, 7.2, -8.2]} rotation={[0.5 + Math.sin(f / 35) * 0.05, 0, 0]}>
        <Ink geo={sph} mat={m} scale={[2, 2.2, 2.6]} position={[0, 0, -1]} w={0.04} />
        <Ink geo={sph} mat={mL} scale={[1.5, 1.3, 1.3]} position={[0, -1.2, -3]} w={0.05} />
        {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 0.6, -1.3, -4.2]} material={toon('#0E0C10')}><sphereGeometry args={[0.22, 10, 8]} /></mesh>)}
        {[-1, 1].map((sg) => <mesh key={'e' + sg} position={[sg * 1.1, 0.5, -2.7]} material={toon('#E84A2A', { emissive: '#A01A0A', ei: 0.8 })}><sphereGeometry args={[0.22, 10, 8]} /></mesh>)}
        {[-1, 1].map((sg) => <Ink key={'h' + sg} geo={horn} mat={toon('#C8B8A0')} position={[sg * 2.4, 1.2, 0]} rotation={[Math.PI / 2 - 0.3, 0, sg > 0 ? Math.PI * 0.95 : 0.05]} w={0.05} />)}
        <mesh position={[0, 1.6, -1.6]} material={toon(GOLD)}><torusGeometry args={[1.3, 0.12, 8, 24]} /></mesh>
        <mesh position={[0, 2.0, -2.4]} material={toon('#D3162A')}><sphereGeometry args={[0.35, 12, 10]} /></mesh>
      </group>
      {[[-2.4, -4.5], [2.4, -4.5], [-2.4, 4.5], [2.4, 4.5]].map(([x, z], i) => <Ink key={i} geo={leg} mat={mL} position={[x, 2.4, z]} w={0.04} />)}
      <mesh position={[0, 9.4, 0]} rotation={[0, 0, 0]} material={toon('#A8141E')} castShadow><boxGeometry args={[8.6, 0.4, 7.5]} /></mesh>
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 4.35, 7.4, 0]} material={toon('#A8141E')}><boxGeometry args={[0.2, 4, 7.5]} /></mesh>)}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 9) * Math.PI; return <mesh key={i} position={[Math.cos(a) * 3, 5.2 - Math.sin(a) * 1.8, -6.6]} material={toon(GOLD_L)}><sphereGeometry args={[0.35, 10, 8]} /></mesh>; })}
      <mesh position={[0, 6.5, 7.2]} rotation={[0.6 + Math.sin(f / 15) * 0.2, 0, 0]} material={m}><cylinderGeometry args={[0.18, 0.1, 5, 6]} /></mesh>
    </group>
  );
};

/* ---------- throne on steps (front = -z toward camera). Seat top = h + 4; sit a kneel-pose character at [0, h + 3.2, 0] ---------- */
export const Throne: React.FC<{ h?: number; seat?: string; canopy?: boolean; step?: [string, string] }> = ({ h = 3.6, seat = '#8A1018', canopy, step = ['#4A3440', '#3A2A30'] }) => (
  <group>
    {Array.from({ length: Math.round(h / 1.2) }, (_, k) => <mesh key={k} position={[0, 0.6 + k * 1.2, -1 - (Math.round(h / 1.2) - 1 - k) * 2]} material={toon(step[k % 2])} receiveShadow castShadow><boxGeometry args={[20 - k * 3, 1.2, 10 + (Math.round(h / 1.2) - 1 - k) * 4]} /></mesh>)}
    <group position={[0, h, 0]}>
      <mesh position={[0, 2, 0]} material={toon(GOLD)} castShadow><boxGeometry args={[9, 4, 5]} /></mesh>
      <mesh position={[0, 4.15, -0.2]} material={toon(seat)}><boxGeometry args={[8.4, 0.5, 4.4]} /></mesh>
      <mesh position={[0, 9, 2.9]} material={toon('#B07A1A')} castShadow><boxGeometry args={[9.5, 14, 1.2]} /></mesh>
      <mesh position={[0, 9, 2.2]} material={toon(seat)}><boxGeometry args={[7.6, 10, 0.3]} /></mesh>
      <mesh position={[0, 16, 2.9]} material={toon(GOLD_L)}><sphereGeometry args={[4.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      {[-1, 1].map((sd) => <group key={sd} position={[sd * 4.9, 4.6, -0.5]}><mesh material={toon(GOLD)}><boxGeometry args={[0.9, 1.6, 4.6]} /></mesh><mesh position={[0, 1.1, -2.2]} material={toon(GOLD_L)}><sphereGeometry args={[0.7, 12, 10]} /></mesh></group>)}
      {canopy && <mesh position={[0, 22, 0]} material={toon('#F4F0E6')}><cylinderGeometry args={[6, 9, 1, 24, 1, true]} /></mesh>}
    </group>
  </group>
);

/* ---------- Yamlok court: dark stone, fire bowls, lava river glow, throne on steps ---------- */
export const Yamlok: React.FC<{ f: number; throne?: boolean }> = ({ f, throne = true }) => {
  const stone = useMemo(() => brickTex('yam', { rows: 6, cols: 3, base: ['#3A2A30', '#2E2228', '#44323A', '#352830'], mortar: '#1A1014' }), []);
  const floor = useMemo(() => tileTex('yamfloor', ['#2A1E24', '#241A20', '#30222A', '#281C22'], '#120A0E', 4), []);
  return (
    <group>
      <hemisphereLight args={['#FF7A5A', '#3A1A20', 0.95]} />
      <pointLight position={[0, 30, 30]} intensity={260} distance={220} decay={1.4} color="#FF7A3A" castShadow />
      <pointLight position={[0, 14, -5]} intensity={140} distance={120} decay={1.5} color="#FFB070" />
      <ambientLight intensity={0.25} color="#C86A8A" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#ffffff', { map: floor })}><planeGeometry args={[240, 240]} /></mesh>
      {/* lava river channels */}
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 34, 0.06, 40]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 200]} /><meshBasicMaterial color="#FF6A1A" /></mesh>)}
      {[-1, 1].map((sd) => Array.from({ length: 6 }, (_, i) => <sprite key={sd + '' + i} position={[sd * 34, 2, -10 + i * 22]} scale={[22, 10, 1]}><spriteMaterial map={glowTex()} color="#FF5A1A" transparent opacity={0.5 + 0.15 * Math.sin(f / 6 + i)} depthWrite={false} /></sprite>))}
      {/* pillars with fire bowls */}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => (
        <group key={sd + '' + k} position={[sd * 24, 0, -40 + k * 22]}>
          <mesh position={[0, 16, 0]} material={toon('#ffffff', { map: stone })} castShadow geometry={useMemo(() => worldBox(4.5, 32, 4.5, 6), [])} />
          <mesh position={[0, 32.6, 0]} material={toon('#7A5A2A')}><boxGeometry args={[6, 1.2, 6]} /></mesh>
          <mesh position={[0, 34, 0]} material={toon('#5A3A1A')}><cylinderGeometry args={[2.2, 1.2, 1.6, 12]} /></mesh>
          <Flame at={[0, 34.8, 0]} f={f} s={1.6} seed={k + sd * 7} />
        </group>
      )))}
      {/* back wall + arch */}
      <mesh position={[0, 26, 30]} material={toon('#ffffff', { map: stone })} geometry={useMemo(() => worldBox(110, 52, 3, 6), [])} />
      <mesh position={[0, 30, 28.2]} material={toon('#C8901E', { emissive: '#5A3000', ei: 0.3 })}><torusGeometry args={[16, 0.8, 10, 40, Math.PI]} /></mesh>
      {throne && <group position={[0, 0, 16]}><Throne h={3.6} seat="#8A1018" /></group>}
      {/* floating embers */}
      {Array.from({ length: 40 }, (_, i) => { const t = (f * 0.004 + hash(i, 1)) % 1; return <mesh key={i} position={[(hash(i, 2) - 0.5) * 80, t * 40, -30 + hash(i, 3) * 60]}><sphereGeometry args={[0.18 * (1 - t), 6, 6]} /><meshBasicMaterial color="#FFB060" /></mesh>; })}
    </group>
  );
};

/* ---------- Hastinapur palace hall ---------- */
export const PalaceHall: React.FC<{ f: number }> = ({ f }) => {
  const floor = useMemo(() => tileTex('marble', ['#EDE6DA', '#E2DACC', '#F2ECE2', '#E6DED0'], '#B8A88E', 3), []);
  const stone = useMemo(() => brickTex('pal', { rows: 4, cols: 2, base: ['#E8D8B8', '#DCCAA6', '#F0E2C4'], mortar: '#B89A6A' }), []);
  return (
    <group>
      <hemisphereLight args={['#FFE8C8', '#5A3A2A', 0.9]} />
      <directionalLight position={[60, 90, 80]} intensity={1.6} color="#FFE2B0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} />
      <pointLight position={[0, 20, 0]} intensity={140} distance={120} decay={1.5} color="#FFC070" />
      <ambientLight intensity={0.3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#ffffff', { map: floor })}><planeGeometry args={[200, 200]} /></mesh>
      <mesh position={[0, 0.04, -20]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#A8141E')}><planeGeometry args={[10, 60]} /></mesh>
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => (
        <group key={sd + '' + k} position={[sd * 18, 0, -36 + k * 16]}>
          <mesh position={[0, 15, 0]} material={toon('#ffffff', { map: stone })} castShadow><cylinderGeometry args={[1.8, 2.1, 30, 16]} /></mesh>
          {[1, 29].map((y) => <mesh key={y} position={[0, y, 0]} material={toon(GOLD)}><boxGeometry args={[5, 2, 5]} /></mesh>)}
          <mesh position={[sd * -2.5, 26, 0]} material={toon('#B8202A')}><boxGeometry args={[0.2, 10, 5]} /></mesh>
          <group position={[sd * -2.5, 0, -5]}><mesh position={[0, 3, 0]} material={toon(GOLD)}><cylinderGeometry args={[0.3, 0.6, 6, 8]} /></mesh><Flame at={[0, 6.3, 0]} f={f} s={0.6} seed={k} /></group>
        </group>
      )))}
      <mesh position={[0, 20, 24]} material={toon('#ffffff', { map: stone })} geometry={useMemo(() => worldBox(80, 40, 2, 6), [])} />
      <group position={[0, 0, 14]}><Throne h={2.4} seat="#6A1A7A" canopy step={['#D8C8A8', '#C8B490']} /></group>
    </group>
  );
};

/* ---------- maid's hut interior with cradle and diya ---------- */
export const MaidHut: React.FC<{ f: number }> = ({ f }) => {
  const wall = useMemo(() => brickTex('mud', { rows: 3, cols: 2, base: ['#B8865A', '#A87A50', '#C49264'], mortar: '#8A6040' }), []);
  return (
    <group>
      <hemisphereLight args={['#FFD0A0', '#3A2418', 0.55]} />
      <pointLight position={[-4, 5, -2]} intensity={90} distance={60} decay={1.6} color="#FFA850" castShadow />
      <pointLight position={[8, 14, -14]} intensity={30} distance={60} decay={1.6} color="#88A8FF" />
      <ambientLight intensity={0.22} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#8A6A48')}><planeGeometry args={[80, 80]} /></mesh>
      <mesh position={[0, 12, 14]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(60, 24, 1, 6), [])} />
      <mesh position={[-16, 12, 0]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(1, 24, 40, 6), [])} />
      <mesh position={[16, 12, 0]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(1, 24, 40, 6), [])} />
      <mesh position={[9, 13, 13.4]} material={toon('#1A2440')}><boxGeometry args={[5, 4, 0.2]} /></mesh>
      {/* cradle (jhoola) hanging from a beam */}
      <group position={[0, 0, 4]}>
        <mesh position={[0, 15, 0]} material={toon('#5A3A22')}><boxGeometry args={[14, 0.8, 0.8]} /></mesh>
        <group position={[0, 15, 0]} rotation={[Math.sin(f / 22) * 0.12, 0, 0]}>
          {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 3, -4.5, 0]} material={toon('#C8A060')}><cylinderGeometry args={[0.07, 0.07, 9, 4]} /></mesh>)}
          <group position={[0, -9.5, 0]}>
            <mesh material={toon('#7A4A2A')} castShadow><cylinderGeometry args={[2.2, 1.6, 1.6, 20, 1, true]} /></mesh>
            <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#7A4A2A')}><circleGeometry args={[1.6, 20]} /></mesh>
            <mesh position={[0, 0.1, 0]} scale={[1.7, 0.6, 1]} material={toon('#F4EEE2')}><sphereGeometry args={[1, 20, 14]} /></mesh>
            <mesh position={[0.9, 0.5, 0]} material={toon('#D8A47C')}><sphereGeometry args={[0.55, 20, 14]} /></mesh>
            <sprite position={[0.5, 0.8, 0]} scale={[6, 6, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.55} depthWrite={false} /></sprite>
          </group>
        </group>
      </group>
      <group position={[-4, 0, -2]}><mesh position={[0, 0.6, 0]} material={toon('#6A4A2E')}><cylinderGeometry args={[1.2, 1.4, 1.2, 12]} /></mesh><mesh position={[0, 1.4, 0]} material={toon('#A8642A')}><sphereGeometry args={[0.6, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh><Flame at={[0, 1.6, 0]} f={f} s={0.35} glow={1.2} /></group>
    </group>
  );
};

/* ---------- deep forest (late afternoon) ---------- */
export const DeepForest: React.FC<{ f: number }> = ({ f }) => {
  const ground = useGround(['#4E7A34', '#3E662A', '#6A8E40'], 50, 20);
  return (
    <group>
      <DayLights time="sunset" />
      <Clouds f={f} time="sunset" radius={600} height={160} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <Birds3D f={f} centre={[0, 0, 10]} n={14} r={26} h={13} />
      <Tree at={[0, 0, 4]} s={1.5} seed={11} kind="banyan" />
      {Array.from({ length: 34 }, (_, i) => { const a = hash(i, 9) * 6.28, r = 22 + hash(i, 8) * 110; const x = Math.cos(a) * r, z = Math.sin(a) * r + 20; if (Math.hypot(x, z) < 26 || (z < 0 && Math.abs(x) < 30)) return null; return <Tree key={i} at={[x, 0, z]} s={1.1 + hash(i, 7)} seed={i + 50} kind={i % 3 ? 'round' : 'pine'} dark={i % 2 === 0} />; })}
      {Array.from({ length: 30 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 40, 2 + hash(i, 2) * 10 + Math.sin(f / 40 + i) * 1.5, (hash(i, 3) - 0.5) * 40]}><sphereGeometry args={[0.12, 6, 6]} /><meshBasicMaterial color="#FFF0B0" /></mesh>)}
    </group>
  );
};

/* ---------- soul light flowing from one body into another (Vidura -> Yudhishthira) ---------- */
export const SoulFlow: React.FC<{ from: V3; to: V3; t: number }> = ({ from, to, t }) => {
  const n = 14;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const k = Math.min(1, Math.max(0, t * 1.4 - i * 0.03));
        if (k <= 0 || k >= 1) return null;
        const p: V3 = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + Math.sin(k * Math.PI) * 1.5, from[2] + (to[2] - from[2]) * k];
        return <sprite key={i} position={p} scale={[3 - i * 0.15, 3 - i * 0.15, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.9 - i * 0.05} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;
      })}
    </group>
  );
};
