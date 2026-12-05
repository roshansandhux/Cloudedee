import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/ep02.json';
import {s1, s2, s3, s4, s5} from './script';
import {S1, S2, S3, S4, S5} from './scenes';

export const ep02: EpisodeDef = {
  id: 'ep02',
  number: 2,
  title: 'The Night Shift',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'cold-open', title: 'Cold open: the food truck', steps: s1, View: S1, tail: 0.2},
    {id: 'vanishing', title: 'The vanishing pizza', steps: s2, View: S2},
    {id: 'stakeout', title: 'The stakeout', steps: s3, View: S3},
    {id: 'chase', title: 'Chase by the lake', steps: s4, View: S4},
    {id: 'sunrise', title: 'Meet Bandit', steps: s5, View: S5, tail: 0.3},
  ],
};
