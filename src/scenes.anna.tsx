// महादेव भूखे हैं — Annapurna (Linga Purana + Kashi tradition), 3D toon reel, 91.85 s. Medium/medium-wide framing (rule 56),
// film-style animation from the 2.5D test (fx25), Puran-Paper tiles + karaoke from Overlay.
import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { Scene3D, CamRig, V3, camSkyDive, ease, lerp, hash, glowTex, toon, canvasTex } from './toon/kit3d';
import { Character, SHIVA, PARVATI, ANNAPURNA, INDRA, DEVA, RISHI, ArmPose, TRI_HOLD } from './toon/people';
import { MAN, WOMAN } from './toon/shani-sets';
import { SKY, SKY_FOG, Clouds } from './toon/sky';
import { StormSky, Lightning } from './toon/storm';
import { shake, addV, Embers } from './toon/fx';
import { DeadTrees, makeWalkers, Crowd3D, RevealBurst, FilmGrade } from './toon/fx25';
import { Kailash } from './scenes.shiva-sheet';
import { Simhasan } from './scenes.shivparvati-throne';
import { Diya } from './toon/kedar';
import { mouth } from './kit';
import { TOTAL } from './data';

const FPS = 30;
type SP = { t0: number; dur: number };
type Shot = { pos: V3; look: V3; fov?: number };
const lerpV = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const sh = (f: number, d: number, a: Shot, b: Shot): Shot => { const t = ease(Math.min(1, f / d)); return { pos: lerpV(a.pos, b.pos, t), look: lerpV(a.look, b.look, t), fov: lerp(a.fov ?? 44, b.fov ?? 44, t) }; };
const shk = (s: Shot, f: number, at: number, amp = 0.6): Shot => ({ ...s, pos: addV(s.pos, shake(f, at, amp)) });
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/* ---------- skies, fogs, lights ---------- */
const DUSTY = 'linear-gradient(#A8683A 0%,#D09A68 45%,#F0CE9E 100%)', DUSTY_FOG: [string, number, number] = ['#E8C090', 220, 1500];
const GOLDEN = 'linear-gradient(#3A1A08 0%,#9A521A 50%,#F2C060 100%)', GOLDEN_FOG: [string, number, number] = ['#A86A2A', 70, 420];
const SKY_K = 'linear-gradient(#4A5260 0%,#7A8494 40%,#C8CED8 100%)', FOG_K: [string, number, number] = ['#C8CED8', 900, 4200];
const COSMIC = 'linear-gradient(#05030E 0%,#1A0E3A 40%,#3A1E5A 70%,#8A4A7A 100%)';
const L_DUST = <><hemisphereLight args={['#FFE2C0', '#5A3A20', 1.0]} /><directionalLight position={[-60, 50, -40]} intensity={2.4} color="#FFD2A0" castShadow /><directionalLight position={[50, 30, 70]} intensity={1.6} color="#FFE8C8" /><ambientLight intensity={0.25} /></>;
const L_GOLD = <><hemisphereLight args={['#FFD8A0', '#4A2410', 1.0]} /><directionalLight position={[-20, 30, -30]} intensity={2.2} color="#FFC870" /><directionalLight position={[10, 20, 40]} intensity={2.4} color="#FFE6A0" /><ambientLight intensity={0.3} /></>;
const L_K = <><hemisphereLight args={['#FFFFFF', '#6A5A70', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.3} color="#FFF8F0" /><directionalLight position={[40, 30, 60]} intensity={1.2} color="#BFD4FF" /><ambientLight intensity={0.4} /></>;
const L_DAY = <><hemisphereLight args={['#DCE6FF', '#5A4A3A', 1.1]} /><directionalLight position={[-50, 70, -70]} intensity={2.5} color="#FFF0DC" castShadow /><directionalLight position={[40, 30, 60]} intensity={1.2} color="#BFD4FF" /><ambientLight intensity={0.28} /></>;
const L_DUSK = <><hemisphereLight args={['#FFC8A0', '#3A2A30', 0.95]} /><directionalLight position={[-60, 30, -40]} intensity={1.9} color="#FFB070" /><directionalLight position={[40, 30, 60]} intensity={1.0} color="#8A9AFF" /><ambientLight intensity={0.3} /></>;
const L_STORM = <><hemisphereLight args={['#B8C4E8', '#1A1C2A', 0.9]} /><directionalLight position={[-40, 60, -60]} intensity={1.7} color="#C8D6FF" /><directionalLight position={[30, 20, 60]} intensity={0.8} color="#8A9AD0" /><ambientLight intensity={0.3} /></>;
const Snowfall: React.FC<{ f: number }> = ({ f }) => <>{Array.from({ length: 140 }).map((_, i) => { const y = 30 - ((f * (0.25 + hash(i, 3) * 0.2) + hash(i, 4) * 30) % 30); return <mesh key={i} position={[(hash(i, 1) - 0.5) * 50 + Math.sin(f / 20 + i) * 1.5 - y * 0.4, y, (hash(i, 2) - 0.5) * 40]}><sphereGeometry args={[0.09, 5, 4]} /><meshBasicMaterial color="#F2F6FF" /></mesh>; })}</>;

/* ---------- poses ---------- */
const DOWN: ArmPose = { sx: 8, sz: 12, el: 14 };
const BOWL: ArmPose = { sx: 48, sz: -4, sy: 0, el: 62, item: 'bhiksha' };
const BOWL_LOW: ArmPose = { sx: 22, sz: 4, el: 50, item: 'bhiksha' };
const BLESS: ArmPose = { sx: 30, sz: 25, sy: -30, el: 110 };
const POT: ArmPose = { sx: 26, sz: 18, el: 78, item: 'annapot' };
const LADLE: ArmPose = { sx: 40, sz: 16, sy: -10, el: 84, item: 'ladle' };
const SERVE = (k: number): ArmPose => ({ sx: lerp(40, 58, k), sz: lerp(16, -6, k), sy: lerp(-10, 8, k), el: lerp(84, 44, k), item: 'ladle' });
const PRAY: ArmPose = { sx: 35, sz: -16, sy: 25, el: 100 };
const TALK: ArmPose = { sx: 40, sz: 30, sy: -20, el: 70 };
const HURT: ArmPose = { sx: 30, sz: 10, sy: 30, el: 120 };
const RUN: ArmPose[] = [{ sx: 40, sz: 10, el: 60 }, { sx: -30, sz: 10, el: 60 }];

/* ---------- sets ---------- */
export const VILLAGERS = [MAN('#8A6A4A'), WOMAN('#8A3A2A', '#6A5A3A'), MAN('#6A5A4A', '#B87A50', false), WOMAN('#5A6A3A', '#8A6A2A'), MAN('#7A4A3A'), WOMAN('#6A3A5A', '#8A6A3A')];
/** procedural sun-baked cracked clay: polygon plates with deep dark cracks + pale lifted edges */
const crackTex = () => canvasTex('annaCrack', 1024, (g, S) => {
  g.fillStyle = '#B98A5C'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) { const x = hash(i, 1) * S, y = hash(i, 2) * S; g.fillStyle = hash(i, 3) > 0.5 ? 'rgba(90,55,25,0.10)' : 'rgba(240,210,160,0.10)'; g.fillRect(x, y, 3 + hash(i, 4) * 6, 3 + hash(i, 5) * 6); }
  const P: [number, number][] = []; for (let i = 0; i < 70; i++) P.push([hash(i, 11) * S, hash(i, 12) * S]);
  const id = g.getImageData(0, 0, S, S); const D = id.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let a = 1e9, b = 1e9, ai = 0;
    for (let k = 0; k < P.length; k++) { let dx = Math.abs(x - P[k][0]), dy = Math.abs(y - P[k][1]); dx = Math.min(dx, S - dx); dy = Math.min(dy, S - dy); const d = dx * dx + dy * dy; if (d < a) { b = a; a = d; ai = k; } else if (d < b) b = d; }
    const e = Math.sqrt(b) - Math.sqrt(a), o = (y * S + x) * 4, sh = 0.88 + hash(ai, 7) * 0.2;
    if (e < 3.2) { D[o] = 52; D[o + 1] = 30; D[o + 2] = 14; } else if (e < 6) { D[o] *= 1.12; D[o + 1] *= 1.1; D[o + 2] *= 1.05; } else { D[o] *= sh; D[o + 1] *= sh; D[o + 2] *= sh; } }
  g.putImageData(id, 0, 0);
});
export const CrackClay: React.FC<{ rep?: number }> = ({ rep = 70 }) => { const t = crackTex(); const m = useMemo(() => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rep, rep); c.anisotropy = 8; c.colorSpace = THREE.SRGBColorSpace; c.needsUpdate = true; return c; }, [t, rep]);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[3000, 3000]} /><meshLambertMaterial map={m} /></mesh>; };
export const Bones: React.FC<{ at: V3; rot?: number }> = ({ at, rot = 0 }) => <group position={at} rotation={[0, rot, 0]}>
  <mesh position={[0, 0.5, 0]} scale={[1.1, 0.8, 1.6]} material={toon('#EDE4CF')}><sphereGeometry args={[1, 12, 8]} /></mesh>
  {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.9, 1.1, -0.6]} rotation={[0.5, 0, sd * 0.9]} material={toon('#EDE4CF')}><coneGeometry args={[0.18, 1.8, 6]} /></mesh>)}
  {Array.from({ length: 6 }).map((_, i) => <mesh key={i} position={[0, 0.5, 2 + i * 0.55]} rotation={[0, 0, Math.PI / 2]} material={toon('#E2D8C0')}><torusGeometry args={[0.9, 0.09, 5, 12, Math.PI]} /></mesh>)}
