// Documentary scene kit: building blocks for explainer scenes (glass panels, node badges, flowing packets,
// big stats, sepia/history backdrops, chapter cards, camera drift). Reusable for every doc episode.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01, Motes, Kicker, Counter, Source} from './lib';

export type Span = {a: number; b: number};
export type Lines = Record<string, Span>;

/** slow camera drift / push-in for a whole scene (frames relative to the scene) */
export const Cam: React.FC<{d: number; z?: [number, number]; x?: [number, number]; y?: [number, number]; origin?: string; children: React.ReactNode; ks?: [number, number, number, number][]}> = ({d, z = [1, 1.06], x = [0, 0], y = [0, 0], origin = '50% 50%', children, ks}) => {
  const f = useCurrentFrame();
  let zz: number, xx: number, yy: number;
  if (ks) { zz = keys(f, ks.map((k) => [k[0], k[1]] as [number, number])); xx = keys(f, ks.map((k) => [k[0], k[2]] as [number, number])); yy = keys(f, ks.map((k) => [k[0], k[3]] as [number, number])); }
  else { const p = clamp01(f / Math.max(1, d)); const e = p * p * (3 - 2 * p); zz = z[0] + (z[1] - z[0]) * e; xx = x[0] + (x[1] - x[0]) * e; yy = y[0] + (y[1] - y[0]) * e; }
  return <AbsoluteFill style={{transform: `translate(${xx}px,${yy}px) scale(${zz})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/** appear (fade + rise + optional scale pop) at frame `at`, optional exit at `out` */
export const Appear: React.FC<{at: number; out?: number; dur?: number; rise?: number; pop?: boolean; children: React.ReactNode; style?: React.CSSProperties; blur?: boolean}> = ({at, out, dur = 14, rise = 24, pop = false, children, style, blur = true}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + dur, pop ? easeOutBack : easeOut); const o = out !== undefined ? 1 - ramp(f, out, out + 12) : 1;
  const tt = clamp01(t);
  if (tt <= 0 || o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(tt, o), transform: `translateY(${(1 - t) * rise}px) scale(${pop ? 0.6 + 0.4 * t : 1})`, transformOrigin: style?.transformOrigin as string ?? '50% 50%', filter: blur && tt < 1 ? `blur(${(1 - tt) * 5}px)` : undefined, ...style}}>{children}</div>
  );
};

/** dark premium backdrop: navy radial + optional perspective grid + motes */
export const DarkBg: React.FC<{tint?: string; grid?: boolean; motes?: boolean; glow?: [number, number]; seed?: string}> = ({tint = '20,60,120', grid = true, motes = true, glow = [960, 420], seed = 'bg'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 65% at ${glow[0] / 19.2}% ${glow[1] / 10.8}%, rgba(${tint},0.55), rgba(5,8,15,1) 72%)`}}>
      {grid && (
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: 0.55}}>
          <defs><linearGradient id="gridFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="1" /></linearGradient>
            <mask id="gridMask"><rect width="1920" height="1080" fill="url(#gridFade)" /></mask></defs>
          <g mask="url(#gridMask)" stroke="rgba(111,214,255,0.16)" strokeWidth={1.2}>
            {Array.from({length: 23}).map((_, i) => { const x = -1400 + i * 210; return <line key={'v' + i} x1={960 + (x - 960) * 0.18} y1={640} x2={x} y2={1080} />; })}
            {Array.from({length: 9}).map((_, i) => { const t = ((i + (f / 90) % 1) / 9); const yy = 640 + Math.pow(t, 2.2) * 440; return <line key={'h' + i} x1={0} y1={yy} x2={1920} y2={yy} opacity={t} />; })}
          </g>
        </svg>
      )}
      {motes && <Motes n={34} color="140,200,255" seed={seed} speed={0.18} size={2.6} opacity={0.45} />}
    </AbsoluteFill>
  );
};

