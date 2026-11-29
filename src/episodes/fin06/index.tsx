// fin06 – "Why Americans Spent $13.1 Billion on Black Friday" – Finnomics (neon look, chunk captions, Finn = owner's cloned voice)
import React from 'react';
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fin06.json';
import * as S from './script';

const Todo: React.FC = () => null;
export const fin06: EpisodeDef = {
  id: 'fin06',
  number: 6,
  title: 'Why Americans Spent $13.1 Billion on Black Friday',
  voices: voices as VoiceManifest,
  captions: 'chunks',
  scenes: [
    {id: 'cold', title: 'Camping for… detergent?', steps: S.sCold, View: Todo, tail: 0.2},
    {id: 'intro', title: 'Black Friday mode', steps: S.sIntro, View: Todo},
    {id: 'name', title: 'Why is it called Black Friday?', steps: S.sName, View: Todo},
    {id: 'record', title: '$13.1 billion in one day', steps: S.sRecord, View: Todo},
    {id: 'detergent', title: 'Why people stock up on detergent', steps: S.sDetergent, View: Todo},
    {id: 'fake', title: 'Trick #1: the fake "was" price', steps: S.sFake, View: Todo},
    {id: 'tick', title: 'Trick #2: fake urgency', steps: S.sTick, View: Todo},
    {id: 'threshold', title: 'Trick #3: spend more to "save"', steps: S.sThreshold, View: Todo},
    {id: 'unit', title: 'The unit-price test', steps: S.sUnit, View: Todo},
    {id: 'track', title: 'Track the real price', steps: S.sTrack, View: Todo},
    {id: 'bnpl', title: 'Buy now, pay later & credit cards', steps: S.sBnpl, View: Todo},
    {id: 'saved', title: 'The "you saved" illusion', steps: S.sSaved, View: Todo},
    {id: 'recap', title: 'Your Cyber Monday checklist', steps: S.sRecap, View: Todo},
    {id: 'outro', title: "Tyler's best deal", steps: S.sOutro, View: Todo, tail: 0.3},
  ],
};
