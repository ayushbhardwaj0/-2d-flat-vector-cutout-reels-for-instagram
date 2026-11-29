import { spring, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T } from './theme';
import { RMS, SPEAK } from './data';

/** local frame f, absolute seconds t, lf(sec) = local frame of an absolute second */
export const useT = (t0: number) => {
  const f = useCurrentFrame();
  return { f, t: t0 + f / FPS, lf: (s: number) => f - T(s - t0) };
};
export const sp = (frame: number, cfg = SPRING) => spring({ frame, fps: FPS, config: cfg });
export const blinkAt = (f: number) => f % 96 < 4;
/** true while `who` is inside a SPEAK window AND the voice is loud at this frame */
export const mouthOpen = (who: string, t: number) => {
  const w = SPEAK[who] || [];
  if (!w.some(([a, b]) => t >= a && t <= b)) return false;
  return (RMS[Math.floor(t * 30)] ?? 0) > 0.2;
};
