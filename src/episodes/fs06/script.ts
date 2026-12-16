// FINN STICKS – Financial Nightmares #6: "GIFTS." – The Christmas I Couldn't Afford.
// Shadow Finn = GUILT: a smiling gift-wrapper at the mall (badge "GUILT"); each purchase ties a red ribbon around Finn.
// Finn tells his own story (finnVO = Finn's voice without lip-sync). Standalone: no references to earlier episodes.
// Illustrative numbers: budget $400 → spent $3,412.67 on a card at 24% APR. Minimum (interest + 1%) ≈ $102 → ~196 months
// (≈ 16 years), ≈ $5,712 interest. $400/month → 10 months, ≈ $367 interest. Gift fund $40 × 12 = $480 (cash).
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: January 3, 2:11 AM. A dead tree, torn paper, one box left.
export const s1 = [
  sfx('buzzPhone', {vol: 0.6}),
  beat('open', 1.2),
  cue('room'),
  sfx('paperRip', {vol: 0.15}),
  say('f01', 'finn', '[whisper, shaking] Three thousand four hundred dollars. For one morning.', {mood: 'sad'}),
  beat('r1', 0.4),
  say('f02', 'finn', '[whisper] I just wanted everyone to feel loved.', {mood: 'sad'}),
  cue('cam'),
  beat('cam', 0.3),
  say('f03', 'finn', '[slow, quiet] So be honest… how much did your last Christmas really cost?', {mood: 'worried'}),
  cue('box'),
  sfx('sleighSting', {vol: 0.5}),
  beat('box', 1.8),
  sfx('shadowSig', {vol: 0.5}),
  say('s01', 'shadow', '[calm, soft] Same time next year, Finn?'),
  wait(0.4),
  cue('black'),
  sfx('slamHit', {vol: 1}),
  beat('title', 4.0),
];

// 1 ─ DEC 14: THE LIST (glossy mall, "11 DAYS TO CHRISTMAS")
export const s2 = [
  music('mallCarol', {vol: 0.35}),
  beat('card', 2.0),
  cue('mall'),
  beat('mall', 1.6),
  cue('list'),
  sfx('paper', {vol: 0.4}),
  say('v01', 'finnVO', '[calm] Four hundred dollars. I had a plan. I had a list.'),
  cue('look'),
  say('v02', 'finnVO', "[quiet] I didn't have a plan for him."),
  beat('pan', 1.0),
];

// 2 ─ THE WRAPPING COUNTER: slow reveal of GUILT
export const s3 = [
  music(null),
  cue('hands'),
  sfx('shadowSig', {vol: 0.5}),
  beat('hands', 2.2),
  cue('badge'),
  beat('badge', 1.4),
  cue('face'),
  sfx('stinger', {vol: 0.3}),
  beat('face', 1.4),
  music('mallCarol', {vol: 0.3}),
  cue('two'),
  say('s02', 'shadow', "[warm, friendly] Free gift wrapping! Ooh… who's the little scarf for?"),
  say('f04', 'finn', '[shy] My little sister. Ivy.', {mood: 'happy'}),
  cue('lean'),
  say('s03', 'shadow', '[soft, sad] Twenty dollars. For Ivy.'),
  beat('pause', 0.8),
  say('s04', 'shadow', "[whisper] She'll remember this one, you know."),
  wait(0.3),
];

// 3 ─ THE UPGRADE: every "better" gift ties another ribbon
export const s4 = [
  music('mallCarol', {vol: 0.45}),
  cue('swap1'),
  sfx('tillRing', {vol: 0.4}),
  sfx('ribbonPull', {vol: 0.5}),
  beat('swap1', 1.8),
  cue('swap2'),
  sfx('ribbonPull', {vol: 0.5}),
  say('s05', 'shadow', '[gentle] Mom works so hard.'),
  beat('sw2', 0.5),
  cue('swap3'),
  sfx('ribbonPull', {vol: 0.5}),
  say('s06', 'shadow', '[gentle] Your dad never asks for anything.'),
  beat('sw3', 0.5),
  cue('swap4'),
  sfx('ribbonPull', {vol: 0.5}),
  say('s07', 'shadow', '[soft] And everyone at the office will see it.'),
  beat('sw4', 0.5),
  cue('cart'),
  sfx('tickerFall', {vol: 0.3}),
  beat('cart', 3.6),
  cue('pay'),
  sfx('notify', {vol: 0.4}),
  beat('pay', 1.4),
  cue('tap'),
  sfx('click', {vol: 0.6}),
  beat('tap', 0.6),
  cue('walk'),
  say('v03', 'finnVO', "[quiet] It didn't feel like spending. It felt like love."),
  cue('total'),
  sfx('bassImpact', {vol: 0.5}),
  beat('total', 1.8),
];

