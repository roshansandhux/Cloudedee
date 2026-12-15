// FINN STICKS – Financial Nightmares #5: "SCAM." – The Call That Took Everything.
// Shadow Finn = TRUST: a calm "bank fraud officer" (headset, SECURITY badge). The scam plays out in NINE MINUTES of real time
// (clock on screen 2:38 → 2:47 PM). Stakes: the $15,000 freedom fund from fs04 (costs $1,500/month = 10 months).
// Illustrative numbers: sends $14,800 → balance $200. Real bank stops $9,000 at the receiving account; $5,800 lost.
// $200 + $9,000 = $9,200 ≈ 6 months. Facts: caller ID can be faked; banks never ask for one-time codes or a move to a
// "safe account"; "recovery" scammers target victims again; fast reporting can sometimes stop part of a transfer (never guaranteed).
import {beat, cue, music, narrate, say, sfx, wait} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: "Transfer complete." Then the phone rings again.
export const s1 = [
  music('scamPulse', {vol: 0.22}),
  sfx('buzzPhone', {vol: 0.6}),
  beat('open', 0.9),
  say('f01', 'finn', '[whisper, shaking] Fourteen thousand eight hundred dollars. Gone. In nine minutes.', {mood: 'scared'}),
  cue('bench'),
  beat('bench', 0.4),
  narrate('n01', "[quiet, close] You think you'd hang up. Everyone thinks that."),
  say('f02', 'finn', '[whisper] He knew my name. My bank. The last four numbers on my card.', {mood: 'scared'}),
  cue('eyes'),
  sfx('shadowSig', {vol: 0.4}),
  beat('eyes', 0.8),
  narrate('n02', '[slow, low] So tell me… if your bank called you right now… would you know?'),
  cue('ring'),
  music(null),
  sfx('phoneRing', {vol: 0.7}),
  beat('ring', 1.2),
  say('s01', 'shadow', "[calm, polite] Finn. We're not finished."),
  wait(0.3),
  cue('black'),
  sfx('slamHit', {vol: 1}),
  beat('title', 4.0),
];

// 1 ─ 2:38 PM – THE CALL (grocery checkout | cold call room, split screen)
export const s2 = [
  sfx('storeHum', {vol: 0.4}),
  beat('card', 2.0),
  cue('store'),
  sfx('cardBeep', {vol: 0.3}),
  beat('store', 2.0),
  cue('ring'),
  sfx('phoneRing', {vol: 0.6}),
  beat('ring', 1.4),
  cue('split'),
  sfx('shadowSig', {vol: 0.5}),
  beat('split', 1.0),
  say('s02', 'shadow', "[warm, professional] Hi Finn, this is Daniel from your bank's fraud team."),
  say('s03', 'shadow', '[concerned] Did you just spend twelve hundred and forty dollars in another city?'),
  say('f03', 'finn', '[shocked] What? No!', {mood: 'surprised'}),
  say('s04', 'shadow', "[calm, soothing] Okay. Stay calm. I'm going to help you."),
  wait(0.3),
];

// 2 ─ 2:40 – URGENCY
export const s3 = [
  music('scamPulse', {vol: 0.4}),
  cue('alerts'),
  sfx('notify', {vol: 0.5}),
  beat('alerts', 2.0),
  say('s05', 'shadow', '[urgent, low] Someone is inside your account right now.'),
  say('f04', 'finn', '[scared] How do you know my card numbers?', {mood: 'scared'}),
  say('s06', 'shadow', "[gentle] Because I'm your bank, Finn."),
  cue('stare'),
  beat('stare', 1.0),
];

// 3 ─ 2:42 – THE CODE
export const s4 = [
  cue('text'),
  sfx('notify', {vol: 0.6}),
  beat('text', 2.6),
  say('s07', 'shadow', '[soft] Read me the code so I can block them.'),
  cue('pause'),
  music(null),
  sfx('heartbeat', {vol: 0.6}),
  beat('pause', 2.2),
  say('s08', 'shadow', "[pressing, quiet] Every second, they're taking more."),
  say('f05', 'finn', '[slow, shaky] Four. Eight. One. Nine. Zero. Two.', {mood: 'worried'}),
  cue('sent'),
  sfx('bassImpact', {vol: 0.45}),
  beat('sent', 1.0),
];