</group>;
export const DustHaze: React.FC<{ f: number; n?: number; r?: number }> = ({ f, n = 26, r = 80 }) => <>{Array.from({ length: n }).map((_, i) => { const x = (hash(i, 21) - 0.5) * r * 2 + ((f * 0.25 + i * 13) % 40) - 20, z = (hash(i, 22) - 0.2) * r * 2;
  return <sprite key={i} position={[x, 1.5 + hash(i, 23) * 4, z]} scale={[18, 6, 1]}><spriteMaterial map={glowTex()} color="#E8C8A0" transparent opacity={0.28} depthWrite={false} /></sprite>; })}</>;
/** starving villagers: sitting hunched with empty bowls, one lying on the ground, one mother holding her head */
const Starving: React.FC<{ f: number; at?: V3; rot?: number }> = ({ f, at = [0, 0, 0], rot = 0 }) => <group position={at} rotation={[0, rot, 0]}>
  <Character look={VILLAGERS[0]} f={f} at={[-4, 0, 0]} rotY={0.3} expr="anguish" pose={{ sit: 1, arms: [BOWL_LOW, DOWN], headTilt: 0.35 }} />
  <Character look={VILLAGERS[1]} f={f + 9} at={[0, 0, 2]} expr="sad" pose={{ sit: 1, arms: [HURT, DOWN], headTilt: 0.3 }} />
  <Character look={VILLAGERS[2]} f={f + 17} at={[4, 0, 0]} rotY={-0.3} expr="anguish" pose={{ sit: 1, arms: [BOWL, DOWN], headTilt: 0.2 }} />
  <group position={[1, 0.9, -4]} rotation={[0, 0.4, Math.PI / 2]}><Character look={VILLAGERS[4]} f={0} expr="sad" pose={{ arms: [DOWN, DOWN] }} /></group>
