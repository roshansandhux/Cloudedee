// Shared parts for the daily Finnomics Instagram Reels (9:16): kinetic top text, follow/save end card, track helper, pop-in.
// Every Reel still gets its OWN set, colours, main graphic and poses (variety rule) – only these helpers are shared.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {FINN, INK, Track, Who} from '../fin10-nvidia-history/kit';

export const mkTrack = (l: any, e: any): Track => ({duration: l.duration, lines: l.lines, env: e.v});

export const Big: React.FC<{y: number; t: number; t2?: number; text: React.ReactNode; color?: string; size?: number; rot?: number}> = ({y, t, t2 = 1e9, text, color = '#fff', size = 100, rot = -2}) => {
  const {s} = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{position: 'absolute', left: 30, width: 1020, top: y, textAlign: 'center', transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: 'Anton, Impact, sans-serif', fontSize: size, lineHeight: 1.04, color, WebkitTextStroke: `${size * 0.07}px #0a0608`, paintOrder: 'stroke fill', textShadow: `0 ${size * 0.06}px 0 #0a0608`}}>{text}</div>;
};

/** pop-in scale for a graphic that appears at t (and optionally leaves at t2) */
export const usePop = (t: number, t2 = 1e9) => { const {s} = useSec(); if (s < t || s > t2) return 0;
  return prog(s, t, 0.35, Easing.out(Easing.back(1.5))) * (1 - interpolate(s, [t2 - 0.25, t2], [0, 1], clamp)); };

/** end card: headline + button + handle, Finn cheering (mouth follows the CTA line) */
export const EndCard: React.FC<{t: number; tr: Track; top: React.ReactNode; button: string; bg: string; glow: string; seed: string}> = ({t, tr, top, button, bg, glow, seed}) => {
  const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 12;
  return <AbsoluteFill style={{background: bg}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color={`${glow}88`} seed={seed} rise={60} /></svg>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 230, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 90, lineHeight: 1.08, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>{top}</div>
    <div style={{position: 'absolute', left: 240, top: 570 + bob, width: 600, height: 150, borderRadius: 75, background: glow, border: `9px solid ${INK}`, boxShadow: `0 12px 0 ${INK}, 0 0 50px ${glow}`, textAlign: 'center', lineHeight: '132px', fontFamily: S.bold, fontWeight: 900, fontSize: 70, color: '#fff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill', transform: `scale(${p})`}}>{button}</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 790, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 58, color: '#fff', opacity: prog(s, t + 0.4, 0.3)}}>@finnomics_yt</div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 880, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: '#ffcf3a', opacity: prog(s, t + 0.9, 0.3)}}>full videos on YouTube · link in bio ⬆</div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id={`${seed}cta`} who="finn" tr={tr} x={540} y={1470} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'armsUp'}]} exprs={[{t: 0, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };
