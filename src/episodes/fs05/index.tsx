import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs05.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9} from './script';
import {S1, S2, S3, S4, S5} from './scenesA';
import {S6, S7, S8, S9} from './scenesB';

// Finn Sticks – Financial Nightmares #5
export const fs05: EpisodeDef = {
  id: 'fs05',
  number: 5,
  title: 'SCAM.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'hook', title: 'Transfer complete', steps: s1, View: S1, tail: 0.2},
    {id: 'call', title: '2:38 PM – The call', steps: s2, View: S2, tail: 0.1},
    {id: 'urgency', title: '2:40 – Urgency', steps: s3, View: S3, tail: 0.1},
    {id: 'code', title: '2:42 – The code', steps: s4, View: S4, tail: 0.1},
    {id: 'safe', title: '2:44 – The safe account', steps: s5, View: S5, tail: 0.1},
    {id: 'silence', title: 'The silence', steps: s6, View: S6, tail: 0.2},
    {id: 'fight', title: 'Fight back', steps: s7, View: S7, tail: 0.2},
    {id: 'twist', title: '"We\'re not finished."', steps: s8, View: S8, tail: 0.2},
    {id: 'warning', title: 'The warning', steps: s9, View: S9, tail: 0.3},
  ],
};
