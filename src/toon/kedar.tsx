// Kedarnath sets in real 3D toon style: temple exterior (with Nandi, pilgrims, lamps, prayer flags, snow peaks) and garbhagriha interior.
// Units: a person is ~10 tall. Exterior: courtyard y=0, plinth top y=4, temple facade at z=0 facing -z (camera stays at negative z).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Clouds } from './sky';
import { toon, Ink, brickTex, tileTex, worldBox, scaleUV, Flame, V3, hash, fbm, toonGrad, glowTex } from './kit3d';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';
const stoneTex = () => brickTex('kstone', { rows: 6, cols: 3, base: ['#A4A3A6', '#9A999D', '#B0AFB2', '#8F8E93', '#A9A6A4'], mortar: '#55535A' });
const TILE = 12; // world units per texture repeat (6 courses of ~2 units)

/* ---------------- lights ---------------- */
export const ExteriorLights: React.FC = () => (
  <>
    <hemisphereLight args={['#D8DEFF', '#6A5A50', 1.4]} />
    <directionalLight position={[-120, 200, -160]} intensity={2.4} color="#FFF1E2" castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-120} shadow-camera-right={120} shadow-camera-top={140} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={700} shadow-bias={-0.0006} />
    <ambientLight intensity={0.35} color="#B8B0E0" />
  </>
);

/* ---------------- terrain + mountains ---------------- */
export const Valley: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(3000, 3000, 160, 160); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const grass = new THREE.Color('#5E9E4A'), grass2 = new THREE.Color('#78B455'), rock = new THREE.Color('#8A8C9A'), snow = new THREE.Color('#EEF1F8');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z - 20);
      const rise = Math.max(0, r - 110) / 1300;
      const y = r < 110 ? -0.3 : (fbm(x / 90, z / 90) - 0.35) * 40 * Math.min(1, (r - 110) / 120) + rise * rise * 900;
      p.setY(i, y);
      const c = y > 150 + fbm(x / 40, z / 40) * 60 ? snow : y > 90 ? rock : hash(Math.round(x / 19), Math.round(z / 19)) > 0.5 ? grass : grass2;
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={geo} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />;
};
export const peakGeo = (r: number, h: number, seed: number, snowLine: number) => {
  const g = new THREE.ConeGeometry(r, h, 40, 22, true); const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
  const rock = new THREE.Color('#77799A'), rockD = new THREE.Color('#5E6084'), snow = new THREE.Color('#F4F5FB');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = (y + h / 2) / h, a = Math.atan2(z, x);
    const n = fbm(a * 2.2 + seed, t * 6 + seed) - 0.5, k = 1 + n * 0.55 * (1 - t * 0.6);
    p.setX(i, x * k); p.setZ(i, z * k); p.setY(i, y + n * h * 0.08);
    const snowy = t > snowLine + n * 0.35 || (t > snowLine - 0.25 && fbm(a * 9 + seed, t * 14) > 0.62);
    const c = snowy ? snow : fbm(a * 5, t * 9 + seed) > 0.5 ? rock : rockD; col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
};
export const Peaks: React.FC = () => {
  const list = useMemo(() => [
    { p: [10, 0, 620] as V3, r: 330, h: 620, s: 1, sl: 0.38 }, { p: [-330, 0, 700] as V3, r: 260, h: 470, s: 2, sl: 0.42 },
    { p: [360, 0, 720] as V3, r: 280, h: 520, s: 3, sl: 0.4 }, { p: [-620, 0, 900] as V3, r: 300, h: 420, s: 4, sl: 0.45 }, { p: [650, 0, 940] as V3, r: 300, h: 450, s: 5, sl: 0.45 },
  ].map((q) => ({ ...q, g: peakGeo(q.r, q.h, q.s, q.sl) })), []);
  return <>{list.map((q, i) => <mesh key={i} geometry={q.g} material={toon('#ffffff', { vc: true, flat: true })} position={[q.p[0], q.h / 2 - 20, q.p[2]]} />)}</>;
};

