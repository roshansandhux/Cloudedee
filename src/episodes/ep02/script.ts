// EPISODE 2 – "THE NIGHT SHIFT"
// First night working Dr. Crumb's new pizza food truck in Lakeside Park. Pizzas keep vanishing.
// Milo fears a baby sourdough monster; Benny's green ear tingles; a stealth-game stakeout reveals
// a raccoon thief (Benny's ear understands raccoon). Chase, Dex dodge-rolls into the lake, Benny
// trades cheese puffs for the pizza, and the raccoon becomes Mama Mozza's new delivery driver.
// Kept short (≈3 min) so the voices fit the remaining ElevenLabs credits.
import {beat, cue, music, narrate, say, sfx, wait} from '../../engine/timeline';

// 1 ─ COLD OPEN: the food truck at night
export const s1 = [
  music('silly', {vol: 0.3}),
  sfx('crickets', {vol: 0.3}),
  wait(0.6),
  narrate('n01', '[warm, wry] Last week, these three saved the city from evil sourdough. This week, they face something much scarier.'),
  narrate('n02', '[dry] A job.'),
  say('c01', 'crumb', '[calm, firm] Rules. Pizza in the oven. Money in the box. And absolutely NO sourdough.', {mood: 'determined'}),
  say('d01', 'dex', "[smug] Relax, Doc. We're professionals now.", {mood: 'smug'}),
  say('b01', 'benny', "[cheerful] I'm the taste tester. Very important job. I'll start now.", {mood: 'happy'}),
  say('c02', 'crumb', '[dry] The pizzas are for customers, Benny. See you at sunrise.', {mood: 'smug'}),
  beat('crumbLeaves', 1.6),
  cue('title'),
  music('theme', {vol: 0.4}),
  sfx('tada', {vol: 0.5}),
  beat('titleCard', 3.2),
];

// 2 ─ THE VANISHING PIZZA (counter of the truck)
export const s2 = [
  music('curious', {vol: 0.3}),
  say('d02', 'dex', '[proud] One large pepperoni. Perfection. Cooling on the counter.', {mood: 'happy'}),
  beat('turn', 1.2),
  cue('gone'),
  sfx('whoosh', {vol: 0.6}),
  wait(1.0),
  say('d03', 'dex', "[slowly] Benny. Where's the pizza?", {mood: 'confused'}),
  say('b02', 'benny', "[offended, mouth full] Why do you always look at me?! ...Okay, this one's a different pizza.", {mood: 'worried'}),
  say('m01', 'milo', '[panicking, fast] Guys! Pizzas made: nine. Pizzas sold: two. Pizzas vanished: three!', {mood: 'scared'}),
  say('d04', 'dex', '[sarcastic] And the other four?', {mood: 'smug'}),
  say('b03', 'benny', '[guilty, quiet] ...Those are explained.', {mood: 'sad'}),
  say('m02', 'milo', '[whispering, scared] What if the Mother had a baby? A little... starter-starter?', {mood: 'scared'}),
  cue('ear'),
  sfx('zap', {vol: 0.3}),
  say('b04', 'benny', '[spooked] Whoa. My green ear is tingling. Something is out there.', {mood: 'surprised'}),
  say('d05', 'dex', '[determined] Then we set a trap. Gaming rule one: bait the boss.', {mood: 'determined'}),
  wait(0.4),
];

// 3 ─ STAKEOUT (picnic area, lamps off, bait pizza on a table)
export const s3 = [
  music('tension', {vol: 0.3}),
  sfx('crickets', {vol: 0.35}),
  narrate('n03', '[hushed] Eleven thirty. The trap is set.'),
  say('m03', 'milo', '[whispering] Why am I in a box?', {mood: 'worried'}),
  say('d06', 'dex', '[whispering] Stealth games, Milo. Nobody ever checks the box.', {mood: 'smug'}),
  cue('rustle'),
  sfx('rustle', {vol: 0.7}),
  beat('eyes', 2.2),
  say('b05', 'benny', '[terrified whisper] It has glowing eyes. And a MASK!', {mood: 'scared'}),
  cue('light'),
  sfx('click', {vol: 0.8}),
  sfx('sting', {vol: 0.5}),
  beat('reveal', 1.6),
  say('m04', 'milo', "[relieved, then confused] It's... a raccoon?", {mood: 'confused'}),
  cue('chitter'),
  sfx('chitter', {vol: 0.7}),
  wait(0.9),
  say('b06', 'benny', "[translating, serious] He says: 'Finders keepers.'", {mood: 'neutral'}),
  say('d07', 'dex', '[stunned] You speak raccoon now?', {mood: 'surprised'}),
  say('b07', 'benny', '[shrugging] The ear speaks raccoon. I just read the subtitles.', {mood: 'smug'}),
  wait(0.3),
];

// 4 ─ CHASE around the lake
export const s4 = [
  cue('grab'),
  sfx('chitter', {vol: 0.6}),
  music('chase', {vol: 0.4}),
  beat('run', 2.6),
  say('d08', 'dex', '[heroic shout] Dodge roll!', {mood: 'determined', loud: true}),
  beat('roll', 1.0),
  cue('splash'),
  sfx('splash', {vol: 0.8}),
  music(null),
  wait(1.2),
  say('m05', 'milo', '[deadpan] You rolled into the lake.', {mood: 'neutral'}),
  say('d09', 'dex', '[spitting water] It worked in the game.', {mood: 'sad'}),
  music('tender', {vol: 0.3}),
  say('b08', 'benny', '[gentle] Hey, little buddy. Extreme Flamin\' Cheese Puffs. Trade you.', {mood: 'happy'}),
  beat('trade', 2.4),
  sfx('crunch', {vol: 0.5}),
  cue('spicy'),
  sfx('flame', {vol: 0.5}),
  beat('hot', 1.6),
  say('b09', 'benny', "[proud] He says they're perfect. And he's sorry. Mostly.", {mood: 'happy'}),
  wait(0.3),
];

// 5 ─ SUNRISE: Dr. Crumb returns
export const s5 = [
  music('theme', {vol: 0.3}),
  beat('arrive', 1.4),
  say('c03', 'crumb', '[calm, raising eyebrow] One wet employee. And a raccoon... in a hat?', {mood: 'confused'}),
  say('b10', 'benny', '[proud] Meet Bandit. Our new delivery driver. He knows every shortcut in town.', {mood: 'happy'}),
  cue('salute'),
  sfx('chitter', {vol: 0.6}),
  wait(0.8),
  say('c04', 'crumb', '[sighs, small smile] Fine. He gets paid in crusts.', {mood: 'happy'}),
  say('d10', 'dex', '[dripping, defeated] Can I at least get a towel?', {mood: 'sad'}),
  narrate('n04', '[warm, wry] Bandit delivered forty pizzas that week. He ate eleven. Benny says that is fair.'),
  cue('iris'),
  beat('out', 1.6),
];
