// Ekalavya reel sets: Hastinapur archery ground, hunting dog (with the 7 arrows), Kurukshetra camp at night,
// Ekalavya's temple at Khandsa (Gurugram). Own 3D toon style.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, Flame, V3, fbm, hash } from './kit3d';
import { Clouds, SunGlow, SkyTime } from './sky';
import { Tree } from './vidura';
import { Pavilion } from './lok';
import { Flag } from './kedar';

const GOLD = '#E9A92E';

const useGround = (cols: string[], flat = 70, hill = 26) => useMemo(() => {
  const g = new THREE.PlaneGeometry(1400, 1400, 140, 140); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute, col: number[] = [], C = cols.map((c) => new THREE.Color(c));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    p.setY(i, r < flat ? 0 : (fbm(x / 60, z / 60) - 0.35) * hill * Math.min(1, (r - flat) / 160) + Math.max(0, r - 320) * 0.3);
    const n = fbm(x / 9, z / 9), k = n > 0.62 ? C[2] : n > 0.45 ? C[0] : C[1]; col.push(k.r, k.g, k.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}, [cols.join(), flat, hill]); // eslint-disable-line

const Sun: React.FC<{ time: SkyTime }> = ({ time }) => {
  const warm = time === 'sunset' || time === 'dusk';
  return (<>
    <hemisphereLight args={[warm ? '#FFC8A0' : '#CFE4FF', warm ? '#4A3030' : '#4A5A3A', 1.05]} />
    <directionalLight position={warm ? [220, 70, 300] : [120, 200, 160]} intensity={warm ? 2.1 : 2.3} color={warm ? '#FFA070' : '#FFF2DA'} castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={900} />
    <directionalLight position={[-150, 100, -200]} intensity={0.5} color={warm ? '#8A7AC8' : '#A8C8FF'} />
    <ambientLight intensity={0.28} />
  </>);
};

/** straw target on a stand */
const Target: React.FC<{ at: V3; rotY?: number }> = ({ at, rotY = 0 }) => (
  <group position={at} rotation={[0, rotY, 0]}>
    {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.4, 2.4, 0.4]} rotation={[0.15, 0, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.15, 0.18, 5, 6]} /></mesh>)}
    {[['#E8D8A0', 2.2], ['#C8202A', 1.6], ['#F4EEE2', 1.05], ['#C8202A', 0.5]].map(([c, r], i) => <mesh key={i} position={[0, 4, -0.1 - i * 0.05]} rotation={[Math.PI / 2, 0, 0]} material={toon(c as string)}><cylinderGeometry args={[r as number, r as number, 0.5, 28]} /></mesh>)}
  </group>
);

/** Hastinapur archery ground: targets, banners, palace domes beyond */
export const ArcheryGround: React.FC<{ f: number; time?: SkyTime }> = ({ f, time = 'day' }) => {
  const ground = useGround(['#7AA448', '#6A9440', '#94B85A']);
  return (
    <group>
      <Sun time={time} /><Clouds f={f} time={time} radius={620} height={150} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <mesh position={[0, 0.05, 20]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#C8A878')} receiveShadow><planeGeometry args={[30, 70]} /></mesh>
      {[-8, 0, 8].map((x, i) => <Target key={i} at={[x, 0, 46]} />)}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <Flag key={sd + '' + k} at={[sd * 17, 10, 4 + k * 14]} f={f + k * 7} w={5} h={3} c={k % 2 ? '#C8202A' : '#F2A020'} />))}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <mesh key={'p' + sd + k} position={[sd * 17, 5, 4 + k * 14]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.18, 0.2, 10, 6]} /></mesh>))}
      {/* palace of Hastinapur beyond */}
      <group position={[0, 0, 120]}>
        <mesh position={[0, 6, 0]} material={toon('#E8D8B8')}><boxGeometry args={[110, 12, 8]} /></mesh>
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-52 + i * 9.5, 13, -4.2]} material={toon('#C8A878')}><boxGeometry args={[4, 2, 0.6]} /></mesh>)}
        <Pavilion at={[0, 12, 0]} s={1.8} /><Pavilion at={[-34, 12, 0]} s={1.1} /><Pavilion at={[34, 12, 0]} s={1.1} />
      </group>
      {[[-32, 30], [34, 36], [-40, 70], [44, 80], [-70, 20], [72, 26]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} s={1.3} seed={i + 60} />)}
    </group>
  );
};

