// fin27 "FREE." version B (~10.5 min): Finn narrates the bean film; one-word chapter cards on black, fade cuts, grain.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, useSec} from '../../styles/stickstory/core';
import {Badge} from '../fin23-later/kit';
import {Card, FontFace, InkDefs, Vig, FeedDefs} from './kit';
import {END, Narrator, T, T2} from './kitB';
import {Fifty, Friday, Groc, How, Intro, JarSc, Late, MoSc, Monthly, Montage, Moves, Once, Open, Outro, Plan, Quiz, Stack, WhoPays} from './scenesB';

export const B_DUR = END;
const SC: [string, string, React.FC, string | null][] = [['f01', 'f05', Open, null], ['f06', 'f07', Intro, 'FREE.'], ['f08', 'f10', How, 'PAY IN FOUR.'], ['f11', 'q03', WhoPays, 'WHO PAYS?'],
  ['f14', 'f15', Fifty, 'FIFTY.'], ['f16', 'f18', Montage, 'SPLIT IT.'], ['f19', 'f21b', Stack, 'STACKING.'], ['f22', 'q07', Friday, 'FRIDAY.'], ['f28', 'y05', Late, 'LATE.'],
  ['f31', 'q08', Groc, 'GROCERIES.'], ['f34', 'y06', Monthly, 'LATER.'], ['f36', 'f38', MoSc, 'MO.'], ['f39', 'o04', Quiz, 'SPLIT OR SKIP?'], ['f43', 'q10', Moves, 'FIVE MOVES.'],
  ['f49', 'o05', JarSc, 'THE JAR.'], ['f53', 'y11', Once, 'ONCE.'], ['f54', 'f55', Plan, null], ['f56', 'f56', Outro, null]];
type R = {a: number; b: number; C: React.FC; card?: [number, number, string]};
const ROWS: R[] = SC.map(([first, , C, card], i) => {
  const prevEnd = i ? T2(SC[i - 1][1]) : 0;
  const a = card ? T(first) - 0.25 : i ? T(first) - 0.5 : 0;
  const nxt = SC[i + 1]; const b = nxt ? (nxt[3] ? T2(SC[i][1]) + 0.4 : T(nxt[0]) - 0.5) : END + 1;
  return {a, b, C, card: card ? [prevEnd + 0.4, T(first) - 0.25, card] : undefined};
});
const Fade: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null;
  const o = interpolate(s, [a, a + 0.35, b - 0.3, b], [0, 1, 1, 0], clamp); return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>; };
export const Fin27VideoB: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  const finnOnStage = (s >= T('f06') - 0.5 && s <= T2('f07') + 0.5) || s >= T('f56') - 0.6;
  return <AbsoluteFill style={{background: '#000'}}>
    <FontFace /><InkDefs /><FeedDefs />
    {ROWS.map((r, i) => <React.Fragment key={i}>{r.card && <Card a={r.card[0]} b={r.card[1]} word={r.card[2]} />}<Fade a={r.a} b={r.b}><r.C /></Fade></React.Fragment>)}
    <Vig o={0.6} />
    <Narrator hide={finnOnStage} />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin27-free/mix.wav')} />
  </AbsoluteFill>;
};
