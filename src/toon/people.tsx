// 3D TOON CHARACTERS: one parametric humanoid rig (smooth capsules + spheres, cel-shaded, ink outlines) used for every deity / asura / sage.
// Faces -z (toward the camera, which stays at negative z). Origin = between the feet. A deity is ~12 units tall at s=1.
import React, { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, glowTex, canvasTex , outlineMat, toonGrad, REAL } from './kit3d';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55', GOLD_D = '#B07A1A';
/* ---------- shared geometry ---------- */
let G: Record<string, THREE.BufferGeometry> | null = null;
const geo = () => {
  if (G) return G;
  G = {
    sph: new THREE.SphereGeometry(1, 32, 24),
    cap: new THREE.CapsuleGeometry(1, 1, 8, 20),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 24),
    cone: new THREE.ConeGeometry(1, 1, 24),
    tor: new THREE.TorusGeometry(1, 0.12, 10, 40),
    box: new THREE.BoxGeometry(1, 1, 1),
    disc: new THREE.CircleGeometry(1, 32),
    halfS: new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
  };
  return G;
};
/** leopard / mrig-chhaal print: golden tan with dark rosettes */
export const leopardTex = () => canvasTex('leopard', 256, (c, S) => {
  c.fillStyle = '#D99A3A'; c.fillRect(0, 0, S, S);
  let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 34; i++) { const x = rnd() * S, y = rnd() * S, w = 9 + rnd() * 9;
    c.fillStyle = '#B87420'; c.beginPath(); c.ellipse(x, y, w * 1.1, w * 0.9, rnd() * 3, 0, 7); c.fill();
    c.strokeStyle = '#2A1608'; c.lineWidth = 4; for (let k = 0; k < 3; k++) { const a = rnd() * 6.28; c.beginPath(); c.arc(x, y, w, a, a + 1.4); c.stroke(); } }
  for (let i = 0; i < 40; i++) { c.fillStyle = '#2A1608'; c.beginPath(); c.arc(rnd() * S, rnd() * S, 2.5 + rnd() * 3, 0, 7); c.fill(); }
});
/** tiger hide print: orange with black stripes */
export const tigerTex = () => canvasTex('tiger', 256, (c, S) => {
  c.fillStyle = '#E2852A'; c.fillRect(0, 0, S, S);
  let r = 11; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  c.fillStyle = '#1A0E08';
  for (let i = 0; i < 22; i++) { const x = (i / 22) * S + rnd() * 6, w = 3 + rnd() * 4; c.beginPath(); c.moveTo(x, 0);
    for (let y = 0; y <= S * (0.35 + rnd() * 0.3); y += 8) c.lineTo(x + Math.sin(y / 18 + i) * 5 + w * (1 - y / S), y); for (let y = S * 0.6; y >= 0; y -= 8) c.lineTo(x + Math.sin(y / 18 + i) * 5 - w * (1 - y / S) * 0.4, Math.min(y, S)); c.fill(); }
});
const lathe = (pts: [number, number][], seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** lathe with soft cloth folds (radius ripples around the axis, stronger toward the hem) */
const foldLathe = (pts: [number, number][], folds = 14, amp = 0.045) => {
  const geom = lathe(pts, 72), pos = geom.attributes.position as THREE.BufferAttribute;
  const ys = pts.map((q) => q[1]), y0 = Math.max(...ys), y1 = Math.min(...ys);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), a = Math.atan2(z, x), k = (y0 - y) / (y0 - y1 || 1);
    const m = 1 + amp * k * Math.sin(a * folds + k * 1.5);
    pos.setX(i, x * m); pos.setZ(i, z * m);
  }
  geom.computeVertexNormals(); return geom;
};
/* soft 5-step skin shading + warm rim light so characters look polished, not plastic */
let skinGrad: THREE.DataTexture | null = null;
const skinCache: Record<string, THREE.MeshToonMaterial> = {};
export const skinMat = (color: string, rim = '#FFE6C0', rs = 0.45) => {
  const k = color + rim + rs;
  if (skinCache[k]) return skinCache[k];
  if (!skinGrad) { skinGrad = new THREE.DataTexture(new Uint8Array([105, 105, 105, 255, 160, 160, 160, 255, 205, 205, 205, 255, 238, 238, 238, 255, 255, 255, 255, 255]), 5, 1, THREE.RGBAFormat); skinGrad.minFilter = skinGrad.magFilter = THREE.NearestFilter; skinGrad.generateMipmaps = false; skinGrad.needsUpdate = true; }
  const m: any = REAL ? new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color('#FFB89A'), clearcoat: 0.08, clearcoatRoughness: 0.6, envMapIntensity: 0.55 }) : new THREE.MeshToonMaterial({ color, gradientMap: skinGrad });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.rimC = { value: new THREE.Color(rim) }; sh.uniforms.rimS = { value: rs };
    sh.fragmentShader = 'uniform vec3 rimC; uniform float rimS;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
      'float rimF = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);\n outgoingLight += rimC * rimF * rimS;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'skinrim' + rs;
  return (skinCache[k] = m);
};
/** gold border tube along one edge (sign ±1) of a ribbon() path */
const ribbonEdge = (pts: V3[], w: number, sign: number, r = 0.06, seg = 60) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const E: THREE.Vector3[] = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = c.getPoint(t), tg = c.getTangent(t), side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 0, 1)).normalize(); if (side.lengthSq() < 0.01) side.set(1, 0, 0);
    const ww = w * (0.8 + 0.2 * Math.sin(t * 9)); E.push(p.clone().addScaledVector(side, sign * ww / 2)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(E), seg * 2, r, 6);
};
/** flat cloth ribbon along a 3D path (uttariya / scarf / sash) */
const ribbon = (pts: V3[], w = 0.45, seg = 60) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const P: number[] = [], I: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = c.getPoint(t), tg = c.getTangent(t), side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 0, 1)).normalize();
    if (side.lengthSq() < 0.01) side.set(1, 0, 0);
    const ww = w * (0.8 + 0.2 * Math.sin(t * 9));
    P.push(p.x + side.x * ww / 2, p.y + side.y * ww / 2, p.z + side.z * ww / 2, p.x - side.x * ww / 2, p.y - side.y * ww / 2, p.z - side.z * ww / 2);
    if (i < seg) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const UV: number[] = []; for (let i = 0; i <= seg; i++) UV.push(i / seg * 4, 0, i / seg * 4, w / 2);
  const geom = new THREE.BufferGeometry(); geom.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geom.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geom.setIndex(I); geom.computeVertexNormals(); return geom;
};
const arc = (r: number, tube: number, a: number) => new THREE.TorusGeometry(r, tube, 8, 28, a);

/* ---------- items held in a hand (hand origin, item hangs along -y of the forearm unless rotated) ---------- */
export type Item = 'dhal' | 'parvat' | 'chakraV' | 'gadaH' | 'spear' | 'shankh' | 'chakra' | 'gada' | 'padma' | 'sword' | 'hammer' | 'chisel' | 'scale' | 'book' | 'danda' | 'pasha' | 'bundle' | 'mala' | 'kamandal' | 'bow' | 'arrow' | 'flute' | 'trishul' | 'damru' | 'agni' | 'kapal' | 'parashu' | 'modak' | 'vajra' | 'shool' | 'none';
/** keeps its children flat (horizontal) in WORLD space whatever the arm pose, e.g. Sudarshan chakra spinning on the fingertip */
const Level: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const r = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const g = r.current; if (!g || !g.parent) return;
    g.parent.updateWorldMatrix(true, false);
    const q = new THREE.Quaternion(); g.parent.getWorldQuaternion(q);
    g.quaternion.copy(q.invert());
  });
  return <group ref={r}>{children}</group>;
};
/** recurve bow held at the grip; long axis = the forearm axis (y). Limbs curve toward +x (sideways, visible from the front), string on the +x side */
const BowItem: React.FC = () => {
  const g = geo();
  const limb = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.0, 3.4, 0), new THREE.Vector3(0.2, 2.6, 0), new THREE.Vector3(-0.35, 1.2, 0), new THREE.Vector3(-0.45, 0, 0), new THREE.Vector3(-0.35, -1.2, 0), new THREE.Vector3(0.2, -2.6, 0), new THREE.Vector3(1.0, -3.4, 0)]), 40, 0.13, 8), []);
  return (
    <group position={[0, -0.4, 0]}>
      <mesh geometry={limb} material={toon('#6A3A1A')} />
      <mesh geometry={g.cyl} scale={[0.2, 1.0, 0.2]} position={[-0.45, 0, 0]} material={toon(GOLD)} />
      {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={0.2} position={[1.05, sd * 3.45, 0]} material={toon(GOLD_L)} />)}
      <mesh geometry={g.cyl} scale={[0.025, 6.8, 0.025]} position={[1.0, 0, 0]} material={toon('#F4EEE2')} />
    </group>
  );
};
/** damru: two drum cones meeting at the waist, cord with beads */
const Damru: React.FC<{ f: number }> = ({ f }) => {
  const g = geo();
  return <group scale={0.8}>
    {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cone} scale={[0.55, 0.7, 0.55]} position={[0, sd * 0.35, 0]} rotation={[sd > 0 ? Math.PI : 0, 0, 0]} material={toon('#B07A3A')} />
      <mesh geometry={g.cyl} scale={[0.56, 0.06, 0.56]} position={[0, sd * 0.7, 0]} material={toon('#F2E6C8')} /></group>)}
    <mesh geometry={g.tor} scale={[0.14, 0.14, 1.2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#C8202A')} />
    {[-1, 1].map((sd) => <mesh key={'b' + sd} geometry={g.sph} scale={0.1} position={[sd * (0.45 + Math.sin(f / 3) * 0.1), -0.05, 0]} material={toon('#3A2A1A')} />)}
  </group>;
};
export const HandItem: React.FC<{ item: Item; f: number }> = ({ item, f }) => {
  const g = geo();
  const blade = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.9, 1.2, 0, 3.2); s.quadraticCurveTo(-0.9, 1.2, 0, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04, bevelSegments: 1 }); }, []);
  const conch = useMemo(() => lathe([[0.01, -0.9], [0.35, -0.6], [0.6, 0], [0.55, 0.5], [0.3, 0.9], [0.01, 1.1]]), []);
  const bell = useMemo(() => lathe([[0.01, 0], [0.25, 0.3], [0.5, 1.2], [0.6, 1.6], [0.01, 1.7]]), []);
  switch (item) {
    case 'shool': case 'trishul': return ( // Shiva's trident: bronze-gold, three wavy prongs, damru tied crosswise with long red ribbons
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.11, 14, 0.11]} position={[0, 2.5, 0]} material={toon('#7A4E22')} />
        <group position={[0, 9.4, 0]}>
          <mesh geometry={g.box} scale={[2.0, 0.22, 0.16]} material={toon(GOLD_D)} />
          <mesh geometry={g.cone} scale={[0.26, 2.5, 0.12]} position={[0, 1.35, 0]} material={toon(GOLD, { emissive: '#7A4A00', ei: 0.25 })} />
          <mesh geometry={g.sph} scale={[0.22, 0.32, 0.12]} position={[0, 0.45, 0]} material={toon(GOLD_L)} />
          {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.12, 0.6, 0.12]} position={[sd * 0.95, 0.6, 0]} rotation={[0, 0, -sd * 0.2]} material={toon(GOLD_D)} /><mesh geometry={g.cone} scale={[0.22, 1.3, 0.11]} position={[sd * 0.85, 1.65, 0]} rotation={[0, 0, sd * 0.18]} material={toon(GOLD, { emissive: '#7A4A00', ei: 0.25 })} /></group>)}
          <mesh geometry={g.sph} scale={[0.3, 0.3, 0.3]} position={[0, -0.25, 0]} material={toon(GOLD)} />
        </group>
        {item === 'trishul' && <><group position={[0, 8.0, -0.15]} rotation={[0, 0, Math.PI / 2]}><Damru f={f} /></group>
        {/* red cloth wrapped round the shaft below the damru, with three thin ribbon ends fluttering in the wind */}
        {[0, 1, 2].map((k) => <mesh key={'w' + k} geometry={g.tor} scale={[0.17, 0.17, 1.6]} position={[0, 7.55 - k * 0.2, 0]} rotation={[Math.PI / 2, 0, k * 0.4]} material={toon('#C8202A')} />)}
        {[0, 1, 2].map((k) => { const pts = Array.from({ length: 7 }, (_, j) => new THREE.Vector3(0.12 + j * 0.28 + Math.sin(f / 6 + j * 0.9 + k) * 0.06 * j, 7.4 - k * 0.15 - j * (0.42 + k * 0.08), Math.sin(f / 5 + j * 1.1 + k * 2) * 0.12 * j));
          return <mesh key={'r' + k} geometry={new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.045 - k * 0.008, 5)} material={toon('#D8202A')} />; })}</>}
      </group>);
    case 'agni': return ( // fire in a small gold bowl held on the palm
      <group position={[0, -0.75, -0.35]}>
        <mesh geometry={g.halfS} scale={[0.45, 0.3, 0.45]} rotation={[Math.PI, 0, 0]} material={toon(GOLD)} />
        {[0, 1, 2].map((k) => <mesh key={k} geometry={g.cone} scale={[0.32 - k * 0.08, 0.8 + k * 0.25 + Math.sin(f / 3 + k) * 0.1, 0.32 - k * 0.08]} position={[Math.sin(k * 2) * 0.05, 0.45 + k * 0.12, 0]} material={toon(['#FF7A1A', '#FFB020', '#FFF0A0'][k], { emissive: ['#FF5A00', '#FF9A00', '#FFE080'][k], ei: 0.8 })} />)}
        <sprite scale={[2.4, 2.4, 1]} position={[0, 0.6, 0]}><spriteMaterial map={glowTex()} color="#FFA030" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      </group>);
    case 'kapal': return ( // skull bowl with a small flame
      <group position={[0, -0.75, -0.35]}>
        <mesh geometry={g.sph} scale={[0.42, 0.36, 0.42]} material={toon('#EDE4CC')} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.1, 0.09, 0.05]} position={[sd * 0.14, -0.02, -0.38]} material={toon('#2A1A10')} />)}
        <mesh geometry={g.cone} scale={[0.2, 0.6 + Math.sin(f / 3) * 0.08, 0.2]} position={[0, 0.55, 0]} material={toon('#FFB020', { emissive: '#FF8A00', ei: 0.8 })} />
      </group>);
    case 'damru': return <group position={[0, -0.7, -0.3]}><Damru f={f} /></group>;
    case 'spear': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.09, 13, 0.09]} position={[0, 2, 0]} material={toon('#8A5A2A')} />
        <mesh geometry={blade} position={[0, 8.4, -0.06]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.3 })} />
        <mesh geometry={g.sph} scale={[0.22, 0.22, 0.22]} position={[0, 8.4, 0]} material={toon(GOLD)} />
      </group>);
    case 'sword': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.box} scale={[0.25, 5, 0.06]} position={[0, 3.2, 0]} material={toon('#D8DEE8')} />
        <mesh geometry={g.box} scale={[1.2, 0.18, 0.25]} position={[0, 0.6, 0]} material={toon(GOLD)} />
        <mesh geometry={g.cyl} scale={[0.12, 1, 0.12]} position={[0, 0, 0]} material={toon('#5A3418')} />
      </group>);
    case 'shankh': return <mesh geometry={conch} scale={0.9} position={[0, -0.9, -0.2]} rotation={[0, 0, 0.5]} material={toon('#F6F0E6')} />;
    case 'chakraV': return ( // Sudarshan held UPRIGHT, facing the viewer (user: Mahakali), spinning in its own plane above the finger
      <group>
        <mesh geometry={g.cyl} scale={[0.09, 0.7, 0.09]} position={[0, -0.6, 0]} material={toon('#3A6FC8')} />
        <group position={[0, -2.2, 0]}><Level>
          <group rotation={[0, 0, f * 0.15]}>
            <mesh geometry={g.tor} scale={1.1} material={toon(GOLD, { emissive: '#FFB020', ei: 0.35 })} />
            {Array.from({ length: 8 }, (_, i) => <mesh key={i} geometry={g.box} scale={[0.06, 2.1, 0.06]} rotation={[0, 0, (i * Math.PI) / 8]} material={toon(GOLD_D)} />)}
            {Array.from({ length: 12 }, (_, i) => <mesh key={'t' + i} geometry={g.cone} scale={[0.2, 0.35, 0.08]} position={[Math.cos(i * 0.5236) * 1.3, Math.sin(i * 0.5236) * 1.3, 0]} rotation={[0, 0, i * 0.5236 - Math.PI / 2]} material={toon(GOLD_L)} />)}
            <mesh geometry={g.sph} scale={0.25} material={toon('#C81E2A')} />
          </group>
          <sprite scale={[5, 5, 1]}><spriteMaterial map={glowTex()} color="#FFD060" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
        </Level></group>
      </group>);
    case 'chakra': return (
      // Sudarshan: spins FLAT (horizontal) just above the raised index finger
      <group>
        <mesh geometry={g.cyl} scale={[0.09, 0.9, 0.09]} position={[0, -0.75, 0]} material={toon('#3A6FC8')} />
        <group position={[0, -1.45, 0]}><Level>
          <group rotation={[-0.3, 0, 0]}><group rotation={[0, f * 0.15, 0]}><group rotation={[-Math.PI / 2, 0, 0]}>
            <mesh geometry={g.tor} scale={1.1} material={toon(GOLD, { emissive: '#FFB020', ei: 0.35 })} />
            {Array.from({ length: 8 }, (_, i) => <mesh key={i} geometry={g.box} scale={[0.06, 2.1, 0.06]} rotation={[0, 0, (i * Math.PI) / 8]} material={toon(GOLD_D)} />)}
            {Array.from({ length: 12 }, (_, i) => <mesh key={'t' + i} geometry={g.box} scale={[0.22, 0.22, 0.08]} position={[Math.cos(i * 0.5236) * 1.3, Math.sin(i * 0.5236) * 1.3, 0]} rotation={[0, 0, i * 0.5236 + 0.785]} material={toon(GOLD_L)} />)}
            <mesh geometry={g.sph} scale={0.25} material={toon('#C81E2A')} />
          </group></group></group>
          <sprite scale={[5, 5, 1]}><spriteMaterial map={glowTex()} color="#FFD060" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
        </Level></group>
      </group>);
    case 'gadaH': return <GadaH />;
    case 'dhal': return ( // round shield: bronze disc with gold boss and studs
      <group rotation={[Math.PI / 2, 0, 0]} position={[0, 0.3, -0.4]}>
        <mesh geometry={g.cyl} scale={[1.25, 0.08, 1.25]} material={toon('#7A4A24')} />
        <mesh geometry={g.tor} scale={[1.25, 1.25, 0.5]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
        <mesh geometry={g.sph} scale={[0.32, 0.2, 0.32]} position={[0, -0.1, 0]} material={toon(GOLD_L)} />
        {Array.from({ length: 4 }, (_, k) => <mesh key={k} geometry={g.sph} scale={0.14} position={[Math.cos(k * 1.571 + 0.785) * 0.7, -0.08, Math.sin(k * 1.571 + 0.785) * 0.7]} material={toon(GOLD)} />)}
      </group>);
    case 'parvat': return ( // Dronagiri on a plate, held up on the palm
      <group position={[0, -0.5, -0.3]} rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[1.6, 0.1, 1.6]} position={[0, 0, 0]} material={toon(GOLD)} />
        <mesh scale={[1.5, 1.3, 1.3]} position={[0, 1.0, 0]} material={toon('#6E8A3E', { flat: true })}><dodecahedronGeometry args={[1, 1]} /></mesh>
        {[[-0.7, 1.6, 0.3], [0.5, 2.0, -0.2], [0.1, 2.3, 0.4], [0.9, 1.4, 0.5]].map((p, k) => <mesh key={k} position={p as V3} scale={[0.4, 0.8, 0.4]} material={toon('#2E7A3A', { flat: true })}><coneGeometry args={[1, 1, 7]} /></mesh>)}
      </group>);
    case 'gada': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.14, 5, 0.14]} position={[0, 2.2, 0]} material={toon(GOLD_D)} />
        <mesh geometry={g.sph} scale={[0.9, 1.1, 0.9]} position={[0, 5, 0]} material={toon(GOLD)} />
      </group>);
    case 'parashu': return ( // Ganesha's axe: short gold-banded handle, crescent steel blade
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.1, 4.2, 0.1]} position={[0, 1.2, 0]} material={toon('#7A4E22')} />
        {[0, 1, 2].map((k) => <mesh key={k} geometry={g.cyl} scale={[0.13, 0.12, 0.13]} position={[0, 0.2 + k * 1.2, 0]} material={toon(GOLD)} />)}
        <mesh geometry={g.sph} scale={[0.75, 0.6, 0.07]} position={[0.6, 3.1, 0]} material={toon('#D8DEE8', { emissive: '#8890A0', ei: 0.2 })} />
        <mesh geometry={g.sph} scale={[0.22, 0.22, 0.22]} position={[0, 3.4, 0]} material={toon(GOLD_L)} />
      </group>);
    case 'modak': return ( // gold bowl heaped with white modaks
      <group position={[0, -0.75, -0.45]}>
        <mesh geometry={g.halfS} scale={[0.75, 0.38, 0.75]} rotation={[Math.PI, 0, 0]} material={toon(GOLD)} />
        {[[0, 0.15, 0], [0.32, 0.1, 0.1], [-0.3, 0.1, 0.12], [0.1, 0.12, -0.32], [-0.12, 0.1, 0.3], [0, 0.42, 0.02]].map((p, i) => <group key={i} position={p as V3}><mesh geometry={g.sph} scale={[0.22, 0.2, 0.22]} material={toon('#FBF7EE')} /><mesh geometry={g.cone} scale={[0.1, 0.22, 0.1]} position={[0, 0.25, 0]} material={toon('#FBF7EE')} /></group>)}
      </group>);
    case 'vajra': return ( // Indra's thunderbolt: central grip with two three-pronged ends, gold with a blue glow
      <group position={[0, -0.2, -0.2]}>
        <mesh geometry={g.sph} scale={[0.22, 0.4, 0.22]} material={toon(GOLD)} />
        {[-1, 1].map((sd) => <group key={sd} position={[0, sd * 0.55, 0]} rotation={[sd > 0 ? 0 : Math.PI, 0, 0]}>
          <mesh geometry={g.sph} scale={[0.3, 0.16, 0.3]} material={toon(GOLD_L)} />
          {[-1, 0, 1].map((k) => <mesh key={k} geometry={g.cone} scale={[0.09, 0.9 - Math.abs(k) * 0.15, 0.09]} position={[k * 0.22, 0.6, 0]} rotation={[0, 0, -k * 0.35]} material={toon(GOLD, { emissive: '#7A9AFF', ei: 0.25 })} />)}
        </group>)}
        <sprite scale={[2.2, 2.2, 1]}><spriteMaterial map={glowTex()} color="#A8C8FF" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      </group>);
    case 'padma': return ( // open lotus facing UP on a green stalk, held upright in the fist
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.07, 2.2, 0.07]} position={[0, 0.6, 0]} material={toon('#2E8A3A')} />
        <group position={[0, 1.75, 0]}>
          <mesh geometry={g.halfS} scale={[0.5, 0.2, 0.5]} rotation={[Math.PI, 0, 0]} material={toon('#3A9A4A')} />
          {Array.from({ length: 10 }, (_, i) => { const a = i * 0.628; return <mesh key={i} geometry={g.sph} scale={[0.22, 0.6, 0.1]} position={[Math.cos(a) * 0.5, 0.2, Math.sin(a) * 0.5]} rotation={[Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15]} material={toon('#F48AB0')} />; })}
          {Array.from({ length: 8 }, (_, i) => { const a = i * 0.785 + 0.3; return <mesh key={'m' + i} geometry={g.sph} scale={[0.18, 0.5, 0.1]} position={[Math.cos(a) * 0.32, 0.32, Math.sin(a) * 0.32]} rotation={[Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75]} material={toon('#F79CBC')} />; })}
          {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + 0.4; return <mesh key={'in' + i} geometry={g.sph} scale={[0.15, 0.42, 0.1]} position={[Math.cos(a) * 0.16, 0.42, Math.sin(a) * 0.16]} rotation={[Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3]} material={toon('#FBC2D6')} />; })}
          <mesh geometry={g.cyl} scale={[0.15, 0.08, 0.15]} position={[0, 0.4, 0]} material={toon(GOLD_L)} />
        </group>
      </group>);
    case 'hammer': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.1, 3, 0.1]} position={[0, 1.2, 0]} material={toon('#7A4A22')} />
        <mesh geometry={g.box} scale={[1.3, 0.55, 0.55]} position={[0, 2.8, 0]} material={toon('#8A8E98')} />
      </group>);
    case 'chisel': return <mesh geometry={g.box} scale={[0.14, 1.8, 0.1]} position={[0, -1, -0.1]} material={toon('#9AA0AA')} />;
    case 'scale': return <mesh geometry={g.box} scale={[0.12, 4.2, 0.18]} position={[0, -1.6, -0.1]} rotation={[0, 0, 0.3]} material={toon('#C8A060')} />;
    case 'book': return <mesh geometry={g.box} scale={[1.2, 0.9, 0.35]} position={[0, -0.7, -0.3]} material={toon('#B5462E')} />;
    case 'danda': return ( // Yama's staff of judgement: dark shaft, gold bands, gold knob
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.16, 12, 0.16]} position={[0, 2.5, 0]} material={toon('#2A1E24')} />
        {[-2.6, 6.4, 7.6].map((y, i) => <mesh key={i} geometry={g.cyl} scale={[0.24, 0.35, 0.24]} position={[0, y, 0]} material={toon(GOLD)} />)}
        <mesh geometry={g.sph} scale={[0.6, 0.75, 0.6]} position={[0, 8.6, 0]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.25 })} />
        <mesh geometry={g.cone} scale={[0.3, 0.8, 0.3]} position={[0, 9.6, 0]} material={toon(GOLD)} />
      </group>);
    case 'pasha': return ( // noose: coiled rope loop hanging from the fist
      <group position={[0, -1.3, -0.2]}>
        <mesh geometry={g.tor} scale={[1.0, 1.25, 1.6]} position={[0, -0.6, 0]} material={toon('#B08A4A')} />
        <mesh geometry={g.tor} scale={[0.75, 0.95, 1.6]} position={[0.15, -0.5, 0.1]} rotation={[0, 0.4, 0]} material={toon('#9A7438')} />
        <mesh geometry={g.cyl} scale={[0.08, 1.6, 0.08]} position={[0, -2.3, 0]} material={toon('#9A7438')} />
      </group>);
    case 'bundle': return <group position={[0, -1.4, -0.3]}><mesh geometry={g.sph} scale={[1.1, 0.95, 0.9]} material={toon('#7A5A3A')} /><mesh geometry={g.cone} scale={[0.35, 0.6, 0.35]} position={[0, 0.95, 0]} material={toon('#6A4A2A')} /></group>;
    case 'bow': return <BowItem />;
    case 'arrow': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.06, 6, 0.06]} position={[0, 1.5, 0]} material={toon('#8A6A3A')} />
        <mesh geometry={g.cone} scale={[0.18, 0.6, 0.18]} position={[0, 4.8, 0]} material={toon('#B8B8C0')} />
        {[0, 1, 2].map((k) => <mesh key={k} geometry={g.box} scale={[0.02, 0.8, 0.3]} position={[0, -1.2, 0]} rotation={[0, k * 2.09, 0]} material={toon('#E8E0D0')} />)}
      </group>);
    case 'flute': return <group position={[0, -0.5, -0.3]} rotation={[0, 0, Math.PI / 2]}><mesh geometry={g.cyl} scale={[0.12, 4.2, 0.12]} material={toon('#B8822E')} />{[-1.4, 1.4].map((y) => <mesh key={y} geometry={g.cyl} scale={[0.14, 0.18, 0.14]} position={[0, y, 0]} material={toon('#C8202A')} />)}</group>;
    case 'kamandal': return ( // water pot with handle and spout
      <group position={[0, -1.6, -0.2]}>
        <mesh geometry={g.sph} scale={[0.85, 0.75, 0.85]} material={toon(GOLD)} />
        <mesh geometry={g.cyl} scale={[0.35, 0.45, 0.35]} position={[0, 0.75, 0]} material={toon(GOLD_L)} />
        <mesh geometry={g.tor} scale={[0.55, 0.55, 1.2]} position={[0, 0.95, 0]} rotation={[0, Math.PI / 2, 0]} material={toon('#B07A1A')} />
        <mesh geometry={g.cyl} scale={[0.1, 0.7, 0.1]} position={[0.75, 0.25, 0]} rotation={[0, 0, -0.9]} material={toon(GOLD)} />
      </group>);
    case 'mala': return <group position={[0, -1.2, -0.25]}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.13} position={[Math.sin(a) * 0.5, -Math.cos(a) * 0.9 - 0.3, 0]} material={toon('#6E3A1E')} />; })}</group>;
    default: return <mesh geometry={bell} visible={false} />;
  }
};

