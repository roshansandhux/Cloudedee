// fin07 – "The Fed Is RAISING Rates in December — Here's What It Costs YOU" – Finnomics (neon look, chunk captions,
// Finn = offline Kokoro am_michael voice, self-made background music).
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fin07.json';
import * as S from './script';
import {CardScene, CarScene, ColdOpen, DateScene, FedScene, HomeScene, Intro, ListScene, Outro, Recap, SaveScene, TrainScene} from './scenes';

export const fin07: EpisodeDef = {
  id: 'fin07',
  number: 7,
  title: "The Fed Is RAISING Rates in December — Here's What It Costs YOU",
  voices: voices as VoiceManifest,
  captions: 'chunks',
  scenes: [
    {id: 'cold', title: 'Holiday shopping… and a rate hike', steps: S.sCold, View: ColdOpen, tail: 0.2},
    {id: 'intro', title: 'Holiday mode', steps: S.sIntro, View: Intro},
    {id: 'fed', title: 'What is the Fed?', steps: S.sFed, View: FedScene},
    {id: 'date', title: 'December 9: what is expected', steps: S.sDate, View: DateScene},
    {id: 'train', title: 'How a hike reaches your wallet', steps: S.sTrain, View: TrainScene},
    {id: 'card', title: 'Credit cards: the real maths', steps: S.sCard, View: CardScene},
    {id: 'home', title: 'Mortgages: fixed vs adjustable', steps: S.sHome, View: HomeScene},
    {id: 'car', title: 'Car loans', steps: S.sCar, View: CarScene},
    {id: 'save', title: 'The good news: savers', steps: S.sSave, View: SaveScene},
    {id: 'list', title: 'Your before-Dec-9 checklist', steps: S.sList, View: ListScene},
    {id: 'recap', title: 'Recap', steps: S.sRecap, View: Recap},
    {id: 'outro', title: 'Paid in full', steps: S.sOutro, View: Outro, tail: 0.3},
  ],
};