/** aged paper / sepia history backdrop with flicker and dust */
export const SepiaBg: React.FC<{seed?: string; dark?: boolean}> = ({seed = 'sp', dark = false}) => {
  const f = useCurrentFrame(); const fl = 0.94 + 0.06 * random(seed + Math.floor(f / 2));
  return (
    <AbsoluteFill style={{background: dark ? 'radial-gradient(ellipse 80% 70% at 50% 45%, #5a4128, #1c120a 80%)' : 'radial-gradient(ellipse 80% 70% at 50% 45%, #c9a878, #6d5034 85%)', filter: `brightness(${fl})`}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: 0.35}}>
        <filter id={'paper' + seed}><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed={3} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1920" height="1080" filter={`url(#paper${seed})`} />
      </svg>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 14}).map((_, i) => {
          const k = Math.floor(f / 3) + i * 7; const on = random(seed + 'd' + k) > 0.55; if (!on) return null;
          return <circle key={i} cx={random(seed + 'x' + k) * 1920} cy={random(seed + 'y' + k) * 1080} r={1 + random(seed + 'r' + k) * 2.5} fill={dark ? 'rgba(255,230,190,0.35)' : 'rgba(40,25,10,0.45)'} />;
        })}
        {random(seed + 'scr' + Math.floor(f / 4)) > 0.7 && <line x1={random(seed + 'sx' + Math.floor(f / 4)) * 1920} y1={0} x2={random(seed + 'sx' + Math.floor(f / 4)) * 1920 + 6} y2={1080} stroke={dark ? 'rgba(255,230,190,0.12)' : 'rgba(40,25,10,0.18)'} strokeWidth={1.5} />}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 72% 70% at 50% 50%, rgba(0,0,0,0) 50%, rgba(20,10,0,0.7) 100%)'}} />
    </AbsoluteFill>
  );
};

/** glass panel */
export const Glass: React.FC<{x: number; y: number; w: number; h?: number; children?: React.ReactNode; accent?: string; title?: string; style?: React.CSSProperties; pad?: number}> = ({x, y, w, h, children, accent = T.cyan, title, style, pad = 28}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, padding: pad, boxSizing: 'border-box', borderRadius: 22,
    background: 'linear-gradient(160deg, rgba(30,48,78,0.78), rgba(10,18,32,0.86))', border: `1.5px solid ${accent}55`,
    boxShadow: `0 30px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px ${accent}18`, fontFamily: F.body, color: T.text, ...style}}>
    {title && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 5, color: accent, textTransform: 'uppercase', marginBottom: 16}}>{title}</div>}
    {children}
  </div>
);

/** round badge with an icon (svg children centred at 0,0 ~200 units) and a label underneath */
export const Badge: React.FC<{x: number; y: number; r?: number; color?: string; label?: string; sub?: string; children?: React.ReactNode; glow?: number; o?: number; labelSize?: number}> = ({x, y, r = 95, color = T.cyan, label, sub, children, glow = 0, o = 1, labelSize = 24}) => {
  const f = useCurrentFrame(); const pulse = (f % 60) / 60;
  return (
    <div style={{position: 'absolute', left: x - r * 1.6, top: y - r * 1.6, width: r * 3.2, opacity: o}}>
      <svg width={r * 3.2} height={r * 3.2} viewBox={`${-r * 1.6} ${-r * 1.6} ${r * 3.2} ${r * 3.2}`} style={{overflow: 'visible'}}>
        <circle r={r * 1.25} fill={color} opacity={0.08 + glow * 0.2} />
        {glow > 0 && <circle r={r + pulse * r * 0.5} fill="none" stroke={color} strokeWidth={2} opacity={(1 - pulse) * glow} />}
        <circle r={r} fill="rgba(10,20,36,0.92)" stroke={color} strokeWidth={3} />
        <g transform={`scale(${r / 130})`}>{children}</g>
      </svg>
      {label && <div style={{position: 'absolute', top: r * 2.75, left: -60, right: -60, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: labelSize, letterSpacing: 3, color: T.text, textTransform: 'uppercase'}}>{label}</div>}
      {sub && <div style={{position: 'absolute', top: r * 2.75 + labelSize * 1.45, left: -80, right: -80, textAlign: 'center', fontFamily: F.body, fontWeight: 500, fontSize: 19, color: T.muted}}>{sub}</div>}
    </div>
  );
};

