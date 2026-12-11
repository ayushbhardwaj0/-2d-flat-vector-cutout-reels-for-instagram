// 13 s preview for the Annapurna reel: our 3D toon characters with the film-style animation from the 2.5D test.
import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { Scene3D, CamRig, V3, camSkyDive, ease, lerp } from './toon/kit3d';
import { Character, SHIVA, ANNAPURNA, ArmPose } from './toon/people';
import { MAN, WOMAN } from './toon/shani-sets';
import { Clouds } from './toon/sky';
import { shake, addV } from './toon/fx';
import { usePPTex, CrackGround, DeadTrees, makeWalkers, Crowd3D, RevealBurst, FilmGrade } from './toon/fx25';
import { useFonts, Overlay } from './chrome';

export const ANNA_FX_TOTAL = 390;
const DUSTY = 'linear-gradient(#B8784A 0%,#D9A270 45%,#F2D2A2 100%)', DUSTY_FOG: [string, number, number] = ['#E2B686', 90, 700];
const GOLDEN = 'linear-gradient(#3A1A08 0%,#9A521A 50%,#F2C060 100%)', GOLDEN_FOG: [string, number, number] = ['#A86A2A', 60, 400];
const L_DUST = <><hemisphereLight args={['#FFE2C0', '#5A3A20', 1.0]} /><directionalLight position={[-60, 50, -40]} intensity={2.4} color="#FFD2A0" castShadow /><directionalLight position={[50, 30, 70]} intensity={1.6} color="#FFE8C8" /><ambientLight intensity={0.25} /></>;
// close-up portrait lighting: warm key, strong cool rim from behind, soft fill
const L_PORTRAIT = <><hemisphereLight args={['#FFE6C8', '#3A2418', 0.8]} /><directionalLight position={[-30, 25, -40]} intensity={2.6} color="#FFD6A8" /><directionalLight position={[20, 30, 50]} intensity={3.2} color="#9EC4FF" /><directionalLight position={[30, 5, -20]} intensity={0.6} color="#FFC8A0" /><ambientLight intensity={0.2} /></>;
const L_GOLD = <><hemisphereLight args={['#FFD8A0', '#4A2410', 1.0]} /><directionalLight position={[-20, 30, -30]} intensity={2.2} color="#FFC870" /><directionalLight position={[10, 20, 40]} intensity={2.4} color="#FFE6A0" /><ambientLight intensity={0.3} /></>;

const DOWN: ArmPose = { sx: 8, sz: 12, el: 14 };
const BOWL_OUT: ArmPose = { sx: 48, sz: -4, sy: 0, el: 62, item: 'bhiksha' };
const POT: ArmPose = { sx: 26, sz: 18, el: 78, item: 'annapot' };
const LADLE: ArmPose = { sx: 40, sz: 16, sy: -10, el: 84, item: 'ladle' };
const LADLE_SERVE = (k: number): ArmPose => ({ sx: lerp(40, 58, k), sz: lerp(16, -6, k), sy: lerp(-10, 8, k), el: lerp(84, 44, k), item: 'ladle' });

const _Cap: React.FC<{ text: string; f: number }> = ({ text, f }) => {
  const k = interpolate(f, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', left: 30, right: 30, top: 1444, textAlign: 'center', opacity: k, fontFamily: 'HindD', fontWeight: 700, fontSize: 60, color: '#fff', WebkitTextStroke: '10px #120a06', paintOrder: 'stroke fill' }}>{text}</div>;
};
const Mark = () => <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: 'HindD', fontWeight: 700, fontSize: 54, color: '#fff', opacity: 0.1 }}>@sanatan_rahasya2</div>;

