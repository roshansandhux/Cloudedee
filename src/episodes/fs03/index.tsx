import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs03.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9} from './script';
import {S1, S2, S3, S4, S5} from './scenesA';
import {S6, S7, S8, S9} from './scenesB';

// Finn Sticks – Financial Nightmares #3
export const fs03: EpisodeDef = {
  id: 'fs03',
  number: 3,
  title: 'CRYPTO.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'bottom', title: 'The bottom', steps: s1, View: S1, tail: 0.2},
    {id: 'grind', title: 'The grind', steps: s2, View: S2, tail: 0.2},
    {id: 'noise', title: 'The noise', steps: s3, View: S3, tail: 0.2},
    {id: 'promise', title: 'The promise', steps: s4, View: S4, tail: 0.2},
    {id: 'high', title: 'The high', steps: s5, View: S5, tail: 0},
    {id: 'fall', title: 'The fall', steps: s6, View: S6, tail: 0.3},
    {id: 'choice', title: 'The choice', steps: s7, View: S7, tail: 0.3},
    {id: 'day-one', title: 'Day 1', steps: s8, View: S8, tail: 0.2},
    {id: 'escape', title: 'The escape', steps: s9, View: S9, tail: 0.3},
  ],
};
