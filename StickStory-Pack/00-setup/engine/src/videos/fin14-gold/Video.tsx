// fin14 – "Why Gold Crashed After Hitting $5,000" – StickStory documentary format (opens on the thumbnail scene, Finn narrates,
// in-scene labels, NO captions), smooth audio-driven lip-sync. Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {Intro, OpenScene, RatesScene, RocketScene, TopScene, ValueScene} from './scenesA';
import {FairScene, FomoScene, HistoryScene, OutroScene, ReasonsScene, RulesScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['open', 0, T('f504') - L, OpenScene, 'cut', 'zoom'],
  ['intro', T('f504') - L, T('f506') - L, Intro, 'zoom', 'whip'],
  ['value', T('f506') - L, T('f510') - L, ValueScene, 'whip', 'whip', -1],
  ['rocket', T('f510') - L, T('f515') - L, RocketScene, 'whip', 'zoom'],
  ['top', T('f515') - L, T('f518') - L, TopScene, 'zoom', 'whip'],
  ['rates', T('f518') - L, T('f522') - L, RatesScene, 'whip', 'whip', -1],
  ['reasons', T('f522') - L, T('f526') - L, ReasonsScene, 'whip', 'zoom'],
  ['history', T('f526') - L, T('f530') - L, HistoryScene, 'zoom', 'whip'],
  ['fomo', T('f530') - L, T('f535') - L, FomoScene, 'whip', 'whip', -1],
  ['fair', T('f535') - L, T('f540') - L, FairScene, 'whip', 'zoom'],
  ['rules', T('f540') - L, T('t511') - L, RulesScene, 'zoom', 'whip'],
  ['outro', T('t511') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin14Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin14-gold/mix.wav')} />
  </AbsoluteFill>;
};
