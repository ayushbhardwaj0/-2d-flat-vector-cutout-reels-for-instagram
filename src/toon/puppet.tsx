// Paper-cutout puppets: AI-made character PNGs (green screen keyed) standing as cards inside the 3D sets.
// Talk = swap closed/open-mouth pose by voice loudness; idle sway + breathing like a paper puppet on a stick.
import React from 'react';
import * as THREE from 'three';
import { staticFile, delayRender, continueRender } from 'remotion';
import { V3, glowTex } from './kit3d';
import { mouth, blinkAt } from '../kit';
import PATCH from './patches.json';
const PT = PATCH as Record<string, { base: string; x: number; y: number; w: number; h: number }>;

export type TexMap = Record<string, THREE.Texture>;
const TexCtx = React.createContext<TexMap>({});

/** load every PNG once in the DOM tree (outside the canvas) so Remotion waits for all of them */
const CACHE: TexMap = {};
let pending: Promise<void> | null = null;
/** load every PNG once (module cache) so Remotion waits for them; later scenes get them synchronously */
export const useTextures = (dir: string, names: string[]): TexMap | null => {
  const ready = names.every((n) => CACHE[n]);
  const [, force] = React.useState(0);
  React.useEffect(() => {
    if (ready) return;
    const hd = delayRender('puppet textures');
    if (!pending) {
      const L = new THREE.TextureLoader();
      pending = Promise.all(names.map((n) => new Promise<void>((res) => L.load(staticFile(`${dir}/${n}.png`), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; CACHE[n] = t; res(); }, undefined, () => res())))).then(() => undefined);
    }
    pending.then(() => { force((x) => x + 1); continueRender(hd); });
  }, [ready]); // eslint-disable-line
  return ready ? CACHE : null;
};
export const TexProvider = TexCtx.Provider;

/** a paper puppet. img = idle pose; talk = open-mouth pose swapped in while `who` speaks.
 *  h = height in world units, at = feet position, flip = mirror (face the other way). */
export const Puppet: React.FC<{ tx?: TexMap; img: string; lip?: string; eyes?: string; walk?: number; talk?: string; who?: string; t?: number; f: number; at?: V3; h?: number; flip?: boolean; tint?: string; glow?: string; sway?: number; enter?: number; enterFrom?: number; opacity?: number; shadow?: boolean; rot?: number }> = ({ tx, img, lip, eyes, walk = 0, talk, who, t = 0, f, at = [0, 0, 0], h = 11, flip, tint = '#FFFFFF', glow, sway = 1, enter = 0, enterFrom = -8, opacity = 1, shadow = true, rot = 0 }) => {
  const ctx = React.useContext(TexCtx); const map = tx ?? ctx;
  const open = talk && who ? mouth(who, t) > 0.22 : false;
  const tex = map[open ? talk! : img] ?? map[img];
  if (!tex) return null;
  const im = tex.image as HTMLImageElement, w = h * im.width / im.height;
  const k = enter > 0 ? Math.min(1, f / enter) : 1, ek = 1 - Math.pow(1 - k, 3);
  const x = at[0] + (1 - ek) * enterFrom;
  const m = who ? mouth(who, t) : 0;
  const lipOp = Math.min(1, m * 1.6), blink = eyes ? blinkAt(f + img.length * 7) : false;
  const step = walk ? Math.abs(Math.sin(f / 5.5)) : 0;
  const sw = Math.sin(f / 21) * 0.018 * sway + (walk ? Math.sin(f / 5.5) * 0.03 : 0), bob = Math.abs(Math.sin(f / 21)) * 0.06 * h / 11 * sway + step * 0.25 * walk, br = 1 + Math.sin(f / 26) * 0.008 * sway + m * 0.006;
  return <group position={[x, at[1], at[2]]} rotation={[0, rot, 0]}>
    {shadow && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0.3]}><circleGeometry args={[w * 0.3, 32]} /><meshBasicMaterial color="#000" transparent opacity={0.2 * opacity} depthWrite={false} /></mesh>}
    {glow && <sprite position={[0, h * 0.55, 0.4]} scale={[h * 1.3, h * 1.3, 1]}><spriteMaterial map={glowTex()} color={glow} transparent opacity={0.55 * opacity} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>}
    <group rotation={[0, Math.PI, sw]} position={[0, bob, 0]} scale={[flip ? -1 : 1, br, 1]}>
      <mesh position={[0, h / 2, 0]} renderOrder={2}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} color={tint} transparent opacity={opacity} alphaTest={0.35} side={THREE.DoubleSide} toneMapped={false} /></mesh>
      {[lip && lipOp > 0.02 ? [lip, lipOp] : null, eyes && blink ? [eyes, 1] : null].map((q, i) => {
        if (!q) return null; const [key, op] = q as [string, number]; const P = PT[key], pt = map['patch/' + key]; if (!P || !pt) return null;
        return <mesh key={i} position={[(P.x + P.w / 2 - 0.5) * w, h - (P.y + P.h / 2) * h, 0.02 + i * 0.01]} renderOrder={3 + i}><planeGeometry args={[P.w * w, P.h * h]} /><meshBasicMaterial map={pt} color={tint} transparent opacity={op * opacity} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} /></mesh>;
      })}
    </group>
  </group>;
};
