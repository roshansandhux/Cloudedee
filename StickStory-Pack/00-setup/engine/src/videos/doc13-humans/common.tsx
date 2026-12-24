// Shared helpers for doc13 (Why Are We the Only Human Species Left?).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Ill as Ill0} from '../doc11-200years/common';
import {INK, mix, Tx} from '../../doc/nosun';
import {Steppe, PAL} from '../../doc/ice';
import {HK, KC, KNAME, FiresHud} from '../../doc/homs';
export {A, B, P, Svg, Lower, Big, Src, io, Cut, Tagx, Pn, Bk} from '../doc12-sun/common';
export type {SP} from '../doc12-sun/common';
export {EvTag, Helix} from '../../doc/mar';
export {INK, mix, Tx};
export const Im: React.FC<{text?: string; at?: number}> = ({text = 'Imagined scene · artist’s impression', at = 0}) => <Ill0 text={text} at={at} />;
export const lin = (x: number) => x;
/** cold night valley with stars and a moon */
export const Night: React.FC<{px?: number; children?: React.ReactNode; seed?: string; moon?: boolean; snow?: number; hz?: number}> = ({px = 0, children, seed = 'nt', moon = true, snow = 0, hz = 640}) => <Steppe pal={PAL.night} px={px} stars={1} milky={0.7} moon={moon ? [1530, 190, 58] : undefined} seed={seed} clouds={0.15} snowField={snow} horizon={hz}>{children}</Steppe>;
/** Neanderthal "?"/check/cross marks */
export const Mark: React.FC<{x: number; y: number; s?: number; ok?: boolean; k?: number}> = ({x, y, s = 1, ok, k = 1}) => k <= 0 ? null : <g transform={`translate(${x},${y}) scale(${s * k})`}><circle r={46} fill={ok ? T.green : T.red} stroke={INK} strokeWidth={9} /><path d={ok ? 'M -20 2 L -5 18 L 22 -16' : 'M -16 -16 L 16 16 M 16 -16 L -16 16'} stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>;
/** small falling snow */
export const Snow: React.FC<{k?: number; n?: number}> = ({k = 1, n = 90}) => { const f = useCurrentFrame(); return <g>{Array.from({length: n}).map((_, i) => { const x = ((random('nx' + i) * 2000 - f * (2 + random('nv' + i) * 3)) % 2000 + 2000) % 2000 - 40, y = ((random('ny' + i) * 1150 + f * (3 + random('nw' + i) * 4)) % 1150) - 40; return <circle key={i} cx={x} cy={y} r={3 + random('nr' + i) * 6} fill="#fff" opacity={0.75 * k} />; })}</g>; };
/** species label chip under a figure (svg) */
export const Lab: React.FC<{k: HK; x: number; y: number; at: number; sub?: string; s?: number; name?: string}> = ({k, x, y, at, sub, s = 1, name}) => { const f = useCurrentFrame(); const t = ramp(f, at, at + 12, easeOutBack); if (t <= 0) return null; const n = name ?? KNAME[k]; const w = Math.max(n.length * 21, (sub ?? '').length * 13) + 60; return <g transform={`translate(${x},${y}) scale(${s * t})`}><rect x={-w / 2} y={-36} width={w} height={sub ? 92 : 62} rx={18} fill="rgba(6,9,16,0.84)" stroke={KC[k]} strokeWidth={4} /><Tx x={0} y={6} t={n} s={30} c={KC[k]} />{sub && <Tx x={0} y={40} t={sub} s={21} c="#dfe6f0" w={700} />}</g>; };
/** picture card frame (svg) */
export const Pic: React.FC<{x: number; y: number; w: number; h: number; k?: number; rot?: number; c?: string; children?: React.ReactNode; id: string; bg?: string}> = ({x, y, w, h, k = 1, rot = 0, c = '#f3ead6', children, id, bg = '#26324a'}) => k <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={16} fill={c} stroke={INK} strokeWidth={8} /><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} /></clipPath><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g></g>;
/** wooden chair */
export const Chair: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#8a5a34', o = 1}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-74} y={-290} width={148} height={136} rx={14} fill={c} /><path d="M -40 -270 V -170 M 0 -270 V -170 M 40 -270 V -170" stroke={mix(c, '#000000', 0.35)} strokeWidth={8} /><rect x={-70} y={-120} width={20} height={118} fill={mix(c, '#000000', 0.2)} /><rect x={50} y={-120} width={20} height={118} fill={mix(c, '#000000', 0.2)} /><rect x={-88} y={-150} width={176} height={34} rx={10} fill={mix(c, '#ffffff', 0.12)} /></g>;
export const FIRES: {k: HK; label: string; line?: string; last: string}[] = [
  {k: 'nal', label: 'NALEDI', line: 'a08', last: '≈ 240K YRS AGO'}, {k: 'ere', label: 'ERECTUS', line: 'b12', last: '≈ 110K YRS AGO'}, {k: 'flo', label: 'FLORES', line: 'e11', last: '≈ 50K YRS AGO'},
  {k: 'nea', label: 'NEANDERTHAL', line: 'h01', last: '≈ 40K YRS AGO'}, {k: 'den', label: 'DENISOVAN', line: 'd10', last: 'DATE UNKNOWN'}, {k: 'sap', label: 'US', last: ''}];
export {FiresHud, F, easeOut};