/* ---------------- temple ---------------- */
export const KT = { w: 42, d: 34, h: 28, gh: 16, base: 4 };
const Lathe: React.FC<{ pts: [number, number][]; color: string; position?: V3; seg?: number; ink?: number }> = ({ pts, color, position, seg = 32, ink = 0 }) => {
  const geo = useMemo(() => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), [JSON.stringify(pts), seg]); // eslint-disable-line
  return <Ink geo={geo} mat={toon(color)} position={position} w={ink} />;
};
export const Bell: React.FC<{ top: V3; s?: number; swing?: number; chain?: number }> = ({ top, s = 1, swing = 0, chain = 4 }) => (
  <group position={top} rotation={[(swing * Math.PI) / 180, 0, 0]}>
    <mesh position={[0, -chain / 2, 0]} material={toon('#8A6A2A')}><cylinderGeometry args={[0.12, 0.12, chain, 6]} /></mesh>
    <group position={[0, -chain, 0]} scale={s}>
      <Lathe pts={[[0.01, 0.2], [0.5, 0.05], [0.8, -0.6], [0.95, -1.6], [1.35, -2.6], [1.5, -2.85], [1.2, -2.8]]} color={GOLD} />
      <mesh position={[0, -2.9, 0]} material={toon('#8A5A1A')}><sphereGeometry args={[0.28, 12, 10]} /></mesh>
    </group>
  </group>
);
export const LampStand: React.FC<{ at: V3; h?: number; f: number; seed?: number; flames?: boolean }> = ({ at, h = 11, f, seed = 0, flames = true }) => {
  const tiers: [number, number][] = [[0.55, 2.2], [0.78, 1.6], [1, 1.1]];
  return (
    <group position={at}>
      <Lathe pts={[[0.01, 0], [2, 0], [2, 0.5], [1.2, 0.9], [0.5, 1.4], [0.45, h], [0.01, h]]} color={GOLD} seg={24} />
      {tiers.map(([k, r], i) => <Lathe key={i} pts={[[0.01, h * k - 0.5], [0.5, h * k - 0.5], [r, h * k], [r * 1.05, h * k + 0.3], [0.01, h * k + 0.3]]} color={GOLD_L} seg={24} />)}
      {flames && tiers.map(([k, r], i) => Array.from({ length: i === 2 ? 1 : 4 }, (_, j) => {
        const a = (j / 4) * Math.PI * 2 + 0.4, rr = i === 2 ? 0 : r * 0.8;
        return <Flame key={`${i}${j}`} at={[Math.cos(a) * rr, h * k + 0.35, Math.sin(a) * rr]} f={f} s={0.55} seed={seed + i * 5 + j} glow={0.7} />;
      }))}
    </group>
  );
};
const emblemTex = () => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#7A787E'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = '#A8A6AB'; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill();
  g.strokeStyle = '#D9A02A'; g.lineWidth = 14; g.lineCap = 'round';
  g.beginPath(); g.moveTo(128, 205); g.lineTo(128, 52); g.moveTo(84, 92); g.quadraticCurveTo(84, 150, 128, 150); g.quadraticCurveTo(172, 150, 172, 92); g.moveTo(84, 92); g.lineTo(84, 70); g.moveTo(172, 92); g.lineTo(172, 70); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export const Temple: React.FC<{ f: number }> = ({ f }) => {
  const { w, d, h, gh, base } = KT, hw = w / 2;
  const geos = useMemo(() => {
    const shape = new THREE.Shape([new THREE.Vector2(-hw, 0), new THREE.Vector2(hw, 0), new THREE.Vector2(hw, h), new THREE.Vector2(0, h + gh), new THREE.Vector2(-hw, h)]);
    const hole = new THREE.Path([new THREE.Vector2(-6, 0.01), new THREE.Vector2(-6, 17), new THREE.Vector2(6, 17), new THREE.Vector2(6, 0.01)]); shape.holes.push(hole);
    const facade = scaleUV(new THREE.ExtrudeGeometry(shape, { depth: 2.5, bevelEnabled: false }), 1 / TILE);
    const slope = Math.atan2(gh, hw), len = Math.hypot(hw + 2, gh + 1.5);
    return { facade, slope, len, side: worldBox(2.5, h, d, TILE), back: worldBox(w, h, 2.5, TILE), shBase: worldBox(32, 36, 32, TILE), plinth: worldBox(70, base, 84, TILE), emblem: emblemTex() };
  }, []); // eslint-disable-line
  const st = toon('#ffffff', { map: stoneTex() });
  const roofTex = useMemo(() => brickTex('roof', { rows: 4, cols: 6, base: ['#7E7C84', '#706E76', '#8A8890'], mortar: '#4A4850' }), []);
  // shikhara tiers
  const tiers = Array.from({ length: 9 }, (_, i) => ({ y: base + 36 + i * 5, r0: (31 - i * 2.4) / Math.SQRT2 * 1.06, r1: (31 - (i + 1) * 2.4) / Math.SQRT2 * 1.06 }));
  const topY = base + 36 + 9 * 5;
  const wave = (i: number) => Math.sin(f / 4 + i * 1.3) * 0.6;
  return (
    <group>
      <mesh geometry={geos.plinth} material={st} position={[0, base / 2, 22]} receiveShadow castShadow />
      {[0, 1, 2].map((i) => <mesh key={i} geometry={worldBox(30, base - i * 1.33, 2.6, TILE)} material={st} position={[0, (base - i * 1.33) / 2, -21.3 - i * 2.6]} receiveShadow />)}
      <group position={[0, base, -2.5]}>
        <mesh geometry={geos.facade} material={st} castShadow receiveShadow />
      </group>
      {/* pilasters + gable cornice */}
      {[-1, 1].map((sg) => <mesh key={sg} geometry={worldBox(3.4, h, 3.4, TILE)} material={toon('#B4B2B8', { map: stoneTex() })} position={[sg * (hw + 0.4), base + h / 2, -1.4]} castShadow />)}
      <mesh position={[0, base + h - 0.6, -2.9]} material={toon('#C2C0C6')} castShadow><boxGeometry args={[w + 3, 1.6, 1.4]} /></mesh>
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * hw / 2, base + h + gh / 2 + 0.6, -2.9]} rotation={[0, 0, sg * -geos.slope]} material={toon('#C2C0C6')} castShadow><boxGeometry args={[geos.len, 1.8, 1.6]} /></mesh>)}
      {/* emblem */}
      <mesh position={[0, base + h + gh * 0.4, -2.75]} rotation={[0, Math.PI, 0]}><circleGeometry args={[4.4, 40]} /><meshToonMaterial map={geos.emblem} gradientMap={toonGrad()} /></mesh>
      {/* side + back walls, roof */}
      {[-1, 1].map((sg) => <mesh key={sg} geometry={geos.side} material={st} position={[sg * (hw - 1.25), base + h / 2, d / 2]} castShadow receiveShadow />)}
      <mesh geometry={geos.back} material={st} position={[0, base + h / 2, d]} castShadow />
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * hw / 2, base + h + gh / 2 + 0.2, d / 2 - 1]} rotation={[0, 0, sg * -geos.slope]} castShadow receiveShadow>
        <boxGeometry args={[geos.len + 1, 1.2, d + 4]} /><meshToonMaterial color="#9C9AA2" map={roofTex} gradientMap={toonGrad()} />
      </mesh>)}
      {/* doorway: dark inner, warm sanctum glow, gold frame */}
      <mesh position={[0, base + 8.5, 6]} material={toon('#2A170E')}><boxGeometry args={[12, 17, 0.5]} /></mesh>
      <sprite position={[0, base + 6, 5.4]} scale={[16, 16, 1]}><spriteMaterial map={glowTex()} transparent depthWrite={false} opacity={0.9} /></sprite>
      <mesh position={[0, base + 0.9, 5.2]} scale={[3.2, 2.4, 1.2]} material={toon('#2E2826')}><sphereGeometry args={[1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, base + 0.5, 5.2]} rotation={[-Math.PI / 2, 0, 0]} material={toon(GOLD)}><ringGeometry args={[3.2, 4, 32]} /></mesh>
      <Flame at={[-4, base + 3.2, 5]} f={f} s={0.6} seed={3} /><Flame at={[4, base + 3.2, 5]} f={f} s={0.6} seed={8} />
      <mesh position={[0, 4 + 0.1, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#3A2618')}><planeGeometry args={[12, 8]} /></mesh>
      {[-6.6, 6.6].map((x) => <mesh key={x} position={[x, base + 9, -2.9]} material={toon(GOLD)} castShadow><boxGeometry args={[1.4, 18, 1]} /></mesh>)}
      <mesh position={[0, base + 17.6, -2.9]} material={toon(GOLD)} castShadow><boxGeometry args={[14.6, 1.4, 1]} /></mesh>
      <Bell top={[-4, base + 16.8, -3.4]} s={0.8} swing={Math.sin(f / 9) * 8} chain={1.4} />
      <Bell top={[4, base + 16.8, -3.4]} s={0.8} swing={Math.sin(f / 10 + 1) * 8} chain={1.4} />
      {/* shikhara */}
      <mesh geometry={geos.shBase} material={st} position={[0, base + 18, d + 16]} castShadow receiveShadow />
      {tiers.map((t, i) => (
        <group key={i} position={[0, t.y, d + 16]}>
          <mesh position={[0, 0.5, 0]} rotation={[0, Math.PI / 4, 0]} material={toon('#B0AEB4')} castShadow><cylinderGeometry args={[t.r0 * 1.04, t.r0 * 1.04, 1, 4]} /></mesh>
          <mesh position={[0, 3, 0]} rotation={[0, Math.PI / 4, 0]} material={toon(i % 2 ? '#9C9AA0' : '#A8A6AC', { flat: true })} castShadow><cylinderGeometry args={[t.r1, t.r0, 4, 4]} /></mesh>
        </group>
      ))}
      <mesh position={[0, topY + 1.4, d + 16]} scale={[1, 0.38, 1]} material={toon('#A8A6AC')} castShadow><sphereGeometry args={[6, 24, 14]} /></mesh>
      <Lathe pts={[[0.01, 0], [1.6, 0.2], [2.4, 1.6], [1.4, 3], [0.6, 3.6], [0.9, 4.2], [0.01, 6.5]]} color={GOLD} position={[0, topY + 2.6, d + 16]} />
      <mesh position={[2.4, topY + 9, d + 16]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.2, 0.2, 16, 6]} /></mesh>
      <Flag at={[2.4, topY + 16.5, d + 16]} f={f} />
      {/* prayer flags from the top to the facade corners */}
      {[-1, 1].map((sg) => <Bunting key={sg} a={[0, topY + 8, d + 16]} b={[sg * (hw + 1), base + h + 1, -2]} f={f} n={22} seed={sg} />)}
      {wave(0) > 99 && null}
    </group>
  );
};
export const Flag: React.FC<{ at: V3; f: number; w?: number; h?: number; c?: string }> = ({ at, f, w = 9, h = 5, c = '#F2731C' }) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(w, h, 12, 2), [w, h]);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + w / 2; p.setZ(i, Math.sin(f / 4 - x * 0.6) * 0.5 * (x / w)); p.setY(i, (p.getY(i)) * (1 - (x / w) * 0.85)); }
  p.needsUpdate = true; geo.computeVertexNormals();
  return <mesh geometry={geo} position={[at[0] + w / 2, at[1], at[2]]}><meshToonMaterial color={c} side={THREE.DoubleSide} gradientMap={toonGrad()} /></mesh>;
};
const BCOL = ['#E8402A', '#F2A41E', '#2A78D8', '#F4EEE2', '#3AA04A'];
export const Bunting: React.FC<{ a: V3; b: V3; f: number; n?: number; seed?: number }> = ({ a, b, f, n = 20, seed = 0 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n, sag = Math.sin(t * Math.PI) * 7;
      const p: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag, a[2] + (b[2] - a[2]) * t];
      return <mesh key={i} position={p} rotation={[Math.sin(f / 5 + i + seed) * 0.4, Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2, 0]}>
        <coneGeometry args={[1, 2.4, 3]} /><meshToonMaterial color={BCOL[i % 5]} side={THREE.DoubleSide} gradientMap={toonGrad()} />
      </mesh>;
    })}
  </group>
);

