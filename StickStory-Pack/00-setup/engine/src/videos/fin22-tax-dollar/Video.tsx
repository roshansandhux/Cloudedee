// fin22 – Where does your $1 of taxes go – StickStory documentary format (~10 min, NO captions, NO Shorts). Opens straight on the hook.
// Smooth audio-driven lip-sync; every speaker on screen via the Chapter speaker slot.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {Ch1, Ch10, Ch2, Ch3, Ch4, Ch5, Ch6, Ch7, Ch8, Ch9, Intro, OpenScene, Outro, Recap} from './scenes';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const CUTS: [string, React.FC][] = [['f405', Intro], ['f407', Ch1], ['f413', Ch2], ['f418', Ch3], ['f421', Ch4], ['f426', Ch5], ['f430', Ch6], ['f433', Ch7], ['f437', Ch8], ['f442', Ch9], ['f448', Ch10], ['f454', Recap], ['t412', Outro]];
const TR: Tr[] = ['zoom', 'whip', 'whip'];
const ROWS: Row[] = [['open', 0, T('f405') - L, OpenScene, 'cut', 'zoom'],
  ...CUTS.map(([id, C], i): Row => [id, T(id) - L, i + 1 < CUTS.length ? T(CUTS[i + 1][0]) - L : END + 1, C, TR[i % 3], i + 1 < CUTS.length ? TR[(i + 1) % 3] : 'cut', (i % 2 ? -1 : 1) as 1 | -1])];
export const Fin22Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin22-tax-dollar/mix.wav')} />
  </AbsoluteFill>;
};
