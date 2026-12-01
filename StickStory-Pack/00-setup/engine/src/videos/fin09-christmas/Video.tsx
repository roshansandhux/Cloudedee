// fin09 – "Christmas Will Cost Americans $1 TRILLION — Where Does It All Go?" (Finnomics, StickStory documentary style, Finn hosts).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, Captions, END, LINES, T, T2} from './kit';
import {BigScene, ColdOpen, Intro, OnlineScene, PoleScene, TitleCard, TwistScene} from './scenesA';
import {ClubScene, DebtScene, GiftScene, OutroScene, RecapScene, ReturnsScene, ScamScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const ROWS: Row[] = [
  ['cold', 0, T2('f904') + 0.05, ColdOpen, 'cut', 'zoom'],
  ['title', T2('f904') + 0.05, T('f905') - L, TitleCard, 'zoom', 'whip'],
  ['intro', T('f905') - L, T('f909') - L, Intro, 'whip', 'whip'],
  ['big', T('f909') - L, T('j901') - L, BigScene, 'whip', 'whip', -1],
  ['pole', T('j901') - L, T('f917') - L, PoleScene, 'whip', 'zoom'],
  ['twist', T('f917') - L, T('f922') - L, TwistScene, 'zoom', 'whip'],
  ['online', T('f922') - L, T('f926') - L, OnlineScene, 'whip', 'whip', -1],
  ['gift', T('f926') - L, T('s901') - L, GiftScene, 'whip', 'zoom'],
  ['debt', T('s901') - L, T('f938') - L, DebtScene, 'zoom', 'whip'],
  ['returns', T('f938') - L, T('f942') - L, ReturnsScene, 'whip', 'whip', -1],
  ['scams', T('f942') - L, T('f945') - L, ScamScene, 'whip', 'zoom'],
  ['club', T('f945') - L, T('f949') - L, ClubScene, 'zoom', 'whip'],
  ['recap', T('f949') - L, T('t910') - L, RecapScene, 'whip', 'whip', -1],
  ['outro', T('t910') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin09Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Captions lines={LINES} />
    <Badge x={1730} y={24} />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin09-christmas/mix.wav')} />
  </AbsoluteFill>;
};
