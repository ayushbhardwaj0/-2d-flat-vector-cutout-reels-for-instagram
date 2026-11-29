// usage: node gen-sfx.mjs <video seconds>   -> public/sfx/*.wav (procedural, copyright-free)
import fs from 'fs';
fs.mkdirSync('public/sfx', { recursive: true });
const SR = 44100;
const DUR = Math.max(10, Math.ceil(Number(process.argv[2] || 70)) + 2);
function wav(name, s) {
  const n = s.length, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE((Math.max(-1, Math.min(1, s[i])) * 32767) | 0, 44 + i * 2);
  fs.writeFileSync('public/sfx/' + name + '.wav', b);
}
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
const make = (sec, fn) => { const n = (SR * sec) | 0, s = new Float32Array(n); for (let i = 0; i < n; i++) s[i] = fn(i / SR, i); return s; };
// pop: pitch drop
{ let ph = 0; wav('pop', make(0.18, (t) => { ph += (2 * Math.PI * (520 * Math.exp(-t * 14) + 120)) / SR; return Math.sin(ph) * Math.exp(-t * 22) * 0.7; })); }
// whoosh: filtered noise swell
{ let lp = 0; wav('whoosh', make(0.45, (t) => { const a = 0.05 + 0.4 * Math.sin((Math.PI * t) / 0.45); lp += a * (rnd() - lp); return lp * Math.sin((Math.PI * t) / 0.45) * 1.3; })); }
// boom: deep cinematic hit (anger, curse, weapon strike)
{ let ph = 0; wav('boom', make(1.6, (t) => { ph += (2 * Math.PI * (70 * Math.exp(-t * 3) + 32)) / SR; return Math.sin(ph) * Math.exp(-t * 2.6) * 0.95 + rnd() * Math.exp(-t * 40) * 0.3; })); }
// bell: temple bell (divine entry, blessing)
{ const pr = [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.9, 0.12]]; wav('bell', make(3, (t) => pr.reduce((v, [m, a]) => v + Math.sin(2 * Math.PI * 520 * m * t) * a * Math.exp(-t * (1.2 + m * 0.6)), 0) * 0.35 * Math.min(1, t * 400))); }
// shimmer: rising sparkle (chakra glow, halo, boon)
wav('shimmer', make(1.2, (t) => [1, 1.5, 2, 3].reduce((v, m, k) => v + Math.sin(2 * Math.PI * (900 + 900 * t) * m * t + k) * 0.08, 0) * Math.sin((Math.PI * t) / 1.2)));
// fire: crackling noise bed (yagya scenes)
{ let lp = 0; wav('fire', make(4, (t) => { lp += 0.08 * (rnd() - lp); const c = Math.random() < 0.002 ? rnd() * 0.8 : 0; return (lp * 0.6 + c) * Math.min(1, t * 4) * Math.min(1, (4 - t) * 4); })); }
// pad: tanpura-like drone (Sa-Pa), full video length
{ const notes = [130.81, 196.0, 261.63, 130.81 * 0.5]; wav('pad', make(DUR, (t) => { let v = 0; notes.forEach((f, k) => { v += Math.sin(2 * Math.PI * f * t + Math.sin(t * 0.3 + k)) * 0.12 + Math.sin(2 * Math.PI * f * 2.003 * t) * 0.04; }); const lfo = 0.75 + 0.25 * Math.sin((2 * Math.PI * t) / 6); return v * lfo * Math.min(1, t / 3) * Math.min(1, (DUR - t) / 3) * 0.5; })); }

