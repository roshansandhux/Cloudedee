// fin23 "LATER." – Finnomics animated short film (new film style). One-word chapter cards on black, fade cuts, film grain,
// Finn narrates from the bottom-left corner (on screen + lip-sync while he talks).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, useSec} from '../../styles/stickstory/core';
import {Badge, Card, END, FontFace, InkDefs, Narrator, T, T2, Vig} from './kit';
import {Age20, Age22, Age25, Age30, Age40, Climax, Intro, Maths, Moves, OpenScene, Outro} from './scenes';

export const DURATION = END;
// [first line, last line, scene, card shown BEFORE this scene]
const SC: [string, string, React.FC, string | null][] = [['f01', 'f06', OpenScene, null], ['f07', 'f08', Intro, 'LATER.'], ['f09', 'f16b', Age20, 'AGE 20.'], ['f16c', 'f16e', Age22, 'AGE 22.'],
  ['f17', 'f22', Age25, 'AGE 25.'], ['f23', 'f30', Age30, 'AGE 30.'], ['f31', 'f42', Maths, 'THE MATH.'], ['f43', 'f46', Age40, 'AGE 40.'], ['f47', 'f54', Moves, 'SIX MOVES.'],
  ['f55', 'f60', Climax, 'AGE 20. AGAIN.'], ['f61', 'f66', Outro, null]];
type R = {a: number; b: number; C: React.FC; card?: [number, number, string]};
const ROWS: R[] = SC.map(([first, , C, card], i) => {
  const prevEnd = i ? T2(SC[i - 1][1]) : 0;
  const a = card ? T(first) - 0.25 : i ? T(first) - 0.5 : 0;
  const nxt = SC[i + 1]; const b = nxt ? (nxt[3] ? T2(SC[i][1]) + 0.4 : T(nxt[0]) - 0.5) : END + 1;
  return {a, b, C, card: card ? [prevEnd + 0.4, T(first) - 0.25, card] : undefined};
});
const Fade: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null;
  const o = interpolate(s, [a, a + 0.35, b - 0.3, b], [0, 1, 1, 0], clamp); return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>; };
export const Fin23Video: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  const finnOnStage = (s >= T('f07') - 0.5 && s <= T2('f08') + 0.5) || s >= T('f61') - 0.6;
  return <AbsoluteFill style={{background: '#000'}}>
    <FontFace /><InkDefs />
    {ROWS.map((r, i) => <React.Fragment key={i}>{r.card && <Card a={r.card[0]} b={r.card[1]} word={r.card[2]} />}<Fade a={r.a} b={r.b}><r.C /></Fade></React.Fragment>)}
    <Vig o={0.6} />
    <Narrator hide={finnOnStage} />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin23-later/mix.wav')} />
  </AbsoluteFill>;
};