/* ---------- arm: shoulder angles (deg): sx = raise forward(-)/back, sz = out to the side; elbow bend (deg) ---------- */
export type ArmPose = { sx?: number; sz?: number; sy?: number; el?: number; item?: Item; itemRot?: V3; mudra?: 'gyan' }; // sx + = raise forward, sz + = out to the side, el + = bend forward
const Arm: React.FC<{ side: 1 | -1; at: V3; pose: ArmPose; skin: THREE.Material; f: number; len?: number; band?: boolean; rudra?: boolean; sleeve?: string }> = ({ side, at, pose, skin, f, len = 1, band = true, rudra, sleeve }) => {
  const g = geo(), d = Math.PI / 180;
  const { sx = 0, sz = 8, sy = 0, el = 10, item = 'none', itemRot = [0, 0, 0], mudra } = pose;
  return (
    <group position={at} rotation={[sx * d, sy * d * side, side * sz * d, 'ZYX'] as any}>
      {/* slimmer, natural arms (not body-builder): shoulder ball, tapered upper arm, elbow, tapered forearm */}
      <mesh geometry={g.sph} scale={[0.6 * len, 0.62 * len, 0.6 * len]} material={skin} />
      <Ink geo={g.cap} mat={skin} position={[0, -1.25 * len, 0]} scale={[0.45 * len, 0.98 * len, 0.43 * len]} w={0.045} />
      {sleeve && <><mesh geometry={g.sph} scale={[0.66 * len, 0.85 * len, 0.64 * len]} position={[0, -0.45 * len, 0]} material={toon(sleeve)} /><mesh geometry={g.tor} scale={[0.5 * len, 0.5 * len, 1.4]} position={[0, -1.05 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} /></>}
      {rudra && [-0.85, -1.05].map((y) => <group key={y} position={[0, y * len, 0]}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.09 * len} position={[Math.cos(a) * 0.47 * len, 0, Math.sin(a) * 0.45 * len]} material={toon('#7A3A1A')} />; })}</group>)}
      {band && !rudra && <><mesh geometry={g.tor} scale={[0.49 * len, 0.49 * len, 1.3]} position={[0, -0.95 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
        <mesh geometry={g.cone} scale={[0.17 * len, 0.3 * len, 0.08]} position={[0, -0.7 * len, -0.47 * len]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.08 * len} position={[0, -0.78 * len, -0.53 * len]} material={toon('#D3162A')} /></>}
      <group position={[0, -2.45 * len, 0]} rotation={[el * d, 0, 0]}>
        <mesh geometry={g.sph} scale={0.39 * len} material={skin} />
        <Ink geo={g.cap} mat={skin} position={[0, -1.15 * len, 0]} scale={[0.37 * len, 0.92 * len, 0.35 * len]} w={0.045} />
        {rudra ? [-1.82, -2.0].map((y) => <group key={y} position={[0, y * len, 0]}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.085 * len} position={[Math.cos(a) * 0.38 * len, 0, Math.sin(a) * 0.37 * len]} material={toon('#7A3A1A')} />; })}</group>) : <mesh geometry={g.tor} scale={[0.4 * len, 0.4 * len, 1.5]} position={[0, -1.95 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />}
        <group position={[0, -2.35 * len, 0]}>
          <group rotation={mudra ? [-0.5, side * 1.4, 0] : [0, 0, 0]}><Hand skin={skin} side={side} len={len} grip={item !== 'none'} mudra={mudra} /></group>
          <group rotation={itemRot.map((v) => v * d) as unknown as V3}><HandItem item={item} f={f} /></group>
        </group>
      </group>
    </group>
  );
};


/* ---------- realistic lips + moustache (extruded outlines, rounded, wrapped round the face) ---------- */
const _shapeCache: Record<string, THREE.BufferGeometry> = {};
const extrudeWrapped = (key: string, pts: [number, number][], depth: number, bevel: number, wrap: number, bendY = 0) => {
  if (_shapeCache[key]) return _shapeCache[key];
  const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 4, curveSegments: 24 });
  g.translate(0, 0, -depth / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) + wrap * x * x); p.setY(i, p.getY(i) + bendY * x * x); }
  g.computeVertexNormals(); return (_shapeCache[key] = g);
};
const curvePts = (a: [number, number][], n = 10): [number, number][] => { // smooth polyline through control points (Catmull-Rom)
  const c = new THREE.SplineCurve(a.map(([x, y]) => new THREE.Vector2(x, y)));
  return c.getPoints(n * a.length).map((v) => [v.x, v.y] as [number, number]);
};
/** upper lip with a cupid's bow; mouth line at y=0 */
const upperLip = (bend: number) => extrudeWrapped('ul' + bend, [
  ...curvePts([[-0.19, 0.0], [-0.1, -0.004], [0, -0.012], [0.1, -0.004], [0.19, 0.0]]),
  ...curvePts([[0.19, 0.0], [0.13, 0.035], [0.065, 0.068], [0.0, 0.05], [-0.065, 0.068], [-0.13, 0.035], [-0.19, 0.0]]).slice(1),
], 0.035, 0.018, 1.3, bend);
/** fuller lower lip */
const lowerLip = (bend: number) => extrudeWrapped('ll' + bend, [
  ...curvePts([[-0.17, 0.0], [0, -0.008], [0.17, 0.0]]),
  ...curvePts([[0.17, 0.0], [0.13, -0.045], [0.05, -0.078], [-0.05, -0.078], [-0.13, -0.045], [-0.17, 0.0]]).slice(1),
], 0.04, 0.022, 1.3, bend);
/** one half of a moustache: starts under the nose centre, drapes out and down past the mouth corner */
const moustacheHalf = () => extrudeWrapped('mu3', [
  ...curvePts([[-0.01, 0.0], [0.1, 0.0], [0.22, -0.04], [0.34, -0.14], [0.42, -0.3], [0.44, -0.42]]),
  ...curvePts([[0.44, -0.42], [0.35, -0.33], [0.26, -0.23], [0.16, -0.16], [0.07, -0.135], [-0.01, -0.13]]).slice(1),
], 0.08, 0.04, 1.1);

/** Rajput-style moustache half: full under the nose, sweeps out past the mouth corner, then the tip curls UP to a point */
const moustacheUpHalf = () => extrudeWrapped('muUp5', [
  ...curvePts([[-0.01, 0.0], [0.1, 0.0], [0.2, -0.03], [0.29, -0.07], [0.37, -0.06], [0.43, 0.0], [0.46, 0.09], [0.45, 0.18]]),
  ...curvePts([[0.45, 0.18], [0.42, 0.08], [0.38, 0.01], [0.32, -0.1], [0.22, -0.15], [0.12, -0.14], [0.05, -0.12], [-0.01, -0.11]]).slice(1),
], 0.07, 0.03, 0.45);

const Hand: React.FC<{ skin: THREE.Material; side: 1 | -1; len: number; grip: boolean; mudra?: 'gyan' }> = ({ skin, side, len, grip, mudra }) => {
  const g = geo(), c = grip ? 1.1 : mudra ? 0.12 : 0.35; // finger curl
  return (
    <group scale={len}>
      <Ink geo={g.sph} mat={skin} scale={[0.22, 0.4, 0.36]} position={[0, -0.05, 0]} w={0.05} />
      {mudra === 'gyan' && <>{/* gyan mudra: index finger tip touches the thumb tip -> a clear ring */}
        <mesh geometry={g.tor} scale={[0.2, 0.2, 0.7]} position={[0, -0.5, -0.36]} rotation={[0, Math.PI / 2, 0]} material={skin} />
        <mesh geometry={g.sph} scale={0.1} position={[0, -0.68, -0.38]} material={skin} /></>}
      {[-0.27, -0.09, 0.09, 0.26].map((z, i) => mudra === 'gyan' && i === 0 ? null : (
        <group key={i} position={[0, -0.36, z * 0.95]} rotation={[0, 0, -side * c * 0.6]}>
          <mesh geometry={g.cap} scale={[0.085, 0.13 + (i === 1 || i === 2 ? 0.03 : 0), 0.085]} position={[0, -0.16, 0]} material={skin} />
          <group position={[0, -0.32, 0]} rotation={[0, 0, -side * c * 0.7]}><mesh geometry={g.cap} scale={[0.078, 0.09, 0.078]} position={[0, -0.1, 0]} material={skin} /></group>
        </group>
      ))}
      {mudra !== 'gyan' && <group position={[0, -0.05, -0.36]} rotation={[0.7, 0, -side * 0.4]}><mesh geometry={g.cap} scale={[0.1, 0.16, 0.1]} position={[0, -0.18, 0]} material={skin} /></group>}
      <mesh geometry={g.tor} scale={[0.3, 0.4, 1.4]} position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
    </group>
  );
};

