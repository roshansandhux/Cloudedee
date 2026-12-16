// FINN STICKS – Financial Nightmares #11: "DAY 1." – silent-film style (like COSIGN/BET/GURU): NO narrator, NO Finn voice.
// Pictures, short white boxed lines, music, sfx. ONLY the monster speaks (Shadow = TOO SMALL: a giant magnifying glass he
// holds up to Finn's savings; usual Shadow voice: Kokoro am_puck + shadowDemon2, red words).
// Hook style (new): a VOICEMAIL – frozen windshield, phone on the dashboard, the garage's message appears as a visual
// voicemail transcript with a waveform; deadline "pick-up by 5". New counter: PAYDAY 1…26.
// Illustrative money: $25 every payday (every two weeks) × 26 paydays = $650. Repair $612 → $38 left.
// Quick-cash loan ad: borrow $612, repay $703.80 in two weeks (a $15 fee per $100, common for payday loans).
import {beat, cue, music, say, sfx} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: the voicemail
export const s1 = [
  music(null),
  cue('frost'),
  sfx('wind', {vol: 0.4}),
  beat('frost', 1.6),
  cue('crank'),
  sfx('click', {vol: 0.7}),
  beat('cr0', 0.5),
  sfx('click', {vol: 0.7}),
  beat('cr1', 0.9),
  cue('buzz'),
  sfx('buzzPhone', {vol: 0.6}),
  beat('buzz', 1.4),
  cue('vm'),
  music('unease', {vol: 0.35}),
  sfx('notify', {vol: 0.5}),
  beat('vm', 5.6),
  cue('lines'),
  beat('lines', 4.4),
  cue('eyes'),
  sfx('shadowSig', {vol: 0.5}),
  beat('e0', 1.4),
  say('b01', 'shadow', "[slow, cold] you still can't."),
  beat('e1', 0.8),
  cue('title'),
  music(null),
  sfx('bassImpact', {vol: 0.6}),
  beat('title', 3.2),
  cue('earlier'),
  sfx('click', {vol: 0.5}),
  beat('earlier', 1.8),
];

// 1 ─ PAYDAY
export const s2 = [
  music('grind', {vol: 0.35}),
  cue('shift'),
  beat('shift', 3.0),
  cue('check'),
  sfx('notify', {vol: 0.5}),
  beat('check', 2.2),
  cue('fall'),
  sfx('coins', {vol: 0.4}),
  beat('fall', 4.6),
  cue('zero'),
  sfx('sadTrombone', {vol: 0.25}),
  beat('zero', 3.4),
  cue('note'),
  beat('note', 3.4),
  cue('first'),
  music('dayOne', {vol: 0.35}),
  sfx('paperSlide', {vol: 0.5}),
  beat('first', 3.0),
  cue('write'),
  sfx('pencil', {vol: 0.6}),
  beat('write', 2.6),
];

// 2 ─ TOO SMALL
export const s3 = [
  music('unease', {vol: 0.35}),
  cue('rise'),
  sfx('shadowSig', {vol: 0.55}),
  beat('rise', 1.8),
  cue('lens'),
  sfx('swish', {vol: 0.5}),
  beat('l0', 0.6),
  say('b02', 'shadow', "[mocking] twenty-five dollars? that's not saving. that's a sandwich."),
  beat('l1', 0.6),
  cue('start'),
  beat('start', 2.2),
  say('b03', 'shadow', "[dry] it's a rounding error."),
  beat('l2', 1.2),
];

// 3 ─ THE PAYDAYS
export const s4 = [
  music('friends', {vol: 0.35}),
  cue('p2'),
  sfx('coins', {vol: 0.4}),
  beat('p2', 2.6),
  cue('p3'),
  sfx('coins', {vol: 0.4}),
  beat('p3', 2.6),
  cue('p4'),
  sfx('coins', {vol: 0.4}),
  beat('p4', 1.0),
  say('b04', 'shadow', "[bored] you'll be a hundred before it buys anything."),
  beat('p4b', 1.0),
  cue('p7'),
  music('unease', {vol: 0.3}),
  sfx('chomp', {vol: 0.5}),
  beat('p7', 4.0),
  cue('p8'),
  music('dayOne', {vol: 0.35}),
  sfx('coins', {vol: 0.5}),
  beat('p8', 3.6),
  cue('marks'),
  sfx('pencil', {vol: 0.5}),
  beat('marks', 3.4),
];

// 4 ─ THE DOUBT
export const s5 = [
  music('streak', {vol: 0.3}),
  cue('marco'),
  sfx('msgPop', {vol: 0.5}),
  beat('marco', 3.6),
  cue('thin'),
  beat('thin', 2.8),
  cue('kiosk'),
  music('nightRain', {vol: 0.35}),
  sfx('cardBeep', {vol: 0.4}),
  beat('k0', 1.6),
  sfx('shadowSig', {vol: 0.4}),
  say('b05', 'shadow', "[soft] it's only a hundred and seventy-five. it doesn't matter."),
  beat('k1', 1.4),
  cue('back'),
  sfx('paperSlide', {vol: 0.6}),
  beat('back', 4.6),
];

// 5 ─ FIVE O'CLOCK
export const s6 = [
  music('tension', {vol: 0.35}),
  cue('clock'),
  sfx('tickTock', {vol: 0.5}),
  beat('clock', 2.6),
  cue('ad'),
  sfx('notify', {vol: 0.5}),
  beat('ad0', 1.4),
  sfx('shadowSig', {vol: 0.45}),
  say('b06', 'shadow', '[smooth] just borrow it. like everyone does.'),
  beat('ad1', 1.4),
  cue('drawer'),
  music(null),
  sfx('creak', {vol: 0.6}),
  beat('drawer', 2.4),
  cue('fat'),
  music('rising', {vol: 0.4}),
  sfx('swell', {vol: 0.5}),
  beat('fat', 3.4),
  cue('math'),
  sfx('ding', {vol: 0.5}),
  beat('math', 3.4),
];

// 6 ─ THE GARAGE
export const s7 = [
  music('fightBack', {vol: 0.35}),
  cue('garage'),
  sfx('doorRattle', {vol: 0.4}),
  beat('garage', 2.6),
  cue('count'),
  sfx('paper', {vol: 0.5}),
  beat('count', 4.0),
  cue('left'),
  sfx('coins', {vol: 0.5}),
  beat('left', 2.4),
  cue('dale'),
  beat('dale', 4.4),
  cue('shrink'),
  sfx('shrink', {vol: 0.6}),
  beat('s0', 1.2),
  say('b07', 'shadow', '[small, unsure] it was too small…'),
  beat('s1', 0.6),
  cue('reply'),
  beat('reply', 4.4),
];

// 7 ─ DAY 1 (again)
export const s8 = [
  music('dawn', {vol: 0.45}),
  cue('payday'),
  sfx('notify', {vol: 0.4}),
  beat('payday', 2.4),
  cue('fifty'),
  sfx('pencil', {vol: 0.5}),
  beat('fifty', 3.6),
  cue('drive'),
  sfx('swell', {vol: 0.4}),
  beat('drive', 4.4),
  cue('card'),
  beat('card', 4.4),
  cue('title'),
  music(null),
  sfx('bassImpact', {vol: 0.45}),
  beat('title', 4.0),
];
