import type {RemixDef} from '../engine/RemixShort';
import type {VoiceManifest} from '../engine/timeline';

// COSIGN. – vertical Short (≈ 2:00), SILENT-FILM style like the film: no narrator, only Shadow speaks.
// The "you" hook is on-screen text (texts), the film's own white lines and red Shadow words stay.
export const fs07s: RemixDef = {
  id: 'fs07-short1',
  episode: 'fs07',
  voices: {} as VoiceManifest,
  parts: [
    // hook: the contract, the claws, "sign it." → card "One signature. Two names. One debt."
    {from: 0.9, to: 14.1, music: 'unease', musicVol: 0.5, keep: ['s01', 's02'], texts: [
      {text: 'Your best friend asks you to sign for his car.', at: 0, dur: 3.9},
      {text: "It's just a signature… right?", at: 4.1, dur: 4.4},
    ]},
    // best friends since nine
    {from: 22.1, to: 28.3, music: 'friends', musicVol: 0.5},
    // the bank says no
    {from: 37.3, to: 43.1, music: null},
    // the night chat + Shadow
    {from: 43.7, to: 48.9, music: 'unease', musicVol: 0.4},
    {from: 51.3, to: 61.3, keep: ['s03', 's04']},
    // signs, hug
    {from: 61.3, to: 66.9, music: 'friends', musicVol: 0.5},
    // "good." in the glass → the letter
    {from: 70.1, to: 74.2, music: 'unease', musicVol: 0.45, keep: ['s05']},
    {from: 76.8, to: 81.6},
    // he pays
    {from: 88.8, to: 95.9, keep: ['s06'], texts: [{text: 'If he stops paying… the bank comes for YOU.', at: 0.1, dur: 3.3}]},
    // the jar drains, the score falls
    {from: 95.9, to: 101.3, music: 'sadPiano', musicVol: 0.4, keep: ['s07']},
    {from: 109.0, to: 115.0, keep: ['s09']},
    // his own application denied
    {from: 117.0, to: 121.8, music: null},
    // the diner window
    {from: 124.8, to: 134.7, music: 'nightRain', musicVol: 0.45, keep: ['s10']},
    {from: 137.9, to: 142.5, music: null},
    // "We sell the car. Today."
    {from: 150.3, to: 157.5, music: 'sadPiano', musicVol: 0.35, keep: ['s11']},
    // DAY 1: sold, score back
    {from: 161.2, to: 164.0, music: 'dayOne', musicVol: 0.5},
    {from: 169.6, to: 172.6},
    // final fight: "real friends sign." – "No."
    {from: 175.8, to: 187.3, music: 'unease', musicVol: 0.45, keep: ['s12']},
    // rooftop line + title "Would YOU sign?"
    {from: 191.7, to: 200.7, music: 'friends', musicVol: 0.55},
  ],
};