</group>;
const Famine: React.FC<{ f: number; trees?: number; people?: boolean }> = ({ f, trees = 16, people }) => <><CrackClay /><DeadTrees n={trees} r0={22} r1={140} /><Bones at={[-16, 0, 18]} rot={0.6} /><Bones at={[22, 0, 40]} rot={-1} /><DustHaze f={f} />{people && <Starving f={f} at={[0, 0, 16]} />}</>;
const Kitchen: React.FC<{ f: number; queue?: boolean }> = ({ f, queue }) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[400, 400]} /><meshToonMaterial color="#B8885A" /></mesh>
  <mesh position={[0, 14, 26]}><boxGeometry args={[90, 28, 2]} /><meshToonMaterial color="#D8B888" /></mesh>
  {[-30, -10, 10, 30].map((x, i) => <mesh key={'ar' + i} position={[x, 9, 25]}><boxGeometry args={[7, 12, 0.6]} /><meshToonMaterial color="#8A5A2A" /></mesh>)}
  {[-18, 18].map((x, i) => <group key={i} position={[x, 0, 14]}>
    <mesh position={[0, 1, 0]}><cylinderGeometry args={[3.4, 3.8, 2, 10]} /><meshToonMaterial color="#6A3418" /></mesh>
    <mesh position={[0, 3.2, 0]}><sphereGeometry args={[3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshToonMaterial color="#B07A1A" /></mesh>
    <mesh position={[0, 0.9, -3.6]}><coneGeometry args={[1.1, 2.2 + Math.sin(f / 3 + i) * 0.3, 6]} /><meshToonMaterial color="#FF8A1A" emissive="#FF6A00" emissiveIntensity={0.9} /></mesh>
    {[0, 1, 2, 3].map((k) => { const u = (f * 0.09 + k * 1.3) % 6; return <mesh key={k} position={[Math.sin(f / 12 + k * 2) * 0.8, 6 + u, 0]}><sphereGeometry args={[0.9 + u * 0.25, 10, 8]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.55 - u * 0.08} /></mesh>; })}
  </group>)}
  {queue && [[-9, -10], [-12, -15], [-15, -20], [9, -10], [12, -15], [15, -20]].map(([x, z], i) => <Character key={'q' + i} look={VILLAGERS[i]} f={f + i * 11} at={[x, 0, z]} rotY={Math.atan2(-x, -z) + Math.PI} expr="sad" pose={{ arms: [BOWL_LOW, DOWN] }} />)}
  <Embers f={f} r={20} h={16} n={16} />
</>;
/** Kashi on the Ganga, built like the real ghats: a wide river, long stone ghat steps, dense 3-6 storey havelis with
 *  jharokha balconies and arched windows, chhatri pavilions on the roofs, tiered nagara shikharas with saffron flags,
 *  straw parasols and pilgrims on the steps, wooden boats on the water, birds over the river. */
const SAND = ['#E6C79A', '#D9AF7E', '#EED6AE', '#C99766', '#E2BC8C', '#D4A274', '#F0DCB8'];
const Shikhara: React.FC<{ at: V3; s?: number; c?: string }> = ({ at, s = 1, c = '#E8D2A8' }) => <group position={at} scale={s}>
  <mesh position={[0, 2, 0]} material={toon(c)}><boxGeometry args={[9, 4, 9]} /></mesh>
  {Array.from({ length: 9 }).map((_, k) => { const r = 4.4 * (1 - k / 10.5); return <mesh key={k} position={[0, 4.6 + k * 1.55, 0]} material={toon(k % 2 ? c : '#D6BA8A')}><cylinderGeometry args={[r * 0.93, r, 1.5, 8]} /></mesh>; })}
  {[-1, 1].map((d) => [-1, 1].map((e) => <mesh key={d + '' + e} position={[d * 3.6, 7, e * 3.6]} material={toon('#DCC296')}><coneGeometry args={[1.6, 6, 8]} /></mesh>))}
  <mesh position={[0, 19, 0]} scale={[1.3, 0.55, 1.3]} material={toon('#D6BA8A')}><sphereGeometry args={[1, 14, 8]} /></mesh>
  <mesh position={[0, 20.4, 0]} material={toon('#F2C040', { emissive: '#A07010', ei: 0.3 })}><coneGeometry args={[0.5, 2, 10]} /></mesh>
  <mesh position={[0, 22, 0]} material={toon('#5A4030')}><cylinderGeometry args={[0.06, 0.06, 4, 5]} /></mesh>
</group>;
const Haveli: React.FC<{ at: V3; w: number; fl: number; c: string; i: number; dusk?: boolean }> = ({ at, w, fl, c, i, dusk }) => { const H = fl * 3.4, win = Math.max(2, Math.floor(w / 3.2));
  return <group position={at}>
    <mesh position={[0, H / 2, 0]} material={toon(c)}><boxGeometry args={[w, H, 9]} /></mesh>
    {Array.from({ length: fl }).map((_, r) => <group key={r}>
      <mesh position={[0, r * 3.4 + 0.1, -4.6]} material={toon('#B8865A')}><boxGeometry args={[w + 0.3, 0.25, 0.5]} /></mesh>
      {Array.from({ length: win }).map((_, k) => { const x = -w / 2 + (k + 0.5) * w / win; return <group key={k} position={[x, r * 3.4 + 1.7, -4.52]}>
        <mesh material={toon(dusk && hash(i, r, k) > 0.45 ? '#FFC458' : '#4A2C18', dusk ? { emissive: hash(i, r, k) > 0.45 ? '#FF9A20' : '#000000', ei: 0.8 } : undefined)}><boxGeometry args={[1.1, 1.7, 0.1]} /></mesh>
        <mesh position={[0, 0.85, 0]} rotation={[0, 0, 0]} material={toon(dusk && hash(i, r, k) > 0.45 ? '#FFC458' : '#4A2C18')}><cylinderGeometry args={[0.55, 0.55, 0.1, 10, 1, false, 0, Math.PI]} /></mesh>
        {(r + k + i) % 4 === 1 && r > 0 && <group position={[0, -0.6, -0.6]}><mesh material={toon('#C08A52')}><boxGeometry args={[2.4, 0.25, 1.2]} /></mesh><mesh position={[0, 1.6, 0]} material={toon('#A8743E')}><boxGeometry args={[2.6, 0.2, 1.4]} /></mesh>{[-1, 1].map((d) => <mesh key={d} position={[d * 1.1, 0.8, -0.5]} material={toon('#A8743E')}><boxGeometry args={[0.15, 1.6, 0.15]} /></mesh>)}</group>}
      </group>; })}
    </group>)}
    {i % 3 === 0 && <group position={[w / 4, H, 0]}>{[-1, 1].map((d) => [-1, 1].map((e) => <mesh key={d + '' + e} position={[d * 1.2, 1.1, e * 1.2]} material={toon('#E8D2A8')}><boxGeometry args={[0.25, 2.2, 0.25]} /></mesh>))}<mesh position={[0, 2.5, 0]} scale={[1.8, 1.2, 1.8]} material={toon('#E2C89A')}><sphereGeometry args={[1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh></group>}
    {i % 5 === 2 && <mesh position={[-w / 4, H + 2.5, 0]} rotation={[0, 0, 0]} material={toon('#E86A1E')}><planeGeometry args={[2.6, 1.4]} /></mesh>}
  </group>; };
const Kashi: React.FC<{ f: number; dusk?: boolean; smoke?: boolean }> = ({ f, dusk, smoke = true }) => {
  const H = useMemo(() => Array.from({ length: 34 }).map((_, i) => ({ x: -150 + i * 9 + hash(i) * 2, w: 7.5 + hash(i, 3) * 3, fl: 3 + Math.floor(hash(i, 2) * 4), c: SAND[i % SAND.length], z: 33 + (i % 2) * 3 + hash(i, 9) * 2 })), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, -90]}><planeGeometry args={[1400, 220]} /><meshToonMaterial color={dusk ? '#3E4E7A' : '#6E9AB4'} emissive={dusk ? '#2A2040' : '#1A3A50'} emissiveIntensity={0.25} /></mesh>
    {Array.from({ length: 60 }).map((_, i) => <mesh key={'w' + i} position={[((i * 47) % 360) - 180 + ((f * 0.25) % 24), 0, -8 - ((i * 31) % 150)]} scale={[3 + (i % 4), 0.02, 0.12]}><boxGeometry /><meshBasicMaterial color={dusk ? '#FFC870' : '#E6F2F8'} transparent opacity={0.7} /></mesh>)}
    {Array.from({ length: 12 }).map((_, i) => <mesh key={'st' + i} position={[0, i * 0.7, 2 + i * 1.9]}><boxGeometry args={[340, 0.7, 1.9]} /><meshToonMaterial color={i % 2 ? '#C9B08E' : '#D8C2A0'} /></mesh>)}
    {[-120, -70, -20, 40, 95].map((x, i) => <mesh key={'pl' + i} position={[x, 5, 12]}><boxGeometry args={[16, 10, 18]} /><meshToonMaterial color="#CDB28C" /></mesh>)}
    {H.map((b, i) => <Haveli key={i} at={[b.x, 8.4, b.z]} w={b.w} fl={b.fl} c={b.c} i={i} dusk={dusk} />)}
    <Shikhara at={[-62, 8.4, 48]} s={1.3} /><Shikhara at={[8, 8.4, 52]} s={1.7} c="#EEDAB2" /><Shikhara at={[74, 8.4, 46]} s={1.2} /><Shikhara at={[128, 8.4, 50]} s={1.0} />
    {Array.from({ length: 16 }).map((_, i) => { const x = -140 + i * 18 + hash(i) * 6, y = 0.7 * (2 + (i % 5)) + 0.4, z = 2 + (2 + (i % 5)) * 1.9;
      return <group key={'u' + i} position={[x, y, z]}><mesh position={[0, 2.2, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.08, 0.08, 4.4, 5]} /></mesh><mesh position={[0, 4.4, 0]} material={toon('#D8B070')}><coneGeometry args={[2.6, 1.1, 12]} /></mesh></group>; })}
    {Array.from({ length: 40 }).map((_, i) => { const st = 1 + (i % 9), x = -150 + hash(i, 31) * 300, c = ['#E8601E', '#F2C040', '#F4F0E6', '#C8202A', '#3A6AB0'][i % 5];
      return <group key={'p' + i} position={[x + Math.sin(f / 60 + i) * 0.6, st * 0.7 + 0.35, 2 + st * 1.9]}><mesh position={[0, 0.9, 0]} material={toon(c)}><cylinderGeometry args={[0.28, 0.42, 1.8, 6]} /></mesh><mesh position={[0, 2.05, 0]} material={toon('#B07850')}><sphereGeometry args={[0.3, 8, 6]} /></mesh></group>; })}
    {[[-60, -28], [10, -55], [70, -22], [-110, -70], [120, -60]].map(([x, z], i) => <group key={'b' + i} position={[x + Math.sin(f / 50 + i) * 4, 0.3, z]} rotation={[0, 0.3 * i, 0]}>
      <mesh scale={[7, 1.1, 1.8]} material={toon('#5A3418')}><sphereGeometry args={[1, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh>
      <mesh position={[0, 0.2, 0]} scale={[6.6, 0.2, 1.5]} material={toon('#8A5A2E')}><boxGeometry /></mesh>
      {[-2, 2].map((x2) => <group key={x2} position={[x2, 0.5, 0]}><mesh position={[0, 0.8, 0]} material={toon('#F4F0E6')}><cylinderGeometry args={[0.3, 0.4, 1.6, 6]} /></mesh><mesh position={[0, 1.9, 0]} material={toon('#9A6A44')}><sphereGeometry args={[0.32, 8, 6]} /></mesh></group>)}
    </group>)}
    {Array.from({ length: 10 }).map((_, i) => { const t = (f * 0.4 + i * 30) % 300; return <mesh key={'bd' + i} position={[-150 + t + hash(i) * 30, 30 + hash(i, 2) * 20 + Math.sin(f / 6 + i) * 0.6, -20 - hash(i, 3) * 40]} rotation={[0, 0, Math.sin(f / 3 + i) * 0.5]} scale={[1.4, 0.12, 0.3]}><boxGeometry /><meshBasicMaterial color="#2A2420" /></mesh>; })}
    {smoke && Array.from({ length: 12 }).map((_, i) => { const u = ((f * 0.4 + i * 7) % 84); return <sprite key={'sm' + i} position={[8 + Math.sin(i + f / 30) * 3 + u * 0.15, 26 + u, 40]} scale={[8 + u * 0.35, 8 + u * 0.35, 1]}><spriteMaterial map={glowTex()} color="#F4F0EA" transparent opacity={0.75 - u / 115} depthWrite={false} /></sprite>; })}
    {dusk && Array.from({ length: 60 }).map((_, i) => <Diya key={'d' + i} at={[-150 + i * 5, 8.6, 1.4]} f={f + i} s={0.8} />)}
  </>;
};
/** Annapurna Mandir: gate arch, courtyard with lamp rows, the golden murti on a throne inside, Diwali lights */
const Mandir: React.FC<{ f: number; murti?: boolean }> = ({ f, murti = true }) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[600, 600]} /><meshToonMaterial color="#C8A882" /></mesh>
  <mesh position={[0, 15, 22]}><boxGeometry args={[60, 30, 3]} /><meshToonMaterial color="#F0DEB8" /></mesh>
  <mesh position={[0, 11, 20.4]}><boxGeometry args={[14, 22, 0.4]} /><meshToonMaterial color="#3A1808" /></mesh>
  <mesh position={[0, 22, 20.2]} rotation={[0, 0, 0]}><torusGeometry args={[7, 0.8, 8, 24, Math.PI]} /><meshToonMaterial color="#E8B030" /></mesh>
  {[-1, 1].map((d) => <group key={d}><mesh position={[d * 22, 34, 22]}><coneGeometry args={[6, 18, 8]} /><meshToonMaterial color="#F0DEB8" /></mesh><mesh position={[d * 22, 44, 22]}><sphereGeometry args={[1.2, 12, 8]} /><meshToonMaterial color="#F2C040" /></mesh></group>)}
  <mesh position={[0, 44, 24]}><coneGeometry args={[11, 30, 8]} /><meshToonMaterial color="#F2E2C0" /></mesh>
  <mesh position={[0, 61, 24]}><sphereGeometry args={[2, 16, 10]} /><meshToonMaterial color="#F2C040" emissive="#C08010" emissiveIntensity={0.3} /></mesh>
  {Array.from({ length: 16 }).map((_, i) => <Diya key={i} at={[-24 + i * 3.2, 0.2, 8]} f={f + i} s={1.1} />)}
  {Array.from({ length: 24 }).map((_, i) => <mesh key={'l' + i} position={[-29 + i * 2.5, 29.5 + Math.sin(i) * 0.4, 20.2]}><sphereGeometry args={[0.45, 8, 6]} /><meshBasicMaterial color={['#FFD060', '#FF8A3A', '#FFFFFF'][i % 3]} /></mesh>)}
  {murti && <group position={[0, 0, 18]} scale={0.55}><Character look={{ ...ANNAPURNA(), skin: '#F2C040', skinD: '#C8901A' }} f={f} at={[0, 2, 0]} expr="smile" pose={{ arms: [LADLE, POT], bench: 'devi', benchH: 0 }} /></group>}
</>;
/** golden thali with fruits that turn into rising sparkles (maya) */
const Thali: React.FC<{ f: number; at: V3; vanish: number }> = ({ f, at, vanish }) => <group position={at}>
  <mesh><cylinderGeometry args={[2.4, 2.2, 0.3, 28]} /><meshToonMaterial color="#E9A92E" /></mesh>
  {Array.from({ length: 9 }).map((_, i) => { const a = i * 0.7, r = 0.6 + (i % 3) * 0.55; return vanish < 1 ? <mesh key={i} position={[Math.sin(a) * r, 0.45 + vanish * 2, Math.cos(a) * r]} scale={1 - vanish}><sphereGeometry args={[0.38, 12, 8]} /><meshToonMaterial color={['#E8401E', '#F2C020', '#7AB040', '#F08A2A'][i % 4]} /></mesh> : null; })}
  {vanish > 0 && Array.from({ length: 30 }).map((_, i) => <sprite key={'s' + i} position={[Math.sin(i * 2.1) * (1 + vanish * 2), 0.6 + vanish * 6 * hash(i), Math.cos(i * 2.1) * (1 + vanish * 2)]} scale={[0.8, 0.8, 1]}><spriteMaterial map={glowTex()} color="#FFE8A0" transparent opacity={Math.max(0, 1 - vanish)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>)}
</group>;
const CloudFloor: React.FC<{ f: number }> = ({ f }) => <><mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[6000, 6000]} /><meshToonMaterial color="#F4F6FA" /></mesh><Clouds f={f} time="day" radius={260} height={22} /></>;
const Stars: React.FC = () => <>{Array.from({ length: 160 }).map((_, i) => { const a = hash(i) * Math.PI * 2, b = hash(i, 2) * 1.2 + 0.1, r = 600; return <sprite key={i} position={[Math.cos(b) * Math.sin(a) * r, Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r]} scale={[3 + hash(i, 3) * 4, 3 + hash(i, 3) * 4, 1]}><spriteMaterial map={glowTex()} color="#FFFFFF" transparent opacity={0.8} depthWrite={false} /></sprite>; })}</>;

/* ---------- scene factory ---------- */
type Body = (f: number, d: number, t: number) => { cam: Shot; body: React.ReactNode; sky?: string; fog?: [string, number, number]; light?: React.ReactNode; post?: React.ReactNode };
const SC = (fn: Body): React.FC<SP> => ({ t0, dur }) => {
  const f = useCurrentFrame(), t = t0 + f / FPS, d = Math.max(1, Math.round(dur));
  const r = fn(f, d, t);
  return <AbsoluteFill><Scene3D fadeIn={0} sky={r.sky ?? DUSTY} fog={r.fog ?? DUSTY_FOG}><CamRig shot={r.cam} float={1.2} />{r.light ?? L_DUST}{r.body}</Scene3D>{r.post}<FilmGrade f={f} /></AbsoluteFill>;
};
const Flash: React.FC<{ f: number; a: number; b: number; c?: string }> = ({ f, a, b, c = '#FFF6E0' }) => <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : 1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2)), pointerEvents: 'none' }} />;
const Pill: React.FC<{ text: string; f: number; at?: number }> = ({ text, f, at = 4 }) => { const k = interpolate(f, [at, at + 8], [0, 1], cl);
  return <div style={{ position: 'absolute', left: 44, top: 520 - (1 - k) * 20, opacity: k, padding: '6px 22px 4px', borderRadius: 30, background: '#FBF7EE', border: '4px solid #4A2C12', fontFamily: 'HindD', fontWeight: 700, fontSize: 30, color: '#2A1608' }}><span style={{ color: '#C8202A' }}>● </span>{text}</div>; };

