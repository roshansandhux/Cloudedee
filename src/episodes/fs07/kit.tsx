// FINN STICKS #7 "COSIGN." – silent-film kit: on-screen text (white story lines, red Shadow words that break apart),
// MONTH counter, text cards, title, and the sets (contract macro, rooftop, bus stop, loan office, night room, showroom).
import React from 'react';
import {AbsoluteFill, interpolate, useVideoConfig} from 'remotion';
import {OUT} from '../../finnsticks/characters';
import {Glow, Rain} from '../../finnsticks/kit';
import {HAND_FONT, SUB_FONT, TITLE_FONT} from '../../lib/theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const WHITE = '#F0F0EB';
const RED = '#FF4433';

// ───────────────────────── on-screen text ─────────────────────────
const usePortrait = () => {
  const {width, height} = useVideoConfig();
  return height > width;
};
/** White story line, bottom centre. t = frames since it appeared, dur = frames on screen. */
export const Caption: React.FC<{text: string; t: number; dur: number; bottom?: number; top?: number; size?: number}> = ({text, t, dur, bottom: b0 = 92, top, size: s0 = 50}) => {
  const portrait = usePortrait();
  if (t < 0 || t > dur) return null;
  // 9:16 Shorts: bigger, and above the YouTube buttons/title strip
  const size = portrait ? s0 * 1.25 : s0;
  const bottom = portrait && top === undefined ? 430 : b0;
  const o = interpolate(t, [0, 15], [0, 1], clamp) * interpolate(t, [dur - 12, dur], [1, 0], clamp);
  const y = interpolate(t, [0, 15], [8, 0], clamp);
  return (
    <AbsoluteFill style={{justifyContent: top === undefined ? 'flex-end' : 'flex-start', alignItems: 'center', paddingBottom: bottom, paddingTop: top ?? 0, pointerEvents: 'none'}}>
      <div style={{fontFamily: HAND_FONT, fontWeight: 700, fontSize: size, color: WHITE, opacity: o, transform: `translateY(${y}px)`, textAlign: 'center', maxWidth: portrait ? 960 : 1500, lineHeight: 1.2, background: 'rgba(0,0,0,0.88)', padding: '2px 16px 6px', borderRadius: 6}}>{text}</div>
    </AbsoluteFill>
  );
};

/** Shadow's words: red, lowercase, near him (screen px). At the end every letter drifts, spins and fades (~2 s). */
export const Whisper: React.FC<{text: string; t: number; dur: number; x: number; y: number; size?: number; align?: 'left' | 'center' | 'right'; purple?: boolean}> = ({text, t, dur, x: x0, y: y0, size: s0 = 54, align: a0 = 'center', purple}) => {
  const BREAK = 60;
  const portrait = usePortrait();
  // 9:16 Shorts see the middle of the 16:9 frame ×1.5: map the spot, keep the whole word on screen
  const size = portrait ? s0 * 1.2 : s0;
  const hw = text.length * size * 0.27;
  const align = portrait ? 'center' : a0;
  const ax = a0 === 'left' ? x0 + hw / 1.2 : a0 === 'right' ? x0 - hw / 1.2 : x0;
  const x = portrait ? Math.min(1040 - hw, Math.max(40 + hw, 540 + (ax - 960) * 1.5)) : x0;
  const y = portrait ? Math.min(1380, Math.max(300, (y0 + 100) * 1.5)) : y0;
  if (t < 0 || t > dur + BREAK) return null;
  const tin = interpolate(t, [0, 12], [0, 1], clamp);
  const k = Math.max(0, t - dur) / BREAK; // 0..1 breaking
  const chars = text.split('');
  const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0%';
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}, -50%)`, whiteSpace: 'pre', fontFamily: HAND_FONT, fontWeight: 700, fontSize: size, color: purple ? '#c58cff' : RED, WebkitTextStroke: '7px #000', paintOrder: 'stroke fill', textShadow: purple ? '0 0 14px rgba(170,80,255,0.8), 0 0 34px rgba(140,40,255,0.4)' : '0 0 14px rgba(255,40,20,0.75), 0 0 34px rgba(255,0,0,0.35)', opacity: tin, pointerEvents: 'none'}}>
      {chars.map((c, i) => {
        const r = Math.sin(i * 12.9898 + text.length) * 43758.5453;
        const rnd = r - Math.floor(r);
        const delay = (i / chars.length) * 0.35;
        const kk = Math.max(0, Math.min(1, (k - delay) / (1 - delay + 0.0001)));
        const e = kk * kk;
        return (
          <span key={i} style={{display: 'inline-block', transform: `translate(${(rnd - 0.3) * 120 * e}px, ${(-30 - rnd * 90) * e}px) rotate(${(rnd - 0.5) * 300 * e}deg)`, opacity: 1 - kk}}>
            {c}
          </span>
        );
      })}
    </div>
  );
};

/** "MONTH N" counter, top-left. pop = frames since the number changed (click pop). */
export const Counter: React.FC<{label: string; pop?: number; o?: number}> = ({label, pop = 99, o = 1}) => {
  const sc = 1 + 0.25 * Math.max(0, 1 - pop / 8);
  const portrait = usePortrait();
  return (
    <div style={{position: 'absolute', left: portrait ? 70 : 90, top: portrait ? 190 : 64, fontFamily: HAND_FONT, fontWeight: 700, fontSize: portrait ? 52 : 40, color: '#e4e2dc', opacity: o, transform: `scale(${sc})`, transformOrigin: 'left center', letterSpacing: 2, textShadow: '0 2px 8px #000'}}>
      {label}
    </div>
  );
};

/** Black card with lines that appear one after another. */
export const LinesCard: React.FC<{t: number; lines: {text: string; at: number; red?: boolean}[]; dur: number; size?: number}> = ({t, lines, dur, size = 76}) => {
  const out = interpolate(t, [dur - 10, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 18}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(40,30,40,0.35) 0%, rgba(0,0,0,1) 70%)'}} />
      {lines.map((l, i) => {
        const o = interpolate(t - l.at, [0, 14], [0, 1], clamp) * out;
        return (
          <div key={i} style={{position: 'relative', fontFamily: HAND_FONT, fontWeight: 700, fontSize: size, color: l.red ? RED : WHITE, opacity: o, transform: `translateY(${interpolate(t - l.at, [0, 14], [10, 0], clamp)}px)`, textShadow: l.red ? '0 0 18px rgba(255,40,20,0.7)' : 'none'}}>
            {l.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Title: one word, red wavy underline drawing left → right, small subtitle. */
export const TitleCard: React.FC<{t: number; word: string; sub?: string; dur: number; cta?: string}> = ({t, word, sub, dur, cta}) => {
  const o = interpolate(t, [0, 12], [0, 1], clamp) * interpolate(t, [dur - 12, dur], [1, 0], clamp);
  const draw = interpolate(t, [10, 40], [0, 1], clamp);
  const wave = Array.from({length: 41}, (_, i) => `${i === 0 ? 'M' : 'L'} ${i * 20} ${20 + Math.sin(i * 0.9) * 9}`).join(' ');
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(60,10,14,0.35) 0%, rgba(0,0,0,1) 65%)'}} />
      <div style={{opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${1 + t * 0.0007})`}}>
        <div style={{fontFamily: TITLE_FONT, fontSize: 300, color: WHITE, letterSpacing: 24, lineHeight: 1}}>{word}</div>
        <svg width={800} height={44} viewBox="0 0 800 44" style={{marginTop: 4}}>
          <path d={wave} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: 'drop-shadow(0 0 8px rgba(255,40,20,0.7))'}} />
        </svg>
        {cta && <div style={{fontFamily: HAND_FONT, fontWeight: 700, fontSize: 64, color: RED, marginTop: 30, opacity: interpolate(t, [34, 50], [0, 1], clamp), textShadow: '0 0 18px rgba(255,40,20,0.6)'}}>{cta}</div>}
        {sub && <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 30, color: '#b9b4ad', letterSpacing: 8, marginTop: 26, opacity: interpolate(t, [30, 46], [0, 1], clamp)}}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ───────────────────────── props ─────────────────────────
