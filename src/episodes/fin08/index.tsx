// fin08 – "Nvidia Just Lost 25% — What's REALLY Going On?" – Finnomics (neon look, chunk captions, offline voices, Finn = boy voice).
import type {EpisodeDef} from '../../engine/episode';
import type {VoiceManifest} from '../../engine/timeline';
import voices from '../../generated/voices/fin08.json';
import * as S from './script';
import {ChessScene, ColdOpen, CrashScene, HearingScene, Intro, Outro, Recap, RuthScene, ShipScene, ShowScene, WeatherScene, WhatScene} from './scenes';

export const fin08: EpisodeDef = {
  id: 'fin08',
  number: 8,
  title: "Nvidia Just Lost 25% — What's REALLY Going On?",
  voices: voices as VoiceManifest,
  captions: 'chunks',
  scenes: [
    {id: 'cold', title: 'Bought at the very top', steps: S.sCold, View: ColdOpen, tail: 0.2},
    {id: 'intro', title: 'GPU mode', steps: S.sIntro, View: Intro},
    {id: 'what', title: 'What does Nvidia do?', steps: S.sWhat, View: WhatScene},
    {id: 'crash', title: 'The crash in numbers', steps: S.sCrash, View: CrashScene},
    {id: 'ship', title: 'The leadership crisis', steps: S.sShip, View: ShipScene},
    {id: 'chess', title: 'Why Congress cares', steps: S.sChess, View: ChessScene},
    {id: 'hearing', title: "Thursday's Senate hearing: what to watch", steps: S.sHearing, View: HearingScene},
    {id: 'weather', title: 'Not just the drama', steps: S.sWeather, View: WeatherScene},
    {id: 'show', title: 'Bargain or warning sign?', steps: S.sShow, View: ShowScene},
    {id: 'ruth', title: "Grandma Ruth's rules for scary headlines", steps: S.sRuth, View: RuthScene},
    {id: 'recap', title: 'Recap', steps: S.sRecap, View: Recap},
    {id: 'outro', title: 'No panic, no loans', steps: S.sOutro, View: Outro, tail: 0.3},
  ],
};
