// abc01 – "What's in My Alphabet Lunchbox? | A to E Phonics Song"
// Every section of the song is a scene; timing comes from the song (src/episodes/abc01/song.json →
// src/generated/abc01-song.json), not from voice clips. SFX are placed on the beat.
import React from 'react';
import type {EpisodeDef, SceneDef} from '../../engine/episode';
import {beat, music, sfx, type SfxName, type Step, type VoiceManifest} from '../../engine/timeline';
import timing from '../../generated/abc01-song.json';
import song from './song.json';
import {SectionView} from './scenes';

const SPB = 60 / timing.bpm; // seconds per beat
type Sec = (typeof timing.sections)[number];

const fx = (name: SfxName, atBeat: number, vol = 0.6): Step => sfx(name, {offset: atBeat * SPB, vol});
const wiggles = (sec: Sec) => sec.lines.flatMap((l) => l.words.filter((w) => w.wiggle).map((w) => fx('rattle', w.beat, 0.45)));

function sfxFor(sec: Sec): Step[] {
  const firstTwo = (li: number) => sec.lines[li].words.slice(0, 2).map((w) => w.beat);
  switch (sec.type) {
    case 'intro':
      return [...Array.from({length: 12}, (_, i) => fx('pop', i + 1, 0.4)), fx('boing', 13.5, 0.4), fx('sparkle', 16, 0.5)];
    case 'chorus':
      return firstTwo(0).flatMap((b) => [fx('tap', b, 0.8), fx('rattle', b, 0.3)]);
    case 'hint':
      return [fx('lidOpen', 0, 0.5), ...wiggles(sec), fx('whoosh', 3.8, 0.4)];
    case 'reveal':
      return [fx('lidOpen', 0, 0.6), fx('sparkle', 0.4, 0.5), fx('boing', 0.5, 0.45), fx('pop', 2, 0.6), fx('pop', 3, 0.6), ...wiggles(sec)];
    case 'tag':
      return [fx('boing', 0, 0.45), fx('pop', 2, 0.5), fx('click', 3.9, 0.6), fx('rattle', 4, 0.4)];
    case 'dance':
      return [fx('whoosh', 0, 0.4)];
    case 'round':
      return [0, 1, 2, 3, 4].flatMap((k) => [fx('lidOpen', k * 8, 0.4), fx('ding', k * 8 + 6, 0.45), fx('sparkle', k * 8 + 6, 0.4), fx('rattle', k * 8 + 6, 0.35)]).concat(wiggles(sec));
    case 'outro':
      return [...firstTwo(0).map((b) => fx('tap', b, 0.8)), ...sec.lines[1].words.slice(0, 5).map((w) => fx('pop', w.beat + 0.9, 0.5)), fx('click', 15.2, 0.6), fx('sparkle', 16, 0.5)];
    default:
      return [];
  }
}

const titles = Object.fromEntries(song.sections.map((s) => [s.id, (s as {title?: string}).title]));

const scenes: SceneDef[] = timing.sections.map((sec, i) => {
  const View: React.FC = () => <SectionView id={sec.id} />;
  View.displayName = `Section-${sec.id}`;
  return {
    id: sec.id,
    title: titles[sec.id],
    steps: [...(i === 0 ? [music('lunchbox', {vol: 0.9})] : []), ...sfxFor(sec), beat('main', sec.bars * 4 * SPB)],
    View,
    tail: 0,
  };
});

export const abc01: EpisodeDef = {
  id: 'abc01',
  number: 1,
  title: "What's in My Alphabet Lunchbox? | A to E Phonics Song",
  voices: {} as VoiceManifest,
  scenes,
};
