// Stambheshwar set pieces (real 3D toon): tidal sea + shore + pillared sea shrine with a 4-ft black Shivling (tide rises / falls),
// battlefield at dusk, Vishwakarma's celestial workshop, the golden Vishwanandak pillar, crowd of devas, asura army silhouettes.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, brickTex, worldBox, Flame, V3, fbm, hash, toonGrad, glowTex } from './kit3d';
import { Character, DEVA } from './people';
import { Clouds, SunGlow } from './sky';

const GOLD = '#E9A92E';
const stoneTex = () => brickTex('stam', { rows: 5, cols: 3, base: ['#B4AA9A', '#A89E8E', '#C0B6A6', '#9E9484'], mortar: '#6A6052' });

/* ---------------- Shivling (black lingam on yoni base) ---------------- */
export const Shivling: React.FC<{ at: V3; s?: number; glow?: number; f?: number }> = ({ at, s = 1, glow = 0, f = 0 }) => {
  const yoni = useMemo(() => { const sh = new THREE.Shape(); sh.absellipse(0, 0, 2.2, 2.2, 0, Math.PI * 2, false, 0); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 3, curveSegments: 48 }); g.rotateX(-Math.PI / 2); return g; }, []);
  const spout = useMemo(() => new THREE.BoxGeometry(1, 0.5, 2.2), []);
  const linga = useMemo(() => new THREE.CapsuleGeometry(1, 2.2, 12, 32), []);
  const m = toon('#26242A'), mL = toon('#34323A');
  return (
    <group position={at} scale={s}>
      <Ink geo={yoni} mat={mL} w={0.02} />
      <Ink geo={spout} mat={mL} position={[0, 0.45, -2.6]} w={0.03} />
      <Ink geo={linga} mat={m} position={[0, 2.4, 0]} w={0.02} />
      {/* tripundra on the linga */}
      {[0, 1, 2].map((i) => <mesh key={i} position={[0, 2.6 + i * 0.28, -1.0]}><boxGeometry args={[0.95, 0.09, 0.05]} /><meshBasicMaterial color="#F4F1EA" /></mesh>)}
      <mesh position={[0, 2.9, -1.04]}><sphereGeometry args={[0.1, 10, 8]} /><meshBasicMaterial color="#E01E2A" /></mesh>
      {glow > 0 && <sprite position={[0, 2.5, 0]} scale={[12 * glow, 12 * glow, 1]}><spriteMaterial map={glowTex()} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
      {/* marigold + bel leaves */}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 1.15, 1.0, Math.sin(a) * 1.15]} material={toon(i % 2 ? '#FF8A1E' : '#3E8E3A')}><sphereGeometry args={[0.22, 10, 8]} /></mesh>; })}
    </group>
  );
};

/* ---------------- sea with waves; level = water height ---------------- */
export const Sea: React.FC<{ f: number; level: number; size?: number; color?: string; deep?: string }> = ({ f, level, size = 1600, color = '#3E7FA8', deep = '#24557A' }) => {
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(size, size, 160, 160); g.rotateX(-Math.PI / 2); return g; }, [size]);
  const p = geo.attributes.position as THREE.BufferAttribute;
  const col: number[] = [];
  const c1 = new THREE.Color(color), c2 = new THREE.Color(deep), foam = new THREE.Color('#E8F4F8');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const y = Math.sin(x * 0.06 + f * 0.09) * 0.35 + Math.sin(z * 0.08 - f * 0.07 + x * 0.02) * 0.45 + Math.sin((x + z) * 0.15 + f * 0.13) * 0.15;
    p.setY(i, y);
    const t = Math.min(1, Math.max(0, (z + 100) / 900));
    const c = y > 0.8 ? foam : c1.clone().lerp(c2, t);
    col.push(c.r, c.g, c.b);
  }
  p.needsUpdate = true; geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  return <mesh geometry={geo} position={[0, level, 0]} receiveShadow><meshToonMaterial vertexColors gradientMap={toonGrad()} transparent opacity={0.92} /></mesh>;
};

