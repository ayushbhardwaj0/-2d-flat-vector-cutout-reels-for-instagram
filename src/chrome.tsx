import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T, clamp } from './theme';
import { CAPS, TITLES, Cap } from './data';
import * as DATA from './data';
/** 'pill' (default) or 'karaoke' (big white words mid-screen, the spoken word turns gold: reference reel style). Set CAPTION_STYLE / TITLE_STYLE in data.ts. */
const CAP_STYLE: string = (DATA as any).CAPTION_STYLE ?? 'pill';
const TITLE_STYLE: string = (DATA as any).TITLE_STYLE ?? 'gold';
import { PAGE_NAME } from './brand';

export const GOLD = '#F5C451';
const FONTS: [string, string, string][] = [
  ['HindD', '600', 'hind-devanagari-600-normal.woff2'],
  ['HindD', '700', 'hind-devanagari-700-normal.woff2'],
  ['Rozha', '400', 'rozha-one-devanagari-400-normal.woff2'],
];
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(([f, w, u]) => new FontFace(f, `url(${staticFile('fonts/' + u)})`, { weight: w }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

/** 540x960 design space scaled to 1080x1920, slow push-in + fade-in. children must be SVG elements. */
export const Stage: React.FC<{ dur: number; push?: number; children: React.ReactNode; bg?: string; origin?: string }> = ({ dur, push = 0.06, children, bg = '#2a0d08', origin = '50% 45%' }) => {
  const f = useCurrentFrame();
  const sc = 1 + push * (f / dur);
  const op = interpolate(f, [0, 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: 'absolute', inset: 0, opacity: op, transform: `scale(${sc})`, transformOrigin: origin }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden' }}>
          <svg width={540} height={960} viewBox="0 0 540 960" style={{ position: 'absolute', left: 0, top: 0 }}>{children}</svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const parse = (t: string) =>
  t.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\{[^}]+\})/).map((p, j) =>
        p.startsWith('{') ? <span key={j} style={{ color: GOLD }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>
      )}
    </div>
  ));