/* ---------- face ---------- */
export type Expr = 'calm' | 'angry' | 'sad' | 'anguish' | 'smile' | 'fierce' | 'shock';
/** Ganesha's trunk: one smooth tapered tube (no beads) - down the face to the chest, then curls up to his left with the tip turned out */
const TRUNK_P: V3[] = [[0, -0.05, -1.08], [0, -0.6, -1.4], [-0.02, -1.2, -1.52], [-0.1, -1.72, -1.48], [-0.32, -2.05, -1.36], [-0.62, -2.08, -1.24], [-0.84, -1.86, -1.14], [-0.92, -1.56, -1.08], [-0.86, -1.32, -1.06], [-0.72, -1.22, -1.08]];
const _trunk: Record<string, THREE.BufferGeometry> = {};
const trunkGeo = (add = 0) => {
  const k = String(add); if (_trunk[k]) return _trunk[k];
  const curve = new THREE.CatmullRomCurve3(TRUNK_P.map((q) => new THREE.Vector3(...q)), false, 'centripetal');
  const N = 90, R = 20, g = new THREE.TubeGeometry(curve, N, 1, R, false), pos = g.attributes.position as THREE.BufferAttribute;
  const rad = (t: number) => 0.4 - 0.27 * Math.pow(t, 0.85) + add;
  for (let i = 0; i <= N; i++) { const c = curve.getPointAt(i / N), r = rad(i / N);
    for (let j = 0; j <= R; j++) { const k2 = i * (R + 1) + j; const v = new THREE.Vector3(pos.getX(k2), pos.getY(k2), pos.getZ(k2)).sub(c).multiplyScalar(r).add(c); pos.setXYZ(k2, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return (_trunk[k] = g);
};
const trunkCurve = new THREE.CatmullRomCurve3(TRUNK_P.map((q) => new THREE.Vector3(...q)), false, 'centripetal');
/** Ganesha's elephant head: broad skull, big fan ears with pink inner, small kajal eyes, curling trunk (to his left), one full and one broken tusk */
const GajaHead: React.FC<{ skin: THREE.Material; skinD: string; f: number; blink: boolean; tilakC?: string }> = ({ skin, skinD, f, blink }) => {
  const g = geo();
  const tipP = trunkCurve.getPointAt(1);
  const wr = useMemo(() => [0.1, 0.17, 0.24, 0.31, 0.38, 0.45, 0.52].map((t) => { const p = trunkCurve.getPointAt(t), tg = trunkCurve.getTangentAt(t); return { p: [p.x, p.y, p.z] as V3, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tg), r: 0.4 - 0.27 * Math.pow(t, 0.85) }; }), []);
  const ear = Math.sin(f / 18) * 0.12;
  return <group>
    <Ink geo={g.sph} mat={skin} scale={[1.2, 1.18, 1.12]} position={[0, 0.15, 0]} w={0.03} />
    <mesh geometry={g.sph} scale={[0.55, 0.42, 0.4]} position={[-0.42, 0.75, -0.72]} material={skin} /><mesh geometry={g.sph} scale={[0.55, 0.42, 0.4]} position={[0.42, 0.75, -0.72]} material={skin} />
    {[-1, 1].map((sd) => <group key={sd} position={[sd * 1.15, 0.05, 0.25]} rotation={[0, sd * (0.35 + ear), 0]}>
      <Ink geo={g.sph} mat={skin} scale={[0.14, 1.25, 1.15]} position={[sd * 0.5, -0.1, 0.25]} w={0.03} />
      <mesh geometry={g.sph} scale={[0.06, 0.95, 0.85]} position={[sd * 0.5 - sd * 0.1, -0.1, 0.18]} material={toon('#F2A8A0')} />
      <mesh geometry={g.tor} scale={[0.18, 0.18, 0.6]} position={[sd * 0.6, -0.95, 0.3]} material={toon(GOLD)} />
    </group>)}
    {[-1, 1].map((sd) => <group key={'e' + sd} position={[sd * 0.42, 0.25, -1.02]}>
      <mesh geometry={g.sph} scale={[0.17, blink ? 0.02 : 0.11, 0.05]} material={toon('#FBF8F2')} />
      {!blink && <mesh geometry={g.sph} scale={[0.08, 0.09, 0.05]} position={[0, 0, -0.03]} material={toon('#2A1A10')} />}
      {!blink && <mesh geometry={g.sph} scale={0.025} position={[0.03, 0.03, -0.07]} material={toon('#FFFFFF')} />}
      <mesh geometry={g.box} scale={[0.36, 0.035, 0.03]} position={[0, 0.1, -0.04]} rotation={[0, 0, sd * 0.12]} material={toon('#1A1012')} />
    </group>)}
    <mesh geometry={trunkGeo()} material={skin} castShadow />
    <mesh geometry={trunkGeo(0.025)} material={outlineMat} />
    {/* soft skin folds on the front of the upper trunk (half arcs, no beads) */}
    {wr.map(({ p, q, r }, i) => <mesh key={i} position={p} quaternion={q} scale={[r * 1.01, r * 1.01, 1]} material={toon(skinD)}><torusGeometry args={[1, 0.035, 5, 20, Math.PI]} /></mesh>)}
    <mesh position={[tipP.x, tipP.y, tipP.z]} scale={[0.1, 0.1, 0.1]} material={toon('#C88A86')}><sphereGeometry args={[1, 12, 8]} /></mesh>
    <mesh geometry={g.cone} scale={[0.09, 0.75, 0.09]} position={[0.42, -0.62, -1.05]} rotation={[-1.9, 0, -0.25]} material={toon('#FBF6EA')} />
    <mesh geometry={g.cone} scale={[0.09, 0.3, 0.09]} position={[-0.42, -0.5, -1.05]} rotation={[-1.9, 0, 0.25]} material={toon('#FBF6EA')} />
    {/* tripundra + red trishul tilak */}
    <group position={[0, 0.72, -1.08]}>{[0, 1, 2].map((i) => <mesh key={i} geometry={g.box} scale={[0.62, 0.05, 0.02]} position={[0, 0.2 + i * 0.09, 0]} material={toon('#F6F2EA')} />)}
      <mesh geometry={g.box} scale={[0.05, 0.35, 0.02]} position={[0, -0.05, -0.01]} material={toon('#D8141E')} />{[-1, 1].map((sd) => <mesh key={sd} geometry={g.box} scale={[0.04, 0.22, 0.02]} position={[sd * 0.1, 0.0, -0.01]} rotation={[0, 0, sd * -0.3]} material={toon('#D8141E')} />)}</group>
  </group>;
};
const Face: React.FC<{ blind?: boolean; skin: THREE.Material; skinD: string; expr: Expr; talk: number; blink: boolean; tilak: 'vaishnav' | 'tripundra' | 'red' | 'none'; beard?: string; mustache?: string; mustacheUp?: boolean; look?: number; fangs?: boolean; eyeC?: string; tears?: number; f?: number; beardLong?: boolean; third?: boolean; tilakC?: string; fem?: boolean }> = ({ fem, tilakC = '#F4F1EA', third, beardLong, blind, skin, skinD, expr, talk, blink: blink0, tilak, beard, mustache, mustacheUp, look = 0, fangs, eyeC = '#1A1210', tears = 0, f = 0 }) => {
  const g = geo();
  const brow = { calm: [0.05, 0], angry: [-0.28, -0.12], fierce: [-0.32, -0.15], sad: [0.3, 0.12], anguish: [0.38, 0.18], smile: [0.1, 0.05], shock: [0.18, 0.2] }[expr];
  const blink = blink0 || !!blind;
  const lid = blink ? 0.08 : expr === 'sad' ? 0.55 : expr === 'calm' ? 0.8 : expr === 'shock' ? 1.25 : 1;
  const mo = Math.max(talk, expr === 'anguish' ? 0.75 : expr === 'shock' ? 0.55 : 0);
  const white = toon('#FBF8F2'), dark = toon('#0E0808'), ink = toon('#1A1012'), hi = toon('#FFFFFF', { emissive: '#FFFFFF', ei: 0.6 });
  const lidArc = useMemo(() => arc(1, 0.11, Math.PI), []), browArc = useMemo(() => { const sh = new THREE.Shape(); const top = (t: number) => [-0.3 + t * 0.62, 0.035 + Math.sin(t * Math.PI * 0.9) * 0.075 - t * 0.03], bot = (t: number) => [-0.3 + t * 0.62, -0.03 + Math.sin(t * Math.PI * 0.9) * 0.06 - t * 0.0 + t * 0.03];
    sh.moveTo(...(bot(0) as [number, number])); for (let i = 1; i <= 16; i++) sh.lineTo(...(bot(i / 16) as [number, number])); for (let i = 16; i >= 0; i--) sh.lineTo(...(top(i / 16) as [number, number]));
    return new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }); }, []);
  const lipC = useMemo(() => fem ? '#C42A3A' : '#' + new THREE.Color(skinD).lerp(new THREE.Color('#A8464E'), beard ? 0.6 : 0.5).getHexString(), [skinD, beard, fem]);
  const beardD = useMemo(() => beard ? '#' + new THREE.Color(beard).multiplyScalar(0.78).getHexString() : '#888', [beard]);
  const beardL = useMemo(() => { if (!beard) return '#AAA'; const c = new THREE.Color(beard), lum = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; if (lum < 0.25) return beard; return '#' + c.lerp(new THREE.Color('#FFFFFF'), lum < 0.25 ? 0 : 0.35).getHexString(); }, [beard]); // dark beards: no grey streaks (user)
  const lipD = useMemo(() => '#' + new THREE.Color(lipC).multiplyScalar(0.82).getHexString(), [lipC]);
  const lipH = useMemo(() => '#' + new THREE.Color(lipC).lerp(new THREE.Color('#FFFFFF'), 0.08).getHexString(), [lipC]);
  const tearM = useMemo(() => new THREE.MeshToonMaterial({ color: '#BFE6FF', emissive: '#6AB8FF', emissiveIntensity: 0.35, transparent: true, opacity: 0.85 }), []);
  const nostril = useMemo(() => toon('#' + new THREE.Color(skinD).multiplyScalar(0.45).getHexString()), [skinD]);
  const shade = useMemo(() => new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.12, depthWrite: false }), []);
  const blush = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FF7A7A', transparent: true, opacity: 0.16, depthWrite: false }), []);
  return (
    <group>
      <Ink geo={g.sph} mat={skin} scale={[1.02, 1.2, 1.0]} w={0.03} />
      {[-1, 1].map((s) => <mesh key={s} geometry={g.sph} scale={[0.18, 0.32, 0.16]} position={[s * 1.0, 0, 0.05]} material={skin} />)}
      {/* eyes: almond whites, warm iris, pupil, two catch-lights, kajal lines (classic Indian-art eyes) */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.38, 0.12, -0.9]} rotation={[0, s * 0.12, 0]}>
          <mesh geometry={g.sph} scale={[0.26, 0.15 * lid, 0.06]} material={white} />
          {!blink && <mesh geometry={g.sph} scale={[0.12, 0.13 * Math.min(1, lid + 0.15), 0.05]} position={[look * 0.08, -0.005, -0.03]} material={toon(eyeC === '#1A1210' ? '#4A2A16' : eyeC)} />}
          {!blink && <mesh geometry={g.sph} scale={[0.065, 0.075 * Math.min(1, lid + 0.2), 0.05]} position={[look * 0.08, -0.005, -0.045]} material={dark} />}
          {!blink && <mesh geometry={g.sph} scale={0.032} position={[look * 0.08 + 0.045, 0.045, -0.085]} material={hi} />}
          {!blink && <mesh geometry={g.sph} scale={0.016} position={[look * 0.08 - 0.04, -0.04, -0.085]} material={hi} />}
          {/* upper kajal lid (arc) with a small wing, lower lash line */}
          <mesh geometry={lidArc} scale={[0.27, 0.17 * lid + 0.02, 0.4]} position={[0, -0.01, -0.035]} material={ink} />
          <mesh geometry={g.box} scale={[0.09, 0.03, 0.03]} position={[s * 0.29, 0.03, -0.03]} rotation={[0, 0, s * 0.35]} material={ink} />
          {!blink && <mesh geometry={lidArc} scale={[0.24, -0.11 * lid, 0.25]} position={[0, -0.01, -0.03]} material={toon(skinD)} />}
          {/* arched brow */}
          <group position={[s * 0.02, 0.3 + brow[1] * 0.4, -0.06]} rotation={[0, 0, s * brow[0]]}><mesh geometry={browArc} position={[0, 0, -0.1]} scale={[s, 1, 1]} material={toon('#1A1210', { side: THREE.DoubleSide })} /></group>
        </group>
      ))}
      {/* soft cheek blush */}
      {[-1, 1].map((s) => <mesh key={'b' + s} geometry={g.sph} scale={[0.2, 0.11, 0.05]} position={[s * 0.52, -0.2, -0.86]} material={blush} />)}
      {/* nose */}
      {/* human nose: bridge sloping out, rounded tip, nostril wings (alae), nostril openings, soft shadow under it */}
      <group>
        <mesh geometry={g.cap} scale={[0.058, 0.17, 0.07]} position={[0, -0.035, -1.035]} rotation={[0.39, 0, 0]} material={skin} />
        <mesh geometry={g.cap} scale={[0.02, 0.15, 0.01]} position={[0.07, -0.06, -1.055]} rotation={[0.39, 0, 0.12]} material={shade} />
        <mesh geometry={g.sph} scale={[0.105, 0.092, 0.095]} position={[0, -0.25, -1.115]} material={skin} />
        {[-1, 1].map((s) => <mesh key={'al' + s} geometry={g.sph} scale={[0.06, 0.055, 0.07]} position={[s * 0.088, -0.282, -1.06]} rotation={[0, s * 0.5, s * 0.3]} material={skin} />)}
        {[-1, 1].map((s) => <mesh key={'ns' + s} geometry={g.sph} scale={[0.04, 0.019, 0.03]} position={[s * 0.052, -0.322, -1.1]} rotation={[0, 0, s * 0.35]} material={nostril} />)}
        {[-1, 1].map((s) => <mesh key={'cr' + s} geometry={g.box} scale={[0.012, 0.07, 0.01]} position={[s * 0.142, -0.275, -1.03]} rotation={[0, 0, s * -0.5]} material={nostril} />)}
        <mesh geometry={g.sph} scale={[0.15, 0.04, 0.03]} position={[0, -0.375, -1.0]} material={shade} />
      </group>
      {/* tears: drops slide down from the lower lids, wet streak stays */}
      {tears > 0 && [-1, 1].map((sd) => (
        <group key={'tr' + sd} position={[sd * 0.4, 0, -0.93]}>
          <mesh geometry={g.box} scale={[0.035, 0.3 * tears, 0.01]} position={[0, -0.12 - 0.15 * tears, 0]} material={tearM} />
          {[0, 1].map((k) => { const ph = ((f / 40 + k * 0.5 + (sd > 0 ? 0.25 : 0)) % 1); return <mesh key={k} geometry={g.sph} scale={[0.05, 0.075, 0.04]} position={[0, -0.05 - ph * 0.5 * tears, -0.02]} material={tearM} />; })}
        </group>))}
      {/* mouth: real lip shapes (cupid's bow upper lip, fuller lower lip); talking parts the lips over a dark mouth with teeth + tongue */}
      <group position={[0, -0.565, beard ? -0.975 : -0.93]}>
        {(() => {
          const bend = expr === 'smile' ? 1.6 : expr === 'sad' || expr === 'angry' || expr === 'fierce' ? -1.1 : 0.3;
          const up = mo * 0.045, dn = mo * 0.15;
          return <>
            {mo > 0.06 && <>
              <mesh geometry={g.sph} scale={[0.17 + mo * 0.02, 0.012 + mo * 0.09, 0.03]} position={[0, -dn * 0.45 + up * 0.5, 0.03]} material={toon('#3A0E12')} />
              <mesh geometry={g.sph} scale={[0.13, 0.025, 0.03]} position={[0, up - 0.01, 0.01]} material={white} />
              {mo > 0.35 && <mesh geometry={g.sph} scale={[0.1, 0.04 * mo, 0.03]} position={[0, -dn + 0.03, 0.02]} material={toon('#C8505A')} />}</>}
            <mesh geometry={upperLip(bend)} position={[0, up, 0]} material={toon(lipD)} />
            <mesh geometry={lowerLip(bend)} position={[0, -dn, 0]} material={toon(lipC)} />
            <mesh geometry={g.sph} scale={[0.045, 0.01, 0.008]} position={[0.02, -dn - 0.03, -0.05]} material={toon(lipH)} />
          </>;
        })()}
        {fangs && <>{[-1, 1].map((s) => <mesh key={s} geometry={g.cone} scale={[0.05, 0.16, 0.05]} position={[s * 0.12, -0.1, -0.04]} rotation={[Math.PI, 0, 0]} material={white} />)}</>}
      </group>
      {mustache && <group position={[0, -0.385, beard ? -1.0 : mustacheUp ? -1.0 : -0.95]}>{[-1, 1].map((s) => <group key={s} scale={[s, 1, 1]}>
          <mesh geometry={mustacheUp ? moustacheUpHalf() : moustacheHalf()} material={toon(mustache, { side: THREE.DoubleSide } as any)} />
          {!mustacheUp && [0, 1, 2].map((k) => <mesh key={k} geometry={g.box} scale={[0.012, 0.16 + k * 0.03, 0.01]} position={[0.1 + k * 0.1, -0.08 - k * 0.05, -0.06 - k * 0.01]} rotation={[0, 0, 0.5 + k * 0.25]} material={toon(beard ? beardD : '#000000')} />)}
        </group>)}</group>}
      {beard && <>{/* full wavy beard (reference: rishi): base mass round the jaw + layered tapering locks in 3 shades,
            joined to the sideburns and the moustache, tapering to a point (chest for rishis, short for others) */}
        <Ink geo={g.sph} mat={toon(beard)} scale={[0.9, 0.62, 0.58]} position={[0, -1.02, -0.47]} w={0.03} />
        {[-1, 1].map((sd) => <mesh key={'sb' + sd} geometry={g.sph} scale={[0.2, 0.62, 0.36]} position={[sd * 0.83, -0.45, -0.28]} rotation={[0, sd * 0.35, sd * 0.1]} material={toon(beard)} />)}
        {/* back layer: wide, shorter locks give fullness */}
        {Array.from({ length: 7 }, (_, i) => {
          const u = (i - 3) / 3, au = Math.abs(u), L = (beardLong ? 2.0 : 1.0) * (1 - au * 0.5) + 0.5;
          return <mesh key={'bk' + i} geometry={g.sph} material={toon(i % 2 ? beardD : beard)} scale={[0.36, L / 2, 0.32]} position={[u * 0.72, -0.85 - L / 2 + au * 0.3, -0.55 - (1 - au) * 0.12]} rotation={[(beardLong ? 0.22 : 0.1), 0, u * 0.28]} />;
        })}
        {/* front layer: wavy tapering locks in 3 shades */}
        {Array.from({ length: 9 }, (_, i) => {
          const u = (i - 4) / 4, au = Math.abs(u);
          const L = (beardLong ? 2.45 : 1.2) * (1 - au * 0.55) + 0.4, w = 0.22 + (1 - au) * 0.06;
          const tint = beardL === beard ? [beard, beardD][i % 2] : [beard, beardL, beard, beardD][i % 4];
          return <group key={'lk' + i} position={[u * 0.6, -0.85 + au * 0.28, -0.74 - (1 - au) * 0.2]} rotation={[(beardLong ? 0.3 : 0.12), 0, u * 0.3 + Math.sin(i * 1.9) * 0.05]}>
            <mesh geometry={g.sph} material={toon(tint)} scale={[w, L * 0.42, 0.24]} position={[0, -L * 0.4, 0]} />
            <mesh geometry={g.cone} material={toon(tint)} scale={[w * 0.85, L * 0.35, 0.2]} position={[0, -L * 0.88, 0]} rotation={[Math.PI, 0, Math.sin(i * 2.3) * 0.15]} />
          </group>;
        })}</>}
      {fem && <><mesh geometry={g.sph} scale={[0.065, 0.075, 0.03]} position={[0, 0.5, -1.0]} material={toon('#D8141E')} />
        <group position={[0.13, -0.38, -0.97]} rotation={[0, 0.45, 0]} scale={0.6}><mesh geometry={g.tor} scale={[0.17, 0.17, 0.35]} material={toon(GOLD)} />{Array.from({ length: 5 }, (_, i) => { const a = -0.6 - i * 0.45; return <mesh key={i} geometry={g.sph} scale={0.035} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, -0.02]} material={toon(i === 2 ? '#D3162A' : '#FFF8EA')} />; })}</group>

        {[-1, 1].map((s) => <mesh key={'lash' + s} geometry={g.box} scale={[0.11, 0.035, 0.03]} position={[s * 0.68, 0.18, -0.92]} rotation={[0, 0, s * 0.45]} material={toon('#1A1012')} />)}</>}
      {third && <group position={[0, 0.62, -1.0]} rotation={[0.08, 0, 0]}>{/* third eye: vertical almond eye over the tripundra */}
        <mesh geometry={g.sph} scale={[0.085, 0.17, 0.03]} material={toon('#1A1210')} />
        <mesh geometry={g.sph} scale={[0.068, 0.15, 0.035]} position={[0, 0, -0.005]} material={toon('#FBF6EE')} />
        <mesh geometry={g.sph} scale={[0.05, 0.06, 0.03]} position={[0, 0, -0.02]} material={toon('#7A2A14', { emissive: '#C83A10', ei: 0.35 })} />
        <mesh geometry={g.sph} scale={[0.026, 0.032, 0.03]} position={[0, 0, -0.03]} material={toon('#0E0806')} />
        <mesh geometry={g.sph} scale={0.012} position={[0.014, 0.018, -0.045]} material={toon('#FFFFFF')} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.cone} scale={[0.012, 0.05, 0.012]} position={[0, sd * 0.19, -0.01]} rotation={[0, 0, sd > 0 ? 0 : Math.PI]} material={toon('#1A1210')} />)}</group>}
      {/* tilak */}
      {tilak === 'vaishnav' && <group position={[0, 0.62, -0.94]}>{[-1, 1].map((s) => <mesh key={s} geometry={g.box} scale={[0.05, 0.38, 0.02]} position={[s * 0.09, 0, 0]} rotation={[0, 0, s * -0.12]} material={toon('#FFFFFF')} />)}<mesh geometry={g.box} scale={[0.05, 0.3, 0.02]} material={toon('#E01E2A')} /></group>}
      {tilak === 'tripundra' && <group position={[0, 0.62, -0.92]}>{[0, 1, 2].map((i) => <mesh key={i} geometry={g.box} scale={[0.6, 0.045, 0.02]} position={[0, i * 0.09 - 0.09, 0]} material={toon(tilakC)} />)}{!third && <mesh geometry={g.sph} scale={0.06} position={[0, 0, -0.02]} material={toon('#E01E2A')} />}</group>}
      {tilak === 'red' && <mesh geometry={g.box} scale={[0.07, 0.34, 0.02]} position={[0, 0.62, -0.95]} material={toon('#E01E2A')} />}
    </group>
  );
};

