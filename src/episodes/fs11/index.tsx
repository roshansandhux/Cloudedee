import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs11.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9} from './script';
import {S1, S2, S3, S4} from './scenes';
import {S5, S6, S7, S8, S9} from './scenes2';

// Finn Sticks – Financial Nightmares #11 (silent-film style: only Shadow speaks)
export const fs11: EpisodeDef = {
  id: 'fs11',
  number: 11,
  title: 'DAY 1.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'Highway 9', steps: s1, View: S1, tail: 0},
    {id: 'zero', title: 'The zero', steps: s2, View: S2, tail: 0},
    {id: 'marco', title: "Marco's envelope", steps: s3, View: S3, tail: 0},
    {id: 'fight', title: 'The fight', steps: s4, View: S4, tail: 0},
    {id: 'fall', title: 'The fall', steps: s5, View: S5, tail: 0},
    {id: 'misses', title: 'Everyone misses one', steps: s6, View: S6, tail: 0},
    {id: 'paydays', title: '26 paydays', steps: s7, View: S7, tail: 0},
    {id: 'snow', title: 'Back to the snow', steps: s8, View: S8, tail: 0},
    {id: 'again', title: 'Day 1 again', steps: s9, View: S9, tail: 0.3},
  ],
};
