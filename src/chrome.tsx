import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T, clamp } from './theme';
import { CAPS, TITLES, Cap } from './data';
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

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10,3,0,0.45) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && (
            <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)', fontFamily: 'HindD', fontWeight: 600, fontSize: 12, color: '#ffffffaa', whiteSpace: 'nowrap' }}>@{PAGE_NAME}</div>
          )}
          {TITLES.map((x, i) => (
            <Sequence key={`t${i}`} from={T(x.s)} durationInFrames={T(x.e) - T(x.s)}>
              <Title label={x.label} title={x.title} />
            </Sequence>
          ))}
          {CAPS.map((c, i) => {
            const len = T(c.e + 0.15) - T(c.s);
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                <Caption cap={c} len={len} />
              </Sequence>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: 'overlay', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};
