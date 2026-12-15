// FINN STICKS – reusable sets, props and film effects (world coords 1920×1080, floor ≈ y 900).
// Reuse the library, never a whole scene: recolour, re-light and re-frame every film.
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {OUT} from './characters';
import {SUB_FONT, TITLE_FONT} from '../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const FLOOR = 900;

// ───────────────────────── film look ─────────────────────────
/** Grain + vignette + optional colour wash. Screen space – put in Stage overlay. */
export const FilmLook: React.FC<{frame: number; vignette?: number; grain?: number; tint?: string; tintMode?: React.CSSProperties['mixBlendMode']}> = ({frame, vignette = 0.6, grain = 0.09, tint, tintMode = 'multiply'}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {tint && <AbsoluteFill style={{background: tint, mixBlendMode: tintMode}} />}
    <AbsoluteFill style={{background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 42%, rgba(0,0,0,${vignette}) 100%)`}} />
    <svg width="100%" height="100%" viewBox="0 0 480 270" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, opacity: grain, mixBlendMode: 'overlay'}}>
      <filter id={`grain${frame % 6}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 6} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="480" height="270" filter={`url(#grain${frame % 6})`} />
    </svg>
  </AbsoluteFill>
);

/** Fade to/from black (screen space). v: 0 clear → 1 black. */
export const Black: React.FC<{v: number}> = ({v}) => (v <= 0 ? null : <AbsoluteFill style={{background: '#000', opacity: Math.min(1, v)}} />);

/** Soft light pool in world space (additive glow). */
export const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number; id: string}> = ({x, y, r, color, o = 0.6, id}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={color} stopOpacity={o} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

/** World-space darkness with light holes (re-implemented with ids so several can coexist). */
export const Dark: React.FC<{o: number; holes?: {x: number; y: number; r: number}[]; id: string; color?: string}> = ({o, holes = [], id, color = '#030206'}) => (
  <g style={{pointerEvents: 'none'}}>
    <defs>
      <radialGradient id={`${id}-h`}>
        <stop offset="0" stopColor="#000" />
        <stop offset="0.5" stopColor="#000" stopOpacity={0.75} />
        <stop offset="1" stopColor="#000" stopOpacity={0} />
      </radialGradient>
      <mask id={`${id}-m`}>
        <rect x={-4000} y={-4000} width={12000} height={12000} fill="#fff" />
        {holes.map((h, i) => (
          <circle key={i} cx={h.x} cy={h.y} r={h.r} fill={`url(#${id}-h)`} />
        ))}
      </mask>
    </defs>
    <rect x={-4000} y={-4000} width={12000} height={12000} fill={color} opacity={o} mask={`url(#${id}-m)`} />
  </g>
);

/** Rain streaks inside a rectangle. */
export const Rain: React.FC<{x: number; y: number; w: number; h: number; frame: number; n?: number; color?: string}> = ({x, y, w, h, frame, n = 70, color = '#9fb6d8'}) => (
  <g>
    <clipPath id={`rain${x}${y}`}>
      <rect x={x} y={y} width={w} height={h} />
    </clipPath>
    <g clipPath={`url(#rain${x}${y})`}>
      {Array.from({length: n}).map((_, i) => {
        const sp = 26 + random(`rs${i}`) * 18;
        const yy = y + ((random(`ry${i}`) * h + frame * sp) % (h + 80)) - 60;
        const xx = x + random(`rx${i}`) * w;
        return <line key={i} x1={xx} y1={yy} x2={xx - 8} y2={yy + 46} stroke={color} strokeWidth={2} opacity={0.35 + random(`ro${i}`) * 0.4} />;
      })}
      {/* drips on the glass */}
      {Array.from({length: 14}).map((_, i) => {
        const yy = y + ((random(`dy${i}`) * h + frame * (1 + random(`ds${i}`) * 2)) % h);
        return <ellipse key={`d${i}`} cx={x + random(`dx${i}`) * w} cy={yy} rx={3} ry={6} fill="#cfe0f5" opacity={0.35} />;
      })}
    </g>
  </g>
);

// ───────────────────────── props ─────────────────────────
export const Phone: React.FC<{x: number; y: number; s?: number; rot?: number; back?: boolean; cracked?: boolean; glow?: number; children?: React.ReactNode; id?: string}> = ({x, y, s = 1, rot = 0, back, cracked, glow = 0, children, id = 'ph'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <Glow x={0} y={0} r={160} color="#8fb8ff" o={0.45 * glow} id={`${id}-g`} />}
    <rect x={-34} y={-62} width={68} height={124} rx={12} fill={back ? '#2d2f3a' : '#15161c'} stroke={OUT} strokeWidth={5} />
    {!back && (
      <g>
        <rect x={-28} y={-54} width={56} height={108} rx={6} fill="#0b1324" />
        {children}
        {cracked && <path d="M -20 -50 L -4 -20 L -18 4 L 6 30 M -4 -20 L 22 -8" stroke="#dfe6f5" strokeWidth={2} fill="none" opacity={0.8} />}
      </g>
    )}
    {back && <circle cx={-16} cy={-44} r={7} fill="#11131a" stroke="#555" strokeWidth={2} />}
  </g>
);

export const CreditCard: React.FC<{x: number; y: number; s?: number; rot?: number; kind?: 'gold' | 'black' | 'red'; glow?: number; label?: string}> = ({x, y, s = 1, rot = 0, kind = 'gold', glow = 0, label}) => {
  const fill = kind === 'gold' ? ['#ffe08a', '#d49a2a'] : kind === 'black' ? ['#3a3340', '#0c0a10'] : ['#ff5b4e', '#a8101c'];
  const id = `cc${kind}${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={fill[0]} />
          <stop offset="1" stopColor={fill[1]} />
        </linearGradient>
      </defs>
      {glow > 0 && <Glow x={0} y={0} r={140} color={kind === 'red' ? '#ff2a2a' : '#ffd27a'} o={0.5 * glow} id={`${id}-g`} />}
      <rect x={-80} y={-50} width={160} height={100} rx={12} fill={`url(#${id})`} stroke={OUT} strokeWidth={5} />
      <rect x={-58} y={-22} width={30} height={22} rx={4} fill="#e8d38a" stroke={OUT} strokeWidth={2.5} />
      <path d="M -80 -10 L 80 -40" stroke="#fff" strokeWidth={10} opacity={0.18} />
      <text x={-58} y={30} fontFamily={SUB_FONT} fontWeight={600} fontSize={13} fill={kind === 'gold' ? '#5a3a08' : '#f1e6ff'} letterSpacing={2}>
        {label ?? '4417  ••••  ••••  1031'}
      </text>
      <circle cx={52} cy={-26} r={10} fill="#ff4a3a" opacity={0.85} />
      <circle cx={64} cy={-26} r={10} fill="#ffb02a" opacity={0.85} />
    </g>
  );
};

export const Envelope: React.FC<{x: number; y: number; s?: number; rot?: number; open?: number}> = ({x, y, s = 1, rot = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-56} width={180} height={112} rx={6} fill="#f6f1e6" stroke={OUT} strokeWidth={5} />
    <path d={`M -90 -56 L 0 ${-56 + 60 * (1 - open) - 60 * open} L 90 -56`} fill="#e9e1cf" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-60} y={10} width={70} height={8} rx={3} fill="#b9b0a0" />
    <rect x={-60} y={26} width={50} height={8} rx={3} fill="#b9b0a0" />
    <rect x={50} y={-44} width={28} height={32} fill="#d9534f" stroke={OUT} strokeWidth={2} />
  </g>
);

