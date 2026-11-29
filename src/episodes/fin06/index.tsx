// fin06 – "Why Americans Spent $13.1 Billion on Black Friday" – Finnomics (neon look, chunk captions, Finn = owner's cloned voice)
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fin06.json';
import * as S from './script';
import {ColdOpen, DetergentScene, FakePrice, Intro, NameScene, Record, TickScene} from './scenesA';
import {Bnpl, Outro, Recap, Saved, Threshold, Track, Unit} from './scenesB';

export const fin06: EpisodeDef = {
  id: 'fin06',
  number: 6,
  title: 'Why Americans Spent $13.1 Billion on Black Friday',
  voices: voices as VoiceManifest,
  captions: 'chunks',
  scenes: [
    {id: 'cold', title: 'Camping for… detergent?', steps: S.sCold, View: ColdOpen, tail: 0.2},
    {id: 'intro', title: 'Black Friday mode', steps: S.sIntro, View: Intro},
    {id: 'name', title: 'Why is it called Black Friday?', steps: S.sName, View: NameScene},
    {id: 'record', title: '$13.1 billion in one day', steps: S.sRecord, View: Record},
    {id: 'detergent', title: 'Why people stock up on detergent', steps: S.sDetergent, View: DetergentScene},
    {id: 'fake', title: 'Trick #1: the fake "was" price', steps: S.sFake, View: FakePrice},
    {id: 'tick', title: 'Trick #2: fake urgency', steps: S.sTick, View: TickScene},
    {id: 'threshold', title: 'Trick #3: spend more to "save"', steps: S.sThreshold, View: Threshold},
    {id: 'unit', title: 'The unit-price test', steps: S.sUnit, View: Unit},
    {id: 'track', title: 'Track the real price', steps: S.sTrack, View: Track},
    {id: 'bnpl', title: 'Buy now, pay later & credit cards', steps: S.sBnpl, View: Bnpl},
    {id: 'saved', title: 'The "you saved" illusion', steps: S.sSaved, View: Saved},
    {id: 'recap', title: 'Your Cyber Monday checklist', steps: S.sRecap, View: Recap},
    {id: 'outro', title: "Tyler's best deal", steps: S.sOutro, View: Outro, tail: 0.3},
  ],
};