/** "Finn" signature as one handwritten stroke, drawn 0..1. Local coords ≈ 0..420 × -60..60. */
export const SIGNATURE = 'M 10 40 Q 20 -40 40 -50 Q 60 -55 70 -40 M 20 0 Q 45 -8 70 -4 M 40 -40 Q 30 10 35 45 Q 50 10 80 0 Q 95 -6 98 10 Q 100 30 110 30 Q 128 24 132 0 Q 128 -10 140 30 Q 150 0 170 -2 Q 186 -2 186 30 Q 196 0 214 -2 Q 232 -2 230 30 Q 240 40 270 20 Q 330 -20 410 -10';
export const Signature: React.FC<{x: number; y: number; draw: number; s?: number; color?: string}> = ({x, y, draw, s = 1, color = '#1d2a6a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={SIGNATURE} stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    <circle cx={135} cy={-28} r={4.5} fill={color} opacity={draw > 0.55 ? 1 : 0} />
  </g>
);

/** Where the pen tip is while signing (approximate along the stroke) – local signature coords. */
export const penTip = (draw: number): {x: number; y: number} => ({x: 10 + draw * 400, y: Math.sin(draw * 28) * 26});

/** Ballpoint pen, tip at (0,0), pointing down-left. */
export const Pen: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -35}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 L -8 -30 L 8 -30 Z" fill="#c9c9cf" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-14} y={-120} width={28} height={92} rx={6} fill="#24243a" stroke={OUT} strokeWidth={5} />
    <rect x={-16} y={-430} width={32} height={316} rx={12} fill="#2c3a8a" stroke={OUT} strokeWidth={6} />
    <rect x={-11} y={-420} width={8} height={290} rx={4} fill="#fff" opacity={0.25} />
    <rect x={10} y={-420} width={10} height={120} rx={4} fill="#c0c4d6" stroke={OUT} strokeWidth={4} />
  </g>
);

/** Contract page (macro). Field "CO-SIGNER" with line; centre (0,0) = start of signature line. */
export const Contract: React.FC<{x: number; y: number; s?: number; rot?: number; sign?: number; second?: number}> = ({x, y, s = 1, rot = -3, sign = 0, second = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-640} y={-720} width={1300} height={1300} fill="#efe8da" stroke={OUT} strokeWidth={8} />
    <rect x={-640} y={-720} width={1300} height={1300} fill="url(#ctr-shade)" />
    <defs>
      <linearGradient id="ctr-shade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity={0.25} />
        <stop offset="1" stopColor="#000" stopOpacity={0.18} />
      </linearGradient>
    </defs>
    <text x={-560} y={-600} fontFamily={SUB_FONT} fontWeight={800} fontSize={44} fill="#2a2433">AUTO LOAN AGREEMENT</text>
    {Array.from({length: 9}).map((_, i) => (
      <rect key={i} x={-560} y={-540 + i * 46} width={[1040, 980, 1060, 900, 1010, 1040, 760, 990, 640][i]} height={14} rx={7} fill="#b8b0a2" />
    ))}
    <text x={-560} y={-90} fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#2a2433">BORROWER</text>
    <path d="M -560 -20 L -60 -20" stroke={OUT} strokeWidth={4} />
    <g opacity={second}>
      <path d="M -540 -70 Q -500 -130 -470 -60 Q -440 -10 -400 -80 Q -360 -120 -330 -50 Q -300 -30 -260 -60" stroke="#1d2a6a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <text x={-560} y={20} fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#6a6258">LEO MARSH</text>
    </g>
    <text x={-20} y={-90} fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#b3121f">CO-SIGNER (GUARANTOR)</text>
    <text x={-20} y={-50} fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#6a6258">If the borrower doesn't pay, YOU pay.</text>
    <text x={-30} y={-6} fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#2a2433">X</text>
    <path d="M 0 20 L 520 20" stroke={OUT} strokeWidth={4} />
    <Signature x={30} y={-10} draw={sign} s={1.15} />
  </g>
);

