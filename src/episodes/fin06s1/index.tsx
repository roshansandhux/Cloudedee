// fin06s1 – original 9:16 Short for fin06 (render: npm run render -- fin06s1-vertical). Chunk captions; ends with Finn's CTA (cta3).
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import own from '../../generated/voices/fin06s1.json';
import shared from '../../generated/voices/finshorts.json';
import {s1} from './script';
import {ShortFake} from '../fin06/shorts';

export const fin06s1: EpisodeDef = {
  id: 'fin06s1',
  number: 6,
  title: "Is that deal fake? (Short)",
  voices: {...(shared as VoiceManifest), ...(own as VoiceManifest)},
  captions: 'chunks',
  scenes: [{id: 'short', steps: s1, View: ShortFake, tail: 0.2}],
};