/* ---------------- Nandi (dark stone bull, seated, facing +z) ---------------- */
export const Nandi: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 40, 28), []);
  const cap = useMemo(() => new THREE.CapsuleGeometry(1, 2, 10, 24), []);
  const horn = useMemo(() => new THREE.ConeGeometry(0.5, 2.6, 20), []);
  const m = toon('#3E3C46'), mL = toon('#55525E'), red = toon('#C81E2A'), gold = toon(GOLD);
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <mesh position={[0, 1.5, 0]} material={toon('#8E8C92', { map: stoneTex() })} castShadow receiveShadow><boxGeometry args={[12, 3, 19]} /></mesh>
      <mesh position={[0, 3.1, 0]} material={red}><boxGeometry args={[11.4, 0.4, 18.4]} /></mesh>
      <group position={[0, 3.3, 0]}>
        <Ink geo={sph} mat={m} scale={[4.6, 4, 7.4]} position={[0, 4.2, -0.6]} w={0.025} />
        <Ink geo={sph} mat={mL} scale={[3, 2.6, 3.2]} position={[0, 7.2, 3.2]} w={0.03} />
        <Ink geo={sph} mat={m} scale={[2.2, 2.6, 3]} position={[0, 8.4, 7.8]} w={0.04} />
        <Ink geo={sph} mat={mL} scale={[1.6, 1.4, 1.4]} position={[0, 7, 10.4]} w={0.05} />
        {[-1, 1].map((sg) => (
          <group key={sg}>
            <Ink geo={horn} mat={toon('#6A6672')} position={[sg * 1.9, 11.3, 7.6]} rotation={[0, 0, sg * -0.55]} w={0.05} />
            <Ink geo={sph} mat={m} scale={[1, 0.42, 0.7]} position={[sg * 2.4, 9.4, 7]} w={0.06} />
            <Ink geo={cap} mat={mL} scale={[1.25, 1.2, 1.25]} position={[sg * 3.9, 1.3, 3.6]} rotation={[Math.PI / 2, 0, 0]} w={0.04} />
            <Ink geo={sph} mat={mL} scale={[1.8, 2.2, 3.1]} position={[sg * 4, 2.2, -4.4]} w={0.03} />
          </group>
        ))}
        {/* red cloth with gold border over the back */}
        <mesh position={[0, 4.6, -0.8]} scale={[4.75, 4.15, 3.4]} material={red} castShadow><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42]} /></mesh>
        <mesh position={[0, 4.6 + 4.15 * Math.cos(Math.PI * 0.42), -0.8]} rotation={[Math.PI / 2, 0, 0]} scale={[4.75 * Math.sin(Math.PI * 0.42), 3.4 * Math.sin(Math.PI * 0.42), 1]} material={gold}><torusGeometry args={[1, 0.06, 8, 48]} /></mesh>
        {/* marigold garland on the neck */}
        {Array.from({ length: 16 }, (_, i) => { const a = (i / 15) * Math.PI; return <mesh key={i} position={[Math.cos(a) * 2.6, 6.2 - Math.sin(a) * 1.6, 6.2 + Math.sin(a) * 0.8]} material={toon(i % 2 ? '#FF8A1E' : '#FFB020')}><sphereGeometry args={[0.5, 10, 8]} /></mesh>; })}
      </group>
    </group>
  );
};

