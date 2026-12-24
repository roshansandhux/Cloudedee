// Finnomics documentary library: theme, easing/keyframe helpers, cinematic overlays, typography, source tags, counters.
// Reusable across every documentary episode (src/videos/doc*/).
import {GRAIN_TILE} from './graintile';
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/montserrat/900.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/500.css';

export const T = {
  bg: '#05080f', navy: '#0a1322', panel: '#0e1a2d', line: '#1d2d48',
  gold: '#f2b84b', teal: '#38d1c2', cyan: '#6fd6ff', red: '#ff5d5d', green: '#45d98a',
  text: '#eef2f7', muted: '#8d9bb0', dim: '#55637a', cash: '#7fbf7a',
};
export const F = {
  head: 'Montserrat, sans-serif', body: 'Inter, sans-serif', mono: '"JetBrains Mono", monospace',
};

// ---------- timing helpers ----------
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeOutBack = (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
/** 0→1 between frames a and b, eased in-out */
export const ramp = (f: number, a: number, b: number, e: (x: number) => number = easeIO) => e(clamp01((f - a) / (b - a)));
/** fade in at a..a+d, fade out at b-d..b */
export const inOut = (f: number, a: number, b: number, d = 12) => Math.min(ramp(f, a, a + d), 1 - ramp(f, b - d, b));
/** eased keyframes: [[frame, value], ...] */
export const keys = (f: number, ks: [number, number][], e: (x: number) => number = easeIO) => {
  if (f <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [f1, v1] = ks[i]; const [f0, v0] = ks[i - 1];
    if (f <= f1) return v0 + (v1 - v0) * e(clamp01((f - f0) / Math.max(1, f1 - f0)));
  }
  return ks[ks.length - 1][1];
};

// ---------- cinematic overlays ----------
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity}}>
      <svg width="1920" height="1080">
        <filter id="docgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 12} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1920" height="1080" filter="url(#docgrain)" />
      </svg>
    </AbsoluteFill>
  );
};
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${strength}) 100%)`}} />
);
/** soft warm/cool light leak that sweeps across during a transition window */
export const LightLeak: React.FC<{at: number; dur?: number; color?: string}> = ({at, dur = 24, color = '255,190,120'}) => {
  const f = useCurrentFrame(); const p = (f - at) / dur; if (p < 0 || p > 1) return null;
  const o = Math.sin(p * Math.PI) * 0.55; const x = -20 + p * 140;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: o, background: `radial-gradient(ellipse 45% 80% at ${x}% 40%, rgba(${color},0.9), rgba(${color},0) 70%)`}} />;
};
/** fade to/from black */
export const Dip: React.FC<{at: number; dur?: number}> = ({at, dur = 16}) => {
  const f = useCurrentFrame(); const o = 1 - Math.abs((f - at) / (dur / 2)); if (o <= 0) return null;
  return <AbsoluteFill style={{background: '#000', opacity: Math.min(1, o * 1.4)}} />;
};
export const Letterbox: React.FC<{h?: number}> = ({h = 0}) => h <= 0 ? null : (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#000'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#000'}} />
  </AbsoluteFill>
);

/** floating dust / data particles with depth */
export const Motes: React.FC<{n?: number; color?: string; seed?: string; speed?: number; size?: number; opacity?: number}> = ({n = 40, color = '255,230,190', seed = 'm', speed = 0.25, size = 3, opacity = 0.6}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const z = 0.3 + random(seed + 'z' + i) * 0.7;
        const x = (random(seed + 'x' + i) * 2100 + f * speed * z * 3 + Math.sin(f / 50 + i) * 12) % 2100 - 90;
        const y = (random(seed + 'y' + i) * 1180 - f * speed * z * 1.2 + 1180) % 1180 - 50;
        const tw = 0.5 + 0.5 * Math.sin(f / (14 + i % 9) + i);
        return <circle key={i} cx={x} cy={y} r={size * z} fill={`rgba(${color},${opacity * z * tw})`} />;
      })}
    </svg>
  );
};

// ---------- typography ----------
/** small uppercase kicker with a rule line */
export const Kicker: React.FC<{text: string; x: number; y: number; o?: number; color?: string; align?: 'left' | 'center'}> = ({text, x, y, o = 1, color = T.gold, align = 'left'}) => (
  <div style={{position: 'absolute', left: align === 'center' ? x - 600 : x, top: y, width: align === 'center' ? 1200 : undefined, textAlign: align, opacity: o,
    fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
    {align === 'left' && <span style={{display: 'inline-block', width: 46 * o, height: 3, background: color, verticalAlign: 'middle', marginRight: 16}} />}
    {text}
  </div>
);
/** text that reveals word by word with a soft rise */
export const RiseText: React.FC<{text: string; f0: number; x: number; y: number; size?: number; weight?: number; color?: string; family?: string; stagger?: number; width?: number; align?: 'left' | 'center' | 'right'; out?: number; spacing?: number; lh?: number}> = (p) => {
  const f = useCurrentFrame(); const words = p.text.split(' '); const st = p.stagger ?? 3;
  const oOut = p.out ? 1 - ramp(f, p.out, p.out + 12) : 1;
  return (
    <div style={{position: 'absolute', left: p.align === 'center' ? p.x - (p.width ?? 1600) / 2 : p.align === 'right' ? p.x - (p.width ?? 1600) : p.x, top: p.y, width: p.width ?? 1600, textAlign: p.align ?? 'left',
      fontFamily: p.family ?? F.head, fontWeight: p.weight ?? 800, fontSize: p.size ?? 64, color: p.color ?? T.text, letterSpacing: p.spacing ?? -0.5, lineHeight: p.lh ?? 1.08, opacity: oOut}}>
      {words.map((w, i) => {
        const t = ramp(f, p.f0 + i * st, p.f0 + i * st + 14, easeOut);
        return <span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: t, transform: `translateY(${(1 - t) * 26}px)`, filter: `blur(${(1 - t) * 6}px)`}}>{w}</span>;
      })}
    </div>
  );
};

/** counter that eases from 0 to value; fmt formats the number */
export const Counter: React.FC<{f0: number; f1: number; to: number; fmt: (v: number) => string; style?: React.CSSProperties}> = ({f0, f1, to, fmt, style}) => {
  const f = useCurrentFrame(); const t = ramp(f, f0, f1, (x) => 1 - Math.pow(1 - x, 4));
  return <span style={{fontVariantNumeric: 'tabular-nums', ...style}}>{fmt(to * t)}</span>;
};
export const commas = (v: number) => Math.round(v).toLocaleString('en-US');

/** small on-screen source reference (bottom-left, readable on mobile) */
export const Source: React.FC<{text: string; o?: number; x?: number; y?: number}> = ({text, o = 1, x = 72, y = 1012}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o * 0.85, fontFamily: F.body, fontWeight: 500, fontSize: 19, color: '#a9b4c6', letterSpacing: 0.3}}>
    <span style={{color: T.gold, fontWeight: 700, marginRight: 8}}>SOURCE</span>{text}
  </div>
);
/** small label for hypothetical / illustrative numbers */
export const Illustrative: React.FC<{o?: number; x?: number; y?: number; text?: string}> = ({o = 1, x = 72, y = 1012, text = 'Illustrative example · not real data'}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o * 0.8, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: '#a9b4c6', letterSpacing: 1.2, textTransform: 'uppercase'}}>{text}</div>
);
/** channel wordmark (top-left, subtle) */
export const Wordmark: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: 64, top: 52, opacity: 0.55 * o, fontFamily: F.head, fontWeight: 900, fontSize: 20, letterSpacing: 7, color: T.text}}>
    FINN<span style={{color: T.gold}}>O</span>MICS
  </div>
);
/** same look as Grain but ~free to render: a pre-made noise tile that jumps every frame */
export const FastGrain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => {
  const f = useCurrentFrame(); const k = f % 12;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity, backgroundImage: `url(${GRAIN_TILE})`, backgroundPosition: `${(k * 137) % 320}px ${(k * 211) % 320}px`}} />;
};