/** White glove gripping (macro), center = grip point. */
export const GloveGrip: React.FC<{x: number; y: number; s?: number; shake?: number; frame: number}> = ({x, y, s = 1, shake = 0, frame}) => {
  const dx = Math.sin(frame * 1.7) * shake * 3;
  const dy = Math.cos(frame * 2.3) * shake * 2;
  return (
    <g transform={`translate(${x + dx} ${y + dy}) scale(${s})`}>
      <path d="M 40 60 Q 200 140 420 160 L 420 320 Q 180 300 -20 150 Z" fill="#fbf8f0" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={0} cy={40} rx={110} ry={90} fill="#fbf8f0" stroke={OUT} strokeWidth={8} />
      <path d="M -60 0 Q -40 60 10 70 M -20 -30 Q 10 30 50 40" stroke={OUT} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
      <ellipse cx={-30} cy={0} rx={30} ry={18} fill="#fff" opacity={0.6} />
    </g>
  );
};

/** Shadow's claw fingertips creeping in (macro). */
export const ClawTips: React.FC<{x: number; y: number; s?: number; frame: number; o?: number}> = ({x, y, s = 1, frame, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Glow x={-40} y={0} r={260} color="#ff1a1a" o={0.35} id="claw-gl" />
    <path d="M 400 -120 Q 120 -100 40 -40 Q 120 30 400 60 Z" fill="#0a0608" stroke="#ff2b2b" strokeWidth={3} />
    {[-50, -16, 18, 50].map((o2, i) => {
      const tw = Math.sin(frame / 9 + i) * 6;
      return <path key={i} d={`M 80 ${o2 * 0.8} Q ${-40} ${o2 * 1.2 + tw} ${-150 - (i % 2) * 30} ${o2 * 1.6 + tw * 1.5} L ${-140 - (i % 2) * 30} ${o2 * 1.6 + 12 + tw} Q ${-30} ${o2 * 1.2 + 14} 80 ${o2 * 0.8 + 18} Z`} fill="#0a0608" stroke="#ff2b2b" strokeWidth={3} strokeLinejoin="round" />;
    })}
  </g>
);

// ───────────────────────── sets (world space 1920×1080, floor ≈ 905) ─────────────────────────
/** Rooftop at golden hour, city skyline. warm 0..1 (1 = golden). */
export const Rooftop: React.FC<{frame: number; warm?: number}> = ({frame, warm = 1}) => (
  <g>
    <defs>
      <linearGradient id="rt-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a2c58" />
        <stop offset="0.55" stopColor="#d9725a" />
        <stop offset="1" stopColor="#f6c06a" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1300} fill="url(#rt-sky)" />
    <circle cx={1380} cy={560} r={120} fill="#ffd68a" opacity={0.9 * warm} />
    <Glow x={1380} y={560} r={600} color="#ffb060" o={0.5 * warm} id="rt-sun" />
    {/* far skyline */}
    {Array.from({length: 22}).map((_, i) => {
      const w = 70 + ((i * 37) % 60);
      const h = 160 + ((i * 53) % 220);
      const x = -300 + i * 120;
      return <rect key={i} x={x} y={700 - h} width={w} height={h + 200} fill="#7a4a5e" opacity={0.75} />;
    })}
    {/* near skyline with windows */}
    {Array.from({length: 12}).map((_, i) => {
      const w = 150 + ((i * 41) % 80);
      const h = 220 + ((i * 71) % 200);
      const x = -320 + i * 230;
      return (
        <g key={i}>
          <rect x={x} y={760 - h} width={w} height={h + 200} fill="#4a2e42" stroke={OUT} strokeWidth={4} />
          {Array.from({length: Math.floor(h / 60)}).map((_, r) =>
            [0, 1, 2].map((c) => ((i + r + c) % 3 === 0 ? <rect key={`${r}${c}`} x={x + 20 + c * 44} y={790 - h + r * 60} width={22} height={30} fill="#ffcf7a" opacity={0.75 + 0.25 * Math.sin(frame / 40 + r + c)} /> : null)),
          )}
        </g>
      );
    })}
    {/* water tower */}
    <g transform="translate(260 520)">
      <rect x={-70} y={-120} width={140} height={150} rx={12} fill="#6b4a3a" stroke={OUT} strokeWidth={5} />
      <path d="M -80 -120 L 0 -180 L 80 -120 Z" fill="#5a3c30" stroke={OUT} strokeWidth={5} />
      <path d="M -60 30 L -70 200 M 60 30 L 70 200" stroke={OUT} strokeWidth={8} />
    </g>
    {/* roof floor + ledge */}
    <rect x={-400} y={840} width={2720} height={300} fill="#5a4652" />
    <rect x={-400} y={830} width={2720} height={26} fill="#7a6270" stroke={OUT} strokeWidth={5} />
    <rect x={-400} y={905} width={2720} height={200} fill="#3e2f38" />
    {/* railing behind */}
    <path d="M -400 690 L 2320 690" stroke={OUT} strokeWidth={9} />
    {Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${-380 + i * 100} 690 L ${-380 + i * 100} 832`} stroke={OUT} strokeWidth={6} />)}
  </g>
);

/** Pizza box between friends. */
export const PizzaBox: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 L 110 0 L 130 -26 L -90 -26 Z" fill="#e8d0a0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -90 -26 L 130 -26 L 100 -150 L -110 -140 Z" fill="#d8bc86" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={-10} r={0} />
    <path d="M -60 -14 L 60 -14" stroke="#c0452a" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Polaroid memory: kids at a lemonade stand. children drawn inside (local 0,0 = photo centre). */
export const Polaroid: React.FC<{x: number; y: number; s?: number; rot?: number; children?: React.ReactNode; caption?: string}> = ({x, y, s = 1, rot = -4, children, caption}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-380} y={-360} width={760} height={800} fill="#f6f2e8" stroke={OUT} strokeWidth={8} />
    <clipPath id="pol-clip">
      <rect x={-340} y={-320} width={680} height={600} />
    </clipPath>
    <g clipPath="url(#pol-clip)">
      <rect x={-340} y={-320} width={680} height={600} fill="#f2c98a" />
      <rect x={-340} y={60} width={680} height={240} fill="#9cc47a" />
      <circle cx={220} cy={-200} r={70} fill="#fff1b0" />
      {children}
      <rect x={-340} y={-320} width={680} height={600} fill="#e0a050" opacity={0.18} />
    </g>
    {caption && (
      <text x={0} y={380} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#3a3040">
        {caption}
      </text>
    )}
  </g>
);

export const LemonadeStand: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-160} width={340} height={160} fill="#f5e6b8" stroke={OUT} strokeWidth={6} />
    <rect x={-190} y={-180} width={380} height={28} fill="#e9b949" stroke={OUT} strokeWidth={6} />
    <text x={0} y={-90} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={42} fill="#c0392b">LEMONADE</text>
    <text x={0} y={-40} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#2a2433">25¢</text>
    <rect x={-120} y={-230} width={40} height={50} fill="#fff59a" stroke={OUT} strokeWidth={4} opacity={0.9} />
  </g>
);

/** Rainy bus stop at dawn. busX = bus front position (bus drives right → off). */
export const BusStop: React.FC<{frame: number; busX: number}> = ({frame, busX}) => (
  <g>
    <defs>
      <linearGradient id="bs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a3346" />
        <stop offset="1" stopColor="#6a6f84" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1300} fill="url(#bs-sky)" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-300 + i * 260} y={300 + ((i * 47) % 140)} width={200} height={700} fill="#3c4256" stroke="#22252f" strokeWidth={4} />
    ))}
    <rect x={-400} y={760} width={2720} height={150} fill="#55596a" />
    <rect x={-400} y={890} width={2720} height={30} fill="#8a8c96" stroke={OUT} strokeWidth={5} />
    <rect x={-400} y={918} width={2720} height={300} fill="#2e313c" />
    {/* puddles */}
    {[300, 1100, 1600].map((px, i) => (
      <ellipse key={i} cx={px} cy={960 + i * 14} rx={140} ry={16} fill="#8fa4c8" opacity={0.35 + 0.1 * Math.sin(frame / 8 + i)} />
    ))}
    {/* shelter */}
    <g transform="translate(560 905)">
      <rect x={-260} y={-470} width={520} height={30} fill="#3a3f4e" stroke={OUT} strokeWidth={6} />
      <rect x={-250} y={-440} width={14} height={440} fill="#3a3f4e" stroke={OUT} strokeWidth={4} />
      <rect x={236} y={-440} width={14} height={440} fill="#3a3f4e" stroke={OUT} strokeWidth={4} />
      <rect x={-236} y={-430} width={472} height={330} fill="#a8c0e0" opacity={0.18} stroke="#c8d4e8" strokeWidth={3} />
      <rect x={-200} y={-120} width={400} height={22} fill="#5a5f70" stroke={OUT} strokeWidth={4} />
      <rect x={-300} y={-560} width={90} height={90} rx={45} fill="#2e6ac0" stroke={OUT} strokeWidth={5} />
      <text x={-255} y={-500} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill="#fff">BUS</text>
    </g>
    {/* bus */}
    <g transform={`translate(${busX} 905)`}>
      <rect x={-900} y={-420} width={900} height={380} rx={30} fill="#d9a43a" stroke={OUT} strokeWidth={7} />
      {Array.from({length: 6}).map((_, i) => <rect key={i} x={-860 + i * 140} y={-380} width={110} height={120} rx={10} fill="#3e4a63" stroke={OUT} strokeWidth={4} />)}
      <rect x={-900} y={-200} width={900} height={20} fill="#b07e22" />
      {[-720, -170].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-30} r={60} fill="#1c1c22" stroke={OUT} strokeWidth={6} />
          <circle cx={wx} cy={-30} r={22} fill="#8a8a92" />
        </g>
      ))}
      <rect x={-20} y={-180} width={26} height={40} fill="#ff4a3a" opacity={0.9} />
      <Glow x={-10} y={-160} r={90} color="#ff3a2a" o={0.5} id="bus-tl" />
    </g>
    <Rain x={-400} y={-300} w={2720} h={1300} frame={frame} n={120} />
  </g>
);

/** Bank loan office. denied 0..1 stamps the screen. */
export const LoanOffice: React.FC<{frame: number; denied: number; brand?: string; form?: string; who?: string; extra?: string; wall?: string}> = ({denied, brand = 'CITYLINE BANK', form = 'AUTO LOAN APPLICATION', who = 'Applicant: Leo Marsh', extra, wall = '#3c4a52'}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill={wall} />
    <rect x={-400} y={-300} width={2720} height={620} fill="#46555e" />
    {[300, 900, 1500].map((wx) => (
      <g key={wx}>
        <rect x={wx - 130} y={120} width={260} height={300} fill="#8fb0c4" opacity={0.45} stroke={OUT} strokeWidth={6} />
        <path d={`M ${wx} 120 L ${wx} 420 M ${wx - 130} 270 L ${wx + 130} 270`} stroke={OUT} strokeWidth={5} />
      </g>
    ))}
    <text x={1500} y={80} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={40} fill="#c8d4da" letterSpacing={6}>{brand}</text>
    <rect x={-400} y={880} width={2720} height={300} fill="#2a3238" />
    {/* desk */}
    <rect x={820} y={640} width={760} height={40} fill="#6a4a36" stroke={OUT} strokeWidth={6} />
    <rect x={850} y={680} width={700} height={225} fill="#563a2a" stroke={OUT} strokeWidth={6} />
    {/* monitor facing camera */}
    <g transform="translate(1180 450)">
      <rect x={-180} y={-130} width={360} height={240} rx={12} fill="#14161c" stroke={OUT} strokeWidth={6} />
      <rect x={-164} y={-114} width={328} height={208} fill="#e8eef2" />
      <text x={0} y={-72} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#2a2433">{form}</text>
      <text x={0} y={-40} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#6a6258">{who}</text>
      {extra ? <text x={0} y={-6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#b3121f">{extra}</text> : <rect x={-120} y={-20} width={240} height={10} rx={5} fill="#c4c8cc" />}
      <rect x={-120} y={0} width={200} height={10} rx={5} fill="#c4c8cc" />
      <g opacity={denied} transform={`translate(0 52) rotate(-8) scale(${1 + (1 - denied) * 0.8})`}>
        <rect x={-130} y={-38} width={260} height={76} rx={8} fill="none" stroke="#d01e2a" strokeWidth={8} />
        <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill="#d01e2a" letterSpacing={6}>DENIED</text>
      </g>
      <rect x={-30} y={110} width={60} height={60} fill="#2a2c34" stroke={OUT} strokeWidth={5} />
    </g>
  </g>
);

/** Finn's room at night: bed (right), window with moon, phone glow. */
export const NightRoom: React.FC<{frame: number; glow?: number; red?: number}> = ({frame, glow = 1, red = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#1c1a26" />
    <rect x={-400} y={880} width={2720} height={300} fill="#141219" />
    {/* window */}
    <g transform="translate(420 380)">
      <rect x={-170} y={-200} width={340} height={360} fill="#22304e" stroke={OUT} strokeWidth={8} />
      <circle cx={70} cy={-90} r={46} fill="#e8ecf6" opacity={0.85} />
      <Glow x={70} y={-90} r={220} color="#a8c0ff" o={0.25} id="nr-moon" />
      <path d="M 0 -200 L 0 160 M -170 -20 L 170 -20" stroke={OUT} strokeWidth={8} />
    </g>
    {/* poster */}
    <rect x={760} y={200} width={200} height={270} fill="#3a3350" stroke={OUT} strokeWidth={6} />
    <circle cx={860} cy={320} r={60} fill="#5a4a78" />
    {/* bed */}
    <g transform="translate(1280 905)">
      <rect x={-380} y={-170} width={760} height={110} rx={20} fill="#3c4466" stroke={OUT} strokeWidth={7} />
      <rect x={-380} y={-200} width={760} height={50} rx={18} fill="#5a6488" stroke={OUT} strokeWidth={6} />
      <rect x={250} y={-270} width={130} height={70} rx={30} fill="#d8d4e0" stroke={OUT} strokeWidth={6} />
      <rect x={-400} y={-330} width={40} height={330} rx={8} fill="#4a3a30" stroke={OUT} strokeWidth={6} />
      <rect x={-380} y={-60} width={30} height={60} fill="#4a3a30" stroke={OUT} strokeWidth={5} />
      <rect x={350} y={-60} width={30} height={60} fill="#4a3a30" stroke={OUT} strokeWidth={5} />
    </g>
    {red > 0 && <Glow x={1500} y={500} r={700} color="#ff1a2a" o={0.35 * red} id="nr-red" />}
    {glow > 0 && <Glow x={1200} y={560} r={380} color="#8fb8ff" o={0.0} id="nr-ph" />}
    <rect x={-400} y={-300} width={2720} height={1300} fill="#000" opacity={0.15 + 0.03 * Math.sin(frame / 50)} />
  </g>
);

/** Car side view (Leo's first car). */
export const Car: React.FC<{x: number; y: number; s?: number; color?: string; frame: number; moving?: boolean}> = ({x, y, s = 1, color = '#c0392b', frame, moving}) => {
  const spin = moving ? frame * 20 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={400} ry={20} fill="#000" opacity={0.3} />
      <path d="M -380 -60 Q -390 -150 -300 -160 L -180 -170 Q -120 -270 20 -275 Q 150 -275 220 -170 L 340 -150 Q 400 -140 395 -60 Z" fill={color} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -150 -175 Q -100 -250 10 -252 L 10 -175 Z" fill="#9fc0d8" stroke={OUT} strokeWidth={6} />
      <path d="M 40 -252 Q 140 -250 190 -175 L 40 -175 Z" fill="#9fc0d8" stroke={OUT} strokeWidth={6} />
      <path d="M -300 -120 L 360 -120" stroke="#fff" strokeWidth={5} opacity={0.25} />
      <rect x={350} y={-130} width={40} height={24} rx={6} fill="#ffe8a0" stroke={OUT} strokeWidth={4} />
      {[-230, 230].map((wx) => (
        <g key={wx} transform={`translate(${wx} -50) rotate(${spin})`}>
          <circle r={70} fill="#1c1c22" stroke={OUT} strokeWidth={7} />
          <circle r={30} fill="#9a9aa4" stroke={OUT} strokeWidth={4} />
          <path d="M -30 0 L 30 0 M 0 -30 L 0 30" stroke={OUT} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
};

/** Car dealership: glass wall (left, reflections), bright floor, balloons, desk. */
export const Showroom: React.FC<{frame: number; refl?: React.ReactNode}> = ({frame, refl}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#e7e2d8" />
    <rect x={-400} y={880} width={2720} height={300} fill="#cfc8bc" />
    <path d="M -400 905 L 2320 905" stroke="#b8b0a2" strokeWidth={4} />
    {/* glass wall left */}
    <g>
      <rect x={-400} y={-100} width={900} height={1005} fill="#a8c4d8" opacity={0.55} />
      {[0, 300, 600].map((gx) => <path key={gx} d={`M ${-400 + gx} -100 L ${-400 + gx} 905`} stroke="#6a7a88" strokeWidth={10} />)}
      <path d="M -350 100 L -150 -50 M -300 400 L 0 150" stroke="#fff" strokeWidth={14} opacity={0.35} />
      {refl}
    </g>
    <text x={1300} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill="#c0392b" letterSpacing={10}>SUNNY AUTOS</text>
    {/* balloons */}
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${1780 + i * 50} ${360 + Math.sin(frame / 20 + i) * 10})`}>
        <path d={`M 0 40 Q ${10 * Math.sin(frame / 15 + i)} 260 0 520`} stroke="#555" strokeWidth={2} fill="none" />
        <ellipse cx={0} cy={0} rx={44} ry={54} fill={['#e74c3c', '#f1c40f', '#3498db'][i]} stroke={OUT} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** Phone chat screen (inside PhoneInsert). n = messages shown; typing = draft text Finn is typing. */
export const ChatScreen: React.FC<{n: number; msgs: {me?: boolean; text: string}[]; title: string; draft?: string; pop?: number}> = ({n, msgs, title, draft, pop = 99}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#151b2b" />
    <rect x={-246} y={-476} width={492} height={120} rx={44} fill="#1b2234" />
    <circle cx={-170} cy={-410} r={26} fill="#6f9fd2" stroke="#2c3e66" strokeWidth={4} />
    <text x={-130} y={-400} fontFamily={SUB_FONT} fontWeight={800} fontSize={32} fill="#f2f4fa">{title}</text>
    {msgs.slice(0, n).map((m, i) => {
      const yy = -290 + i * 124;
      const w = Math.min(440, 44 + m.text.length * 19);
      const sc = i === n - 1 ? 0.6 + 0.4 * Math.min(1, pop / 6) : 1;
      return (
        <g key={i} transform={`translate(${m.me ? 226 - w : -226} ${yy}) scale(${sc})`}>
          <rect x={0} y={-46} width={w} height={92} rx={32} fill={m.me ? '#3478f6' : '#323a52'} />
          <text x={22} y={13} fontFamily={HAND_FONT} fontWeight={700} fontSize={m.text.length > 26 ? 30 : 36} fill="#f2f4fa">{m.text}</text>
        </g>
      );
    })}
    <rect x={-220} y={380} width={440} height={64} rx={32} fill="#1b2234" stroke="#3a4560" strokeWidth={3} />
    <text x={-190} y={422} fontFamily={HAND_FONT} fontWeight={700} fontSize={28} fill={draft ? '#f2f4fa' : '#6a7490'}>{draft || 'Message'}</text>
  </g>
);

/** Apartment mailbox wall (insert). open 0..1 = envelope slides out. */
export const Mailbox: React.FC<{x: number; y: number; open: number; frame: number; eyes?: number}> = ({x, y, open, frame, eyes = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-700} y={-420} width={1400} height={840} fill="#4a4e5a" stroke={OUT} strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => {
      const cx = -560 + (i % 4) * 373;
      const cy = -300 + Math.floor(i / 4) * 280;
      const me = i === 5;
      return (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <rect x={-150} y={-100} width={300} height={220} rx={10} fill={me ? '#7a8090' : '#666b78'} stroke={OUT} strokeWidth={6} />
          <rect x={-110} y={-70} width={220} height={26} rx={6} fill="#1a1c22" />
          <rect x={-60} y={40} width={120} height={36} rx={6} fill="#f2efe6" stroke={OUT} strokeWidth={4} />
          <text x={0} y={68} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#2a2433">{me ? '4B · FINN' : `${['1A', '1B', '2A', '2B', '3A', '4B', '3B', '4A', '5A', '5B', '6A', '6B'][i]}`}</text>
          {me && eyes > 0 && (
            <g opacity={eyes}>
              {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 36} cy={-57} rx={16} ry={6} fill="#ff2b2b" style={{filter: 'drop-shadow(0 0 6px #ff1a1a)'}} />)}
            </g>
          )}
          {me && (
            <g transform={`translate(0 ${-57 - open * 150}) rotate(${-4 + Math.sin(frame / 20) * 1.5})`} opacity={open > 0 ? 1 : 0}>
              <rect x={-130} y={-80} width={260} height={150} fill="#f4efe2" stroke={OUT} strokeWidth={5} />
              <rect x={-130} y={-80} width={260} height={40} fill="#d01e2a" />
              <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#fff" letterSpacing={3}>PAST DUE</text>
              <text x={0} y={0} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#2a2433">NOTICE TO CO-SIGNER</text>
              <text x={0} y={34} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#55505c">Finn · Account: Leo Marsh</text>
            </g>
          )}
        </g>
      );
    })}
  </g>
);

