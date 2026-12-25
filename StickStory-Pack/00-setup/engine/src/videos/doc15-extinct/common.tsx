// Shared helpers for doc15 (The Year Humans Almost Went Extinct).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
export {A, B, P, Svg, Lower, Big, Src, io, Tagx, Bk, Im, lin, Mark, Pic, EvTag, Helix, INK, mix, Tx} from '../doc13-humans/common';
export type {SP} from '../doc13-humans/common';
export {T, F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
/** one shot between a and b with its own clearly visible camera push (zoom >= 1.10) */
export const Sh: React.FC<{a?: number; b?: number; z?: [number, number]; o?: string; x?: [number, number]; y?: [number, number]; d?: number; top?: React.ReactNode; children?: React.ReactNode}> = ({a = 0, b, z = [1, 1.12], o = '50% 60%', x = [0, 0], y = [0, 0], d = 8, top, children}) => { const f = useCurrentFrame(); const op = Math.min(a <= 0 ? 1 : ramp(f, a, a + d), b === undefined ? 1 : f < b ? 1 : 1 - ramp(f, b, b + d)); if (op <= 0) return null; const p = clamp01((f - a) / Math.max(30, (b ?? a + 210) - a + 10)); const e = p * (2 - p) * 0.5 + p * 0.5; const lp = (q: [number, number]) => q[0] + (q[1] - q[0]) * e; return <AbsoluteFill style={{opacity: op}}><AbsoluteFill style={{transform: `translate(${lp(x)}px,${lp(y)}px) scale(${lp(z)})`, transformOrigin: o}}>{children}</AbsoluteFill>{top}</AbsoluteFill>; };
/** pop scale at frame */
export const pop = (f: number, at: number, d = 9) => ramp(f, at, at + d, easeOutBack);
export const on = (f: number, at: number, d = 9) => ramp(f, at, at + d, easeOut);
/** shake offset that dies out after `at` */
export const quake = (f: number, at: number, len = 50, amp = 16) => { const k = f < at ? 0 : Math.max(0, 1 - (f - at) / len) * amp; return `translate(${Math.sin(f * 1.9) * k}px,${Math.cos(f * 2.3) * k}px)`; };
export const num = (v: number) => Math.round(v).toLocaleString('en-US');
