// HIMALAYA IN WINTER (Puran Paper "Badrinath" reference, Dec 2026): falling square snowflakes, snow-loaded pine forest,
// lavender-shaded snow ground, jagged white peaks, frozen turquoise stream with ice floes, chimney smoke, crows,
// a lavender-grey winter sky, and the approved-style white NANDI bull (standing, big hump, red tilak, short ivory horns).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { toon, canvasTex, Ink, hash, V3 } from './kit3d';
import { peakGeo } from './kedar';
import { SmokePuffs } from './coast';

/** winter sky: soft lavender-grey overcast (top darker, near the horizon almost white) */
export const SKY_WINTER = 'linear-gradient(#8E8CB0 0%,#B4B2CE 35%,#D9D8E8 70%,#EEEEF4 100%)';
export const FOG_WINTER: [string, number, number] = ['#E4E3EE', 220, 2200];
export const winterLights = <>
  <hemisphereLight args={['#FFFFFF', '#9C98C8', 1.45]} />
  <directionalLight position={[-50, 90, -70]} intensity={1.9} color="#FFF8F0" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} />
  <ambientLight intensity={0.35} color="#D8D6F0" />
</>;

/* ---------------- snow ground: white with soft lavender shadow patches and drifts ---------------- */
export const snowTex = () => canvasTex('snowG', 1024, (c, S) => {
  c.fillStyle = '#F6F7FB'; c.fillRect(0, 0, S, S);
  for (let i = 0; i < 70; i++) { // lavender shadow blobs, flat cartoon edges
    c.fillStyle = i % 3 ? 'rgba(170,168,214,0.30)' : 'rgba(150,148,200,0.38)';
    c.beginPath(); c.ellipse(hash(i, 1) * S, hash(i, 2) * S, 20 + hash(i, 3) * 70, 8 + hash(i, 4) * 26, hash(i, 5) * 3, 0, 7); c.fill();
  }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.ellipse(hash(i, 6) * S, hash(i, 7) * S, 10 + hash(i, 8) * 40, 4 + hash(i, 9) * 12, hash(i, 10) * 3, 0, 7); c.fill(); }
});
export const SnowGround: React.FC<{ size?: number; tile?: number }> = ({ size = 1400, tile = 60 }) => {
  const t = snowTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(size / tile, size / tile);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#FFFFFF', { map: t, key: 'snowGround' })}><planeGeometry args={[size, size]} /></mesh>;
};
/** low rounded snow drifts / snow-covered rocks */
export const SnowMounds: React.FC<{ n?: number; r0?: number; r1?: number; seed?: number; centre?: V3 }> = ({ n = 14, r0 = 14, r1 = 60, seed = 2, centre = [0, 0, 0] }) => <group position={centre}>
  {Array.from({ length: n }, (_, i) => { const a = hash(i, seed) * Math.PI * 2, r = r0 + hash(i, seed + 1) * (r1 - r0), s = 1.5 + hash(i, seed + 2) * 3.5;
    return <mesh key={i} position={[Math.cos(a) * r, -s * 0.45, Math.sin(a) * r]} scale={[s * 1.6, s, s * 1.2]} material={toon('#F4F5FB')} castShadow receiveShadow><sphereGeometry args={[1, 10, 8]} /></mesh>; })}
</group>;

/* ---------------- snow-loaded pine: stacked dark-teal tiers, each capped with a thick white snow cone ---------------- */
const pineParts = (x: number, z: number, h: number, seed: number) => {
  const green: THREE.BufferGeometry[] = [], white: THREE.BufferGeometry[] = [], trunk: THREE.BufferGeometry[] = [];
  const tiers = 4 + Math.floor(hash(seed, 3) * 2), rBase = h * 0.3, rot = hash(seed, 7) * 6.28;
  const tr = new THREE.CylinderGeometry(h * 0.04, h * 0.055, h * 0.22, 6); tr.translate(x, h * 0.11, z); trunk.push(tr);
  for (let t = 0; t < tiers; t++) {
    const k = t / tiers, r = rBase * (1 - k * 0.72), th = h * 0.34 * (1 - k * 0.35), y0 = h * 0.16 + k * h * 0.7;
    const g = new THREE.ConeGeometry(r, th, 7, 1); g.rotateY(rot + t); g.translate(x, y0 + th / 2, z); green.push(g);
    // snow cap: same apex, covers the top ~72% of the tier and hangs slightly over the rim
    const sr = r * 0.94, sh = th * 0.84, s = new THREE.ConeGeometry(sr, sh, 7, 1); s.rotateY(rot + t + 0.22); s.translate(x, y0 + th - sh / 2 + th * 0.03, z); white.push(s);
  }
  return { green, white, trunk };
};
/** many pines merged into 3 meshes (fast). spots: list of [x, z, height] */
export const SnowPines: React.FC<{ spots: [number, number, number][]; shadows?: boolean }> = ({ spots, shadows = true }) => {
  const geos = useMemo(() => {
    const G: THREE.BufferGeometry[] = [], W: THREE.BufferGeometry[] = [], T: THREE.BufferGeometry[] = [];
    spots.forEach(([x, z, h], i) => { const p = pineParts(x, z, h, i + x * 0.13 + z * 0.07); G.push(...p.green); W.push(...p.white); T.push(...p.trunk); });
    const m = (a: THREE.BufferGeometry[]) => { const g = mergeGeometries(a.map((q) => q.toNonIndexed())); g.computeVertexNormals(); return g; };
    return { g: m(G), w: m(W), t: m(T) };
  }, [spots]);
  return <>
    <mesh geometry={geos.g} material={toon('#2F6B62', { flat: true })} castShadow={shadows} receiveShadow />
    <mesh geometry={geos.w} material={toon('#F7F8FC', { flat: true })} castShadow={shadows} receiveShadow />
    <mesh geometry={geos.t} material={toon('#5A3E2C', { flat: true })} />
  </>;
};
/** scatter helper: pines in a band / ring around a centre, leaving an open clearing in the middle */
export const forestSpots = (o: { n: number; r0: number; r1: number; centre?: V3; arc?: [number, number]; h0?: number; h1?: number; seed?: number }): [number, number, number][] => {
  const { n, r0, r1, centre = [0, 0, 0], arc = [0, Math.PI * 2], h0 = 14, h1 = 26, seed = 1 } = o;
  return Array.from({ length: n }, (_, i) => { const a = arc[0] + hash(i, seed) * (arc[1] - arc[0]), r = r0 + Math.sqrt(hash(i, seed + 1)) * (r1 - r0);
    return [centre[0] + Math.cos(a) * r, centre[2] + Math.sin(a) * r, h0 + hash(i, seed + 2) * (h1 - h0)] as [number, number, number]; });
};

/* ---------------- jagged Himalaya peaks: white snow with lavender-grey rock, sharp tops ---------------- */
export const HimPeaks: React.FC<{ dist?: number; spread?: number }> = ({ dist = 1100, spread = 1.3 }) => {
  const list = useMemo(() => [
    { p: [0, 0, dist] as V3, r: 260, h: 520, s: 11, sl: 0.18 }, { p: [-380 * spread, 0, dist + 80] as V3, r: 250, h: 430, s: 12, sl: 0.2 },
    { p: [400 * spread, 0, dist + 60] as V3, r: 260, h: 470, s: 13, sl: 0.2 }, { p: [-760 * spread, 0, dist + 220] as V3, r: 300, h: 420, s: 14, sl: 0.22 },
    { p: [780 * spread, 0, dist + 240] as V3, r: 300, h: 440, s: 15, sl: 0.22 }, { p: [-180 * spread, 0, dist - 200] as V3, r: 160, h: 230, s: 16, sl: 0.15 },
    { p: [220 * spread, 0, dist - 180] as V3, r: 170, h: 250, s: 17, sl: 0.15 },
  ].map((q) => ({ ...q, g: peakGeo(q.r, q.h, q.s, q.sl) })), [dist, spread]);
  return <>{list.map((q, i) => <mesh key={i} geometry={q.g} material={toon('#ffffff', { vc: true, flat: true })} position={[q.p[0], q.h / 2 - 20, q.p[2]]} />)}</>;
};

