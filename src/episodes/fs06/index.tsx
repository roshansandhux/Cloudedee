import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs06.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9, s10} from './script';
import {S1, S2, S3, S4, S5} from './scenesA';
import {S6, S7, S8, S9, S10} from './scenesB';

// Finn Sticks – Financial Nightmares #6
export const fs06: EpisodeDef = {
  id: 'fs06',
  number: 6,
  title: 'GIFTS.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'The $3,412 morning', steps: s1, View: S1, tail: 0.2},
    {id: 'list', title: '11 days to Christmas', steps: s2, View: S2, tail: 0.1},
    {id: 'counter', title: 'The wrapping counter', steps: s3, View: S3, tail: 0.1},
    {id: 'upgrade', title: 'Pay in 4', steps: s4, View: S4, tail: 0.1},
    {id: 'ribbons', title: 'Tied up', steps: s5, View: S5, tail: 0.2},
    {id: 'morning', title: 'Christmas morning', steps: s6, View: S6, tail: 0.2},
    {id: 'twist', title: '"Same as you, sweetheart."', steps: s7, View: S7, tail: 0.2},
    {id: 'rule', title: 'The new rule', steps: s8, View: S8, tail: 0.2},
    {id: 'coupon', title: 'The coupon', steps: s9, View: S9, tail: 0.2},
    {id: 'next', title: 'Next December', steps: s10, View: S10, tail: 0.3},
  ],
};
