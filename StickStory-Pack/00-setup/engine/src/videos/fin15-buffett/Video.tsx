// fin15 – "Who Gets Warren Buffett's $160 Billion?" – StickStory documentary format (opens on the thumbnail scene, Finn narrates,
// in-scene labels, NO captions), smooth audio-driven lip-sync. Fictional characters only.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {BigScene, Intro, KidsScene, OpenScene, WhoScene} from './scenesA';
import {CasinoScene, CompanyScene, GatesScene, LessonsScene, OutroScene, PlanScene, TaxScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['open', 0, T('f604') - L, OpenScene, 'cut', 'zoom'],
  ['intro', T('f604') - L, T('f606') - L, Intro, 'zoom', 'whip'],
  ['who', T('f606') - L, T('f611') - L, WhoScene, 'whip', 'whip', -1],
  ['big', T('f611') - L, T('f615') - L, BigScene, 'whip', 'zoom'],
  ['kids', T('f615') - L, T('f618') - L, KidsScene, 'zoom', 'whip'],
  ['plan', T('f618') - L, T('f623') - L, PlanScene, 'whip', 'whip', -1],
  ['gates', T('f623') - L, T('f627') - L, GatesScene, 'whip', 'zoom'],
  ['tax', T('f627') - L, T('f630') - L, TaxScene, 'zoom', 'whip'],
  ['company', T('f630') - L, T('f634') - L, CompanyScene, 'whip', 'whip', -1],
  ['casino', T('f634') - L, T('f637') - L, CasinoScene, 'whip', 'zoom'],
  ['lessons', T('f637') - L, T('t613') - L, LessonsScene, 'zoom', 'whip'],
  ['outro', T('t613') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin15Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin15-buffett/mix.wav')} />
  </AbsoluteFill>;
};
