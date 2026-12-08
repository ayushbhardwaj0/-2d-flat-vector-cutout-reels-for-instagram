// Vaishno Devi sets built from the user's reference photos (Dec 2026):
//  KatraGate  - white marble entrance: central shikhara, pink-lit domed chhatris, colonnade, red "स्वागतम्" board, pilgrims
//  Bhawan     - white multi-storey buildings stacked on a steep Trikuta slope; day (white) / night (warm lit windows)
//  GarbhJoon  - marble steps going down to a narrow rough-rock cave mouth, steel railing, donation box
//  BhairavShrine - Bhairon Ghati murti: dark stone face, silver eyes, orange tilak, red-gold chunari, rudraksh mala, two iron trishuls
//  Lion3D     - Mata's lion (standing / sitting)
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, hash, canvasTex, toonGrad, glowTex, fbm } from './kit3d';
import { Clouds, SkyTime } from './sky';
import { GreenPines, pineSpots } from './badri';
import { Character } from './people';
import { MAN, WOMAN } from './shani-sets';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55', MARBLE = '#F4F1EA', PINK = '#F2A6D6';

/* ---------------- Trikuta mountains: steep green-brown slopes ---------------- */
/** height of the Trikuta slope at world (x, z) for scale k (same formula as the mesh) */
export const trikutaH = (x: number, zw: number, k = 1) => { const z = zw - 40; const t = Math.max(0, z) / 900;
  return (t * t * 520 + (fbm(x / 60, z / 60) - 0.5) * 60 * t + Math.abs(Math.sin(x / 90)) * 40 * t) * k; };
export const TrikutaHills: React.FC<{ night?: boolean; k?: number }> = ({ night, k = 1 }) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(1400, 900, 140, 90); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const green = new THREE.Color(night ? '#3A5A44' : '#4E7A3A'), rock = new THREE.Color(night ? '#5A5660' : '#8A7A66'), dk = new THREE.Color(night ? '#2A4232' : '#3A6230');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i) + 450; const t = Math.max(0, z) / 900;
      const y = (t * t * 520 + (fbm(x / 60, z / 60) - 0.5) * 60 * t + Math.abs(Math.sin(x / 90)) * 40 * t) * k;
      p.setY(i, y); p.setZ(i, z);
      const c = fbm(x / 30, z / 30) > 0.58 && t > 0.3 ? rock : hash(Math.round(x / 15), Math.round(z / 15)) > 0.5 ? green : dk; col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, [night, k]);
  return <mesh geometry={geo} position={[0, 0, 40]} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />;
};

/* green-brown Shivalik ridges all around (so the Bhawan sits in a bowl of mountains) */
const ridgeGeo = (r: number, h: number, seed: number, night?: boolean) => {
  const g = new THREE.ConeGeometry(r, h, 48, 24, true); const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
  const green = new THREE.Color(night ? '#344E3E' : '#4A7438'), dk = new THREE.Color(night ? '#24382C' : '#355A2C'), rock = new THREE.Color(night ? '#4E4A54' : '#8A7A64');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = (y + h / 2) / h, a = Math.atan2(z, x);
    const n = fbm(a * 2.4 + seed, t * 5 + seed) - 0.5, k = 1 + n * 0.5;
    p.setX(i, x * k); p.setZ(i, z * k); p.setY(i, y + n * h * 0.1);
    const c = t > 0.55 && fbm(a * 7 + seed, t * 12) > 0.55 ? rock : fbm(a * 9, t * 9 + seed) > 0.5 ? green : dk; col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
};
export const RidgesAround: React.FC<{ night?: boolean }> = ({ night }) => {
  const list = useMemo(() => [
    [-330, 300, 240, 300, 1], [330, 300, 240, 320, 2], [0, 1000, 380, 520, 3], [-600, 520, 300, 360, 4], [600, 520, 300, 380, 5],
    [-470, 0, 200, 200, 6], [480, 20, 200, 220, 7], [-240, 820, 340, 460, 8], [260, 840, 340, 480, 9],
  ].map(([x, z, r, h, sd]) => ({ x, z, r, h, g: ridgeGeo(r, h, sd, night) })), [night]);
  return <>{list.map((q, i) => <mesh key={i} geometry={q.g} position={[q.x, q.h / 2 - 30, q.z]} material={toon('#ffffff', { vc: true, flat: true })} />)}</>;
};

