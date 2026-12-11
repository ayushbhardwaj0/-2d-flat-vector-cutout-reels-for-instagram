// 2.5D TEST (15 s): our own flat ink-outlined cut-out characters standing in a textured 3D world, with a flying camera
// and a real action: crowd runs across cracked earth -> Shiva on a snow peak winds up and throws the trishul ->
// it flies over the valley and strikes -> water bursts from the earth. Not a copy of any channel's characters.
import React, { useEffect, useMemo, useState } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, staticFile, delayRender, continueRender } from 'remotion';
import * as THREE from 'three';
import { Scene3D, CamRig, V3, camSkyDive, ease, lerp, hash, canvasTex, glowTex } from './toon/kit3d';
import { Puppet, useTextures, TexProvider } from './toon/puppet';
import { HandItem } from './toon/people';
import { Clouds } from './toon/sky';
import { shake, addV } from './toon/fx';
import { useFonts } from './chrome';

const FPS = 30;
export const PP_TOTAL = 450;
const NAMES = ['shiv_hold', 'shiv_raise', 'shiv_empty', 'rishi', 'vil_a', 'vil_b', 'vil_c', 'vil_f'];
const CROWD = ['rishi', 'vil_a', 'vil_b', 'vil_c', 'vil_f', 'vil_a', 'vil_b'];
// body-centre offsets (fraction of image height) so pose swaps don't jump
const OFF: Record<string, number> = { shiv_hold: -0.0061, shiv_raise: -0.0179, shiv_empty: -0.0508 };
const SH: Record<string, number> = { shiv_hold: 1639, shiv_raise: 1789, shiv_empty: 1556 };

/* ---------- textures (jpg) ---------- */
const JCACHE: Record<string, THREE.Texture> = {};
const useJpg = (names: string[]) => {
  const [ok, set] = useState(names.every((n) => JCACHE[n]));
  useEffect(() => {
    if (ok) return;
    const h = delayRender('jpg textures'); const L = new THREE.TextureLoader();
    Promise.all(names.map((n) => new Promise<void>((res) => L.load(staticFile(`pp/${n}.jpg`), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; JCACHE[n] = t; res(); }, undefined, () => res()))))
      .then(() => { set(true); continueRender(h); });
  }, [ok]); // eslint-disable-line
  return ok ? JCACHE : null;
};
const rep = (t: THREE.Texture, k: number) => { const c = t.clone(); c.repeat.set(k, k); c.needsUpdate = true; return c; };

/* ---------- world ---------- */
const World: React.FC<{ f: number; tx: Record<string, THREE.Texture> }> = ({ f, tx }) => {
  const ground = useMemo(() => rep(tx.crack, 70), [tx]);
  const snow = useMemo(() => rep(tx.snow, 3), [tx]);
  const rock = useMemo(() => rep(tx.crack, 4), [tx]);
  const peaks = useMemo(() => Array.from({ length: 16 }).map((_, i) => {
    const a = (i / 16) * Math.PI * 2 + hash(i) * 0.3, r = 520 + hash(i, 2) * 260;
    return { p: [Math.sin(a) * r, 0, Math.cos(a) * r] as V3, h: 150 + hash(i, 3) * 190, rad: 110 + hash(i, 4) * 90, seg: 6 + (i % 3) };
  }), []);
  const hills = useMemo(() => Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2 + 0.4, r = 230 + hash(i, 7) * 110;
    return { p: [Math.sin(a) * r, 0, Math.cos(a) * r] as V3, h: 30 + hash(i, 8) * 40, rad: 50 + hash(i, 9) * 40 };
  }), []);
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[3000, 3000]} /><meshLambertMaterial map={ground} /></mesh>
    {hills.map((m, i) => <mesh key={'h' + i} position={[m.p[0], m.h / 2 - 2, m.p[2]]} castShadow><coneGeometry args={[m.rad, m.h, 7]} /><meshLambertMaterial map={rock} color="#C8916A" flatShading /></mesh>)}
    {peaks.map((m, i) => <group key={'p' + i} position={[m.p[0], 0, m.p[2]]}>
      <mesh position={[0, m.h / 2, 0]}><coneGeometry args={[m.rad, m.h, m.seg * 2, 3]} /><meshLambertMaterial map={snow} flatShading /></mesh>
      <mesh position={[0, m.h * 0.18, 0]}><coneGeometry args={[m.rad * 1.08, m.h * 0.36, m.seg]} /><meshLambertMaterial map={rock} color="#B07A58" flatShading /></mesh>
    </group>)}
    {/* Shiva's snow peak, north of the valley */}
    <group position={[0, 0, 300]}>
      <mesh position={[0, 30, 0]}><cylinderGeometry args={[34, 90, 60, 9]} /><meshLambertMaterial map={snow} flatShading /></mesh>
      <mesh position={[0, 60.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[34, 9]} /><meshLambertMaterial map={snow} /></mesh>
    </group>
    <Clouds f={f} time="day" n={14} radius={500} height={150} />
  </>;
};

