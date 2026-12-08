// Ayodhya sets for the paper-cutout reels: royal palace facade with the big gate, the city around it, Sarayu ghat.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, brickTex, tileTex, glowTex, hash, Flame, V3 } from './kit3d';
import { Clouds, SkyTime } from './sky';

const GOLD = '#E8B02A', GOLD_D = '#B8801A', CREAM = '#F2E6CC', SAND = '#E4D0A8', RED = '#B8202A', SAFFRON = '#F08A1E';

const Chhatri: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => <group position={at} scale={s}>
  {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <mesh key={i} position={[x * 1.6, 2, z * 1.6]} material={toon(CREAM)}><cylinderGeometry args={[0.22, 0.26, 4, 8]} /></mesh>)}
  <mesh position={[0, 4.2, 0]} material={toon(SAND)}><boxGeometry args={[4.4, 0.4, 4.4]} /></mesh>
  <mesh position={[0, 5.4, 0]} scale={[1, 0.9, 1]} material={toon(GOLD)}><sphereGeometry args={[2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  <mesh position={[0, 7.6, 0]} material={toon(GOLD)}><coneGeometry args={[0.35, 1.4, 10]} /></mesh>
</group>;

const Flag: React.FC<{ at: V3; f: number; c?: string; h?: number }> = ({ at, f, c = SAFFRON, h = 8 }) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(4, 2.2, 10, 2), []);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 2; p.setZ(i, Math.sin(x * 1.3 - f / 5) * 0.25 * x / 4); }
  p.needsUpdate = true;
  return <group position={at}>
    <mesh position={[0, h / 2, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.12, h, 6]} /></mesh>
    <mesh geometry={geo} position={[2, h - 1.2, 0]} material={toon(c, { side: THREE.DoubleSide })} />
  </group>;
};

