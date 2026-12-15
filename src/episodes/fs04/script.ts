// FINN STICKS – Financial Nightmares #4: "FREEDOM." – The Last Chain.
// Shadow Finn = STAY (office lanyard "STAY", gold chain "PAYCHECK" on Finn's wrist). A story, not a lecture:
// hook (HR meeting at 10:00) → the cage → the number → forging the key → the email (twist) → the door → Finn's book → the hill.
// Illustrative numbers: emergency fund $6,000 (from fs03); costs $2,000/month → 3 months of freedom.
// Smaller flat + cooking → costs $1,500/month; saves $900/month for 10 months → $15,000 = 10 months of freedom.
import {beat, cue, music, narrate, say, sfx, wait} from '../../engine/timeline';

export const NARRATOR = 'fsNarrator';

// 0 ─ HOOK: 9:59 AM, a calendar invite from HR
export const s1 = [
  music('cage', {vol: 0.25}),
  sfx('tickTock', {vol: 0.5}),
  beat('open', 1.0),
  narrate('n01', '[quiet, slow] If you lost your job today… how long could you last?'),
  cue('invite'),
  sfx('notify', {vol: 0.6}),
  beat('invite', 1.4),
  narrate('n02', '[slow] Finn knew his answer.'),
  cue('walk'),
  beat('walk', 2.2),
  cue('knock'),
  sfx('knock', {vol: 0.7}),
  beat('door', 0.8),
  cue('black'),
  music(null),
  sfx('slamHit', {vol: 1}),
  beat('title', 4.2),
];

// 1 ─ THE CAGE: ten months earlier
export const s2 = [
  music('cage', {vol: 0.4}),
  beat('card', 2.2),
  cue('office'),
  sfx('typing', {vol: 0.3}),
  beat('office', 2.4),
  say('b01', 'boss', "[cold, bored] Weekend shift again, Finn. Unless you'd rather not have a job."),
  wait(0.4),
  say('f01', 'finn', '[quiet, defeated] …Yes, sir.', {mood: 'sad'}),
  wait(0.4),
  cue('emerge'),
  sfx('shadowSig', {vol: 0.7}),
  beat('appear', 1.8),
  say('s01', 'shadow', '[soft, kind] Good. Where else would you go?'),
  wait(0.5),
  cue('nora'),
  say('o01', 'nora', "[whispering] They're cutting jobs this year. Did you hear?"),
  say('f02', 'finn', '[worried, quiet] How long could you last… without this?', {mood: 'worried'}),
  say('o02', 'nora', '[nervous laugh] Me? Two weeks. Maybe.'),
  wait(0.3),
  cue('chain'),
  sfx('chains', {vol: 0.5}),
  beat('chain', 2.2),
];

// 2 ─ THE NUMBER: laundromat at night, napkin maths
export const s3 = [
  music(null),
  sfx('laundry', {vol: 0.45}),
  beat('spin', 2.2),
  cue('napkin'),
  sfx('pencil', {vol: 0.6}),
  beat('write', 3.0),
  cue('divide'),
  sfx('pencil', {vol: 0.5}),
  beat('divide', 2.4),
  sfx('shadowSig', {vol: 0.5}),
  say('s02', 'shadow', '[amused] Three months, Finn. Then you come crawling back.'),
  wait(0.5),
  say('f03', 'finn', '[slow, thinking] Three months… of freedom.', {mood: 'determined'}),
  cue('key'),
  sfx('sparkle', {vol: 0.5}),
  beat('key', 2.0),
  narrate('n03', "[warm, slow] Freedom isn't a number of dollars."),
  wait(0.3),
  narrate('n04', "[warm, slow] It's a number of months."),
  wait(0.6),
];

// 3 ─ THE FORGE: every month a hammer strike, the key grows (3 → 10 months)
export const s4 = [
  music('forge', {vol: 0.5}),
  cue('strike1'),
  sfx('anvil', {vol: 0.7}),
  beat('hit1', 2.2),
  cue('move'),
  sfx('thud', {vol: 0.5}),
  beat('move', 2.4),
  narrate('n05', '[low] He cut what he didn’t need. Every month got cheaper.'),
  cue('strike2'),
  sfx('anvil', {vol: 0.7}),
  beat('hit2', 1.4),
  cue('cook'),
  beat('cook', 2.2),
  cue('strike3'),
  sfx('anvil', {vol: 0.75}),
  beat('hit3', 1.2),
  sfx('shadowSig', {vol: 0.45}),
  say('s03', 'shadow', "[mocking] People like you don't get to leave."),
  cue('strike4'),
  sfx('anvil', {vol: 0.8}),
  beat('hit4', 1.0),
  say('f04', 'finn', '[determined, breathless] Watch me.', {mood: 'determined'}),
  cue('strike5'),
  sfx('anvil', {vol: 0.9}),
  sfx('swell', {vol: 0.5}),
  beat('glow', 3.0),
];