/* ---------------- Lion ---------------- */
export const Lion3D: React.FC<{ at: V3; s?: number; rotY?: number; f: number; sit?: boolean; roar?: number }> = ({ at, s = 1, rotY = 0, f, sit, roar = 0 }) => {
  const fur = toon('#D8A04A'), furD = toon('#B8802E'), mane = toon('#9A5A1E'), maneL = toon('#B87028');
  const breathe = Math.sin(f / 18) * 0.04, tail = Math.sin(f / 12) * 0.3;
  const sphere = useMemo(() => new THREE.SphereGeometry(1, 20, 14), []);
  return <group position={at} rotation={[0, rotY, 0]} scale={s}>
    {/* body */}
    <Ink geo={sphere} mat={fur} scale={[1.5, 1.35 + breathe, 3.0]} position={[0, sit ? 2.3 : 3.6, 0.6]} rotation={[sit ? -0.45 : 0, 0, 0]} w={0.03} />
    {/* legs */}
    {[[-0.85, -1.6], [0.85, -1.6], [-0.85, 2.4], [0.85, 2.4]].map(([x, z], i) => { const back = z > 0; const h = sit && back ? 1.2 : 3.2;
      return <group key={i}><mesh geometry={sphere} material={i < 2 ? fur : furD} scale={[0.45, h / 2, 0.5]} position={[x, h / 2, sit && back ? z - 0.6 : z]} /><mesh geometry={sphere} material={furD} scale={[0.5, 0.25, 0.7]} position={[x, 0.22, (sit && back ? z - 0.6 : z) - 0.25]} /></group>; })}
    {/* mane: layered tufts around the head */}
    <group position={[0, sit ? 4.6 : 5.0, -2.1]}>
      {Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2, r = 1.55 + (i % 3) * 0.12;
        return <mesh key={i} geometry={sphere} material={i % 2 ? mane : maneL} scale={[0.7, 0.75, 0.9]} position={[Math.cos(a) * r, Math.sin(a) * r, 0.5]} />; })}
      <Ink geo={sphere} mat={mane} scale={[1.75, 1.8, 1.3]} position={[0, 0, 0.75]} w={0.03} />
      {/* face */}
      <Ink geo={sphere} mat={fur} scale={[1.05, 1.1, 1.0]} position={[0, 0.05, -0.35]} w={0.03} />
      <mesh geometry={sphere} material={toon('#F0D0A0')} scale={[0.62, 0.48 + roar * 0.2, 0.55]} position={[0, -0.45 - roar * 0.15, -1.05]} />
      <mesh geometry={sphere} material={toon('#5A3420')} scale={[0.26, 0.17, 0.15]} position={[0, -0.12, -1.55]} />
      {roar > 0.1 && <mesh geometry={sphere} material={toon('#6A1414')} scale={[0.35, 0.22 * roar + 0.05, 0.1]} position={[0, -0.75, -1.5]} />}
      {[-1, 1].map((sd) => <group key={sd}>
        <mesh geometry={sphere} material={toon('#E8B020')} scale={[0.17, 0.14, 0.08]} position={[sd * 0.38, 0.35, -1.25]} />
        <mesh geometry={sphere} material={toon('#1A100A')} scale={[0.07, 0.11, 0.05]} position={[sd * 0.38, 0.35, -1.31]} />
        <mesh geometry={sphere} material={fur} scale={[0.3, 0.32, 0.18]} position={[sd * 0.8, 1.0, -0.4]} />
      </group>)}
    </group>
    {/* tail with dark tuft */}
    <group position={[0, sit ? 1.6 : 3.8, 3.5]} rotation={[0.9 + tail * 0.2, tail, 0]}>
      <mesh geometry={sphere} material={fur} scale={[0.14, 1.6, 0.14]} position={[0, 1.5, 0]} />
      <mesh geometry={sphere} material={mane} scale={[0.32, 0.45, 0.32]} position={[0, 3.1, 0]} />
    </group>
  </group>;
};

