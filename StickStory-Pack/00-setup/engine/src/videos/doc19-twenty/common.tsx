// doc19 shot engine: one flat list of shots, timed by voice line. shot = [line id, fraction of that line, draw(c), zoom?, origin?]
import React from 'react';
import timing from './timing.json';
import {ramp, easeOut, easeOutBack} from '../../doc/tw';
type Ln = {id: string; who: string; f0: number; f1: number};
export const TL = timing as unknown as {frames: number; chapters: {n: number; title: string; f0: number; f1: number}[]; lines: Ln[]};
const M = Object.fromEntries(TL.lines.map((l) => [l.id, l]));
export const at = (id: string, fr = 0) => { const l = M[id]; if (!l) throw new Error('no line ' + id); return l.f0 + (l.f1 - l.f0) * fr; };
export type C = {f: number; t: number; q: (id: string, fr?: number, d?: number) => number; p: (id: string, fr?: number, d?: number) => number; l: (id: string, a?: number, b?: number) => number};
export type Shot = [string, number, (c: C) => React.ReactNode, [number, number]?, string?];
export const ctx = (f: number, a: number): C => ({f, t: f - a, q: (id, fr = 0, d = 10) => ramp(f, at(id, fr) - 4, at(id, fr) - 4 + d, easeOut), p: (id, fr = 0, d = 9) => ramp(f, at(id, fr) - 4, at(id, fr) - 4 + d, easeOutBack), l: (id, x = 0, y = 1) => ramp(f, at(id, x), at(id, y), (v) => v)});
export const cash = (v: number) => '$' + Math.round(v).toLocaleString('en-US');
