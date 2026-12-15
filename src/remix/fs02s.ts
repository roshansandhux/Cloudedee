import type {RemixDef} from '../engine/RemixShort';
import type {VoiceManifest} from '../engine/timeline';
import voices from '../generated/voices/fs02s.json';

// PANIC. – vertical Short (≈ 1:53). Narration talks to the viewer ("you"); pictures = PANIC film windows.
export const fs02s: RemixDef = {
  id: 'fs02-short1',
  episode: 'fs02',
  voices: voices as VoiceManifest,
  parts: [
    // hook: 2 AM, the red screen, Shadow says sell
    {from: 3.0, to: 17.6, music: 'panic', musicVol: 0.35, narr: [{id: 'p01', at: 0.3}], keep: ['s01', 's02']},
    // you did everything right (money tree)
    {from: 47.5, to: 58.0, music: 'warmPiano', musicVol: 0.35, narr: [{id: 'p02', at: 0.3}], keep: ['f02']},
    // the storm, checking 47 times
    {from: 79.0, to: 90.0, music: 'panic', musicVol: 0.4, narr: [{id: 'p03', at: 0.2}, {id: 'p04', at: 5.6}]},
    // the paper boat: Shadow's pitch
    {from: 95.4, to: 109.0, music: 'storm', musicVol: 0.4, sfxVol: 0.7, keep: ['f04', 's06', 's07', 's08']},
    // the button
    {from: 119.8, to: 125.4, keep: ['s10', 'f06'], narr: [{id: 'p05', at: 2.2}]},
    // loss locked in
    {from: 131.0, to: 139.8, music: 'sadPiano', musicVol: 0.4, narr: [{id: 'p06', at: 0.3}]},
    // the waiting room
    {from: 145.8, to: 151.4, music: 'waitRoom', musicVol: 0.4, keep: ['f07', 's12']},
    {from: 152.0, to: 161.2, narr: [{id: 'p07', at: 0.2}]},
    {from: 165.6, to: 172.3, keep: ['f08', 's14']},
    // the storm plan
    {from: 188.3, to: 199.0, music: 'steady', musicVol: 0.4, narr: [{id: 'p08', at: 0.3}]},
    // next storm: "Sell." – "No."
    {from: 212.4, to: 216.4, music: 'storm', musicVol: 0.4, sfxVol: 0.7, keep: ['s16', 'f11']},
    // the question + Shadow in the pond
    {from: 218.5, to: 228.4, music: 'dawn', musicVol: 0.4, narr: [{id: 'p09', at: 0.2}], keep: ['s17']},
    {from: 231.0, to: 235.0, sfx: false},
  ],
};
