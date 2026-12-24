// Shared helpers for doc12 (What If the Sun Disappeared for One Week?).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Ill as Ill0, io} from '../doc11-200years/common';
import {INK} from '../../doc/nosun';
export {A, B, P, Svg, Lower, Big, Src, io, Card, NameTag} from '../doc11-200years/common';
export type {SP} from '../doc11-200years/common';
export const Ill: React.FC<{text?: string; at?: number}> = ({text = 'Thought experiment · fictional characters', at = 0}) => <Ill0 text={text} at={at} />;
/** shows children between a and b (cross-fade) */
export const Cut: React.FC<{a: number; b?: number; d?: number; children: React.ReactNode}> = ({a, b, d = 12, children}) => { const f = useCurrentFrame(); const o = Math.min(a <= 0 ? 1 : ramp(f, a, a + d), b === undefined ? 1 : f < b ? 1 : 1 - ramp(f, b, b + d)); return o > 0 ? <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill> : null; };
export const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
export const Timer: React.FC<{x?: number; y: number; t: number; size?: number; c?: string; label?: string; o?: number}> = ({x = 960, y, t, size = 130, c = T.gold, label, o = 1}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)', opacity: o, padding: '12px 38px 14px', borderRadius: 24, background: 'rgba(6,9,16,0.76)', border: `2px solid ${c}66`, textAlign: 'center', whiteSpace: 'nowrap'}}>
    {label && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: Math.max(16, size * 0.17), letterSpacing: 5, color: c}}>{label}</div>}<div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1, color: '#fff', fontVariantNumeric: 'tabular-nums'}}>{mmss(t)}</div></div>);
/** text chip that pops (HTML) */
export const Tagx: React.FC<{x: number; y: number; at: number; out?: number; text: string; c?: string; size?: number; solid?: boolean; dark?: boolean}> = ({x, y, at, out, text, c = T.gold, size = 40, solid, dark}) => { const f = useCurrentFrame(); const o = io(f, at, out, 10); if (o <= 0) return null; const s = 0.7 + 0.3 * ramp(f, at, at + 14, easeOutBack); return (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: o, padding: `${size * 0.26}px ${size * 0.6}px`, borderRadius: size * 0.42, background: solid ? c : 'rgba(6,9,16,0.8)', border: `3px solid ${solid ? INK : c}`, fontFamily: F.head, fontWeight: 900, fontSize: size, color: solid ? (dark ? INK : '#fff') : '#fff', whiteSpace: 'nowrap'}}>{text}</div>); };
void easeOut;
import {Person as P0} from '../../doc/Person';
/** rig with friendlier default brows for this film */
export const Pn: typeof P0 = (p) => { const f = useCurrentFrame(); return <P0 gaze={Math.sin(f / 37 + (p.seed ?? 0)) * 0.5} {...p} brow="raise" />; };
/** soft vertical backdrop with stars */
export const Bk: React.FC<{a: string; b: string; children?: React.ReactNode}> = ({a, b, children}) => <AbsoluteFill style={{background: `linear-gradient(180deg,${a},${b})`}}>{children}</AbsoluteFill>;