/** Digital alarm clock with glowing red digits. */
export const AlarmClock: React.FC<{x: number; y: number; s?: number; text: string; frame: number}> = ({x, y, s = 1, text, frame}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow x={0} y={-30} r={150} color="#ff2a2a" o={0.35} id={`clk${x}`} />
    <path d="M -80 0 L -70 -62 L 70 -62 L 80 0 Z" fill="#17141b" stroke={OUT} strokeWidth={5} />
    <rect x={-62} y={-54} width={124} height={44} rx={4} fill="#120406" />
    <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#ff3434" opacity={frame % 60 < 30 || true ? 1 : 0.8} style={{filter: 'drop-shadow(0 0 6px #ff2020)'}}>
      {text}
    </text>
  </g>
);

export const Lamp: React.FC<{x: number; y: number; on?: number; s?: number}> = ({x, y, on = 1, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-60} r={420} color="#ffc66e" o={0.55 * on} id={`lamp${x}`} />}
    <rect x={-40} y={-10} width={80} height={14} rx={6} fill="#3c3036" stroke={OUT} strokeWidth={4} />
    <path d="M 0 -10 L 0 -120" stroke="#3c3036" strokeWidth={10} />
    <path d="M -60 -110 L -36 -180 L 36 -180 L 60 -110 Z" fill={on > 0.5 ? '#ffd890' : '#7a6a58'} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// ───────────────────────── sets ─────────────────────────
type Mood = 'night' | 'day' | 'dawn' | 'prison';

