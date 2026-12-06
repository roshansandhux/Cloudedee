// fin20 – ASX stocks – StickStory documentary format (~11 min, NO captions, NO Shorts). Opens straight on the hook.
// Smooth audio-driven lip-sync; every speaker on screen via the Chapter speaker slot.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {Ch1, Ch10, Ch2, Ch3, Ch4, Ch5, Ch6, Ch7, Ch8, Ch9, Intro, OpenScene, Outro, Recap} from './scenes';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const CUTS: [string, React.FC][] = [['f205', Intro], ['f207', Ch1], ['f212', Ch2], ['f217', Ch3], ['f223', Ch4], ['f228', Ch5], ['f233', Ch6], ['f238', Ch7], ['f244', Ch8], ['f249', Ch9], ['f253', Ch10], ['f260', Recap], ['t216', Outro]];
const TR: Tr[] = ['zoom', 'whip', 'whip'];
const ROWS: Row[] = [['open', 0, T('f205') - L, OpenScene, 'cut', 'zoom'],
  ...CUTS.map(([id, C], i): Row => [id, T(id) - L, i + 1 < CUTS.length ? T(CUTS[i + 1][0]) - L : END + 1, C, TR[i % 3], i + 1 < CUTS.length ? TR[(i + 1) % 3] : 'cut', (i % 2 ? -1 : 1) as 1 | -1])];
export const Fin20Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin20-asx/mix.wav')} />
  </AbsoluteFill>;
};