/* ---------- headwear ---------- */
export type Head = 'kanya' | 'man' | 'woman' | 'hanuman' | 'kirit' | 'mukut' | 'asura' | 'sage' | 'deva' | 'helmet' | 'scarf' | 'band' | 'yama' | 'feather' | 'locks' | 'jata' | 'devi';
const Headwear: React.FC<{ kind: Head; hair: string; open?: boolean; hoops?: boolean; simple?: boolean }> = ({ kind, hair, open, hoops, simple }) => {
  const g = geo();
  const hairM = toon(hair);
  const moonG = useMemo(() => { const R = 0.6, r = 0.56, d = 0.18, xi = (d * d + R * R - r * r) / (2 * d), yi = Math.sqrt(R * R - xi * xi), t0 = Math.atan2(yi, xi), t1 = Math.atan2(yi, xi - d);
    const sh = new THREE.Shape(); const N = 40; for (let i = 0; i <= N; i++) { const t = t0 + (i / N) * (Math.PI * 2 - 2 * t0); i ? sh.lineTo(R * Math.cos(t), R * Math.sin(t)) : sh.moveTo(R * Math.cos(t), R * Math.sin(t)); }
    for (let i = N; i >= 0; i--) { const t = t1 + (i / N) * (Math.PI * 2 - 2 * t1); sh.lineTo(d + r * Math.cos(t), r * Math.sin(t)); }
    return new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); }, []);
  const gangaG = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.55, 0), new THREE.Vector3(0.12, 0.95, 0), new THREE.Vector3(0.45, 1.05, 0), new THREE.Vector3(0.78, 0.8, 0), new THREE.Vector3(1.0, 0.25, 0), new THREE.Vector3(1.12, -0.4, 0)]), 40, 0.07, 8), []);
  const kirit = useMemo(() => lathe([[1.08, 0], [1.12, 0.35], [0.95, 1.2], [0.75, 2.1], [0.45, 2.8], [0.2, 3.2], [0.01, 3.4]]), []);
  const dome = useMemo(() => lathe([[1.08, 0], [1.14, 0.4], [1.0, 1.0], [0.6, 1.5], [0.25, 1.75], [0.01, 2.2]]), []);
  return (
    <group>
      {kind !== 'sage' && kind !== 'band' && kind !== 'scarf' && kind !== 'locks' && kind !== 'jata' && kind !== 'devi' && <mesh geometry={g.halfS} scale={[1.07, 0.95, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} />}
      {(kind === 'kirit' || kind === 'hanuman' || kind === 'mukut' || kind === 'deva' || kind === 'asura') && <mesh geometry={g.sph} scale={[1.05, 1.3, 0.8]} position={[0, -0.4, 0.45]} material={hairM} />}
      {kind === 'kirit' && <group position={[0, 0.55, 0]}><Ink geo={kirit} mat={toon(GOLD)} w={0.03} />
        {[0.25, 1.0, 1.9, 2.7].map((y, i) => <mesh key={i} geometry={g.tor} scale={[[1.13, 0.97, 0.77, 0.47][i], [1.13, 0.97, 0.77, 0.47][i], 1.2]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
        {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * 0.42; return <mesh key={'p' + i} geometry={g.sph} scale={0.09} position={[Math.sin(a) * 1.15, 0.25, -Math.cos(a) * 1.15]} material={toon('#FFF8EA')} />; })}
        {[-1, 1].map((sd) => <mesh key={'w' + sd} geometry={g.cone} scale={[0.35, 1.1, 0.1]} position={[sd * 1.05, 0.8, -0.3]} rotation={[0, 0, sd * -0.35]} material={toon(GOLD_L)} />)}
        <mesh geometry={g.sph} scale={0.16} position={[0, 3.45, 0]} material={toon('#D3162A')} /><mesh geometry={g.sph} scale={0.22} position={[0, 1.2, -0.96]} material={toon('#D3162A')} /><mesh geometry={g.sph} scale={0.14} position={[0, 2.1, -0.72]} material={toon('#1E9A52')} /></group>}
      {kind === 'hanuman' && <group position={[0, 0.55, 0]}>{/* Hanuman: tall tiered gold crown studded with pearls and gems, front crest jewels, side flares, hanging pearl strings */}
        {[[1.12, 0, 0.42], [0.98, 0.42, 0.42], [0.8, 0.84, 0.4], [0.6, 1.24, 0.36], [0.4, 1.6, 0.3]].map(([r, y, hh], i) => <group key={'t' + i} position={[0, y, 0]}>
          <Ink geo={g.cyl} mat={toon(i % 2 ? GOLD_L : GOLD)} scale={[r, hh, r]} position={[0, hh / 2, 0]} w={0.025} />
          <mesh geometry={g.tor} scale={[r + 0.05, r + 0.05, 1.4]} position={[0, hh, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_D)} />
          {Array.from({ length: Math.round(10 + r * 14) }, (_, k) => { const a = (k / Math.round(10 + r * 14)) * Math.PI * 2; return <mesh key={k} geometry={g.sph} scale={0.065 + r * 0.02} position={[Math.sin(a) * (r + 0.04), 0.12, -Math.cos(a) * (r + 0.04)]} material={toon('#FFF8EA')} />; })}
          {[0, -0.9, 0.9].map((a, k) => <mesh key={'gm' + k} geometry={g.sph} scale={[0.13 + r * 0.06, 0.15 + r * 0.06, 0.08]} position={[Math.sin(a) * (r + 0.02), hh * 0.55, -Math.cos(a) * (r + 0.02)]} rotation={[0, -a, 0]} material={toon(k === 0 ? '#D3162A' : '#1E9A52')} />)}
        </group>)}
        {/* front crest (makara-shaped plate) with a big ruby, pearls around */}
        <group position={[0, 0.85, -1.0]}>
          <mesh geometry={g.sph} scale={[0.6, 0.66, 0.12]} material={toon(GOLD_L)} />
          <mesh geometry={g.sph} scale={[0.26, 0.32, 0.12]} position={[0, 0.02, -0.06]} material={toon('#D3162A')} />
          {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <mesh key={k} geometry={g.sph} scale={0.07} position={[Math.sin(a) * 0.48, Math.cos(a) * 0.54, -0.08]} material={toon('#FFF8EA')} />; })}
        </group>
        {/* top finial: lotus bud + kalash spike */}
        <mesh geometry={g.sph} scale={[0.26, 0.3, 0.26]} position={[0, 2.12, 0]} material={toon(GOLD_L)} />
        <mesh geometry={g.cone} scale={[0.13, 0.5, 0.13]} position={[0, 2.55, 0]} material={toon(GOLD)} />
        <mesh geometry={g.sph} scale={0.09} position={[0, 2.82, 0]} material={toon('#D3162A')} />
        {/* side flares + hanging pearl strings over the ears */}
        {[-1, 1].map((sd) => <group key={'sf' + sd}>
          <mesh geometry={g.cone} scale={[0.4, 1.15, 0.1]} position={[sd * 1.15, 0.75, -0.2]} rotation={[0, sd * 0.3, sd * -0.45]} material={toon(GOLD_L)} />
          <mesh geometry={g.sph} scale={0.12} position={[sd * 1.22, 0.55, -0.32]} material={toon('#D3162A')} />
          {[-0.25, 0, 0.25].map((dz, k) => <group key={k}>{Array.from({ length: 6 }, (_, j) => <mesh key={j} geometry={g.sph} scale={0.06} position={[sd * (1.14 + k * 0.02), -0.05 - j * 0.15, -0.15 + dz]} material={toon('#FFF8EA')} />)}</group>)}
        </group>)}
      </group>}
      {(kind === 'mukut' || kind === 'deva') && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon(GOLD)} w={0.03} /><mesh geometry={g.sph} scale={0.2} position={[0, 0.7, -1.02]} material={toon('#D3162A')} />{kind === 'mukut' && <mesh geometry={g.cone} scale={[0.25, 0.9, 0.25]} position={[0, 2.5, 0]} material={toon(GOLD_L)} />}</group>}
      {kind === 'asura' && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon('#3A2A3A')} w={0.03} /><mesh geometry={g.tor} scale={[1.12, 1.12, 2]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]} material={toon(GOLD_D)} />{[-1, 1].map((s) => <mesh key={s} geometry={g.cone} scale={[0.25, 1.3, 0.25]} position={[s * 0.8, 1.2, 0]} rotation={[0, 0, s * -0.5]} material={toon('#E8DCC8')} />)}</group>}
      {kind === 'feather' && <group position={[0, 0.55, 0]}>{/* Krishna: gold crown + peacock feather */}
        <Ink geo={dome} mat={toon(GOLD)} w={0.03} /><mesh geometry={g.tor} scale={[1.12, 1.12, 1.3]} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
        <mesh geometry={g.sph} scale={0.2} position={[0, 0.5, -1.08]} material={toon('#1E9A52')} />
        <group position={[0.3, 0.9, 0.25]} rotation={[0.35, 0, -0.35]}>
          <mesh geometry={g.cyl} scale={[0.04, 1.2, 0.04]} position={[0, 0.5, 0]} material={toon('#C8B070')} />
          <mesh geometry={g.sph} scale={[0.55, 0.95, 0.1]} position={[0, 1.35, 0]} material={toon('#1E7A4A')} />
          <mesh geometry={g.sph} scale={[0.34, 0.46, 0.12]} position={[0, 1.5, -0.02]} material={toon('#1E6AB8')} />
          <mesh geometry={g.sph} scale={[0.2, 0.26, 0.14]} position={[0, 1.55, -0.04]} material={toon('#E8B020')} />
          <mesh geometry={g.sph} scale={[0.1, 0.13, 0.16]} position={[0, 1.58, -0.06]} material={toon('#0E1A5A')} />
        </group>
        <mesh geometry={g.sph} scale={[1.05, 1.25, 0.8]} position={[0, -0.95, 0.45]} material={hairM} /></group>}
      {kind === 'locks' && <>{/* Ekalavya: matted locks, cloth headband with a feather */}
        <mesh geometry={g.halfS} scale={[1.1, 1.0, 1.08]} position={[0, 0.25, 0.1]} rotation={[-0.35, 0, 0]} material={hairM} />
        {Array.from({ length: 9 }, (_, k) => { const a = (k / 8) * Math.PI - Math.PI / 2; return <mesh key={k} geometry={g.cap} scale={[0.2, 0.9 + (k % 3) * 0.2, 0.2]} position={[Math.sin(a) * 0.95, -0.9 - (k % 2) * 0.2, 0.45 + Math.cos(a) * 0.5]} rotation={[0.15, 0, -Math.sin(a) * 0.2]} material={hairM} />; })}
        <mesh geometry={g.tor} scale={[1.08, 1.08, 1.6]} position={[0, 0.42, 0.05]} rotation={[Math.PI / 2 - 0.12, 0, 0]} material={toon('#B8281E')} />
        <group position={[0.75, 1.0, 0.6]} rotation={[0.3, 0, -0.5]}><mesh geometry={g.sph} scale={[0.14, 0.75, 0.05]} material={toon('#F2E8D8')} /><mesh geometry={g.box} scale={[0.02, 1.3, 0.02]} material={toon('#5A3A1A')} /></group></>}
      {kind === 'jata' && <>{/* Shiva: tall coiled matted-hair bun (jata-mukut) with rudraksh band, crescent moon, Ganga springing from the top, long locks on back and shoulders */}
        <mesh geometry={g.halfS} scale={[1.06, 0.92, 1.06]} position={[0, 0.34, 0.2]} rotation={[-0.62, 0, 0]} material={hairM} />
        {[0, 1, 2, 3].map((k) => <mesh key={k} geometry={g.tor} scale={[0.78 - k * 0.13, 0.78 - k * 0.13, 1.9]} position={[0, 1.15 + k * 0.42, 0.25]} rotation={[Math.PI / 2, 0, k * 0.6]} material={hairM} />)}
        <mesh geometry={g.sph} scale={[0.62, 1.0, 0.6]} position={[0, 1.6, 0.25]} material={hairM} />
        <mesh geometry={g.sph} scale={[0.32, 0.4, 0.32]} position={[0, 2.75, 0.25]} material={hairM} />
        {Array.from({ length: 46 }, (_, i) => { const t = i / 46, a = t * Math.PI * 2 * 2.6, rr = 0.8 - t * 0.42; return <mesh key={'r' + i} geometry={g.sph} scale={0.1} position={[Math.cos(a) * rr, 1.05 + t * 1.5, 0.25 + Math.sin(a) * rr]} material={toon('#7A3A1A')} />; })}
        {!simple && <group position={[1.05, 1.5, -0.62]} rotation={[0, -0.35, 0]} scale={[-1.15, 1.15, 1.15]}><mesh geometry={moonG} rotation={[0, 0, 3.3]} material={toon('#F4F6FF', { emissive: '#C8D8FF', ei: 0.5 })} /></group>}
        {!simple && <group position={[0, 2.95, 0.25]}>{[0].map((k) => <mesh key={k} geometry={gangaG} scale={[-0.85, 0.9, 0.85]} rotation={[0, 0.5, 0]} material={toon('#9CD8FF', { emissive: '#5AB0F0', ei: 0.45 })} />)}
          <mesh geometry={g.sph} scale={[0.2, 0.14, 0.2]} material={toon('#E4F4FF', { emissive: '#9AD0F8', ei: 0.5 })} />
          {Array.from({ length: 7 }, (_, i) => <mesh key={'d' + i} geometry={g.sph} scale={0.05 + (i % 3) * 0.015} position={[Math.cos(i * 0.9) * 0.28, 0.55 + (i % 4) * 0.14, Math.sin(i * 0.9) * 0.2]} material={toon('#E4F4FF', { emissive: '#9AD0F8', ei: 0.5 })} />)}</group>}
        <mesh geometry={g.sph} scale={[1.35, 3.4, 0.7]} position={[0, -2.6, 0.85]} material={hairM} />
        {[-1, 1].map((sd) => <group key={sd}>{[0, 1, 2, 3].map((k) => <mesh key={k} geometry={g.cap} scale={[0.22, 1.9 + k * 0.35, 0.22]} position={[sd * (1.05 + k * 0.17), -2.4 - k * 0.3, 0.45 + k * 0.2]} rotation={[0.12, 0, sd * (0.1 + k * 0.08)]} material={hairM} />)}</group>)}
      </>}
      {kind === 'man' && <>{/* present-day man: short neat black hair with a side part, slight volume on top, trimmed sideburns */}
        <mesh geometry={g.halfS} scale={[1.08, 0.98, 1.07]} position={[0, 0.3, 0.12]} rotation={[-0.42, 0, 0]} material={hairM} />
        <mesh geometry={g.sph} scale={[0.62, 0.3, 0.55]} position={[-0.25, 1.05, -0.25]} rotation={[0, 0, 0.25]} material={hairM} />
        <mesh geometry={g.sph} scale={[1.02, 0.95, 0.85]} position={[0, -0.05, 0.38]} material={hairM} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.box} scale={[0.1, 0.42, 0.22]} position={[sd * 1.0, -0.15, -0.2]} material={hairM} />)}
      </>}
      {kind === 'woman' && <>{/* present-day woman: neat black hair, middle parting with sindoor, low bun with a gajra (white flower string) */}
        <mesh geometry={g.halfS} scale={[1.08, 0.98, 1.08]} position={[0, 0.28, 0.12]} rotation={[-0.5, 0, 0]} material={hairM} />
        <mesh geometry={g.box} scale={[0.06, 0.02, 0.3]} position={[0, 0.98, -0.82]} rotation={[-1.0, 0, 0]} material={toon('#D8141E')} />
        <mesh geometry={g.sph} scale={[1.04, 1.0, 0.9]} position={[0, -0.05, 0.36]} material={hairM} />
        <mesh geometry={g.sph} scale={[0.62, 0.55, 0.5]} position={[0, -0.45, 1.15]} material={hairM} />
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.1} position={[Math.cos(a) * 0.6, -0.45 + Math.sin(a) * 0.52, 1.3]} material={toon('#FFFFFF')} />; })}
      </>}
      {(kind === 'devi' || kind === 'kanya') && <>{/* Devi: neat black hair with a middle parting filled with sindoor, small jewelled gold crown, long hair to the waist, gold maang-tikka */}
        <mesh geometry={g.halfS} scale={[1.07, 0.97, 1.07]} position={[0, 0.28, 0.12]} rotation={[-0.5, 0, 0]} material={hairM} />
        <mesh geometry={g.box} scale={[0.06, 0.02, 0.3]} position={[0, 0.98, -0.82]} rotation={[-1.0, 0, 0]} material={toon('#D8141E')} />
        <mesh geometry={g.sph} scale={[1.2, 2.9, 0.62]} position={[0, -2.1, 0.8]} material={hairM} />
        {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.26, 1.7, 0.24]} position={[sd * 0.98, -1.75, 0.65]} rotation={[0.1, 0, sd * 0.08]} material={hairM} /><mesh geometry={g.cap} scale={[0.3, 1.5, 0.22]} position={[sd * 1.25, -2.4, 0.25]} rotation={[0.2, 0, sd * 0.2]} material={hairM} /></group>)}
        {kind === 'kanya' && <KanyaCrown />}
        {kind === 'devi' && <group position={[0, 0.5, 0.1]} scale={0.8}>{/* Devi mukut (user: 20% smaller): rounded gold cap with a tall arched front crest (prabha), red centre jewel, pearls, small finial */}
          <Ink geo={dome} mat={toon(GOLD)} w={0.03} />
          <mesh geometry={g.tor} scale={[1.12, 1.12, 1.4]} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
          <group position={[0, 0.45, -0.85]} rotation={[-0.2, 0, 0]} scale={0.78}>
            <mesh geometry={g.cyl} scale={[1.15, 0.08, 1.15]} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
            <mesh geometry={g.tor} scale={[1.2, 1.2, 1.2]} position={[0, 0.25, -0.05]} material={toon(GOLD_L)} />
            <mesh geometry={g.tor} scale={[0.8, 0.8, 1.0]} position={[0, 0.25, -0.08]} material={toon(GOLD_D)} />
            {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return <mesh key={i} geometry={g.cone} scale={[0.1, 0.32, 0.06]} position={[Math.cos(a) * 1.32, 0.25 + Math.sin(a) * 1.32, -0.05]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L)} />; })}
            <mesh geometry={g.sph} scale={[0.26, 0.32, 0.1]} position={[0, 0.55, -0.1]} material={toon('#D3162A')} />
            {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.12, 0.15, 0.07]} position={[sd * 0.55, 0.45, -0.1]} material={toon('#1E9A52')} />)}
            {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 8); return <mesh key={'pp' + i} geometry={g.sph} scale={0.05} position={[Math.cos(a) * 1.0, 0.25 + Math.sin(a) * 1.0, -0.1]} material={toon('#FFF8EA')} />; })}
          </group>
          <mesh geometry={g.cone} scale={[0.22, 0.9, 0.22]} position={[0, 2.45, 0]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.13} position={[0, 2.95, 0]} material={toon('#D3162A')} />
          <group position={[0, 0.9, 0.95]}>{/* prabha: round gold chakra behind the crown */}
            <mesh geometry={g.cyl} scale={[1.95, 0.08, 1.95]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_D)} />
            <mesh geometry={g.tor} scale={[1.95, 1.95, 1.4]} material={toon(GOLD_L)} /><mesh geometry={g.tor} scale={[1.45, 1.45, 1.0]} position={[0, 0, -0.05]} material={toon(GOLD)} />
            {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <mesh key={i} geometry={g.cone} scale={[0.16, 0.42, 0.06]} position={[Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L)} />; })}
            {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={'g' + i} geometry={g.sph} scale={0.09} position={[Math.cos(a) * 1.7, Math.sin(a) * 1.7, -0.06]} material={toon(i % 2 ? '#D3162A' : '#1E9A52')} />; })}
          </group>
          {Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * 0.28; return <mesh key={'p' + i} geometry={g.sph} scale={0.08} position={[Math.sin(a) * 1.15, 0.12, -Math.cos(a) * 1.15]} material={toon('#FFF8EA')} />; })}
        </group>}
        <mesh geometry={g.box} scale={[0.03, 0.4, 0.03]} position={[0, 0.88, -0.98]} rotation={[0.35, 0, 0]} material={toon(GOLD)} />
        <mesh geometry={g.sph} scale={[0.1, 0.12, 0.06]} position={[0, 0.66, -1.03]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.05} position={[0, 0.66, -1.09]} material={toon('#D3162A')} />
      </>}
      {kind === 'helmet' && <group position={[0, 0.35, 0]}><mesh geometry={g.halfS} scale={[1.16, 1.1, 1.16]} material={toon('#8A6A3A')} /><mesh geometry={g.tor} scale={[1.16, 1.16, 2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#5A4022')} /><mesh geometry={g.cone} scale={[0.18, 0.7, 0.18]} position={[0, 1.4, 0]} material={toon('#5A4022')} /><mesh geometry={g.box} scale={[0.14, 0.9, 0.12]} position={[0, -0.25, -1.12]} material={toon('#5A4022')} /></group>}
      {kind === 'scarf' && <group><mesh geometry={g.halfS} scale={[1.12, 1.05, 1.1]} position={[0, 0.25, 0.1]} rotation={[-0.3, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[1.08, 1.0, 0.95]} position={[0, -0.75, 0.15]} material={hairM} /><mesh geometry={g.sph} scale={[0.4, 0.3, 0.8]} position={[0.8, 0.6, 0.8]} rotation={[0.3, 0.3, 0.5]} material={hairM} /></group>}
      {kind === 'band' && <><mesh geometry={g.halfS} scale={[1.07, 0.9, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[0.55, 0.62, 0.55]} position={[0, 1.2, 0.25]} material={hairM} /><mesh geometry={g.tor} scale={[0.5, 0.5, 1.5]} position={[0, 1.0, 0.25]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} /><mesh geometry={g.tor} scale={[1.1, 1.1, 1.3]} position={[0, 0.45, 0.05]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={toon(GOLD)} /><mesh geometry={g.sph} scale={0.13} position={[0, 0.5, -1.1]} material={toon('#1E9A52')} /><mesh geometry={g.sph} scale={[1.05, 1.2, 0.75]} position={[0, -0.6, 0.5]} material={hairM} /></>}
      {kind === 'yama' && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon('#C8901E')} w={0.03} />{[0.3, 1.0].map((y, i) => <mesh key={i} geometry={g.tor} scale={[[1.15, 1.0][i], [1.15, 1.0][i], 1.3]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
        {Array.from({ length: 5 }, (_, i) => { const a = (i - 2) * 0.5; return <mesh key={i} geometry={g.cone} scale={[0.2, 0.9, 0.12]} position={[Math.sin(a) * 1.0, 1.55, -Math.cos(a) * 1.0]} rotation={[-0.25, 0, -a * 0.4]} material={toon(GOLD)} />; })}
        <mesh geometry={g.sph} scale={0.24} position={[0, 0.75, -1.06]} material={toon('#D3162A')} /><mesh geometry={g.cone} scale={[0.3, 1.1, 0.3]} position={[0, 2.6, 0]} material={toon(GOLD_L)} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.cone} scale={[0.22, 0.9, 0.22]} position={[sd * 1.05, 1.2, 0.1]} rotation={[0, 0, sd * -0.9]} material={toon('#E8DCC8')} />)}
        <mesh geometry={g.sph} scale={[1.05, 1.3, 0.8]} position={[0, -0.95, 0.45]} material={hairM} /></group>}
      {kind === 'sage' && <><mesh geometry={g.halfS} scale={[1.07, 0.9, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[0.5, 0.6, 0.5]} position={[0, 1.15, 0.2]} material={hairM} /><mesh geometry={g.sph} scale={[1.05, 1.35, 0.8]} position={[0, -0.5, 0.45]} material={hairM} />
        <mesh geometry={g.tor} scale={[0.46, 0.46, 1.6]} position={[0, 0.88, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#5A2E16')} />
        {open && <>{/* long open hair down the back + a lock over each shoulder */}
          <mesh geometry={g.sph} scale={[1.12, 2.0, 0.62]} position={[0, -1.55, 0.72]} material={hairM} />
          {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.26, 1.25, 0.24]} position={[sd * 1.05, -1.75, -0.05]} rotation={[0.12, 0, sd * 0.12]} material={hairM} /><mesh geometry={g.cap} scale={[0.2, 1.05, 0.2]} position={[sd * 1.3, -1.85, 0.15]} rotation={[0.1, 0, sd * 0.22]} material={hairM} /></group>)}</>}</>}
      {/* earrings */}
      {[-1, 1].map((s) => kind === 'devi' ? <group key={s} position={[s * 1.06, -0.3, 0.05]}><mesh geometry={g.sph} scale={0.09} material={toon(GOLD_L)} /><mesh geometry={g.cone} scale={[0.17, 0.25, 0.17]} position={[0, -0.25, 0]} rotation={[Math.PI, 0, 0]} material={toon(GOLD)} />{Array.from({ length: 6 }, (_, i) => <mesh key={i} geometry={g.sph} scale={0.035} position={[Math.cos(i) * 0.17, -0.4, Math.sin(i) * 0.17]} material={toon('#FFF8EA')} />)}</group> : hoops ? <mesh key={s} geometry={g.tor} scale={[0.22, 0.26, 0.55]} position={[s * 1.0, -0.72, -0.1]} rotation={[0, s * 0.5, 0]} material={toon(GOLD)} /> : <mesh key={s} geometry={g.tor} scale={[0.22, 0.22, 2]} position={[s * 1.02, -0.45, 0.05]} rotation={[0, Math.PI / 2, 0]} material={toon(GOLD)} />)}
    </group>
  );
};

/* ---------- full character ---------- */
export type Look = {
  skin: string; skinD: string; build?: number; height?: number;
  head: Head; hair: string; tilak: 'vaishnav' | 'tripundra' | 'red' | 'none'; beard?: string; mustache?: string; mustacheUp?: boolean; fangs?: boolean; eyeC?: string; blind?: boolean; beardLong?: boolean;
  dhoti: string; dhotiD: string; sash?: string; chest?: 'bare' | 'armor' | 'kavach' | 'robe' | 'drape'; robe?: string; drape?: string; quiver?: boolean; janeu?: boolean; mono?: string; malas?: number; heads?: number; hairOpen?: boolean; thirdEye?: boolean; rudraArms?: boolean; print?: 'leopard'; belt?: string; hoops?: boolean; faceSkins?: string[]; tilakC?: string; female?: boolean; blouse?: string; border?: string; gaja?: boolean; belly?: number; headScale?: number; onlyHead?: boolean; still?: boolean; crownScale?: number; beak?: string; hideHead?: boolean; neckC?: string; snake?: boolean; tiger?: boolean; vanara?: string; tail?: string; panch?: boolean; kneeDhoti?: boolean; shawl?: string;
  necklace?: 'gold' | 'rudraksh' | 'vaijayanti' | 'garland' | 'none'; halo?: string; haloStyle?: 'ring' | 'sun' | 'glow';
};
export type Pose = { arms: ArmPose[]; kneel?: number; sit?: number; bench?: 'shiva' | 'devi'; benchH?: number; walk?: number; lean?: number; headTilt?: number; headTurn?: number; bob?: number };
/** Vasuki: a cobra coiled around the neck, hood raised over the right shoulder */
const SnakeNeck: React.FC<{ b: number; h: number; f: number; hood?: boolean }> = ({ b, h, f, hood = true }) => {
  const g = geo();
  const y0 = 3.95 * h;
  const body = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // tail hangs over the left chest, rises to the neck, one full coil around the neck, head rises on the right side
    pts.push(new THREE.Vector3(-0.55 * b, 2.6 * h, -1.05 * b), new THREE.Vector3(-0.75 * b, 3.2 * h, -0.95 * b));
    for (let i = 0; i <= 80; i++) { const t = i / 80, a = Math.PI * 1.25 + t * Math.PI * 6.05; pts.push(new THREE.Vector3(Math.cos(a) * (0.66 + t * 0.12), y0 - 0.15 + t * 0.42, Math.sin(a) * (0.64 + t * 0.12))); }
    if (hood) pts.push(new THREE.Vector3(1.0, y0 + 0.35, -0.45), new THREE.Vector3(1.38, y0 + 0.75, -0.55), new THREE.Vector3(1.53, y0 + 1.05, -0.6));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, 0.12, 10);
  }, [b, h, hood]);
  const tail = useMemo(() => new THREE.ConeGeometry(0.15, 0.7, 10), []);
  const sway = Math.sin(f / 24) * 0.05;
  return <group>
    <mesh geometry={body} material={toon('#1F7A5E')} />
    {Array.from({ length: 60 }, (_, i) => { const t = i / 60, a = Math.PI * 1.25 + t * Math.PI * 6.05; return <mesh key={'sc' + i} geometry={g.sph} scale={[0.07, 0.035, 0.07]} position={[Math.cos(a) * (0.77 + t * 0.12), y0 - 0.12 + t * 0.42 + 0.06, Math.sin(a) * (0.75 + t * 0.12)]} material={toon(i % 2 ? '#A8D84A' : '#0E3A2A')} />; })}
    <mesh geometry={tail} position={[-0.5 * b, 2.3 * h, -1.07 * b]} rotation={[0.15, 0, 3.0]} material={toon('#1F7A5E')} />
    {hood && <>{/* hood: upright beside the face (below eye level), cobra hood with dark rim, pale belly scales + spectacle mark; tapered head, yellow slit eyes, forked red tongue */}
    <group position={[1.55, y0 + 1.45, -0.62]} rotation={[0.08, sway - 0.15, -0.08]}>
      <mesh geometry={g.sph} scale={[0.36, 0.55, 0.1]} material={toon('#0E3A2A')} />
      <mesh geometry={g.sph} scale={[0.31, 0.5, 0.11]} position={[0, 0, -0.02]} material={toon('#1F7A5E')} />
      <mesh geometry={g.sph} scale={[0.18, 0.42, 0.07]} position={[0, -0.06, -0.08]} material={toon('#E2D49A')} />
      {[-0.32, -0.2, -0.08, 0.04].map((y) => <mesh key={y} geometry={g.box} scale={[0.3, 0.012, 0.02]} position={[0, y, -0.18]} material={toon('#B8A870')} />)}
      <mesh geometry={g.tor} scale={[0.08, 0.06, 0.4]} position={[0, 0.2, -0.15]} material={toon('#1E3A2A')} />
      <group position={[0, 0.58, -0.14]} rotation={[-0.2, 0, 0]} scale={1.35}>
        <mesh geometry={g.sph} scale={[0.15, 0.11, 0.26]} material={toon('#1F7A5E')} />
        <mesh geometry={g.sph} scale={[0.1, 0.06, 0.12]} position={[0, -0.02, -0.18]} material={toon('#1F7A5E')} />
        {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.sph} scale={[0.04, 0.035, 0.035]} position={[sd * 0.1, 0.04, -0.1]} material={toon('#F2C020')} /><mesh geometry={g.box} scale={[0.008, 0.03, 0.01]} position={[sd * 0.1, 0.04, -0.13]} material={toon('#111111')} /></group>)}
        <group position={[0, -0.04, -0.29]} scale={[1.6, 1.6, 1.4 * (0.6 + 0.4 * Math.abs(Math.sin(f / 4)))]}>
          <mesh geometry={g.box} scale={[0.022, 0.014, 0.16]} position={[0, 0, -0.08]} material={toon('#D81E2A')} />
          {[-1, 1].map((sd) => <mesh key={sd} geometry={g.box} scale={[0.016, 0.012, 0.09]} position={[sd * 0.025, 0, -0.2]} rotation={[0, sd * 0.45, 0]} material={toon('#D81E2A')} />)}
        </group>
      </group>
    </group></>}
  </group>;
};
/** capsule limb between two points (r0 at a, r1 at b, built from two tapered halves) */
const Limb: React.FC<{ a: V3; b: V3; r: number; r1?: number; mat: THREE.Material; w?: number }> = ({ a, b, r, r1, mat, w = 0.04 }) => {
  const g = geo();
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  const rr = r1 ?? r, half = len / 2;
  return <group position={[A.x, A.y, A.z]} rotation={[e.x, e.y, e.z]}>
    <Ink geo={g.cap} mat={mat} position={[0, half * 0.5, 0]} scale={[r, Math.max(0.05, half * 0.5), r]} w={w} />
    <Ink geo={g.cap} mat={mat} position={[0, half * 1.5, 0]} scale={[(r + rr) / 2, Math.max(0.05, half * 0.5), (r + rr) / 2]} w={w} />
    <Ink geo={g.sph} mat={mat} position={[0, len, 0]} scale={rr} w={w} />
  </group>;
};
/** human foot at the ankle: heel, arch, ball and five toes; dir = yaw (0 = toes toward -z), pitch tilts the sole */
const Foot: React.FC<{ at: V3; skin: THREE.Material; yaw?: number; pitch?: number; roll?: number; anklet?: boolean; alta?: boolean; mirror?: boolean }> = ({ at, skin, yaw = 0, pitch = 0, roll = 0, anklet = true, alta, mirror }) => {
  const g = geo();
  return <group position={at} rotation={[pitch, yaw, roll, 'YXZ'] as any} scale={[mirror ? -1 : 1, 1, 1]}>
    <Ink geo={g.sph} mat={skin} position={[0, -0.12, 0.14]} scale={[0.32, 0.3, 0.38]} w={0.035} />
    <Ink geo={g.sph} mat={skin} position={[0, -0.22, -0.45]} scale={[0.37, 0.2, 0.78]} w={0.035} />
    {/* big toe (inner side) + four smaller toes, with pale nails */}
    {[[-0.24, 0.13, 0.11, 0.17], [-0.06, 0.09, 0.085, 0.13], [0.07, 0.085, 0.08, 0.12], [0.19, 0.078, 0.072, 0.1], [0.29, 0.07, 0.065, 0.09]].map(([x, r, ry, rz], i) => <group key={i}>
      <Ink geo={g.sph} mat={skin} position={[x as number, -0.26, -1.2 + (i === 0 ? -0.04 : i * 0.06)]} scale={[r as number, ry as number, rz as number]} w={0.02} />
      <mesh geometry={g.sph} position={[x as number, -0.2, -1.2 + (i === 0 ? -0.08 : i * 0.06 - 0.05)]} scale={[(r as number) * 0.6, 0.03, (rz as number) * 0.45]} material={toon('#F4C8C0')} />
      {alta && i === 1 && <mesh geometry={g.tor} position={[x as number, -0.26, -1.1]} scale={[0.1, 0.1, 0.5]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />}</group>)}
    {alta && <mesh geometry={g.sph} position={[0, -0.36, -0.4]} scale={[0.35, 0.04, 0.75]} material={toon('#C8141E')} />}
    {anklet && <mesh geometry={g.tor} scale={[0.36, 0.36, 1.6]} position={[0, 0.12, 0.08]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />}
  </group>;
};
/** Garuda's hooked eagle beak, covering the nose and mouth (upper hooked mandible + lower jaw), with nostril slit */
/** Hanuman's gada (user reference): smooth gold globe with meridian bands, raised arrow-ray ornaments, equator band,
 *  spike finial; ornate collar + neck rings; thick handle with engraved diamond pattern; ring collar and knob at the butt */
const diamondTex = () => canvasTex('gadaDiamond', 256, (c, S) => {
  c.fillStyle = '#D8A230'; c.fillRect(0, 0, S, S);
  c.strokeStyle = '#8A5E14'; c.lineWidth = 6;
  for (let k = -S; k < S * 2; k += S / 4) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k + S, S); c.stroke(); c.beginPath(); c.moveTo(k, S); c.lineTo(k + S, 0); c.stroke(); }
  c.fillStyle = 'rgba(255,236,150,0.55)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc((i + 0.5) * S / 4, (j + 0.5) * S / 4 - S / 8 * 0, 6, 0, 7); c.fill(); }
});
const GadaH: React.FC = () => {
  const g = geo();
  const handle = useMemo(() => { const t = diamondTex(); t.repeat.set(2, 5); return toon('#FFFFFF', { map: t, key: 'gadaHandle' }); }, []);
  const R = 1.35, cy = 6.4;
  const meridian = useMemo(() => new THREE.TorusGeometry(R * 1.01, 0.045, 6, 64), []);
  return <group rotation={[Math.PI, 0, 0]} scale={0.78}>
    {/* butt knob + collar */}
    <Ink geo={g.sph} mat={toon(GOLD)} scale={0.34} position={[0, -1.25, 0]} w={0.03} />
    <mesh geometry={g.cyl} scale={[0.42, 0.45, 0.42]} position={[0, -0.75, 0]} material={toon(GOLD_D)} />
    {[-0.98, -0.52].map((y) => <mesh key={y} geometry={g.tor} scale={[0.43, 0.43, 1.2]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
    {/* engraved handle (slightly tapered) */}
    <mesh scale={[1, 1, 1]} position={[0, 2.0, 0]} material={handle}><cylinderGeometry args={[0.27, 0.32, 5.0, 20]} /></mesh>
    {/* neck: ornate collar + rings */}
    <mesh geometry={g.cyl} scale={[0.4, 0.5, 0.4]} position={[0, 4.75, 0]} material={toon(GOLD_D)} />
    {[4.5, 5.0].map((y) => <mesh key={y} geometry={g.tor} scale={[0.42, 0.42, 1.3]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
    <mesh geometry={g.cyl} scale={[0.22, 0.45, 0.22]} position={[0, 5.3, 0]} material={toon(GOLD)} />
    <mesh scale={[1, 1, 1]} position={[0, 5.4, 0]} material={toon(GOLD_L)}><cylinderGeometry args={[0.7, 0.28, 0.5, 20]} /></mesh>
    {/* globe */}
    <Ink geo={g.sph} mat={toon(GOLD)} scale={[R, R * 1.02, R]} position={[0, cy, 0]} w={0.025} />
    {[0, 1, 2, 3].map((k) => <mesh key={'m' + k} geometry={meridian} position={[0, cy, 0]} rotation={[0, (k * Math.PI) / 4, 0]} material={toon(GOLD_D)} />)}
    <mesh geometry={g.tor} scale={[R + 0.05, R + 0.05, 2.4]} position={[0, cy + 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
    {/* arrow-ray ornaments radiating up from the lower globe in each segment */}
    {Array.from({ length: 8 }, (_, k) => { const a = ((k + 0.5) / 8) * Math.PI * 2; return <group key={'r' + k} rotation={[0, a, 0]}>
      {[-0.28, 0, 0.28].map((d, j) => <group key={j} position={[0, cy, 0]} rotation={[0, d, 0]}>
        <group rotation={[0, 0, 0]} position={[0, 0, 0]}>
          <mesh geometry={g.cone} scale={[0.07, 0.6, 0.04]} position={[0, -0.25 + (j === 1 ? 0.12 : 0), R * 0.99]} rotation={[0.25, 0, 0]} material={toon(GOLD_L)} />
        </group>
      </group>)}
      <mesh geometry={g.sph} scale={0.09} position={[Math.sin(0) * 0, cy - 0.7, R * 0.82]} material={toon(GOLD_L)} />
    </group>; })}
    {/* small bead drops at the band */}
    {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <mesh key={'b' + k} geometry={g.sph} scale={0.1} position={[Math.sin(a) * (R + 0.12), cy - 0.05, Math.cos(a) * (R + 0.12)]} material={toon(GOLD_D)} />; })}
    {/* top finial: collar + spike */}
    <mesh geometry={g.cyl} scale={[0.36, 0.22, 0.36]} position={[0, cy + R + 0.05, 0]} material={toon(GOLD_L)} />
    <mesh geometry={g.tor} scale={[0.36, 0.36, 1.2]} position={[0, cy + R + 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_D)} />
    <mesh geometry={g.cone} scale={[0.22, 0.95, 0.22]} position={[0, cy + R + 0.65, 0]} material={toon(GOLD)} />
  </group>;
};
/** Kanya (Bal) Vaishnavi crown (user reference photo): tall pointed jewelled gold kirit plate, rows of red and green gems,
 *  pearl edge, gold band round the head, small finial */
const KanyaCrown: React.FC = () => {
  const g = geo();
  const plate = useMemo(() => { const sh = new THREE.Shape(); // (whole crown scaled 0.6 below) sh.moveTo(-1.15, 0); sh.bezierCurveTo(-1.25, 1.1, -0.9, 1.9, 0, 2.9); sh.bezierCurveTo(0.9, 1.9, 1.25, 1.1, 1.15, 0); sh.lineTo(-1.15, 0);
    return new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.05, bevelSegments: 2 }); }, []);
  const gems: [number, number, string, number][] = [[0, 0.55, '#D3162A', 0.2], [-0.55, 0.45, '#1E9A52', 0.13], [0.55, 0.45, '#1E9A52', 0.13], [0, 1.25, '#1E9A52', 0.16], [-0.42, 1.1, '#D3162A', 0.12], [0.42, 1.1, '#D3162A', 0.12], [0, 1.9, '#D3162A', 0.15], [-0.85, 0.85, '#D3162A', 0.1], [0.85, 0.85, '#D3162A', 0.1], [0, 2.45, '#1E9A52', 0.1]];
  return <group position={[0, 0.55, 0]} scale={[1, 0.62, 1]}>
    <mesh geometry={g.tor} scale={[1.1, 1.1, 1.6]} position={[0, 0.05, 0.05]} rotation={[Math.PI / 2 - 0.12, 0, 0]} material={toon(GOLD)} />
    <group position={[0, -0.05, -0.92]} rotation={[-0.18, 0, 0]}>
      <Ink geo={g.sph} mat={toon('#D89A22')} scale={[1.18, 1.45, 0.12]} position={[0, 1.05, 0.02]} w={0.03} /><Ink geo={g.cone} mat={toon('#D89A22')} scale={[0.85, 1.5, 0.12]} position={[0, 2.35, 0.02]} w={0.03} />
      {gems.map(([x, y, c, r], i) => <mesh key={i} geometry={g.sph} scale={[r, r * 1.25, r * 0.6]} position={[x, y, -0.18]} material={toon(c)} />)}
      {Array.from({ length: 22 }, (_, i) => { const t = i / 21, a = Math.PI * t; const x = -Math.cos(a) * 1.08, y = Math.sin(a) * 2.6 * (0.55 + 0.45 * Math.sin(a)); return <mesh key={'p' + i} geometry={g.sph} scale={0.06} position={[x, y, -0.16]} material={toon('#FFF8EA')} />; })}
      <mesh geometry={g.cone} scale={[0.12, 0.5, 0.12]} position={[0, 3.15, 0]} material={toon(GOLD_L)} />
    </group>
  </group>;
};
const Beak: React.FC<{ c: string }> = ({ c }) => {
  const g = geo();
  return <group position={[0, -0.12, -1.0]} scale={1.5}>
    {/* upper mandible: broad at the face, narrowing forward and down, hooked tip */}
    <mesh geometry={g.cone} position={[0, -0.12, -0.32]} rotation={[-Math.PI / 2 - 0.55, 0, 0]} scale={[0.3, 0.75, 0.24]} material={toon(c)} />
    <mesh geometry={g.sph} position={[0, -0.05, -0.05]} scale={[0.34, 0.24, 0.22]} material={toon(c)} />
    {/* lower jaw + gape line */}
    <mesh geometry={g.cone} position={[0, -0.32, -0.2]} rotation={[-Math.PI / 2 - 0.15, 0, 0]} scale={[0.2, 0.45, 0.12]} material={toon('#E2CFA0')} />
    {[-1, 1].map((sd) => <mesh key={sd} geometry={g.box} position={[sd * 0.17, -0.24, -0.14]} rotation={[0.5, sd * 0.4, 0]} scale={[0.02, 0.02, 0.3]} material={toon('#5A3A1A')} />)}
    {[-1, 1].map((sd) => <mesh key={'n' + sd} geometry={g.sph} position={[sd * 0.09, 0.02, -0.3]} scale={[0.035, 0.015, 0.03]} material={toon('#3A2A1A')} />)}
  </group>;
};
/** Vanara (Hanuman) muzzle: rounded protruding snout in a lighter colour, nostrils, smiling mouth line, lower jaw that opens with talk */
const Muzzle: React.FC<{ c: string; dark: string; talk: number }> = ({ c, dark, talk }) => {
  const g = geo(); const m = toon(c), d = toon(dark);
  return <group position={[0, -0.42, -0.78]}>
    <Ink geo={g.sph} mat={m} scale={[0.62, 0.42, 0.42]} position={[0, 0.06, -0.08]} w={0.03} />
    <Ink geo={g.sph} mat={m} scale={[0.5, 0.26 + talk * 0.1, 0.36]} position={[0, -0.26 - talk * 0.16, -0.06]} w={0.03} />
    {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.06, 0.035, 0.04]} position={[sd * 0.11, 0.24, -0.47]} material={toon('#3A1A10')} />)}
    <mesh geometry={g.tor} scale={[0.32, 0.12 + talk * 0.12, 0.3]} position={[0, -0.08 - talk * 0.08, -0.4]} rotation={[0.25, 0, Math.PI]} material={d} />
    {talk > 0.05 && <mesh geometry={g.sph} scale={[0.26, 0.08 + talk * 0.12, 0.08]} position={[0, -0.12 - talk * 0.08, -0.42]} material={toon('#5A1014')} />}
  </group>;
};
/** bare shins + feet below a knee-length dhoti (Panchmukhi reference) */
const KneeLegs: React.FC<{ h: number; b: number; skin: THREE.Material }> = ({ h, b, skin }) => { const g = geo();
  return <>{[-1, 1].map((sd) => <group key={sd}>
    <Ink geo={g.cyl} mat={skin} scale={[0.42 * b, 1.1 * h, 0.42 * b]} position={[sd * 0.62, -3.55 * h, -0.05]} w={0.03} />
    <Ink geo={g.sph} mat={skin} scale={[0.48 * b, 0.5, 0.48 * b]} position={[sd * 0.62, -2.6 * h, -0.05]} w={0.03} />
    <Ink geo={g.sph} mat={skin} scale={[0.45, 0.28, 0.8]} position={[sd * 0.62, -4.85 * h, -0.35]} w={0.04} />
  </group>)}</>; };
/** long open uttariya/shawl: over both shoulders, falling behind to the knees, two ends down the front */
const Shawl: React.FC<{ c: string; h: number; b: number }> = ({ c, h, b }) => { const g = geo(); const m = toon(c, { side: THREE.DoubleSide }), d = toon('#E8B02A');
  return <group>
    <mesh geometry={g.box} scale={[3.2 * b, 6.6 * h, 0.1]} position={[0, -0.9 * h, 1.15 * b]} rotation={[0.08, 0, 0]} material={m} />
    {[-1, 1].map((sd) => <group key={sd}>
      <mesh geometry={g.box} scale={[0.32, 4.4 * h, 0.06]} position={[sd * 1.3 * b, 0.1 * h, -1.02 * b]} rotation={[-0.1, 0, sd * 0.05]} material={m} />
      <mesh geometry={g.box} scale={[0.06, 4.4 * h, 0.08]} position={[sd * 1.14 * b, 0.1 * h, -1.06 * b]} rotation={[-0.1, 0, sd * 0.05]} material={d} />
      <mesh geometry={g.sph} scale={[0.5 * b, 0.26, 1.05 * b]} position={[sd * 1.45 * b, 2.3 * h, 0]} material={m} />
    </group>)}
  </group>; };
/** Panchmukhi Hanuman side faces (reference picture, Dec 2026): screen-left Narasimha (inner) + Hayagriva (outer), screen-right Garuda (inner) + Varaha (outer); each with its own gold crown */
const Eyes: React.FC<{ x: number; y: number; z: number; s?: number; c?: string }> = ({ x, y, z, s = 1, c = '#2A1608' }) => { const g = geo(); return <>{[-1, 1].map((sd) => <group key={sd} position={[sd * x, y, z]} scale={s}>
  <mesh geometry={g.sph} scale={[0.17, 0.13, 0.08]} material={toon('#FFFFFF')} /><mesh geometry={g.sph} scale={[0.09, 0.1, 0.06]} position={[0, -0.01, -0.04]} material={toon(c)} /><mesh geometry={g.sph} scale={[0.2, 0.05, 0.06]} position={[0, 0.13, -0.02]} rotation={[0, 0, sd * 0.25]} material={toon('#1A0E08')} /></group>)}</>; };
const LionFace: React.FC<{ talk: number }> = ({ talk }) => { const g = geo(); const fur = toon('#E0A848'), mane = toon('#B8641E'), maneL = toon('#D08A2E');
  return <group>
    {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r = 1.05; return <mesh key={i} geometry={g.sph} material={i % 2 ? mane : maneL} scale={[0.46, 0.52, 0.5]} position={[Math.cos(a) * r, Math.sin(a) * r - 0.1, 0.25]} />; })}
    <Ink geo={g.sph} mat={fur} scale={[0.9, 0.95, 0.85]} position={[0, -0.05, 0]} w={0.03} />
    <Ink geo={g.sph} mat={toon('#F2D29A')} scale={[0.55, 0.4, 0.4]} position={[0, -0.42, -0.62]} w={0.03} />
    <mesh geometry={g.sph} scale={[0.2, 0.13, 0.12]} position={[0, -0.22, -1.0]} material={toon('#5A2A1A')} />
    <mesh geometry={g.sph} scale={[0.34, 0.14 + talk * 0.1, 0.12]} position={[0, -0.66, -0.86]} material={toon('#6A1014')} />
    {[-1, 1].map((sd) => <mesh key={sd} geometry={g.cone} scale={[0.05, 0.16, 0.05]} position={[sd * 0.18, -0.6, -0.96]} rotation={[Math.PI, 0, 0]} material={toon('#FFFFFF')} />)}
    <Eyes x={0.34} y={0.18} z={-0.78} s={1.05} c="#C8641A" />
  </group>; };
