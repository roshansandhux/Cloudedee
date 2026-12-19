// Shared helpers for doc05 (funeral) scenes.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut} from '../../doc/lib';
import type {Lines} from '../../doc/kit';

export type SP = {d: number; L: Lines};
export const A = (L: Lines, id: string, off = 0) => (L[id]?.a ?? 0) + off;
export const B = (L: Lines, id: string, off = 0) => (L[id]?.b ?? 0) + off;

export const Svg: React.FC<{children: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({children, o = 1, style}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o, ...style}}>{children}</svg>
);

/** label line (lower third): small kicker + text */
export const Lower: React.FC<{at: number; out?: number; kicker?: string; text: string; color?: string; x?: number; y?: number}> = ({at, out, kicker, text, color = T.cyan, x = 110, y = 860}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 16, easeOut) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (t <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - 18, top: y - 14, padding: '14px 26px 16px 18px', borderRadius: 14, background: 'rgba(6,9,16,0.62)', opacity: t, transform: `translateX(${(1 - t) * -30}px)`}}>
      <div style={{width: 64 * t, height: 3, background: color, marginBottom: 14}} />
      {kicker && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 6, color, textTransform: 'uppercase', marginBottom: 6}}>{kicker}</div>}
      <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, textShadow: '0 2px 16px rgba(0,0,0,0.9)'}}>{text}</div>
    </div>
  );
};

/** big headline number/text with glow (absolute, centred at x) */
export const Big: React.FC<{at: number; out?: number; x?: number; y: number; text: string; sub?: string; color?: string; size?: number}> = ({at, out, x = 960, y, text, sub, color = T.gold, size = 130}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 14, easeOut) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (t <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x - 800, width: 1600, top: y, textAlign: 'center', opacity: t, transform: `scale(${0.85 + 0.15 * t})`}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, lineHeight: 1, textShadow: `0 0 50px ${color}88, 0 4px 20px rgba(0,0,0,0.8)`, letterSpacing: -1}}>{text}</div>
      {sub && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 5, color, marginTop: 14, textTransform: 'uppercase', textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>{sub}</div>}
    </div>
  );
};

/** simple caption strip at the bottom for sources */
export const Src: React.FC<{text: string; at?: number}> = ({text, at = 0}) => {
  const f = useCurrentFrame(); const o = ramp(f, at, at + 14);
  return <div style={{position: 'absolute', right: 72, top: 1012, textAlign: 'right', opacity: 0.7 * o, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted, letterSpacing: 0.5}}>Source: {text}</div>;
};

/** fade a block in [a,b] with optional exit */
export const io = (f: number, a: number, b?: number, d = 14) => Math.min(ramp(f, a, a + d), b === undefined ? 1 : 1 - ramp(f, b, b + d));

export const SceneFill: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#02060c'}) => <AbsoluteFill style={{background: bg}}>{children}</AbsoluteFill>;

/** point inside a line: a + (b-a)*frac */
export const P = (L: Lines, id: string, frac: number) => (L[id]?.a ?? 0) + ((L[id]?.b ?? 0) - (L[id]?.a ?? 0)) * frac;

/** dims people/objects for night scenes (HTML wrapper) */
export const Lit: React.FC<{k?: number; warm?: number; children: React.ReactNode}> = ({k = 1, warm = 0, children}) => (
  <AbsoluteFill style={{filter: k < 1 || warm > 0 ? `brightness(${k}) sepia(${warm * 0.5}) saturate(${1 + warm * 0.3})` : undefined}}>{children}</AbsoluteFill>
);

/** chip with an animated strike-through (for "No phone. No alarm…") */
export const NoChip: React.FC<{x: number; y: number; text: string; at: number; strike?: number; out?: number; size?: number}> = ({x, y, text, at, strike, out, size = 40}) => {
  const f = useCurrentFrame(); const t = io(f, at, out); if (t <= 0) return null; const s = strike === undefined ? 0 : ramp(f, strike, strike + 10, easeOut);
  const pop = ramp(f, at, at + 12, easeOut);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * pop})`, opacity: t, padding: '14px 30px', borderRadius: 14, background: 'rgba(8,14,26,0.7)', border: '2px solid rgba(238,242,247,0.3)',
      fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, whiteSpace: 'nowrap'}}>
      {text}
      <div style={{position: 'absolute', left: 18, top: '50%', height: 6, width: `calc(${s * 100}% - 36px)`, background: T.red, borderRadius: 3, transform: 'rotate(-4deg)', boxShadow: '0 0 12px rgba(255,93,93,0.6)'}} />
    </div>
  );
};

/** glass info card with title (HTML) */
export const Card: React.FC<{x: number; y: number; w: number; at: number; out?: number; title?: string; kicker?: string; color?: string; children?: React.ReactNode; h?: number}> = ({x, y, w, at, out, title, kicker, color = T.gold, children, h}) => {
  const f = useCurrentFrame(); const t = io(f, at, out, 16); if (t <= 0) return null; const r = ramp(f, at, at + 18, easeOut);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: t, transform: `translateY(${(1 - r) * 30}px)`, padding: '26px 30px', borderRadius: 22,
      background: 'linear-gradient(160deg, rgba(16,28,48,0.86), rgba(6,10,20,0.9))', border: `1.5px solid ${color}55`, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', boxSizing: 'border-box'}}>
      {kicker && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 5, color, textTransform: 'uppercase', marginBottom: 8}}>{kicker}</div>}
      {title && <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text, lineHeight: 1.1, marginBottom: children ? 14 : 0}}>{title}</div>}
      {children}
    </div>
  );
};
/** name tag that points at a character (HTML) */
export const NameTag: React.FC<{x: number; y: number; at: number; out?: number; name: string; sub?: string; color?: string}> = ({x, y, at, out, name, sub, color = T.gold}) => {
  const f = useCurrentFrame(); const t = io(f, at, out); if (t <= 0) return null; const r = ramp(f, at, at + 14, easeOut);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) translateY(${(1 - r) * 16}px)`, opacity: t, textAlign: 'center'}}>
      <div style={{display: 'inline-block', padding: '8px 18px 10px', borderRadius: 12, background: 'rgba(8,12,22,0.78)', border: `1.5px solid ${color}66`}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.text}}>{name}</div>
      {sub && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 4, color, textTransform: 'uppercase'}}>{sub}</div>}</div>
      <div style={{width: 2, height: 30 * r, background: color, margin: '8px auto 0'}} />
    </div>
  );
};
