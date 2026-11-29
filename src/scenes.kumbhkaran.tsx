// KUMBHKARAN: इंद्रासन -> निद्रासन (63.2 s)
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp, FPS } from './theme';
import { useT, sp, blinkAt, mouth } from './kit';
import { Defs, BgYagya, BgNight, GodRays, GlowRing, Flame, Gada } from './deva';
import { Figure, BRAHMA, SARASWATI } from './deva2';
import { RoyalKing, RoyalRishi, BgRoyalNight, Lightning, shake, Sparkle } from './royal';
import { BgForest, BgSwarg, BgCosmos, BgAshram, BgYuddh, BgTemple } from './bgs';
import { ArrowVolley, Army } from './animals';
import { SleepingKing, Zzz, ThoughtBubble, SpeechBubble, Throne, WordFlip, Tarazu, LightOrb, INDRA_SCARED } from './props';

type SP = { t0: number; dur: number };
const L = (t0: number, sec: number) => (sec - t0) * FPS; // local frame of an absolute second
/** Kumbhkaran preset: bearded giant, big belly, purple dhoti, orange sash */
const Kumbh: React.FC<{ x: number; y: number; s: number; f: number; talk?: number; sit?: boolean; closed?: boolean; angry?: boolean; armR?: [number, number]; itemR?: React.ReactNode }> = ({ x, y, s, f, talk = 0, sit, closed, angry, armR, itemR }) => (
  <RoyalKing x={x} y={y} s={s} f={f} beard belly dhoti="purple" sash="#C0602A" talk={talk} sit={sit} blink={closed || blinkAt(f + 13)} angry={angry} armR={armR} itemR={itemR} />
);
const laughPulse = (t: number, start: number, n = 6, gap = 0.22) => { const k = (t - start) / gap; return k < 0 || k > n ? 0 : Math.max(0, Math.sin(Math.PI * (k % 1))) * 0.95; };

// 1. "मैंने इंद्रासन मांगना चाहा" – he speaks; dream of the golden throne
const S1: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const k = Math.min(1, sp(f - 10)); return (
  <Stage dur={dur} push={0.05} origin="40% 50%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={400} cy={260} f={f * 2} color="#FFE7A0" op={0.08 * k} />
    <ThoughtBubble x={390} y={270} k={k} w={190} h={150} tail={[-110, 120]}><g transform="translate(0,58) scale(0.48)"><Throne x={0} y={0} /></g></ThoughtBubble>
    <Kumbh x={190} y={1000} s={1.0} f={f} talk={mouth('kumbh', t)} /></Stage>); };
// 2. "पर मुंह से निकला निद्रासन। मैं कुंभकरण," – the dream bursts, the wrong word comes out
const S2: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const out = interpolate(f, [L(t0, 4.7), L(t0, 5.2)], [1, 0], clamp); const w = Math.min(1, sp(f - L(t0, 5.45))); return (
  <Stage dur={dur} push={0.06} origin="40% 50%"><Defs /><BgForest f={f} time="sunset" />
    <g transform={shake(f, [L(t0, 5.45)], 6)}>
      {out > 0 && <ThoughtBubble x={390} y={270} k={out} w={190} h={150} tail={[-110, 120]}><g transform="translate(0,58) scale(0.48)"><Throne x={0} y={0} /></g></ThoughtBubble>}
      {f >= L(t0, 5.4) && <SpeechBubble x={370} y={300} text="निद्रासन" k={w} tx={-150} ty={190} size={40} />}
      <Kumbh x={190} y={1000} s={1.0} f={f} talk={mouth('kumbh', t)} />
    </g></Stage>); };
// 3. "रावण का भाई। सामने खड़े थे स्वयं ब्रह्मा।" – Ravan beside him, then Brahma appears in front
const S3: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const rv = interpolate(f, [L(t0, 8.3), L(t0, 8.7)], [1, 0], clamp); const k = Math.min(1, sp(f - L(t0, 8.55), { damping: 15, stiffness: 60, mass: 1 })); return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f} time="sunset" />
    {rv > 0 && <g opacity={rv}><RoyalKing x={395} y={900} s={0.6} f={f} heads={10} blink={blinkAt(f)} /></g>}
    {f >= L(t0, 8.5) && <><GodRays cx={390} cy={420} f={f * 2} color="#FFE7A0" op={0.12 * k} n={20} /><GlowRing x={390} y={842} k={k} rx={90} />
      <g opacity={k}><Figure x={390} y={845 + (1 - k) * 200} s={0.76} f={f} look={BRAHMA} /></g></>}
    <Kumbh x={150} y={900} s={0.7} f={f} talk={mouth('kumbh', t)} /></Stage>); };