// ───────────────────────── act 2 / act 3 pieces ─────────────────────────
/** Phone: outgoing call screen. */
export const CallScreen: React.FC<{name: string; state: 'calling' | 'noanswer'; frame: number}> = ({name, state, frame}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#141a28" />
    <circle cx={0} cy={-200} r={110} fill="#6f9fd2" stroke="#2c3e66" strokeWidth={8} />
    <path d="M -110 -228 Q -104 -300 0 -304 Q 104 -300 110 -228 Z" fill="#2c3e66" />
    <text x={0} y={-30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={52} fill="#f2f4fa">{name}</text>
    <text x={0} y={30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={32} fill={state === 'noanswer' ? '#ff6a5a' : '#9aa4c0'}>
      {state === 'calling' ? `calling${'.'.repeat(1 + (Math.floor(frame / 10) % 3))}` : 'No answer'}
    </text>
    <circle cx={0} cy={330} r={62} fill="#e03a3a" />
    <path d="M -30 330 Q 0 310 30 330" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

/** Phone: banking app – pay the co-signed loan. */
export const PayScreen: React.FC<{paid: number; amount: string}> = ({paid, amount}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f2f4f7" />
    <rect x={-246} y={-476} width={492} height={140} rx={44} fill="#1f4e8c" />
    <rect x={-246} y={-400} width={492} height={64} fill="#1f4e8c" />
    <text x={0} y={-386} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#fff">CITYLINE BANK</text>
    <text x={-200} y={-250} fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill="#2a2433">Auto loan · Leo Marsh</text>
    <text x={-200} y={-212} fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#b3121f">You are the co-signer</text>
    <text x={-200} y={-120} fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#6a6470">Payment due</text>
    <text x={-200} y={-50} fontFamily={SUB_FONT} fontWeight={800} fontSize={80} fill="#1c1820">{amount}</text>
    <rect x={-200} y={80} width={400} height={100} rx={50} fill={paid > 0.5 ? '#2a9d55' : '#1f4e8c'} />
    <text x={0} y={145} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={38} fill="#fff">{paid > 0.5 ? 'PAID ✓' : 'PAY NOW'}</text>
  </g>
);

/** Phone: credit score gauge. score number, late = warning row. */
export const ScoreScreen: React.FC<{score: number; late: number; good?: boolean}> = ({score, late, good}) => {
  const t = Math.max(0, Math.min(1, (score - 300) / 550));
  const a = Math.PI * (1 - t);
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f6f4ef" />
      <text x={0} y={-370} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#2a2433">Credit score</text>
      <g transform="translate(0 -60)">
        {[0, 1, 2, 3, 4].map((i) => {
          const a0 = Math.PI * (1 - i / 5);
          const a1 = Math.PI * (1 - (i + 1) / 5);
          return <path key={i} d={`M ${Math.cos(a0) * 190} ${-Math.sin(a0) * 190} A 190 190 0 0 1 ${Math.cos(a1) * 190} ${-Math.sin(a1) * 190}`} stroke={['#d0342c', '#e8772e', '#e8c22e', '#8cc84b', '#2a9d55'][i]} strokeWidth={40} fill="none" />;
        })}
        <path d={`M 0 0 L ${Math.cos(a) * 160} ${-Math.sin(a) * 160}`} stroke="#2a2433" strokeWidth={10} strokeLinecap="round" />
        <circle r={18} fill="#2a2433" />
        <text x={0} y={110} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={110} fill={good ? '#2a9d55' : score < 680 ? '#d0342c' : '#2a2433'}>{Math.round(score)}</text>
      </g>
      <g opacity={late}>
        <rect x={-220} y={160} width={440} height={150} rx={20} fill="#fde3e0" stroke="#d0342c" strokeWidth={4} />
        <text x={0} y={215} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#b3121f">LATE PAYMENT REPORTED</text>
        <text x={0} y={262} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#55505c">Auto loan · you: co-signer</text>
      </g>
    </g>
  );
};

/** Glass savings jar (world). level 0..1. */
export const Jar: React.FC<{x: number; y: number; s?: number; level: number; label: string; amount: string}> = ({x, y, s = 1, level, label, amount}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-260} width={180} height={260} rx={30} fill="#cfe6f0" opacity={0.35} stroke={OUT} strokeWidth={6} />
    <rect x={-84} y={-254 + 240 * (1 - level)} width={168} height={250 * level} rx={24} fill="#6fbf73" opacity={0.95} />
    {level > 0.05 && Array.from({length: Math.round(level * 6)}).map((_, i) => <rect key={i} x={-70 + (i % 3) * 46} y={-40 - Math.floor(i / 3) * 60} width={40} height={20} rx={4} fill="#4e9a52" stroke="#2f6a33" strokeWidth={2} />)}
    <rect x={-100} y={-290} width={200} height={40} rx={10} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    <rect x={-80} y={-200} width={160} height={70} rx={8} fill="#fffaf0" stroke={OUT} strokeWidth={4} />
    <text x={0} y={-172} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={22} fill="#2a2433">{label}</text>
    <text x={0} y={-142} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#2a2433">{amount}</text>
    <path d="M -70 -240 L -70 -40" stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
  </g>
);

/** Simple kitchen at night (jar scene). */
export const Kitchen: React.FC<{frame: number}> = () => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#24222e" />
    <rect x={-400} y={880} width={2720} height={300} fill="#18161e" />
    <rect x={1300} y={180} width={360} height={300} fill="#1a2340" stroke={OUT} strokeWidth={8} />
    <path d="M 1480 180 L 1480 480 M 1300 330 L 1660 330" stroke={OUT} strokeWidth={7} />
    <rect x={200} y={620} width={1500} height={40} fill="#6a6470" stroke={OUT} strokeWidth={6} />
    <rect x={220} y={660} width={1460} height={245} fill="#3e3a48" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={250 + i * 360} y={690} width={320} height={190} rx={8} fill="#46424f" stroke={OUT} strokeWidth={4} />)}
    <rect x={300} y={150} width={500} height={220} fill="#3a3644" stroke={OUT} strokeWidth={6} />
    <path d="M 550 150 L 550 370" stroke={OUT} strokeWidth={5} />
    <Glow x={900} y={560} r={500} color="#ffcf8a" o={0.25} id="kt-l" />
  </g>
);