/* ---------------- frozen turquoise stream with white ice floes ---------------- */
export const FrozenStream: React.FC<{ from: V3; to: V3; w?: number; f?: number }> = ({ from, to, w = 9, f = 0 }) => {
  const dx = to[0] - from[0], dz = to[2] - from[2], len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
  return <group position={[(from[0] + to[0]) / 2, 0.06, (from[2] + to[2]) / 2]} rotation={[0, ang, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={toon('#3FC6C6')}><planeGeometry args={[w, len]} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} material={toon('#7FE0DA')}><planeGeometry args={[w * 0.55, len]} /></mesh>
    {Array.from({ length: Math.floor(len / 6) }, (_, i) => { const z = -len / 2 + ((i * 6 + f * 0.04) % len), x = (hash(i, 3) - 0.5) * w * 0.7, s = 0.6 + hash(i, 4) * 1.6;
      return <mesh key={i} rotation={[-Math.PI / 2, 0, hash(i, 5) * 3]} position={[x, 0.03, z]} scale={[s * 1.4, s, 1]} material={toon('#EEF8FA')}><circleGeometry args={[1, 7]} /></mesh>; })}
    {[-1, 1].map((sd) => <mesh key={sd} rotation={[-Math.PI / 2, 0, 0]} position={[sd * (w / 2 + 0.4), 0.02, 0]} material={toon('#A9A6D4')}><planeGeometry args={[0.9, len]} /></mesh>)}
  </group>;
};

/* ---------------- falling snow: flat white SQUARE flakes (the reference look), tumbling, mixed sizes ---------------- */
const flakeGeo = new THREE.PlaneGeometry(1, 1);
const flakeMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF', side: THREE.DoubleSide, transparent: true, opacity: 0.95, depthWrite: false, fog: false });
/** 3D snowfall in a box around `centre` (put it between the camera and the subject). speed 1 = gentle fall (~7 s top to bottom) */
export const SnowFall: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number; size?: number; speed?: number; wind?: number }> = ({ f, centre = [0, 0, 0], r = 24, h = 30, n = 220, size = 0.35, speed = 1, wind = 0.6 }) => <group position={centre}>
  {Array.from({ length: n }, (_, i) => {
    const per = (200 + hash(i, 11) * 120) / speed, t = ((f / per) + hash(i, 4)) % 1;
    const x = (hash(i) - 0.5) * r * 2 + Math.sin(f / 40 + i) * 0.8 + t * wind * 8, z = (hash(i, 2) - 0.5) * r * 2;
    const s = size * (0.45 + hash(i, 7) * 1.1);
    return <mesh key={i} geometry={flakeGeo} material={flakeMat} position={[x, h * (1 - t), z]} rotation={[f / (30 + i % 13) + i, f / (41 + i % 7) + i * 2, i]} scale={s} />;
  })}
</group>;
/** 2D screen snow in the 540x960 overlay: a few big near-camera flakes (white squares turned ~45°) + many small ones; gives depth like the reference */
export const SnowOverlay: React.FC<{ f: number; n?: number; big?: number; speed?: number; wind?: number }> = ({ f, n = 60, big = 7, speed = 1, wind = 1 }) => <g>
  {Array.from({ length: n + big }, (_, i) => {
    const isBig = i < big, per = (isBig ? 150 : 240 + hash(i, 3) * 160) / speed, t = ((f / per) + hash(i, 5)) % 1;
    const x = ((hash(i, 1) * 600 - 30 + t * 60 * wind + Math.sin(f / 35 + i) * 10) % 600 + 600) % 600 - 30, y = -30 + t * 1020;
    const s = isBig ? 9 + hash(i, 6) * 7 : 2.5 + hash(i, 7) * 4, rot = 45 + Math.sin(f / 25 + i) * 30;
    return <rect key={i} x={x - s / 2} y={y - s / 2} width={s} height={s} fill="#FFFFFF" opacity={isBig ? 0.9 : 0.85} transform={`rotate(${rot} ${x} ${y})`} />;
  })}
</g>;

