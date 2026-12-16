import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fs10.json';
import {s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14} from './script';
import {S1, S2, S3, S4, S5} from './scenes';
import {S6, S7, S8, S9} from './scenes2';
import {S10, S11, S12, S13, S14} from './scenes3';

// Finn Sticks – Financial Nightmares #10 (owner's script: Finn narrates, only Shadow's lines get words on screen)
export const fs10: EpisodeDef = {
  id: 'fs10',
  number: 10,
  title: 'DOPAMINE.',
  voices: voices as VoiceManifest,
  scenes: [
    {id: 'package', title: 'I Spent $3,847', steps: s1, View: S1, tail: 0},
    {id: 'earlier', title: 'Three Months Earlier', steps: s2, View: S2, tail: 0},
    {id: 'tuesday', title: 'A Terrible Tuesday', steps: s3, View: S3, tail: 0},
    {id: 'first', title: 'The First Purchase', steps: s4, View: S4, tail: 0},
    {id: 'best', title: 'The Best Part of Shopping', steps: s5, View: S5, tail: 0},
    {id: 'more', title: 'Just One More', steps: s6, View: S6, tail: 0},
    {id: 'brain', title: 'What Happens Inside Your Brain', steps: s7, View: S7, tail: 0},
    {id: 'internet', title: 'The Internet Knows You', steps: s8, View: S8, tail: 0},
    {id: 'numbers', title: 'Where Did My Money Go?', steps: s9, View: S9, tail: 0},
    {id: 'monster', title: 'The Monster I Created', steps: s10, View: S10, tail: 0},
    {id: 'loop', title: 'Breaking the Loop', steps: s11, View: S11, tail: 0},
    {id: 'climb', title: 'Climbing Back', steps: s12, View: S12, tail: 0},
    {id: 'again', title: 'Another Terrible Tuesday', steps: s13, View: S13, tail: 0},
    {id: 'end', title: 'What Are You Really Buying?', steps: s14, View: S14, tail: 0.3},
  ],
};