/** Couch at night with TV glow (left). */
export const CouchRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#1a1824" />
    <rect x={-400} y={880} width={2720} height={300} fill="#121018" />
    <g transform="translate(980 905)">
      <rect x={-420} y={-300} width={840} height={180} rx={50} fill="#5a3f5e" stroke={OUT} strokeWidth={7} />
      <rect x={-460} y={-220} width={110} height={220} rx={40} fill="#4e3552" stroke={OUT} strokeWidth={7} />
      <rect x={350} y={-220} width={110} height={220} rx={40} fill="#4e3552" stroke={OUT} strokeWidth={7} />
      <rect x={-360} y={-140} width={720} height={100} rx={26} fill="#674a6c" stroke={OUT} strokeWidth={6} />
      <rect x={-380} y={-40} width={760} height={40} fill="#3e2a42" stroke={OUT} strokeWidth={6} />
    </g>
    <Glow x={120} y={600} r={700} color="#7fa8ff" o={0.22 + 0.06 * Math.sin(frame / 7)} id="cr-tv" />
  </g>
);

/** Rainy street with a diner window (twist). inside = what's behind the glass (world coords). */
export const DinerStreet: React.FC<{frame: number; inside?: React.ReactNode}> = ({frame, inside}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#141826" />
    <rect x={500} y={60} width={1500} height={845} fill="#2a2030" stroke={OUT} strokeWidth={8} />
    <g>
      <clipPath id="dn-win">
        <rect x={620} y={260} width={1240} height={500} />
      </clipPath>
      <rect x={620} y={260} width={1240} height={500} fill="#f3c47a" />
      <g clipPath="url(#dn-win)">
        <rect x={620} y={600} width={1240} height={160} fill="#a8463a" />
        {inside}
      </g>
      <rect x={620} y={260} width={1240} height={500} fill="#ffe0a0" opacity={0.12} stroke={OUT} strokeWidth={10} />
      <path d="M 1240 260 L 1240 760" stroke={OUT} strokeWidth={10} />
      <path d="M 680 300 L 800 260 M 1300 360 L 1420 280" stroke="#fff" strokeWidth={10} opacity={0.25} />
    </g>
    <text x={1250} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#ff4f8a" opacity={0.85 + 0.15 * Math.sin(frame / 4)} style={{filter: 'drop-shadow(0 0 14px #ff2f6a)'}} letterSpacing={10}>MEL'S DINER</text>
    <Glow x={1240} y={500} r={900} color="#ffb060" o={0.3} id="dn-gl" />
    <rect x={-400} y={890} width={2720} height={30} fill="#5a5e6a" stroke={OUT} strokeWidth={5} />
    <rect x={-400} y={918} width={2720} height={300} fill="#22252e" />
    {[200, 900, 1700].map((px, i) => <ellipse key={i} cx={px} cy={970} rx={160} ry={14} fill="#ffb060" opacity={0.2 + 0.08 * Math.sin(frame / 8 + i)} />)}
    <Rain x={-400} y={-300} w={2720} h={1300} frame={frame} n={140} />
  </g>
);

