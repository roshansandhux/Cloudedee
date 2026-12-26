// doc19 "I Woke Up in 1920 With $20 (v2)" – Finn Explains, 2D cartoon, boy narrator.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {TL, at, ctx, Shot} from './common';
import {S1} from './s1';
import {S2} from './s2';
import {FastGrain, Vignette, clamp01} from '../../doc/lib';
import {Hud, Flat, Tt, Moth, INK, GLD, CRM, ramp, easeOut, easeOutBack} from '../../doc/tw';
import {Bill} from '../../doc/tw2';
export const DOC19_DUR = TL.frames;
const SH: Shot[] = [...S1, ...S2]; const ST = SH.map((s, i) => (i === 0 ? 0 : Math.round(at(s[0], s[1])) - (s[1] === 0 ? 5 : 4)));
ST.forEach((v, i) => { if (i && v <= ST[i - 1]) throw new Error('shot order ' + SH[i][0] + ' ' + SH[i][1]); });
export const DOC19_ST = ST;
const ZS: [number, number][] = [[1, 1.1], [1.1, 1], [1.02, 1.13], [1.12, 1.01]];
const One: React.FC<{i: number; f: number}> = ({i, f}) => { const a = ST[i], b = ST[i + 1] ?? TL.frames; const s = SH[i]; const slide = i > 0 && i % 5 === 3; const k = i === 0 ? 1 : ramp(f, a, a + (slide ? 9 : 5), easeOut); const z = s[3] ?? ZS[i % 4]; const p = clamp01((f - a) / Math.max(40, b - a)); const e = 1 - (1 - p) * (1 - p) * 0.6 - (1 - p) * 0.4; const v = z[0] + (z[1] - z[0]) * e;
  return <AbsoluteFill style={{opacity: slide ? 1 : k, transform: slide ? `translateX(${(1 - k) * (i % 2 ? 1920 : -1920)}px)` : undefined}}><svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, transform: `scale(${v})`, transformOrigin: s[4] ?? '50% 58%'}}>{s[2](ctx(f, a))}</svg></AbsoluteFill>; };
// progress: [line id, year, money text, dollars]
const HD: [string, string, string, number][] = [['a07', '1920', '$0', 10], ['b08', '1920', '$3', 13], ['c03', '1920', '$1,600', 1600], ['c11', '1922', '$100,000', 1e5], ['d08', '1924', '$100,000', 1e5], ['d10', '1925', '$20,000', 2e4], ['e01', '1925', '$800,000', 8e5], ['e05', '1926', '1 BROOM', 10], ['e09', '1929', '$1 MILLION', 1e6], ['f01', '1932', '$1 MILLION', 1e6], ['f10', '1945', '$9 MILLION', 9e6], ['g07', '1970', '$200M', 2e8], ['g09', '1976', '$200M', 2e8], ['h02', '1980', '$700M', 7e8]];
const Mark: React.FC<{o: number; t: string}> = ({o, t}) => o <= 0 ? null : <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o * 0.92}}><Tt x={56} y={72} t="FINN EXPLAINS" s={32} a="start" c={GLD} out={INK} />{t && <Tt x={56} y={110} t={t} s={24} a="start" c={CRM} out={INK} />}</svg>;
const inCard = (f: number) => TL.chapters.some((c) => c.n > 1 && f >= c.f0 - 6 && f <= c.f1 + 5);
const Chrome: React.FC = () => { const f = useCurrentFrame(); const o = inCard(f) ? 0 : 1; const c = [...TL.chapters].reverse().find((x) => x.n > 1 && f >= x.f1); let i = -1; HD.forEach((h, j) => { if (f >= at(h[0], 0.5)) i = j; }); const end = f > at('h17', 1.7) ? 0 : 1; const lg = (v: number) => clamp01(Math.log10(v / 10) / 8);
  const h = HD[i], pr = HD[i - 1] ?? h; const t = h ? ramp(f, at(h[0], 0.5), at(h[0], 0.5) + 12, easeOut) : 0;
  return <><Mark o={o * end} t={c ? c.title : ''} />{h && <Hud year={h[1]} amt={h[2]} k={lg(pr[3]) + (lg(h[3]) - lg(pr[3])) * t} o={o * end * (i === 0 ? t : 1)} pop={1 + Math.sin(t * 3.14) * 0.7} />}</>; };
const CC: [string, string, string][] = [['#4f7a78', '#1c3634', '#a0d8d0'], ['#c98a3a', '#5a2c10', '#ffe0a0'], ['#4a5a6a', '#141c26', '#90a8c0'], ['#2f7a55', '#0e2a1c', '#a0f0c0'], ['#c9702a', '#4a200c', '#ffd090'], ['#3a4a7a', '#0e1428', '#90a8f0'], ['#b5432f', '#4a1410', '#ffc0a0']];
const Card: React.FC<{n: number; title: string; d: number}> = ({n, title, d}) => { const f = useCurrentFrame(); const k = ramp(f, 0, 8, easeOut), x = ramp(f, d - 8, d, easeOut); const c = CC[(n - 2) % 7]; const r = ramp(f, 3, 26, easeOut); return <AbsoluteFill style={{transform: `translateY(${(1 - k) * -1080 + x * 1080}px)`}}><svg width={1920} height={1080}><Flat a={c[0]} b={c[1]} ray={c[2]} /><Bill x={-250 + r * 1210} y={390} s={1.05} rot={(1 - r) * 300 - 5} /><Tt x={960} y={690} t={title} s={Math.min(150, 2300 / title.length)} c={CRM} out={INK} k={ramp(f, 9, 18, easeOutBack)} /><Tt x={960} y={800} t={'PART ' + n + ' OF 8'} s={58} c={GLD} o={ramp(f, 14, 22)} /><Moth x={1500 - r * 60} y={420} s={0.9} /></svg></AbsoluteFill>; };
export const Doc19Full: React.FC<{withAudio?: boolean}> = ({withAudio}) => { const f = useCurrentFrame(); let i = 0; while (i + 1 < ST.length && f >= ST[i + 1]) i++;
  return <AbsoluteFill style={{background: '#160e08'}}>{i > 0 && f < ST[i] + 10 && <One i={i - 1} f={f} />}<One i={i} f={f} />
    {TL.chapters.filter((c) => c.n > 1).map((c) => <Sequence key={c.n} from={c.f0 - 6} durationInFrames={c.f1 - c.f0 + 14}><Card n={c.n} title={c.title} d={c.f1 - c.f0 + 14} /></Sequence>)}
    <Vignette strength={0.35} /><FastGrain opacity={0.035} /><Chrome />{withAudio && <Audio src={staticFile('doc19/full_mix.wav')} />}</AbsoluteFill>; };