/** hunting dog (Pandavas'), facing -z. bark 0..1 opens the jaw; arrows = show the 7 arrows filling its mouth */
export const Dog: React.FC<{ at: V3; f: number; rotY?: number; s?: number; bark?: number; arrows?: boolean }> = ({ at, f, rotY = 0, s = 1, bark = 0, arrows }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 20, 14), []);
  const leg = useMemo(() => new THREE.CapsuleGeometry(0.28, 1.6, 4, 8), []);
  const c = toon('#A8703A'), cl = toon('#E8D0A8'), dark = toon('#3A2418');
  const jaw = arrows ? 0.35 : bark * Math.abs(Math.sin(f / 3)) * 0.5;
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <Ink geo={sph} mat={c} scale={[1.2, 1.15, 2.4]} position={[0, 2.9, 0]} w={0.04} />
      <Ink geo={sph} mat={cl} scale={[0.9, 0.85, 1.2]} position={[0, 2.7, -1.6]} w={0.04} />
      <group position={[0, 3.8, -2.6]}>
        <Ink geo={sph} mat={c} scale={[0.85, 0.85, 0.95]} w={0.04} />
        <mesh geometry={sph} material={cl} scale={[0.5, 0.36, 0.8]} position={[0, -0.2, -0.95]} />
        <group position={[0, -0.45, -0.7]} rotation={[jaw, 0, 0]}><mesh geometry={sph} material={cl} scale={[0.42, 0.16, 0.7]} position={[0, -0.05, -0.3]} /></group>
        <mesh geometry={sph} material={dark} scale={0.14} position={[0, -0.1, -1.72]} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={sph} material={dark} scale={0.1} position={[sd * 0.38, 0.22, -0.78]} />)}
        {[-1, 1].map((sd) => <mesh key={'e' + sd} geometry={sph} material={toon('#7A4A22')} scale={[0.22, 0.55, 0.1]} position={[sd * 0.62, 0.55, 0.05]} rotation={[0, 0, sd * 0.4]} />)}
        {arrows && Array.from({ length: 7 }, (_, k) => <group key={k} position={[(k - 3) * 0.09, -0.32 + (k % 2) * 0.08, -1.2]} rotation={[Math.PI / 2 - 0.1, (k - 3) * 0.12, 0]}>
          <mesh material={toon('#8A6A3A')}><cylinderGeometry args={[0.03, 0.03, 2.2, 4]} /></mesh>
          <mesh position={[0, -1.1, 0]} material={toon('#E8E0D0')}><boxGeometry args={[0.02, 0.5, 0.2]} /></mesh></group>)}
      </group>
      {[[-0.7, -1.4], [0.7, -1.4], [-0.7, 1.5], [0.7, 1.5]].map(([x, z], i) => <mesh key={i} geometry={leg} material={c} position={[x, 1.1, z]} rotation={[Math.sin(f / 4 + i * 1.6) * 0.15, 0, 0]} />)}
      <mesh geometry={leg} material={c} position={[0, 3.6, 2.6]} rotation={[-0.9 + Math.sin(f / 3) * 0.3, 0, 0]} scale={[0.7, 0.8, 0.7]} />
    </group>
  );
};

/** Kurukshetra camp at night: dark field, tents, torches, campfires, chariots, flags */
export const KurukshetraNight: React.FC<{ f: number }> = ({ f }) => {
  const ground = useGround(['#4A3A30', '#3A2E26', '#5A4636'], 80, 30);
  const tent = useMemo(() => new THREE.ConeGeometry(5, 7, 6), []);
  return (
    <group>
      <hemisphereLight args={['#5A6AB8', '#1A1018', 0.55]} />
      <directionalLight position={[-120, 200, 120]} intensity={0.6} color="#9AB0FF" />
      <pointLight position={[0, 6, 10]} intensity={160} distance={90} decay={1.6} color="#FF9A40" castShadow />
      <ambientLight intensity={0.2} color="#8A8AC8" />
      <Clouds f={f} time="night" n={6} radius={600} height={150} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {[[-24, 30], [-10, 42], [12, 38], [28, 26], [-36, 60], [36, 64], [0, 70]].map(([x, z], i) => <group key={i} position={[x, 3.5, z]}>
        <Ink geo={tent} mat={toon(i % 2 ? '#E8DCC0' : '#D8C8A0', { flat: true })} w={0.03} />
        <mesh position={[0, 4.6, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.1, 3, 5]} /></mesh>
        <Flag at={[0.1, 6.4, 0]} f={f + i * 9} w={2.4} h={1.4} c={i % 2 ? '#C8202A' : '#F2A020'} /></group>)}
      {[[-8, 6], [9, 8], [-16, 18], [18, 20]].map(([x, z], i) => <group key={'t' + i} position={[x, 0, z]}>
        <mesh position={[0, 3, 0]} material={toon('#4A3020')}><cylinderGeometry args={[0.15, 0.2, 6, 6]} /></mesh>
        <Flame at={[0, 6.4, 0]} f={f} s={0.6} seed={i} glow={1.3} /></group>)}
      <group position={[0, 0, 12]}><mesh position={[0, 0.4, 0]} material={toon('#3A2A20')}><cylinderGeometry args={[2.2, 2.4, 0.8, 10]} /></mesh><Flame at={[0, 1, 0]} f={f} s={1.1} seed={5} glow={1.5} /></group>
      {[[-30, 12], [30, 14]].map(([x, z], i) => <group key={'c' + i} position={[x, 0, z]} rotation={[0, i ? -0.5 : 0.5, 0]}>
        <mesh position={[0, 3.2, 0]} material={toon('#6A4220')}><boxGeometry args={[5, 2.4, 4]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 2.8, 2.2, 0]} rotation={[0, 0, Math.PI / 2]} material={toon('#5A3418')}><torusGeometry args={[2.1, 0.25, 6, 20]} /></mesh>)}
        <mesh position={[0, 7.5, 1.6]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.1, 6, 5]} /></mesh>
        <Flag at={[0.1, 10, 1.6]} f={f} w={3} h={2} c={GOLD} /></group>)}
      {Array.from({ length: 40 }, (_, i) => <mesh key={'s' + i} position={[(hash(i, 1) - 0.5) * 900, 180 + hash(i, 2) * 200, 500 + hash(i, 3) * 300]}><sphereGeometry args={[0.8 + hash(i, 4), 6, 6]} /><meshBasicMaterial color="#FFF6D8" fog={false} /></mesh>)}
    </group>
  );
};