// 4 ─ THE EMAIL: back to 10:00 – the twist
export const s5 = [
  music(null),
  sfx('tickTock', {vol: 0.4}),
  beat('back', 1.6),
  say('h01', 'hr', "[flat, polite] Finn, we're restructuring. Your position is gone. Effective today."),
  cue('grow'),
  sfx('bassImpact', {vol: 0.8}),
  sfx('shadowSig', {vol: 0.8}),
  beat('grow', 1.6),
  say('s04', 'shadow', '[delighted, huge] Now, Finn. Now you see what you are without me.'),
  cue('quiet'),
  sfx('heartbeat', {vol: 0.5}),
  beat('breathe', 2.6),
  say('f05', 'finn', '[calm, quiet] Okay.', {mood: 'neutral'}),
  wait(0.3),
  say('h02', 'hr', '[surprised] …Okay?'),
  wait(0.2),
  say('f06', 'finn', "[calm, warm] I'll be fine. I have ten months.", {mood: 'happy'}),
  cue('unlock'),
  sfx('keyTurn', {vol: 0.8}),
  beat('unlock', 1.4),
  cue('open'),
  sfx('creak', {vol: 0.5}),
  sfx('chains', {vol: 0.5}),
  beat('open', 1.6),
  narrate('n06', '[slow] The email everyone fears… had finally come.'),
  wait(0.3),
  narrate('n07', "[slow, warm] And for the first time, it wasn't an ending. It was a door."),
  wait(0.4),
];

// 5 ─ THE DOOR: walking out; three calm months
export const s6 = [
  music('steady', {vol: 0.4}),
  cue('exit'),
  beat('exit', 2.6),
  sfx('shadowSig', {vol: 0.35}),
  say('s05', 'shadow', "[pleading, smaller] You'll be back. Everyone needs a cage."),
  beat('street', 1.2),
  cue('m1'),
  sfx('typing', {vol: 0.4}),
  beat('m1', 2.4),
  cue('m2'),
  sfx('buzzPhone', {vol: 0.5}),
  beat('m2', 1.4),
  say('f07', 'finn', '[polite, firm] Weekends unpaid? No, thank you.', {mood: 'determined'}),
  wait(0.4),
  cue('m3'),
  beat('m3', 1.2),
  say('m01', 'manager', '[warm] We liked you, Finn. When can you start?'),
  say('f08', 'finn', '[happy, surprised] Monday.', {mood: 'happy'}),
  cue('shake'),
  beat('shake', 1.6),
];

// 6 ─ FINN'S BOOK: the callback (fs01's "FINN'S BOOKS" window)
export const s7 = [
  music('finale', {vol: 0.45}),
  cue('desk'),
  sfx('pencil', {vol: 0.5}),
  beat('write', 3.0),
  cue('pages'),
  sfx('paper', {vol: 0.5}),
  beat('pages', 3.2),
  narrate('n08', '[warm] He never got rich.'),
  wait(0.3),
  narrate('n09', '[warm, slow] He got something better. He got to choose.'),
  wait(0.6),
];

// 7 ─ THE HILL: the last chain, sunrise, Shadow is just a shadow now
export const s8 = [
  sfx('birds', {vol: 0.35}),
  cue('hill'),
  beat('hill', 3.0),
  sfx('shadowSig', {vol: 0.25}),
  say('s06', 'shadow', "[small, tired] I'm still here, Finn."),
  wait(0.4),
  say('f09', 'finn', "[gentle] I know. You're my shadow.", {mood: 'happy'}),
  wait(0.2),
  say('f10', 'finn', '[smiling] You follow me now.', {mood: 'happy'}),
  cue('fade'),
  sfx('suckIn', {vol: 0.4}),
  beat('fade', 1.8),
  narrate('n10', "[slow] Freedom isn't having everything."),
  wait(0.3),
  narrate('n11', "[slow, warm] It's being able to walk away."),
  wait(0.5),
  cue('end'),
  beat('endcard', 7),
];