/* ---------- crowd ---------- */
type Walker = { img: string; from: V3; to: V3; sp: number; h: number };
const makeCrowd = (n: number, seed: number): Walker[] => Array.from({ length: n }).map((_, i) => {
  const a = hash(i, seed) * Math.PI * 2, r0 = 70 + hash(i, seed + 1) * 70, r1 = 14 + hash(i, seed + 2) * 22;
  return { img: CROWD[i % CROWD.length], from: [Math.sin(a) * r0, 0, Math.cos(a) * r0], to: [Math.sin(a) * r1, 0, Math.cos(a) * r1], sp: 0.8 + hash(i, seed + 3) * 0.5, h: 9 + hash(i, seed + 4) * 1.6 };
});
const Crowd: React.FC<{ f: number; k: number; cam: V3; walk?: number; list: Walker[] }> = ({ f, k, cam, walk = 1, list }) => <>
  {list.map((w, i) => {
    const kk = Math.min(1, k * w.sp), x = lerp(w.from[0], w.to[0], kk), z = lerp(w.from[2], w.to[2], kk);
    const rot = Math.atan2(-(cam[0] - x), -(cam[2] - z));
    return <Puppet key={i} img={w.img} f={f + i * 7} at={[x, 0, z]} h={w.h} walk={kk < 1 ? walk : 0} rot={rot} sway={0.8} />;
  })}
</>;

/* ---------- action pieces ---------- */
const Trail: React.FC<{ pts: V3[] }> = ({ pts }) => <>{pts.map((p, i) => <sprite key={i} position={p} scale={[6 - i * 0.35, 6 - i * 0.35, 1]}><spriteMaterial map={glowTex()} color="#FFE6A0" transparent opacity={0.7 * (1 - i / pts.length)} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>)}</>;
const FlyingTrishul: React.FC<{ f: number; p: V3; dir: V3; s?: number }> = ({ f, p, dir, s = 1.6 }) => {
  const yaw = Math.atan2(dir[0], dir[2]), pitch = -Math.atan2(dir[1], Math.hypot(dir[0], dir[2]));
  return <group position={p} rotation={[0, yaw, 0]}><group rotation={[Math.PI / 2 + pitch, 0, 0]} scale={s}><group position={[0, -4, 0]}><HandItem item="trishul" f={f} /></group></group>
    <sprite scale={[14, 14, 1]}><spriteMaterial map={glowTex()} color="#FFD27A" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite></group>;
};
const waterTex = () => canvasTex('ppwater', 256, (g, s) => {
  g.fillStyle = '#6FB8F0'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? '#E8F6FF' : '#2F7FC8'; g.lineWidth = 2 + (i % 4) * 2; g.beginPath(); const x = (i * 37) % s; g.moveTo(x, 0); g.bezierCurveTo(x + 18, s * 0.33, x - 18, s * 0.66, x, s); g.stroke(); }
});
const WaterBurst: React.FC<{ f: number; at: V3 }> = ({ f, at }) => {
  const k = ease(Math.min(1, f / 18)), H = 46 * k, tex = useMemo(() => { const t = waterTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; }, []);
  tex.offset.set(0, -f * 0.06); tex.repeat.set(2, 3);
  const pond = Math.min(1, f / 60) * 30;
  return <group position={at}>
    <mesh position={[0, H / 2, 0]}><cylinderGeometry args={[3.2, 6.5, Math.max(0.1, H), 18, 1, true]} /><meshBasicMaterial map={tex} transparent opacity={0.95} side={THREE.DoubleSide} toneMapped={false} /></mesh>
    <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[Math.max(0.1, pond), 40]} /><meshBasicMaterial map={tex} color="#BFE4FF" toneMapped={false} /></mesh>
    {Array.from({ length: 60 }).map((_, i) => {
      const life = 34, t0 = (i * 3) % life, tt = ((f + t0) % life) / life, a = hash(i) * Math.PI * 2, v = 10 + hash(i, 1) * 14;
      const x = Math.sin(a) * v * tt, z = Math.cos(a) * v * tt, y = H * 0.95 + 26 * tt - 50 * tt * tt;
      return f > 6 && y > 0 ? <sprite key={i} position={[x, y, z]} scale={[1.8, 1.8, 1]}><spriteMaterial map={glowTex()} color="#DFF2FF" transparent opacity={0.85 * (1 - tt)} depthWrite={false} /></sprite> : null;
    })}
  </group>;
};
const Dust: React.FC<{ f: number; at: V3 }> = ({ f, at }) => <group position={at}>{Array.from({ length: 22 }).map((_, i) => {
  const a = (i / 22) * Math.PI * 2, r = 4 + f * (0.9 + hash(i) * 0.6), y = 2 + f * 0.25 * hash(i, 2), s = 6 + f * 0.35;
  return <sprite key={i} position={[Math.sin(a) * r, y, Math.cos(a) * r]} scale={[s, s, 1]}><spriteMaterial map={glowTex()} color="#C8956A" transparent opacity={Math.max(0, 0.75 - f / 45)} depthWrite={false} /></sprite>;
})}</group>;

