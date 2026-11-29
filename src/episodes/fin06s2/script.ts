// fin06s2 – Short: "I saved $400!" (the 'you saved' illusion + card interest). Ends with cta3 (owner's voice).
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

export const s1 = [
  music('silly', {vol: 0.3}),
  wait(0.3),
  say('t711', 'tyler', '[proud] Bro, my receipt says I saved four hundred dollars on Black Friday!'),
  cue('receipt'),
  sfx('typing', {vol: 0.4}),
  wait(0.6),
  say('f711', 'finn', '[reading] Total spent: eleven hundred dollars. Tyler, you didn’t save four hundred. You spent eleven hundred.', {mood: 'confused'}),
  say('f712', 'finn', '[explaining] If you weren’t going to buy it anyway, a discount isn’t savings. It’s spending.', {mood: 'determined'}),
  cue('card'),
  sfx('zap'),
  wait(0.8),
  say('f713', 'finn', '[explaining] And if it goes on a credit card at twenty-two percent, paying fifty a month, a thousand dollars takes about two years to pay off, and costs around two hundred fifty-seven dollars in interest.', {mood: 'worried'}),
  say('t712', 'tyler', '[quietly] So my discount… got eaten.'),
  cue('return'),
  sfx('slideUp'),
  wait(1.0),
  say('f714', 'finn', '[happy] Good news: you can probably return what you don’t need. Do it before the window closes.', {mood: 'happy'}),
  say('t713', 'tyler', '[determined] Returning the heated toilet seat. I don’t even own a toilet.'),
  sfx('boing'),
  wait(1.2),
  cue('cta'),
  sfx('pop'),
  say('cta3', 'finn', '[excited, friendly] Want the full video? Watch it on YouTube! The link is in the description and in my bio!', {mood: 'happy'}),
  beat('end', 1.0),
];
