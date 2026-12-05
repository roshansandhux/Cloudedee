import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/sci01.json';
import {s1, s2, s3, s4, s5, s6, s7} from './script';
import {S1, S2, S3, S4, S5, S6, S7} from './scenes';

export const sci01: EpisodeDef = {
  id: 'sci01',
  number: 1,
  title: 'Why Can a Huge Ship Float?',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'cold-open', title: 'The clay sinks, the ship floats', steps: s1, View: S1, tail: 0.2},
    {id: 'smaller', title: 'Make it smaller!', steps: s2, View: S2},
    {id: 'shape', title: 'A different shape', steps: s3, View: S3, tail: 0.1},
    {id: 'floats', title: 'It floats!', steps: s4, View: S4, tail: 0},
    {id: 'science', title: 'Science View: why it floats', steps: s5, View: S5},
    {id: 'passengers', title: 'Passengers', steps: s6, View: S6},
    {id: 'bus', title: 'Taking the bus', steps: s7, View: S7, tail: 0.3},
  ],
};
