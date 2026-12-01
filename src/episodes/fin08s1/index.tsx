// fin08s1 – original 9:16 Short for fin08 (render: npm run render -- fin08s1-vertical). Offline voices; chunk captions; ends with cta5.
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import own from '../../generated/voices/fin08s1.json';
import {s1} from './script';
import {ShortGigi} from '../fin08/shorts';

export const fin08s1: EpisodeDef = {
  id: 'fin08s1',
  number: 8,
  title: "Nvidia made $115.8B… so why did the stock crash? (Short)",
  voices: own as VoiceManifest,
  captions: 'chunks',
  scenes: [{id: 'short', steps: s1, View: ShortGigi, tail: 0.2}],
};