/** Finn's bedroom. One room, four very different lightings (night storm, flashback morning, debt prison, freedom dawn). */
export const Bedroom: React.FC<{frame: number; mood: Mood; papers?: number; bars?: number; clock?: string; tidy?: boolean}> = ({frame, mood, papers = 0, bars = 0, clock = '3:07', tidy}) => {
  const P = {
    night: {wall: ['#1a1d2c', '#0d0f19'], floor: '#14121a', window: ['#0c1a33', '#162a4a'], bed: '#2b2a3d', sheet: '#3a3d57', trim: '#0c0d14'},
    day: {wall: ['#f6dcb5', '#e9c194'], floor: '#b9875a', window: ['#8fd0ff', '#d9f1ff'], bed: '#7a4f36', sheet: '#7fa8d6', trim: '#d4a777'},
    dawn: {wall: ['#ffd8c0', '#f3b394'], floor: '#c58f68', window: ['#ffb98a', '#ffe7b8'], bed: '#7a4f36', sheet: '#e9a7a0', trim: '#d9a07c'},
    prison: {wall: ['#24202a', '#121016'], floor: '#17141a', window: ['#cfe7ff', '#f7fbff'], bed: '#2a2630', sheet: '#3a3540', trim: '#0e0c11'},
  }[mood];
  return (
    <g>
      <defs>
        <linearGradient id={`bw-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.wall[0]} />
          <stop offset="1" stopColor={P.wall[1]} />
        </linearGradient>
        <linearGradient id={`bwin-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.window[0]} />
          <stop offset="1" stopColor={P.window[1]} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-200} width={2720} height={1110} fill={`url(#bw-${mood})`} />
      {/* wainscot line + skirting */}
      <rect x={-400} y={600} width={2720} height={10} fill={P.trim} opacity={0.6} />
      <rect x={-400} y={FLOOR - 20} width={2720} height={20} fill={P.trim} />
      <rect x={-400} y={FLOOR} width={2720} height={500} fill={P.floor} />
      {Array.from({length: 14}).map((_, i) => (
        <line key={i} x1={-400 + i * 220} y1={FLOOR} x2={-600 + i * 260} y2={1400} stroke="#000" opacity={0.12} strokeWidth={3} />
      ))}
      {/* window (right) */}
      <g>
        <rect x={1430} y={190} width={360} height={430} fill={`url(#bwin-${mood})`} stroke={OUT} strokeWidth={8} />
        {mood === 'night' && (
          <g>
            {/* city silhouettes far away + lightning */}
            <path d="M 1430 560 L 1460 520 L 1500 520 L 1500 480 L 1560 480 L 1560 540 L 1610 540 L 1610 470 L 1660 470 L 1660 530 L 1720 530 L 1720 500 L 1790 500 L 1790 620 L 1430 620 Z" fill="#070c18" />
            {[1470, 1530, 1630, 1700].map((wx, i) => (
              <rect key={wx} x={wx} y={500 + (i % 2) * 20} width={8} height={10} fill="#f5c46a" opacity={0.5} />
            ))}
            <Rain x={1430} y={190} w={360} h={430} frame={frame} />
            {frame % 210 > 196 && <rect x={1430} y={190} width={360} height={430} fill="#dfe8ff" opacity={(frame % 210) % 2 ? 0.55 : 0.25} />}
          </g>
        )}
        {(mood === 'day' || mood === 'dawn') && (
          <g>
            <circle cx={1700} cy={mood === 'dawn' ? 560 : 290} r={mood === 'dawn' ? 70 : 50} fill={mood === 'dawn' ? '#ffd27a' : '#fff4c2'} />
            <path d="M 1430 560 Q 1520 520 1600 560 T 1790 540 L 1790 620 L 1430 620 Z" fill={mood === 'dawn' ? '#c9795e' : '#7cc46a'} />
            <path d="M 1500 300 q 20 -18 40 0 q 20 -14 34 2 z" fill="#fff" opacity={0.8} />
          </g>
        )}
        {mood === 'prison' && (
          <g>
            {/* bright outside world – the life he can't reach */}
            <path d="M 1430 540 Q 1550 500 1650 540 T 1790 530 L 1790 620 L 1430 620 Z" fill="#a8e08c" />
          </g>
        )}
        <path d="M 1610 190 L 1610 620 M 1430 405 L 1790 405" stroke={OUT} strokeWidth={8} />
        {bars > 0 &&
          Array.from({length: 7}).map((_, i) => (
            <rect key={i} x={1440 + i * 52} y={190 - (1 - bars) * 440} width={14} height={430} fill="#3a3740" stroke={OUT} strokeWidth={3} />
          ))}
        <rect x={1410} y={612} width={400} height={22} fill={P.trim} stroke={OUT} strokeWidth={5} />
        {mood !== 'prison' && (
          <g opacity={0.9}>
            <path d={`M 1400 170 Q 1420 400 1400 640 L 1460 640 Q 1450 400 1470 170 Z`} fill={mood === 'night' ? '#2a2f4a' : '#d96b5a'} stroke={OUT} strokeWidth={5} />
            <path d={`M 1820 170 Q 1800 400 1820 640 L 1760 640 Q 1770 400 1750 170 Z`} fill={mood === 'night' ? '#2a2f4a' : '#d96b5a'} stroke={OUT} strokeWidth={5} />
          </g>
        )}
      </g>
      {/* poster + shelf (left) */}
      <g>
        <rect x={160} y={250} width={190} height={250} fill={mood === 'night' || mood === 'prison' ? '#2c2a3a' : '#7ab3d9'} stroke={OUT} strokeWidth={6} />
        <path d="M 180 470 L 240 360 L 280 420 L 310 380 L 335 470 Z" fill={mood === 'night' || mood === 'prison' ? '#1d1c27' : '#f5e7c4'} />
        <rect x={420} y={330} width={220} height={14} fill={P.trim} stroke={OUT} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={430 + i * 30} y={262 + (i % 2) * 8} width={24} height={68 - (i % 2) * 8} fill={['#c0392b', '#2e86de', '#f1c40f', '#27ae60'][i]} opacity={mood === 'night' || mood === 'prison' ? 0.4 : 1} stroke={OUT} strokeWidth={3} />
        ))}
        {!tidy && <circle cx={600} cy={312} r={18} fill="#5b8c51" opacity={mood === 'night' || mood === 'prison' ? 0.4 : 1} stroke={OUT} strokeWidth={3} />}
      </g>
      {/* bed (centre) */}
      <g>
        <rect x={500} y={520} width={60} height={380} rx={10} fill={P.bed} stroke={OUT} strokeWidth={6} />
        <rect x={500} y={690} width={900} height={110} rx={14} fill={P.sheet} stroke={OUT} strokeWidth={6} />
        <rect x={500} y={790} width={900} height={70} fill={P.bed} stroke={OUT} strokeWidth={6} />
        <rect x={570} y={640} width={190} height={70} rx={30} fill="#eae6f0" opacity={mood === 'night' || mood === 'prison' ? 0.35 : 1} stroke={OUT} strokeWidth={5} />
        <path d="M 760 700 Q 1000 670 1380 700 L 1380 790 L 760 790 Z" fill={P.sheet} stroke={OUT} strokeWidth={4} opacity={0.9} />
        <rect x={510} y={860} width={30} height={40} fill={P.bed} />
        <rect x={1360} y={860} width={30} height={40} fill={P.bed} />
      </g>
      {/* nightstand + clock */}
      <g>
        <rect x={250} y={700} width={190} height={200} rx={8} fill={mood === 'night' || mood === 'prison' ? '#221f2b' : '#a7714a'} stroke={OUT} strokeWidth={6} />
        <rect x={270} y={760} width={150} height={10} fill="#000" opacity={0.25} />
        {(mood === 'night' || mood === 'prison') && <AlarmClock x={345} y={700} text={clock} frame={frame} />}
      </g>
      {/* statements papering the walls */}
      {papers > 0 &&
        Array.from({length: 46}).map((_, i) => {
          const col = i % 12;
          const row = Math.floor(i / 12);
          const appear = interpolate(papers, [i / 46 * 0.8, i / 46 * 0.8 + 0.2], [0, 1], clamp);
          if (appear <= 0) return null;
          const px = -120 + col * 180 + random(`px${i}`) * 30;
          const py = 40 + row * 150 + random(`py${i}`) * 30;
          if (px > 1380 && px < 1830 && py > 150 && py < 650) return null; // keep the window clear
          return (
            <g key={i} transform={`translate(${px} ${py + (1 - appear) * -30}) rotate(${(random(`pr${i}`) - 0.5) * 14})`} opacity={appear}>
              <rect x={0} y={0} width={150} height={190} fill="#e9e3d6" stroke={OUT} strokeWidth={3} />
              <rect x={14} y={14} width={80} height={10} fill="#3b3540" />
              {[40, 58, 76, 94, 112].map((ly) => (
                <rect key={ly} x={14} y={ly} width={120 - (ly % 3) * 20} height={6} fill="#9b94a0" />
              ))}
              <text x={136} y={168} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#c0141f">
                {['$250.00', '$212.40', 'PAST DUE', '$10,000', 'MIN. DUE', '24% APR'][i % 6]}
              </text>
            </g>
          );
        })}
    </g>
  );
};