// 4. "जीभ मेरी थी, पर शब्द किसी और के।" – close-up; a strange light sits on his tongue
const S4: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const g = interpolate(f, [L(t0, 12.4), L(t0, 13.0)], [0, 1], clamp); return (
  <Stage dur={dur} push={0.08} origin="50% 52%"><Defs /><BgNight f={f} />
    <Kumbh x={270} y={1010} s={1.05} f={f} talk={mouth('kumbh', t)} />
    {g > 0 && <g opacity={g}><circle cx={270} cy={544} r={16 + Math.sin(f / 4) * 3} fill="#FFE7A0" opacity={0.45} /><Sparkle x={270} y={544} r={14} /><Sparkle x={296} y={530} r={8} phase={2} /></g>}
  </Stage>); };
// 5. "वरदान साफ था, जो मांगोगे वही मिलेगा।" – Brahma grants the boon (speaks)
const S5: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); return (
  <Stage dur={dur} push={0.06} origin="50% 45%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={270} cy={380} f={f * 2} color="#FFE7A0" op={0.13} n={22} />
    <Figure x={270} y={1050} s={1.22} f={f} look={BRAHMA} talk={mouth('brahma', t)} /></Stage>); };
// 6. "तो सुनो, ये अचानक नहीं हुआ। कठोर तपस्या देखकर" – seated tapasya in the fire
const S6: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = interpolate(f, [0, dur], [0.3, 1], clamp); return (
  <Stage dur={dur} push={0.07} origin="50% 60%"><Defs /><BgYagya f={f} toran={false} />
    <GodRays cx={270} cy={560} f={f * 2} color="#FFB040" op={0.12 * k} n={18} />
    {[[70, 860], [470, 860]].map(([x, y], i) => <Flame key={i} x={x} y={y} s={0.9 + 0.3 * k} f={f} seed={i} />)}
    <Kumbh x={270} y={840} s={0.95} f={f} sit closed /></Stage>); };
// 7. "देवता घबरा गए। उन्हें डर था, ये इंद्रासन मांग लेगा।" – Indra trembles beside his throne
const S7: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.05}><Defs /><BgSwarg f={f} />
    <Lightning f={f} at={[18]} x={470} flash={0.25} />
    <Throne x={385} y={800} s={0.95} glow={0.8} />
    <g transform={shake(f, [18, 60], 3)}><Figure x={150} y={840} s={0.82} f={f} look={INDRA_SCARED} /></g></Stage>); };
// 8. "प्रार्थना पर सरस्वती उसकी जीभ पर जा बैठीं" – Saraswati's light travels to his tongue
const S8: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 3)); return (
  <Stage dur={dur} push={0.04}><Defs /><BgForest f={f + 60} time="sunset" />
    <GodRays cx={140} cy={400} f={f * 2} color="#FFF4C2" op={0.12 * k} n={18} />
    <g opacity={k}><Figure x={140} y={860} s={0.7} f={f} look={SARASWATI} /></g>
    <Kumbh x={395} y={880} s={0.62} f={f} sit closed />
    <LightOrb f={f} a={L(t0, 28.85)} b={L(t0, 30.0)} x1={140} y1={470} x2={395} y2={703} />
    {f > L(t0, 30.0) && <g><circle cx={395} cy={703} r={26} fill="#FFF4C2" opacity={0.35} /><Sparkle x={395} y={703} r={14} /></g>}</Stage>); };
// 9. "और बस एक शब्द पलट गया।" – the word flips
const S9: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06}><Defs /><BgCosmos f={f} />
    <WordFlip x={270} y={470} f={f} at={L(t0, 32.2)} from="इंद्रासन" to="निद्रासन" /></Stage>); };
// 10. "वाल्मीकि रामायण उत्तरकांड के अनुसार" – Valmiki with the palm-leaf scripture
const S10: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06}><Defs /><BgAshram f={f} time="day" />
    <RoyalRishi x={270} y={830} s={1.2} f={f} blink={blinkAt(f)} /></Stage>); };
