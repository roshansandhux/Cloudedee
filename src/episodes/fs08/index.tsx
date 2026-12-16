import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs08.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9} from './script';
import {S1, S2, S3, S4, S5} from './scenes';
import {S6, S7, S8, S9} from './scenes2';

// Finn Sticks – Financial Nightmares #8 (silent-film style: only Shadow speaks)
export const fs08: EpisodeDef = {
  id: 'fs08',
  number: 8,
  title: 'BET.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'Everything in the air', steps: s1, View: S1, tail: 0},
    {id: 'free', title: 'Fifty free dollars', steps: s2, View: S2, tail: 0},
    {id: 'streak', title: 'The streak', steps: s3, View: S3, tail: 0},
    {id: 'back', title: 'Win it back', steps: s4, View: S4, tail: 0},
    {id: 'big', title: 'One big one', steps: s5, View: S5, tail: 0},
    {id: 'jay', title: 'Nobody posts their losses', steps: s6, View: S6, tail: 0},
    {id: 'out', title: 'Getting out', steps: s7, View: S7, tail: 0},
    {id: 'more', title: 'One more', steps: s8, View: S8, tail: 0},
    {id: 'end', title: 'Just the game', steps: s9, View: S9, tail: 0.3},
  ],
};
