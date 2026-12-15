import type {RemixDef} from '../engine/RemixShort';
import type {VoiceManifest} from '../engine/timeline';
import voices from '../generated/voices/fs01s.json';

// DEBT. – vertical Short (≈ 1:40). Every narration line talks to the viewer ("you"); pictures = DEBT film windows.
export const fs01s: RemixDef = {
  id: 'fs01-short1',
  episode: 'fs01',
  voices: voices as VoiceManifest,
  parts: [
    // hook: 3 AM bedroom, the monster rises behind Finn
    {from: 3.0, to: 13.6, music: 'nightRain', musicVol: 0.5, narr: [{id: 'h01', at: 0.3}, {id: 'h02', at: 4.9}]},
    {from: 16.8, to: 23.2, keep: ['s01', 's02']},
    // the letter + Shadow in the card's reflection
    {from: 28.8, to: 42.0, music: 'warmPiano', musicVol: 0.4, narr: [{id: 'h03', at: 0.15}], keep: ['f01', 's03', 's04']},
    // "it's only fifty dollars"
    {from: 61.5, to: 70.5, music: 'shopping', musicVol: 0.4, keep: ['f02', 's05', 'f03', 's06']},
    // the statement
    {from: 74.7, to: 86.0, music: 'interest', musicVol: 0.45, narr: [{id: 'h04', at: 0.5}], keep: ['s08']},
    // interest never sleeps
    {from: 93.0, to: 106.3, narr: [{id: 'h05', at: 0.3}]},
    {from: 120.8, to: 128.6, keep: ['f05', 's09']},
    // corridor of stolen dreams
    {from: 170.5, to: 183.0, music: 'prison', musicVol: 0.45, narr: [{id: 'h06', at: 0.3}], keep: ['f07', 's12']},
    {from: 215.4, to: 222.4, keep: ['s13', 'f08']},
    // the plan
    {from: 225.8, to: 235.0, music: 'rising', musicVol: 0.45, narr: [{id: 'h07', at: 0.3}]},
    {from: 249.6, to: 253.8, keep: ['s14', 'f09']},
    // the question + end card
    {from: 272.8, to: 280.4, music: 'dawn', musicVol: 0.45, narr: [{id: 'h08', at: 0.2}]},
    {from: 293.4, to: 298.4, sfx: false},
  ],
};
