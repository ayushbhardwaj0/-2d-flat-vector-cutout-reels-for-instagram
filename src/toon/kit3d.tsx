// REAL 3D (three.js via @remotion/three), toon / cel-shaded look like the reference reels.
// Render with --gl=swiftshader (works headless). Scenes: <Scene3D> = sky gradient + ThreeCanvas + 2D overlay (svg 540x960).
import React, { useLayoutEffect, useMemo } from 'react';
import * as THREE from 'three';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type V3 = [number, number, number];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const hash = (a: number, b = 0, c = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
const sm = (t: number) => t * t * (3 - 2 * t);
export const noise2 = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), xf = sm(x - xi), zf = sm(z - zi);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf;
};
export const fbm = (x: number, z: number) => noise2(x, z) * 0.55 + noise2(x * 2.07, z * 2.07) * 0.28 + noise2(x * 4.3, z * 4.3) * 0.17;

/* ---------- camera ---------- */
export type Shot = { pos: V3; look: V3; fov?: number };
/** eased camera between keyframes [[frame, shot], ...] */
export const shotPath = (f: number, keys: [number, Shot][]): Shot => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, a] = keys[i - 1], [f1, b] = keys[i];
    if (f <= f1) {
      const t = ease((f - f0) / (f1 - f0));
      return { pos: a.pos.map((v, k) => lerp(v, b.pos[k], t)) as V3, look: a.look.map((v, k) => lerp(v, b.look[k], t)) as V3, fov: lerp(a.fov ?? 50, b.fov ?? 50, t) };
    }
  }
  return keys[keys.length - 1][1];
};
/** cinematic camera: close shots are pulled back a little (characters never too big on a phone screen)
 *  and every shot gets a gentle hand-held float, like a film / game camera. pullback=false to disable. */
export const CamRig: React.FC<{ shot: Shot; pullback?: boolean; float?: number }> = ({ shot, pullback = true, float = 1 }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const fr = useCurrentFrame();
  useLayoutEffect(() => {
    const [px, py, pz] = shot.pos, [lx, ly, lz] = shot.look;
    let dx = px - lx, dy = py - ly, dz = pz - lz; const d = Math.hypot(dx, dy, dz) || 1;
    const d2 = pullback ? d + 6 * (1 - Math.min(1, d / 30)) : d; dx *= d2 / d; dy *= d2 / d; dz *= d2 / d;
    const a = float * 0.012 * d2, t = fr / 30;
    cam.position.set(lx + dx + Math.sin(t * 0.7) * a, ly + dy + Math.sin(t * 0.93 + 1.3) * a * 0.6, lz + dz + Math.sin(t * 0.51 + 2.1) * a * 0.5);
    cam.fov = shot.fov ?? 50; cam.near = 0.3; cam.far = 6000;
    cam.updateProjectionMatrix(); cam.lookAt(lx + Math.sin(t * 0.61 + 0.5) * a * 0.3, ly + Math.sin(t * 0.83) * a * 0.2, lz);
  });
  return null;
};