/* ================= SCENES ================= */
// 1 · "भिक्षां देहि।" hungry Mahadev, medium shot, empty bowl, famine
const S1 = SC((f, d, t) => ({ cam: shk(sh(f, d, { pos: [3, 10, -25], look: [0.3, 9.4, 0], fov: 42 }, { pos: [2, 10, -22], look: [0.3, 9.6, 0], fov: 42 }), f, 2, 0.3),
  body: <><Famine f={f} people /><Character look={SHIVA} f={f} expr="anguish" talk={mouth('shiva', t)} pose={{ arms: [DOWN, BOWL], headTilt: 0.12 }} /></>, post: <Flash f={f} a={0} b={6} /> }));
// 2 · "महादेव भूखे हैं।" low angle, bowl raised, weak sway
const S2 = SC((f, d, t) => ({ cam: sh(f, d, { pos: [-6, 4, -22], look: [0, 10, 0], fov: 44 }, { pos: [-3, 4.5, -20], look: [0, 10.5, 0], fov: 42 }),
  body: <><Famine f={f} people /><Character look={SHIVA} f={f} expr="sad" talk={mouth('shiva', t)} pose={{ arms: [BOWL, DOWN], headTilt: 0.18, lean: 0.06 }} /></> }));
// 3 · "जिनके इशारे पर ब्रह्मांड चलता है," Shiva in cosmic glory on Kailash, sky-dive in
const S3 = SC((f, d) => ({ sky: COSMIC, fog: ['#1A0E3A', 600, 4000], light: L_K,
  cam: sh(f, d, { pos: [6, 16, -40], look: [0, 10, 0], fov: 46 }, { pos: [2, 11, -28], look: [0, 9.6, 0], fov: 44 }),
  body: <><Stars /><Kailash f={f} /><Character look={{ ...SHIVA, halo: '#FFD86A', haloStyle: 'sun' }} f={f} expr="calm" pose={{ arms: [TRI_HOLD, BLESS] }} /><Embers f={f} r={14} h={22} n={24} color="#FFE6A0" /></> }));
