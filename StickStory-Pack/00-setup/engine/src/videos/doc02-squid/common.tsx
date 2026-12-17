// Shared helpers for doc02 (giant squid) scenes.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut} from '../../doc/lib';
import type {Lines} from '../../doc/kit';
import {Ocean, MarineSnow, Bio} from '../../doc/sea';

export type SP = {d: number; L: Lines};
export const A = (L: Lines, id: string, off = 0) => (L[id]?.a ?? 0) + off;
export const B = (L: Lines, id: string, off = 0) => (L[id]?.b ?? 0) + off;

/** standard deep-water backdrop */
export const Deep: React.FC<{depth?: number; snow?: number; bio?: number; glow?: string; glowAt?: [number, number]; seed?: string; light?: [number, number, number]}> = ({depth = 750, snow = 1, bio = 0.6, glow = 'rgba(30,90,150,0.22)', glowAt, seed = 'd', light}) => (
  <>
    <Ocean depth={depth} glowColor={glow} glow={glowAt} />
    {snow > 0 && <MarineSnow seed={'s' + seed} o={snow} light={light} />}
    {bio > 0 && <Bio seed={'b' + seed} o={bio} n={18} />}
  </>
);

export const Svg: React.FC<{children: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({children, o = 1, style}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o, ...style}}>{children}</svg>
);

/** label line (lower third): small kicker + text */
export const Lower: React.FC<{at: number; out?: number; kicker?: string; text: string; color?: string; x?: number; y?: number}> = ({at, out, kicker, text, color = T.cyan, x = 110, y = 860}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 16, easeOut) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (t <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: t, transform: `translateX(${(1 - t) * -30}px)`}}>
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
  return <div style={{position: 'absolute', left: 72, top: 1012, opacity: 0.7 * o, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted, letterSpacing: 0.5}}>Source: {text}</div>;
};

/** fade a block in [a,b] with optional exit */
export const io = (f: number, a: number, b?: number, d = 14) => Math.min(ramp(f, a, a + d), b === undefined ? 1 : 1 - ramp(f, b, b + d));

export const SceneFill: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#02060c'}) => <AbsoluteFill style={{background: bg}}>{children}</AbsoluteFill>;