/** a glowing packet that travels from A to B (straight or arched) between frames a..b, with a trail */
export const Packet: React.FC<{from: [number, number]; to: [number, number]; a: number; b: number; color?: string; arc?: number; label?: string; size?: number; line?: boolean; keep?: boolean}> = ({from, to, a, b, color = T.gold, arc = 0, label, size = 1, line = true, keep = false}) => {
  const f = useCurrentFrame(); const raw = (f - a) / (b - a); if (raw < 0 || (raw > 1.25 && !keep)) return null;
  const t = easeOut(clamp01(raw) ** 0.9); const fade = keep ? 1 : 1 - clamp01((raw - 1) / 0.25);
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2 - arc;
  const q = (u: number) => [(1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * mx + u * u * to[0], (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * my + u * u * to[1]];
  const pts: number[][] = []; for (let k = 0; k <= 30; k++) pts.push(q((k / 30) * t));
  const head = q(t); const tail = pts.slice(Math.max(0, pts.length - 10));
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: fade}}>
      {line && <path d={'M ' + pts.map((p) => p.join(',')).join(' L ')} fill="none" stroke={color} strokeWidth={2.5} opacity={0.35} strokeDasharray="6 8" />}
      <path d={'M ' + tail.map((p) => p.join(',')).join(' L ')} fill="none" stroke={color} strokeWidth={8 * size} strokeLinecap="round" opacity={0.5} />
      <circle cx={head[0]} cy={head[1]} r={20 * size} fill={color} opacity={0.25} />
      <circle cx={head[0]} cy={head[1]} r={9 * size} fill={color} />
      <circle cx={head[0]} cy={head[1]} r={4 * size} fill="#fff" />
      {label && <g><rect x={head[0] - 4} y={head[1] - 58} width={label.length * 13 + 28} height={36} rx={8} fill="rgba(8,14,26,0.92)" stroke={color} strokeWidth={1.5} />
        <text x={head[0] + 10} y={head[1] - 34} fill={color} fontFamily={F.mono} fontWeight={500} fontSize={19}>{label}</text></g>}
    </svg>
  );
};

/** stream of many dots between two points (for volume / netting) */
export const Stream: React.FC<{from: [number, number]; to: [number, number]; a: number; b: number; n?: number; color?: string; arc?: number; seed?: string; spread?: number}> = ({from, to, a, b, n = 40, color = T.cyan, arc = 40, seed = 's', spread = 14}) => {
  const f = useCurrentFrame(); if (f < a || f > b + 40) return null;
  const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2 - arc;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const st = a + random(seed + i) * (b - a); const u = (f - st) / 34; if (u < 0 || u > 1) return null;
        const x = (1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * mx + u * u * to[0]; const y = (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * my + u * u * to[1] + (random(seed + 'o' + i) - 0.5) * spread * 2;
        return <circle key={i} cx={x} cy={y} r={3 + random(seed + 'r' + i) * 3} fill={color} opacity={Math.sin(u * Math.PI)} />;
      })}
    </svg>
  );
};

/** big stat block: kicker, counter (or text), subtitle */
export const BigStat: React.FC<{x: number; y: number; at: number; kicker?: string; value?: number; fmt?: (v: number) => string; text?: string; sub?: string; color?: string; size?: number; align?: 'left' | 'center'; dur?: number; out?: number; w?: number}> = ({x, y, at, kicker, value, fmt, text, sub, color = T.gold, size = 110, align = 'left', dur = 50, out, w = 1200}) => {
  const f = useCurrentFrame(); const o = ramp(f, at, at + 12) * (out !== undefined ? 1 - ramp(f, out, out + 12) : 1); if (o <= 0) return null;
  const subO = ramp(f, at + dur * 0.6, at + dur * 0.6 + 14);
  return (
    <div style={{position: 'absolute', left: align === 'center' ? x - w / 2 : x, top: y, width: w, textAlign: align, opacity: o}}>
      {kicker && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color, textTransform: 'uppercase', marginBottom: 10}}>{kicker}</div>}
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, letterSpacing: -1, lineHeight: 1, textShadow: `0 0 40px ${color}55`}}>
        {value !== undefined && fmt ? <Counter f0={at} f1={at + dur} to={value} fmt={fmt} /> : text}
      </div>
      {sub && <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 30, color: '#c6d0de', marginTop: 16, opacity: subO, lineHeight: 1.3}}>{sub}</div>}
    </div>
  );
};

/** stamp that slams in */
export const Stamp: React.FC<{x: number; y: number; at: number; text: string; color?: string; rot?: number; size?: number; out?: number}> = ({x, y, at, text, color = T.red, rot = -8, size = 64, out}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + 8, easeOut) * (out !== undefined ? 1 - ramp(f, out, out + 10) : 1); if (f < at || t <= 0) return null;
  const sc = 2.2 - 1.2 * t;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, opacity: t, border: `6px solid ${color}`, borderRadius: 10, padding: '6px 26px',
      fontFamily: F.head, fontWeight: 900, fontSize: size, letterSpacing: 6, color, textTransform: 'uppercase', whiteSpace: 'nowrap', background: 'rgba(0,0,0,0.15)', boxShadow: `0 0 30px ${color}44`}}>{text}</div>
  );
};