/* ---------- toon materials ---------- */
let gradCache: THREE.DataTexture | null = null;
export const toonGrad = () => {
  if (gradCache) return gradCache;
  const t = new THREE.DataTexture(new Uint8Array([70, 70, 70, 255, 140, 140, 140, 255, 205, 205, 205, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return (gradCache = t);
};
const matCache: Record<string, THREE.Material> = {};
/** cached toon material by colour (+ optional map / emissive) */
/** REAL look: physically-based materials + soft env light + filmic tone map instead of flat cel shading */
export const REAL = false; // PBR test mode (Dec 8): small gain only, kept off
const isGold = (c: THREE.Color) => { const h = { h: 0, s: 0, l: 0 }; c.getHSL(h); return h.h > 0.08 && h.h < 0.16 && h.s > 0.55 && h.l > 0.35 && h.l < 0.75; };
export const toon = (color: string, o: { map?: THREE.Texture; emissive?: string; ei?: number; vc?: boolean; flat?: boolean; side?: THREE.Side; key?: string } = {}) => {
  const k = o.key ?? `${color}|${o.map?.uuid ?? ''}|${o.emissive ?? ''}|${o.ei ?? ''}|${o.vc ? 1 : 0}|${o.flat ? 1 : 0}|${o.side ?? 0}`;
  if (REAL && !matCache[k]) {
    const c = new THREE.Color(color), gold = !o.map && isGold(c);
    matCache[k] = new THREE.MeshStandardMaterial({ color, map: o.map ?? null, emissive: o.emissive ?? '#000000', emissiveIntensity: o.ei ?? 1, vertexColors: !!o.vc, side: o.side ?? THREE.FrontSide,
      metalness: gold ? 0.85 : 0.0, roughness: gold ? 0.32 : o.flat ? 0.9 : 0.72, envMapIntensity: gold ? 1.3 : 0.6 });
  }
  if (!matCache[k]) matCache[k] = new THREE.MeshToonMaterial({ color, map: o.map ?? null, gradientMap: toonGrad(), emissive: o.emissive ?? '#000000', emissiveIntensity: o.ei ?? 1, vertexColors: !!o.vc, side: o.side ?? THREE.FrontSide });
  if (o.flat) (matCache[k] as any).flatShading = true;
  return matCache[k];
};
export const outlineMat = new THREE.MeshBasicMaterial({ color: '#1A1214', side: THREE.BackSide });
if (REAL) outlineMat.visible = false;
/** mesh + inverted-hull outline (cartoon edge) */
export const Ink: React.FC<{ geo: THREE.BufferGeometry; mat: THREE.Material; w?: number; position?: V3; rotation?: V3; scale?: V3 | number; cast?: boolean }> = ({ geo, mat, w = 0.06, position, rotation, scale, cast = true }) => (
  <group position={position} rotation={rotation} scale={scale as any}>
    <mesh geometry={geo} material={mat} castShadow={cast} receiveShadow />
    {w > 0 && <mesh geometry={geo} material={outlineMat} scale={1 + w} />}
  </group>
);

/* ---------- canvas textures ---------- */
const texCache: Record<string, THREE.CanvasTexture> = {};
export const canvasTex = (key: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void) => {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return (texCache[key] = t);
};
/** painted stone / brick blocks with dark mortar + top highlight (tile = 1 texture repeat) */
export const brickTex = (key: string, o: { rows?: number; cols?: number; base: string[]; mortar: string; hi?: string; lo?: string }) => canvasTex('brick' + key, 512, (g, s) => {
  const { rows = 6, cols = 3, base, mortar, hi = 'rgba(255,255,255,0.18)', lo = 'rgba(0,0,0,0.22)' } = o;
  g.fillStyle = mortar; g.fillRect(0, 0, s, s);
  const bh = s / rows, bw = s / cols, gap = s * 0.012;
  for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
    const x = c * bw + (r % 2 ? bw / 2 : 0) + gap, y = r * bh + gap, w = bw - gap * 2, h = bh - gap * 2;
    g.fillStyle = base[Math.floor(hash(r, c, 3) * base.length)]; g.fillRect(x, y, w, h);
    g.fillStyle = hi; g.fillRect(x, y, w, h * 0.14);
    g.fillStyle = lo; g.fillRect(x, y + h * 0.82, w, h * 0.18);
    g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2;
    if (hash(r, c, 9) > 0.6) { g.beginPath(); const cx = x + w * hash(r, c, 4); g.moveTo(cx, y + 3); g.lineTo(cx + w * 0.1, y + h * 0.6); g.stroke(); }
  }
});
export const tileTex = (key: string, base: string[], line: string, n = 4) => canvasTex('tile' + key, 512, (g, s) => {
  g.fillStyle = line; g.fillRect(0, 0, s, s); const t = s / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = base[Math.floor(hash(i, j, 5) * base.length)]; g.fillRect(i * t + 3, j * t + 3, t - 6, t - 6); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(i * t + 3, j * t + 3, t - 6, 8); }
});
export const flameTex = () => canvasTex('flame', 128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s * 0.62, 2, s / 2, s * 0.62, s * 0.5);
  r.addColorStop(0, 'rgba(255,250,210,1)'); r.addColorStop(0.25, 'rgba(255,200,80,0.95)'); r.addColorStop(0.55, 'rgba(255,120,30,0.5)'); r.addColorStop(1, 'rgba(255,90,20,0)');
  g.fillStyle = r; g.beginPath(); g.moveTo(s / 2, s * 0.05); g.quadraticCurveTo(s * 0.86, s * 0.6, s / 2, s * 0.95); g.quadraticCurveTo(s * 0.14, s * 0.6, s / 2, s * 0.05); g.fill();
});
export const glowTex = () => canvasTex('glow', 128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,200,110,0.9)'); r.addColorStop(0.4, 'rgba(255,170,70,0.35)'); r.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});
/** box with UVs in world units (texture repeats every `tile` units on every face) */
export const worldBox = (w: number, h: number, d: number, tile: number) => {
  const geo = new THREE.BoxGeometry(w, h, d); const uv = geo.attributes.uv as THREE.BufferAttribute;
  const dims: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); }
  uv.needsUpdate = true; return geo;
};
export const scaleUV = (geo: THREE.BufferGeometry, k: number) => { const uv = geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k); uv.needsUpdate = true; return geo; };