/** Electronics store: cold white light, glowing shelves. */
export const Store: React.FC<{frame: number; screen?: string}> = ({frame, screen = ''}) => (
  <g>
    <rect x={-400} y={-200} width={2800} height={1100} fill="#e9eef5" />
    <rect x={-400} y={-200} width={2800} height={160} fill="#cfd8e6" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={-100 + i * 400} y={-40} width={220} height={16} rx={8} fill="#ffffff" />
    ))}
    {/* wall of TVs */}
    {Array.from({length: 8}).map((_, i) => (
      <g key={i}>
        <rect x={60 + i * 230} y={120} width={200} height={120} rx={6} fill="#10131c" stroke={OUT} strokeWidth={5} />
        <rect x={70 + i * 230} y={130} width={180} height={100} fill={`hsl(${(i * 47 + frame) % 360}, 65%, ${55 + 10 * Math.sin(frame / 20 + i)}%)`} opacity={0.85} />
      </g>
    ))}
    {/* phone shelves */}
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={60} y={340 + r * 150} width={1150} height={18} fill="#b8c2d2" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 9}).map((_, i) => (
          <g key={i} transform={`translate(${120 + i * 120} ${300 + r * 150})`}>
            <rect x={-26} y={-44} width={52} height={88} rx={9} fill="#1a1d26" stroke={OUT} strokeWidth={3} />
            <rect x={-21} y={-38} width={42} height={76} rx={5} fill={`hsl(${(i * 40 + r * 90) % 360}, 70%, 60%)`} />
          </g>
        ))}
      </g>
    ))}
    {/* sale banner */}
    <g transform="translate(1530 380) rotate(-4)">
      <rect x={-210} y={-80} width={420} height={160} rx={14} fill="#ff3b4f" stroke={OUT} strokeWidth={6} />
      <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#fff">
        NEW PHONE
      </text>
      <text x={0} y={58} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#ffe36b">
        $1,200
      </text>
    </g>
    <rect x={-400} y={FLOOR} width={2800} height={500} fill="#d3d9e3" />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-400 + i * 260} y={FLOOR} width={4} height={400} fill="#b0b8c6" />
    ))}
    {/* counter + card reader */}
    <rect x={1100} y={690} width={620} height={210} fill="#f8fafc" stroke={OUT} strokeWidth={6} />
    <rect x={1100} y={690} width={620} height={30} fill="#3d7bfd" stroke={OUT} strokeWidth={6} />
    <g transform="translate(1230 650)">
      <rect x={-46} y={-70} width={92} height={110} rx={10} fill="#2c2f3a" stroke={OUT} strokeWidth={5} />
      <rect x={-34} y={-58} width={68} height={38} rx={4} fill={screen ? '#29d17b' : '#a9e1ff'} />
      <text x={0} y={-33} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={13} fill="#08240f">
        {screen}
      </text>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-30 + c * 22} y={-10 + r * 15} width={16} height={10} rx={2} fill="#8c93a6" />))}
    </g>
  </g>
);