// 4 · "वो महादेव भीख मांग रहे थे।" tracking: Mahadev walking with the bowl across cracked earth
const S4 = SC((f, d, t) => { const k = f / d, z = lerp(6, -4, k); return {
  cam: sh(f, d, { pos: [8, 9.5, z - 26], look: [0, 8.5, z], fov: 44 }, { pos: [6, 9.5, z - 24], look: [0, 8.5, z], fov: 44 }),
  body: <><Famine f={f} /><Character look={SHIVA} f={f} at={[0, 0, z]} rotY={0.25} expr="sad" pose={{ arms: [DOWN, BOWL], walk: 0.6 }} /></> }; });
// 5 · "लेकिन किससे" mysterious golden kitchen, a veiled figure seen from behind
const S5 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [-8, 10, -30], look: [0, 9, 4], fov: 44 }, { pos: [-5, 10, -24], look: [0, 9, 4], fov: 42 }),
  body: <><Kitchen f={f} /><Character look={{ ...ANNAPURNA(), halo: undefined }} f={f} at={[0, 0, 4]} rotY={Math.PI * 0.9} pose={{ arms: [LADLE, POT] }} /><pointLight position={[0, 12, 12]} intensity={60} color="#FFD27A" distance={40} /></> }));
// 6 · "और क्यों?" Mahadev looks up, questioning; flash
const S6 = SC((f, d) => ({ cam: sh(f, d, { pos: [2, 10, -22], look: [0, 10, 0], fov: 42 }, { pos: [1, 10.4, -19], look: [0, 10.4, 0], fov: 40 }),
  body: <><Famine f={f} people /><Character look={SHIVA} f={f} expr="shock" pose={{ arms: [DOWN, BOWL], headTilt: -0.15 }} /></>, post: <Flash f={f} a={1} b={8} /> }));
