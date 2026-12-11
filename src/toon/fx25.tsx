// Film-style action kit for the 3D toon reels (ported from the 2.5D test the user liked):
// textured cracked-earth ground, a 3D crowd that walks/runs to a point, flying weapon with light trail,
// impact dust + ground cracks, water burst, golden reveal burst, and a cinematic grade overlay.
import React, { useEffect, useMemo, useState } from 'react';
import { AbsoluteFill, delayRender, continueRender, staticFile } from 'remotion';
import * as THREE from 'three';
import { V3, glowTex, hash, lerp, toon } from './kit3d';
import { Character, Look, ArmPose, HandItem, Item } from './people';

/* ---------- textures from public/pp (crack.jpg, snow.jpg) ---------- */
const JC: Record<string, THREE.Texture> = {};
export const usePPTex = (names: string[] = ['crack', 'snow']) => {
  const [ok, set] = useState(names.every((n) => JC[n]));
  useEffect(() => {
    if (ok) return;
    const h = delayRender('pp textures'); const L = new THREE.TextureLoader();
    Promise.all(names.map((n) => new Promise<void>((res) => L.load(staticFile(`pp/${n}.jpg`), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; JC[n] = t; res(); }, undefined, () => res()))))
      .then(() => { set(true); continueRender(h); });
  }, [ok]); // eslint-disable-line
  return ok ? JC : null;
};
const rep = (t: THREE.Texture, k: number) => { const c = t.clone(); c.repeat.set(k, k); c.needsUpdate = true; return c; };

/** dry cracked earth (famine) — needs usePPTex() loaded */
export const CrackGround: React.FC<{ tex: Record<string, THREE.Texture>; size?: number; rep?: number; tint?: string }> = ({ tex, size = 3000, rep: k = 90, tint = '#FFFFFF' }) => {
  const m = useMemo(() => rep(tex.crack, k), [tex, k]);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><meshLambertMaterial map={m} color={tint} /></mesh>;
};
/** dead trees + dust haze dots for a famine landscape */
export const DeadTrees: React.FC<{ n?: number; r0?: number; r1?: number }> = ({ n = 14, r0 = 30, r1 = 160 }) => <>{Array.from({ length: n }).map((_, i) => {
  const a = hash(i, 5) * Math.PI * 2, r = lerp(r0, r1, hash(i, 6)), s = 0.8 + hash(i, 7) * 0.8;
  return <group key={i} position={[Math.sin(a) * r, 0, Math.cos(a) * r]} scale={s} rotation={[0, a, 0]}>
    <mesh position={[0, 4, 0]} material={toon('#4A3020')}><cylinderGeometry args={[0.3, 0.6, 8, 6]} /></mesh>
    {[-1, 1, 0.4].map((d, k) => <mesh key={k} position={[d * 1.2, 6.6 + k * 0.6, 0]} rotation={[0, k, d * -0.8]} material={toon('#4A3020')}><cylinderGeometry args={[0.12, 0.22, 3.6, 5]} /></mesh>)}
  </group>;
})}</>;

/* ---------- crowd of real 3D characters walking to a point ---------- */
export type Walker = { look: Look; from: V3; to: V3; sp: number; ph: number };
export const makeWalkers = (looks: Look[], n: number, seed: number, r0 = 50, r1 = 14, around: V3 = [0, 0, 0]): Walker[] => Array.from({ length: n }).map((_, i) => {
  const a = hash(i, seed) * Math.PI * 2, ra = r0 * (0.7 + hash(i, seed + 1) * 0.6), rb = r1 * (0.6 + hash(i, seed + 2) * 0.8);
  return { look: looks[i % looks.length], from: [around[0] + Math.sin(a) * ra, 0, around[2] + Math.cos(a) * ra], to: [around[0] + Math.sin(a) * rb, 0, around[2] + Math.cos(a) * rb], sp: 0.8 + hash(i, seed + 3) * 0.5, ph: hash(i, seed + 4) * 40 };
});
export const Crowd3D: React.FC<{ f: number; k: number; list: Walker[]; arms?: ArmPose[]; run?: number; face?: V3; expr?: any }> = ({ f, k, list, arms, run = 1, face, expr = 'sad' }) => <>{list.map((w, i) => {
  const kk = Math.min(1, k * w.sp), x = lerp(w.from[0], w.to[0], kk), z = lerp(w.from[2], w.to[2], kk);
  const moving = kk < 1;
  const dir = moving ? Math.atan2(w.to[0] - w.from[0], w.to[2] - w.from[2]) : face ? Math.atan2(face[0] - x, face[2] - z) : 0;
  return <Character key={i} look={w.look} f={f + w.ph} at={[x, 0, z]} rotY={dir + Math.PI} expr={expr} pose={{ arms: arms ?? [{ sx: 20, sz: 10, el: 40 }, { sx: -10, sz: 10, el: 40 }], walk: moving ? run : 0 }} />;
})}</>;