/* ---------------- pilgrim ---------------- */
export const Pilgrim: React.FC<{ at: V3; cloth: string; female?: boolean; rotY?: number; f: number; seed?: number; hair?: string }> = ({ at, cloth, female, rotY = 0, f, seed = 0, hair }) => {
  const sway = Math.sin(f / 18 + seed) * 0.04;
  const skin = toon('#C98A5C');
  return (
    <group position={at} rotation={[0, rotY, sway]}>
      <Ink geo={useMemo(() => new THREE.CylinderGeometry(1.2, female ? 2 : 1.55, 6.2, 20), [female])} mat={toon(cloth)} position={[0, 3.1, 0]} w={0.04} />
      <Ink geo={useMemo(() => new THREE.CapsuleGeometry(1.25, 1.4, 6, 16), [])} mat={toon(cloth)} position={[0, 6.8, 0]} w={0.04} />
      {[-1, 1].map((sg) => <Ink key={sg} geo={useMemo(() => new THREE.CapsuleGeometry(0.38, 2.8, 4, 10), [])} mat={toon(female ? cloth : '#C98A5C')} position={[sg * 1.45, 6.3, 0.2]} rotation={[0.15, 0, sg * 0.12]} w={0.06} />)}
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])} mat={skin} position={[0, 9.4, 0]} scale={[0.95, 1.08, 0.95]} w={0.05} />
      <mesh position={[0, 9.75, 0.05]} scale={[1.02, 0.9, 1.02]} material={toon(hair ?? (female ? cloth : hash(seed, 3) > 0.5 ? '#F2EADA' : '#2A1A14'))}><sphereGeometry args={[1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} /></mesh>
    </group>
  );
};

