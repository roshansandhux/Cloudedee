// Shared helpers for doc18 (What If Apple Went Bankrupt Tomorrow). scene([...shots]) = one scene made of short shots.
// shot = [line id, fraction of that line where the shot starts, top colour, bottom colour, draw(c), zoom?, origin?]
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ill as Ill0} from '../doc11-200years/common';
import {A, B, P, Svg, Src, Bk, Sh, SP, ramp, easeOut} from '../doc15-extinct/common';
import {easeOutBack} from '../../doc/lib';
export type {SP};
export type Ctx = {f: number; t: number; at: (id: string, fr?: number) => number; q: (id: string, fr?: number, d?: number) => number; p: (id: string, fr?: number, d?: number) => number; l: (id: string, a?: number, b?: number) => number};
export type Shot = [string, number, string, string, (c: Ctx) => React.ReactNode, [number, number]?, string?];
const ZS: [number, number][] = [[1, 1.1], [1.1, 1], [1.02, 1.12]];
export const scene = (shots: Shot[], opt: {src?: string; im?: string; srcAt?: string} = {}): React.FC<SP> => ({L}) => {
  const f = useCurrentFrame(); const at = (id: string, fr = 0) => P(L, id, fr);
  const st = shots.map((s, i) => (i === 0 ? 0 : at(s[0], s[1]) - (s[1] === 0 ? 5 : 4)));
  return <AbsoluteFill>{shots.map((s, i) => { const a = st[i], b = st[i + 1]; if (f < a - 1 || (b !== undefined && f > b + 9)) return null;
    const c: Ctx = {f, t: f - a, at, q: (id, fr = 0, d = 10) => ramp(f, at(id, fr) - 4, at(id, fr) - 4 + d, easeOut), p: (id, fr = 0, d = 9) => ramp(f, at(id, fr) - 4, at(id, fr) - 4 + d, easeOutBack), l: (id, x = 0, y = 1) => ramp(f, at(id, x), at(id, y), (v) => v)};
    return <Sh key={i} a={a} b={b} z={s[5] ?? ZS[i % 3]} o={s[6]} d={i % 2 ? 4 : 7}><Bk a={s[2]} b={s[3]}><Svg>{s[4](c)}</Svg></Bk></Sh>; })}
    {opt.src && <Src text={opt.src} at={opt.srcAt ? at(opt.srcAt) : 10} />}{opt.im && <Ill0 text={opt.im} at={6} />}</AbsoluteFill>; };
export const HYP = 'Hypothetical scenario · Apple is not bankrupt'; export const IMG = 'Hypothetical scenario · Tess is imagined'; export const OMG = 'Hypothetical scenario · Omar is imagined';
export const money = (v: number) => Math.round(v).toLocaleString('en-US');
export {A, B, ramp};