// 7 · "जवाब आखिर में हैरान कर देगा।" aerial over the famine, hungry crowd walking in
const S7 = SC((f, d) => { const list = useMemo(() => makeWalkers(VILLAGERS, 20, 7, 60, 12), []); const cam = camSkyDive(f, d, [0, 6, 0], { startH: 60, startR: 90, endR: 34, endH: 12, turns: 0.25, fov0: 52, fov1: 46 });
  return { cam, body: <><Famine f={f} trees={22} people /><Crowd3D f={f} k={f / d} list={list} face={cam.pos} /></> }; });
// 8 · "एक दिन कैलाश पर महादेव बोले," Kailash, Shiva & Parvati on the simhasan, sky-dive in
const BH = 4.4;
const Couple: React.FC<{ f: number; pexpr?: any; parvati?: boolean; shivaArms?: ArmPose[]; parvatiArms?: ArmPose[]; ptalk?: number; pturn?: number }> = ({ f, pexpr = 'smile', parvati = true, shivaArms, parvatiArms, ptalk = 0, pturn = 0 }) => <>
  <Simhasan h={BH} w={14} />
  <Character look={SHIVA} f={f} at={[3.1, BH + 0.95, 0]} rotY={-0.1} expr="calm" pose={{ bench: 'shiva', benchH: BH + 0.95, arms: shivaArms ?? [{ sx: 18, sz: 20, sy: -30, el: 112 }, { sx: 40, sz: 35, el: 50 }] }} />
  {parvati && <Character look={PARVATI} f={f} at={[-3.1, BH + 0.95, 0.1]} rotY={0.1 + pturn} expr={pexpr} talk={ptalk} pose={{ bench: 'devi', benchH: BH + 0.95, arms: parvatiArms ?? [{ sx: 30, sz: 30, el: 70, item: 'padma', itemRot: [90, 0, -30] }, { sx: 30, sz: 25, sy: -30, el: 110 }] }} />}
</>;
const S8 = SC((f, d) => ({ sky: SKY_K, fog: FOG_K, light: L_K, cam: sh(f, d, { pos: [10, 20, -60], look: [0, 10, 0], fov: 46 }, { pos: [3, 12, -40], look: [0, 9, 0], fov: 44 }),
  body: <><Kailash f={f} /><Clouds f={f} time="day" radius={300} height={60} /><Couple f={f} /></> }));
// 9 · "भोजन भी माया है।" a thali of fruits dissolves into sparkles in front of Mahadev
const S9 = SC((f, d) => ({ sky: SKY_K, fog: FOG_K, light: L_K, cam: sh(f, d, { pos: [2, 11, -32], look: [0.5, 8.5, 0], fov: 44 }, { pos: [1.5, 10.5, -29], look: [0.8, 8.2, -1], fov: 44 }),
  body: <><Kailash f={f} /><Couple f={f} shivaArms={[TALK, { sx: 40, sz: 35, el: 50 }]} /><Thali f={f} at={[2, 5.6, -5]} vanish={ease((f - 12) / 30)} /></> }));
// 10 · "यह सुनकर माता पार्वती बोलीं।" Parvati turns to him, hurt
const S10 = SC((f, d) => ({ sky: SKY_K, fog: FOG_K, light: L_K, cam: sh(f, d, { pos: [-8, 10.5, -28], look: [-1.5, 9.5, 0], fov: 44 }, { pos: [-6, 10.5, -26], look: [-2, 9.5, 0], fov: 44 }),
  body: <><Kailash f={f} /><Couple f={f} pexpr="sad" pturn={ease(f / 30) * 0.5} parvatiArms={[HURT, { sx: 30, sz: 25, sy: -30, el: 110 }]} /></> }));
// 11 · Parvati: "अगर अन्न माया है तो मैं भी माया हूं।" medium on her, slow push
const S11 = SC((f, d, t) => ({ sky: SKY_K, fog: FOG_K, light: L_K, cam: sh(f, d, { pos: [-6, 10.4, -25], look: [-2.6, 9.6, 0], fov: 42 }, { pos: [-5, 10.4, -23], look: [-2.8, 9.8, 0], fov: 42 }),
  body: <><Kailash f={f} /><Couple f={f} pexpr="angry" pturn={0.5} ptalk={mouth('parvati', t)} parvatiArms={[HURT, { sx: 20, sz: 18, el: 30 }]} /></> }));
// 12 · "और माता पार्वती अचानक गायब हो गई।" she dissolves into a burst of light, Shiva turns
const S12 = SC((f, d) => { const gone = f > 24; return { sky: SKY_K, fog: FOG_K, light: L_K, cam: sh(f, d, { pos: [0, 11, -36], look: [0, 8.6, 0], fov: 46 }, { pos: [0, 11, -33], look: [0, 8.6, 0], fov: 46 }),
  body: <><Kailash f={f} /><Couple f={f} parvati={!gone} pexpr="sad" pturn={0.5} />{f > 14 && <RevealBurst f={f - 14} at={[-3.1, 9.5, 0]} color="#FFE6A0" />}</>, post: <Flash f={f} a={20} b={28} c="#FFF2D0" /> }; });
// 13 · "लेकिन असली झटका तो अब लगा।" storm over Kailash, lightning, shake
const S13 = SC((f, d) => ({ sky: 'linear-gradient(#05060E 0%,#141A2E 45%,#2E3450 80%,#4A4E68 100%)', fog: ['#2A2E44', 500, 3200], light: L_STORM, cam: shk(sh(f, d, { pos: [6, 12, -36], look: [2, 9, 0], fov: 46 }, { pos: [4, 12, -32], look: [2, 9, 0], fov: 46 }), f, 8, 1.2),
  body: <><Kailash f={f} /><Snowfall f={f} /><Couple f={f} parvati={false} shivaArms={[{ sx: 30, sz: 40, el: 40 }, { sx: 40, sz: 35, el: 50 }]} /><Lightning f={f} from={[-60, 160, 300]} to={[-30, 0, 200]} at={8} len={14} color="#DCE8FF" /><Lightning f={f} from={[80, 170, 360]} to={[50, 0, 260]} at={44} len={12} seed={3} color="#DCE8FF" /></>, post: <><Flash f={f} a={7} b={13} c="#E8F0FF" /><Flash f={f} a={43} b={49} c="#E8F0FF" /></> }));
// 14 · "उनके जाते ही धरती से अन्न भी गायब हो गया।" green fields wither into cracked earth
const Fields: React.FC<{ f: number; k: number }> = ({ f, k }) => { return <><CrackClay />
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><planeGeometry args={[3000, 3000]} /><meshToonMaterial color="#5A9A3A" transparent opacity={1 - k} /></mesh>
  {Array.from({ length: 140 }).map((_, i) => { const x = ((i * 37) % 120) - 60, z = ((i * 53) % 120) - 30, hgt = 3 * (1 - k * 0.8); return <mesh key={i} position={[x, hgt / 2, z]} rotation={[0, 0, k * 0.6 * (i % 2 ? 1 : -1)]}><coneGeometry args={[0.5, hgt, 5]} /><meshToonMaterial color={k < 0.5 ? '#6AAA3A' : '#A8864A'} /></mesh>; })}
  <DeadTrees n={10} /></>; };