const HorseFace: React.FC = () => { const g = geo(); const w = toon('#F2EEE6'), wd = toon('#D8D0C4');
  return <group>
    <Ink geo={g.sph} mat={w} scale={[0.78, 0.9, 0.8]} position={[0, 0.05, 0]} w={0.03} />
    <Ink geo={g.sph} mat={w} scale={[0.46, 0.44, 1.25]} position={[0, -0.62, -1.0]} rotation={[0.5, 0, 0]} w={0.03} />
    {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.07, 0.05, 0.04]} position={[sd * 0.17, -1.12, -2.0]} material={toon('#4A3A34')} />)}
    {[-1, 1].map((sd) => <mesh key={'e' + sd} geometry={g.cone} scale={[0.14, 0.38, 0.1]} position={[sd * 0.42, 0.92, 0.05]} rotation={[0, 0, -sd * 0.25]} material={wd} />)}
    {Array.from({ length: 5 }, (_, i) => <mesh key={'m' + i} geometry={g.sph} scale={[0.14, 0.32, 0.14]} position={[0, 0.6 - i * 0.32, 0.6 + i * 0.05]} material={toon('#B8B0A4')} />)}
    <Eyes x={0.44} y={0.12} z={-0.58} s={0.85} />
  </group>; };
const EagleFace: React.FC = () => { const g = geo(); const w = toon('#F6F4EE'), y = toon('#F2B81E');
  return <group>
    <Ink geo={g.sph} mat={w} scale={[0.8, 0.9, 0.85]} w={0.03} />
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} geometry={g.cone} scale={[0.12, 0.42, 0.08]} position={[(i - 3) * 0.16, 0.85 + Math.cos((i - 3) / 3) * 0.1, 0.3]} rotation={[0.4, 0, (i - 3) * -0.18]} material={toon('#E6E0D4')} />)}
    <mesh geometry={g.sph} scale={[0.32, 0.24, 0.3]} position={[0, -0.12, -0.78]} material={y} />
    <mesh geometry={g.cone} scale={[0.26, 0.7, 0.22]} position={[0, -0.36, -1.2]} rotation={[-Math.PI / 2 - 0.7, 0, 0]} material={y} />
    <Eyes x={0.36} y={0.16} z={-0.74} s={0.9} c="#C8960A" />
  </group>; };