/* ---------- flying weapon with a light trail ---------- */
export const Trail: React.FC<{ pts: V3[]; color?: string; size?: number }> = ({ pts, color = '#FFE6A0', size = 6 }) => <>{pts.map((p, i) => <sprite key={i} position={p} scale={[size * (1 - i / pts.length * 0.7), size * (1 - i / pts.length * 0.7), 1]}><spriteMaterial map={glowTex()} color={color} transparent opacity={0.75 * (1 - i / pts.length)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>)}</>;
/** item flies head-first along dir (the item's +y = its tip) */
export const FlyingItem: React.FC<{ f: number; item: Item; p: V3; dir: V3; s?: number; glow?: string }> = ({ f, item, p, dir, s = 2, glow = '#FFD27A' }) => {
  const d = new THREE.Vector3(...dir).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const e = new THREE.Euler().setFromQuaternion(q);
  return <group position={p}><group rotation={[e.x, e.y, e.z]} scale={s}><HandItem item={item} f={f} /></group>
    <sprite scale={[s * 9, s * 9, 1]}><spriteMaterial map={glowTex()} color={glow} transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite></group>;
};

/* ---------- impact: dust ring + dark ground cracks ---------- */
export const ImpactDust: React.FC<{ f: number; at: V3; color?: string; n?: number }> = ({ f, at, color = '#C8956A', n = 26 }) => <group position={at}>{Array.from({ length: n }).map((_, i) => {
  const a = (i / n) * Math.PI * 2, r = 3 + f * (0.9 + hash(i) * 0.7), y = 1.5 + f * 0.22 * hash(i, 2), s = 5 + f * 0.4;
  return <sprite key={i} position={[Math.sin(a) * r, y, Math.cos(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color={color} transparent opacity={Math.max(0, 0.8 - f / 40)} depthWrite={false} /></sprite>;
})}</group>;
export const GroundCracks: React.FC<{ f: number; at: V3; len?: number }> = ({ f, at, len = 26 }) => {
  const k = Math.min(1, f / 10);
  return <group position={[at[0], 0.06, at[2]]}>{Array.from({ length: 9 }).map((_, i) => {
    const a = (i / 9) * Math.PI * 2 + hash(i) * 0.4, L = len * (0.5 + hash(i, 3) * 0.6) * k;
    return <mesh key={i} rotation={[-Math.PI / 2, 0, -a]} position={[Math.sin(a) * L / 2, 0, Math.cos(a) * L / 2]}><planeGeometry args={[0.7 - (i % 3) * 0.15, L]} /><meshBasicMaterial color="#2A140A" /></mesh>;
  })}<mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[3.5 * k, 20]} /><meshBasicMaterial color="#1A0C06" /></mesh></group>;
};

/* ---------- water burst (foam top, falling arcs, spreading pool) ---------- */
export const WaterBurst: React.FC<{ f: number; at: V3; h?: number }> = ({ f, at, h = 46 }) => {
  const k = Math.min(1, f / 16), H = h * (1 - Math.pow(1 - k, 3)), pond = Math.min(1, f / 70) * 34;
  return <group position={at}>
    <mesh position={[0, H / 2, 0]}><cylinderGeometry args={[2.6, 5.5, Math.max(0.1, H), 20, 1, true]} /><meshToonMaterial color="#7FC4F2" transparent opacity={0.85} side={THREE.DoubleSide} emissive="#3A8AD0" emissiveIntensity={0.25} /></mesh>
    {Array.from({ length: 10 }).map((_, i) => <mesh key={'st' + i} position={[Math.sin(i * 0.63) * 2.2, H / 2, Math.cos(i * 0.63) * 2.2]} scale={[0.25, H / 2 + Math.sin(f / 3 + i) * 0.5, 0.25]}><cylinderGeometry args={[1, 1, 2, 5]} /><meshBasicMaterial color="#EAF8FF" transparent opacity={0.7} /></mesh>)}
    {Array.from({ length: 16 }).map((_, i) => <sprite key={'fm' + i} position={[Math.sin(i * 0.4 + f * 0.05) * 3.5, H + Math.sin(f / 4 + i) * 1.2, Math.cos(i * 0.4 + f * 0.05) * 3.5]} scale={[6, 6, 1]}><spriteMaterial map={glowTex()} color="#FFFFFF" transparent opacity={0.9} depthWrite={false} /></sprite>)}
    {Array.from({ length: 70 }).map((_, i) => {
      const life = 36, tt = ((f + (i * 3) % life) % life) / life, a = hash(i) * Math.PI * 2, v = 10 + hash(i, 1) * 16;
      const x = Math.sin(a) * v * tt, z = Math.cos(a) * v * tt, y = H * 0.95 + 28 * tt - 56 * tt * tt;
      return f > 5 && y > 0 ? <sprite key={i} position={[x, y, z]} scale={[1.7, 1.7, 1]}><spriteMaterial map={glowTex()} color="#DFF2FF" transparent opacity={0.85 * (1 - tt)} depthWrite={false} /></sprite> : null;
    })}
    <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[Math.max(0.1, pond), 48]} /><meshToonMaterial color="#5AA8E6" /></mesh>
    {[0.5, 0.75, 0.95].map((r, i) => <mesh key={'rp' + i} position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[Math.max(0.05, pond * r - 0.4), Math.max(0.1, pond * r), 48]} /><meshBasicMaterial color="#EAF8FF" transparent opacity={0.7} /></mesh>)}
  </group>;
};

/* ---------- golden reveal burst (for "वो कोई और नहीं, खुद माता पार्वती थीं!") ---------- */
export const RevealBurst: React.FC<{ f: number; at: V3; color?: string }> = ({ f, at, color = '#FFD46A' }) => {
  const k = Math.min(1, f / 14);
  return <group position={at}>
    <sprite scale={[40 * k + 4, 40 * k + 4, 1]}><spriteMaterial map={glowTex()} color={color} transparent opacity={0.6 * (1 - Math.max(0, (f - 10) / 24))} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    {Array.from({ length: 30 }).map((_, i) => { const a = hash(i) * Math.PI * 2, b = hash(i, 2) * Math.PI - Math.PI / 2, r = f * (0.5 + hash(i, 3) * 0.6);
      return <sprite key={i} position={[Math.cos(b) * Math.sin(a) * r, Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r]} scale={[1.2, 1.2, 1]}><spriteMaterial map={glowTex()} color="#FFF2C0" transparent opacity={Math.max(0, 1 - f / 40)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>; })}
  </group>;
};

/** cinematic grade on top of a scene: warm/cool tint, soft film grain, letterbox-free vignette (HTML overlay) */
export const FilmGrade: React.FC<{ f: number; tint?: string; amount?: number }> = ({ f, tint = 'rgba(255,190,120,0.06)', amount = 0.05 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill style={{ background: tint, mixBlendMode: 'soft-light' }} />
    <AbsoluteFill style={{ opacity: amount, backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${f % 8}'/></filter><rect width='256' height='256' filter='url(%23n)'/></svg>")`, mixBlendMode: 'overlay' }} />
  </AbsoluteFill>
);
