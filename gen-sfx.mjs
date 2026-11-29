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
console.log('sfx written, pad =', DUR, 's');