/* ---------------- crows: small black birds gliding / flapping over snow ---------------- */
export const Crows3D: React.FC<{ f: number; centre?: V3; n?: number; r?: number; h?: number }> = ({ f, centre = [0, 0, 30], n = 5, r = 30, h = 26 }) => {
  const wing = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.6, 0.25); s.lineTo(1.2, -0.25); s.lineTo(0, -0.2); return new THREE.ShapeGeometry(s); }, []);
  const m = toon('#1E1C24', { side: THREE.DoubleSide });
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const a = f / (160 + i * 20) + hash(i) * 6.28, rr = r * (0.6 + hash(i, 2) * 0.4), fl = Math.sin(f / 3 + i) * 0.7;
    return <group key={i} position={[Math.cos(a) * rr, h + hash(i, 3) * 8 + Math.sin(f / 30 + i) * 1.5, Math.sin(a) * rr]} rotation={[0, -a, 0]}>
      <mesh material={m} scale={[0.35, 0.3, 0.9]}><sphereGeometry args={[1, 8, 6]} /></mesh>
      <mesh geometry={wing} material={m} rotation={[-Math.PI / 2, 0, fl]} /><mesh geometry={wing} material={m} rotation={[-Math.PI / 2, Math.PI, -fl]} /></group>; })}</group>;
};

/* ---------------- ready set: Himalaya valley in winter ---------------- */
/** Snowy Himalaya clearing (open middle for characters at the origin), pine forest around and up the slopes, peaks behind,
 *  frozen stream, drifts, crows and snowfall. smokeAt = optional chimney smoke point (e.g. a hut). */
export const HimalayaWinter: React.FC<{ f: number; snow?: boolean; stream?: boolean; smokeAt?: V3; seed?: number; clearing?: number }> = ({ f, snow = true, stream = true, smokeAt, seed = 1, clearing = 22 }) => {
  const spots = useMemo(() => [
    ...forestSpots({ n: 170, r0: clearing + 12, r1: 150, arc: [0.15, Math.PI - 0.15], seed, h0: 16, h1: 30 }),   // the forest behind (far side, +z)
    ...forestSpots({ n: 40, r0: clearing + 6, r1: 70, arc: [Math.PI + 0.5, 2 * Math.PI - 0.5], seed: seed + 9, h0: 12, h1: 22 }), // a few behind the camera
    ...forestSpots({ n: 120, r0: 170, r1: 320, arc: [0.05, Math.PI - 0.05], seed: seed + 3, h0: 26, h1: 44 }), // far slopes
  ], [seed, clearing]);
  return <>
    <SnowGround /><SnowMounds seed={seed} r0={clearing} r1={clearing + 40} />
    <SnowPines spots={spots} />
    <HimPeaks />
    {stream && <FrozenStream from={[-160, 0, 40]} to={[160, 0, 18]} w={9} f={f} />}
    {smokeAt && <SmokePuffs at={smokeAt} f={f} s={1.2} />}
    <Crows3D f={f} centre={[0, 0, 40]} />
    {snow && <SnowFall f={f} centre={[0, 0, 0]} r={30} h={32} n={240} />}
  </>;
};

/* ======================= NANDI (white bull, standing, Puran Paper style) =======================
 * Body along +x (head at +x). Cream-white coat with lavender toon shadows, BIG rounded hump over the shoulders,
 * hanging dewlap, long gentle face with half-closed calm eyes, red vertical tilak on the forehead, short ivory horns
 * curving up and out with grey tips, small flat ears, thin legs with dark hooves, thin tail with a dark tuft.
 * gait: 'idle' (breathing, head bob, ear flick, tail swish) | 'walk'. decor: optional red-gold cloth + bell (off = reference look). */
