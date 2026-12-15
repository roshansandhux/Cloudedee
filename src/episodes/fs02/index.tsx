import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs02.json';
import {s1, s2, s3, s4, s5, s6, s7, s8} from './script';
import {S1, S2, S3, S4} from './scenesA';
import {S5, S6, S7, S8} from './scenesB';

// Finn Sticks – Financial Nightmares #2
export const fs02: EpisodeDef = {
  id: 'fs02',
  number: 2,
  title: 'PANIC.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'red-screen', title: 'The red screen', steps: s1, View: S1, tail: 0.2},
    {id: 'planting', title: 'Planting the forest', steps: s2, View: S2, tail: 0.2},
    {id: 'headlines', title: 'The headlines', steps: s3, View: S3, tail: 0.2},
    {id: 'storm', title: 'The storm', steps: s4, View: S4, tail: 0.2},
    {id: 'button', title: 'The button', steps: s5, View: S5, tail: 0.3},
    {id: 'waiting', title: 'The waiting room', steps: s6, View: S6, tail: 0.3},
    {id: 'plan', title: 'A plan before the storm', steps: s7, View: S7, tail: 0.3},
    {id: 'next-storm', title: 'The next storm', steps: s8, View: S8, tail: 0.2},
  ],
};