/** Floating red numbers (interest ticking up). */
export const FloatingNumbers: React.FC<{frame: number; x: number; y: number; w: number; h: number; n?: number; o?: number}> = ({frame, x, y, w, h, n = 22, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: n}).map((_, i) => {
      const t = ((frame / 160 + random(`fn${i}`)) % 1);
      const xx = x + random(`fx${i}`) * w + Math.sin(frame / 30 + i) * 12;
      const yy = y + h - t * h;
      const txt = ['+$6.58', '+$6.58', '24%', '+$200', '$10,000', '+$6.58', 'APR', '$', '+$13.16'][i % 9];
      return (
        <text key={i} x={xx} y={yy} fontFamily={SUB_FONT} fontWeight={800} fontSize={22 + random(`fz${i}`) * 26} fill="#ff3b3b" opacity={Math.sin(t * Math.PI) * 0.85} style={{filter: 'drop-shadow(0 0 6px #ff1010)'}}>
          {txt}
        </text>
      );
    })}
  </g>
);

/** Wall calendar with a page number. */
export const Calendar: React.FC<{x: number; y: number; month: string; day: number; flip?: number; s?: number}> = ({x, y, month, day, flip = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-110} width={180} height={220} rx={8} fill="#ede6da" stroke={OUT} strokeWidth={5} />
    <rect x={-90} y={-110} width={180} height={56} rx={8} fill="#b3121b" stroke={OUT} strokeWidth={5} />
    <text x={0} y={-70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#fff">
      {month}
    </text>
    <text x={0} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={120} fill="#211a22">
      {day}
    </text>
    {flip > 0 && <path d={`M -90 -54 L 90 -54 L 90 ${-54 + 160 * (1 - flip)} L -90 ${-54 + 160 * (1 - flip)} Z`} fill="#f6f1e8" stroke={OUT} strokeWidth={3} opacity={0.95} />}
  </g>
);

/** Simple "other people" in the series' world: books of other colours. */
export const Passerby: React.FC<{x: number; y: number; s?: number; color: string; frame: number; walk?: boolean; facing?: 1 | -1; hat?: string}> = ({x, y, s = 1, color, frame, walk = true, facing = 1, hat}) => {
  const ph = frame * 0.3 + x;
  const bob = walk ? -Math.abs(Math.sin(ph)) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      <ellipse cx={0} cy={2} rx={70} ry={10} fill="#000" opacity={0.2} />
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M ${sd * 22} -90 L ${sd * 24 + (walk ? Math.sin(ph + (sd > 0 ? Math.PI : 0)) * 16 : 0)} -6`} stroke={OUT} strokeWidth={14} strokeLinecap="round" />
      ))}
      <g transform={`translate(0 ${bob})`}>
        <rect x={-56} y={-300} width={112} height={214} rx={12} fill={color} stroke={OUT} strokeWidth={6} />
        <rect x={52} y={-296} width={12} height={206} fill="#f5efe0" stroke={OUT} strokeWidth={4} />
        <ellipse cx={-20} cy={-236} rx={9} ry={13} fill={OUT} />
        <ellipse cx={22} cy={-236} rx={9} ry={13} fill={OUT} />
        <path d="M -20 -200 Q 0 -186 20 -200" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        {hat && <rect x={-50} y={-330} width={100} height={30} rx={10} fill={hat} stroke={OUT} strokeWidth={5} />}
      </g>
    </g>
  );
};

/** A tree for exteriors. */
export const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#5fae5a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-200} width={32} height={200} fill="#7a4e2d" stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={-250} r={110} fill={c} stroke={OUT} strokeWidth={6} />
    <circle cx={-60} cy={-210} r={70} fill={c} stroke={OUT} strokeWidth={6} />
    <circle cx={60} cy={-215} r={74} fill={c} stroke={OUT} strokeWidth={6} />
    <circle cx={-30} cy={-290} r={40} fill="#fff" opacity={0.12} />
  </g>
);

/** Sunny street (exterior). */
export const Street: React.FC<{frame: number; warm?: number}> = ({frame, warm = 0}) => (
  <g>
    <defs>
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={warm ? '#ffb47a' : '#7cc8ff'} />
        <stop offset="1" stopColor={warm ? '#ffe2b0' : '#d8f1ff'} />
      </linearGradient>
    </defs>
    <rect x={-600} y={-300} width={4000} height={1300} fill="url(#st-sky)" />
    <circle cx={1600} cy={warm ? 520 : 180} r={80} fill="#fff2b8" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${((i * 700 + frame * 0.6) % 2600) - 400} ${150 + i * 60} q 40 -30 80 0 q 40 -24 70 4 z`} fill="#fff" opacity={0.85} />
    ))}
    {/* buildings */}
    {[
      [-300, '#e8a87c', 380],
      [100, '#c38d9e', 300],
      [460, '#85cdca', 420],
      [880, '#e27d60', 340],
      [1260, '#f2c46d', 400],
      [1680, '#8fb7d9', 330],
      [2080, '#d4a5a5', 390],
      [2480, '#a3c4a5', 350],
    ].map(([bx, c, h], i) => (
      <g key={i}>
        <rect x={bx as number} y={FLOOR - 40 - (h as number)} width={360} height={(h as number) + 40} fill={c as string} stroke={OUT} strokeWidth={6} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={(bx as number) + 40 + k * 105} y={FLOOR - (h as number) + r * 95} width={60} height={60} fill="#fff6d8" stroke={OUT} strokeWidth={4} opacity={r * 95 < (h as number) - 120 ? 1 : 0} />))}
      </g>
    ))}
    <rect x={-600} y={FLOOR - 40} width={4000} height={60} fill="#cfc6b8" stroke={OUT} strokeWidth={5} />
    <rect x={-600} y={FLOOR + 20} width={4000} height={500} fill="#6c6a72" />
    {Array.from({length: 16}).map((_, i) => (
      <rect key={i} x={-600 + i * 260} y={FLOOR + 120} width={120} height={14} fill="#f1efe6" />
    ))}
    {[-200, 700, 1500, 2300].map((tx) => (
      <Tree key={tx} x={tx} y={FLOOR - 30} s={0.85} />
    ))}
  </g>
);