// 4 ─ DEC 23: THE RIBBONS
export const s5 = [
  music(null),
  cue('room'),
  sfx('paper', {vol: 0.3}),
  beat('room', 1.6),
  cue('rise'),
  sfx('shadowSig', {vol: 0.55}),
  beat('rise', 1.8),
  say('s08', 'shadow', '[whisper] There. Now you look like someone who loves them.'),
  cue('bow'),
  sfx('ribbonPull', {vol: 0.6}),
  beat('bow', 1.6),
];

// 5 ─ DEC 25: CHRISTMAS MORNING (the coupon – setup)
export const s6 = [
  music('musicBox', {vol: 0.3}),
  cue('morning'),
  beat('morning', 1.8),
  cue('open'),
  sfx('paperRip', {vol: 0.5}),
  beat('rip', 0.6),
  say('i01', 'ivy', '[excited] Whoa! A tablet!'),
  cue('coupon'),
  say('i02', 'ivy', "[proud] And this one's from me! It's a coupon! You can use it any day. Even a boring day."),
  cue('cins'),
  beat('cins', 2.4),
  cue('buzz'),
  music(null),
  sfx('buzzPhone', {vol: 0.6}),
  beat('buzz', 1.8),
  cue('fort'),
  say('i03', 'ivy', '[hopeful] Can we build a fort?'),
  say('f05', 'finn', '[distracted] Maybe later, Ivy.', {mood: 'worried'}),
  cue('drop'),
  beat('drop', 2.2),
];

// 6 ─ JAN 3: THE TWIST (it wasn't just him)
export const s7 = [
  music('sadPiano', {vol: 0.3}),
  cue('stmt'),
  sfx('notify', {vol: 0.4}),
  beat('stmt', 1.6),
  cue('min'),
  sfx('bassImpact', {vol: 0.45}),
  say('v04', 'finnVO', '[slow] Paying only the minimum… about sixteen years.'),
  beat('min', 0.8),
  cue('call'),
  sfx('phoneRing', {vol: 0.3}),
  beat('call', 0.8),
  say('f06', 'finn', '[quiet] Mom… that watch you gave me. How did you pay for it?', {mood: 'worried'}),
  beat('silence', 1.6),
  say('m01', 'mom', '[quiet, ashamed] Same as you, sweetheart.'),
  cue('street'),
  sfx('sleighSting', {vol: 0.5}),
  beat('street', 1.6),
  say('v05', 'finnVO', "[slow] It wasn't just me. Everyone was buying love… with money they didn't have."),
  beat('hold', 0.8),
];

// 7 ─ THE NEW RULE
export const s8 = [
  music('dawn', {vol: 0.35}),
  cue('page'),
  sfx('pencil', {vol: 0.5}),
  say('v06', 'finnVO', '[calm] So I wrote a new rule. For all of us.'),
  beat('page', 3.4),
  cue('chat'),
  sfx('notify', {vol: 0.4}),
  beat('c1', 1.0),
  sfx('notify', {vol: 0.4}),
  beat('c2', 1.0),
  sfx('notify', {vol: 0.4}),
  beat('c3', 1.0),
  sfx('notify', {vol: 0.45}),
  beat('c4', 1.8),
];

// 8 ─ THE COUPON (payoff)
export const s9 = [
  music('musicBox', {vol: 0.35}),
  cue('snow'),
  beat('snow', 1.6),
  say('f07', 'finn', '[warm, smiling] Today?', {mood: 'happy'}),
  say('i04', 'ivy', '[gasps, happy] Today!'),
  cue('fort'),
  sfx('swish', {vol: 0.4}),
  beat('fort', 2.6),
  say('i05', 'ivy', '[happy, cosy] This is the best present ever.'),
  say('v07', 'finnVO', "[warm, quiet] She didn't remember the tablet. She remembered the fort."),
  beat('fhold', 0.8),
];

// 9 ─ NEXT DECEMBER: the same counter, a different Finn
export const s10 = [
  music('mallCarol', {vol: 0.3}),
  beat('card', 1.8),
  cue('mall'),
  beat('mall', 1.2),
  cue('env'),
  sfx('paperSlide', {vol: 0.4}),
  beat('env', 1.8),
  cue('counter'),
  sfx('shadowSig', {vol: 0.5}),
  beat('counter', 0.6),
  say('s09', 'shadow', "[soft, sad] Is that all they're worth to you?"),
  say('f08', 'finn', "[calm, firm] They're worth more than a January I can't pay for.", {mood: 'determined'}),
  cue('limp'),
  music(null),
  sfx('slideDown', {vol: 0.5}),
  beat('limp', 1.6),
  cue('walk'),
  music('musicBox', {vol: 0.35}),
  beat('walk', 2.6),
  cue('end'),
  beat('endcard', 7),
];
