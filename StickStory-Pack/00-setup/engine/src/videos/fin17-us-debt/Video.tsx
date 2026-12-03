// fin17 – "Who Really Owns the US National Debt? (It's Not China)" – StickStory documentary format (~11 min, NO captions).
// Smooth audio-driven lip-sync; every speaker on screen via the Chapter speaker slot.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, Finish, Shot, Tr, useSec} from '../../styles/stickstory/core';
import {Badge, END, T} from './kit';
import {Ch1, Ch10, Ch2, Ch3, Ch4, Ch5, Ch6, Ch7, Ch8, Ch9, Intro, OpenScene, Outro, Recap} from './scenes';

export const DURATION = END;
const L = 0.25;
type Row = [string, number, number, React.FC, Tr, Tr, (1 | -1)?];
const CUTS: [string, React.FC][] = [['f804', Intro], ['f807', Ch1], ['f811', Ch2], ['f816', Ch3], ['f820', Ch4], ['f823', Ch5], ['f829', Ch6], ['f834', Ch7], ['f838', Ch8], ['f842', Ch9], ['f847', Ch10], ['f851', Recap], ['t814', Outro]];
const TR: Tr[] = ['zoom', 'whip', 'whip'];
const ROWS: Row[] = [['open', 0, T('f804') - L, OpenScene, 'cut', 'zoom'],
  ...CUTS.map(([id, C], i): Row => [id, T(id) - L, i + 1 < CUTS.length ? T(CUTS[i + 1][0]) - L : END + 1, C, TR[i % 3], i + 1 < CUTS.length ? TR[(i + 1) % 3] : 'cut', (i % 2 ? -1 : 1) as 1 | -1])];
export const Fin17Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  return <AbsoluteFill style={{background: '#000'}}>
    {ROWS.map(([id, a, b, Comp, i, o, dir]) => <Shot key={id} id={id} a={a} b={b} inTr={i} outTr={o} dir={dir ?? 1}><Comp /></Shot>)}
    <Finish />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin17-us-debt/mix.wav')} />
  </AbsoluteFill>;
};