/** pill chip */
export const Chip: React.FC<{x: number; y: number; text: string; color?: string; o?: number; size?: number; center?: boolean; solid?: boolean}> = ({x, y, text, color = T.cyan, o = 1, size = 22, center = false, solid = false}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translate(-50%,-50%)' : undefined, opacity: o, padding: '8px 18px', borderRadius: 999,
    border: `1.5px solid ${color}`, background: solid ? color : 'rgba(8,14,26,0.85)', color: solid ? '#05080f' : color, fontFamily: F.head, fontWeight: 800, fontSize: size, letterSpacing: 2.5, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{text}</div>
);

/** horizontal bar with label and value */
export const HBar: React.FC<{x: number; y: number; w: number; frac: number; at: number; label: string; value: string; color?: string; h?: number; dur?: number}> = ({x, y, w, frac, at, label, value, color = T.cyan, h = 46, dur = 30}) => {
  const f = useCurrentFrame(); const t = ramp(f, at, at + dur, easeOut); if (f < at - 2) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w + 260, opacity: ramp(f, at - 2, at + 8)}}>
      <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, color: '#c6d0de', marginBottom: 10}}>{label}</div>
      <div style={{position: 'relative', height: h, width: w, borderRadius: 10, background: 'rgba(255,255,255,0.06)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: w * frac * t, borderRadius: 10, background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 24px ${color}55`}} />
        <div style={{position: 'absolute', left: w * frac * t + 18, top: 0, lineHeight: `${h}px`, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.text, whiteSpace: 'nowrap'}}>{value}</div>
      </div>
    </div>
  );
};

/** chapter title card: "CHAPTER 03" + title over a dim drifting background */
export const ChapterCard: React.FC<{n: number; title: string; d: number}> = ({n, title, d}) => {
  const f = useCurrentFrame(); const o = ramp(f, 0, 14) * (1 - ramp(f, d - 14, d));
  const q = d < 90 ? 0.45 : 1; const line = ramp(f, 8 * q, 40 * q, easeOut); const tt = ramp(f, 14 * q, 36 * q, easeOut);
  return (
    <AbsoluteFill style={{background: '#04070d', opacity: o}}>
      <DarkBg grid={false} tint="40,70,120" seed={'ch' + n} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 12, color: T.gold, opacity: ramp(f, 4, 20)}}>CHAPTER {String(n).padStart(2, '0')}</div>
        <div style={{margin: '26px auto', width: 520 * line, height: 2, background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)`}} />
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 92, letterSpacing: 1, color: T.text, opacity: tt, transform: `translateY(${(1 - tt) * 24}px) scale(${1 + f * 0.0006})`, filter: `blur(${(1 - tt) * 8}px)`}}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

/** small chapter chip (top-left, under the wordmark) */
export const ChapterChip: React.FC<{n: number; title: string; o?: number}> = ({n, title, o = 1}) => (
  <div style={{position: 'absolute', left: 64, top: 86, opacity: 0.75 * o, fontFamily: F.head, fontWeight: 700, fontSize: 16, letterSpacing: 4, color: T.muted, textTransform: 'uppercase'}}>
    <span style={{color: T.gold}}>{String(n).padStart(2, '0')}</span> · {title}
  </div>
);

/** big centred statement text with word rise */
export const Statement: React.FC<{text: string; at: number; out?: number; y?: number; size?: number; color?: string; hi?: string[]; hiColor?: string; w?: number; x?: number}> = ({text, at, out, x = 960, y = 440, size = 72, color = T.text, hi = [], hiColor = T.gold, w = 1500}) => {
  const f = useCurrentFrame(); const words = text.split(' '); const oo = out !== undefined ? 1 - ramp(f, out, out + 12) : 1; if (oo <= 0 || f < at) return null;
  return (
    <div style={{position: 'absolute', left: x - w / 2, width: w, top: y, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: size, color, lineHeight: 1.12, opacity: oo, letterSpacing: -0.5}}>
      {words.map((wd, i) => { const t = ramp(f, at + i * 3, at + i * 3 + 14, easeOut); const isHi = hi.some((h) => wd.replace(/[.,?!…:;]/g, '').toLowerCase() === h.replace(/[.,?!…:;]/g, '').toLowerCase());
        return <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: t, transform: `translateY(${(1 - t) * 24}px)`, filter: `blur(${(1 - t) * 6}px)`, color: isHi ? hiColor : undefined}}>{wd}</span>; })}
    </div>
  );
};

export {Kicker, Source, Counter};