/** Corridor of windows (side view, scrolls in x). */
export const Corridor: React.FC<{width: number}> = ({width}) => (
  <g>
    <defs>
      <linearGradient id="cor-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b090e" />
        <stop offset="0.6" stopColor="#1a1520" />
        <stop offset="1" stopColor="#0b090e" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-400} width={width + 1200} height={1300} fill="url(#cor-wall)" />
    {Array.from({length: Math.ceil(width / 300) + 4}).map((_, i) => (
      <rect key={i} x={-600 + i * 300} y={-400} width={10} height={1300} fill="#000" opacity={0.35} />
    ))}
    <rect x={-600} y={FLOOR} width={width + 1200} height={500} fill="#0d0b10" />
    <rect x={-600} y={FLOOR} width={width + 1200} height={6} fill="#2a2430" />
  </g>
);

/** A window into a possible future. kind: house | travel | business | retire | bills. shut: 0..1 iron shutter. */
export const FutureWindow: React.FC<{x: number; kind: 'house' | 'travel' | 'business' | 'retire' | 'bills'; shut: number; frame: number; w?: number; h?: number; children?: React.ReactNode}> = ({x, kind, shut, frame, w = 380, h = 300, children}) => {
  const y = 300;
  const id = `fw-${kind}`;
  const scene: Record<string, React.ReactNode> = {
    house: (
      <g>
        <rect x={0} y={0} width={w} height={h} fill="#9fdcff" />
        <circle cx={w - 70} cy={60} r={36} fill="#fff3a8" />
        <rect x={0} y={h - 70} width={w} height={70} fill="#7cc46a" />
        <rect x={110} y={120} width={160} height={120} fill="#f7d9a8" stroke={OUT} strokeWidth={4} />
        <path d="M 96 126 L 190 60 L 284 126 Z" fill="#c0392b" stroke={OUT} strokeWidth={4} />
        <rect x={172} y={180} width={36} height={60} fill="#8a5a3a" stroke={OUT} strokeWidth={3} />
        <rect x={124} y={146} width={32} height={28} fill="#fff7d0" stroke={OUT} strokeWidth={3} />
        <rect x={224} y={146} width={32} height={28} fill="#fff7d0" stroke={OUT} strokeWidth={3} />
        <text x={w / 2} y={h - 18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#20381c">
          HOME
        </text>
      </g>
    ),
    travel: (
      <g>
        <rect x={0} y={0} width={w} height={h} fill="#ffcf8f" />
        <path d={`M 0 ${h - 60} L 90 120 L 160 200 L 240 90 L ${w} ${h - 80} L ${w} ${h} L 0 ${h} Z`} fill="#6a7fb5" stroke={OUT} strokeWidth={4} />
        <path d="M 240 90 L 270 130 L 210 130 Z" fill="#fff" />
        <rect x={0} y={h - 50} width={w} height={50} fill="#3b9ad9" />
        <g transform={`translate(${((frame * 2) % (w + 100)) - 50} 60)`}>
          <path d="M -30 0 L 30 0 L 40 -6 L 30 6 L -30 6 Z M -6 0 L 6 -20 L 14 0 Z" fill="#fff" stroke={OUT} strokeWidth={3} />
        </g>
        <text x={w / 2} y={h - 14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#fff">
          THE WORLD
        </text>
      </g>
    ),
    business: (
      <g>
        <rect x={0} y={0} width={w} height={h} fill="#cfe9d9" />
        <rect x={60} y={70} width={260} height={200} fill="#e27d60" stroke={OUT} strokeWidth={4} />
        <rect x={80} y={40} width={220} height={50} fill="#fff4d6" stroke={OUT} strokeWidth={4} />
        <text x={190} y={76} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#7a1a10">
          FINN&apos;S BOOKS
        </text>
        <rect x={95} y={130} width={90} height={90} fill="#fff7d0" stroke={OUT} strokeWidth={3} />
        <rect x={210} y={130} width={70} height={140} fill="#8a5a3a" stroke={OUT} strokeWidth={3} />
        <rect x={98} y={140} width={80} height={24} fill="#27ae60" />
        <text x={138} y={158} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={16} fill="#fff">
          OPEN
        </text>
      </g>
    ),
    retire: (
      <g>
        <rect x={0} y={0} width={w} height={h} fill="#ffb27a" />
        <circle cx={w / 2} cy={h - 90} r={60} fill="#ffe28a" />
        <rect x={0} y={h - 90} width={w} height={40} fill="#e07a5f" opacity={0.6} />
        <rect x={0} y={h - 50} width={w} height={50} fill="#f2d19a" />
        <path d="M 40 h 0" />
        <path d={`M 50 ${h - 50} Q 60 120 30 70`} stroke="#6b4a2a" strokeWidth={10} fill="none" />
        <path d="M 30 70 q -30 -10 -40 10 M 30 70 q 30 -20 50 0 M 30 70 q 0 -30 20 -40" stroke="#3a8a4a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M 120 ${h - 110} Q 200 ${h - 70} 290 ${h - 110}`} stroke="#d34a4a" strokeWidth={10} fill="none" />
        <text x={w / 2} y={36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#5a2a10">
          RETIREMENT
        </text>
      </g>
    ),
    bills: (
      <g>
        <rect x={0} y={0} width={w} height={h} fill="#1c1a1e" />
        <circle cx={w / 2} cy={60} r={180} fill="#ffcf7a" opacity={0.18} />
      </g>
    ),
  };
  return (
    <g transform={`translate(${x - w / 2} ${y})`}>
      {/* warm light spilling into the corridor */}
      {shut < 0.9 && <Glow x={w / 2} y={h / 2} r={420} color={kind === 'bills' ? '#ffcf7a' : '#ffdca0'} o={0.35 * (1 - shut)} id={`${id}-glow`} />}
      <rect x={-18} y={-18} width={w + 36} height={h + 36} fill="#2a2228" stroke={OUT} strokeWidth={8} />
      <clipPath id={`${id}-clip`}>
        <rect x={0} y={0} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${id}-clip)`}>
        {scene[kind]}
        {children}
        {/* iron shutter */}
        <g transform={`translate(0 ${-h + shut * h})`}>
          <rect x={0} y={0} width={w} height={h} fill="#141116" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={0} y={i * (h / 12)} width={w} height={4} fill="#2a242c" />
          ))}
          <rect x={0} y={h - 10} width={w} height={10} fill="#3a1015" />
        </g>
      </g>
      <rect x={-6} y={-6} width={w + 12} height={h + 12} fill="none" stroke={OUT} strokeWidth={10} />
      <rect x={-30} y={h + 18} width={w + 60} height={20} fill="#2a2228" stroke={OUT} strokeWidth={6} />
    </g>
  );
};

// ───────────────────────── screen graphics ─────────────────────────
/** Phone UI, full-screen insert in world space (centred at cx, cy, ~ 520 × 980). */
export const PhoneInsert: React.FC<{cx?: number; cy?: number; s?: number; children: React.ReactNode; dark?: boolean; cracked?: boolean; glow?: string}> = ({cx = 960, cy = 560, s = 1, children, dark, cracked, glow = '#7fb0ff'}) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`}>
    <Glow x={0} y={0} r={760} color={glow} o={0.25} id={`pi-${cx}-${cy}`} />
    <rect x={-270} y={-500} width={540} height={1000} rx={60} fill="#101117" stroke={OUT} strokeWidth={10} />
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill={dark ? '#05050a' : '#0e1830'} />
    <rect x={-60} y={-466} width={120} height={26} rx={13} fill="#000" />
    <g>{children}</g>
    {cracked && <path d="M -200 -420 L -120 -300 L -170 -180 L -60 -60 L -120 40 M -120 -300 L 30 -250 L 120 -330 M -60 -60 L 80 -20" stroke="#e8eef8" strokeWidth={4} fill="none" opacity={0.7} />}
  </g>
);

export const UIText: React.FC<{x: number; y: number; size: number; color?: string; weight?: number; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode; title?: boolean; o?: number}> = ({x, y, size, color = '#f2f4fa', weight = 600, anchor = 'middle', children, title, o = 1}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={title ? TITLE_FONT : SUB_FONT} fontWeight={weight} fontSize={size} fill={color} opacity={o}>
    {children}
  </text>
);

/** Credit card statement paper (world space, centred). */
export const Statement: React.FC<{x: number; y: number; s?: number; reveal: number}> = ({x, y, s = 1, reveal}) => {
  const row = (i: number) => interpolate(reveal, [0.15 + i * 0.2, 0.35 + i * 0.2], [0, 1], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`}>
      <rect x={-380} y={-430} width={760} height={860} fill="#f3eee4" stroke={OUT} strokeWidth={8} />
      <rect x={-380} y={-430} width={760} height={110} fill="#2a2433" />
      <UIText x={-340} y={-358} size={44} anchor="start" weight={800}>
        Credit card statement
      </UIText>
      <UIText x={-340} y={-270} size={32} anchor="start" color="#55505c" o={row(0)}>
        Balance
      </UIText>
      <UIText x={340} y={-180} size={96} anchor="end" color="#1c1820" weight={800} o={row(0)}>
        $10,000.00
      </UIText>
      <rect x={-340} y={-160} width={680} height={3} fill="#c9c1b5" />
      <UIText x={-340} y={-100} size={32} anchor="start" color="#55505c" o={row(1)}>
        Annual interest rate
      </UIText>
      <UIText x={340} y={-60} size={80} anchor="end" color="#c0141f" weight={800} o={row(1)}>
        24%
      </UIText>
      <rect x={-340} y={-10} width={680} height={3} fill="#c9c1b5" />
      <UIText x={-340} y={50} size={32} anchor="start" color="#55505c" o={row(2)}>
        Minimum payment
      </UIText>
      <UIText x={340} y={90} size={80} anchor="end" color="#1c1820" weight={800} o={row(2)}>
        $250
      </UIText>
      <UIText x={0} y={370} size={22} color="#8a8490" o={row(3)}>
        Illustrative example
      </UIText>
    </g>
  );
};

/** Months to pay off a balance with a fixed payment (monthly compounding). */
export function payoff(balance = 10000, apr = 0.24, payment = 600) {
  const r = apr / 12;
  const pts: number[] = [balance];
  let b = balance;
  while (b > 0 && pts.length < 120) {
    b = b * (1 + r) - payment;
    pts.push(Math.max(0, b));
  }
  return pts;
}

/** "How Finn fights back" line chart, drawn progressively (p 0..1). World space, centred. */
export const PayoffChart: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 1}) => {
  const pts = payoff();
  const W = 1000;
  const H = 440;
  const n = pts.length - 1; // months
  const px = (m: number) => (m / n) * W;
  const py = (v: number) => H - (v / 12000) * H;
  const shown = Math.max(1, Math.floor(p * n));
  const d = pts
    .slice(0, shown + 1)
    .map((v, i) => `${i ? 'L' : 'M'} ${px(i)} ${py(v)}`)
    .join(' ');
  const cur = pts[shown];
  return (
    <g transform={`translate(${x - W / 2} ${y - H / 2}) scale(${s})`}>
      <rect x={-140} y={-150} width={W + 220} height={H + 290} rx={24} fill="#0f0d12" opacity={0.88} stroke="#3a3440" strokeWidth={3} />
      <UIText x={W / 2} y={-92} size={46} title color="#f6efe2">
        HOW FINN FIGHTS BACK
      </UIText>
      <UIText x={W / 2} y={-52} size={20} color="#b9b0c0" weight={500}>
        Example: $10,000 debt at 24% APR, fixed $600 monthly payments, no new charges.
      </UIText>
      {[0, 3000, 6000, 9000, 12000].map((v) => (
        <g key={v}>
          <line x1={0} y1={py(v)} x2={W} y2={py(v)} stroke="#3a3440" strokeWidth={2} />
          <UIText x={-16} y={py(v) + 7} size={20} anchor="end" color="#9a92a2">
            {v ? `$${v / 1000}K` : '$0'}
          </UIText>
        </g>
      ))}
      {[0, 5, 10, 15, n].map((m, i) => (
        <UIText key={i} x={px(m)} y={H + 34} size={20} color="#9a92a2" anchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}>
          {m === 0 ? 'Start' : `Month ${m}`}
        </UIText>
      ))}
      <path d={`${d} L ${px(shown)} ${H} L 0 ${H} Z`} fill="#d8262b" opacity={0.18} />
      <path d={d} stroke="#ff4a4a" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(shown)} cy={py(cur)} r={11} fill="#fff" stroke="#ff4a4a" strokeWidth={5} />
      <UIText x={Math.min(W - 60, px(shown) + 20)} y={py(cur) - 22} size={30} weight={800} color="#fff" anchor="start">
        {`$${Math.round(cur).toLocaleString('en-US')}`}
      </UIText>
      <UIText x={W / 2} y={H + 96} size={18} color="#8a8292" weight={500}>
        Approximate calculation using monthly compounding. Actual credit card interest calculations may differ.
      </UIText>
    </g>
  );
};

/** "Where Finn's payment goes" – $250 split into $200 interest and $50 debt reduction. eat: 0..1 the interest part is devoured. */
export const PaymentSplit: React.FC<{x: number; y: number; show: number; split: number; eat: number}> = ({x, y, show, split, eat}) => {
  const H = 500;
  const hi = (200 / 250) * H;
  const lo = H - hi;
  const gap = split * 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={show}>
      <UIText x={0} y={-H / 2 - 110} size={44} title color="#f6efe2">
        WHERE FINN&apos;S PAYMENT GOES
      </UIText>
      <UIText x={0} y={-H / 2 - 40} size={64} weight={800} color="#fff">
        $250
      </UIText>
      {/* interest (top) */}
      <g transform={`translate(${eat * 560} ${-eat * 170}) scale(${1 - eat * 0.75})`} opacity={1 - eat * eat}>
        <rect x={-110} y={-H / 2} width={220} height={hi} rx={10} fill="#c0141f" stroke={OUT} strokeWidth={5} />
        <UIText x={0} y={-H / 2 + hi / 2 + 4} size={60} weight={800}>
          $200
        </UIText>
        <UIText x={0} y={-H / 2 + hi / 2 + 50} size={26} color="#ffd0d0" o={split}>
          Interest
        </UIText>
      </g>
      {/* debt reduction (bottom) */}
      <rect x={-110} y={-H / 2 + hi + gap} width={220} height={lo} rx={10} fill="#f3e6c6" stroke={OUT} strokeWidth={5} />
      <UIText x={0} y={-H / 2 + hi + gap + lo / 2 + 14} size={44} weight={800} color="#1c1820">
        $50
      </UIText>
      <UIText x={0} y={-H / 2 + hi + gap + lo + 40} size={26} color="#f3e6c6" o={split}>
        Debt reduction
      </UIText>
      <UIText x={0} y={H / 2 + 110} size={20} color="#9a92a2" weight={500} o={split}>
        Illustrative first-month calculation, assuming no new purchases or fees.
      </UIText>
    </g>
  );
};