const BoarFace: React.FC = () => { const g = geo(); const sk = toon('#4E5A4E'), skD = toon('#3A443A');
  return <group>
    <Ink geo={g.sph} mat={sk} scale={[0.85, 0.85, 0.85]} w={0.03} />
    <Ink geo={g.cyl} mat={sk} scale={[0.4, 0.45, 0.4]} position={[0, -0.32, -0.9]} rotation={[Math.PI / 2 - 0.25, 0, 0]} w={0.03} />
    <mesh geometry={g.cyl} scale={[0.42, 0.05, 0.42]} position={[0, -0.44, -1.33]} rotation={[Math.PI / 2 - 0.25, 0, 0]} material={toon('#E8A0A0')} />
    {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.07, 0.07, 0.04]} position={[sd * 0.12, -0.46, -1.36]} material={toon('#5A2A2A')} />)}
    {[-1, 1].map((sd) => <mesh key={'t' + sd} geometry={g.cone} scale={[0.07, 0.42, 0.07]} position={[sd * 0.34, -0.5, -0.92]} rotation={[0.3, 0, -sd * 0.5]} material={toon('#FFFBF0')} />)}
    {[-1, 1].map((sd) => <mesh key={'e' + sd} geometry={g.cone} scale={[0.22, 0.34, 0.1]} position={[sd * 0.62, 0.62, 0.1]} rotation={[0, 0, -sd * 0.7]} material={skD} />)}
    <Eyes x={0.36} y={0.22} z={-0.72} s={0.75} c="#3A1A0A" />
  </group>; };
const PanchHeads: React.FC<{ talk: number; hair: string }> = ({ talk, hair }) => <>
  {([[1, 0, 'lion'], [1, 1, 'horse'], [-1, 0, 'eagle'], [-1, 1, 'boar']] as [number, number, string][]).map(([sd, o, k]) => <group key={k} position={[sd * (o ? 3.75 : 1.95), o ? 0.0 : 0.02, o ? 0.75 : 0.35]} rotation={[0, -sd * (o ? 0.62 : 0.22), 0]} scale={0.95}>
    {k === 'lion' ? <LionFace talk={talk} /> : k === 'horse' ? <HorseFace /> : k === 'eagle' ? <EagleFace /> : <BoarFace />}
    <group position={[0, 0.2, 0.1]} scale={[0.86, 0.6, 0.86]}><Headwear kind="kirit" hair={hair} simple /></group>
  </group>)}