const S14 = SC((f, d) => ({ cam: camSkyDive(f, d, [0, 3, 10], { startH: 50, startR: 80, endR: 40, endH: 14, turns: 0.15, fov0: 50, fov1: 46 }), body: <Fields f={f} k={ease((f - 10) / (d - 20))} /> }));
// 15 · "खेत सूखे, चारों ओर अकाल पड़ गया।" aerial famine, people walking, dead trees
const S15 = SC((f, d) => { const list = useMemo(() => makeWalkers(VILLAGERS, 18, 3, 70, 30), []); const cam = sh(f, d, { pos: [0, 30, -60], look: [0, 2, 20], fov: 50 }, { pos: [14, 22, -48], look: [0, 3, 20], fov: 50 });
  return { cam, body: <><Famine f={f} trees={26} people /><Crowd3D f={f} k={f / d * 0.6} list={list} face={cam.pos} /></> }; });
// 16 · "देवता भी भूख से तड़पने लगे" devas on the clouds, folded hands
const S16 = SC((f, d) => ({ sky: 'linear-gradient(#8AA6D8 0%,#C8D8F0 60%,#F2EEE6 100%)', fog: ['#E8EEF8', 200, 1500], light: L_DAY,
  cam: sh(f, d, { pos: [0, 11, -40], look: [0, 8, 0], fov: 46 }, { pos: [3, 11, -36], look: [0, 8, 0], fov: 46 }),
  body: <><CloudFloor f={f} /><Character look={INDRA} f={f} at={[-4.5, 0, 0]} expr="sad" blink pose={{ arms: [PRAY, PRAY] }} /><Character look={DEVA('#E8A020')} f={f + 7} at={[4.5, 0, 1]} expr="sad" blink pose={{ arms: [PRAY, PRAY] }} /></> }));
// 17 · "और पहली बार महादेव के पास देने को कुछ नहीं था।" crowd around Mahadev, he looks into the empty bowl, slow orbit
const S17 = SC((f, d) => { const list = useMemo(() => makeWalkers(VILLAGERS, 12, 9, 26, 17), []); const a = lerp(-0.3, 0.3, ease(f / d)), cam: V3 = [Math.sin(a) * 30, 30, -Math.cos(a) * 30];
  return { cam: { pos: cam, look: [0, 6.5, 0], fov: 46 }, body: <><Famine f={f} /><Crowd3D f={f} k={1} list={list} face={[0, 0, 0]} arms={[PRAY, PRAY]} /><Character look={SHIVA} f={f} expr="sad" pose={{ arms: [DOWN, BOWL_LOW], headTilt: 0.25 }} /></> }; });
// 18 · "तभी खबर आई, धरती पर बस" a rishi comes running with the news
const S18 = SC((f, d) => { const k = Math.min(1, f / d), x = lerp(-20, -4, ease(k));
  return { cam: sh(f, d, { pos: [-3, 9.5, -30], look: [-1, 8.5, 0], fov: 46 }, { pos: [-2, 9.5, -27], look: [0, 8.5, 0], fov: 46 }),
    body: <><Famine f={f} /><Character look={MAN('#E8822A')} f={f} at={[x, 0, 0]} rotY={0.5 - Math.PI / 2 * 0} expr="shock" pose={{ arms: [TALK, DOWN], walk: k < 0.9 ? 1 : 0 }} /><Character look={SHIVA} f={f} at={[3.5, 0, 0]} rotY={-0.4} expr="calm" pose={{ arms: [DOWN, BOWL_LOW] }} /></> }; });
// 19 · "एक रसोई जल रही है, काशी में," fly over Kashi to the smoke of one kitchen
const S19 = SC((f, d) => ({ sky: SKY.morning, fog: [SKY_FOG.morning, 400, 2200], light: L_DAY, cam: sh(f, d, { pos: [-60, 22, -150], look: [-10, 18, 30], fov: 46 }, { pos: [-5, 18, -95], look: [6, 24, 36], fov: 44 }),
  body: <Kashi f={f} />, post: <Pill text="काशी" f={f} /> }));
// 20 · "जहां एक रहस्यमयी देवी सबको भोजन बांट रही थीं।" veiled goddess (back) serving a queue
const S20 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [-14, 12, -34], look: [0, 8, 0], fov: 46 }, { pos: [-8, 11, -30], look: [0, 8, 0], fov: 46 }),
  body: <><Kitchen f={f} queue /><Character look={{ ...ANNAPURNA(), halo: undefined }} f={f} at={[0, 0, 2]} rotY={Math.PI * 0.95} pose={{ arms: [SERVE(0.5 + 0.5 * Math.sin(f / 10)), POT] }} /><pointLight position={[0, 12, 12]} intensity={60} color="#FFD27A" distance={40} /></> }));
// 21 · "महादेव भिक्षा पात्र लेकर उनके द्वार पहुंचे और बोले।" Mahadev walks up to the kitchen door
const S21 = SC((f, d) => { const k = f / d, z = lerp(-34, -16, ease(k));
  return { sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [10, 12, 6], look: [0, 8, -22], fov: 44 }, { pos: [8, 12, 4], look: [0, 8, -18], fov: 44 }),
    body: <><Kitchen f={f} /><Character look={SHIVA} f={f} at={[0, 0, z]} rotY={Math.PI} expr="sad" pose={{ arms: [DOWN, BOWL], walk: k < 0.92 ? 0.7 : 0 }} /></> }; });
// 22 · Shiva: "देवी, भिक्षां देहि।" medium, bowing, bowl held out
const S22 = SC((f, d, t) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [4, 10, -40], look: [0, 9, -16], fov: 42 }, { pos: [3, 10, -37], look: [0, 9.2, -16], fov: 40 }),
  body: <><Kitchen f={f} /><Character look={SHIVA} f={f} at={[0, 0, -16]} expr="sad" talk={mouth('shiva', t)} pose={{ arms: [DOWN, BOWL], lean: 0.1 }} /></> }));
// 23 · "देवी ने सिर उठाया" the veiled goddess begins to turn
const S23 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [-6, 10, -24], look: [0, 9.4, 0], fov: 42 }, { pos: [-3, 10, -21], look: [0, 9.6, 0], fov: 42 }),
  body: <><Kitchen f={f} /><Character look={{ ...ANNAPURNA(), halo: undefined }} f={f} rotY={lerp(Math.PI * 0.9, Math.PI * 0.45, ease(f / d))} pose={{ arms: [LADLE, POT] }} /><pointLight position={[0, 12, -6]} intensity={50} color="#FFD27A" distance={40} /></> }));