const Caption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const sp = spring({ frame: f, fps: FPS, config: SPRING });
  const out = interpolate(f, [len - 4, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center', opacity: Math.min(1, sp) * out, transform: `translateY(${(1 - sp) * 10}px) scale(${0.94 + 0.06 * sp})` }}>
      <div style={{ padding: '4px 14px 2px', borderRadius: 8, background: 'rgba(22,10,8,0.82)', border: '1px solid rgba(245,196,81,0.35)', boxShadow: '0 3px 10px #0006', fontFamily: 'HindD', fontWeight: 700, fontSize: 23, lineHeight: 1.45, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap' }}>
        {parse(cap.t)}
      </div>
    </div>
  );
};

const Title: React.FC<{ label?: string; title: string }> = ({ label, title }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, spring({ frame: f - 3, fps: FPS, config: SPRING }));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * -12}px)` }}>
      {label && <div style={{ fontFamily: 'HindD', fontWeight: 600, fontSize: 14, color: '#FFE9B8', textShadow: '0 1px 4px #000a', letterSpacing: 0.5 }}>{label}</div>}
      <div style={{ fontFamily: 'Rozha', fontSize: 36, lineHeight: 1.2, background: 'linear-gradient(180deg,#FFF1C2 0%,#F5C451 45%,#C98A1E 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.75))' }}>{title}</div>
      <div style={{ margin: '2px auto 0', width: 130 * k, height: 1.5, background: 'linear-gradient(90deg,transparent,#F5C451,transparent)' }} />
    </div>
  );
};


/** karaoke caption: all words shown, the word being spoken turns gold (timing split by word length) */
const KaraokeCaption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const words = cap.t.replace(/[{}]/g, '').replace(/\n/g, ' ').split(/\s+/).filter(Boolean);
  const total = words.reduce((a, w) => a + w.length + 2, 0), span = (cap.e - cap.s) * FPS;
  let acc = 0; const starts = words.map((w) => { const st = (acc / total) * span; acc += w.length + 2; return st; });
  const active = starts.reduce((k, st, i) => (f >= st - 1 ? i : k), 0);
  const pop = spring({ frame: f, fps: FPS, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const out = interpolate(f, [len - 3, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 722, display: 'flex', justifyContent: 'center', opacity: Math.min(1, pop) * out, transform: `scale(${0.9 + 0.1 * Math.min(1, pop)})` }}>
      <div style={{ fontFamily: 'HindD', fontWeight: 700, fontSize: 28, lineHeight: 1.3, textAlign: 'center', whiteSpace: 'nowrap', WebkitTextStroke: '5px #2A1A0E', paintOrder: 'stroke fill', textShadow: '0 3px 0 #2A1A0E, 0 4px 8px rgba(0,0,0,0.55)' }}>
        {words.map((w, i) => <span key={i} style={{ color: i === active ? '#FFD23A' : '#FFFFFF', display: 'inline-block', margin: '0 4px', transform: i === active ? 'scale(1.06)' : undefined }}>{w}</span>)}
      </div>
    </div>
  );
};
/** tag title: each word in its own paper tag (beige / white boxes with dark border), last word on a second row, pops in */
const TagTitle: React.FC<{ title: string; len: number; instant?: boolean }> = ({ title, len, instant }) => {
  const f = useCurrentFrame() + (instant ? 40 : 0);
  const raw = title.split(/\s+/).slice(0, 4), braced = /\{/.test(title);
  const Q = ['क्यों?', 'क्यों', 'किसने', 'कैसे', 'क्या', 'कौन', 'कब', 'कहाँ'];
  const hi = raw.map((w, i) => braced ? w.startsWith('{') : (i === 0 || w.length >= 4) && !Q.includes(w) && w.length > 2);
  // box colour by meaning (reference reel): blue = Vishnu-family deities / divine weapons, purple = sages / maya / mystery, red = asuras / death / curse / anger, else yellow.
  // force a colour with {b:word} {p:word} {r:word} {y:word}
  const BLUE = ['विष्णु', 'नारायण', 'कृष्ण', 'श्रीकृष्ण', 'राम', 'श्रीराम', 'हरि', 'केशव', 'माधव', 'पाशुपत', 'सुदर्शन', 'ब्रह्मास्त्र', 'अस्त्र'];
  const PURPLE = ['मुनि', 'ऋषि', 'महर्षि', 'माया', 'मायावी', 'रहस्य', 'तपस्या', 'तप', 'योगी', 'साधु', 'गुरु'];
  const RED = ['असुर', 'राक्षस', 'दानव', 'दैत्य', 'मृत्यु', 'श्राप', 'शाप', 'भस्म', 'क्रोध', 'युद्ध', 'वध', 'मारा', 'मौत', 'रावण', 'कंस'];
  const strip = (w: string) => w.replace(/[{}]/g, '').replace(/^[bpry]:/, '');
  const base = (w: string) => strip(w).replace(/[!?,.।…]+$/g, '');
  const tone = raw.map((w, i) => { const m = w.match(/^\{([bpry]):/); if (m) return m[1]; if (!hi[i]) return 'w'; const b = base(w);
    return BLUE.includes(b) ? 'b' : PURPLE.includes(b) ? 'p' : RED.includes(b) ? 'r' : 'y'; });
  const BG: Record<string, string> = { y: 'linear-gradient(#FFE070,#F0B830)', b: 'linear-gradient(#A8C8F4,#7FA6E2)', p: 'linear-gradient(#CDB0F0,#A98AD8)', r: 'linear-gradient(#F4A090,#DC5A48)', w: '#FBF7EE' };
  const words = raw.map(strip), rows = words.length > 1 ? [words.slice(0, -1), words.slice(-1)] : [words];
  const out = interpolate(f - (instant ? 40 : 0), [len - 4, len], [1, 0], clamp);
  let n = 0;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 132, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: out }}>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 6 }}>
          {r.map((w) => { const i = n++; const k = Math.min(1.2, spring({ frame: f - i * 3, fps: FPS, config: { damping: 9, stiffness: 200, mass: 0.6 } }));
            const small = w.length <= 2;
            return <div key={i} style={{ fontFamily: 'HindD', fontWeight: 700, fontSize: small ? 27 : 32, padding: '2px 11px 0', lineHeight: 1.35, color: '#161616', background: BG[tone[i]], border: '3px solid #161616', borderRadius: 5, boxShadow: '3px 4px 0 #161616, 0 6px 12px rgba(0,0,0,0.3)', transform: `scale(${k}) rotate(${(i % 2 ? 2 : -2)}deg)` }}>{w}</div>; })}
        </div>
      ))}
    </div>
  );
};

export const Overlay: React.FC<{ caps?: typeof CAPS; titles?: typeof TITLES }> = ({ caps = CAPS, titles = TITLES }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10,3,0,0.45) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && (
            <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)', fontFamily: 'HindD', fontWeight: 600, fontSize: 12, color: '#ffffffaa', whiteSpace: 'nowrap' }}>@{PAGE_NAME}</div>
          )}
          {titles.map((x, i) => (
            <Sequence key={`t${i}`} from={T(x.s)} durationInFrames={T(x.e) - T(x.s)}>
              {TITLE_STYLE === 'tag' ? <TagTitle title={x.title} len={T(x.e) - T(x.s)} instant={x.s === 0} /> : <Title label={x.label} title={x.title} />}
            </Sequence>
          ))}
          {caps.map((c, i) => {
            const nxt = caps[i + 1]?.s ?? 1e9;
            const len = Math.max(4, Math.min(T(c.e + 0.15), T(nxt)) - T(c.s));
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                {CAP_STYLE === 'karaoke' ? <KaraokeCaption cap={c} len={len} /> : <Caption cap={c} len={len} />}
              </Sequence>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: 'overlay', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};
