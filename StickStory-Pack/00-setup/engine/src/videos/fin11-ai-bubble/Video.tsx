// fin11 – "How a $1 TRILLION Bet on AI Could Go Wrong" – PaperBillions-style format (opens on the thumbnail scene, Finn narrates, skits,
// in-scene labels, NO captions), StickStory engine, smooth audio-driven lip-sync.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {CircleScene, GapScene, Intro, LemonScene, OpenScene, PromiseScene, SpendScene} from './scenesA';
import {CrackScene, DebtScene, HistoryScene, MitScene, OtherScene, OutroScene, YouScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['open', 0, T('f204') - L, OpenScene, 'cut', 'zoom'],
  ['intro', T('f204') - L, T('f206') - L, Intro, 'zoom', 'whip'],
  ['lemon', T('f206') - L, T('f210') - L, LemonScene, 'whip', 'whip', -1],
  ['spend', T('f210') - L, T('f215') - L, SpendScene, 'whip', 'zoom'],
  ['promise', T('f215') - L, T('f219') - L, PromiseScene, 'zoom', 'whip'],
  ['circle', T('f219') - L, T('f223') - L, CircleScene, 'whip', 'whip', -1],
  ['gap', T('f223') - L, T('s201') - L, GapScene, 'whip', 'zoom'],
  ['debt', T('s201') - L, T('f234') - L, DebtScene, 'zoom', 'whip'],
  ['mit', T('f234') - L, T('f237') - L, MitScene, 'whip', 'whip', -1],
  ['crack', T('f237') - L, T('f241') - L, CrackScene, 'whip', 'zoom'],
  ['history', T('f241') - L, T('f248') - L, HistoryScene, 'zoom', 'whip'],
  ['other', T('f248') - L, T('f251') - L, OtherScene, 'whip', 'whip', -1],
  ['you', T('f251') - L, T('f256') - L, YouScene, 'whip', 'zoom'],
  ['outro', T('f256') - L, END + 1, OutroScene, 'zoom', 'cut'],
];
export const Fin11Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin11-ai-bubble/mix.wav')} />
  </AbsoluteFill>;
};
