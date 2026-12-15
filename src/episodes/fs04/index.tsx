import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs04.json';
import {s1, s2, s3, s4, s5, s6, s7, s8} from './script';
import {S1, S2, S3, S4} from './scenesA';
import {S5, S6, S7, S8} from './scenesB';

// Finn Sticks – Financial Nightmares #4
export const fs04: EpisodeDef = {
  id: 'fs04',
  number: 4,
  title: 'FREEDOM.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'The meeting', steps: s1, View: S1, tail: 0.2},
    {id: 'cage', title: 'The cage', steps: s2, View: S2, tail: 0.2},
    {id: 'number', title: 'The number', steps: s3, View: S3, tail: 0.2},
    {id: 'forge', title: 'Forging the key', steps: s4, View: S4, tail: 0.1},
    {id: 'email', title: 'The email', steps: s5, View: S5, tail: 0.3},
    {id: 'door', title: 'The door', steps: s6, View: S6, tail: 0.2},
    {id: 'book', title: "Finn's book", steps: s7, View: S7, tail: 0.2},
    {id: 'hill', title: 'The last chain', steps: s8, View: S8, tail: 0.3},
  ],
};
