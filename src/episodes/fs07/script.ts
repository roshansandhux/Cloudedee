// FINN STICKS – Financial Nightmares #7: "COSIGN." – silent-film style (owner's request, modelled on a reference film):
// NO narrator, NO Finn/Leo voices – pictures, short white on-screen lines, music, sfx. ONLY the monster speaks
// (Shadow = LOYALTY, usual Shadow voice: Kokoro am_puck + shadowDemon2) and every Shadow line is also shown in red.
// Hook style (new): SOUND FIRST – a pen click in the dark, then an extreme macro of the co-signer line.
// Illustrative money: $16,000 car loan, 60 months at 6.5% APR → $313/month. After 9 months ≈ $13,900 left.
// Finn covered 7 payments ≈ $2,191 → Leo pays him back $100/month (22 months).
import {beat, cue, music, say, sfx} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK
export const s1 = [
  music('unease', {vol: 0.55}),
  sfx('click', {vol: 0.8}),
  beat('dark', 0.9),
  cue('paper'),
  sfx('heartbeat', {vol: 0.5}),
  beat('p0', 1.1),
  say('s01', 'shadow', '[slow whisper] sign it.'),
  beat('p1', 0.9),
  cue('claw'),
  sfx('shadowSig', {vol: 0.55}),
  beat('c0', 0.9),
  say('s02', 'shadow', "[soft, slow] he'd do it for you."),
  beat('c1', 0.5),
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

// 1 ─ FRIENDS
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

// 2 ─ THE BUS
export const s3 = [
  music('nightRain', {vol: 0.4}),
  cue('bus'),
  sfx('bus', {vol: 0.6}),
  beat('bus', 3.2),
  cue('miss'),
  sfx('splash', {vol: 0.5}),
  beat('miss', 2.8),
];

// 3 ─ THE BANK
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

// 4 ─ NIGHT CHAT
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
  beat('sh0', 1.7),
  say('s03', 'shadow', "[soft, warm] he's your brother."),
  beat('sh1', 0.5),
  say('s04', 'shadow', '[slow] real friends sign.'),
  beat('sh2', 1.0),
  cue('reply'),
  sfx('typing', {vol: 0.5}),
  beat('type', 1.6),
  sfx('whoosh', {vol: 0.5}),
  cue('sent'),
  beat('sent', 1.4),
];

// 5 ─ SUNNY AUTOS → MONTH 1-3 mailbox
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
  beat('g0', 2.0),
  say('s05', 'shadow', '[pleased, slow] good.'),
  beat('g1', 0.9),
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
  beat('end', 0.6),
];

// 6 ─ MONTH 3: no answer → Finn pays "just this once"
export const s7 = [
  music('unease', {vol: 0.35}),
  cue('call'),
  sfx('beep', {vol: 0.4}),
  beat('ring', 1.1),
  sfx('beep', {vol: 0.4}),
  beat('ring2', 1.1),
  sfx('lineDead', {vol: 0.5}),
  cue('noans'),
  beat('noans', 1.3),
  cue('texts'),
  sfx('msgPop', {vol: 0.6}),
  beat('t1', 0.9),
  sfx('msgPop', {vol: 0.6}),
  beat('t2', 1.4),
  cue('read'),
  beat('read', 1.4),
  cue('face'),
  beat('f0', 0.9),
  sfx('shadowSig', {vol: 0.45}),
  say('s06', 'shadow', "[soft, reassuring] he's just busy."),
  beat('f1', 0.9),
  cue('pay'),
  sfx('tap', {vol: 0.7}),
  beat('pay0', 1.0),
  sfx('cardBeep', {vol: 0.6}),
  cue('paid'),
  beat('paid', 2.6),
];

// 7 ─ THE SLIDE: MONTH 5 jar · MONTH 7 the crew · MONTH 9 credit score
export const s8 = [
  music('sadPiano', {vol: 0.4}),
  cue('m5'),
  sfx('click', {vol: 0.7}),
  beat('jar0', 1.4),
  sfx('coins', {vol: 0.4}),
  beat('jar1', 1.4),
  say('s07', 'shadow', "[calm] he'll pay you back."),
  beat('jar2', 0.9),
  cue('m7'),
  sfx('click', {vol: 0.7}),
  sfx('msgPop', {vol: 0.6}),
  beat('crew0', 1.4),
  sfx('typing', {vol: 0.5}),
  beat('crew1', 1.5),
  sfx('whoosh', {vol: 0.4}),
  cue('crewSent'),
  beat('crew2', 0.9),
  cue('couch'),
  beat('couch0', 1.0),
  say('s08', 'shadow', "[cold, quiet] don't make it weird."),
  beat('couch1', 0.9),
  cue('m9'),
  sfx('click', {vol: 0.7}),
  beat('g0', 0.6),
  sfx('tickerFall', {vol: 0.5}),
  beat('g1', 2.0),
  sfx('errorBeep', {vol: 0.5}),
  cue('late'),
  beat('g2', 0.8),
  say('s09', 'shadow', '[slow] you signed it.'),
  beat('g3', 1.0),
];