// 24 · "और वो कोई और नहीं, खुद माता पार्वती थीं।" full turn + golden reveal burst
const S24 = SC((f, d) => { const turn = ease(f / 14);
  return { sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [-2, 10, -26], look: [0, 9.2, 0], fov: 44 }, { pos: [0, 10, -24], look: [0, 9.4, 0], fov: 44 }),
    body: <><Kitchen f={f} /><Character look={{ ...ANNAPURNA(), halo: f > 30 ? '#FFD86A' : undefined }} f={f} rotY={lerp(Math.PI * 0.45, 0, turn)} expr="smile" blink pose={{ arms: [LADLE, POT] }} />{f > 30 && <RevealBurst f={f - 30} at={[0, 10.6, -1]} />}</>,
    post: <Flash f={f} a={30} b={40} c="#FFE8B0" /> }; });
// 25 · "यही था जवाब।" wide: Annapurna and Mahadev face to face
const S25 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [0, 11, -36], look: [0, 8, 0], fov: 44 }, { pos: [0, 11, -32], look: [0, 8, 0], fov: 44 }),
  body: <><Kitchen f={f} /><Character look={ANNAPURNA()} f={f} at={[3.6, 0, 1]} rotY={-0.55} expr="smile" blink pose={{ arms: [LADLE, POT] }} /><Character look={SHIVA} f={f} at={[-3.6, 0, 1]} rotY={0.55} expr="calm" blink pose={{ arms: [DOWN, BOWL] }} /></> }));
// 26 · "अन्न को माया कहा तो शक्ति ने अन्न ही छीन लिया।" Annapurna on her golden throne, low angle, power
const S26 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [0, 5, -34], look: [0, 12, 4], fov: 46 }, { pos: [0, 6, -30], look: [0, 12, 4], fov: 44 }),
  body: <><Kitchen f={f} /><group position={[0, 0, 4]}><Simhasan h={BH} w={10} /></group><Character look={ANNAPURNA()} f={f} at={[0, BH + 0.95, 4]} expr="calm" blink pose={{ arms: [LADLE, POT], bench: 'devi', benchH: BH + 0.95 }} /><Embers f={f} r={14} h={22} n={30} color="#FFE6A0" /></> }));
// 27 · "फिर अन्नपूर्णा बनकर अपने हाथों से महादेव को भोजन कराया।" she serves him, steam, slow orbit
const S27 = SC((f, d) => { const k = ease(f / d), a = lerp(-0.35, 0.25, k), serve = ease((f - 10) / 40);
  return { sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: { pos: [Math.sin(a) * 31, 10, -Math.cos(a) * 31], look: [0, 8.5, 0], fov: 42 },
    body: <><Kitchen f={f} /><Character look={ANNAPURNA()} f={f} at={[3.6, 0, 1]} rotY={-0.55} expr="smile" blink pose={{ arms: [SERVE(serve), POT] }} /><Character look={SHIVA} f={f} at={[-3.6, 0, 1]} rotY={0.55} expr="smile" blink pose={{ arms: [DOWN, BOWL] }} /></> }; });
// 28 · "आज भी काशी में विश्वनाथ के पास मां अन्नपूर्णा का मंदिर है," Kashi at dusk, temple
const S28 = SC((f, d) => ({ sky: SKY.dusk, fog: [SKY_FOG.dusk, 260, 1500], light: L_DUSK, cam: sh(f, d, { pos: [0, 14, -70], look: [0, 20, 22], fov: 46 }, { pos: [0, 12, -52], look: [0, 22, 22], fov: 46 }),
  body: <Mandir f={f} murti={false} />, post: <Pill text="काशी • अन्नपूर्णा मंदिर" f={f} /> }));
// 29 · "जिसकी सोने की मूर्ति साल में बस दिवाली पर कुछ दिन दर्शन देती है।" the golden murti among diyas
const S29 = SC((f, d) => ({ sky: SKY.night, fog: ['#1A1428', 200, 1400], light: L_GOLD, cam: sh(f, d, { pos: [0, 7, 0], look: [0, 5.5, 18], fov: 40 }, { pos: [0, 6.5, 5], look: [0, 5.5, 18], fov: 38 }),
  body: <><Mandir f={f} /><pointLight position={[0, 10, 10]} intensity={80} color="#FFC860" distance={60} /></>, post: <Pill text="लिंग पुराण • काशी परंपरा" f={f} at={10} /> }));
// 30 · CTA comment: Annapurna blessing devotees
const S30 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [0, 12, -40], look: [0, 9, 0], fov: 46 }, { pos: [0, 11, -34], look: [0, 9, 0], fov: 46 }),
  body: <><Kitchen f={f} queue /><Character look={ANNAPURNA()} f={f} expr="smile" blink pose={{ arms: [BLESS, POT] }} /></> }));
// 31 · "उस दोस्त को भेजिए जो खाना बर्बाद करता है" Shiva and Annapurna together, smiling
const S31 = SC((f, d) => ({ sky: GOLDEN, fog: GOLDEN_FOG, light: L_GOLD, cam: sh(f, d, { pos: [0, 10, -30], look: [0, 9, 0], fov: 44 }, { pos: [0, 10, -27], look: [0, 9, 0], fov: 44 }),
  body: <><Kitchen f={f} /><Character look={ANNAPURNA()} f={f} at={[3.4, 0, 0]} rotY={-0.25} expr="smile" blink pose={{ arms: [BLESS, POT] }} /><Character look={SHIVA} f={f} at={[-3.4, 0, 0]} rotY={0.25} expr="smile" blink pose={{ arms: [BLESS, BOWL_LOW] }} /></> }));
// 32 · follow: pull back into the sky above Kashi
const S32 = SC((f, d) => ({ sky: SKY.dusk, fog: [SKY_FOG.dusk, 300, 1600], light: L_DUSK, cam: sh(f, d, { pos: [0, 20, -60], look: [0, 22, 24], fov: 46 }, { pos: [0, 70, -150], look: [0, 30, 30], fov: 50 }),
  body: <><Mandir f={f} /><Kashi f={f} dusk smoke={false} /></> }));

const RAW: [number, React.FC<SP>][] = [[0, S1], [1.1, S2], [2.85, S3], [5.1, S4], [7.3, S5], [8.6, S6], [9.6, S7], [12.6, S8], [15.1, S9], [16.9, S10], [19.2, S11], [22.2, S12], [24.8, S13],
  [27.1, S14], [30.6, S15], [33.7, S16], [36.1, S17], [39.3, S18], [41.2, S19], [44.8, S20], [48.7, S21], [52.6, S22], [54.9, S23], [56.35, S24], [59.75, S25], [61.2, S26],
  [65.1, S27], [69.8, S28], [74.3, S29], [79.0, S30], [84.6, S31], [87.7, S32]];
export const SCENES = RAW.map(([s, C], i) => ({ s, e: i + 1 < RAW.length ? RAW[i + 1][0] : TOTAL, C }));
