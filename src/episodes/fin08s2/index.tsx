// fin08s2 – original 9:16 Short for fin08 (render: npm run render -- fin08s2-vertical). Offline voices; chunk captions; ends with cta5.
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import own from '../../generated/voices/fin08s2.json';
import {s2} from './script';
import {ShortWatch} from '../fin08/shorts';

export const fin08s2: EpisodeDef = {
  id: 'fin08s2',
  number: 8,
  title: "Nvidia CEO vs the Senate: 3 things to watch (Short)",
  voices: own as VoiceManifest,
  captions: 'chunks',
  scenes: [{id: 'short', steps: s2, View: ShortWatch, tail: 0.2}],
};
