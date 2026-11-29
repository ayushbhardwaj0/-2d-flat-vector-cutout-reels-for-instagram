import rms from './rms.json';
export const RMS: number[] = rms as number[];
export const TOTAL = 12.0; // voice duration + ~1.5 s

/** captions: 2-5 words each, {word} = gold key word, \n = line break (max 2 lines) */
export type Cap = { s: number; e: number; t: string };
export const CAPS: Cap[] = [
  { s: 0.4, e: 2.8, t: 'लंका का {राजा}' },
  { s: 3.0, e: 5.8, t: 'सोने का {मुकुट}' },
  { s: 6.4, e: 8.8, t: 'दस सिर वाला {रावण}' },
  { s: 9.0, e: 11.6, t: 'तलवार {उठाई}' },
];

/** top scene title: small label + big gold title, one per scene */
export const TITLES: { s: number; e: number; label?: string; title: string }[] = [
  { s: 0, e: 6.0, label: 'स्टाइल टेस्ट', title: 'लंका का राजा' },
  { s: 6.0, e: 12.0, label: 'स्टाइल टेस्ट', title: 'दशानन रावण' },
];

export const SPEAK: Record<string, [number, number][]> = {};

/** [sfx name, start second, volume]: pop, whoosh, boom, bell, shimmer, fire (a whoosh on every cut + the drone pad are automatic) */
export const SFX: [string, number, number][] = [
  ['bell', 0.4, 0.3], ['fire', 6.0, 0.3], ['boom', 6.6, 0.4],
];