// ---------- action + weather SFX (all procedural) ----------
const lpN = (k) => { let v = 0; return () => (v += k * (rnd() - v)); };
// thunder: sharp crack then long rolling rumble (use with <Lightning/>)
{ const a = lpN(0.03), b = lpN(0.4); wav('thunder', make(4.5, (t) => { const crack = b() * Math.exp(-t * 18) * 1.6; const roll = a() * 3.2 * Math.min(1, t * 6) * Math.exp(-t * 0.7) * (0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 2.3)); return crack + roll; })); }
// clouds: low distant rumble bed (stormy sky, 6 s, loopable feel)
{ const a = lpN(0.012); wav('clouds', make(6, (t) => a() * 4 * (0.6 + 0.4 * Math.sin(t * 1.7) * Math.sin(t * 0.6)) * Math.min(1, t) * Math.min(1, (6 - t)))); }
// rain: soft hiss with drops
{ const a = lpN(0.5); wav('rain', make(6, (t) => (a() * 0.25 + (Math.random() < 0.004 ? rnd() * 0.5 : 0)) * Math.min(1, t * 2) * Math.min(1, (6 - t) * 2))); }
// wind: slow swelling filtered noise
{ const a = lpN(0.02); wav('wind', make(5, (t) => a() * 2.6 * (0.5 + 0.5 * Math.sin(t * 1.3)) * Math.min(1, t) * Math.min(1, 5 - t))); }
// gada: heavy mace impact (low thump + metallic clank)
{ let ph = 0; wav('gada', make(1.4, (t) => { ph += (2 * Math.PI * (90 * Math.exp(-t * 8) + 40)) / SR; const thump = Math.sin(ph) * Math.exp(-t * 5) * 1.1; const clank = [1, 2.4, 3.9].reduce((v, m) => v + Math.sin(2 * Math.PI * 320 * m * t) * Math.exp(-t * 9) * 0.16, 0); return thump + clank + rnd() * Math.exp(-t * 60) * 0.5; })); }
// punch / body hit
{ let ph = 0; wav('punch', make(0.4, (t) => { ph += (2 * Math.PI * (160 * Math.exp(-t * 20) + 60)) / SR; return Math.sin(ph) * Math.exp(-t * 14) + rnd() * Math.exp(-t * 80) * 0.6; })); }
// clang: sword clash, bright metal ring
wav('clang', make(1.6, (t) => [1, 2.76, 4.1, 5.9].reduce((v, m, k) => v + Math.sin(2 * Math.PI * 880 * m * t + k) * Math.exp(-t * (3 + k * 2)) * (0.3 / (k + 1)), 0) + rnd() * Math.exp(-t * 90) * 0.5));
// swish: weapon swing through air
{ const a = lpN(0.25); wav('swish', make(0.35, (t) => a() * 2.2 * Math.sin((Math.PI * t) / 0.35) ** 2)); }
// arrow: bowstring twang then fast whizz (use 'arrowhit' when it lands)
{ const a = lpN(0.35); wav('arrow', make(0.9, (t) => Math.sin(2 * Math.PI * 140 * t * (1 - t * 0.3)) * Math.exp(-t * 9) * 0.6 + (t > 0.08 ? a() * 1.8 * Math.exp(-(t - 0.08) * 4) * Math.sin(2 * Math.PI * 30 * t) : 0))); }
{ let ph = 0; wav('arrowhit', make(0.35, (t) => { ph += (2 * Math.PI * (260 * Math.exp(-t * 25) + 90)) / SR; return Math.sin(ph) * Math.exp(-t * 18) * 0.8 + rnd() * Math.exp(-t * 70) * 0.5; })); }
// shankh: conch blow (divine call, war start)
wav('shankh', make(2.6, (t) => { const env = Math.min(1, t * 3) * Math.min(1, (2.6 - t) * 2); const vib = 1 + 0.004 * Math.sin(t * 30); return [1, 2, 3, 4, 5].reduce((v, m) => v + Math.sin(2 * Math.PI * 233 * m * vib * t) * (0.32 / m), 0) * env * 0.8 + rnd() * 0.03 * env; }));
// damru: fast double-headed drum roll (Shiv)
{ let ph = 0; wav('damru', make(1.6, (t) => { const beat = (t * 14) % 1; ph += (2 * Math.PI * (200 + 120 * Math.exp(-beat * 20))) / SR; return Math.sin(ph) * Math.exp(-beat * 9) * 0.7 * Math.min(1, (1.6 - t) * 3); })); }
// roar: asur/rakshas growl
{ const a = lpN(0.06); wav('roar', make(2, (t) => { const env = Math.min(1, t * 4) * Math.exp(-t * 0.9); return (a() * 3 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 38 * t)) + Math.sin(2 * Math.PI * 70 * t) * 0.2) * env; })); }
// laugh: deep villain "ha-ha-ha" (rakshas / Ravan); 'giggle' is a light happy laugh
const laugh = (f0, n, gap, dec) => make(n * gap + 0.4, (t) => { const k = Math.floor(t / gap), u = t - k * gap; if (k >= n) return 0; const f = f0 * (1 - k * dec); const env = Math.min(1, u * 40) * Math.exp(-u * 9); const buzz = Math.sign(Math.sin(2 * Math.PI * f * t)) * 0.25 + Math.sin(2 * Math.PI * f * 2 * t) * 0.2; const form = Math.sin(2 * Math.PI * 750 * t) * 0.5 + 0.5; return (buzz * form + rnd() * 0.15) * env * 0.7; });
wav('laugh', laugh(95, 6, 0.2, 0.05));
wav('giggle', laugh(240, 5, 0.13, 0.03));
// flash: bright magic burst (divine power, boon, astra)
wav('flash', make(1.4, (t) => [1, 1.5, 2, 2.5, 3].reduce((v, m, k) => v + Math.sin(2 * Math.PI * (600 + 1400 * t) * m * t + k) * 0.06, 0) * Math.exp(-t * 2) + rnd() * Math.exp(-t * 12) * 0.3));
// chakra: spinning whirr (Sudarshan)
{ const a = lpN(0.2); wav('chakra', make(1.5, (t) => a() * 2 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 18 * t)) * Math.sin((Math.PI * t) / 1.5))); }
// step: one footstep
{ const a = lpN(0.3); wav('step', make(0.25, (t) => a() * 2 * Math.exp(-t * 30))); }

