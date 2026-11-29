// fin06s1 – Short: "Is that deal fake?" (the fake 'was' price). Ends with cta3 (owner's voice).
import {beat, cue, music, say, sfx, wait} from '../../engine/timeline';

export const s1 = [
  music('tension', {vol: 0.28}),
  wait(0.3),
  say('t701', 'tyler', '[excited] Bro! This TV was twelve hundred fifty dollars and now it’s four ninety-nine! Sixty percent off!'),
  cue('tag'),
  sfx('sting'),
  wait(0.6),
  say('f701', 'finn', '[detective] Hold on. Let’s check the price history.', {mood: 'smug'}),
  cue('history'),
  sfx('typing', {vol: 0.4}),
  wait(1.0),
  say('f702', 'finn', '[explaining] This TV usually sells for about five forty-nine. Nobody ever paid twelve fifty. So the real discount is about nine percent.', {mood: 'neutral'}),
  say('t702', 'tyler', '[shocked] Nine?! The sign lied to me?'),
  say('f703', 'finn', '[explaining] That huge “was” price is an anchor. It makes the new price feel tiny. Before you buy, check a price tracker or compare a few stores.', {mood: 'determined'}),
  cue('tips'),
  sfx('ding', {vol: 0.5}),
  wait(1.4),
  say('t703', 'tyler', '[determined] I’m checking every sign from now on. Even the bathroom sign.'),
  sfx('boing'),
  wait(1.0),
  cue('cta'),
  sfx('pop'),
  say('cta3', 'finn', '[excited, friendly] Want the full video? Watch it on YouTube! The link is in the description and in my bio!', {mood: 'happy'}),
  beat('end', 1.0),
];