const Kitchen: React.FC<{ f: number }> = ({ f }) => <>
  <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[400, 400]} /><meshToonMaterial color="#B8885A" /></mesh>
  <mesh position={[0, 14, 26]}><boxGeometry args={[90, 28, 2]} /><meshToonMaterial color="#D8B888" /></mesh>
  {[-18, 18].map((x, i) => <group key={i} position={[x, 0, 16]}>
    <mesh position={[0, 1, 0]}><cylinderGeometry args={[3.4, 3.8, 2, 10]} /><meshToonMaterial color="#6A3418" /></mesh>
    <mesh position={[0, 3.2, 0]}><sphereGeometry args={[3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshToonMaterial color="#B07A1A" /></mesh>
    <mesh position={[0, 0.9, -3.6]}><coneGeometry args={[1.1, 2.2 + Math.sin(f / 3 + i) * 0.3, 6]} /><meshToonMaterial color="#FF8A1A" emissive="#FF6A00" emissiveIntensity={0.9} /></mesh>
    {[0, 1, 2, 3].map((k) => <mesh key={k} position={[Math.sin(f / 12 + k * 2) * 0.8, 6 + ((f * 0.09 + k * 1.3) % 6), 0]}><sphereGeometry args={[0.9 + ((f * 0.09 + k * 1.3) % 6) * 0.25, 10, 8]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.55 - ((f * 0.09 + k * 1.3) % 6) * 0.08} /></mesh>)}
  </group>)}
</>;

// 1 · hook: polished close-up, hungry Mahadev, empty bowl, slow push + small shake on the cry
const H1: React.FC = () => { const f = useCurrentFrame(), k = ease(f / 90); const tx = usePPTex(); if (!tx) return null; return <AbsoluteFill>
  <Scene3D fadeIn={0} sky={DUSTY} fog={DUSTY_FOG}><CamRig shot={{ pos: addV([lerp(2.5, 1.2, k), lerp(10.2, 9.8, k), lerp(-24, -20, k)], shake(f, 8, 0.25)), look: [0.3, 9.6, 0], fov: 42 }} float={0.8} />{L_PORTRAIT}
    <CrackGround tex={tx} /><DeadTrees /><Character look={SHIVA} f={f} expr="anguish" talk={f < 45 ? 0.5 + 0.4 * Math.abs(Math.sin(f / 3)) : 0} pose={{ arms: [DOWN, BOWL_OUT], headTilt: 0.12 }} /></Scene3D>
  <FilmGrade f={f} /></AbsoluteFill>; };
// 2 · famine: sky-dive down onto cracked earth, a crowd of hungry people walking in from all sides
const H2: React.FC = () => { const f = useCurrentFrame(), tx = usePPTex();
  const list = useMemo(() => makeWalkers([MAN('#8A6A4A'), WOMAN('#8A3A2A', '#6A5A3A'), MAN('#6A5A4A', '#B87A50', false), WOMAN('#5A6A3A', '#8A6A2A'), MAN('#7A4A3A')], 22, 7, 60, 12), []);
  if (!tx) return null;
  const cam = camSkyDive(f, 120, [0, 6, 0], { startH: 120, startR: 160, endR: 48, endH: 16, turns: 0.3, fov0: 56, fov1: 46 });
  return <AbsoluteFill><Scene3D fadeIn={0} sky={DUSTY} fog={DUSTY_FOG}><CamRig shot={cam} float={0.6} />{L_DUST}<CrackGround tex={tx} /><DeadTrees n={20} /><Clouds f={f} time="day" n={8} radius={400} height={120} />
    <Crowd3D f={f} k={f / 120} list={list} face={cam.pos} /></Scene3D><FilmGrade f={f} /></AbsoluteFill>; };
// 3 · the mysterious goddess turns -> golden reveal burst on her face
const H3: React.FC = () => { const f = useCurrentFrame(), turn = ease((f - 20) / 30), rev = f - 46;
  const cam: V3 = [lerp(-5, 0, turn), 10, lerp(-24, -20, ease(f / 90))];
  return <AbsoluteFill><Scene3D fadeIn={0} sky={GOLDEN} fog={GOLDEN_FOG}><CamRig shot={{ pos: cam, look: [0, 9.4, 0], fov: 42 }} float={0.6} />{L_GOLD}<Kitchen f={f} />
    <Character look={{ ...ANNAPURNA(), halo: rev > 0 ? '#FFD86A' : undefined }} f={f} rotY={lerp(Math.PI * 0.9, 0, turn)} expr="smile" blink pose={{ arms: [LADLE, POT] }} />
    {rev > 0 && <RevealBurst f={rev} at={[0, 10.6, -1]} />}</Scene3D>
    <FilmGrade f={f} /></AbsoluteFill>; };
// 4 · Annapurna serves Mahadev with her own hands, steam rising, slow orbit
const H4: React.FC = () => { const f = useCurrentFrame(), k = ease(f / 90), a = lerp(-0.35, 0.25, k), serve = ease((f - 10) / 40);
  return <AbsoluteFill><Scene3D fadeIn={0} sky={GOLDEN} fog={GOLDEN_FOG}><CamRig shot={{ pos: [Math.sin(a) * 31, 10, -Math.cos(a) * 31], look: [0, 8.5, 0], fov: 42 }} float={0.6} />{L_GOLD}<Kitchen f={f} />
    <Character look={ANNAPURNA()} f={f} at={[3.6, 0, 1]} rotY={-0.55} expr="smile" blink pose={{ arms: [LADLE_SERVE(serve), POT] }} />
    <Character look={SHIVA} f={f} at={[-3.6, 0, 1]} rotY={0.55} expr="calm" blink pose={{ arms: [DOWN, BOWL_OUT], headTilt: -0.05 }} /></Scene3D>
    <FilmGrade f={f} /></AbsoluteFill>; };

export const AnnaFxTest: React.FC = () => { useFonts(); return <AbsoluteFill style={{ background: '#000' }}>
  <Sequence from={0} durationInFrames={90}><H1 /></Sequence>
  <Sequence from={90} durationInFrames={120}><H2 /></Sequence>
  <Sequence from={210} durationInFrames={90}><H3 /></Sequence>
  <Sequence from={300} durationInFrames={90}><H4 /></Sequence>
  <Overlay caps={CAPS_T} titles={TITLES_T} />
  <Mark /></AbsoluteFill>; };
const CAPS_T = [
  { s: 0.1, e: 1.6, t: 'भिक्षां देहि!' }, { s: 1.6, e: 2.95, t: 'महादेव भूखे हैं!' },
  { s: 3.2, e: 5.0, t: 'धरती से अन्न' }, { s: 5.0, e: 6.9, t: 'गायब हो गया…' },
  { s: 7.1, e: 8.5, t: 'देवी ने सिर उठाया…' }, { s: 8.6, e: 9.95, t: 'खुद माता पार्वती थीं!' },
  { s: 10.1, e: 12.8, t: 'अपने हाथों से भोजन कराया' },
];
const TITLES_T = [
  { s: 0, e: 3.0, title: 'महादेव {r:भूखे} क्यों?' },
  { s: 3.0, e: 7.0, title: 'धरती पर {r:अकाल}' },
  { s: 7.0, e: 8.6, title: 'रहस्यमयी {p:देवी}' },
  { s: 8.6, e: 10.0, title: 'खुद {y:पार्वती}!' },
  { s: 10.0, e: 13.0, title: 'माँ {y:अन्नपूर्णा}' },
];