/** Diner booth interior (daylight) – table front at y≈760. */
export const DinerBooth: React.FC<{frame: number}> = () => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#f0dcc0" />
    <rect x={-400} y={-300} width={2720} height={260} fill="#d84a4a" />
    {Array.from({length: 30}).map((_, i) => <rect key={i} x={-400 + i * 100} y={-40} width={50} height={30} fill="#fff" />)}
    <rect x={200} y={120} width={1500} height={360} fill="#bfe0f0" stroke={OUT} strokeWidth={8} />
    <path d="M 700 120 L 700 480 M 1200 120 L 1200 480" stroke={OUT} strokeWidth={8} />
    <rect x={-400} y={880} width={2720} height={300} fill="#b8a690" />
    {/* booth seat back behind Leo (right) */}
    <rect x={1050} y={480} width={620} height={300} rx={30} fill="#c0392b" stroke={OUT} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1110 + i * 150} 500 L ${1110 + i * 150} 760`} stroke="#9c2c22" strokeWidth={6} />)}
  </g>
);
export const DinerTable: React.FC<{letters: number; keys: boolean}> = ({letters, keys}) => (
  <g>
    <rect x={700} y={740} width={760} height={34} rx={8} fill="#e8e2d6" stroke={OUT} strokeWidth={6} />
    <rect x={1060} y={774} width={40} height={131} fill="#8a8a92" stroke={OUT} strokeWidth={5} />
    <g transform="translate(1270 712)">
      <rect x={-40} y={-30} width={80} height={60} rx={6} fill="#f6c84a" stroke={OUT} strokeWidth={4} />
      {[-20, 0, 20].map((x) => <rect key={x} x={x - 4} y={-70} width={8} height={44} fill="#e8a83a" stroke={OUT} strokeWidth={2} />)}
    </g>
    {Array.from({length: Math.round(letters * 6)}).map((_, i) => (
      <g key={i} transform={`translate(${920 + (i % 2) * 8} ${732 - i * 9}) rotate(${-6 + i * 3})`}>
        <rect x={-90} y={-14} width={180} height={26} fill="#f4efe2" stroke={OUT} strokeWidth={3} />
        <rect x={-90} y={-14} width={180} height={8} fill="#d01e2a" />
      </g>
    ))}
    {keys && (
      <g transform="translate(1120 728)">
        <circle cx={0} cy={0} r={12} fill="none" stroke="#c9c9cf" strokeWidth={4} />
        <rect x={6} y={-6} width={44} height={14} rx={4} fill="#2a2a33" stroke={OUT} strokeWidth={3} />
      </g>
    )}
  </g>
);

/** Bicycle (side view), wheel centre height ≈ 70. */
export const Bike: React.FC<{x: number; y: number; frame: number; moving?: boolean; s?: number}> = ({x, y, frame, moving, s = 1}) => {
  const r = moving ? frame * 14 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-150, 150].map((wx) => (
        <g key={wx} transform={`translate(${wx} -72) rotate(${r})`}>
          <circle r={72} fill="none" stroke={OUT} strokeWidth={10} />
          <circle r={72} fill="none" stroke="#3a3a44" strokeWidth={5} />
          <path d="M -70 0 L 70 0 M 0 -70 L 0 70 M -50 -50 L 50 50 M -50 50 L 50 -50" stroke="#9a9aa4" strokeWidth={2.5} />
        </g>
      ))}
      <path d="M -150 -72 L -40 -190 L 110 -190 L 150 -72 M -40 -190 L 0 -72 L 110 -190 M 0 -72 L -150 -72" stroke="#2e86c1" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <path d="M -60 -210 L -10 -210" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
      <path d="M 110 -190 L 120 -240 L 90 -250" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Office break room (final fight). */
export const BreakRoom: React.FC<{frame: number; dark?: number}> = ({dark = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#dfe6e2" />
    <rect x={-400} y={880} width={2720} height={300} fill="#a9b4ae" />
    <rect x={200} y={140} width={520} height={340} fill="#a8d0e6" stroke={OUT} strokeWidth={8} />
    <path d="M 460 140 L 460 480" stroke={OUT} strokeWidth={7} />
    <rect x={1500} y={300} width={260} height={605} rx={14} fill="#eef0f2" stroke={OUT} strokeWidth={7} />
    <path d="M 1500 560 L 1760 560" stroke={OUT} strokeWidth={5} />
    <rect x={1100} y={560} width={260} height={345} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    <rect x={1150} y={470} width={140} height={90} rx={10} fill="#2a2a33" stroke={OUT} strokeWidth={5} />
    <rect x={-400} y={-300} width={2720} height={1300} fill="#12060a" opacity={dark} />
  </g>
);

/** Shadow shattering into red-edged shards. t = frames since impact. */
export const Shatter: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => {
  if (t < 0 || t > 70) return null;
  const k = t / 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {Array.from({length: 26}).map((_, i) => {
        const r = Math.sin(i * 91.7) * 43758.5;
        const rnd = r - Math.floor(r);
        const ang = (i / 26) * Math.PI * 2 + rnd;
        const dist = (120 + rnd * 360) * Math.sqrt(k) * 1.6;
        const px = Math.cos(ang) * dist;
        const py = -300 + Math.sin(ang) * dist * 0.8 + k * k * 300;
        const sz = 30 + rnd * 60;
        return <path key={i} d={`M 0 ${-sz} L ${sz * 0.8} ${sz * 0.5} L ${-sz * 0.7} ${sz * 0.6} Z`} transform={`translate(${px} ${py}) rotate(${rnd * 360 + t * (8 + rnd * 10)})`} fill="#0b0609" stroke="#ff2b2b" strokeWidth={4} />;
      })}
    </g>
  );
};

/** "DAY 1." – big white text with a bounce, then a white flash. t = frames since start. */
export const DayCard: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const sc = interpolate(t, [0, 8, 14, 20], [0.4, 1.15, 0.95, 1], clamp);
  const flash = interpolate(t, [dur - 8, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily: HAND_FONT, fontWeight: 700, fontSize: 220, color: WHITE, transform: `scale(${sc})`}}>DAY 1.</div>
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};

/** "SOLD" sign for the car windshield. */
export const SoldSign: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`} opacity={o}>
    <rect x={-110} y={-50} width={220} height={100} rx={8} fill="#fff" stroke="#d01e2a" strokeWidth={8} />
    <text x={0} y={26} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={78} fill="#d01e2a" letterSpacing={6}>SOLD</text>
  </g>
);