/* ---------------- shore + sea shrine (pillared platform, walkway from the beach) ---------------- */
// Shivling stands at (0, 0.2, 0). Beach rises toward -z (camera side). Tide level ~ -1 (low) .. 7 (shivling submerged).
export const SeaShrine: React.FC<{ f: number; tide: number; time?: 'dusk' | 'day' | 'night'; pilgrims?: boolean; lamps?: boolean; glow?: number }> = ({ f, tide, time = 'dusk', pilgrims = false, lamps = true, glow = 0 }) => {
  const mud = useMemo(() => {
    const g = new THREE.PlaneGeometry(1200, 700, 140, 80); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const wet = new THREE.Color('#6E6450'), dry = new THREE.Color('#B8A27A'), grass = new THREE.Color('#7A8A4A');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i) - 250; // centre the beach toward the camera
      const y = Math.max(-3, (-z - 20) * 0.06) + (fbm(x / 40, z / 40) - 0.5) * 1.2;
      p.setZ(i, z); p.setY(i, y);
      const c = y > 9 ? grass : y > 2 ? dry.clone().lerp(wet, 0.2) : wet; col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  const st = toon('#ffffff', { map: stoneTex() });
  const deck = useMemo(() => worldBox(18, 1, 18, 8), []);
  const walk = useMemo(() => worldBox(6, 0.8, 70, 8), []);
  const pillar = useMemo(() => worldBox(1.1, 9, 1.1, 8), []);
  const nightC = time === 'night';
  return (
    <group>
      <hemisphereLight args={[nightC ? '#7A88C8' : '#FFE0C8', '#5A4A60', nightC ? 0.9 : 1.3]} />
      <directionalLight position={time === 'dusk' ? [160, 90, 400] : [-120, 200, -160]} intensity={nightC ? 0.9 : 2.0} color={time === 'dusk' ? '#FFC090' : nightC ? '#B8C8FF' : '#FFF4E8'} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-80} shadow-camera-right={80} shadow-camera-top={80} shadow-camera-bottom={-80} shadow-camera-near={10} shadow-camera-far={900} shadow-bias={-0.0005} />
      <ambientLight intensity={0.3} color={nightC ? '#8090D0' : '#FFD8C0'} />
      <Clouds f={f} time={time === 'dusk' ? 'sunset' : time} centre={[0, 0, 0]} radius={650} height={140} />
      {time !== 'day' && <SunGlow at={time === 'night' ? [260, 260, 1200] : [180, 60, 1300]} time={time === 'dusk' ? 'sunset' : time} size={time === 'night' ? 40 : 70} />}
      <mesh geometry={mud} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {/* shrine: square deck on stone pillars, low parapet, small roof on 4 pillars over the Shivling */}
      <mesh geometry={deck} material={st} position={[0, -0.4, 0]} receiveShadow castShadow />
      {[-8, 8].flatMap((x) => [-8, 8].map((z) => <mesh key={`${x}${z}`} geometry={pillar} material={st} position={[x, 3.6, z]} castShadow />))}
      <mesh position={[0, 8.4, 0]} material={toon('#A89A86')} castShadow><boxGeometry args={[19.5, 0.9, 19.5]} /></mesh>
      <mesh position={[0, 10.8, 0]} rotation={[0, Math.PI / 4, 0]} material={toon('#C0B4A0', { flat: true })} castShadow><coneGeometry args={[11, 4, 4]} /></mesh>
      <mesh position={[0, 13.4, 0]} material={toon(GOLD)}><sphereGeometry args={[0.7, 16, 12]} /></mesh>
      <mesh position={[0, 15.2, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.1, 4, 6]} /></mesh>
      <mesh position={[1.6, 16.4, 0]}><planeGeometry args={[3, 1.6]} /><meshToonMaterial color="#F2731C" side={THREE.DoubleSide} gradientMap={toonGrad()} /></mesh>
      {/* walkway to the beach on short pillars */}
      <mesh geometry={walk} material={st} position={[0, 0.6, -44]} receiveShadow castShadow />
      {Array.from({ length: 8 }, (_, i) => [-2.6, 2.6].map((x) => <mesh key={`${i}${x}`} geometry={pillar} material={st} position={[x, -3.6, -14 - i * 9]} scale={[1, 0.9, 1]} />))}
      {Array.from({ length: 9 }, (_, i) => [-2.9, 2.9].map((x) => <mesh key={`r${i}${x}`} position={[x, 2.2, -12 - i * 8]} material={toon('#9A8E7C')}><boxGeometry args={[0.4, 2.4, 0.4]} /></mesh>))}
      {[-2.9, 2.9].map((x) => <mesh key={x} position={[x, 3.3, -44]} material={toon('#B0A490')}><boxGeometry args={[0.35, 0.35, 70]} /></mesh>)}
      <Shivling at={[0, 0.2, 0]} s={0.9} glow={glow} f={f} />
      {lamps && [[-6, -6], [6, -6]].map(([x, z], i) => <group key={i}><mesh position={[x, 0.6, z]} material={toon('#A8501E')}><cylinderGeometry args={[0.6, 0.4, 0.5, 14]} /></mesh>{tide < 0.8 && <Flame at={[x, 0.9, z]} f={f} s={0.9} seed={i} />}</group>)}
      {pilgrims && <Pilgrims f={f} />}
      <Sea f={f} level={tide} color={time === 'night' ? '#2A4A7A' : '#4A86A8'} deep={time === 'night' ? '#14284A' : '#2A5A80'} />
      {/* foam ring where the water meets the Shivling */}
      {tide > 0 && tide < 5 && <mesh position={[0, tide + 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.2, 2.0 + Math.sin(f / 6) * 0.2, 40]} /><meshBasicMaterial color="#F4FAFF" transparent opacity={0.7} /></mesh>}
    </group>
  );
};
/* present-day devotees on the walkway / beach (photo-real humans are a later pass; here simple 3D figures) */
const Pilgrims: React.FC<{ f: number }> = ({ f }) => (
  <group>
    {[[-1.2, -30, '#E07A1E'], [1.4, -38, '#D4283A'], [-1, -50, '#F4EEE2'], [1.3, -58, '#2E8050'], [-4, -6, '#7A3A9A'], [4.5, -4, '#F0A020']].map(([x, z, c], i) => (
      <group key={i} position={[x as number, z as number > -10 ? 0.1 : 1, z as number]} rotation={[0, Math.PI + Math.sin(f / 30 + i) * 0.1, 0]} scale={0.45}>
        <mesh position={[0, 3.2, 0]} material={toon(c as string)}><cylinderGeometry args={[1.2, 1.7, 6.4, 16]} /></mesh>
        <mesh position={[0, 7.3, 0]} material={toon('#C98A5C')}><sphereGeometry args={[1.05, 20, 16]} /></mesh>
        <mesh position={[0, 7.8, 0.1]} material={toon('#2A1A14')}><sphereGeometry args={[1.08, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      </group>
    ))}
  </group>
);

/* ---------------- golden Vishwanandak pillar (gold + gems, jewel platform) ---------------- */
export const GoldenPillar: React.FC<{ at: V3; rise?: number; f: number }> = ({ at, rise = 1, f }) => {
  const shaft = useMemo(() => new THREE.CylinderGeometry(1.4, 1.6, 30, 8), []);
  return (
    <group position={[at[0], at[1] - (1 - rise) * 34, at[2]]}>
      <mesh position={[0, 0.8, 0]} material={toon('#5A2A8A')}><cylinderGeometry args={[5, 5.6, 1.6, 8]} /></mesh>
      {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 5.2, 1.0, Math.sin(a) * 5.2]} material={toon(['#D3162A', '#1E9A52', '#2A6AD8'][i % 3], { emissive: '#331100', ei: 0.4 })}><sphereGeometry args={[0.5, 12, 10]} /></mesh>; })}
      <Ink geo={shaft} mat={toon(GOLD, { emissive: '#7A4A00', ei: 0.35 })} position={[0, 16.6, 0]} w={0.02} />
      {[6, 14, 22, 30].map((y) => <mesh key={y} position={[0, y, 0]} material={toon('#F7CB55')}><torusGeometry args={[1.7, 0.35, 10, 24]} /></mesh>)}
      {[10, 18, 26].map((y, i) => <mesh key={y} position={[0, y, -1.5]} material={toon(i % 2 ? '#D3162A' : '#1E9A52')}><sphereGeometry args={[0.55, 12, 10]} /></mesh>)}
      <mesh position={[0, 33, 0]} material={toon('#F7CB55')}><sphereGeometry args={[2, 20, 16]} /></mesh>
      <sprite position={[0, 20, 0]} scale={[26, 40, 1]}><spriteMaterial map={glowTex()} transparent opacity={0.45 + 0.1 * Math.sin(f / 10)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    </group>
  );
};

