// Character sheet: 3 protagonist designs in Day One-style frames (owner picks one).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Self, Shade, Variant} from './Self';

const Panel: React.FC<{x: number; label: string; v: Variant; children?: React.ReactNode}> = ({x, label, v, children}) =>
  <g transform={`translate(${x},0)`}>
    <rect x={10} y={10} width={620} height={1060} rx={18} fill="#09080c" stroke="#26232e" strokeWidth={3} />
    <text x={320} y={86} textAnchor="middle" fontFamily="Georgia, serif" fontSize={54} fill="#f1eef6" letterSpacing={6}>{label}</text>
    <line x1={60} y1={900} x2={580} y2={900} stroke="#1e1b24" strokeWidth={4} />
    <Self x={200} y={900} s={1.05} v={v} pose="stand" mood="calm" />
    <Self x={440} y={900} s={1.05} v={v} pose="phone" mood="tired" glow="#ff2d3c" look={0.6} />
    {children}
  </g>;

export const DayOneSheet: React.FC = () => <AbsoluteFill style={{background: '#000'}}>
  <svg viewBox="0 0 1920 1080" width="100%" height="100%">
    <Panel x={0} label="A · MINIMAL" v="minimal" />
    <Panel x={640} label="B · HOODIE" v="hoodie" />
    <Panel x={1280} label="C · SOFT FACE" v="soft" />
    <g transform="translate(0,0)"><Shade x={1840} y={900} s={0.55} o={0.9} /></g>
    <text x={960} y={1010} textAnchor="middle" fontFamily="Georgia, serif" fontSize={30} fill="#8d8a9b">left: calm · right: 2 a.m., phone glowing red · far right: the inner voice (shadow)</text>
  </svg>
</AbsoluteFill>;