/** Ekalavya's temple at Khandsa (Gurugram): small one-room white shrine with saffron flag, murti inside, village around */
export const KhandsaTemple: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => {
  const ground = useGround(['#B89A6A', '#A88A5A', '#C8AA7A'], 60, 20);
  return (
    <group>
      <Sun time="day" /><Clouds f={f} time="day" radius={600} height={150} /><SunGlow at={[-300, 260, 1200]} time="day" size={60} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <group position={[0, 0, 14]}>
        <mesh position={[0, 0.6, 0]} material={toon('#E8E2D6')} receiveShadow castShadow><boxGeometry args={[14, 1.2, 12]} /></mesh>
        {/* walls with an open front */}
        <mesh position={[0, 5.2, 4]} material={toon('#F6F2EA')} castShadow><boxGeometry args={[10, 8, 0.8]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 4.6, 5.2, 0]} material={toon('#F6F2EA')} castShadow><boxGeometry args={[0.8, 8, 8.8]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={'pl' + sd} position={[sd * 3.6, 5.2, -4.2]} material={toon('#F0E6D0')}><boxGeometry args={[1.6, 8, 0.8]} /></mesh>)}
        <mesh position={[0, 9.6, -0.2]} material={toon('#EFE8DA')}><boxGeometry args={[10.6, 1, 9.6]} /></mesh>
        {[0, 1, 2].map((k) => <mesh key={k} position={[0, 10.8 + k * 1.5, 0]} material={toon(k === 2 ? '#E8822A' : '#F6F2EA', { flat: true })}><cylinderGeometry args={[3.6 - k * 1.1, 4.2 - k * 1.1, 1.6, 8]} /></mesh>)}
        <mesh position={[0, 15.4, 0]} material={toon(GOLD)}><coneGeometry args={[0.6, 2.2, 8]} /></mesh>
        <mesh position={[0, 18, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.08, 0.08, 6, 5]} /></mesh>
        <Flag at={[0.1, 20, 0]} f={f} w={3.4} h={2} c="#F2731C" />
        <mesh position={[0, 1.4, -5.6]} material={toon('#D8CFC0')}><boxGeometry args={[6, 0.4, 2]} /></mesh>
        <pointLight position={[0, 6, -1]} intensity={20} distance={20} decay={1.6} color="#FFC070" />
        {children}
      </group>
      {[[-26, 30, 0.6], [24, 34, -0.4], [-38, 6, 0.3], [40, 10, -0.2]].map(([x, z, r], i) => <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}>
        <mesh position={[0, 3, 0]} material={toon(['#E8C8A0', '#D8B890', '#F0D8B0', '#C8A880'][i])} castShadow><boxGeometry args={[9, 6, 7]} /></mesh>
        <mesh position={[0, 6.4, 0]} material={toon('#9A5A3A', { flat: true })}><boxGeometry args={[9.6, 0.8, 7.6]} /></mesh></group>)}
      {[[-14, 34], [16, 40], [-48, 40], [50, 46], [0, 60]].map(([x, z], i) => <Tree key={'tr' + i} at={[x, 0, z]} s={1.2} seed={i + 80} kind={i === 4 ? 'banyan' : 'round'} />)}
    </group>
  );
};
