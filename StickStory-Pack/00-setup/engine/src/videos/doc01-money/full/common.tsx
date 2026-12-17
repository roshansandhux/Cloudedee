// Shared helpers for the doc01 full episode scenes.
import React from 'react';
import {T, F} from '../../../doc/lib';
import type {Lines} from '../../../doc/kit';

export type SP = {d: number; L: Lines};
/** start / end frame (scene-relative) of a line; falls back to 0 */
export const A = (L: Lines, id: string, off = 0) => (L[id]?.a ?? 0) + off;
export const B = (L: Lines, id: string, off = 0) => (L[id]?.b ?? 0) + off;

/** simple glyphs (centred, ~200 units) */
export const PersonGlyph: React.FC<{color?: string}> = ({color = T.text}) => (
  <g fill="none" stroke={color} strokeWidth={7} strokeLinecap="round"><circle cy={-38} r={34} /><path d="M -62 70 Q -60 8 0 8 Q 60 8 62 70" /></g>
);
export const ColumnsGlyph: React.FC<{color?: string}> = ({color = T.gold}) => (
  <g fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -100 -44 L 0 -104 L 100 -44 Z" fill={`${color}22`} /><circle cx={0} cy={-66} r={10} fill={color} stroke="none" />
    <line x1={-94} y1={-28} x2={94} y2={-28} />{[-72, -36, 0, 36, 72].map((x) => <line key={x} x1={x} y1={-14} x2={x} y2={54} />)}
    <rect x={-106} y={62} width={212} height={18} rx={3} fill={`${color}22`} />
  </g>
);
export const PhoneGlyph: React.FC<{color?: string; screen?: React.ReactNode}> = ({color = T.cyan, screen}) => (
  <g><rect x={-56} y={-100} width={112} height={200} rx={18} fill="#0d1726" stroke={color} strokeWidth={6} /><rect x={-42} y={-80} width={84} height={150} rx={6} fill={`${color}22`} />{screen}<circle cy={84} r={7} fill={color} /></g>
);
export const EnvelopeGlyph: React.FC<{color?: string; fill?: string}> = ({color = T.gold, fill = 'rgba(242,184,75,0.12)'}) => (
  <g fill={fill} stroke={color} strokeWidth={6} strokeLinejoin="round"><rect x={-90} y={-58} width={180} height={116} rx={8} /><path d="M -90 -58 L 0 14 L 90 -58" fill="none" /></g>
);
export const ShieldGlyph: React.FC<{color?: string}> = ({color = T.green}) => (
  <g fill={`${color}22`} stroke={color} strokeWidth={7} strokeLinejoin="round"><path d="M 0 -96 L 78 -64 Q 78 40 0 96 Q -78 40 -78 -64 Z" /><path d="M -34 0 L -8 26 L 38 -26" fill="none" strokeLinecap="round" /></g>
);
export const CoinGlyph: React.FC<{color?: string; t?: string}> = ({color = T.gold, t = '$'}) => (
  <g><circle r={80} fill={`${color}33`} stroke={color} strokeWidth={7} /><circle r={62} fill="none" stroke={color} strokeWidth={3} strokeDasharray="4 8" />
    <text y={30} textAnchor="middle" fill={color} fontFamily={F.head} fontWeight={900} fontSize={88}>{t}</text></g>
);

/** a "ledger" table panel used throughout */
export const Ledger: React.FC<{x: number; y: number; w: number; title: string; rows: {k: string; v: string; hi?: boolean; color?: string; o?: number}[]; accent?: string; o?: number}> = ({x, y, w, title, rows, accent = T.cyan, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, borderRadius: 18, background: 'linear-gradient(160deg, rgba(26,42,70,0.85), rgba(8,15,28,0.9))', border: `1.5px solid ${accent}66`, boxShadow: '0 30px 60px rgba(0,0,0,0.45)', overflow: 'hidden'}}>
    <div style={{padding: '16px 24px', fontFamily: F.head, fontWeight: 800, fontSize: 19, letterSpacing: 4, color: accent, borderBottom: `1px solid ${accent}33`, textTransform: 'uppercase'}}>{title}</div>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 24px', fontFamily: F.mono, fontSize: 25, opacity: r.o ?? 1,
        color: r.color ?? (r.hi ? T.text : '#a9b6c9'), background: r.hi ? `${accent}1c` : 'transparent', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
        <span>{r.k}</span><span style={{fontWeight: 500}}>{r.v}</span>
      </div>
    ))}
  </div>
);

export const usd = (v: number) => '$' + Math.round(v).toLocaleString('en-US');
export const usd2 = (v: number) => '$' + v.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
