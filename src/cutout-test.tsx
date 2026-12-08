// Test: AI paper-cutout character (green-screen PNG) standing inside our 3D Himalaya set, with puppet-like idle motion.
import React from 'react';
import * as THREE from 'three';
import { AbsoluteFill, staticFile, useCurrentFrame, interpolate, delayRender, continueRender } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { HimalayaWinter, SnowFall } from './toon/himsnow';
import { SKY, SKY_FOG } from './toon/sky';

/** load PNG textures in the DOM tree (outside the 3D canvas) so Remotion waits for them */
export const useCutTex = (src: string) => {
  const [tex, setTex] = React.useState<THREE.Texture | null>(null);
  const [hd] = React.useState(() => delayRender('cutout ' + src));
  React.useEffect(() => { new THREE.TextureLoader().load(staticFile(src), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t); continueRender(hd); }, undefined, (e) => { console.error('cutout load failed', e); continueRender(hd); }); }, [src, hd]);
  return tex;
};
const Cutout: React.FC<{ tex: THREE.Texture | null; h: number; at: [number, number, number]; f: number }> = ({ tex, h, at, f }) => {
  if (!tex) return null;
  const img = tex.image as HTMLImageElement, w = h * img.width / img.height;
  const sway = Math.sin(f / 22) * 0.025, bob = Math.abs(Math.sin(f / 22)) * 0.08;
  return <group position={at}>
    {/* soft contact shadow */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0.2]}><circleGeometry args={[w * 0.32, 32]} /><meshBasicMaterial color="#000" transparent opacity={0.22} /></mesh>
    <group rotation={[0, Math.PI, sway]} position={[0, bob, 0]}>
      <mesh position={[0, h / 2, 0]} castShadow><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent alphaTest={0.4} side={THREE.DoubleSide} toneMapped={false} /></mesh>
    </group>
  </group>;
};
export const CutoutTest: React.FC = () => {
  const f = useCurrentFrame();
  const shiva = useCutTex('cut/shiva_front.png');
  const z = interpolate(f, [0, 90], [-19, -16]);
  return <AbsoluteFill><Scene3D fadeIn={0} sky={SKY.day} fog={[SKY_FOG.day, 400, 2600]}>
    <CamRig shot={{ pos: [2, 8, z], look: [0, 8.5, 0], fov: 50 }} float={1.2} />
    <hemisphereLight args={['#DCE6FF', '#5A4A3A', 1.1]} /><directionalLight position={[-50, 70, -70]} intensity={2.5} castShadow /><ambientLight intensity={0.3} />
    <HimalayaWinter f={f} stream={false} />
    <Cutout tex={shiva} h={16} at={[0, 0, 0]} f={f} />
    <SnowFall f={f} centre={[0, 0, -6]} r={20} h={24} n={140} />
  </Scene3D></AbsoluteFill>;
};
