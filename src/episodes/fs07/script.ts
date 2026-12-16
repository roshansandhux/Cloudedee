// FINN STICKS – Financial Nightmares #7: "COSIGN." (silent-film style: NO voices – pictures, short on-screen text, music, sfx)
// Shadow = LOYALTY. Leo (Finn's best friend since age nine) can't get a car loan; Finn co-signs.
// 1-minute SAMPLE (owner review): hook → title → friends → bus → bank → night chat → signing → MONTH 1.
// New hook style for this film: SOUND FIRST (pen click in the dark) → extreme macro of a contract.
import {beat, cue, music, sfx} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: pen click in the dark, the co-signer line, claws, the signature, "One signature. Two names. One debt."
export const s1 = [
  music('unease', {vol: 0.55}),
  sfx('click', {vol: 0.8}),
  beat('dark', 0.9),
  cue('paper'),
  sfx('heartbeat', {vol: 0.5}),
  beat('paper', 3.4),
  cue('claw'),
  sfx('shadowSig', {vol: 0.55}),
  beat('claw', 2.8),
  cue('ink'),
  sfx('penScratch', {vol: 0.9}),
  beat('ink', 2.0),
  cue('cut'),
  music(null),
  sfx('slamHit', {vol: 0.9}),
  beat('card', 4.6),
  cue('title'),
  sfx('bassImpact', {vol: 0.6}),
  beat('title', 3.6),
];

// 1 ─ FRIENDS: rooftop at golden hour, polaroid (age nine, lemonade stand), laugh + fist bump
export const s2 = [
  music('friends', {vol: 0.55}),
  cue('roof'),
  beat('roof', 4.4),
  cue('photo'),
  sfx('shutter', {vol: 0.5}),
  beat('photo', 4.2),
  cue('laugh'),
  beat('l1', 2.0),
  sfx('pop', {vol: 0.6}),
  cue('bump'),
  beat('l2', 1.4),
];

// 2 ─ THE BUS: rain, the bus leaves without Leo
export const s3 = [
  music('nightRain', {vol: 0.4}),
  cue('bus'),
  sfx('bus', {vol: 0.6}),
  beat('bus', 3.2),
  cue('miss'),
  sfx('splash', {vol: 0.5}),
  beat('miss', 2.8),
];

// 3 ─ THE BANK: DENIED – Leo turns to Finn
export const s4 = [
  music(null),
  sfx('storeHum', {vol: 0.25}),
  cue('bank'),
  beat('b1', 1.6),
  sfx('stamp', {vol: 0.9}),
  cue('deny'),
  beat('b2', 2.4),
  cue('look'),
  sfx('swell', {vol: 0.3}),
  beat('b3', 3.4),
];

// 4 ─ NIGHT: the chat, Finn on the bed, LOYALTY behind him, "ok."
export const s5 = [
  music('unease', {vol: 0.4}),
  cue('chat'),
  beat('m0', 0.6),
  sfx('msgPop', {vol: 0.7}),
  beat('m1', 1.0),
  sfx('msgPop', {vol: 0.7}),
  beat('m2', 1.2),
  sfx('msgPop', {vol: 0.7}),
  beat('m3', 1.4),
  sfx('msgPop', {vol: 0.7}),
  beat('m4', 1.6),
  cue('face'),
  beat('face', 2.4),
  cue('shadow'),
  sfx('shadowSig', {vol: 0.55}),
  beat('sh1', 2.8),
  sfx('textBreak', {vol: 0.4}),
  beat('sh2', 2.6),
  sfx('textBreak', {vol: 0.4}),
  cue('reply'),
  sfx('typing', {vol: 0.5}),
  beat('type', 1.6),
  sfx('whoosh', {vol: 0.5}),
  cue('sent'),
  beat('sent', 1.4),
];

// 5 ─ SUNNY AUTOS: the signature (daylight this time), the hug, the keys, the car leaves, the reflection, MONTH 1
export const s6 = [
  music('friends', {vol: 0.55}),
  cue('sign'),
  sfx('penScratch', {vol: 0.8}),
  beat('sign', 2.2),
  cue('hug'),
  sfx('keysJingle', {vol: 0.7}),
  beat('hug', 3.4),
  cue('drive'),
  sfx('honk', {vol: 0.4}),
  beat('drive', 3.2),
  cue('glass'),
  music(null),
  sfx('shadowSig', {vol: 0.6}),
  beat('glass', 3.0),
  sfx('textBreak', {vol: 0.4}),
  cue('month'),
  music('unease', {vol: 0.45}),
  sfx('click', {vol: 0.8}),
  beat('mo1', 1.0),
  sfx('click', {vol: 0.8}),
  cue('mo2'),
  beat('mo2', 0.8),
  sfx('click', {vol: 0.8}),
  cue('mo3'),
  beat('mo3', 0.8),
  sfx('paperSlide', {vol: 0.7}),
  cue('letter'),
  beat('letter', 2.6),
  sfx('shadowSig', {vol: 0.6}),
  cue('eyes'),
  beat('eyes', 1.6),
  music(null),
  sfx('bassImpact', {vol: 0.7}),
  cue('end'),
  beat('end', 1.4),
];
