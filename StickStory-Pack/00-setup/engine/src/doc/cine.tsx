// Documentary upgrade engine (DOC_UPGRADE_PLAN.md): depth/parallax camera with depth of field,
// context transitions (zoom-through, follow-object), exploded views, scale comparisons and icon grids.
// Built for doc05; reuse in every next documentary.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from './lib';

export type CamK = [frame: number, x: number, y: number, zoom: number];
export type CamV = {x: number; y: number; z: number};

/** camera value from keyframes [frame, x, y, zoom] (x/y = point the camera looks at, 960/540 = centre) */
export const camAt = (f: number, ks: CamK[]): CamV => ({
  x: keys(f, ks.map((k) => [k[0], k[1]] as [number, number])),
  y: keys(f, ks.map((k) => [k[0], k[2]] as [number, number])),
  z: keys(f, ks.map((k) => [k[0], k[3]] as [number, number])),
});

/** one depth layer. depth 0 = sky (barely moves), 1 = the main plane, >1 = foreground (moves more).
 * focus = depth that is sharp; layers away from it get blurred (depth of field). */
export type Layer = {depth: number; node: React.ReactNode; blur?: number; o?: number};

/** multi-plane parallax camera. Every layer is moved/zoomed by its depth, so a slow push-in feels 3D. */
export const Depth: React.FC<{ks: CamK[]; layers: Layer[]; focus?: number; dof?: number; shake?: number}> = ({ks, layers, focus = 1, dof = 0, shake = 0}) => {
  const f = useCurrentFrame(); const c = camAt(f, ks);
  const sx = shake ? Math.sin(f * 1.7) * shake + Math.sin(f * 0.63) * shake * 0.6 : 0; const sy = shake ? Math.cos(f * 1.3) * shake * 0.7 : 0;
  return (
    <AbsoluteFill>
      {layers.map((L, i) => {
        const d = L.depth; const z = 1 + (c.z - 1) * d; const dx = (960 - c.x) * d + sx * d; const dy = (540 - c.y) * d + sy * d;
        const blur = (L.blur ?? 0) + dof * Math.abs(d - focus) * (c.z > 1 ? c.z : 1);
        return (
          <AbsoluteFill key={i} style={{transform: `translate(${dx}px,${dy}px) scale(${z})`, transformOrigin: `${c.x}px ${c.y}px`, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined, opacity: L.o ?? 1}}>
            {L.node}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/** context transition: from frame `at` the content zooms INTO point (x,y) and fades, so the next shot can start "inside" it */
export const ZoomInto: React.FC<{at: number; dur?: number; x: number; y: number; to?: number; children: React.ReactNode}> = ({at, dur = 26, x, y, to = 7, children}) => {
  const f = useCurrentFrame(); const p = ramp(f, at, at + dur, (t) => t * t * t);
  return <AbsoluteFill style={{transform: `scale(${1 + (to - 1) * p})`, transformOrigin: `${x}px ${y}px`, opacity: 1 - ramp(f, at + dur * 0.55, at + dur), filter: p > 0.05 ? `blur(${p * 6}px)` : undefined}}>{children}</AbsoluteFill>;
};

/** the matching entry: content starts zoomed out of a small point and settles to full frame */
export const ZoomFrom: React.FC<{at?: number; dur?: number; x?: number; y?: number; from?: number; children: React.ReactNode}> = ({at = 0, dur = 26, x = 960, y = 540, from = 0.25, children}) => {
  const f = useCurrentFrame(); const p = ramp(f, at, at + dur, easeOut);
  return <AbsoluteFill style={{transform: `scale(${from + (1 - from) * p})`, transformOrigin: `${x}px ${y}px`, opacity: ramp(f, at, at + dur * 0.4), filter: p < 0.95 ? `blur(${(1 - p) * 5}px)` : undefined}}>{children}</AbsoluteFill>;
};

/** whip pan: shifts content sideways with motion blur between at..at+dur */
export const Whip: React.FC<{at: number; dur?: number; dir?: 1 | -1; children: React.ReactNode; out?: boolean}> = ({at, dur = 12, dir = 1, children, out = true}) => {
  const f = useCurrentFrame(); const p = ramp(f, at, at + dur, (t) => t * t);
  if (!out) { const q = 1 - ramp(f, at, at + dur, easeOut); return <AbsoluteFill style={{transform: `translateX(${q * 1400 * dir}px)`, filter: q > 0.05 ? `blur(${q * 18}px)` : undefined}}>{children}</AbsoluteFill>; }
  return <AbsoluteFill style={{transform: `translateX(${-p * 1400 * dir}px)`, filter: p > 0.05 ? `blur(${p * 18}px)` : undefined, opacity: 1 - ramp(f, at + dur * 0.7, at + dur)}}>{children}</AbsoluteFill>;
};

/** exploded-view offset: part moves along (vx,vy) by `e` (0..1) with a little stagger */
export const explode = (e: number, vx: number, vy: number, i = 0, n = 1) => {
  const t = clamp01(e * (1 + n * 0.12) - i * 0.12); const k = easeOutBack(t);
  return `translate(${vx * k},${vy * k})`;
};

/** icon grid for scale comparisons: `n` icons, `lit` of them highlighted, drawn by `icon(x,y,on,i)` */
export const IconGrid: React.FC<{x: number; y: number; cols: number; n: number; gap: number; lit: number; at: number; dur?: number; icon: (x: number, y: number, on: boolean, i: number, t: number) => React.ReactNode}> = ({x, y, cols, n, gap, lit, at, dur = 40, icon}) => {
  const f = useCurrentFrame();
  return <g>{Array.from({length: n}).map((_, i) => { const t = ramp(f, at + (i / n) * dur, at + (i / n) * dur + 8, easeOut); if (t <= 0) return null; const cx = x + (i % cols) * gap, cy = y + Math.floor(i / cols) * gap; return <g key={i} opacity={t}>{icon(cx, cy, i < lit, i, t)}</g>; })}</g>;
};

/** "1 every N seconds" ticker: a ring that fills every `period` frames and pops a dot */
export const PulseRing: React.FC<{x: number; y: number; r: number; period: number; color?: string; o?: number; label?: string}> = ({x, y, r, period, color = T.gold, o = 1, label}) => {
  const f = useCurrentFrame(); const p = (f % period) / period; const C = 2 * Math.PI * r; const flash = p < 0.12 ? 1 - p / 0.12 : 0;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: o, overflow: 'visible'}}>
      <circle cx={x} cy={y} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={10} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={10} strokeDasharray={`${C * p} ${C}`} strokeLinecap="round" transform={`rotate(-90 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r * (1 + flash * 0.3)} fill="none" stroke={color} strokeWidth={3} opacity={flash} />
      {label && <text x={x} y={y + 14} textAnchor="middle" fill={T.text} fontFamily={F.head} fontWeight={900} fontSize={r * 0.42}>{label}</text>}
    </svg>
  );
};

/** soft pool of light (world-space), e.g. a candle or a lamp on a table */
export const LightPool: React.FC<{x: number; y: number; r: number; color?: string; o?: number; flicker?: number}> = ({x, y, r, color = '255,196,120', o = 0.5, flicker = 0}) => {
  const f = useCurrentFrame(); const k = 1 + (flicker ? (Math.sin(f * 0.9) * 0.5 + Math.sin(f * 2.3) * 0.3) * flicker : 0);
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', mixBlendMode: 'screen', opacity: o * k, background: `radial-gradient(circle, rgba(${color},0.8), rgba(${color},0) 70%)`, pointerEvents: 'none'}} />;
};

/** silence beat before a reveal: dims everything except what is drawn on top */
export const Hush: React.FC<{at: number; out: number; k?: number}> = ({at, out, k = 0.55}) => {
  const f = useCurrentFrame(); const o = Math.min(ramp(f, at, at + 10), 1 - ramp(f, out, out + 12)) * k; if (o <= 0) return null;
  return <AbsoluteFill style={{background: '#000', opacity: o, pointerEvents: 'none'}} />;
};