/* ---------------- battlefield at dusk ---------------- */
export const Battlefield: React.FC<{ f: number; army?: boolean }> = ({ f, army = true }) => {
  const ground = useMemo(() => {
    const g = new THREE.PlaneGeometry(1400, 1400, 120, 120); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const a = new THREE.Color('#7A4A30'), b = new THREE.Color('#5A3424'), c = new THREE.Color('#8E5E3A');
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, r < 80 ? 0 : (fbm(x / 70, z / 70) - 0.4) * 30 * Math.min(1, (r - 80) / 200) + Math.max(0, r - 300) * 0.25); const n = fbm(x / 15, z / 15); const k = n > 0.6 ? c : n > 0.45 ? a : b; col.push(k.r, k.g, k.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  const soldier = useMemo(() => new THREE.CapsuleGeometry(0.9, 3, 4, 8), []);
  return (
    <group>
      <hemisphereLight args={['#FFB08A', '#3A2030', 1.1]} />
      <directionalLight position={[200, 80, 300]} intensity={2.2} color="#FF9A60" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={900} />
      <directionalLight position={[-150, 120, -200]} intensity={0.6} color="#8A7AC8" />
      <ambientLight intensity={0.3} color="#FFB0A0" />
      <Clouds f={f} time="dusk" centre={[0, 0, 0]} radius={700} height={150} />
      <SunGlow at={[260, 70, 1250]} time="sunset" size={70} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {/* rocks, broken wheels, fallen flags, smoke */}
      {Array.from({ length: 26 }, (_, i) => { const x = (hash(i, 1) - 0.5) * 160, z = 20 + hash(i, 2) * 160; return <mesh key={i} position={[x, 0.6, z]} rotation={[hash(i, 3), hash(i, 4) * 3, 0]} material={toon('#5A4A44', { flat: true })} castShadow><dodecahedronGeometry args={[1 + hash(i, 5) * 2.5, 0]} /></mesh>; })}
      {[[-26, 30], [30, 50], [-40, 80]].map(([x, z], i) => <group key={i} position={[x, 2.2, z]} rotation={[1.2, i, 0.3]}><mesh material={toon('#5A3418')}><torusGeometry args={[3, 0.35, 8, 24]} /></mesh>{Array.from({ length: 6 }, (_, k) => <mesh key={k} rotation={[0, 0, (k * Math.PI) / 6]} material={toon('#6A4220')}><boxGeometry args={[0.3, 6, 0.3]} /></mesh>)}</group>)}
      {[[-60, 160], [70, 190], [10, 240], [-120, 260], [140, 230]].map(([x, z], i) => <group key={i}>{Array.from({ length: 6 }, (_, k) => <mesh key={k} position={[x + Math.sin(f / 40 + k) * 3, 8 + k * 9 + ((f * 0.15) % 9), z]}><sphereGeometry args={[5 + k * 1.6, 12, 10]} /><meshToonMaterial color="#5A4048" transparent opacity={0.55 - k * 0.07} gradientMap={toonGrad()} /></mesh>)}</group>)}
      {army && Array.from({ length: 60 }, (_, i) => { const x = -150 + (i % 30) * 10 + hash(i, 7) * 4, z = 230 + Math.floor(i / 30) * 14; return <group key={i} position={[x, 3, z]}><mesh geometry={soldier} material={toon('#2A1A24')} /><mesh position={[0.9, 3, 0]} material={toon('#2A1A24')}><boxGeometry args={[0.2, 9, 0.2]} /></mesh></group>; })}
    </group>
  );
};

/* ---------------- Vishwakarma's celestial workshop ---------------- */
export const Forge: React.FC<{ f: number; lingas?: number; names?: boolean }> = ({ f, lingas = 3 }) => (
  <group>
    <hemisphereLight args={['#FFD8A0', '#2A1A30', 0.9]} />
    <pointLight position={[0, 18, -16]} intensity={120} distance={160} decay={1.5} color="#FFC070" castShadow />
    <pointLight position={[0, 6, 10]} intensity={120} distance={80} decay={1.6} color="#FF8A30" />
    <ambientLight intensity={0.3} color="#C8A0FF" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[60, 64]} /><meshToonMaterial color="#3A2A4A" gradientMap={toonGrad()} /></mesh>
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 40, 0.2, Math.sin(a) * 40]} rotation={[-Math.PI / 2, 0, a]}><planeGeometry args={[6, 1.2]} /><meshBasicMaterial color="#F7CB55" /></mesh>; })}
    {[-7.5, 0, 7.5].slice(0, lingas).map((x, i) => (
      <group key={i}>
        <mesh position={[x, 1, 0]} material={toon('#6A5A7A')} castShadow><cylinderGeometry args={[2.6, 3, 2, 8]} /></mesh>
        <Shivling at={[x, 2, 0]} s={0.6} glow={0.7 + 0.2 * Math.sin(f / 8 + i)} f={f} />
      </group>
    ))}
    {/* anvil + sparks */}
    <mesh position={[6, 1.6, 12]} material={toon('#4A4A55')} castShadow><boxGeometry args={[4, 3.2, 2.4]} /></mesh>
    {Array.from({ length: 30 }, (_, i) => { const t = ((f * 0.04 + hash(i, 3)) % 1); return <mesh key={i} position={[6 + (hash(i, 1) - 0.5) * 10 * t, 3.5 + t * 8 - t * t * 6, 12 + (hash(i, 2) - 0.5) * 6 * t]}><sphereGeometry args={[0.15 * (1 - t), 6, 6]} /><meshBasicMaterial color="#FFD27A" /></mesh>; })}
  </group>
);

/* ---------------- crowd of devas (background) ---------------- */
export const Devas: React.FC<{ f: number; at?: V3; n?: number; cheer?: number }> = ({ f, at = [0, 0, 0], n = 5, cheer = 0 }) => (
  <group position={at}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i - (n - 1) / 2) * 7, z = (i % 2) * 5;
      const up = cheer * (0.6 + 0.4 * Math.sin(f / 4 + i));
      return <Character key={i} look={DEVA(['#F4EEE2', '#E8B020', '#2A7AD8', '#D84A3A', '#3AA04A'][i % 5])} f={f + i * 13} at={[x, 0, z]} s={0.85}
        pose={{ arms: [{ sx: 20 + up * 140, sz: 12, el: 20 }, { sx: 20 + up * 140, sz: 12, el: 20 }] }} expr={cheer > 0.3 ? 'smile' : 'sad'} blink={(f + i * 17) % 90 < 4} />;
    })}
  </group>
);
