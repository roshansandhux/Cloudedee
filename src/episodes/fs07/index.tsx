import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs07.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15} from './script';
import {S1, S2, S3, S4, S5, S6} from './scenes';
import {S7, S8, S9, S10, S11, S12, S13, S14, S15} from './scenes2';

// Finn Sticks – Financial Nightmares #7 (silent-film style: only Shadow speaks)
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
    {id: 'sign', title: 'Loyalty', steps: s6, View: S6, tail: 0},
    {id: 'month3', title: 'No answer', steps: s7, View: S7, tail: 0},
    {id: 'slide', title: 'Month after month', steps: s8, View: S8, tail: 0},
    {id: 'denied', title: 'My turn to hear no', steps: s9, View: S9, tail: 0},
    {id: 'window', title: 'The window', steps: s10, View: S10, tail: 0},
    {id: 'empty', title: 'Not for his whole life', steps: s11, View: S11, tail: 0},
    {id: 'table', title: 'We sell the car', steps: s12, View: S12, tail: 0},
    {id: 'day1', title: 'Day 1', steps: s13, View: S13, tail: 0},
    {id: 'fight', title: 'Real friends', steps: s14, View: S14, tail: 0},
    {id: 'end', title: 'Help with your hands', steps: s15, View: S15, tail: 0.3},
  ],
};
