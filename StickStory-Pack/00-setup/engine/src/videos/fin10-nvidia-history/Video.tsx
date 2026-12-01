// fin10 – "Nvidia: From Denny's Booth to $5 TRILLION (and Back Down?)" – StickStory documentary style, Finn hosts.
// Owner request: NO captions in this video. Mouths follow the voice loudness (kit useTalk). Running 1993→2026 timeline at the bottom.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T, T2, TimelineBar} from './kit';
import {ColdOpen, CudaScene, DinerScene, FlopScene, Intro, IpoScene, PayrollScene, TitleCard} from './scenesA';
import {AlexScene, ArmScene, CryptoScene, DeepSeekScene, LessonsScene, NowScene, OutroScene, RocketScene} from './scenesB';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?, number?];
const ROWS: Row[] = [
  ['cold', 0, T2('f105') + 0.05, ColdOpen, 'cut', 'zoom'],
  ['title', T2('f105') + 0.05, T('f106') - L, TitleCard, 'zoom', 'whip'],
  ['intro', T('f106') - L, T('f109') - L, Intro, 'whip', 'whip'],
  ['diner', T('f109') - L, T('f114') - L, DinerScene, 'whip', 'whip', -1, 1993],
  ['flop', T('f114') - L, T('f117') - L, FlopScene, 'whip', 'zoom', 1, 1995],
  ['payroll', T('f117') - L, T('f120') - L, PayrollScene, 'zoom', 'whip', 1, 1997],
  ['ipo', T('f120') - L, T('f123') - L, IpoScene, 'whip', 'whip', -1, 1999],
  ['cuda', T('f123') - L, T('f127') - L, CudaScene, 'whip', 'zoom', 1, 2006],
  ['alex', T('f127') - L, T('f130') - L, AlexScene, 'zoom', 'whip', 1, 2012],
  ['crypto', T('f130') - L, T('f134') - L, CryptoScene, 'whip', 'whip', -1, 2018],
  ['arm', T('f134') - L, T('f137') - L, ArmScene, 'whip', 'zoom', 1, 2022],
  ['rocket', T('f137') - L, T('f142') - L, RocketScene, 'zoom', 'whip', 1, 2023],
  ['deepseek', T('f142') - L, T('f146') - L, DeepSeekScene, 'whip', 'whip', -1, 2025],
  ['now', T('f146') - L, T('f150') - L, NowScene, 'whip', 'zoom', 1, 2026],
  ['lessons', T('f150') - L, T('f154') - L, LessonsScene, 'zoom', 'whip'],
  ['outro', T('f154') - L, END + 1, OutroScene, 'whip', 'cut'],
];
export const Fin10Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  const cur = [...ROWS].reverse().find((r) => s >= r[1]); const yr = cur?.[7];
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    {yr && cur && <TimelineBar year={yr} t={cur[1] + 0.3} />}
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin10-nvidia-history/mix.wav')} />
  </AbsoluteFill>;
};
