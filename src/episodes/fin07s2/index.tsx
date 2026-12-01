// fin07s2 – original 9:16 Short for fin07 (render: npm run render -- fin07s2-vertical). Offline voices; chunk captions; ends with cta4.
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import own from '../../generated/voices/fin07s2.json';
import {s2} from './script';
import {ShortRuth} from '../fin07/shorts';

export const fin07s2: EpisodeDef = {
  id: 'fin07s2',
  number: 7,
  title: "Do these 3 things before Dec 9 (Short)",
  voices: own as VoiceManifest,
  captions: 'chunks',
  scenes: [{id: 'short', steps: s2, View: ShortRuth, tail: 0.2}],
};