// gallop: galloping hooves (3 s, 4-beat pattern) for horses / rath
{ const a = lpN(0.5); wav('gallop', make(3, (t) => { const beat = t % 0.36; const hits = [0, 0.06, 0.14, 0.2]; let v = 0; for (const h of hits) { const u = beat - h; if (u >= 0 && u < 0.05) v += Math.sin(2 * Math.PI * 120 * u) * Math.exp(-u * 70) * 0.9 + a() * Math.exp(-u * 90) * 0.6; } return v * Math.min(1, t * 4) * Math.min(1, (3 - t) * 4); })); }
// neigh: horse whinny (descending vibrato)
wav('neigh', make(1.3, (t) => { const f = 900 * Math.exp(-t * 0.9) + 250; const vib = Math.sin(2 * Math.PI * 22 * t) * 0.06; const ph = 2 * Math.PI * f * (1 + vib) * t; return (Math.sin(ph) * 0.5 + Math.sin(ph * 2) * 0.2 + rnd() * 0.08) * Math.min(1, t * 12) * Math.exp(-t * 1.6) * 0.8; }));
// trumpet: elephant call (brassy rising)
wav('trumpet', make(1.6, (t) => { const f = 300 + 260 * Math.min(1, t * 2); const ph = 2 * Math.PI * f * t; return [1, 2, 3, 4, 5, 6].reduce((v, m) => v + Math.sign(Math.sin(ph * m)) * (0.14 / m), 0) * Math.min(1, t * 8) * Math.min(1, (1.6 - t) * 3) * 0.9; }));
// volley: many arrows whooshing overhead
{ const a = lpN(0.3); wav('volley', make(2.2, (t) => { let v = 0; for (let k = 0; k < 7; k++) { const u = t - k * 0.18; if (u > 0 && u < 0.6) v += Math.sin(Math.PI * u / 0.6) ** 2 * 0.35; } return a() * v * 2.2; })); }
console.log('sfx written, pad =', DUR, 's');
