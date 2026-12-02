// fin13 – "Who Really Pays for Tariffs?" – PaperBillions/StickStory documentary format (opens on the thumbnail scene, Finn narrates,
// in-scene labels, NO captions), smooth audio-driven lip-sync. Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {HistoryScene, Intro, JourneyScene, OpenScene, WasherScene, WhatScene} from './scenesA';
import {CourtScene, OutroScene, ReceiptScene, WaveScene, WhyScene, YouScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['open', 0, T('f404') - L, OpenScene, 'cut', 'zoom'],
  ['intro', T('f404') - L, T('f406') - L, Intro, 'zoom', 'whip'],
  ['what', T('f406') - L, T('f410') - L, WhatScene, 'whip', 'whip', -1],
  ['journey', T('f410') - L, T('f416') - L, JourneyScene, 'whip', 'zoom'],
  ['washer', T('f416') - L, T('f421') - L, WasherScene, 'zoom', 'whip'],
  ['history', T('f421') - L, T('f426') - L, HistoryScene, 'whip', 'whip', -1],
  ['wave', T('f426') - L, T('f431') - L, WaveScene, 'whip', 'zoom'],
  ['receipt', T('f431') - L, T('f435') - L, ReceiptScene, 'zoom', 'whip'],
  ['court', T('f435') - L, T('f440') - L, CourtScene, 'whip', 'whip', -1],
  ['why', T('f440') - L, T('f446') - L, WhyScene, 'whip', 'zoom'],
  ['you', T('f446') - L, T('t415') - L, YouScene, 'zoom', 'whip'],
  ['outro', T('t415') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin13Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin13-tariffs/mix.wav')} />
  </AbsoluteFill>;
};
