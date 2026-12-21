// Shared helpers for the standalone vertical Shorts (short04+): captions factory, glows, motes, particles, big type.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOutBack, clamp01} from '../../doc/lib';
import {W, H, sec, Wd, VSvg} from '../doc02-squid/short1/vkit';

export const YEL = '#ffd23f', INK2 = '#2b2333';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'$%-]/g, '');

/** caption chunks (≤ max words, break after BRK words); HI words yellow, RED words red. merge = [['two','hundred'],'$200'] replacements */
export const makeCaptions = (WD: Wd[], opt: {hi: string[]; brk?: string[]; red?: string[]; top?: number; max?: number; merge?: [string[], string][]}) => {
  const HI = new Set(opt.hi), BRK = new Set(opt.brk ?? []), RED = new Set(opt.red ?? []); const max = opt.max ?? 3;
  const words: Wd[] = [];
  for (let i = 0; i < WD.length; i++) {
    const m = (opt.merge ?? []).find(([seq]) => seq.every((s, k) => WD[i + k] && norm(WD[i + k].word) === s));
    if (m) { const n = m[0].length; const last = WD[i + n - 1]; const tail = last.word.match(/[.,?!]+$/)?.[0] ?? ''; words.push({word: m[1] + tail, start: WD[i].start, end: last.end}); i += n - 1; }
    else words.push(WD[i]);
  }
  const chunks: Wd[][] = []; let cur: Wd[] = [];
  words.forEach((w) => { cur.push(w); if (cur.length >= max || BRK.has(norm(w.word)) || /[.?!]$/.test(w.word)) { chunks.push(cur); cur = []; } });
  if (cur.length) chunks.push(cur);
  const top = opt.top ?? 1440;
  const C: React.FC = () => {
    const f = useCurrentFrame(); const t = f / 30;
    const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 999) - 0.05, ch[ch.length - 1].end + 0.6));
    if (i < 0) return null; const c = chunks[i];
    const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
    return (
      <div style={{position: 'absolute', left: 30, right: 30, top, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 64, lineHeight: 1.12}}>
        {c.map((w, j) => { const lw = norm(w.word); const on = t >= w.start - 0.03; const now = on && t < w.end + 0.08; const hi = HI.has(lw) || /[$%0-9]/.test(lw); const red = RED.has(lw);
          const col = red ? '#ff5a4e' : hi ? YEL : '#ffffff';
          return <span key={j} style={{display: 'inline-block', margin: '0 20px', transform: `scale(${now ? (hi || red ? 1.08 : 1.03) : 1})`, color: on ? col : 'rgba(255,255,255,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: (hi || red) && now ? `0 4px 0 #000, 0 0 30px ${red ? 'rgba(255,90,78,0.6)' : 'rgba(255,210,63,0.7)'}` : '0 4px 0 #000'}}>{w.word.replace(/[.,?!]+$/, '').toUpperCase()}</span>; })}
      </div>
    );
  };
  return C;
};
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => <AbsoluteFill style={{pointerEvents: 'none', opacity: o, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, ${c}, rgba(0,0,0,0) 70%)`}} />;
export const Motes: React.FC<{seed: string; c?: string; n?: number; up?: number}> = ({seed, c = '255,220,170', n = 36, up = 0.6}) => {
  const f = useCurrentFrame();
  return <VSvg>{Array.from({length: n}).map((_, i) => { const x = random(seed + i) * W, y0 = random(seed + 'y' + i) * H; const y = ((y0 - f * up * (0.5 + random(seed + 's' + i))) % H + H) % H;
    return <circle key={i} cx={x + Math.sin(f / 35 + i) * 14} cy={y} r={2 + random(seed + 'r' + i) * 4} fill={`rgba(${c},${0.12 + 0.4 * random(seed + 'o' + i)})`} />; })}</VSvg>;
};
export const Particles: React.FC<{x: number; y: number; w: number; h: number; p: number; seed: string; c?: string}> = ({x, y, w, h, p, seed, c = '255,214,160'}) => p <= 0 ? null : (
  <VSvg>{Array.from({length: 90}).map((_, i) => { const px = x + (random(seed + i) - 0.5) * w, py = y + (random(seed + 'q' + i) - 0.5) * h; const d = p * (120 + random(seed + 'd' + i) * 420);
    return <rect key={i} x={px + Math.sin(i) * d * 0.4} y={py - d} width={8} height={8} fill={`rgba(${c},${(1 - p) * 0.9})`} transform={`rotate(${d} ${px} ${py - d})`} />; })}</VSvg>
);
/** big stamp-in headline; at = local frame */
export const Head: React.FC<{at: number; out?: number; y: number; size?: number; color?: string; glow?: string; children: React.ReactNode; x?: number; rot?: number}> = ({at, out, y, size = 96, color = '#fff', glow = 'rgba(0,0,0,0.6)', children, x = W / 2, rot = 0}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 8, easeOutBack); const o = out !== undefined ? 1 - ramp(f, out, out + 6) : 1; if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x - 520, width: 1040, top: y, transform: `translateY(-50%) scale(${0.6 + 0.4 * k}) rotate(${rot}deg)`, opacity: clamp01(k * 1.5) * o, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1.04, color, WebkitTextStroke: '4px #000', paintOrder: 'stroke fill', textShadow: `0 6px 0 #000, 0 0 40px ${glow}`}}>{children}</div>;
};
/** small label pill */
export const Tag: React.FC<{at: number; out?: number; x: number; y: number; c?: string; size?: number; children: React.ReactNode}> = ({at, out, x, y, c = YEL, size = 36, children}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 8, easeOutBack); const o = out !== undefined ? 1 - ramp(f, out, out + 6) : 1;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: o, padding: '10px 26px', borderRadius: 40, background: 'rgba(10,10,20,0.85)', border: `4px solid ${c}`, color: c, fontFamily: F.head, fontWeight: 900, fontSize: size, whiteSpace: 'nowrap', boxShadow: `0 0 24px ${c}55`}}>{children}</div>;
};
/** camera shake offset for a hit at local frame */
export const shake = (f: number, at: number, amp = 14, d = 10) => { const p = (f - at) / d; if (p < 0 || p > 1) return 0; return Math.sin(f * 2.7) * amp * (1 - p); };
export const Progress: React.FC<{dur: number; c?: string}> = ({dur, c = YEL}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / dur) * 100}%`, background: c, boxShadow: `0 0 16px ${c}`}} />; };
export const VignetteV: React.FC = () => <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)'}} />;
