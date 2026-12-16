// FINN STICKS – Financial Nightmares #5: "SCAM." – The Call That Took Everything.
// Shadow Finn = TRUST: a calm "bank fraud officer" (headset, SECURITY badge). The scam plays out in NINE MINUTES of real time
// (clock on screen 2:38 → 2:47 PM). Stakes: the $15,000 freedom fund from fs04 (costs $1,500/month = 10 months).
// Illustrative numbers: sends $14,800 → balance $200. Real bank stops $9,000 at the receiving account; $5,800 lost.
// $200 + $9,000 = $9,200 ≈ 6 months. Facts: caller ID can be faked; banks never ask for one-time codes or a move to a
// "safe account"; "recovery" scammers target victims again; fast reporting can sometimes stop part of a transfer (never guaranteed).
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: "Transfer complete." Then the phone rings again.
export const s1 = [
  music('scamPulse', {vol: 0.22}),
  sfx('buzzPhone', {vol: 0.6}),
  beat('open', 0.9),
  say('f01', 'finn', '[whisper, shaking] I just transferred fourteen thousand eight hundred dollars to a stranger. And I thanked him for helping me.', {mood: 'scared'}),
  cue('bench'),
  beat('bench', 0.4),
  say('f02', 'finn', "[whisper] You probably think you'd never fall for something like that. So did I.", {mood: 'scared'}),
  cue('eyes'),
  sfx('shadowSig', {vol: 0.4}),
  beat('eyes', 0.8),
  say('f09', 'finn', '[slow, whisper] But what if he knew your name? Your bank? Even the last four digits of your card?', {mood: 'scared'}),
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
  beat('store', 0.6),
  say('v01', 'finnVO', '[quiet, calm] It was an ordinary afternoon. Then my bank called.'),
  cue('ring'),
  sfx('phoneRing', {vol: 0.6}),
  beat('ring', 0.5),
  say('v02', 'finnVO', '[quiet] Or at least… I thought they did.'),
  beat('ring2', 0.3),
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
  beat('pause', 0.8),
  say('v03', 'finnVO', '[slow, quiet] The answer was literally written in front of me. But I was too scared to read it.'),
  beat('pause2', 0.6),
  say('f05', 'finn', '[slow, shaky] Four. Eight. One. Nine. Zero. Two.', {mood: 'worried'}),
  cue('sent'),
  sfx('bassImpact', {vol: 0.45}),
  beat('sent', 2.0),
];

// 4 ─ 2:44 – THE SAFE ACCOUNT (the world freezes)
export const s5 = [
  music('scamPulse', {vol: 0.5}),
  say('s09', 'shadow', "[calm] Your savings aren't safe. We need to move them."),
  wait(0.3),
  cue('outside'),
  beat('outside', 1.2),
  cue('freeze'),
  sfx('freeze', {vol: 0.7}),
  beat('freeze', 0.8),
  say('v04', 'finnVO', "[quiet, heavy] That money took me months to save. All those early mornings. All those extra shifts. All those things I told myself I couldn't afford."),
  beat('freeze2', 0.5),
  cue('crack'),
  sfx('crack', {vol: 0.5}),
  beat('crack', 1.4),
  cue('transfer'),
  sfx('slideUp', {vol: 0.4}),
  beat('slide', 0.6),
  say('v05', 'finnVO', '[slow, broken] And in nine minutes… I gave it away.'),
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
  say('v06', 'finnVO', "[slow, quiet] That's when I realized something. The man I trusted to stop the scam… was the scammer."),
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
  say('a01', 'agent', '[warm, firm] Finn, never share a verification code with a caller. And never move money to protect it.'),
  say('a02', 'agent', "[warm, quick] I'm freezing your account now."),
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
  beat('result', 0.6),
  say('v07', 'finnVO', '[quiet] The bank managed to stop nine thousand dollars. But fifty-eight hundred was gone.'),
  cue('gauge'),
  sfx('shrink', {vol: 0.5}),
  beat('gauge', 0.8),
  say('v08', 'finnVO', '[quiet, tired] My ten months of freedom became six.'),
  say('f06', 'finn', '[quiet, determined] At least… I still had six.', {mood: 'determined'}),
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
  say('s12', 'shadow', "[kind] We can recover your fifty-eight hundred dollars. There's just a small processing fee. Five hundred dollars."),
  beat('think', 1.4),
  say('f07', 'finn', "[firm, calm] You know what's worse than getting scammed? Someone trying to sell you your own money back.", {mood: 'determined'}),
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
  say('m01', 'mum', '[warm, surprised] Finn? Is everything alright, sweetheart?'),
  say('f08', 'finn', '[gentle] Mum… if someone calls saying they\'re your bank, hang up. Call the number on your card yourself. Promise me?', {mood: 'happy'}),
  say('m02', 'mum', '[soft] I promise.'),
  wait(0.5),
  say('f10', 'finn', "[slow, quiet] You think you'd recognize a scammer. I thought I would, too. But they don't always sound dangerous. Sometimes… they sound like someone who wants to help.", {mood: 'sad'}),
  wait(0.4),
  cue('end'),
  beat('endcard', 7),
];