/* ---------- overlay: caption + watermark ---------- */
const Cap: React.FC<{ text: string; f: number; key?: string }> = ({ text, f }) => {
  const k = interpolate(f, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1444, textAlign: 'center', opacity: k, transform: `scale(${0.9 + 0.1 * k})`,
    fontFamily: 'HindD', fontWeight: 700, fontSize: 64, color: '#fff', WebkitTextStroke: '10px #120a06', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,0.35)' }}>{text}</div>;
};
const Mark: React.FC = () => <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: 'HindD', fontWeight: 700, fontSize: 54, color: '#fff', opacity: 0.1 }}>@sanatan_rahasya2</div>;
const Flash: React.FC<{ f: number; a: number; b: number; c?: string }> = ({ f, a, b, c = '#FFF6E0' }) => <AbsoluteFill style={{ background: c, opacity: f < a || f > b ? 0 : 1 - Math.abs((f - (a + b) / 2) / ((b - a) / 2)), pointerEvents: 'none' }} />;

const SKYD = 'linear-gradient(#5E8FD6 0%,#9CC0EC 40%,#E4EEF8 75%,#F4E8D8 100%)';
const FOG: [string, number, number] = ['#E8E4E0', 260, 1500];
const LIGHT = <><hemisphereLight args={['#E4ECFF', '#8A6A4A', 1.15]} /><directionalLight position={[-120, 160, -90]} intensity={2.4} color="#FFF2DE" castShadow /><directionalLight position={[80, 60, 120]} intensity={0.9} color="#BFD4FF" /><ambientLight intensity={0.35} /></>;

/* ---------- shots ---------- */
const PEAK: V3 = [0, 60, 300], HIT: V3 = [0, 0, 0];
const HANDS: V3 = [PEAK[0] + 4.5, PEAK[1] + 15, PEAK[2] - 1];

