// fin12 – "Why 1 in 6 NFL Players Go Bankrupt After Making Millions" – PaperBillions format (opens on the thumbnail scene, Finn narrates,
// in-scene labels, NO captions), StickStory engine, smooth audio-driven lip-sync. Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {ClockScene, Intro, LifestyleScene, MythScene, OpenScene, PaycheckScene} from './scenesA';
import {BrainScene, CousinScene, OutroScene, RightScene, SureScene, YouScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['open', 0, T('f305') - L, OpenScene, 'cut', 'zoom'],
  ['intro', T('f305') - L, T('f307') - L, Intro, 'zoom', 'whip'],
  ['myth', T('f307') - L, T('f313') - L, MythScene, 'whip', 'whip', -1],
  ['paycheck', T('f313') - L, T('f318') - L, PaycheckScene, 'whip', 'zoom'],
  ['clock', T('f318') - L, T('f322') - L, ClockScene, 'zoom', 'whip'],
  ['lifestyle', T('f322') - L, T('f325') - L, LifestyleScene, 'whip', 'whip', -1],
  ['cousins', T('f325') - L, T('p302') - L, CousinScene, 'whip', 'zoom'],
  ['sure', T('p302') - L, T('f330b') - L, SureScene, 'zoom', 'whip'],
  ['brain', T('f330b') - L, T('f331') - L, BrainScene, 'whip', 'whip', -1],
  ['right', T('f331') - L, T('f337') - L, RightScene, 'whip', 'zoom'],
  ['you', T('f337') - L, T('y309') - L, YouScene, 'zoom', 'whip'],
  ['outro', T('y309') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin12Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin12-athletes-broke/mix.wav')} />
  </AbsoluteFill>;
};
