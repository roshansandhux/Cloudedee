// Shared vertical (1080×1920) helpers for the doc02 Shorts 2–4.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOutBack, clamp01} from '../../../doc/lib';
import {Ocean, MarineSnow, Bio, Squid} from '../../../doc/sea';

export const W = 1080, H = 1920;
export const sec = (s: number) => Math.round(s * 30);
export type Wd = {word: string; start: number; end: number};
export type SP = {d: number; o: number};

/** shows the 1920×1080 world centred on (cx, cy), scaled to fill the 9:16 frame */
export const World: React.FC<{cx?: number; cy?: number; zoom?: number; children: React.ReactNode}> = ({cx = 960, cy = 540, zoom = 1, children}) => {
  const s = (H / 1080) * zoom;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${W / 2}px,${H / 2}px) scale(${s}) translate(${-cx}px,${-cy}px)`}}>{children}</div>
    </AbsoluteFill>
  );
};
/** full-frame vertical svg */
export const VSvg: React.FC<{children: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({children, o = 1, style}) => <svg width={W} height={H} style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o, ...style}}>{children}</svg>;
export const Fade: React.FC<{d: number; children: React.ReactNode; inF?: number; outF?: number}> = ({d, children, inF = 8, outF = 8}) => {
  const f = useCurrentFrame(); const o = Math.min(inF ? ramp(f, 0, inF) : 1, outF ? 1 - ramp(f, d - outF, d) : 1);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
export const Pop: React.FC<{at: number; out?: number; y: number; children: React.ReactNode; x?: number}> = ({at, out, y, children, x = W / 2}) => {
  const f = useCurrentFrame(); if (f < at) return null; const t = ramp(f, at, at + 12, easeOutBack); const o = clamp01((f - at) / 6) * (out !== undefined ? 1 - ramp(f, out, out + 8) : 1);
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - t) * 30}px) scale(${0.6 + 0.4 * t})`, opacity: o}}>{children}</div>;
};
export const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; glow?: string; font?: string}> = ({children, size = 120, color = T.text, glow = 'rgba(100,200,255,0.5)', font = F.head}) => (
  <div style={{width: 1000, textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: -1, textShadow: `0 6px 0 rgba(0,0,0,0.55), 0 0 60px ${glow}`}}>{children}</div>
);
export const Kick: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = T.cyan, size = 36}) => (
  <div style={{fontFamily: F.head, fontWeight: 800, fontSize: size, letterSpacing: 8, color, textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'center', textShadow: '0 2px 14px rgba(0,0,0,0.9)'}}>{children}</div>
);
export const Chip: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = T.gold, size = 50}) => (
  <div style={{padding: '14px 30px', borderRadius: 18, border: `3px solid ${color}`, background: 'rgba(3,10,20,0.72)', fontFamily: F.head, fontWeight: 900, fontSize: size, color, whiteSpace: 'nowrap', boxShadow: `0 0 40px ${color}44`}}>{children}</div>
);

/** word-by-word captions in 3-word chunks (current word gold) */
export const makeCaptions = (WD: Wd[], brk: string[], top = 1330) => {
  const BRK = new Set(brk);
  const chunks: Wd[][] = []; let cur: Wd[] = [];
  WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || BRK.has(w.word)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  const C: React.FC = () => {
    const f = useCurrentFrame(); const t = f / 30;
    const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
    if (i < 0) return null; const c = chunks[i];
    const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
    return (
      <div style={{position: 'absolute', left: 50, right: 50, top, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 64, lineHeight: 1.1}}>
        {c.map((w, j) => { const on = t >= w.start - 0.03; return <span key={j} style={{display: 'inline-block', margin: '0 10px', color: on ? (t < w.end + 0.08 ? T.gold : T.text) : 'rgba(238,242,247,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{w.word.toUpperCase()}</span>; })}
      </div>
    );
  };
  return C;
};

/** end card: full documentary + button + arrow (CTA starts at frame-offset `at` within the scene) */
export const CtaCard: React.FC<{d: number; at: number; btn: number; seed: string}> = ({d, at, btn, seed}) => {
  const f = useCurrentFrame(); const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} inF={8} outF={0}>
      <World cy={540}>
        <Ocean depth={780} glowColor="rgba(40,110,170,0.3)" glow={[960, 520]} />
        <MarineSnow seed={seed} o={0.7} />
        <Bio seed={seed + 'b'} n={14} o={0.8} area={[650, 100, 620, 880]} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><Squid x={960} y={660} s={0.55} rot={-90} spread={0.3} reach={0.1} reachLen={600} seed={11} eyeGlow={0.5} /></svg>
      </World>
      <Pop at={2} y={150}><Kick color={T.gold} size={40}>the full story</Kick></Pop>
      <Pop at={at} y={400}><Big size={80}>WHY YOU'D NEVER WANT<br />TO MEET A GIANT SQUID</Big></Pop>
      <Pop at={btn} y={1190}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, background: '#e8322e', padding: '18px 40px', borderRadius: 20, boxShadow: '0 0 40px rgba(232,50,46,0.5)'}}>▶ WATCH THE FULL VIDEO</div></Pop>
      <Pop at={btn + 10} y={1580 + bob}><div style={{fontSize: 110, color: T.gold, textShadow: '0 0 30px rgba(242,184,75,0.6)'}}>↓</div></Pop>
    </Fade>
  );
};

/** progress bar + vignette */
export const Chrome: React.FC<{dur: number; color?: string}> = ({dur, color = T.cyan}) => {
  const f = useCurrentFrame();
  return <>
    <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / dur) * 100}%`, background: color, boxShadow: `0 0 16px ${color}`}} />
    <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)'}} />
  </>;
};