const ShotA: React.FC<{ tx: any; crowd: Walker[] }> = ({ tx, crowd }) => {
  const f = useCurrentFrame(), dur = 135;
  const cam = camSkyDive(f, dur, [0, 4, 10], { startH: 260, startR: 420, endR: 60, endH: 26, turns: 0.35, endA: Math.PI * 0.9, fov0: 58, fov1: 46 });
  return <AbsoluteFill><Scene3D sky={SKYD} fog={FOG} fadeIn={0} overlay={null}><CamRig shot={cam} float={1} />{LIGHT}<World f={f} tx={tx} /><Crowd f={f} k={f / dur} cam={cam.pos} list={crowd} /></Scene3D>
    <Cap f={f - 40} text="धरती सूख चुकी थी…" /></AbsoluteFill>;
};
const ShotB: React.FC<{ tx: any }> = ({ tx }) => {
  const f = useCurrentFrame(), dur = 120, T = f / FPS;
  const pose = T < 1.0 ? 'shiv_hold' : T < 2.4 ? 'shiv_raise' : 'shiv_empty';
  const h = 15 * SH[pose] / 1556, dx = -OFF[pose] * h;
  const k = ease(f / dur);
  let pos: V3 = [lerp(-6, 4, k), PEAK[1] + lerp(8, 12, k), PEAK[2] - lerp(40, 30, k)];
  pos = addV(pos, shake(f, 72, 0.5));
  const thrown = T >= 2.4, tt = (T - 2.4) / 1.6;
  const tp: V3 = [HANDS[0] - tt * 10, HANDS[1] + 3 * tt, HANDS[2] - tt * 70];
  return <AbsoluteFill><Scene3D sky={SKYD} fog={FOG} fadeIn={0}><CamRig shot={{ pos, look: [0, PEAK[1] + 9, PEAK[2]], fov: lerp(44, 38, k) }} float={1.2} />{LIGHT}<World f={f} tx={tx} />
    <Puppet img={pose} f={f} at={[PEAK[0] + dx, PEAK[1], PEAK[2]]} h={h} glow="#FFE8B0" sway={0.6} />
    {thrown && tt < 1.2 && <><FlyingTrishul f={f} p={tp} dir={[-0.14, 0.04, -1]} s={1.2} /><Trail pts={Array.from({ length: 10 }).map((_, i) => [tp[0] + i * 0.9 * 0.14, tp[1] - i * 0.12, tp[2] + i * 2.4] as V3)} /></>}
  </Scene3D>
    <Flash f={f} a={70} b={78} c="#FFF3D0" />
    <Cap f={f - 6} text="तब महादेव ने त्रिशूल उठाया…" /></AbsoluteFill>;
};
const ShotC: React.FC<{ tx: any; crowd: Walker[] }> = ({ tx, crowd }) => {
  const f = useCurrentFrame(), dur = 90, hitF = 72, k = Math.min(1, f / hitF), e = k * k;
  const start: V3 = [8, 70, 160];
  const tp: V3 = [lerp(start[0], HIT[0], k), lerp(start[1], HIT[1] + 2, e), lerp(start[2], HIT[2], k)];
  const dir: V3 = [HIT[0] - start[0], -(start[1]) * 2 * k - 6, HIT[2] - start[2]];
  let pos: V3 = f < hitF ? [tp[0] + 20, tp[1] + 10, tp[2] + 34] : [lerp(55, 62, (f - hitF) / 18), 26, 70];
  pos = addV(pos, shake(f, hitF, 1.6));
  const look: V3 = f < hitF ? tp : [0, 8, 0];
  return <AbsoluteFill><Scene3D sky={SKYD} fog={FOG} fadeIn={0}><CamRig shot={{ pos, look, fov: 52 }} float={0.6} />{LIGHT}<World f={f} tx={tx} />
    <Crowd f={f + 135} k={1} cam={pos} list={crowd} walk={0} />
    {f < hitF + 30 && <><FlyingTrishul f={f} p={f < hitF ? tp : [0, 4, 0]} dir={f < hitF ? dir : [0, -1, 0.001]} s={2.2} />{f < hitF && <Trail pts={Array.from({ length: 12 }).map((_, i) => [tp[0] - dir[0] / 160 * i * 4, tp[1] - dir[1] / 160 * i * 4, tp[2] - dir[2] / 160 * i * 4] as V3)} />}</>}
    {f >= hitF && <Dust f={f - hitF} at={[0, 0, 0]} />}
  </Scene3D>
    <Flash f={f} a={hitF} b={hitF + 9} />
    <Cap f={f - 4} text="और धरती पर दे मारा!" /></AbsoluteFill>;
};
const ShotD: React.FC<{ tx: any; crowd: Walker[] }> = ({ tx, crowd }) => {
  const f = useCurrentFrame(), dur = 105, k = ease(f / dur), a = lerp(0.2, 1.0, k), r = lerp(78, 110, k);
  const pos: V3 = [Math.sin(a) * r, lerp(16, 40, k), -Math.cos(a) * r];
  return <AbsoluteFill><Scene3D sky={SKYD} fog={FOG} fadeIn={0}><CamRig shot={{ pos, look: [0, lerp(20, 24, k), 0], fov: 48 }} float={1} />{LIGHT}<World f={f} tx={tx} />
    <Crowd f={f + 225} k={1} cam={pos} list={crowd} walk={0} />
    <group position={[0, 0, 0]}><HandItemStuck f={f} /></group>
    <WaterBurst f={f} at={[0, 0, 0]} />
  </Scene3D>
    <Cap f={f - 8} text="धरती से फूट पड़ी जलधारा!" /></AbsoluteFill>;
};
const HandItemStuck: React.FC<{ f: number }> = ({ f }) => <group position={[2.5, 0, 2]} rotation={[0.25, 0, -0.2]} scale={1.4}><group position={[0, -1, 0]}><HandItem item="trishul" f={f} /></group></group>;

export const PPTest: React.FC = () => {
  useFonts();
  const pt = useTextures('pp', NAMES), jt = useJpg(['crack', 'snow']);
  const crowdA = useMemo(() => makeCrowd(130, 11), []);
  if (!pt || !jt) return <AbsoluteFill style={{ background: '#9CC0EC' }} />;
  return (
    <TexProvider value={pt}>
      <AbsoluteFill style={{ background: '#000' }}>
        <Sequence from={0} durationInFrames={135}><ShotA tx={jt} crowd={crowdA} /></Sequence>
        <Sequence from={135} durationInFrames={120}><ShotB tx={jt} /></Sequence>
        <Sequence from={255} durationInFrames={90}><ShotC tx={jt} crowd={crowdA} /></Sequence>
        <Sequence from={345} durationInFrames={105}><ShotD tx={jt} crowd={crowdA} /></Sequence>
        <Mark />
      </AbsoluteFill>
    </TexProvider>
  );
};