</>;
/** long vanara tail from the lower back, rising behind the body and curling at the tip; sways */
const TuftLock: React.FC<{ c: string; f: number }> = ({ c, f }) => {
  const L = 2.6, wv = Math.sin(f / 14) * 0.12;
  const geos = useMemo(() => {
    const body = new THREE.LatheGeometry([[0.01, 0.1], [0.3, 0.3], [0.5, 0.9], [0.48, 1.5], [0.3, 2.1], [0.01, L]].map(([r, y]) => new THREE.Vector2(r, y)), 20);
    const strands = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = 0.5 + (i % 3) * 0.04;
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(a) * 0.25, 0.25, Math.sin(a) * 0.25), new THREE.Vector3(Math.cos(a) * r, 1.0, Math.sin(a) * r), new THREE.Vector3(Math.cos(a + 0.3) * r * 0.85, 1.6, Math.sin(a + 0.3) * r * 0.85), new THREE.Vector3(0, L + 0.05, 0)]), 24, 0.035, 5); });
    return { body, strands };
  }, []);
  return <group rotation={[wv, 0, wv * 0.6]}>
    <Ink geo={geos.body} mat={toon(c)} w={0.03} />
    {geos.strands.map((g2, i) => <mesh key={i} geometry={g2} material={toon(i % 2 ? '#3A2010' : '#7A4A22')} />)}
  </group>;
};
const Tail: React.FC<{ c: string; b: number; f: number; tuft?: string }> = ({ c, b, f, tuft }) => {
  const sw = Math.sin(f / 22) * 0.35;
  const { geoT, geoO, tip, dir } = useMemo(() => {
    const raw = [[0, 0.5, 1.05], [0.15, 0.1, 1.9], [0.7, -0.1, 2.6], [1.6 + sw * 0.5, 0.4, 3.0], [2.6 + sw, 2.2, 3.1], [3.1 + sw, 4.6, 2.8], [3.3 + sw, 7.0, 2.4], [3.4 + sw * 1.2, 8.9, 2.1], [2.8 + sw * 1.3, 9.8, 2.0], [2.2 + sw * 1.4, 9.3, 2.0], [2.1 + sw * 1.4, 8.1, 2.0]];
    const pts = raw.map(([x, y, z]) => new THREE.Vector3(x * b, y, z * b));
    const curve = new THREE.CatmullRomCurve3(pts);
    const t = new THREE.TubeGeometry(curve, 140, 0.15, 12);
    const o = new THREE.TubeGeometry(curve, 140, 0.19, 12); // even ink outline (back faces of a slightly fatter tube)
    return { geoT: t, geoO: o, tip: curve.getPoint(1), dir: curve.getTangent(1).normalize() };
  }, [b, sw]);
  // hair tuft at the end: a bulb + many tapering strands fanning out along the tail direction
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); const e = new THREE.Euler().setFromQuaternion(q);
  const hc = tuft ?? c;
  return <group>
    <mesh geometry={geoT} material={toon(c)} castShadow />
    <mesh geometry={geoO} material={outlineMat} />
    {/* root: thicker base where the tail leaves the lower back */}
    <mesh position={[0, 0.45, 1.05 * b]} scale={[0.32, 0.3, 0.32]} material={toon(c)}><sphereGeometry args={[1, 14, 10]} /></mesh>
    <group position={[tip.x, tip.y, tip.z]} rotation={[e.x, e.y, e.z]}>
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 16, 12), [])} mat={toon(hc)} scale={[0.34, 0.45, 0.34]} position={[0, 0.25, 0]} w={0.03} />
      <mesh position={[0.32, 0.05, 0]} scale={[0.2, 0.24, 0.2]} material={toon('#F7CB55')}><sphereGeometry args={[1, 12, 10]} /></mesh><mesh position={[0.32, -0.16, 0]} scale={0.07} material={toon('#5A3A0A')}><sphereGeometry args={[1, 8, 6]} /></mesh>
      {/* tuft: a bushy lock of hair that swells and then gathers to ONE point at the end (like a brush tip) */}
      <TuftLock c={hc} f={f} />
    </group>
  </group>;
};
export const Character: React.FC<{ look: Look; pose: Pose; f: number; at?: V3; rotY?: number; s?: number; expr?: Expr; talk?: number; blink?: boolean; look2?: number; tears?: number }> = ({ look: L, pose, f, at = [0, 0, 0], rotY = 0, s = 1, expr = 'calm', talk = 0, blink = false, look2 = 0, tears = 0 }) => {
  const rootRef = useRef<THREE.Group>(null);
  // onlyHead: show just the head (everything outside the HEAD group hidden) - used for the flying head of Bal Ganesh
  // hair locks + cloth sway: every mesh under HEAD in the hair colour hanging below the face sways; drape / sash / saree pieces flutter a little
  useLayoutEffect(() => { const r = rootRef.current; if (!r || L.still) return;
    const hc = new THREE.Color(L.hair), cc = [L.drape, L.sash, L.dhoti].filter(Boolean).map((c) => new THREE.Color(c as string));
    r.traverse((o: any) => { if (!o.isMesh || !o.material || !o.material.color) return;
      const isHair = o.material.color.equals(hc) && o.position.y < -0.4, isCloth = !isHair && cc.some((c) => o.material.color.equals(c)) && o.geometry && o.geometry.type !== 'LatheGeometry';
      if (!isHair && !isCloth) return;
      if (!o.userData.base) o.userData.base = { x: o.rotation.x, z: o.rotation.z };
      const ph = o.position.x * 1.3 + o.position.y * 0.7;
      if (isHair) { o.rotation.x = o.userData.base.x + Math.sin(f / 19 + ph) * 0.07; o.rotation.z = o.userData.base.z + Math.sin(f / 27 + ph) * 0.05; }
      else { o.rotation.x = o.userData.base.x + Math.sin(f / 23 + ph) * 0.025; o.rotation.z = o.userData.base.z + Math.sin(f / 31 + ph) * 0.02; }
    });
  });
  useLayoutEffect(() => { const r = rootRef.current; if (!r || !L.onlyHead) return; r.traverse((o: any) => { if (!o.isMesh && !o.isSprite) return; let p = o, inHead = false; while (p) { if (p.name === 'HEAD') { inHead = true; break; } p = p.parent; } o.visible = inHead; }); });
  const g = geo();
  const skin = skinMat(L.skin, L.halo ? '#FFF2C8' : '#FFE0C0'), b = L.build ?? 1, h = L.height ?? 1;
  const breathe = Math.sin(f / 22) * 0.06;
  const kneel = pose.kneel ?? 0;
  const sit = pose.sit ?? 0;
  const bench = pose.bench, benchH = pose.benchH ?? 4.4;
  const hipY = bench ? 0.9 : sit ? 1.15 : 5.2 * h - kneel * 2.4;
  const dhoti = useMemo(() => foldLathe(([[1.25 * b, 0], [1.32 * b, -0.6], [1.45 * b, -2.5 * h], [1.52 * b, -4.4 * h], [1.32 * b, -4.75 * h], [0.01, -4.75 * h]] as [number, number][]).reverse()), [b, h]);
  const scarf = useMemo(() => ribbon([[-2.7 * b, -2.2, 0.2], [-2.5 * b, 0.3, 0.6], [-2.1 * b, 2.4, 1.0], [-1.2 * b, 3.6 * h, 1.2], [0, 3.9 * h, 1.25], [1.2 * b, 3.6 * h, 1.2], [2.1 * b, 2.4, 1.0], [2.5 * b, 0.3, 0.6], [2.7 * b, -2.2, 0.2]], 0.55), [b, h]);
  const clothM = L.print === 'leopard' ? (() => { const t = leopardTex(); t.repeat.set(2.2, 1.4); return toon('#FFFFFF', { map: t, key: 'leo' }); })() : toon(L.dhoti);
  const stripeG = useMemo(() => arc(1.0, 0.045, 0.45), []);
  const PALLU: V3[] = [[1.25 * b, 0.1, -1.18 * b], [0.6 * b, 1.5 * h, -1.32 * b], [-0.3 * b, 2.7 * h, -1.28 * b], [-1.1 * b, 3.6 * h, -0.75 * b], [-1.45 * b, 3.95 * h, 0.1], [-1.5 * b, 3.3 * h, 0.95 * b], [-1.55 * b, 0.5, 1.15 * b], [-1.6 * b, -2.6, 1.15 * b]];
  const sareeG = useMemo(() => L.female ? { f: ribbon(PALLU, 2.3, 80), e1: ribbonEdge(PALLU, 2.3, 1, 0.13), e2: ribbonEdge(PALLU, 2.3, -1, 0.09) } : null, [b, h, L.female]);
  const drapeF = useMemo(() => ribbon([[-1.65 * b, 3.75 * h, 0.2], [-1.3 * b, 3.75 * h, -0.65], [-0.55 * b, 2.9 * h, -1.2 * b], [0.35 * b, 1.7 * h, -1.25 * b], [1.15 * b, 0.55, -1.05 * b], [1.35 * b, -0.1, -0.6]], L.print ? 0.95 : 1.9), [b, h, L.print]);
  const drapeB = useMemo(() => ribbon([[-1.65 * b, 3.75 * h, 0.2], [-1.0 * b, 3.3 * h, 1.05 * b], [0.2 * b, 1.9 * h, 1.15 * b], [1.2 * b, 0.4, 0.9 * b]], L.print ? 0.95 : 1.9), [b, h, L.print]);
  const janeuG = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.3 * b, 3.75 * h, -0.2), new THREE.Vector3(-0.6 * b, 3.0 * h, -1.22 * b), new THREE.Vector3(0.4 * b, 1.6 * h, -1.25 * b), new THREE.Vector3(1.25 * b, 0.6, -0.95 * b), new THREE.Vector3(1.4 * b, 0.4, 0.4), new THREE.Vector3(0.4 * b, 2.0 * h, 1.15 * b), new THREE.Vector3(-1.3 * b, 3.75 * h, 0.4)], true), 80, 0.05, 6, true), [b, h]);
  const walk = pose.walk ?? 0, wph = f * 0.32;
  const four = pose.arms.length > 2;
  const shoulderY = 3.15 * h;
  const armAt = (i: number): V3 => { const side = i % 2 === 0 ? -1 : 1, p = Math.floor(i / 2); if (pose.arms.length > 4 && p >= 1) return [side * (1.5 - p * 0.03) * b, shoulderY + 0.15 - (p - 1) * 0.28, 0.3 + p * 0.12]; const upper = i >= 2; return [side * 1.55 * b, shoulderY - (upper ? -0.1 : 0), upper ? 0.35 : 0]; };
  const bob = walk ? Math.abs(Math.sin(wph)) * 0.28 * walk : 0;
  const sway = walk ? Math.sin(wph) * 0.035 * walk : Math.sin(f / 50) * 0.012; // walking sway / idle weight shift
  // living motion (user: every character always in motion): slow breathing sway of every arm, bigger hand gestures while talking
  const tk = talk > 0.04 ? 1 : 0;
  const alive = (a: ArmPose, i: number): ArmPose => L.still ? a : { ...a,
    sx: (a.sx ?? 0) + Math.sin(f / 37 + i * 1.7) * 3 + (i === 1 || (i === 0 && pose.arms.length === 2) ? tk * Math.sin(f / 9 + i) * 7 : 0),
    sz: (a.sz ?? 8) + Math.sin(f / 43 + i * 0.9) * 2.5,
    el: (a.el ?? 10) + Math.sin(f / 29 + i * 2.3) * 5 + (i === 1 ? tk * Math.sin(f / 7) * 8 : 0) };
  const nod = L.still ? 0 : Math.sin(f / 53) * 2 + tk * Math.sin(f / 6) * 3, look = L.still ? 0 : Math.sin(f / 71) * 4 + tk * Math.sin(f / 23) * 3;
  return (
    <group ref={rootRef} position={[at[0], at[1] + bob, at[2]]} rotation={[0, rotY, sway]} scale={s}>
      {L.halo && <group position={[0, hipY + 6.3 * h, 1.0]}>
        <sprite scale={[7.5, 7.5, 1]}><spriteMaterial map={glowTex()} color={L.halo} transparent opacity={0.55} depthWrite={false} /></sprite>
        {L.haloStyle !== 'glow' && <mesh geometry={g.tor} scale={[2.5, 2.5, 0.6]} material={toon(GOLD_L, { emissive: '#FFC040', ei: 0.45 })} />}
        {L.haloStyle === 'glow' ? <mesh geometry={g.tor} scale={[3.1, 3.1, 0.06]} material={toon('#FFFFFF', { emissive: '#FFFFFF', ei: 0.6 })} /> : L.haloStyle === 'sun'
          ? <>{Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927 + f * 0.004; return <mesh key={i} geometry={g.cone} scale={[0.42, 1.9, 0.08]} position={[Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0.05]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L, { emissive: '#FFB020', ei: 0.35 })} />; })}
              {Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927 + 0.196 - f * 0.003; return <mesh key={'b' + i} geometry={g.cone} scale={[0.3, 1.1, 0.06]} position={[Math.cos(a) * 3.1, Math.sin(a) * 3.1, 0.1]} rotation={[0, 0, a - Math.PI / 2]} material={toon('#D3162A')} />; })}
              <mesh geometry={g.tor} scale={[3.0, 3.0, 0.8]} material={toon(GOLD)} /></>
          : Array.from({ length: 24 }, (_, i) => <mesh key={i} geometry={g.cone} scale={[0.14, 0.45, 0.05]} position={[Math.cos(i * 0.2618) * 2.8, Math.sin(i * 0.2618) * 2.8, 0]} rotation={[0, 0, i * 0.2618 - Math.PI / 2]} material={toon(GOLD)} />)}
      </group>}
      {/* legs: dhoti skirt (standing) or kneeling thighs */}
      {bench === 'shiva' ? <group position={[0, hipY, 0]}>{/* seated on a bench: right leg (+x) over the front edge down to a flat foot on the floor; left leg folded on the seat with the foot resting on the right thigh; mrigchhaal wrap with fur edge */}
            <Ink geo={g.sph} mat={clothM} scale={[1.75 * b, 0.7, 1.45]} position={[0, -0.45, -0.35]} w={0.03} />
            {/* right leg: thigh over the front edge, knee a little out to the side, shin slanting in toward the centre down to the floor */}
            <Limb a={[0.78, -0.5, -0.3]} b={[1.3, -0.3, -2.95]} r={0.8} r1={0.62} mat={clothM} />
            <mesh geometry={g.tor} scale={[0.72, 0.72, 1.4]} position={[1.2, -0.33, -2.4]} rotation={[0, 0.2, 0]} material={toon('#F6F2EA')} />
            <Limb a={[1.3, -0.35, -3.05]} b={[0.35, (-(benchH + 0.9)) + 0.65, -3.75]} r={0.5} r1={0.36} mat={skin} />
            <Foot at={[0.3, (-(benchH + 0.9)) + 0.52, -3.8]} skin={skin} yaw={-0.25} />
            {/* left leg folded on the seat: thigh out to the side, shin along the front of the seat, sole resting just below the right knee */}
            <Limb a={[-0.78, -0.5, -0.3]} b={[-2.0, -0.8, -2.3]} r={0.8} r1={0.6} mat={clothM} />
            <mesh geometry={g.tor} scale={[0.7, 0.7, 1.4]} position={[-1.65, -0.72, -1.7]} rotation={[0, -0.55, 0]} material={toon('#F6F2EA')} />
            <Limb a={[-2.0, -0.95, -2.4]} b={[0.45, -1.0, -3.05]} r={0.46} r1={0.34} mat={skin} />
            <Foot at={[0.7, -0.95, -3.15]} skin={skin} yaw={-Math.PI / 2 - 0.15} pitch={0.1} roll={-1.35} anklet={false} />
          </group>
      : bench === 'devi' ? <group position={[0, hipY, 0]}>{/* seated on a bench in a saree: thighs together under the saree, smooth knees at the edge, saree falling in pleats to the floor with a gold border, feet with anklets and alta peeping out */}
            <Ink geo={g.cap} mat={clothM} position={[0, -0.5, -1.45]} rotation={[Math.PI / 2, 0, 0]} scale={[1.5 * b, 1.3, 0.72]} w={0.02} />
            <mesh geometry={useMemo(() => lathe([[0.01, 0.35], [1.0, 0.25], [1.42, -0.2], [1.5, -1.6], [1.8, -(benchH + 0.1)], [0.01, -(benchH + 0.1)]].reverse() as [number, number][], 40), [benchH])} position={[0, -0.5, -2.65]} scale={[1.15, 1, 0.75]} material={clothM} />
            {Array.from({ length: 9 }, (_, k) => <mesh key={'dp' + k} geometry={g.box} scale={[0.13, benchH - 0.6, 0.05]} position={[-0.6 + k * 0.15, -0.55 - (benchH - 0.6) / 2, -3.6 - Math.abs(k - 4) * 0.015]} rotation={[-0.08, 0, (k - 4) * 0.025]} material={toon(k % 2 ? L.dhoti : L.dhotiD)} />)}
            <mesh geometry={g.box} scale={[0.22, benchH - 0.4, 0.06]} position={[0.72, -0.55 - (benchH - 0.4) / 2, -3.62]} rotation={[-0.08, 0, 0.06]} material={toon(L.border ?? GOLD)} />
            <mesh geometry={g.tor} scale={[2.0, 1.27, 2.0]} position={[0, (-(benchH + 0.9)) + 0.3, -2.75]} rotation={[Math.PI / 2, 0, 0]} material={toon(L.border ?? GOLD)} />
            {[-1, 1].map((sd) => <Foot key={sd} at={[sd * 0.48, (-(benchH + 0.9)) + 0.42, -4.05]} skin={skin} yaw={sd * -0.1} alta mirror={sd < 0} />)}
          </group>
      : sit ? <group position={[0, hipY, 0]}>{/* padmasana: crossed legs, knees out, feet resting sole-up on the thighs */}
            <Ink geo={g.sph} mat={toon(L.dhoti)} scale={[2.55 * b, 0.75, 1.75]} position={[0, -0.45, -0.85]} w={0.03} />
            {[-1, 1].map((sd) => <Ink key={'k' + sd} geo={g.sph} mat={toon(L.dhoti)} scale={[0.95, 0.68, 0.95]} position={[sd * 2.15 * b, -0.5, -1.25]} w={0.03} />)}
            {[-1, 1].map((sd) => <Ink key={'sh' + sd} geo={g.cap} mat={toon(L.dhotiD)} scale={[0.55, 1.3, 0.5]} position={[sd * 0.9, -0.3, -1.95]} rotation={[0, 0, Math.PI / 2 + sd * 0.25]} w={0.03} />)}
            {[-1, 1].map((sd) => <group key={'ft' + sd} position={[sd * -0.95, 0.12, -1.75]} rotation={[0.9, sd * 0.4, 0]}><Ink geo={g.sph} mat={skin} scale={[0.36, 0.62, 0.24]} w={0.04} /><mesh geometry={g.tor} scale={[0.36, 0.36, 1.4]} position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} /></group>)}
            <mesh geometry={g.box} scale={[0.14, 0.12, 2.6]} position={[0.5, -0.05, -1.4]} material={toon(GOLD)} />
          </group>
      : kneel < 0.5
        ? <group position={[0, hipY, 0]}>{L.kneeDhoti && <KneeLegs h={h} b={b} skin={skin} />}<group scale={[1, L.kneeDhoti ? 0.6 : 1, 1]}><Ink geo={dhoti} mat={clothM} w={0.02} />{L.border && <mesh geometry={g.tor} scale={[1.48 * b, 1.48 * b, 2.2]} position={[0, -4.55 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(L.border)} />}{L.female && Array.from({ length: 7 }, (_, k) => { const x = (k - 3) * 0.16; return <group key={'pl' + k}><mesh geometry={g.box} scale={[0.13, 4.0 * h, 0.06]} position={[x - 0.25, -2.55 * h, -1.42 * b - 0.04 * (k % 2) - (2.55 / 4.4) * 0.2]} rotation={[-0.045, 0, 0]} material={toon(k % 2 ? L.dhoti : L.dhotiD)} /><mesh geometry={g.box} scale={[0.14, 0.22, 0.07]} position={[x - 0.25, -4.45 * h, -1.53 * b - 0.04 * (k % 2)]} material={toon(L.border ?? GOLD)} /></group>; })}{!L.kneeDhoti && [-1, 1].map((sd) => <Ink key={sd} geo={g.sph} mat={skin} scale={[0.45, 0.28, 0.8]} position={[sd * 0.6, -4.85 * h + (walk ? Math.max(0, Math.sin(wph) * sd) * 0.35 * walk : 0), -0.35 - (walk ? Math.sin(wph) * sd * 0.9 * walk : 0)]} w={0.04} />)}
            <mesh geometry={g.box} scale={[0.9, 3.6 * h, 0.1]} position={[0, -2.4 * h, -1.42 * b]} material={toon(L.dhotiD)} />
            <mesh geometry={g.box} scale={[0.14, 3.6 * h, 0.12]} position={[0.45, -2.4 * h, -1.44 * b]} material={toon(GOLD)} />
            <mesh geometry={g.tor} scale={[1.42 * b, 1.42 * b, 2.2]} position={[0, -4.55 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} /></group>
            {[-1, 1].map((sd) => <mesh key={'a' + sd} geometry={g.tor} scale={[0.36, 0.36, 1.6]} position={[sd * 0.6, -4.72 * h, -0.1]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}</group>
        : <group position={[0, hipY, 0]}>{[-1, 1].map((sd) => <group key={sd}><Ink geo={g.cap} mat={toon(L.dhoti)} position={[sd * 0.75, -0.6, -1.4]} rotation={[Math.PI / 2.2, 0, 0]} scale={[0.85, 1.1, 0.85]} w={0.03} />
            <Ink geo={g.cap} mat={toon(L.dhoti)} position={[sd * 0.75, -2.0, -2.4]} scale={[0.75, 0.9, 0.75]} w={0.03} /></group>)}</group>}
      {/* torso */}
      <group position={[0, hipY + breathe * 0.3, 0]} rotation={[(pose.lean ?? 0) * Math.PI / 180, 0, 0]}>
        <mesh geometry={g.tor} scale={[1.3 * b, 1.3 * b, 3]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} material={toon(L.belt ?? GOLD)} />
        {L.belt ? <mesh geometry={g.box} scale={[0.35, 1.6, 0.08]} position={[0.4, -0.7, -1.38 * b]} rotation={[0, 0, 0.15]} material={toon(L.belt)} /> : <><mesh geometry={g.sph} scale={[0.32, 0.26, 0.14]} position={[0, 0.05, -1.36 * b]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.14} position={[0, 0.05, -1.46 * b]} material={toon('#1E9A52')} /></>}
        <Ink geo={g.sph} mat={skin} scale={[1.2 * b, 1.1, 0.95 * b]} position={[0, 0.7, 0]} w={0.03} />
        <Ink geo={g.sph} mat={L.chest === 'robe' ? toon(L.robe ?? L.dhoti) : skin} scale={[1.6 * b, 1.75 * h, 1.15 * b]} position={[0, 2.35 * h, 0]} w={0.03} />
        {L.belly && <><Ink geo={g.sph} mat={skin} scale={[1.45 * b * L.belly, 1.25 * L.belly, 1.25 * b * L.belly]} position={[0, 1.2, -0.35]} w={0.03} /><mesh geometry={g.sph} scale={[0.1, 0.12, 0.05]} position={[0, 1.15, -0.35 - 1.25 * b * L.belly]} material={toon(L.skinD)} /></>}
        {L.female && <><mesh geometry={g.sph} scale={[1.5 * b, 0.95, 1.12 * b]} position={[0, 3.05 * h, 0]} material={toon(L.blouse ?? '#C8202A')} />
          <mesh geometry={g.tor} scale={[1.38 * b, 1.38 * b, 1.2]} position={[0, 2.2 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
          <mesh geometry={g.cyl} scale={[1.42 * b, 0.55, 1.3 * b]} position={[0, 0.35, 0]} material={toon(GOLD)} />{Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * 0.3; return <mesh key={'kb' + i} geometry={g.sph} scale={0.09} position={[Math.sin(a) * 1.42 * b, 0.35, -Math.cos(a) * 1.32 * b]} material={toon(i % 2 ? '#D3162A' : '#1E9A52')} />; })}</>}
        {L.female && <>
          <mesh geometry={g.tor} scale={[0.62, 0.62, 1.4]} position={[0, 3.98 * h, -0.05]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={toon(GOLD)} />
          {Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * Math.PI; return <mesh key={'ck' + i} geometry={g.sph} scale={0.07} position={[Math.cos(t) * 0.62, 3.9 * h, -Math.sin(t) * 0.6 - 0.12]} material={toon('#D3162A')} />; })}
          {[[25, 1.7, GOLD, 0.13, 0], [31, 2.6, '#1E8A3A', 0.11, 0.08]].map(([n, dep, c, r, dz], m) => <group key={'hr' + m} position={[0, 3.55 * h, -0.25]}>{Array.from({ length: n as number }, (_, i) => { const t = (i / ((n as number) - 1)) * Math.PI; return <mesh key={i} geometry={g.sph} scale={r as number} position={[Math.cos(t) * 0.95 * b, -Math.sin(t) * (dep as number), -Math.sin(t) * (0.95 + (dz as number)) * b - 0.42]} material={toon(c as string)} />; })}</group>)}
          <mesh geometry={g.sph} scale={[0.2, 0.26, 0.1]} position={[0, 3.55 * h - 1.95, -1.52 * b]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.11} position={[0, 3.55 * h - 1.95, -1.62 * b]} material={toon('#D3162A')} />
        </>}
        {L.chest === 'armor' && <mesh geometry={g.sph} scale={[1.65 * b, 1.6 * h, 1.2 * b]} position={[0, 2.5 * h, -0.02]} material={toon('#3E3A4A')} />}
        {L.chest === 'kavach' && <><mesh geometry={g.sph} scale={[1.64 * b, 1.55 * h, 1.19 * b]} position={[0, 2.5 * h, -0.02]} material={toon(GOLD)} /><mesh geometry={g.sph} scale={[0.45, 0.45, 0.2]} position={[0, 2.7 * h, -1.15 * b]} material={toon('#D3162A')} /></>}
        {sareeG && <><mesh geometry={sareeG.f} material={toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} /><mesh geometry={sareeG.e1} material={toon(L.border ?? GOLD)} /><mesh geometry={sareeG.e2} material={toon(L.border ?? GOLD)} /></>}
        {L.chest === 'drape' && !L.female && <><mesh geometry={drapeF} material={L.print ? toon('#FFFFFF', { map: leopardTex(), side: THREE.DoubleSide, key: 'leoD' }) : toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} /><mesh geometry={drapeB} material={L.print ? toon('#FFFFFF', { map: leopardTex(), side: THREE.DoubleSide, key: 'leoD' }) : toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} />
          <Ink geo={g.sph} mat={L.print ? toon('#FFFFFF', { map: leopardTex(), key: 'leoD' }) : toon(L.drape ?? L.dhoti)} scale={L.print ? [0.5, 0.6, 0.5] : [0.75, 0.95, 0.75]} position={[-1.55 * b, 3.05 * h, 0]} w={0.03} /></>}
        {L.quiver && <group position={[0.7 * b, 2.6 * h, 1.15 * b]} rotation={[0.15, 0, -0.5]}>
          <mesh geometry={g.cyl} scale={[0.55, 4.4, 0.55]} material={toon('#6A3A1E')} />
          {[-1.9, 1.9].map((y) => <mesh key={y} geometry={g.cyl} scale={[0.6, 0.25, 0.6]} position={[0, y, 0]} material={toon(GOLD)} />)}
          {Array.from({ length: 6 }, (_, k) => <group key={k} position={[Math.cos(k) * 0.25, 2.6 + (k % 2) * 0.25, Math.sin(k) * 0.25]}><mesh geometry={g.cyl} scale={[0.05, 1.2, 0.05]} material={toon('#8A6A3A')} /><mesh geometry={g.box} scale={[0.03, 0.6, 0.28]} position={[0, 0.6, 0]} rotation={[0, k, 0]} material={toon(k % 2 ? '#E8E0D0' : '#C8202A')} /></group>)}
          <mesh geometry={g.box} scale={[0.12, 5.2, 0.06]} position={[0.1, 0, -0.62]} rotation={[0, 0, 0.9]} material={toon('#4A2A14')} />
        </group>}
        {L.janeu && <mesh geometry={janeuG} material={toon('#FBF6EA')} />}
        {(L.malas ?? 0) > 1 && Array.from({ length: (L.malas ?? 2) - 1 }, (_, m) => <group key={'ml' + m} position={[0, 3.25 * h, -0.2]}>{Array.from({ length: 23 + m * 6 }, (_, i, ) => { const t = (i / (22 + m * 6)) * Math.PI, dep = 2.3 + m * 0.75; return <mesh key={i} geometry={g.sph} scale={0.13} position={[Math.cos(t) * (0.95 - m * 0.05) * b, -Math.sin(t) * dep, -Math.sin(t) * (0.85 + m * 0.12) * b - 0.4 - m * 0.05]} material={toon('#4A2412')} />; })}</group>)}
        {L.sash && L.chest !== 'robe' && L.chest !== 'drape' && <mesh geometry={scarf} material={toon(L.sash, { side: THREE.DoubleSide })} />}
        {L.sash && L.chest !== 'drape' && <mesh geometry={g.box} scale={[0.5, 4.2 * h, 0.12]} position={[0, 2.3 * h, -1.05 * b]} rotation={[0, 0, 0.62]} material={toon(L.sash)} />}
        {/* necklace */}
        {L.necklace !== 'none' && <group position={[0, 3.2 * h, -0.25]}>{Array.from({ length: L.necklace === 'garland' ? 25 : 13 }, (_, i) => { const t = (i / (L.necklace === 'garland' ? 24 : 12)) * Math.PI; const c = L.necklace === 'rudraksh' ? '#6E3A1E' : L.necklace === 'vaijayanti' ? ['#E8402A', '#F4EEE2', '#E8A020', '#3AA04A'][i % 4] : L.necklace === 'garland' ? ['#F27AA6', '#FFFFFF', '#E8508A', '#FFE0EA'][i % 4] : GOLD; return <mesh key={i} geometry={g.sph} scale={L.necklace === 'garland' ? 0.24 : 0.17} position={[Math.cos(t) * 1.0 * b, -Math.sin(t) * (L.necklace === 'vaijayanti' ? 2.4 : L.necklace === 'garland' ? 2.7 : 1.0), -Math.sin(t) * 0.75 * b - 0.35]} material={toon(c)} />; })}</group>}
        {L.tail && <Tail c={L.tail} b={b} f={f} tuft={L.vanara ? '#5A341A' : L.skinD} />}
        {L.snake && <SnakeNeck b={b} h={h} f={f} hood={L.heads !== 5} />}
        {L.tiger && <group>{Array.from({ length: 14 }, (_, i) => { const k = i % 7, y = -0.9 - k * 0.47 * h, r = (1.33 + (1.52 - 1.33) * Math.min(1, (-y - 0.6) / (3.8 * h))) * b + 0.03, a = i < 7 ? -2.3 + (k % 3) * 0.45 : -1.25 - (k % 2) * 0.5; return <mesh key={i} geometry={stripeG} position={[0, y - (i < 7 ? 0 : 0.25), 0]} rotation={[Math.PI / 2 + (k % 2 ? 0.14 : -0.12), 0, a]} scale={[r, r, 1]} material={toon('#1E140C')} />; })}</group>}
        {/* neck + head */}
        <mesh geometry={g.cyl} scale={[0.5, 0.9, 0.5]} position={[0, 4.2 * h, 0]} material={L.neckC ? skinMat(L.neckC, '#FFE0C0') : skin} />
        {L.shawl && <group position={[0, 1.6 * h, 0]}><Shawl c={L.shawl} h={h} b={b} /></group>}
        <group name="HEAD" visible={!L.hideHead} position={[0, 5.3 * h + ((L.headScale ?? 1) - 1) * 0.95 + Math.sin(f / 30) * 0.03, 0]} rotation={[((pose.headTilt ?? 0) + nod) * Math.PI / 180, ((pose.headTurn ?? 0) + look) * Math.PI / 180, Math.sin(f / 61) * 0.02]} scale={L.headScale ?? 1}>
          {L.gaja ? <GajaHead skin={skin} skinD={L.skinD} f={f} blink={blink} /> : <Face fem={L.female} tilakC={L.tilakC} third={L.thirdEye} beardLong={L.beardLong ?? L.head === 'sage'} blind={L.blind} skin={skin} skinD={L.skinD} expr={expr} talk={talk} blink={blink} tilak={L.tilak} beard={L.beard} mustache={L.mustache} mustacheUp={L.mustacheUp} look={look2} fangs={L.fangs} eyeC={L.eyeC} tears={tears} f={f} />}
          {L.beak && <Beak c={L.beak} />}
          {L.vanara && <Muzzle c={L.vanara} dark={L.skinD} talk={talk} />}
          {L.panch && <PanchHeads talk={talk} hair={L.hair} />}
          {L.gaja ? <group position={[0, 0.75, 0.15]} scale={[0.95, 0.72, 0.95]}><Headwear kind={L.head} hair={L.skin} /></group> : (L.crownScale ? <group position={[0, (1 - L.crownScale) * 0.75, 0]} scale={[1, L.crownScale, 1]}><Headwear kind={L.head} hair={L.hair} hoops={L.hoops} open={L.hairOpen ?? L.head === 'sage'} /></group> : <Headwear kind={L.head} hair={L.hair} hoops={L.hoops} open={L.hairOpen ?? L.head === 'sage'} />)}
          {(L.heads ?? 1) >= 3 && (L.heads === 5 ? [[-1, 0], [1, 0], [-1, 1], [1, 1]] : [[-1, 0], [1, 0]]).map(([sd, o], k) => {
            const five = L.heads === 5, fs = five && L.faceSkins ? skinMat(L.faceSkins[k], '#FFE0C0') : skin;
            const pos: V3 = five ? (o ? [sd * 2.35, 0.25, 1.35] : [sd * 1.35, 0.05, 0.55]) : [sd * 1.7, -0.15, 0.55];
            return <group key={'hd' + k} position={pos} rotation={[0, -sd * (five ? (o ? 1.15 : 0.55) : 0.85), 0]} scale={five ? (o ? 0.78 : 0.86) : 0.82}>
              <Face tilakC={L.tilakC} third={L.thirdEye} beardLong={L.beardLong} skin={fs} skinD={L.skinD} expr={expr} talk={0} blink={blink} tilak={L.tilak} beard={L.beard} mustache={L.mustache} eyeC={L.eyeC} f={f} />
              <Headwear kind={L.head} hair={L.hair} hoops={L.hoops} simple />
            </group>; })}
        </group>
        {/* arms */}
        {pose.arms.map((a, i) => <Arm key={i} side={i % 2 === 0 ? -1 : 1} at={armAt(i)} pose={walk && i < 2 ? { ...a, sx: (a.sx ?? 0) + Math.sin(wph) * 22 * walk * (i % 2 ? -1 : 1) } : alive(a, i)} skin={skin} f={f} rudra={L.rudraArms} sleeve={L.female ? L.blouse : undefined} len={(four && i >= 2 ? 0.92 : 1) * h} />)}
      </group>
    </group>
  );
};