/* ---------------- Katra entrance gate (photo 1) ---------------- */
const shikharaGeo = (r: number, h: number) => { const pts: THREE.Vector2[] = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(r * Math.pow(1 - t, 0.75) * (1 + 0.06 * Math.sin(t * 40)), t * h)); } return new THREE.LatheGeometry(pts, 16); };
const Chhatri: React.FC<{ at: V3; s?: number }> = ({ at, s = 1 }) => <group position={at} scale={s}>
  <mesh position={[0, 1.2, 0]} material={toon(PINK, { emissive: '#F080C0', ei: 0.35 })}><boxGeometry args={[4.4, 2.4, 4.4]} /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.2, 1.1, -2.22]} material={toon('#5A3A4A')}><boxGeometry args={[1.0, 1.4, 0.1]} /></mesh>)}
  <mesh position={[0, 2.6, 0]} material={toon(MARBLE)}><boxGeometry args={[5, 0.4, 5]} /></mesh>
  <mesh position={[0, 3.4, 0]} scale={[2.2, 1.6, 2.2]} material={toon(MARBLE)}><sphereGeometry args={[1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  <mesh position={[0, 5.2, 0]} material={toon(GOLD_L)}><coneGeometry args={[0.18, 0.9, 10]} /></mesh>
</group>;
const sevaTex = () => canvasTex('swagatam', 512, (c, S) => { c.fillStyle = '#B8121A'; c.fillRect(0, 0, S, S); c.fillStyle = '#FFE8C0'; c.font = `700 ${S * 0.3}px Hind, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('स्वागतम्', S / 2, S * 0.58); c.font = `700 ${S * 0.11}px Hind, sans-serif`; c.fillText('जय माता दी', S / 2, S * 0.22); });
export const KatraGate: React.FC<{ f: number; crowd?: boolean; time?: SkyTime }> = ({ f, crowd = true, time = 'dusk' }) => {
  const sh = useMemo(() => shikharaGeo(6.5, 16), []), board = useMemo(() => sevaTex(), []);
  const pil = toon('#F4EEDF', { emissive: '#FFE0A0', ei: 0.18 });
  const P: [number, number, string, boolean][] = useMemo(() => Array.from({ length: 34 }, (_, i) => [(hash(i, 1) - 0.5) * 60, -8 - hash(i, 2) * 40, ['#C8282A', '#2A3A6A', '#E8A020', '#3A3A3A', '#D84A8A', '#2E8050', '#F4E8D8'][i % 7], i % 3 === 0]), []);
  return <>
    <Clouds f={f} time={time} radius={800} height={260} />
    <TrikutaHills />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -20]} receiveShadow><planeGeometry args={[80, 60]} /><meshToonMaterial color="#8A8680" gradientMap={toonGrad()} /></mesh>
    <group scale={1.5} position={[0, 0, 12]}>
    {/* plinth + colonnade */}
    <mesh position={[0, 0.6, 2]} material={toon(MARBLE)} receiveShadow><boxGeometry args={[34, 1.2, 12]} /></mesh>
    {[-12, -7.5, -3, 3, 7.5, 12].map((x) => <group key={x}><mesh position={[x, 5.4, -3]} material={pil} castShadow><cylinderGeometry args={[0.7, 0.8, 8.4, 14]} /></mesh>
      <mesh position={[x, 9.8, -3]} material={toon(MARBLE)}><boxGeometry args={[2.2, 0.6, 2.2]} /></mesh><mesh position={[x, 1.6, -3]} material={toon(MARBLE)}><boxGeometry args={[1.9, 0.8, 1.9]} /></mesh></group>)}
    <mesh position={[0, 10.6, 0]} material={toon(MARBLE)} castShadow><boxGeometry args={[30, 1.4, 9]} /></mesh>
    <mesh position={[0, 11.5, -4.4]} material={toon('#FFF4D8', { emissive: '#FFD890', ei: 0.4 })}><boxGeometry args={[30, 0.3, 0.3]} /></mesh>
    {/* back wall with door + red board */}
    <mesh position={[0, 5.4, 3.5]} material={toon('#E8E2D6')}><boxGeometry args={[28, 9, 1]} /></mesh>
    <mesh position={[0, 3.4, 2.9]} material={toon('#4A3A2A', { emissive: '#FFB060', ei: 0.25 })}><boxGeometry args={[9, 5, 0.3]} /></mesh>
    <mesh position={[0, 8.2, 2.85]} rotation={[0, Math.PI, 0]}><planeGeometry args={[11, 2.6]} /><meshBasicMaterial map={board} side={THREE.DoubleSide} /></mesh>
    {/* upper storey + chhatris + central shikhara */}
    <mesh position={[0, 12.6, 1]} material={toon(MARBLE)} castShadow><boxGeometry args={[20, 2.6, 7]} /></mesh>
    {[-12.5, -6.5, 6.5, 12.5].map((x, i) => <Chhatri key={x} at={[x, 11.3, i % 3 === 0 ? -1 : -2.6]} s={i % 3 === 0 ? 0.95 : 0.8} />)}
    <mesh geometry={sh} position={[0, 13.9, 1.5]} material={toon(MARBLE)} castShadow />
    <mesh position={[0, 13.9 + 8, -3.2]} material={toon(PINK, { emissive: '#F080C0', ei: 0.4 })}><boxGeometry args={[1.6, 1.8, 0.3]} /></mesh>
    <mesh position={[0, 30.6, 1.5]} material={toon(GOLD_L)}><coneGeometry args={[0.45, 2.2, 12]} /></mesh>
    <mesh position={[0, 29.4, 1.5]} material={toon(GOLD)}><sphereGeometry args={[0.6, 12, 10]} /></mesh>
    {/* railing on the right */}
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[17, 1.4, -6 - i * 3]} material={toon('#F4F4F4')}><boxGeometry args={[0.2, 2.8, 0.2]} /></mesh>)}
    <mesh position={[17, 2.6, -19.5]} material={toon('#C8202A')}><boxGeometry args={[0.25, 0.25, 28]} /></mesh>
    </group>
    {crowd && P.map(([x, z, c, fem], i) => <Character key={i} look={fem ? WOMAN(c, '#C8202A') : MAN(c)} f={f + i * 7} at={[x, 0, z]} s={0.55} rotY={hash(i, 7) > 0.45 ? Math.PI + (hash(i, 8) - 0.5) : (hash(i, 8) - 0.5)} expr="smile" pose={{ arms: [{ sx: 10, sz: 10, el: 15 }, { sx: 10, sz: 10, el: 15 }], walk: 0.6 }} />)}
  </>;
};

/* ---------------- Bhawan: white buildings stacked on the slope (photos 2, 3) ---------------- */
const windowsTex = (night: boolean) => canvasTex('bhawanWin' + night, 256, (c, S) => {
  c.fillStyle = night ? '#3A3028' : '#F4F2EC'; c.fillRect(0, 0, S, S);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
    const x = 10 + k * 41, y = 12 + r * 62;
    c.fillStyle = night ? (hash(r, k) > 0.15 ? '#FFC060' : '#6A4A2A') : '#5A6A7A'; c.fillRect(x, y, 26, 34);
    c.fillStyle = night ? '#FFE6A0' : '#E8E4DA'; c.fillRect(x - 3, y + 36, 32, 5);
  }
  c.fillStyle = night ? '#FFB040' : '#DCD8CE'; for (let r = 0; r < 4; r++) c.fillRect(0, 54 + r * 62, S, 4);
});
export const Bhawan: React.FC<{ f: number; night?: boolean; at?: V3; s?: number }> = ({ f, night = false, at = [0, 0, 0], s = 1 }) => {
  const day = useMemo(() => windowsTex(false), []), nt = useMemo(() => windowsTex(true), []);
  const tex = night ? nt : day;
  const blocks = useMemo(() => {
    const out: { p: V3; w: number; h: number; d: number }[] = [];
    for (let row = 0; row < 4; row++) for (let i = 0; i < 9 - row; i++) {
      const w = 10 + hash(row, i) * 8, h = 8 + hash(i, row, 3) * 8;
      out.push({ p: [(i - (8 - row) / 2) * 13 + (hash(i, row, 5) - 0.5) * 4, row * 11 + h / 2, row * 10], w, h, d: 9 });
    }
    return out;
  }, []);
  return <group position={at} scale={s}>
    {blocks.map((b, i) => { const m = toon('#FFFFFF', { map: tex, emissive: night ? '#FFB050' : undefined, ei: night ? 0.35 : 0, key: 'bw' + night + i % 3 });
      tex.repeat.set(Math.round(b.w / 8), Math.round(b.h / 6));
      return <group key={i}><mesh position={[b.p[0], b.p[1] - b.h / 2 - 8, b.p[2]]} material={toon(night ? '#3A3430' : '#D8D2C6')}><boxGeometry args={[b.w, 16, b.d]} /></mesh><mesh position={b.p} material={m} castShadow receiveShadow><boxGeometry args={[b.w, b.h, b.d]} /></mesh>
        <mesh position={[b.p[0], b.p[1] + b.h / 2 + 0.3, b.p[2]]} material={toon(night ? (i % 4 === 0 ? '#C8282A' : '#4A4038') : (i % 4 === 0 ? '#C8282A' : '#EAE6DE'))}><boxGeometry args={[b.w + 0.6, 0.6, b.d + 0.6]} /></mesh>
        {night && <mesh position={[b.p[0], b.p[1] + b.h / 2 + 0.7, b.p[2] - b.d / 2]} material={toon('#FFD070', { emissive: '#FFB040', ei: 0.9 })}><boxGeometry args={[b.w, 0.15, 0.15]} /></mesh>}</group>; })}
    {/* small temple shikhara with saffron flag on the left (cave shrine top) */}
    <mesh position={[-60, 30, 22]} material={toon(night ? '#E8A040' : '#F2EEE4', { emissive: night ? '#FF9030' : undefined, ei: night ? 0.5 : 0 })}><coneGeometry args={[3, 8, 8]} /></mesh>
    <mesh position={[-60, 37, 22]} material={toon('#7A5A3A')}><cylinderGeometry args={[0.12, 0.12, 6, 6]} /></mesh>
    <mesh position={[-59, 39, 22]} material={toon('#F2731C')}><boxGeometry args={[2.2, 1.2, 0.1]} /></mesh>
    {night && <sprite position={[0, 20, 0]} scale={[120, 60, 1]}><spriteMaterial map={glowTex()} color="#FFB050" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
  </group>;
};
/** Bhawan as on the real Trikuta slope: dozens of separate white buildings of different sizes stepping up the hill along a
 *  winding path, flat roofs with red/white parapets, window rows, a few with pink trim; night = warm lit windows + roof light strips */
export const BhawanSlope: React.FC<{ f: number; night?: boolean; cx?: number; cz?: number; k?: number }> = ({ f, night = false, cx = 0, cz = 400, k = 1 }) => {
  const day = useMemo(() => windowsTex(false), []), nt = useMemo(() => windowsTex(true), []);
  const tex = night ? nt : day;
  const B = useMemo(() => {
    const out: { x: number; z: number; y: number; w: number; h: number; d: number; ry: number; red: boolean }[] = [];
    let n = 0;
    for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) {
      n++; if (hash(n, 4) < 0.25) continue;                       // gaps between buildings
      const x = cx + (i - 4) * 16 + (hash(n, 1) - 0.5) * 8 + Math.sin(row * 1.3) * 12;
      const z = cz + row * 16 + (hash(n, 2) - 0.5) * 6;
      const w = 8 + hash(n, 3) * 9, d = 7 + hash(n, 5) * 5, h = 7 + hash(n, 6) * (row < 3 ? 14 : 9);
      const y = Math.min(trikutaH(x - w / 2, z - d / 2, k), trikutaH(x + w / 2, z - d / 2, k));
      out.push({ x, z, y, w, h, d, ry: (hash(n, 7) - 0.5) * 0.25, red: hash(n, 8) > 0.7 });
    }
    return out;
  }, [cx, cz, k]);
  return <group>
    {B.map((b, i) => { const m = toon('#FFFFFF', { map: tex, emissive: night ? '#FFB050' : undefined, ei: night ? 0.35 : 0, key: 'bs' + night + (i % 3) });
      return <group key={i} position={[b.x, b.y, b.z]} rotation={[0, b.ry, 0]}>
        {/* foundation going down into the slope */}
        <mesh position={[0, -6, 0]} material={toon(night ? '#3A3430' : '#D8D2C6')}><boxGeometry args={[b.w, 12, b.d]} /></mesh>
        <mesh position={[0, b.h / 2, 0]} material={m} castShadow receiveShadow><boxGeometry args={[b.w, b.h, b.d]} /></mesh>
        <mesh position={[0, b.h + 0.4, 0]} material={toon(night ? (b.red ? '#C8282A' : '#4A4038') : (b.red ? '#C8282A' : '#F4F2EC'))}><boxGeometry args={[b.w + 0.5, 0.8, b.d + 0.5]} /></mesh>
        {night && <mesh position={[0, b.h + 0.9, -b.d / 2 - 0.1]} material={toon('#FFD070', { emissive: '#FFB040', ei: 0.9 })}><boxGeometry args={[b.w, 0.18, 0.18]} /></mesh>}
        {hash(i, 9) > 0.6 && <mesh position={[0, b.h * 0.5, -b.d / 2 - 0.6]} material={toon(night ? '#FFC870' : '#ECE8E0', { emissive: night ? '#FFA040' : undefined, ei: night ? 0.4 : 0 })}><boxGeometry args={[b.w * 0.8, 0.3, 1.2]} /></mesh>}
      </group>; })}
    {/* the holy cave shrine on the upper-left with saffron flag */}
    <group position={[cx - 70, trikutaH(cx - 70, cz + 70, k), cz + 70]}>
      <mesh position={[0, 5, 0]} material={toon(night ? '#E8A040' : '#F2EEE4', { emissive: night ? '#FF9030' : undefined, ei: night ? 0.5 : 0 })}><coneGeometry args={[4, 12, 8]} /></mesh>
      <mesh position={[0, 15, 0]} material={toon('#7A5A3A')}><cylinderGeometry args={[0.15, 0.15, 8, 6]} /></mesh>
      <mesh position={[1.4, 18, 0]} material={toon('#F2731C')}><boxGeometry args={[2.8, 1.5, 0.1]} /></mesh>
    </group>
    {night && <sprite position={[cx, trikutaH(cx, cz + 50, k) + 30, cz + 40]} scale={[200, 90, 1]}><spriteMaterial map={glowTex()} color="#FFB050" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
  </group>;
};
export const BhawanSet: React.FC<{ f: number; night?: boolean }> = ({ f, night }) => {
  const sp = useMemo(() => pineSpots(90, 31, [-300, 300], [-120, 300]), []);
  const front = useMemo(() => [[-170, -60, 120, 90, 11], [170, -40, 130, 100, 12], [260, 80, 120, 120, 14], [-260, 90, 120, 130, 15]].map(([x, z, r, h, sd]) => ({ x, z, r, h, g: ridgeGeo(r, h, sd, night) })), [night]);
  return <>{!night && <Clouds f={f} time="day" radius={1000} height={620} />}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} material={toon(night ? '#141C14' : '#4A7438')}><planeGeometry args={[8000, 8000]} /></mesh>
    {/* the Trikuta mountain: the Bhawan sits high on its slope, the peak rises behind it */}
    <TrikutaHills night={night} k={0.55} /><RidgesAround night={night} />
    {/* lower hills below / in front */}
    {front.map((q, i) => <mesh key={i} geometry={q.g} position={[q.x, q.h / 2 - 20, q.z]} material={toon('#ffffff', { vc: true, flat: true })} />)}
    {!night && <GreenPines spots={sp} />}
    <Bhawan f={f} night={night} at={[0, trikutaH(0, 380, 0.55) - 2, 380]} s={1.7} />
  </>;
};
/* ---------------- Garbh Joon cave (photo 5) ---------------- */
const rockTex = () => canvasTex('gjRock', 512, (c, S) => { c.fillStyle = '#6A5A54'; c.fillRect(0, 0, S, S); for (let i = 0; i < 1600; i++) { const v = hash(i) ; c.fillStyle = `rgba(${120 + v * 80 | 0},${100 + v * 60 | 0},${90 + v * 60 | 0},0.5)`; c.beginPath(); c.arc(hash(i, 2) * S, hash(i, 3) * S, 2 + hash(i, 4) * 8, 0, 7); c.fill(); } c.fillStyle = 'rgba(220,90,30,0.6)'; for (let i = 0; i < 20; i++) c.fillRect(hash(i, 9) * S, hash(i, 8) * S, 14, 8); });
export const GarbhJoon: React.FC<{ f: number; glow?: number }> = ({ f, glow = 0.6 }) => {
  const rock = useMemo(() => { const t = rockTex(); t.repeat.set(2, 2); return toon('#FFFFFF', { map: t, flat: true, key: 'gjr' }); }, []);
  const lump = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)); const k = 1 + (fbm(v.x * 2 + 5, v.y * 2 + v.z) - 0.5) * 0.5; p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; }, []);
  return <>
    <hemisphereLight args={['#FFF4E0', '#3A302A', 0.9]} /><pointLight position={[0, 8, -6]} intensity={60} distance={40} color="#FFE8C0" />
    {/* white marble walls + descending steps */}
    <mesh position={[-5, 6, 0]} material={toon('#ECE8E2')}><boxGeometry args={[0.6, 14, 30]} /></mesh>
    <mesh position={[5.4, 6, 0]} material={toon('#E4E0DA')}><boxGeometry args={[0.6, 14, 30]} /></mesh>
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0, 2 - i * 0.5 + 0.25, -10 + i * 1.6]} material={toon(i % 2 ? '#E8E6E2' : '#DEDCD8')} receiveShadow><boxGeometry args={[10, 0.5, 1.6]} /></mesh>)}
    <mesh position={[0, -3.2, 10]} material={toon('#D8D6D2')}><boxGeometry args={[10, 0.4, 12]} /></mesh>
    {/* steel railing */}
    {Array.from({ length: 6 }, (_, i) => <mesh key={'r' + i} position={[-3.6, 3 - i * 0.8, -9 + i * 2.6]} material={toon('#C8CCD4')}><cylinderGeometry args={[0.08, 0.08, 2.4, 8]} /></mesh>)}
    <mesh position={[-3.6, 3.2, -2.6]} rotation={[Math.atan2(0.8, 2.6) + Math.PI / 2, 0, 0]} material={toon('#D8DCE4')}><cylinderGeometry args={[0.1, 0.1, 14, 8]} /></mesh>
    {/* donation box */}
    <group position={[-3.4, 2.2, -12]}><mesh material={toon('#2A1E1E')}><boxGeometry args={[2.6, 4.4, 2]} /></mesh><mesh position={[0, 2.6, 0]} material={toon('#3A2A2A')}><coneGeometry args={[1.6, 1, 4]} /></mesh><mesh position={[0, 3.6, 0]} material={toon(GOLD_L)}><coneGeometry args={[0.2, 1, 8]} /></mesh></group>
    {/* rough rock overhang forming the low narrow mouth */}
    <mesh geometry={lump} material={rock} position={[2.5, 4.2, 9]} scale={[6, 3.2, 4]} />
    <mesh geometry={lump} material={rock} position={[5.5, 1, 6]} scale={[2.4, 6, 4]} />
    <mesh geometry={lump} material={rock} position={[-2.6, 6.5, 11]} scale={[5, 3, 4]} />
    {/* the opening: dark with a warm inner glow */}
    <mesh position={[0.6, -1.2, 9.6]} material={toon('#120C0A')}><boxGeometry args={[3.6, 2.6, 0.4]} /></mesh>
    <sprite position={[0.6, -1, 9.2]} scale={[6 * glow, 5 * glow, 1]}><spriteMaterial map={glowTex()} color="#FFB060" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    {/* marigold petals on the rock */}
    {Array.from({ length: 10 }, (_, i) => <mesh key={'m' + i} position={[-1 + hash(i) * 5, 2 + hash(i, 2) * 3, 6.6 + hash(i, 3)]} scale={0.25} material={toon('#F28A1E')}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
  </>;
};

/* ---------------- Bhairav murti at Bhairon Ghati (photo 7) ---------------- */
const chunariTex = () => canvasTex('chunari', 256, (c, S) => { c.fillStyle = '#D8201A'; c.fillRect(0, 0, S, S); c.fillStyle = '#F2C040'; for (let y = 8; y < S; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < S; x += 16) { c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); } c.fillStyle = '#F2D060'; for (let y = 0; y < S; y += 64) c.fillRect(0, y, S, 6); });
const Trishul: React.FC<{ at: V3; h?: number }> = ({ at, h = 14 }) => <group position={at}>
  <mesh position={[0, h / 2, 0]} material={toon('#2A2624')}><cylinderGeometry args={[0.14, 0.18, h, 8]} /></mesh>
  <mesh position={[0, h + 0.9, 0]} material={toon('#2A2624')}><coneGeometry args={[0.22, 2.2, 8]} /></mesh>
  <mesh position={[0, h - 0.2, 0]} material={toon('#2A2624')}><boxGeometry args={[2.4, 0.25, 0.25]} /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.15, h + 0.6, 0]} rotation={[0, 0, sd * -0.15]} material={toon('#2A2624')}><coneGeometry args={[0.18, 1.8, 8]} /></mesh>)}
  <mesh position={[0.2, h - 1.6, 0]} scale={[0.25, 1.2, 0.1]} material={toon('#C8201A')}><sphereGeometry args={[1, 8, 6]} /></mesh>
</group>;
export const BhairavShrine: React.FC<{ f: number }> = ({ f }) => {
  const ch = useMemo(() => chunariTex(), []);
  const flick = 0.85 + Math.sin(f / 3) * 0.08;
  return <>
    <hemisphereLight args={['#E0E4F0', '#3A3040', 0.8]} /><pointLight position={[0, 9, -10]} intensity={80 * flick} distance={50} color="#FFC890" />
    {/* blue-grey plastered niche */}
    <mesh position={[0, 8, 4]} material={toon('#7A8494')}><boxGeometry args={[30, 24, 1]} /></mesh>
    <mesh position={[0, -0.5, -4]} material={toon('#5A6070')}><boxGeometry args={[30, 1, 16]} /></mesh>
    <Trishul at={[-8, 0, 2]} /><Trishul at={[8, 0, 2]} />
    {/* chunari draped in a tall arch */}
    <mesh position={[0, 8.8, 2.4]} scale={[3.0, 3.8, 0.5]}><sphereGeometry args={[1, 24, 18]} /><meshToonMaterial map={ch} gradientMap={toonGrad()} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 3.3, 1.4]}><cylinderGeometry args={[2.6, 3.8, 6.6, 24, 1, true]} /><meshToonMaterial map={ch} color="#E8E0E0" gradientMap={toonGrad()} side={THREE.DoubleSide} /></mesh>
    {/* dark stone face (the severed-head murti) */}
    <group position={[0, 8.4, 0.6]}>
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])} mat={toon('#2A201C')} scale={[1.8, 2.2, 1.4]} w={0.03} />
      <mesh position={[0, 1.05, -1.28]} scale={[1.1, 0.25, 0.15]} material={toon('#F28A1E')}><sphereGeometry args={[1, 16, 10]} /></mesh>
      <mesh position={[0, 1.3, -1.35]} scale={[0.18, 0.3, 0.12]} material={toon('#D8201A')}><sphereGeometry args={[1, 10, 8]} /></mesh>
      {[-1, 1].map((sd) => <group key={sd}><mesh position={[sd * 0.62, 0.35, -1.3]} scale={[0.32, 0.22, 0.12]} material={toon('#E8ECF4', { emissive: '#FFFFFF', ei: 0.3 })}><sphereGeometry args={[1, 14, 10]} /></mesh>
        <mesh position={[sd * 0.62, 0.35, -1.4]} scale={[0.1, 0.12, 0.06]} material={toon('#B8201A')}><sphereGeometry args={[1, 10, 8]} /></mesh></group>)}
      <mesh position={[0, -0.75, -1.3]} scale={[0.6, 0.14, 0.12]} material={toon('#F4F2EC')}><sphereGeometry args={[1, 14, 8]} /></mesh>
      {/* rudraksh mala */}
      {Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * Math.PI; return <mesh key={i} position={[Math.cos(t) * 1.9, -0.6 - Math.sin(t) * 2.6, -1.3]} scale={0.26} material={toon('#5A3420')}><sphereGeometry args={[1, 10, 8]} /></mesh>; })}
    </group>
    {/* diya */}
    <mesh position={[0, 0.4, -3]} scale={[1, 0.4, 1]} material={toon('#C8901E')}><sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <sprite position={[0, 1.1, -3]} scale={[1.4 * flick, 2, 1]}><spriteMaterial map={glowTex()} color="#FFB040" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </>;
};

/* ---------------- Trikuta forest trail (chase scenes) ---------------- */
export const TrikutaForest: React.FC<{ f: number; time?: SkyTime; dense?: boolean }> = ({ f, time = 'day', dense = true }) => {
  const sp = useMemo(() => pineSpots(dense ? 130 : 70, 41, [-180, 180], [-40, 260]).filter(([x]) => Math.abs(x) > 14), [dense]);
  const night = time === 'night' || time === 'dusk';
  return <>
    <Clouds f={f} time={time} radius={700} height={260} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} material={toon(night ? '#2E3A26' : '#5E8A44')}><planeGeometry args={[6000, 6000]} /></mesh>
    <RidgesAround night={night} />
    {/* winding dirt path going up the hill */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 60]} material={toon(night ? '#4A3A2A' : '#A8865A')}><planeGeometry args={[9, 260]} /></mesh>
    <GreenPines spots={sp} />
    {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[(i % 2 ? 1 : -1) * (6 + hash(i) * 4), 0.6, -10 + i * 12]} scale={[1.6 + hash(i, 2), 1 + hash(i, 3), 1.4]} material={toon(night ? '#3A3632' : '#8E867A', { flat: true })}><dodecahedronGeometry args={[1, 0]} /></mesh>)}
  </>;
};

/* ---------------- Hansali village: Shridhar's hut + the bhandara ---------------- */
const Hut: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => <group position={at} scale={s} rotation={[0, rotY, 0]}>
  <mesh position={[0, 3, 0]} material={toon('#B8865A')} castShadow receiveShadow><boxGeometry args={[9, 6, 7]} /></mesh>
  <mesh position={[0, 8, 0]} rotation={[0, Math.PI / 4, 0]} material={toon('#C8A050', { flat: true })} castShadow><coneGeometry args={[7.2, 4.5, 4]} /></mesh>
  <mesh position={[0, 2.2, -3.55]} material={toon('#4A2E1A')}><boxGeometry args={[2.4, 4.2, 0.2]} /></mesh>
  <mesh position={[2.8, 3.6, -3.55]} material={toon('#2A1A10')}><boxGeometry args={[1.4, 1.4, 0.2]} /></mesh>
  <mesh position={[0, 0.05, -5]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#D8C49A')}><circleGeometry args={[3, 24]} /></mesh>
</group>;
const Leaf: React.FC<{ at: V3 }> = ({ at }) => <group position={at}><mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#3E8A3A')}><circleGeometry args={[0.9, 16]} /></mesh>
  {[[0.2, 0.1, '#F2C040'], [-0.3, 0, '#E8E0C8'], [0.1, -0.35, '#C8641A']].map(([x, z, c], i) => <mesh key={i} position={[x as number, 0.12, z as number]} scale={[0.28, 0.12, 0.28]} material={toon(c as string)}><sphereGeometry args={[1, 10, 8]} /></mesh>)}</group>;
export const Village: React.FC<{ f: number; bhandara?: boolean }> = ({ f, bhandara = true }) => {
  const sp = useMemo(() => pineSpots(60, 51, [-220, 220], [60, 300]), []);
  return <>
    <Clouds f={f} time="day" radius={800} height={300} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} material={toon('#8AA656')}><planeGeometry args={[6000, 6000]} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} material={toon('#C8A878')}><circleGeometry args={[40, 40]} /></mesh>
    <TrikutaHills k={0.7} /><RidgesAround />
    <GreenPines spots={sp} />
    <Hut at={[-18, 0, 16]} rotY={0.3} /><Hut at={[18, 0, 20]} rotY={-0.4} s={0.9} /><Hut at={[0, 0, 32]} s={1.1} />
    {bhandara && <>
      {/* big cooking pots on wood fires */}
      {[[-26, -2], [-30, 6]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><mesh position={[0, 2.2, 0]} scale={[2.6, 2, 2.6]} material={toon('#8A6A3A')}><sphereGeometry args={[1, 18, 12]} /></mesh>
        <mesh position={[0, 3.8, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon('#6A4A2A')}><torusGeometry args={[2.2, 0.25, 8, 20]} /></mesh>
        <sprite position={[0, 0.8, -1]} scale={[3, 3, 1]}><spriteMaterial map={glowTex()} color="#FF8A30" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite></group>)}
      {/* rows of leaf plates (pattal) on the ground */}
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 8 }, (_, i) => <Leaf key={r + '-' + i} at={[-14 + i * 4, 0.05, -6 + r * 7]} />))}
      {/* festoon of mango leaves (toran) */}
      {Array.from({ length: 18 }, (_, i) => <mesh key={'t' + i} position={[-16 + i * 1.9, 9 - Math.sin(i / 17 * Math.PI) * 2, 26]} scale={[0.4, 0.9, 0.1]} material={toon(i % 3 ? '#3E8A3A' : '#F28A1E')}><sphereGeometry args={[1, 8, 6]} /></mesh>)}
    </>}
  </>;
};

/* ---------------- holy cave mouth on Trikuta (confrontation) + cave interior (tapasya) ---------------- */
const lumpGeo = () => { const g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)); const k = 1 + (fbm(v.x * 2 + 5, v.y * 2 + v.z) - 0.5) * 0.55; p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; };
export const CaveMouth: React.FC<{ f: number; storm?: boolean }> = ({ f, storm = true }) => {
  const lump = useMemo(lumpGeo, []);
  const rock = useMemo(() => { const t = rockTex(); t.repeat.set(3, 3); return toon('#FFFFFF', { map: t, flat: true, key: 'cmr' }); }, []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} material={toon(storm ? '#3A3A30' : '#6E8A4E')}><planeGeometry args={[4000, 4000]} /></mesh>
    <RidgesAround night={storm} />
    {/* cliff with the cave opening */}
    <mesh geometry={lump} material={rock} position={[-14, 10, 16]} scale={[14, 14, 10]} />
    {/* right cliff = exact mirror of the left one */}
    <group scale={[-1, 1, 1]}><mesh geometry={lump} material={rock} position={[-14, 10, 16]} scale={[14, 14, 10]} /></group>
    <mesh geometry={lump} material={rock} position={[0, 22, 18]} scale={[20, 9, 10]} />
    {/* arched cave opening at ground level */}
    <mesh position={[0, 3.6, 10.6]} material={toon('#0A0806')}><boxGeometry args={[8, 7.2, 2]} /></mesh>
    <mesh position={[0, 7.2, 10.6]} rotation={[Math.PI / 2, 0, 0]} material={toon('#0A0806')}><cylinderGeometry args={[4, 4, 2, 28, 1, false, 0, Math.PI]} /></mesh>
    {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * i / 8; return <mesh key={'a' + i} position={[Math.cos(a) * 4.6, (i === 0 || i === 8 ? 1.2 : 7.2 + Math.sin(a) * 4.6), 9.6]} scale={[1.3, 1.1, 1]} material={rock}><dodecahedronGeometry args={[1, 0]} /></mesh>; })}
    {[2.4, 4.6].map((y) => [-1, 1].map((sd) => <mesh key={y + '' + sd} position={[sd * 4.7, y, 9.6]} scale={[1.2, 1.2, 1]} material={rock}><dodecahedronGeometry args={[1, 0]} /></mesh>))}
    <sprite position={[0, 4.6, 9.4]} scale={[10, 10, 1]}><spriteMaterial map={glowTex()} color="#FFB060" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[(hash(i) - 0.5) * 34, 0.6, -4 + hash(i, 2) * 10]} scale={[1.4 + hash(i, 3), 0.9, 1.2]} material={rock}><dodecahedronGeometry args={[1, 0]} /></mesh>)}
  </>;
};
export const CaveInside: React.FC<{ f: number }> = ({ f }) => {
  const lump = useMemo(lumpGeo, []);
  const rock = useMemo(() => { const t = rockTex(); t.repeat.set(4, 4); return toon('#FFFFFF', { map: t, flat: true, key: 'cir' }); }, []);
  const fl = 0.9 + Math.sin(f / 4) * 0.08;
  return <>
    <hemisphereLight args={['#FFE0B0', '#2A2018', 0.6]} /><pointLight position={[0, 8, -6]} intensity={70 * fl} distance={45} color="#FFC070" />
    <mesh geometry={lump} material={rock} position={[0, 6, 17]} scale={[18, 14, 6]} />
    <mesh geometry={lump} material={rock} position={[-12, 6, -2]} scale={[6, 12, 16]} />
    <mesh geometry={lump} material={rock} position={[12, 6, -2]} scale={[6, 12, 16]} />
    <mesh geometry={lump} material={rock} position={[0, 16, 0]} scale={[16, 5, 16]} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={toon('#4A3A30')}><circleGeometry args={[16, 30]} /></mesh>
    {[-3.2, 3.2].map((x) => <group key={x} position={[x, 0, -1]}><mesh position={[0, 0.25, 0]} scale={[0.6, 0.25, 0.6]} material={toon('#9A5A2A')}><sphereGeometry args={[1, 14, 8]} /></mesh>
      <mesh position={[0, 0.75 + Math.sin(f / 3 + x) * 0.04, 0]} scale={[0.13, 0.32, 0.13]} material={toon('#FFD060', { emissive: '#FFB030', ei: 1 })}><sphereGeometry args={[1, 10, 8]} /></mesh>
      <sprite position={[0, 0.8, 0]} scale={[3 * fl, 3 * fl, 1]}><spriteMaterial map={glowTex()} color="#FFB040" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite></group>)}
    <sprite position={[0, 6, 6]} scale={[16 * fl, 16 * fl, 1]}><spriteMaterial map={glowTex()} color="#FFD080" transparent opacity={0.45} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </>;
};
