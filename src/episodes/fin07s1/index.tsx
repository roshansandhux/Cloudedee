// fin07s1 – original 9:16 Short for fin07 (render: npm run render -- fin07s1-vertical). Offline voices; chunk captions; ends with cta4.
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import own from '../../generated/voices/fin07s1.json';
import {s1} from './script';
import {ShortSnow} from '../fin07/shorts';

export const fin07s1: EpisodeDef = {
  id: 'fin07s1',
  number: 7,
  title: "The rate hike costs you $1.39… here’s the catch (Short)",
  voices: own as VoiceManifest,
  captions: 'chunks',
  scenes: [{id: 'short', steps: s1, View: ShortSnow, tail: 0.2}],
};