/* ---------- looks (researched) ---------- */
// Kartikeya: ever-youthful, red/golden complexion, red garment, gold crown, vel (spear) — single head (most common form)
export const KARTIKEYA: Look = { skin: '#E2A26A', skinD: '#C47E4A', head: 'mukut', hair: '#1A1210', tilak: 'red', dhoti: '#C81E2A', dhotiD: '#9A1420', sash: '#F2A41E', chest: 'kavach', necklace: 'gold', build: 1.0 };
// Tarakasura: towering asura king, dark skin, horned dark crown, armour; a Shiva devotee (tripundra + rudraksh)
export const TARAKA: Look = { skin: '#4E4A6A', skinD: '#3A3654', head: 'asura', hair: '#140E14', tilak: 'tripundra', mustache: '#140E14', fangs: true, eyeC: '#B01E14', dhoti: '#5A1A2A', dhotiD: '#3A0E1A', chest: 'armor', necklace: 'rudraksh', build: 1.25, height: 1.12 };
// Vishnu: blue, four arms (shankh, chakra, gada, padma), yellow pitambar, kirit mukut, vaishnav tilak, vaijayanti mala
export const VISHNU: Look = { skin: '#4A72C8', skinD: '#3558A8', head: 'kirit', hair: '#141428', tilak: 'vaishnav', dhoti: '#F2B82A', dhotiD: '#C88A14', sash: '#F2B82A', necklace: 'vaijayanti', halo: '#FFE7A0', build: 1.05 };
// Vishwakarma: aged, white hair + long white beard, four arms with tools
export const VISHWAKARMA: Look = { skin: '#D9A27A', skinD: '#BE845A', head: 'sage', hair: '#F2EEE6', tilak: 'red', beard: '#F2EEE6', mustache: '#F2EEE6', dhoti: '#E8822A', dhotiD: '#B8601A', chest: 'robe', robe: '#F0A040', necklace: 'rudraksh', build: 1.05 };
export const DEVA = (c: string): Look => ({ skin: '#E8B88A', skinD: '#C8966A', head: 'deva', hair: '#1A1210', tilak: 'red', dhoti: c, dhotiD: '#8A6A3A', sash: '#F4EEE2', necklace: 'gold' });
export const POSE_STAND: Pose = { arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] };

/* ---------- Vidura reel (researched): Yama = rain-cloud dark complexion, red + gold garments, crown, danda + pasha, buffalo; sages; Kuru court ---------- */
export const YAMA: Look = { skin: '#3E4E6E', skinD: '#2C3854', head: 'yama', hair: '#0E0A12', tilak: 'red', mustache: '#0E0A12', eyeC: '#6A1A14', dhoti: '#A8141E', dhotiD: '#78101A', sash: '#E9A92E', chest: 'kavach', necklace: 'gold', halo: '#FF7A3A', build: 1.15, height: 1.05 };
export const MANDAVYA: Look = { skin: '#C8936A', skinD: '#A87650', head: 'sage', hair: '#CFCAC0', tilak: 'tripundra', beard: '#D9D4CA', mustache: '#D9D4CA', dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#EE8A2A', necklace: 'rudraksh', malas: 2, build: 0.9 };
export const VIDURA: Look = { skin: '#D2A07A', skinD: '#B08060', head: 'band', hair: '#8A8680', tilak: 'vaishnav', beard: '#8A8680', mustache: '#8A8680', dhoti: '#F2EEE4', dhotiD: '#D8CFBE', sash: '#E9D9B0', chest: 'robe', robe: '#F4F0E6', necklace: 'rudraksh', build: 0.98 };
export const YUDHISHTHIRA: Look = { skin: '#D8A47C', skinD: '#B8845C', head: 'mukut', hair: '#1A1210', tilak: 'vaishnav', mustache: '#1A1210', dhoti: '#F2E2B0', dhotiD: '#C8A860', sash: '#2A6AB8', necklace: 'gold', build: 1.02 };
export const DHRITARASHTRA: Look = { skin: '#D6A27C', skinD: '#B6825C', head: 'mukut', hair: '#E8E4DC', tilak: 'red', beard: '#E8E4DC', mustache: '#E8E4DC', blind: true, dhoti: '#7A2A8A', dhotiD: '#5A1A6A', sash: '#E9A92E', necklace: 'gold', build: 1.15 };
export const KING: Look = { skin: '#D6A07A', skinD: '#B6805A', head: 'mukut', hair: '#1A1210', tilak: 'red', mustache: '#1A1210', dhoti: '#C81E2A', dhotiD: '#9A1420', sash: '#E9A92E', necklace: 'gold', build: 1.1 };
export const SOLDIER: Look = { skin: '#B67A50', skinD: '#965E3A', head: 'helmet', hair: '#1A1210', tilak: 'none', mustache: '#1A1210', dhoti: '#6A4A2A', dhotiD: '#4A321C', chest: 'armor', necklace: 'none', build: 1.08 };
export const THIEF: Look = { skin: '#A8704A', skinD: '#88543A', head: 'scarf', hair: '#2A2A30', tilak: 'none', mustache: '#1A1210', dhoti: '#3A3A44', dhotiD: '#2A2A32', necklace: 'none', build: 0.95 };

/** gasp: one hand pressed to the chest. Use as one arm of pose.arms with expr="shock" */
export const GASP: ArmPose = { sx: 58, sz: -22, el: 72 };
export const BRAHMA_OLD: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'red', beard: '#F2EEE6', mustache: '#F2EEE6', dhoti: '#F4F0E6', dhotiD: '#D8CFBE', sash: '#E9A92E', necklace: 'gold', halo: '#FFD060', haloStyle: 'sun', beardLong: true, build: 1.05 };

/* ---------- rishis + Brahma from the user's reference images (Dec 2026) ---------- */
export const BRAHMA: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'vaishnav', beard: '#F2EEE6', mustache: '#F2EEE6', beardLong: true, heads: 4, dhoti: '#F0A020', dhotiD: '#C8781A', chest: 'drape', drape: '#C8202A', necklace: 'garland', halo: '#FFD060', haloStyle: 'sun', build: 1.08 };
/** both hands resting on the knees in gyan mudra (use with pose.sit) */
export const GYAN: ArmPose[] = [{ sx: 14, sz: 16, el: 56, mudra: 'gyan' }, { sx: 14, sz: 16, el: 56, mudra: 'gyan' }];
/** old rishi: long white open hair + top knot with rudraksh band, long white beard, saffron cloth draped over the left shoulder, two rudraksh malas */
export const RISHI: Look = { skin: '#C8936A', skinD: '#A87650', head: 'sage', hair: '#CFCAC0', tilak: 'tripundra', beard: '#D9D4CA', mustache: '#D9D4CA', dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#EE8A2A', necklace: 'rudraksh', malas: 2, build: 0.92 };
/** middle-aged rishi: dark brown hair + bun, dark beard, tripundra, saffron dhoti + yellow uttariya, rudraksh */
export const RISHI_YUVA: Look = { skin: '#C98A5C', skinD: '#A96E44', head: 'sage', hair: '#3A2418', tilak: 'tripundra', beard: '#3A2418', mustache: '#3A2418', beardLong: true, dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#F2B630', necklace: 'rudraksh', malas: 2, build: 1.0 };
/** Brahma: four heads (three faces visible), golden crowns, white beards, four arms (lotus, Vedas, mala, kamandal), flower garland, red-orange garments; usually seated on a pink lotus with his hamsa */
export const BRAHMA4: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'vaishnav', beard: '#F2EEE6', mustache: '#F2EEE6', beardLong: true, heads: 4, dhoti: '#F0A020', dhotiD: '#C8781A', chest: 'drape', drape: '#C8202A', necklace: 'garland', halo: '#FFD060', haloStyle: 'sun', build: 1.08 };
export const BRAHMA_ARMS: ArmPose[] = [{ sx: 14, sz: 18, el: 56, item: 'mala' }, { sx: 14, sz: 18, el: 56, item: 'kamandal' }, { sz: 62, sy: 90, el: -95, item: 'padma' }, { sz: 62, sy: 90, el: -95, item: 'book' }];

/* ---------- Ekalavya reel (researched Dec 2026) ---------- */
/** Ekalavya: young Nishada prince-archer, dark complexion, matted locks with a red cloth band + feather, forest/bark garments, bow + quiver */
export const EKALAVYA: Look = { skin: '#7A4A2C', skinD: '#5E3820', head: 'locks', hair: '#1A120E', tilak: 'red', dhoti: '#8A5A2E', dhotiD: '#6A4220', chest: 'drape', drape: '#A87A44', necklace: 'rudraksh', quiver: true, build: 1.0 };
/** Dronacharya: austere old brahmin-warrior teacher in white, white top-knot + long white beard, janeu, bow + quiver */
export const DRONA: Look = { skin: '#D2A07A', skinD: '#B08060', head: 'sage', hair: '#E8E4DC', tilak: 'vaishnav', beard: '#E8E4DC', mustache: '#E8E4DC', beardLong: true, dhoti: '#F4F0E6', dhotiD: '#D8CFBE', chest: 'drape', drape: '#F8F4EA', janeu: true, quiver: true, necklace: 'rudraksh', build: 1.0, height: 1.02 };
/** Arjuna: young prince archer, kirit crown (Kiriti), golden armour, Gandiva bow + quiver */
export const ARJUNA: Look = { skin: '#C8906A', skinD: '#A8704A', head: 'kirit', hair: '#1A1210', tilak: 'vaishnav', mustache: '#1A1210', dhoti: '#F2E6C0', dhotiD: '#C8B080', chest: 'kavach', sash: '#2A6AB8', necklace: 'gold', quiver: true, build: 1.05 };
/** Shri Krishna: dark-blue skin, gold crown with peacock feather, yellow pitambar, vaijayanti mala, flute */
export const KRISHNA: Look = { skin: '#3E5AA8', skinD: '#2E4488', head: 'feather', hair: '#0E0A14', tilak: 'vaishnav', dhoti: '#F2C020', dhotiD: '#C8961A', sash: '#F2C020', necklace: 'vaijayanti', build: 1.0 };
/** Drona's clay idol made by Ekalavya (everything in clay colours) */
export const DRONA_CLAY: Look = { ...DRONA, skin: '#B8743E', skinD: '#9A5E30', hair: '#A8683A', beard: '#A8683A', mustache: '#A8683A', dhoti: '#B07040', dhotiD: '#8E5A32', drape: '#B87A44', tilak: 'none', necklace: 'none', quiver: false, janeu: false };
/** Ekalavya's murti in the Khandsa temple (stone/bronze) */
export const EKALAVYA_MURTI: Look = { ...EKALAVYA, skin: '#5A4A3E', skinD: '#463A30', hair: '#3A3028', dhoti: '#E8822A', dhotiD: '#C8641A', drape: '#E8822A' };

/** Lord Shiva: light ash-blue skin, Neelkanth throat, jata with crescent moon + Ganga, third eye + tripundra, Vasuki, rudraksh, tiger-skin dhoti, trishul + damru */
export const SHIVA: Look = { skin: '#7FA4D8', skinD: '#5E84BC', neckC: '#3E5AA8', head: 'jata', hair: '#4A2C1A', tilak: 'tripundra', thirdEye: true, snake: true, rudraArms: true, print: 'leopard', belt: '#C8202A', hoops: true, chest: 'drape', dhoti: '#D99A3A', dhotiD: '#B87420', necklace: 'rudraksh', malas: 4, build: 1.05 };

/** Sadashiva (Panchamukha, the supreme form): five faces of different complexions, ten arms, same Shiva attire */
export const SADASHIVA: Look = { ...SHIVA, skin: '#F4F0E8', skinD: '#D6CEC2', neckC: '#8FA8D0', tilakC: '#8E949E', heads: 5, faceSkins: ['#F2EEE8', '#F6ECE6', '#F4EEDF', '#EEF0F4'], snake: true, build: 1.1, height: 1.04 }; // karpur-gauram: camphor-white

/** Mata Parvati (Gauri, with Shiva on Kailash): fair, two arms, red saree with gold border + pallu, red blouse, gold crown, sindoor, bindi, maang-tikka, nath, jhumkas, gold necklace and bangles */
export const PARVATI: Look = { skin: '#F2C6A2', skinD: '#D8A282', head: 'devi', hair: '#140C0A', tilak: 'none', female: true, dhoti: '#E2401E', dhotiD: '#C02A14', blouse: '#1E9A3A', border: '#E8B02A', chest: 'drape', drape: '#D8281E', necklace: 'none', malas: 0, build: 0.86, height: 0.96 };

/** Shri Ganesha: elephant head with curling trunk + broken tusk, pot belly, yellow dhoti, red uttariya, tall gold mukut, tripundra with red trishul tilak, flower garland */
export const GANESHA: Look = { skin: '#F2B898', skinD: '#D89878', head: 'kirit', hair: '#F2B898', tilak: 'none', gaja: true, belly: 1.0, dhoti: '#F2C020', dhotiD: '#C8961A', chest: 'drape', drape: '#C81E2A', necklace: 'garland', build: 1.2, height: 0.95 };
/** Shani Dev: deep blue-black skin, gold mukut, dark navy robes, black/gold ornaments, moustache, trishul, gada, abhaya; crow vahan */
export const SHANI: Look = { skin: '#3A4682', skinD: '#283266', head: 'mukut', hair: '#0E0A14', tilak: 'tripundra', mustache: '#0E0A14', mustacheUp: true, dhoti: '#1E2856', dhotiD: '#141C40', chest: 'drape', drape: '#2A3878', necklace: 'gold', malas: 2, build: 1.08 };
/** Devraj Indra: golden skin, fan-shaped gold kirit, royal yellow + red garments, gold kavach and jewels, vajra; Airavata white elephant */
export const INDRA: Look = { skin: '#EEC48E', skinD: '#D0A26E', head: 'kirit', hair: '#2A1A10', tilak: 'vaishnav', mustache: '#2A1A10', dhoti: '#F2B82A', dhotiD: '#C88A14', sash: '#C81E2A', chest: 'kavach', necklace: 'gold', build: 1.08 };

/** Standing Shiva gripping the trishul in his RIGHT hand (user, Dec 2026): upper arm down at his side, elbow bent forward,
 *  fist at the waist round the shaft, trishul straight upright beside him with its foot near the ground. Use as arms[1] for SHIVA. */
export const TRI_HOLD: ArmPose = { sx: 0, sz: 14, el: 80, item: 'trishul', itemRot: [92, 0, 14] };
// Hanuman: orange-red vanara face with pale muzzle, gold mukut, red-saffron dhoti, gold kavach-less bare muscular chest, janeu, gold armbands, long curled tail, gold gada; Ram-bhakt (vaishnav tilak in sindoor)
export const HANUMAN: Look = { skin: '#D9A066', skinD: '#B47E48', head: 'hanuman', hair: '#8A5A2E', tilak: 'vaishnav', tilakC: '#D81E14', vanara: '#EFA58E', tail: '#C8925A', dhoti: '#E8601E', dhotiD: '#2E8A3A', sash: '#E8508A', chest: 'bare', janeu: true, necklace: 'garland', malas: 1, build: 1.22, height: 1.0 };
// Maa Vaishnavi (Vaishno Devi, kanya / sadhvi form): young goddess, red saree with gold border, small jewelled crown, no third eye, soft halo
export const VAISHNAVI: Look = { skin: '#F4CCA8', skinD: '#DAA886', head: 'kanya', hair: '#140C0A', tilak: 'none', female: true, dhoti: '#D8141E', dhotiD: '#A80E16', blouse: '#C8101A', border: '#E8B02A', chest: 'drape', drape: '#C8101A', necklace: 'gold', height: 0.74, build: 0.74, headScale: 1.06 };
// grown divine form (for wide shots of the goddess, not the kanya)
export const VAISHNAVI_DEVI: Look = { ...VAISHNAVI, head: 'devi', height: 0.96, build: 1, headScale: 1 };
// Mahakali form taken at the cave: deep blue-black skin, open wild hair, red-gold attire, fierce, four arms (khadga, trishul, abhaya, varada)
export const MAHAKALI: Look = { skin: '#2A2E48', skinD: '#1C2034', head: 'devi', hair: '#0A0608', hairOpen: true, tilak: 'none', thirdEye: true, female: true, eyeC: '#B0141E', dhoti: '#8A0E14', dhotiD: '#5A0A0E', blouse: '#C8101A', border: '#E8B02A', chest: 'drape', drape: '#A00E16', necklace: 'garland', build: 1.05, height: 1.05 };
// Bhairavnath: Nath-yogi tantrik, disciple of Gorakhnath: black matted top-knot, beard, big Nath kundal earrings, tripundra, maroon/saffron robes, rudraksh
export const BHAIRAV: Look = { skin: '#A8724A', skinD: '#88583A', head: 'sage', hair: '#1E140E', hoops: true, tilak: 'tripundra', beard: '#1E140E', mustache: '#1E140E', beardLong: true, eyeC: '#5A1410', dhoti: '#C8541A', dhotiD: '#9A3E12', chest: 'drape', drape: '#6A2416', necklace: 'rudraksh', malas: 2, build: 1.12, height: 1.04 };
// Pandit Shridhar: poor Vaishnav brahmin devotee of Hansali village: grey top-knot, short grey beard, Vaishnav tilak, white dhoti, janeu, tulsi mala
export const SHRIDHAR: Look = { skin: '#C8906A', skinD: '#A8704A', head: 'sage', hair: '#B8B2A8', tilak: 'vaishnav', beard: '#C8C2B8', mustache: '#C8C2B8', dhoti: '#F2EEE4', dhotiD: '#D8CFBE', chest: 'drape', drape: '#F0E8D4', janeu: true, necklace: 'rudraksh', build: 0.95 };
// Guru Gorakhnath (user reference): youthful yogi, long dark wavy hair, no beard, tripundra + red dot, gold kundal, red robe, rudraksh, halo
export const GORAKH: Look = { skin: '#EAC09A', skinD: '#CCA07A', head: 'sage', hair: '#2A1A10', hairOpen: true, hoops: true, tilak: 'tripundra', dhoti: '#D8301E', dhotiD: '#A82214', chest: 'drape', drape: '#D8301E', necklace: 'rudraksh', malas: 3, build: 1.0 };


/** Panchmukhi Hanuman (user reference, Dec 2026): Hanuman centre, Narasimha + Hayagriva screen-left, Garuda + Varaha screen-right, ten arms, red-orange robe, flower garland */
export const PANCHMUKHI: Look = { ...HANUMAN, panch: true, head: 'kirit', crownScale: 0.66, kneeDhoti: true, shawl: '#E0501E', dhoti: '#F08A1E', dhotiD: '#D8641A', sash: '#C8202A', border: '#E8B02A', build: 1.28 };
