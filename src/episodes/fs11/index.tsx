import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs11.json';
import {s1, s2, s3, s4, s5, s6, s7, s8} from './script';
import {S1, S2, S3, S4} from './scenes';
import {S5, S6, S7, S8} from './scenes2';

// Finn Sticks – Financial Nightmares #11 (silent-film style: only Shadow speaks)
export const fs11: EpisodeDef = {
  id: 'fs11',
  number: 11,
  title: 'DAY 1.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'The voicemail', steps: s1, View: S1, tail: 0},
    {id: 'payday', title: 'Payday', steps: s2, View: S2, tail: 0},
    {id: 'small', title: 'Too small', steps: s3, View: S3, tail: 0},
    {id: 'paydays', title: 'The paydays', steps: s4, View: S4, tail: 0},
    {id: 'doubt', title: 'The doubt', steps: s5, View: S5, tail: 0},
    {id: 'five', title: "Five o'clock", steps: s6, View: S6, tail: 0},
    {id: 'garage', title: 'The garage', steps: s7, View: S7, tail: 0},
    {id: 'again', title: 'Day 1 again', steps: s8, View: S8, tail: 0.3},
  ],
};
