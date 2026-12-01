// fin08 – "Nvidia Just Lost 25% — What's REALLY Going On?" in the StickStory documentary style (Finnomics channel, Finn hosts).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, Captions, END, LINES, T, T2} from './kit';
import {ColdOpen, CrashScene, Intro, ShipScene, TitleCard, WhatScene} from './scenesA';
import {HearingScene, MapScene, OutroScene, RecapScene, RuthScene, ScaleScene, StormScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['cold', 0, T2('f804') + 0.05, ColdOpen, 'cut', 'zoom'],
  ['title', T2('f804') + 0.05, T('f805') - L, TitleCard, 'zoom', 'whip'],
  ['intro', T('f805') - L, T('f809') - L, Intro, 'whip', 'whip'],
  ['what', T('f809') - L, T('f813') - L, WhatScene, 'whip', 'whip', -1],
  ['crash', T('f813') - L, T('f819') - L, CrashScene, 'whip', 'zoom'],
  ['ship', T('f819') - L, T('f825') - L, ShipScene, 'zoom', 'whip'],
  ['map', T('f825') - L, T('f830') - L, MapScene, 'whip', 'whip', -1],
  ['hearing', T('f830') - L, T('f836') - L, HearingScene, 'whip', 'zoom'],
  ['storm', T('f836') - L, T('s801') - L, StormScene, 'zoom', 'whip'],
  ['scale', T('s801') - L, T('f845') - L, ScaleScene, 'whip', 'whip', -1],
  ['ruth', T('f845') - L, T('f847') - L, RuthScene, 'whip', 'zoom'],
  ['recap', T('f847') - L, T('t807') - L, RecapScene, 'zoom', 'whip'],
  ['outro', T('t807') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin08Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Captions lines={LINES} />
    <Badge x={1730} y={24} />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin08-nvidia/mix.wav')} />
  </AbsoluteFill>;
};
