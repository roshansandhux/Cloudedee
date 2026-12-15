import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs01.json';
import {s1, s2, s3, s4, s5, s6, s7, s8} from './script';
import {S1, S2, S3, S4} from './scenesA';
import {S5, S6, S7, S8} from './scenesB';

// Finn Sticks – Financial Nightmares #1
export const fs01: EpisodeDef = {
  id: 'fs01',
  number: 1,
  title: 'DEBT.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'monster', title: 'The monster', steps: s1, View: S1, tail: 0.2},
    {id: 'invitation', title: 'The invitation', steps: s2, View: S2, tail: 0.2},
    {id: 'one-more', title: 'Just one more', steps: s3, View: S3, tail: 0.2},
    {id: 'night', title: 'It grows at night', steps: s4, View: S4, tail: 0.3},
    {id: 'prison', title: 'The prison', steps: s5, View: S5, tail: 0.3},
    {id: 'future', title: 'The stolen future', steps: s6, View: S6, tail: 0.2},
    {id: 'starve', title: 'Starve the monster', steps: s7, View: S7, tail: 0.3},
    {id: 'temptation', title: 'The final temptation', steps: s8, View: S8, tail: 0.2},
  ],
};