export const NANDI_COAT = '#F4EFE6', NANDI_SHADE = '#E3DCD2', NANDI_MUZZLE = '#D9C9C4';
export const Nandi3D: React.FC<{ at?: V3; rotY?: number; s?: number; f: number; gait?: 'idle' | 'walk'; decor?: boolean; headTurn?: number }> = ({ at = [0, 0, 0], rotY = 0, s = 1, f, gait = 'idle', decor = false, headTurn = 0 }) => {
  const G = useMemo(() => {
    const sph = new THREE.SphereGeometry(1, 28, 20);
    const cap = new THREE.CapsuleGeometry(1, 1, 10, 20);
    const horn = (sd: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 0.35, sd * 0.35), new THREE.Vector3(0.15, 0.85, sd * 0.55), new THREE.Vector3(0.05, 1.25, sd * 0.45)]), 16, 0.16, 8);
    const hornTip = new THREE.ConeGeometry(0.12, 0.35, 8);
    const ear = new THREE.SphereGeometry(1, 14, 10);
    const tail = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.35, 0.05, 0), new THREE.Vector3(-0.35, -0.45, 0), new THREE.Vector3(-0.45, -1.6, 0), new THREE.Vector3(-0.3, -2.9, 0), new THREE.Vector3(-0.2, -4.0, 0)]), 16, 0.09, 6);
    // ONE smooth body surface (no balloon seams): blunt superellipsoid barrel with the hump and rump grown out of it
    const body = new THREE.SphereGeometry(1, 64, 40); const bp = body.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i);
      const t = Math.sign(x) * Math.pow(Math.abs(x), 0.62), X = t * 3.35;
      let Y = y * (1.62 + 0.14 * t) * (y < 0 ? 0.92 : 1), Z = Math.sign(z) * Math.pow(Math.abs(z), 0.85) * 1.38;
      if (y > 0) { Y += 1.45 * Math.exp(-(((X - 1.75) / 0.95) ** 2)) * Math.pow(y, 1.6); Y += 0.22 * Math.exp(-(((X + 2.5) / 0.9) ** 2)) * y; }
      Z *= 1 - 0.25 * Math.exp(-(((X - 1.75) / 0.9) ** 2)) * Math.max(0, y); // hump is narrower than the barrel
      bp.setXYZ(i, X, Y, Z);
    }
    body.computeVertexNormals();
    const thigh = new THREE.CylinderGeometry(0.62, 0.36, 2.1, 16); const shank = new THREE.CylinderGeometry(0.29, 0.22, 1.8, 12);
    const face = new THREE.CylinderGeometry(0.62, 0.45, 1.6, 24);
    return { sph, cap, hornL: horn(1), hornR: horn(-1), hornTip, ear, tail, body, thigh, shank, face };
  }, []);
  const coat = toon(NANDI_COAT), shade = toon(NANDI_SHADE), muz = toon(NANDI_MUZZLE), dark = toon('#2A2228'), ivory = toon('#EFE8D6'), grey = toon('#8C8790'), red = toon('#D2232A');
  const walk = gait === 'walk', ph = f * 0.22;
  const breathe = 1 + Math.sin(f / 22) * 0.012, nod = walk ? Math.sin(ph * 2) * 0.05 : Math.sin(f / 45) * 0.04;
  const tailSw = Math.sin(f / 14) * 0.35, ear = Math.sin(f / 9) > 0.92 ? 0.35 : 0;
  // legs: [x, z, phase]
  const legs: [number, number, number][] = [[2.4, 0.8, 0], [2.4, -0.8, Math.PI], [-2.3, 0.8, Math.PI], [-2.3, -0.8, 0]];
  return <group position={at} rotation={[0, rotY, 0]} scale={s}>
    <group position={[0, walk ? Math.abs(Math.sin(ph)) * 0.1 : 0, 0]}>
      {/* one smooth body: barrel + deep chest + big rounded hump over the shoulders */}
      <Ink geo={G.body} mat={coat} position={[0, 5.2, 0]} scale={[1, breathe, breathe]} w={0.018} />
      {/* dewlap hanging under the neck and chest */}
      <mesh geometry={G.cap} material={coat} position={[3.45, 5.0, 0]} scale={[0.5, 0.6, 0.48]} rotation={[0, 0, -0.22]} />
      {/* slim legs: thigh + shank + dark hoof */}
      {legs.map(([x, z, p], i) => { const sw = walk ? Math.sin(ph + p) * 0.32 : 0, kn = walk ? Math.max(0, -Math.sin(ph + p)) * 0.5 : 0;
        return <group key={i} position={[x, 3.95, z]} rotation={[0, 0, sw]}>
          <mesh geometry={G.thigh} material={coat} position={[0, -0.7, 0]} castShadow />
          <group position={[0, -1.6, 0]} rotation={[0, 0, (x > 0 ? 1 : -1) * kn]}>
            <mesh geometry={G.sph} material={coat} scale={0.3} />
            <mesh geometry={G.shank} material={coat} position={[0, -0.9, 0]} castShadow />
            <mesh geometry={G.sph} material={dark} position={[0.06, -1.9, 0]} scale={[0.34, 0.22, 0.32]} castShadow />
          </group>
        </group>; })}
      {/* thin tail with a dark tuft */}
      <mesh geometry={G.sph} material={coat} position={[-3.12, 5.92, 0]} scale={[0.42, 0.3, 0.34]} />
      <group position={[-3.3, 5.92, 0]} rotation={[tailSw * 0.4, 0, tailSw * 0.25 - 0.05]} scale={0.85}>
        <mesh geometry={G.tail} material={coat} castShadow />
        <mesh geometry={G.sph} material={dark} position={[-0.2, -4.25, 0]} scale={[0.25, 0.6, 0.25]} />
      </group>
      {/* neck */}
      <mesh geometry={G.cap} material={coat} position={[3.6, 6.1, 0]} rotation={[0, 0, -1.05]} scale={[1.0, 0.62, 0.88]} />
      {/* head: forehead faces forward-up, muzzle hangs forward-down (turnable / nodding) */}
      <group position={[4.45, 6.6, 0]} rotation={[0, headTurn, 0.62 + nod]}>
        <Ink geo={G.sph} mat={coat} scale={[0.8, 0.88, 0.74]} w={0.025} />
        <Ink geo={G.face} mat={coat} position={[0.02, -1.05, 0]} scale={[1, 1, 0.9]} w={0.02} />
        <Ink geo={G.sph} mat={coat} position={[0.06, -1.82, 0]} scale={[0.47, 0.34, 0.42]} w={0.02} />
        <mesh geometry={G.sph} material={muz} position={[0.24, -1.9, 0]} scale={[0.3, 0.26, 0.36]} />
        {[-1, 1].map((sd) => <mesh key={'n' + sd} geometry={G.sph} material={dark} position={[0.5, -1.92, sd * 0.15]} scale={[0.06, 0.08, 0.06]} />)}
        <mesh geometry={G.sph} material={dark} position={[0.32, -2.12, 0]} scale={[0.05, 0.018, 0.2]} />
        {/* red tilak: vertical stripe on the forehead */}
        <mesh geometry={G.sph} material={red} position={[0.79, -0.22, 0]} scale={[0.045, 0.34, 0.06]} />
        {/* calm half-closed eyes, upper lids in coat colour */}
        {[-1, 1].map((sd) => <group key={'e' + sd} position={[0.38, -0.1, sd * 0.62]}>
          <mesh geometry={G.sph} material={dark} scale={[0.15, 0.11, 0.09]} />
          <mesh geometry={G.sph} material={coat} position={[0.02, 0.055, sd * 0.02]} scale={[0.18, 0.09, 0.1]} />
        </group>)}
        {/* flat sideways ears, pinkish inside */}
        {[-1, 1].map((sd) => <group key={'r' + sd} position={[-0.25, 0.25, sd * 0.7]} rotation={[sd * (0.25 + ear), 0, 0]}>
          <mesh geometry={G.ear} material={coat} position={[0, 0, sd * 0.35]} scale={[0.24, 0.11, 0.46]} />
          <mesh geometry={G.ear} material={toon('#E6C6C8')} position={[0.06, 0.01, sd * 0.38]} scale={[0.16, 0.08, 0.34]} />
        </group>)}
        {/* short ivory horns curving up and out, grey tips */}
        {[-1, 1].map((sd) => <group key={'h' + sd} position={[-0.15, 0.6, sd * 0.38]} rotation={[0, 0, -0.5]} scale={0.8}>
          <mesh geometry={sd > 0 ? G.hornL : G.hornR} material={ivory} castShadow />
          <mesh geometry={G.hornTip} material={grey} position={[0.05, 1.35, sd * 0.45]} />
        </group>)}
      </group>
      {decor && <>{/* red-gold band around the neck with a brass bell (optional) */}
        <mesh position={[3.7, 6.0, 0]} rotation={[0, Math.PI / 2, -0.55]} material={toon('#C0202A')}><torusGeometry args={[0.98, 0.14, 8, 28]} /></mesh>
        <mesh position={[3.72, 6.0, 0]} rotation={[0, Math.PI / 2, -0.55]} material={toon('#E8B83A')}><torusGeometry args={[1.02, 0.05, 6, 28]} /></mesh>
        <mesh geometry={G.sph} material={toon('#E8A020')} position={[4.1, 4.95, 0]} scale={[0.3, 0.36, 0.3]} />
      </>}
    </group>
  </group>;
};