// 11. "ब्रह्मा जी ने उसे गहरी नींद का वरदान दे दिया।" – boon given, his eyes close
const S11: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const sleep = f >= L(t0, 37.7); return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={150} cy={420} f={f * 2} color="#FFE7A0" op={0.12} />
    <Figure x={150} y={850} s={0.74} f={f} look={BRAHMA} />
    <Kumbh x={395} y={880} s={0.62} f={f} sit closed={sleep} />
    {f >= L(t0, 38.2) && <Zzz x={420} y={620} f={f} s={0.8} />}</Stage>); };
// 12. "रावण दौड़ा भाई के लिए गुहार लगाने।" – Ravan hurries to Brahma, then joins both hands in pranam
const S12: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, 40], [440, 360], clamp); const bob = f < 40 ? Math.abs(Math.sin(f / 3)) * 6 : 0; return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f + 30} time="sunset" />
    <GodRays cx={140} cy={420} f={f * 2} color="#FFE7A0" op={0.1} />
    <Figure x={140} y={850} s={0.74} f={f} look={BRAHMA} />
    <RoyalKing x={x} y={900 - bob} s={0.6} f={f} heads={10} namaste={f >= 44} armL={[16, -6]} armR={[-16, 6]} blink={blinkAt(f)} /></Stage>); };
// 13. "कहा जाता है छह महीने सोना, एक दिन जागना।" – asleep in the palace; one day the eyes open
const S13: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const wake = f >= L(t0, 45.7) ? 1 : 0; return (
  <Stage dur={dur} push={0.05} origin="50% 70%"><Defs /><BgRoyalNight f={f} />
    {wake > 0 && <rect width={540} height={960} fill="#FFE7A0" opacity={0.12} />}
    <SleepingKing x={270} y={800} s={0.95} f={f} wake={wake} /></Stage>); };
// 14. "सवाल ये है, वरदान था या श्राप?" – sleeping giant, the question
const S14: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.07} origin="30% 70%"><Defs /><BgNight f={f} />
    <SleepingKing x={270} y={820} s={0.98} f={f} /></Stage>); };
// 15. "जिस दिन वो जागा, युद्ध द्वार पर था।" – awake, roaring, war at the gates
const S15: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); return (
  <Stage dur={dur} push={0.05} origin="50% 40%"><Defs /><BgYuddh f={f} time="sunset" />
    <ArrowVolley f={f} start={L(t0, 52.2)} n={30} dur={30} />
    <g transform={shake(f, [L(t0, 51.0)], 6)}>
      <Kumbh x={270} y={990} s={1.0} f={f} angry talk={laughPulse(t, 50.9, 5, 0.18)} armR={[-20, 8]} itemR={<g transform="rotate(180) scale(1.6)"><Gada /></g>} />
    </g></Stage>); };
// 16. "सीख यही, मांगने से पहले शब्द तौलना।" – weigh the words
const S16: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const tilt = Math.sin(f / 14) * Math.max(0, 1 - f / 90) * 0.8; return (
  <Stage dur={dur} push={0.05}><Defs /><BgTemple f={f} />
    <Tarazu x={270} y={330} s={1.1} tilt={tilt} left="इंद्रासन" right="निद्रासन" /></Stage>); };
// 17. "आज भी गहरी नींद को कुंभकरण की नींद कहते हैं।" – deep sleep, end
const S17: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06} origin="40% 70%"><Defs /><BgNight f={f} />
    <SleepingKing x={270} y={820} s={0.98} f={f} /></Stage>); };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3.64, C: S1 }, { s: 3.64, e: 7.56, C: S2 }, { s: 7.56, e: 10.4, C: S3 }, { s: 10.4, e: 14.15, C: S4 },
  { s: 14.15, e: 18.3, C: S5 }, { s: 18.3, e: 22.7, C: S6 }, { s: 22.7, e: 27.15, C: S7 }, { s: 27.15, e: 30.57, C: S8 },
  { s: 30.57, e: 33.24, C: S9 }, { s: 33.24, e: 36.37, C: S10 }, { s: 36.37, e: 39.6, C: S11 }, { s: 39.6, e: 42.77, C: S12 },
  { s: 42.77, e: 46.84, C: S13 }, { s: 46.84, e: 50.55, C: S14 }, { s: 50.55, e: 53.62, C: S15 }, { s: 53.62, e: 57.35, C: S16 },
  { s: 57.35, e: 63.2, C: S17 },
];
