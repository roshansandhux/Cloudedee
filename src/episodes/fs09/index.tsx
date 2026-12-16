import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs09.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9} from './script';
import {S1, S2, S3, S4, S5} from './scenes';
import {S6, S7, S8, S9} from './scenes2';

// Finn Sticks – Financial Nightmares #9 (silent-film style: only Shadow speaks)
export const fs09: EpisodeDef = {
  id: 'fs09',
  number: 9,
  title: 'GURU.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'The live stream', steps: s1, View: S1, tail: 0},
    {id: 'ad', title: 'The ad', steps: s2, View: S2, tail: 0},
    {id: 'invest', title: 'Invest in yourself', steps: s3, View: S3, tail: 0},
    {id: 'mindset', title: "It's your mindset", steps: s4, View: S4, tail: 0},
    {id: 'circle', title: 'The inner circle', steps: s5, View: S5, tail: 0},
    {id: 'car', title: 'The rented car', steps: s6, View: S6, tail: 0},
    {id: 'me', title: 'Now you be me', steps: s7, View: S7, tail: 0},
    {id: 'out', title: 'Climbing out', steps: s8, View: S8, tail: 0},
    {id: 'end', title: 'Free', steps: s9, View: S9, tail: 0.3},
  ],
};