/** the royal palace of Ayodhya: two-storey cream facade, arched windows, gold domes, big wooden gate at the centre (gate at z=0, facing -z) */
export const AyodhyaPalace: React.FC<{ f: number; night?: boolean; open?: boolean }> = ({ f, night, open }) => {
  const wall = useMemo(() => brickTex('ayw', { rows: 6, cols: 3, base: ['#F2E4C6', '#EAD8B4', '#F6EAD0'], mortar: '#D2BC94' }), []);
  const floor = useMemo(() => tileTex('ayf', ['#E8DCC4', '#DCCEB2', '#F0E4CC', '#E2D4BA'], '#B8A482', 4), []);
  const winC = night ? '#FFC060' : '#4A2A1A';
  const W = toon('#FFFFFF', { map: wall, key: 'ayw' + (night ? 'n' : 'd') });
  return <group>
    {/* courtyard floor + steps */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -20]} receiveShadow material={toon('#FFFFFF', { map: floor })}><planeGeometry args={[160, 80]} /></mesh>
    {[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.35 + k * 0.7, 3 + k * 1.6]} material={toon(k % 2 ? '#E2D2B0' : '#EADCBC')} receiveShadow><boxGeometry args={[30 - k * 4, 0.7, 6]} /></mesh>)}
    {/* main facade */}
    <mesh position={[0, 13, 8]} material={W} castShadow receiveShadow><boxGeometry args={[90, 26, 6]} /></mesh>
    <mesh position={[0, 26.6, 8]} material={toon(SAND)}><boxGeometry args={[92, 1.2, 7]} /></mesh>
    <mesh position={[0, 13.2, 4.9]} material={toon(GOLD_D)}><boxGeometry args={[90, 0.5, 0.4]} /></mesh>
    {/* gate: tall arch with heavy doors */}
    <mesh position={[0, 13, 4.6]} material={toon(CREAM)}><boxGeometry args={[16, 26, 1]} /></mesh>
    <mesh position={[0, 26, 4.5]} material={toon(GOLD)}><boxGeometry args={[17, 1.2, 1.2]} /></mesh>
    {/* dark doorway: rectangle + semicircular top */}
    <mesh position={[0, 7.4, 4.0]} material={toon('#2A160C')}><boxGeometry args={[9, 14.8, 0.4]} /></mesh>
    <mesh position={[0, 14.8, 3.78]} material={toon('#2A160C', { side: THREE.DoubleSide })}><circleGeometry args={[4.5, 28, 0, Math.PI]} /></mesh>
    <mesh position={[0, 14.8, 3.76]} material={toon(GOLD, { side: THREE.DoubleSide })}><ringGeometry args={[4.5, 5.1, 28, 1, 0, Math.PI]} /></mesh>
    {[-1, 1].map((sd) => <group key={sd} position={[sd * (open ? 4.2 : 2.25), 7.4, open ? 2.4 : 3.7]} rotation={[0, open ? sd * -1.2 : 0, 0]}>
      <mesh material={toon('#7A4420')}><boxGeometry args={[4.4, 14.6, 0.5]} /></mesh>
      {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[((i % 3) - 1) * 1.2, -5 + Math.floor(i / 3) * 3.3, -0.3]} material={toon(GOLD)}><sphereGeometry args={[0.24, 8, 6]} /></mesh>)}
      <mesh position={[0, 0, -0.32]} material={toon(GOLD_D)}><boxGeometry args={[4.4, 0.4, 0.1]} /></mesh>
    </group>)}
    {open && <sprite position={[0, 8, 4.6]} scale={[12, 16, 1]}><spriteMaterial map={glowTex()} color="#FFD080" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
    {/* arched windows, two storeys */}
    {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => [0, 1].map((st) => <group key={sd + '' + k + st} position={[sd * (16 + k * 8), 6.5 + st * 11, 4.8]}>
      <mesh material={toon(winC, night ? { emissive: '#FFA030', ei: 0.7 } : {})}><boxGeometry args={[3.2, 5, 0.3]} /></mesh>
      <mesh position={[0, 2.5, -0.16]} material={toon(winC, night ? { emissive: '#FFA030', ei: 0.7, side: THREE.DoubleSide } : { side: THREE.DoubleSide })}><circleGeometry args={[1.6, 16, 0, Math.PI]} /></mesh>
      <mesh position={[0, -2.8, -0.2]} material={toon(SAND)}><boxGeometry args={[4.2, 0.5, 1]} /></mesh>
    </group>)))}
    {/* towers at both ends + domes on top */}
    {[-1, 1].map((sd) => <group key={'t' + sd} position={[sd * 47, 0, 8]}>
      <mesh position={[0, 17, 0]} material={W} castShadow><cylinderGeometry args={[6, 6.6, 34, 20]} /></mesh>
      <mesh position={[0, 35, 0]} material={toon(GOLD)}><sphereGeometry args={[6.4, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, 41.5, 0]} material={toon(GOLD)}><coneGeometry args={[0.8, 3, 10]} /></mesh>
    </group>)}
    {[-30, -16, 16, 30].map((x) => <Chhatri key={x} at={[x, 27.2, 7]} s={1.2} />)}
    <group position={[0, 32, 6]}><mesh material={toon(GOLD)} position={[0, 4, 0]}><sphereGeometry args={[5, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh><mesh position={[0, 9.8, 0]} material={toon(GOLD)}><coneGeometry args={[0.6, 2.6, 10]} /></mesh></group>
    {[-40, -24, 24, 40].map((x, i) => <Flag key={x} at={[x, 27, 6]} f={f + i * 7} c={i % 2 ? SAFFRON : RED} />)}
    {/* torans of mango leaves + marigold over the gate */}
    {Array.from({ length: 22 }, (_, i) => <mesh key={'tr' + i} position={[-8 + i * 0.76, 25 - Math.sin(i / 21 * Math.PI) * 2, 3.8]} scale={[0.32, 0.7, 0.1]} material={toon(i % 3 ? '#3E8A3A' : SAFFRON)}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
    {/* lamp posts on the steps */}
    {[-11, 11].map((x, i) => <group key={'l' + x} position={[x, 2.2, 1]}><mesh position={[0, 2, 0]} material={toon(GOLD_D)}><cylinderGeometry args={[0.25, 0.5, 4, 8]} /></mesh><Flame at={[0, 4.3, 0]} f={f} s={0.7} seed={i} /></group>)}
  </group>;
};

/** Ayodhya city skyline: houses and temple shikharas spread around and behind the camera's view */
export const AyodhyaCity: React.FC<{ night?: boolean; spread?: number }> = ({ night, spread = 1 }) => {
  const list = useMemo(() => Array.from({ length: 70 }, (_, i) => {
    return { x: (hash(i, 5) - 0.5) * 420 * spread, z: 30 + hash(i) * 220 * spread, w: 8 + hash(i, 2) * 10, h: 7 + hash(i, 3) * 12, c: ['#F2E4C6', '#EAD0A8', '#F6E8D2', '#E8C8A0'][i % 4], temple: i % 7 === 0 };
  }), [spread]);
  return <group>
    {list.map((b, i) => <group key={i} position={[b.x, 0, b.z]}>
      <mesh position={[0, b.h / 2, 0]} material={toon(b.c)} castShadow><boxGeometry args={[b.w, b.h, b.w * 0.8]} /></mesh>
      {b.temple ? <mesh position={[0, b.h + 5, 0]} material={toon(SAFFRON)}><coneGeometry args={[b.w * 0.35, 10, 8]} /></mesh>
        : <mesh position={[0, b.h + 0.4, 0]} material={toon('#C89860')}><boxGeometry args={[b.w + 0.6, 0.8, b.w * 0.8 + 0.6]} /></mesh>}
      {night && <mesh position={[0, b.h * 0.5, -b.w * 0.41]} material={toon('#FFC060', { emissive: '#FFA030', ei: 0.8 })}><boxGeometry args={[1.4, 2, 0.1]} /></mesh>}
    </group>)}
  </group>;
};

/** full exterior: ground, palace, city, clouds */
export const AyodhyaExterior: React.FC<{ f: number; time?: SkyTime; open?: boolean }> = ({ f, time = 'day', open }) => {
  const night = time === 'night' || time === 'dusk';
  return <>
    <Clouds f={f} time={time} radius={600} height={220} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} material={toon(night ? '#5A4A3A' : '#CDB890')}><planeGeometry args={[3000, 3000]} /></mesh>
    <AyodhyaPalace f={f} night={night} open={open} />
    <group position={[0, 0, 40]}><AyodhyaCity night={night} /></group>
  </>;
};

/** Sarayu ghat: stone steps going down into a wide river, temples on the bank, far shore */
export const SarayuGhat: React.FC<{ f: number; time?: SkyTime }> = ({ f, time = 'sunset' }) => {
  const stone = useMemo(() => brickTex('ghat', { rows: 2, cols: 4, base: ['#D8C4A0', '#CCB690', '#E2D0AE'], mortar: '#A8926C' }), []);
  const water = time === 'night' ? '#1E3050' : time === 'sunset' ? '#5A7AB4' : '#5A8EB8';
  return <>
    <Clouds f={f} time={time} radius={600} height={200} />
    {/* river (towards +z) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 160]} material={toon(water, { emissive: water, ei: 0.25 })}><planeGeometry args={[3000, 300]} /></mesh>
    {time === 'sunset' && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 160]} material={toon('#FFB070', { emissive: '#FF9040', ei: 0.5 })}><planeGeometry args={[18, 280]} /></mesh>}
    {Array.from({ length: 60 }, (_, i) => <mesh key={'w' + i} position={[(hash(i) - 0.5) * 300, -1.5, 22 + hash(i, 2) * 200 + ((f * 0.06) % 6)]} scale={[3 + hash(i, 3) * 4, 0.02, 0.18]} material={toon('#FFE8D0')}><boxGeometry /></mesh>)}
    {/* far shore */}
    <mesh position={[0, 1, 330]} material={toon('#6E8A4E')}><boxGeometry args={[3000, 6, 40]} /></mesh>
    {/* ghat steps */}
    {Array.from({ length: 8 }, (_, k) => <mesh key={k} position={[0, -1.6 + (7 - k) * 0.5, 4 + (7 - k) * -2.2 + 14]} material={toon('#FFFFFF', { map: stone })} receiveShadow><boxGeometry args={[120, 0.5, 2.4]} /></mesh>)}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 2.1, -30]} material={toon('#D8C4A0')}><planeGeometry args={[300, 60]} /></mesh>
    {/* bank temples */}
    {[-34, -60, 36, 62].map((x, i) => <group key={x} position={[x, 2, -12 - (i % 2) * 8]}>
      <mesh position={[0, 5, 0]} material={toon('#F2E4C6')}><boxGeometry args={[10, 10, 10]} /></mesh>
      <mesh position={[0, 15, 0]} material={toon(i % 2 ? SAFFRON : '#E8D0A8')}><coneGeometry args={[5.5, 12, 8]} /></mesh>
      <Flag at={[0, 20, 0]} f={f + i * 5} h={5} />
    </group>)}
    {/* floating diyas */}
    {Array.from({ length: 18 }, (_, i) => <group key={'d' + i} position={[(hash(i, 9) - 0.5) * 60, -1.4, 22 + hash(i, 8) * 40 + ((f * 0.03) % 4)]}>
      <mesh scale={[0.6, 0.25, 0.6]} material={toon('#9A5A2A')}><sphereGeometry args={[1, 10, 6]} /></mesh>
      <sprite position={[0, 0.6, 0]} scale={[1.6, 1.6, 1]}><spriteMaterial map={glowTex()} color="#FFB040" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    </group>)}
  </>;
};