/* ---------------- full exterior set ---------------- */
const PIL: [number, number, string, boolean, number][] = [
  [-9, -6, '#E07A1E', false, 0.2], [-4.5, -8, '#D4283A', true, -0.1], [6.5, -6.5, '#EDE2CC', false, 0], [10.5, -8, '#D84A8A', true, 0.4], [-14, -3, '#2E8050', true, 0.6],
  [15, -3, '#F0A020', false, -0.5], [-4, -34, '#3A5AA8', false, 0.3], [-12, -46, '#E07A1E', true, -0.2], [-22, -38, '#C8202A', false, 0.7], [24, -52, '#F4E8D8', false, -0.6], [18, -30, '#7A3A9A', true, 0.2],
];
export const KedarExterior: React.FC<{ f: number }> = ({ f }) => {
  const court = useMemo(() => { const t = tileTex('court', ['#9A9894', '#8E8C88', '#A4A29E', '#93918D'], '#6A6866', 3); return t; }, []);
  return (
    <>
      <ExteriorLights />
      <Clouds f={f} time="dusk" centre={[0, 0, 0]} radius={800} height={260} />
      <Valley />
      <Peaks />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -20]} receiveShadow><planeGeometry args={[150, 130]} /><meshToonMaterial map={court} color="#ffffff" gradientMap={toonGrad()} /></mesh>
      <Temple f={f} />
      <Nandi at={[8, 0, -46]} s={1} />
      {PIL.map(([x, z, c, fem, r], i) => <Pilgrim key={i} at={[x, z > -21 ? KT.base : 0, z]} cloth={c} female={fem} rotY={r + (z > -21 ? Math.PI : 0)} f={f} seed={i} />)}
      {[-10, 10].map((x, i) => <LampStand key={x} at={[x, KT.base, -4.5]} f={f} seed={i * 9} />)}
    </>
  );
};

