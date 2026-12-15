// fin26 "MINIMUM." version B (~10.8 min): Finn narrates the bean film; one-word chapter cards on black, fade cuts, grain.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, useSec} from '../../styles/stickstory/core';
import {Badge} from '../fin23-later/kit';
import {Card, FontFace, InkDefs, Vig, FeedDefs} from './kit';
import {END, Narrator, T, T2} from './kitB';
import {BoxSc, CardSc, DotSc, Fixed, Intro, MinSc, Moves, Open, Outro, Paid, Plan, Shrink, Snow, Three, Transfer, Why, Years} from './scenesB';

export const B_DUR = END;
const SC: [string, string, React.FC, string | null][] = [['f01', 'f05', Open, null], ['f06', 'f07', Intro, 'MINIMUM.'], ['f08', 'm02', CardSc, 'THE CARD.'], ['f11', 'f14', MinSc, 'MIN.'],
  ['f15', 'f18', Shrink, 'SHRINKING.'], ['f19', 'm05', BoxSc, 'THE BOX.'], ['f22', 'y06', Years, '19 YEARS.'], ['f26', 'f28', Why, 'WHY.'], ['f29', 'd03', DotSc, 'DOT.'],
  ['f31', 'm08', Fixed, 'FIXED.'], ['f36', 'f39', Three, 'THREE CARDS.'], ['f40', 'm10', Snow, 'SNOWBALL.'], ['f45', 'd06', Transfer, 'THE TRANSFER.'], ['f50', 'm12', Moves, 'FIVE MOVES.'],
  ['f56', 'd07', Paid, 'PAID.'], ['f59', 'f61', Plan, "THE BANK'S PLAN."], ['f62', 'f62', Outro, null]];
type R = {a: number; b: number; C: React.FC; card?: [number, number, string]};
const ROWS: R[] = SC.map(([first, , C, card], i) => {
  const prevEnd = i ? T2(SC[i - 1][1]) : 0;
  const a = card ? T(first) - 0.25 : i ? T(first) - 0.5 : 0;
  const nxt = SC[i + 1]; const b = nxt ? (nxt[3] ? T2(SC[i][1]) + 0.4 : T(nxt[0]) - 0.5) : END + 1;
  return {a, b, C, card: card ? [prevEnd + 0.4, T(first) - 0.25, card] : undefined};
});
const Fade: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null;
  const o = interpolate(s, [a, a + 0.35, b - 0.3, b], [0, 1, 1, 0], clamp); return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>; };
export const Fin26VideoB: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  const finnOnStage = (s >= T('f06') - 0.5 && s <= T2('f07') + 0.5) || s >= T('f62') - 0.6;
  return <AbsoluteFill style={{background: '#000'}}>
    <FontFace /><InkDefs /><FeedDefs />
    {ROWS.map((r, i) => <React.Fragment key={i}>{r.card && <Card a={r.card[0]} b={r.card[1]} word={r.card[2]} />}<Fade a={r.a} b={r.b}><r.C /></Fade></React.Fragment>)}
    <Vig o={0.6} />
    <Narrator hide={finnOnStage} />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin26-minimum/mix.wav')} />
  </AbsoluteFill>;
};
