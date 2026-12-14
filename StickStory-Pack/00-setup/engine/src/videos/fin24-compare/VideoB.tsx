// fin24 "COMPARE." version B (~10 min): Finn narrates the bean film; one-word chapter cards on black, fade cuts, grain.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {clamp, useSec} from '../../styles/stickstory/core';
import {Badge} from '../fin23-later/kit';
import {Card, FontFace, InkDefs, Vig, FeedDefs} from './kit';
import {END, Narrator, T, T2} from './kitB';
import {Brunch, CarSc, Enough, FeedSc, Flip, Intro, MathSc, Moves, Night, Open, Outro, Sneakers, Trip, Twist} from './scenesB';

export const B_DUR = END;
const SC: [string, string, React.FC, string | null][] = [['f01', 'f05', Open, null], ['f06', 'f07', Intro, 'COMPARE.'], ['f08', 'f15', FeedSc, 'THE FEED.'], ['f16', 'f20', Sneakers, 'SNEAKERS.'],
  ['f21', 'f26', Brunch, 'BRUNCH.'], ['f27', 'f30b', Trip, 'THE TRIP.'], ['f31', 'y02', CarSc, 'THE CAR.'], ['f35', 'f41', Night, '3 A.M.'], ['f42', 'f45b', Twist, 'THE TWIST.'],
  ['f46', 'y04', Flip, null], ['f49', 's11', Moves, 'FIVE MOVES.'], ['f57', 'f62', MathSc, 'THE MATH.'], ['f63', 'f65', Enough, 'ENOUGH.'], ['f66', 'f67', Outro, null]];
type R = {a: number; b: number; C: React.FC; card?: [number, number, string]};
const ROWS: R[] = SC.map(([first, , C, card], i) => {
  const prevEnd = i ? T2(SC[i - 1][1]) : 0;
  const a = card ? T(first) - 0.25 : i ? T(first) - 0.5 : 0;
  const nxt = SC[i + 1]; const b = nxt ? (nxt[3] ? T2(SC[i][1]) + 0.4 : T(nxt[0]) - 0.5) : END + 1;
  return {a, b, C, card: card ? [prevEnd + 0.4, T(first) - 0.25, card] : undefined};
});
const Fade: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => { const {s} = useSec(); if (s < a - 0.01 || s > b + 0.01) return null;
  const o = interpolate(s, [a, a + 0.35, b - 0.3, b], [0, 1, 1, 0], clamp); return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>; };
export const Fin24VideoB: React.FC = () => {
  const {s} = useSec(); const end = interpolate(s, [END - 0.6, END], [0, 1], clamp);
  const finnOnStage = (s >= T('f06') - 0.5 && s <= T2('f07') + 0.5) || s >= T('f66') - 0.6;
  return <AbsoluteFill style={{background: '#000'}}>
    <FontFace /><InkDefs /><FeedDefs />
    {ROWS.map((r, i) => <React.Fragment key={i}>{r.card && <Card a={r.card[0]} b={r.card[1]} word={r.card[2]} />}<Fade a={r.a} b={r.b}><r.C /></Fade></React.Fragment>)}
    <Vig o={0.6} />
    <Narrator hide={finnOnStage} />
    <Badge />
    <AbsoluteFill style={{background: '#000', opacity: end}} />
    <Audio src={staticFile('fin24-compare/mix.wav')} />
  </AbsoluteFill>;
};