/* ---------------- interior: garbhagriha with the triangular shivling ---------------- */
export const shivH = (u: number, w: number, H = 11) => {
  const L = 15, Wd = 8, e = 1 - (u / L) ** 2 - (w / Wd) ** 2;
  if (e <= 0) return -0.6;
  const tri = u < 4 ? (u + L) / (4 + L) : Math.max(0, 1 - ((u - 4) / (L - 4)) * 1.12);
  const ridge = Math.exp(-((w / (Wd * 0.6)) ** 2));
  const rough = (fbm(u * 0.55 + 3, w * 0.55) - 0.5) * 2.2 + (fbm(u * 2.1, w * 2.1) - 0.5) * 0.7;
  return Math.max(0.3, H * tri * ridge * Math.min(1, e * 2.4) + rough * Math.min(1, e * 2.5) + 0.6);
};
export const Shivling: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(31, 17, 124, 68); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const a = new THREE.Color('#252226'), b = new THREE.Color('#38343A'), c2 = new THREE.Color('#4C464E');
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), w = p.getZ(i), y = shivH(u, w); p.setY(i, y + 1);
      const s = fbm(u * 0.9, w * 0.9 + y * 0.3); const c = s > 0.62 ? c2 : s > 0.45 ? b : a; col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  const ring = useMemo(() => {
    const s = new THREE.Shape(); s.absellipse(0, 0, 17.6, 9.8, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path(); hole.absellipse(0, 0, 15.2, 8.2, 0, Math.PI * 2, true, 0); s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 2, curveSegments: 64 }); g.rotateX(-Math.PI / 2); return g;
  }, []);
  const fill = useMemo(() => { const s = new THREE.Shape(); s.absellipse(0, 0, 15.4, 8.4, 0, Math.PI * 2, false, 0); const g = new THREE.ShapeGeometry(s, 64); g.rotateX(-Math.PI / 2); return g; }, []);
  // marigold garlands draped over the ridge
  const beads = useMemo(() => {
    const lines: [number, number, number, number, number][] = [[-12.5, -2, 4, -1.4, 34], [-6, -6.6, 4.5, -0.4, 22], [1, -7, 9, -0.6, 18], [-14, -4.8, 13, -5.6, 50], [-8, 5.5, 6, 1.2, 24], [3, 6, 11, 2, 16]];
    const out: { p: V3; c: string }[] = [];
    lines.forEach(([u0, w0, u1, w1, n], li) => { for (let i = 0; i <= n; i++) { const t = i / n, u = u0 + (u1 - u0) * t, w = w0 + (w1 - w0) * t; out.push({ p: [u, shivH(u, w) + 1.45, w], c: ['#FF8A1E', '#FFB21E', '#F2581E'][(i + li) % 3] }); } });
    return out;
  }, []);
  const bead = useMemo(() => new THREE.SphereGeometry(0.46, 12, 10), []);
  return (
    <group>
      <mesh geometry={fill} position={[0, 1.05, 0]} material={toon('#2A2224')} />
      <mesh geometry={geo} material={toon('#ffffff', { vc: true })} castShadow receiveShadow />
      <mesh geometry={ring} material={toon(GOLD)} castShadow receiveShadow />
      {beads.map((b, i) => <mesh key={i} geometry={bead} position={b.p} material={toon(b.c)} />)}
      {/* white sandal-paste marks */}
      {[[-4, -3.5], [2, -3], [-8, -2.6]].map(([u, w], i) => <mesh key={i} position={[u, shivH(u, w) + 1.2, w]} rotation={[-0.6, 0, 0]} material={toon('#F4EEE4')}><boxGeometry args={[1.8, 0.1, 0.35]} /></mesh>)}
    </group>
  );
};
export const Diya: React.FC<{ at: V3; f: number; s?: number }> = ({ at, f, s = 1 }) => (
  <group position={at} scale={s}>
    <Lathe pts={[[0.01, 0], [0.7, 0], [1.6, 0.6], [1.8, 0.9], [1.5, 0.8], [0.01, 0.7]]} color="#A8501E" seg={28} />
    <Flame at={[0.9, 0.9, 0]} f={f} s={0.8} glow={1} />
  </group>
);
export const KedarInterior: React.FC<{ f: number }> = ({ f }) => {
  const walls = useMemo(() => brickTex('warm', { rows: 6, cols: 3, base: ['#8A5A34', '#7A4E2C', '#966438', '#6E4628', '#9E6C3E'], mortar: '#3A2212' }), []);
  const floor = useMemo(() => tileTex('floor', ['#6A4428', '#5E3C24', '#74492C'], '#3A2414', 3), []);
  const wm = toon('#ffffff', { map: walls });
  const lamps: V3[] = [[-21, 0, 4], [21, 0, 4], [-26, 0, 14], [26, 0, 14]];
  return (
    <>
      <hemisphereLight args={['#FFE2C0', '#3A2010', 0.7]} />
      <ambientLight intensity={0.3} color="#FFC890" />
      <pointLight position={[0, 20, -14]} intensity={420} distance={140} decay={1.6} color="#FFD49A" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-20, 14, 6]} intensity={150} distance={60} decay={1.6} color="#FFA040" />
      <pointLight position={[20, 14, 6]} intensity={150} distance={60} decay={1.6} color="#FFA040" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow geometry={useMemo(() => scaleUV(new THREE.PlaneGeometry(90, 90), 90 / 14), [])}><meshToonMaterial map={floor} gradientMap={toonGrad()} /></mesh>
      <mesh position={[0, 24, 24]} geometry={useMemo(() => worldBox(90, 48, 1, 14), [])} material={wm} receiveShadow />
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 36, 24, 0]} geometry={useMemo(() => worldBox(1, 48, 60, 14), [])} material={wm} receiveShadow />)}
      {/* dark arches on the back wall */}
      {[-20, 0, 20].map((x) => <mesh key={x} position={[x, 18, 23.3]} material={toon('#5A3418')}><circleGeometry args={[8, 32, 0, Math.PI]} /></mesh>)}
      {[16, 27, 38].map((y) => <mesh key={y} position={[0, y, 22.6]} material={toon('#6A3A1A')} castShadow><boxGeometry args={[90, 1.2, 1.4]} /></mesh>)}
      <mesh position={[0, 48, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon('#24160C')}><planeGeometry args={[90, 70]} /></mesh>
      <Shivling />
      {lamps.map((p, i) => <LampStand key={i} at={p} h={15} f={f} seed={i * 7} />)}
      <Bell top={[-11, 48, -6]} s={1.5} swing={Math.sin(f / 11) * 14} chain={14} />
      <Bell top={[12, 48, -2]} s={1.5} swing={Math.sin(f / 13 + 1) * 12} chain={10} />
      <Bell top={[0, 48, 8]} s={1.2} swing={Math.sin(f / 9 + 2) * 10} chain={18} />
      <Diya at={[0, 0, -15]} f={f} s={1.4} />
    </>
  );
};