// 4 ─ 2:44 – THE SAFE ACCOUNT (the world freezes)
export const s5 = [
  music('scamPulse', {vol: 0.5}),
  say('s09', 'shadow', "[calm] Your account isn't safe. We need to move your savings to a safe account."),
  say('s10', 'shadow', "[whisper] Don't tell anyone at the branch. Some of them are involved."),
  cue('outside'),
  beat('outside', 1.6),
  cue('freeze'),
  sfx('freeze', {vol: 0.7}),
  beat('freeze', 2.4),
  cue('crack'),
  sfx('crack', {vol: 0.5}),
  beat('crack', 1.4),
  cue('transfer'),
  sfx('slideUp', {vol: 0.4}),
  beat('slide', 2.0),
  cue('done'),
  sfx('cardBeep', {vol: 0.5}),
  beat('done', 1.4),
  cue('dead'),
  music(null),
  sfx('lineDead', {vol: 0.6}),
  beat('dead', 2.2),
];

// 5 ─ 2:48 – THE SILENCE
export const s6 = [
  cue('callback'),
  beat('dial', 1.2),
  cue('nis'),
  sfx('notInService', {vol: 0.6}),
  beat('nis', 3.0),
  narrate('n03', '[slow, quiet] The scariest part of a scam… is how polite it is.'),
  wait(0.6),
];

// 6 ─ 2:49 – FIGHT BACK (the real bank)
export const s7 = [
  music('fightBack', {vol: 0.4}),
  cue('flip'),
  sfx('swish', {vol: 0.5}),
  beat('flip', 1.6),
  cue('bank'),
  sfx('phoneRing', {vol: 0.3}),
  beat('bank', 0.8),
  say('a01', 'agent', '[warm, firm] Finn, we will never ask you to move money, or read us a code.'),
  say('a02', 'agent', "[warm, quick] Let's move fast. I'm freezing your account now."),
  cue('freezeAcc'),
  sfx('click', {vol: 0.5}),
  beat('freezeAcc', 1.6),
  cue('report'),
  sfx('typing', {vol: 0.4}),
  beat('report', 1.6),
  cue('pw'),
  sfx('click', {vol: 0.4}),
  beat('pw', 1.4),
  cue('result'),
  beat('result', 2.6),
  cue('gauge'),
  sfx('shrink', {vol: 0.5}),
  beat('gauge', 2.4),
  say('f06', 'finn', '[quiet, tired] Six months. Not ten. But not zero.', {mood: 'determined'}),
  wait(0.4),
];

// 7 ─ THE TWIST: the call from the hook
export const s8 = [
  cue('ring2'),
  music(null),
  sfx('phoneRing', {vol: 0.7}),
  beat('ring2', 1.6),
  sfx('shadowSig', {vol: 0.6}),
  say('s11', 'shadow', "[calm, polite] Finn. We're not finished."),
  say('s12', 'shadow', '[kind] We can get your fifty-eight hundred back. Small fee. Five hundred dollars.'),
  beat('think', 1.4),
  say('f07', 'finn', "[firm, calm] Real help doesn't call me first.", {mood: 'determined'}),
  cue('hangup'),
  sfx('click', {vol: 0.7}),
  beat('hangup', 1.0),
  cue('fade'),
  sfx('suckIn', {vol: 0.4}),
  beat('fade', 1.6),
];

// 8 ─ ENDING: the warning (night balcony | Mum's cosy room)
export const s9 = [
  music('homeLight', {vol: 0.4}),
  cue('note'),
  sfx('pencil', {vol: 0.5}),
  beat('note', 3.0),
  cue('callMum'),
  beat('dial', 1.2),
  say('m01', 'mum', '[warm, surprised] Finn? Is everything okay, sweetheart?'),
  say('f08', 'finn', '[gentle] Mum? If the bank ever calls you… hang up. Then call me.', {mood: 'happy'}),
  say('m02', 'mum', '[soft laugh] Okay. I promise.'),
  wait(0.5),
  narrate('n04', "[slow, warm] They don't steal your money. They borrow your trust… and never give it back."),
  wait(0.4),
  cue('end'),
  beat('endcard', 7),
];
