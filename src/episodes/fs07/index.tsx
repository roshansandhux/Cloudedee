import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs07.json';
import {s1, s2, s3, s4, s5, s6} from './script';
import {S1, S2, S3, S4, S5, S6} from './scenes';

// Finn Sticks – Financial Nightmares #7 (silent-film style – 1-minute sample)
export const fs07: EpisodeDef = {
  id: 'fs07',
  number: 7,
  title: 'COSIGN.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'One signature', steps: s1, View: S1, tail: 0},
    {id: 'friends', title: 'Best friends', steps: s2, View: S2, tail: 0},
    {id: 'bus', title: 'No car', steps: s3, View: S3, tail: 0},
    {id: 'bank', title: 'Denied', steps: s4, View: S4, tail: 0},
    {id: 'night', title: 'The favor', steps: s5, View: S5, tail: 0},
    {id: 'sign', title: 'Loyalty', steps: s6, View: S6, tail: 0.2},
  ],
};