/* ---------- flames ---------- */
/** flickering flame sprite + soft glow at a point */
export const Flame: React.FC<{ at: V3; f: number; s?: number; seed?: number; glow?: number }> = ({ at, f, s = 1, seed = 0, glow = 1 }) => {
  const fl = 1 + Math.sin(f / 2.1 + seed * 1.7) * 0.1 + Math.sin(f / 1.3 + seed) * 0.05;
  return (
    <group position={at}>
      <sprite scale={[0.9 * s, 1.7 * s * fl, 1]} position={[Math.sin(f / 3 + seed) * 0.05 * s, 0.7 * s, 0]}>
        <spriteMaterial map={flameTex()} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {glow > 0 && <sprite scale={[5 * s * glow, 5 * s * glow, 1]} position={[0, 0.7 * s, 0]}><spriteMaterial map={glowTex()} transparent depthWrite={false} opacity={0.55} blending={THREE.AdditiveBlending} /></sprite>}
    </group>
  );
};

/* ---------- scene wrapper ---------- */
/** sky gradient (css) + 3D canvas + optional 2D overlay in the 540x960 design space; fades in over 5 frames */
const RealEnv: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    const pm = new THREE.PMREMGenerator(gl); const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env; (scene as any).environmentIntensity = 0.55;
    return () => { scene.environment = null; env.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
};
export const Scene3D: React.FC<{ sky?: string; children: React.ReactNode; overlay?: React.ReactNode; under?: React.ReactNode; fog?: [string, number, number]; fadeIn?: number; fadeOut?: number; dur?: number; post?: boolean }> = ({ sky = 'linear-gradient(#2A3480,#6A66B8 45%,#E2A8C4 80%,#F4D0C8)', children, overlay, under, fog, fadeIn = 5, fadeOut = 0, dur = 999, post = false }) => {
  const f = useCurrentFrame();
  const op = Math.min(fadeIn > 0 ? interpolate(f, [0, fadeIn], [0, 1], { extrapolateRight: 'clamp' }) : 1, fadeOut ? interpolate(f, [dur - fadeOut, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: op }}>
        <AbsoluteFill style={{ background: sky }} />
        {under && <svg width={1080} height={1920} viewBox="0 0 540 960" style={{ position: 'absolute', inset: 0 }}>{under}</svg>}
        <ThreeCanvas width={1080} height={1920} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} shadows flat={!REAL} style={{ position: 'absolute', inset: 0, filter: 'saturate(1.12) contrast(1.06) brightness(0.95)' }}>
          {fog && <fog attach="fog" args={[fog[0], fog[1], fog[2]]} />}
          {REAL && <RealEnv />}
          {children}
          {post && <EffectComposer multisampling={4}><Bloom intensity={0.55} luminanceThreshold={0.82} luminanceSmoothing={0.2} mipmapBlur /></EffectComposer>}
        </ThreeCanvas>
        {/* cinematic vignette */}
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.32) 100%)', pointerEvents: 'none' }} />
        {overlay && <svg width={1080} height={1920} viewBox="0 0 540 960" style={{ position: 'absolute', inset: 0 }}>{overlay}</svg>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const useGeo = <T,>(fn: () => T, deps: any[] = []) => useMemo(fn, deps); // eslint-disable-line

/** SKY-DIVE camera: starts up in the clouds looking at the horizon, circles around the subject while coming down,
 *  tilts down and ends in a front close-up (the subject faces -z, so the move ends on the -z side by default).
 *  target = point to end on (a character's face), turns = how much it circles (0.5 = half a circle). */
export const camSkyDive = (f: number, dur: number, target: V3, o: { startH?: number; startR?: number; endR?: number; endH?: number; turns?: number; endA?: number; fov0?: number; fov1?: number } = {}): Shot => {
  const { startH = 150, startR = 260, endR = 16, endH = target[1] + 0.6, turns = 0.5, endA = 0, fov0 = 62, fov1 = 40 } = o;
  const t = ease(Math.min(1, f / dur));
  const a = endA - turns * Math.PI * 2 * (1 - t);
  const r = lerp(startR, endR, Math.pow(t, 0.7));
  const h = lerp(startH, endH, Math.pow(t, 1.3));
  const pos: V3 = [target[0] + Math.sin(a) * r, h, target[2] - Math.cos(a) * r];
  // look: first far ahead at the horizon / clouds (same height), then down onto the subject
  const dx = target[0] - pos[0], dz = target[2] - pos[2], d = Math.hypot(dx, dz) || 1;
  const horizon: V3 = [pos[0] + (dx / d) * 600, h - 15, pos[2] + (dz / d) * 600];
  const k = Math.min(1, Math.max(0, (t - 0.15) / 0.55));
  const kk = k * k * (3 - 2 * k);
  return { pos, look: [lerp(horizon[0], target[0], kk), lerp(horizon[1], target[1], kk), lerp(horizon[2], target[2], kk)], fov: lerp(fov0, fov1, t) };
};
