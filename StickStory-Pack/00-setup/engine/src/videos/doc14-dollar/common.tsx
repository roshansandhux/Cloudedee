// Shared helpers for doc14 (How the U.S. Dollar Took Over the World).
import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {T, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Ill as Ill0} from '../doc11-200years/common';
import {Cam} from '../../doc/kit';
import {WardBox} from '../../doc/money';
import {SP, A, B, Svg, Cut, Tagx, Bk} from '../doc12-sun/common';
export {A, B, P, Svg, Big, Src, io, Cut, Tagx, Bk} from '../doc12-sun/common';
export type {SP} from '../doc12-sun/common';
export * from '../../doc/money';
export {Tx} from '../../doc/nosun';
export {Cam, Statement, Stamp} from '../../doc/kit';
export {T, F, ramp, easeOut, easeOutBack, clamp01, keys} from '../../doc/lib';
export const lin = (x: number) => x;
export const Im: React.FC<{text?: string; at?: number}> = ({text = 'The Ward family is imagined · the money is real', at = 0}) => <Ill0 text={text} at={at} />;
/** chapter-end shot: a new piece drops into the box */
export const BoxDrop: React.FC<{d: number; n: number; at: number; grey?: number[]; tint?: [string, string]; label: string; b?: number; children?: React.ReactNode}> = ({d, n, at, grey = [], tint = ['#3a2a20', '#120c08'], label, b}) => { const f = useCurrentFrame(); const k = ramp(f, at, at + 24, easeOut); const sh = f > at + 20 && f < at + 30 ? Math.sin(f * 2.4) * 5 : 0; void b; return <Bk a={tint[0]} b={tint[1]}><Cam d={d} z={[1, 1.08]}><Svg><g transform={`translate(0,${sh})`}><WardBox n={n} add={k} s={1.02} y={590} grey={grey} hi={f > at ? n : -1} /></g></Svg></Cam><Tagx x={960} y={130} at={at + 20} text={label} size={44} c={T.gold} /><Im /></Bk>; };
void A; void B; void easeOutBack; void AbsoluteFill; void Cut;
export const _t = (s: SP) => s;