// 8 ─ MONTH 9: Finn's own application – DENIED (callback to Leo's)
export const s9 = [
  music(null),
  sfx('storeHum', {vol: 0.2}),
  cue('lease'),
  beat('l0', 2.0),
  sfx('stamp', {vol: 0.9}),
  cue('deny'),
  beat('l1', 2.6),
  cue('look'),
  beat('l2', 2.2),
];

// 9 ─ THE WINDOW (twist): Leo's red car outside a diner – he isn't broke
export const s10 = [
  music('nightRain', {vol: 0.45}),
  cue('walk'),
  beat('walk', 3.0),
  cue('car'),
  sfx('stinger', {vol: 0.35}),
  beat('car', 1.8),
  cue('win'),
  beat('win0', 2.8),
  cue('face'),
  beat('face0', 1.8),
  sfx('shadowSig', {vol: 0.55}),
  say('s10', 'shadow', "[slow, amused] he'd do it for you."),
  beat('face1', 1.6),
];

// 10 ─ EMPTY: alone, two-line card
export const s11 = [
  music('sadPiano', {vol: 0.35}),
  cue('bed'),
  beat('bed', 3.2),
  cue('card'),
  beat('card', 4.6),
];

// 11 ─ THE TABLE (decision): letters on the table, "We sell the car. Today."
export const s12 = [
  music(null),
  sfx('storeHum', {vol: 0.2}),
  cue('in'),
  beat('in', 2.0),
  sfx('thud', {vol: 0.9}),
  cue('slap'),
  beat('slap', 3.0),
  cue('leo'),
  beat('leo', 2.8),
  cue('sh'),
  sfx('shadowSig', {vol: 0.4}),
  beat('sh0', 0.5),
  say('s11', 'shadow', "[soft, persuasive] let it go. he's family."),
  beat('sh1', 0.6),
  cue('keys'),
  sfx('keysJingle', {vol: 0.8}),
  beat('keys', 3.0),
  cue('nod'),
  beat('nod', 2.4),
];

// 12 ─ DAY 1 + comeback montage
export const s13 = [
  music(null),
  sfx('riser', {vol: 0.5}),
  cue('d1'),
  beat('d1a', 1.0),
  sfx('bassImpact', {vol: 0.7}),
  beat('d1b', 1.2),
  cue('sold'),
  music('dayOne', {vol: 0.5}),
  sfx('stamp', {vol: 0.8}),
  beat('sold', 2.8),
  cue('bike'),
  sfx('ding', {vol: 0.5}),
  beat('bike', 2.8),
  cue('back'),
  sfx('msgPop', {vol: 0.6}),
  beat('back', 2.8),
  cue('score'),
  sfx('slideUp', {vol: 0.4}),
  beat('score', 3.0),
];

// 13 ─ FINAL FIGHT: "could you co-sign my lease?" – Shadow at its biggest – Finn pushes through – shatter
export const s14 = [
  music('unease', {vol: 0.45}),
  cue('ask'),
  beat('ask', 3.2),
  cue('grow'),
  sfx('swell', {vol: 0.6}),
  beat('gr0', 1.2),
  say('s12', 'shadow', '[deep, slow, menacing] real friends sign.'),
  beat('gr1', 0.6),
  cue('push'),
  sfx('heartbeat', {vol: 0.6}),
  beat('push', 2.4),
  cue('no'),
  beat('no', 3.0),
  cue('smash'),
  music(null),
  sfx('slamHit', {vol: 1}),
  sfx('crack', {vol: 0.8}),
  beat('smash', 2.2),
];

// 14 ─ ENDING: rooftop again, pizza, Leo's bike – lesson – title + question
export const s15 = [
  music('friends', {vol: 0.55}),
  cue('roof'),
  beat('roof', 4.4),
  cue('line'),
  beat('line', 4.0),
  cue('title'),
  sfx('bassImpact', {vol: 0.4}),
  beat('title', 5.0),
];
