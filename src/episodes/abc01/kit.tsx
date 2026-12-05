// abc01 kit – the lunchroom set, Lunchbox (character), five food characters, letter tiles,
// tapping finger, karaoke lyric strip. World-space SVG unless noted.
import React from 'react';
import {interpolate, random} from 'remotion';
import {FONT, INK, PAPER} from '../../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const X0 = -1600;
const X1 = 3520;

export const LETTER_COLORS: Record<string, string> = {a: '#e8413c', b: '#f6b93b', c: '#ff8a2a', d: '#e86a8f', e: '#4f9dde'};
export type FoodKind = 'apple' | 'banana' | 'carrot' | 'donut' | 'egg';
export const FOOD_OF: Record<string, FoodKind> = {a: 'apple', b: 'banana', c: 'carrot', d: 'donut', e: 'egg'};
export const LETTERS = ['a', 'b', 'c', 'd', 'e'];
export const TABLE_Y = 640;

// ═══════════ SET ═══════════
export const Lunchroom: React.FC<{frame: number; dim?: number}> = ({frame, dim = 0}) => (
  <g>
    <defs>
      <linearGradient id="lr-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff4d1" />
        <stop offset="1" stopColor="#ffe3a8" />
      </linearGradient>
      <pattern id="lr-ging" width="60" height="60" patternUnits="userSpaceOnUse">
        <rect width="60" height="60" fill="#fff8f0" />
        <rect width="30" height="60" fill="#f7a8a8" opacity={0.55} />
        <rect width="60" height="30" fill="#f7a8a8" opacity={0.55} />
      </pattern>
    </defs>
    <rect x={X0} y={-1400} width={X1 - X0} height={1400 + TABLE_Y} fill="url(#lr-wall)" />
    {/* wainscot */}
    <rect x={X0} y={440} width={X1 - X0} height={TABLE_Y - 440} fill="#9fd6c5" />
    <rect x={X0} y={432} width={X1 - X0} height={14} fill="#6fb8a3" />
    {/* window */}
    <g transform="translate(250 120)">
      <rect x={0} y={0} width={300} height={250} rx={16} fill="#a8dcff" stroke={INK} strokeWidth={6} />
      <circle cx={230} cy={60} r={34} fill="#ffe066" />
      <path d="M 0 200 Q 80 150 160 190 Q 230 160 300 190 L 300 250 L 0 250 Z" fill="#8fd08a" />
      <circle cx={70} cy={160} r={40} fill="#5fb35f" />
      <rect x={66} y={170} width={10} height={50} fill="#8a5a3c" />
      <line x1={150} y1={0} x2={150} y2={250} stroke={INK} strokeWidth={6} />
      <line x1={0} y1={125} x2={300} y2={125} stroke={INK} strokeWidth={6} />
    </g>
    {/* clock */}
    <g transform="translate(1680 170)">
      <circle r={66} fill="#fff" stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => (
        <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 50} cy={-Math.cos((i * Math.PI) / 6) * 50} r={4} fill={INK} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-36} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(frame / 60) * 46} y2={-Math.cos(frame / 60) * 46} stroke="#e8413c" strokeWidth={4} strokeLinecap="round" />
    </g>
    {/* alphabet pennant banner */}
    <path d={`M ${X0} 40 Q 960 110 ${X1} 40`} stroke={INK} strokeWidth={4} fill="none" />
    {Array.from({length: 26}).map((_, i) => {
      const x = 620 + i * 42;
      if (x > 1560) return null;
      const t = (x - X0) / (X1 - X0);
      const y = 40 + 4 * 70 * t * (1 - t) - 0;
      const ch = String.fromCharCode(65 + i);
      const col = ['#e8413c', '#f6b93b', '#ff8a2a', '#e86a8f', '#4f9dde', '#5fb35f', '#9b6ad6'][i % 7];
      const sw = Math.sin(frame / 14 + i) * 3;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}>
          <path d="M -19 0 L 19 0 L 0 46 Z" fill={col} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <text x={0} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill="#fff">
            {ch}
          </text>
        </g>
      );
    })}
    {/* shelf with jars */}
    <g transform="translate(1100 300)">
      <rect x={0} y={0} width={420} height={16} rx={4} fill="#c98f5e" stroke={INK} strokeWidth={4} />
      {['#ffb3c7', '#b8e3ff', '#c9f2b0', '#ffe28a'].map((c, i) => (
        <g key={i} transform={`translate(${50 + i * 100} 0)`}>
          <rect x={-28} y={-74} width={56} height={74} rx={12} fill={c} stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-84} width={60} height={14} rx={5} fill="#e8553e" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
    {/* table */}
    <rect x={X0} y={TABLE_Y} width={X1 - X0} height={1800} fill="url(#lr-ging)" />
    <rect x={X0} y={TABLE_Y} width={X1 - X0} height={1800} fill="#000" opacity={0.04} />
    <rect x={X0} y={TABLE_Y - 6} width={X1 - X0} height={12} fill="#e86a6a" stroke={INK} strokeWidth={3} />
    {dim > 0 && <rect x={X0} y={-1400} width={X1 - X0} height={4000} fill="#1b1340" opacity={dim} />}
  </g>
);

// ═══════════ LUNCHBOX ═══════════
/** Origin = bottom-centre. lid 0 closed → 1 wide open. wiggle 0..1 shakes it. */
export const Lunchbox: React.FC<{x: number; y: number; frame: number; s?: number; lid?: number; wiggle?: number; squash?: number; look?: {x: number; y: number}; glow?: number; mouth?: number; wink?: boolean; rot?: number}> = ({x, y, frame, s = 1, lid = 0, wiggle = 0, squash = 1, look = {x: 0, y: 0}, glow = 0, mouth = 0, wink, rot = 0}) => {
  const wob = Math.sin(frame * 1.6) * 9 * wiggle;
  const jx = Math.sin(frame * 2.3) * 6 * wiggle;
  const blinkT = (frame + 40) % 110;
  const blink = blinkT < 4 ? [0.5, 0.1, 0.3, 0.8][blinkT] : 1;
  const ang = -112 * Math.min(1, lid);
  const mo = Math.max(mouth, wiggle * 0.8);
  return (
    <g transform={`translate(${x + jx} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={170} ry={20} fill="#000" opacity={0.16} />
      <g transform={`rotate(${wob + rot}) scale(${1 + (1 - squash) * 0.6} ${squash})`}>
        <defs>
          <linearGradient id="lb-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fb0ef" />
            <stop offset="1" stopColor="#2f6fb5" />
          </linearGradient>
          <radialGradient id="lb-glow">
            <stop offset="0" stopColor="#fff6b0" stopOpacity={0.95} />
            <stop offset="1" stopColor="#fff6b0" stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* inside glow when open */}
        {glow > 0 && (
          <g opacity={glow}>
            <ellipse cx={0} cy={-230} rx={240} ry={170} fill="url(#lb-glow)" />
            {[-50, -20, 10, 40].map((a, i) => (
              <path key={i} d={`M 0 -190 L ${Math.sin(((a - 6 + Math.sin(frame / 10 + i) * 4) * Math.PI) / 180) * 420} ${-190 - Math.cos(((a - 6) * Math.PI) / 180) * 420} L ${Math.sin(((a + 6) * Math.PI) / 180) * 420} ${-190 - Math.cos(((a + 6) * Math.PI) / 180) * 420} Z`} fill="#fff6b0" opacity={0.35} />
            ))}
          </g>
        )}
        {/* body */}
        <rect x={-150} y={-190} width={300} height={190} rx={30} fill="url(#lb-body)" stroke={INK} strokeWidth={6} />
        <rect x={-130} y={-178} width={260} height={18} rx={9} fill="#fff" opacity={0.2} />
        {/* letter stickers */}
        <g transform="translate(-112 -40) rotate(-12)">
          <circle r={20} fill="#e8413c" stroke={INK} strokeWidth={3} />
          <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff">A</text>
        </g>
        <g transform="translate(114 -36) rotate(10)">
          <circle r={20} fill="#f6b93b" stroke={INK} strokeWidth={3} />
          <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff">B</text>
        </g>
        {/* face */}
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * 54} -112)`}>
            {wink && sd > 0 ? (
              <path d="M -18 4 Q 0 -12 18 4" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
            ) : (
              <g transform={`scale(1 ${blink})`}>
                <ellipse rx={24} ry={30} fill="#fff" stroke={INK} strokeWidth={5} />
                <circle cx={look.x * 8} cy={look.y * 8 + 4} r={12} fill={INK} />
                <circle cx={look.x * 8 + 5} cy={look.y * 8 - 2} r={4.5} fill="#fff" />
              </g>
            )}
          </g>
        ))}
        <ellipse cx={-92} cy={-72} rx={18} ry={11} fill="#ff8fb0" opacity={0.7} />
        <ellipse cx={92} cy={-72} rx={18} ry={11} fill="#ff8fb0" opacity={0.7} />
        {mo > 0.08 ? (
          <g>
            <path d={`M -26 -68 Q 0 ${-68 + 10 + mo * 30} 26 -68 Q 0 -62 -26 -68 Z`} fill="#7a2232" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={0} cy={-68 + 4 + mo * 18} rx={10} ry={4 + mo * 5} fill="#ff7a8a" />
          </g>
        ) : (
          <path d="M -26 -70 Q 0 -48 26 -70" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {/* clasp */}
        <rect x={-20} y={-200} width={40} height={28} rx={8} fill="#ffd23f" stroke={INK} strokeWidth={4} />
        {/* lid (hinged at the back-left corner) */}
        <g transform={`rotate(${ang} -156 -186)`}>
          <rect x={-158} y={-250} width={316} height={66} rx={26} fill="#e8413c" stroke={INK} strokeWidth={6} />
          <rect x={-140} y={-242} width={280} height={14} rx={7} fill="#fff" opacity={0.25} />
          <path d="M -70 -250 Q -70 -312 0 -312 Q 70 -312 70 -250" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M -70 -250 Q -70 -312 0 -312 Q 70 -312 70 -250" stroke="#ffd23f" strokeWidth={12} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

// ═══════════ FOOD CHARACTERS ═══════════
/** A food character. Origin = between the feet. ~150 px tall at s=1. sing 0..1 opens the mouth. */
export const Food: React.FC<{kind: FoodKind; x: number; y: number; frame: number; s?: number; sing?: number; silhouette?: boolean; arms?: 'down' | 'up' | 'wave' | 'dance'; step?: number; rot?: number; look?: number; squash?: number; legs?: boolean}> = ({kind, x, y, frame, s = 1, sing = 0, silhouette, arms = 'down', step = 0, rot = 0, look = 0, squash = 1, legs = true}) => {
  const sil = silhouette ? INK : undefined;
  const legY = -30;
  const bodyCY = legY - 56; // body centre
  const id = `fd-${kind}`;
  const blinkT = (frame + kind.length * 37) % 120;
  const blink = blinkT < 4 ? [0.5, 0.1, 0.3, 0.8][blinkT] : 1;
  // limbs
  const lift = (i: number) => Math.max(0, Math.sin(step * Math.PI + i * Math.PI)) * 12;
  const armEnd = (sd: -1 | 1): [number, number] => {
    switch (arms) {
      case 'up':
        return [sd * 66, bodyCY - 70];
      case 'wave':
        return sd > 0 ? [66 + Math.sin(frame * 0.5) * 12, bodyCY - 62] : [-62, bodyCY + 30];
      case 'dance':
        return [sd * 64, bodyCY - 30 + Math.sin(step * Math.PI + (sd > 0 ? 0 : Math.PI)) * 40];
      default:
        return [sd * 64, bodyCY + 34];
    }
  };
  const limb = (a: [number, number], b: [number, number], key: string) => (
    <g key={key}>
      <path d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2 + (b[0] > 0 ? 8 : -8)} ${(a[1] + b[1]) / 2 + 6} ${b[0]} ${b[1]}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
  const W = kind === 'carrot' ? 44 : kind === 'banana' ? 40 : kind === 'egg' ? 44 : 52;
  const body = (() => {
    switch (kind) {
      case 'apple':
        return (
          <g>
            <path d={`M 0 ${bodyCY - 40} Q 30 ${bodyCY - 62} 52 ${bodyCY - 30} Q 70 ${bodyCY + 20} 34 ${bodyCY + 52} Q 16 ${bodyCY + 64} 0 ${bodyCY + 54} Q -16 ${bodyCY + 64} -34 ${bodyCY + 52} Q -70 ${bodyCY + 20} -52 ${bodyCY - 30} Q -30 ${bodyCY - 62} 0 ${bodyCY - 40} Z`} fill={sil ?? `url(#${id})`} stroke={INK} strokeWidth={5} />
            <path d={`M 0 ${bodyCY - 40} Q 2 ${bodyCY - 62} 10 ${bodyCY - 74}`} stroke={sil ?? '#7a4a24'} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M 8 ${bodyCY - 64} Q 34 ${bodyCY - 86} 50 ${bodyCY - 66} Q 30 ${bodyCY - 52} 8 ${bodyCY - 64} Z`} fill={sil ?? '#5fb35f'} stroke={INK} strokeWidth={4} />
            {!sil && <ellipse cx={-28} cy={bodyCY - 22} rx={10} ry={16} fill="#fff" opacity={0.45} transform={`rotate(20 -28 ${bodyCY - 22})`} />}
          </g>
        );
      case 'banana':
        return (
          <g>
            <path d={`M -6 ${bodyCY - 80} Q 46 ${bodyCY - 40} 40 ${bodyCY + 20} Q 34 ${bodyCY + 58} -4 ${bodyCY + 62} Q -20 ${bodyCY + 58} -22 ${bodyCY + 48} Q 8 ${bodyCY + 30} 6 ${bodyCY - 14} Q 4 ${bodyCY - 54} -18 ${bodyCY - 76} Z`} fill={sil ?? `url(#${id})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M -6 ${bodyCY - 80} L -16 ${bodyCY - 90} L -22 ${bodyCY - 80}`} fill={sil ?? '#7a5a2a'} stroke={INK} strokeWidth={4} />
            {!sil && <path d={`M 18 ${bodyCY - 30} Q 26 ${bodyCY + 4} 18 ${bodyCY + 36}`} stroke="#e0b100" strokeWidth={4} fill="none" />}
          </g>
        );
      case 'carrot':
        return (
          <g>
            {[-18, 0, 18].map((lx, i) => (
              <path key={i} d={`M ${lx * 0.6} ${bodyCY - 56} Q ${lx * 1.6} ${bodyCY - 96} ${lx * 2.2} ${bodyCY - 104} Q ${lx * 0.8} ${bodyCY - 86} ${lx * 0.3} ${bodyCY - 56} Z`} fill={sil ?? '#5fb35f'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            ))}
            <path d={`M -46 ${bodyCY - 50} Q 0 ${bodyCY - 66} 46 ${bodyCY - 50} Q 40 ${bodyCY + 10} 8 ${bodyCY + 64} Q 0 ${bodyCY + 72} -8 ${bodyCY + 64} Q -40 ${bodyCY + 10} -46 ${bodyCY - 50} Z`} fill={sil ?? `url(#${id})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {!sil && [0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 6} ${bodyCY - 8 + i * 22} q 10 3 18 0`} stroke="#d56a12" strokeWidth={4} fill="none" strokeLinecap="round" />)}
          </g>
        );
      case 'donut':
        return (
          <g>
            <path fillRule="evenodd" d={`M ${-56} ${bodyCY} a 56 56 0 1 0 112 0 a 56 56 0 1 0 -112 0 Z M ${-15} ${bodyCY + 8} a 15 12 0 1 0 30 0 a 15 12 0 1 0 -30 0 Z`} fill={sil ?? '#e2a36a'} stroke={INK} strokeWidth={5} />
            {!sil && (
              <>
                <path fillRule="evenodd" d={`M -52 ${bodyCY - 4} Q -54 ${bodyCY - 52} 0 ${bodyCY - 52} Q 54 ${bodyCY - 52} 52 ${bodyCY - 4} Q 44 ${bodyCY + 6} 38 ${bodyCY + 2} Q 30 ${bodyCY + 14} 22 ${bodyCY + 6} Q 14 ${bodyCY + 22} 0 ${bodyCY + 12} Q -14 ${bodyCY + 22} -22 ${bodyCY + 6} Q -30 ${bodyCY + 14} -38 ${bodyCY + 2} Q -44 ${bodyCY + 8} -52 ${bodyCY - 4} Z M -18 ${bodyCY + 8} a 18 14 0 1 0 36 0 a 18 14 0 1 0 -36 0 Z`} fill="#ff8fc0" stroke={INK} strokeWidth={4} />
                {Array.from({length: 11}).map((_, i) => {
                  const a = random(`spr${i}`) * Math.PI - Math.PI;
                  const r = 24 + random(`spd${i}`) * 20;
                  return <rect key={i} x={Math.cos(a) * r - 5} y={bodyCY + Math.sin(a) * r * 0.9 - 2} width={10} height={4} rx={2} fill={['#4f9dde', '#ffd23f', '#5fb35f', '#fff'][i % 4]} transform={`rotate(${random(`sprr${i}`) * 180} ${Math.cos(a) * r} ${bodyCY + Math.sin(a) * r * 0.9})`} />;
                })}
              </>
            )}
          </g>
        );
      case 'egg':
        return (
          <g>
            <path d={`M 0 ${bodyCY - 66} Q 44 ${bodyCY - 64} 46 ${bodyCY + 6} Q 46 ${bodyCY + 60} 0 ${bodyCY + 60} Q -46 ${bodyCY + 60} -46 ${bodyCY + 6} Q -44 ${bodyCY - 64} 0 ${bodyCY - 66} Z`} fill={sil ?? `url(#${id})`} stroke={INK} strokeWidth={5} />
            {!sil && <ellipse cx={-18} cy={bodyCY - 30} rx={8} ry={14} fill="#fff" opacity={0.9} transform={`rotate(20 -18 ${bodyCY - 30})`} />}
          </g>
        );
    }
  })();
  const grads: Record<FoodKind, [string, string]> = {apple: ['#ff6b5e', '#c9241d'], banana: ['#fff07a', '#f5c518'], carrot: ['#ffa64d', '#f0700f'], donut: ['#e2a36a', '#c27c3e'], egg: ['#ffffff', '#efe3cc']};
  const faceY = kind === 'donut' ? bodyCY - 26 : kind === 'carrot' ? bodyCY - 22 : bodyCY - 4;
  const faceX = kind === 'banana' ? 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot} 0 ${bodyCY}) scale(${1 + (1 - squash) * 0.5} ${squash})`}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor={grads[kind][0]} />
          <stop offset="1" stopColor={grads[kind][1]} />
        </radialGradient>
      </defs>
      {!sil && <ellipse cx={0} cy={2} rx={46} ry={9} fill="#000" opacity={0.18} />}
      {legs &&
        [-1, 1].map((sd, i) => (
          <g key={sd}>
            {limb([sd * 14, legY - 6], [sd * 20, -lift(i)], `l${sd}`)}
            <ellipse cx={sd * 24} cy={-lift(i) - 3} rx={14} ry={8} fill={sil ?? '#ffffff'} stroke={INK} strokeWidth={4} />
          </g>
        ))}
      {legs &&
        [-1, 1].map((sd) => {
          const e = armEnd(sd as -1 | 1);
          return (
            <g key={`a${sd}`}>
              {limb([sd * (W - 6), bodyCY + 4], e, `a${sd}`)}
              <circle cx={e[0]} cy={e[1]} r={9} fill={sil ?? '#fff'} stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
      {body}
      {!sil && (
        <g transform={`translate(${faceX} ${faceY})`}>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`translate(${sd * 17} 0) scale(1 ${blink})`}>
              <ellipse rx={11} ry={13} fill="#fff" stroke={INK} strokeWidth={4} />
              <circle cx={look * 4} cy={2} r={6} fill={INK} />
              <circle cx={look * 4 + 2.5} cy={-1} r={2.2} fill="#fff" />
            </g>
          ))}
          <ellipse cx={-30} cy={18} rx={8} ry={5} fill="#ff6f9a" opacity={0.55} />
          <ellipse cx={30} cy={18} rx={8} ry={5} fill="#ff6f9a" opacity={0.55} />
          {sing > 0.08 ? (
            <g>
              <ellipse cx={0} cy={24} rx={8 + sing * 2} ry={4 + sing * 9} fill="#7a2232" stroke={INK} strokeWidth={4} />
            </g>
          ) : (
            <path d="M -11 20 Q 0 32 11 20" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
      )}
    </g>
  );
};

// ═══════════ LETTER TILE ═══════════
export const Tile: React.FC<{ch: string; x: number; y: number; size?: number; color: string; pop?: number; rot?: number}> = ({ch, x, y, size = 150, color, pop = 1, rot = 0}) => {
  if (pop <= 0.01) return null;
  const h = size;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${pop})`}>
      <rect x={-h / 2 + 10} y={-h / 2 + 12} width={h} height={h} rx={h * 0.2} fill="#000" opacity={0.18} />
      <rect x={-h / 2} y={-h / 2 + 10} width={h} height={h} rx={h * 0.2} fill={shade(color)} stroke={INK} strokeWidth={6} />
      <rect x={-h / 2} y={-h / 2} width={h} height={h} rx={h * 0.2} fill={color} stroke={INK} strokeWidth={6} />
      <rect x={-h / 2 + 12} y={-h / 2 + 10} width={h - 24} height={h * 0.16} rx={h * 0.08} fill="#fff" opacity={0.25} />
      <text x={0} y={h * 0.27} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={h * 0.78} fill="#fff" stroke={INK} strokeWidth={h * 0.05} paintOrder="stroke">
        {ch}
      </text>
    </g>
  );
};
const shade = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (sh: number) => Math.max(0, ((n >> sh) & 255) - 50);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
};

// ═══════════ TAPPING FINGER ═══════════
export const Finger: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 0 L 180 -420" stroke={INK} strokeWidth={96} strokeLinecap="round" />
    <path d="M 0 0 L 180 -420" stroke="#f1c6a0" strokeWidth={84} strokeLinecap="round" />
    <path d="M 90 -210 L 240 -560" stroke={INK} strokeWidth={132} />
    <path d="M 90 -210 L 240 -560" stroke="#7fd1c3" strokeWidth={120} />
    <ellipse cx={14} cy={-30} rx={20} ry={13} fill="#ffe3e8" stroke={INK} strokeWidth={3} transform="rotate(-23 14 -30)" />
  </g>
);

// ═══════════ KARAOKE STRIP (screen space) ═══════════
export type KWord = {w: string; beat: number; wiggle?: boolean};
export const Karaoke: React.FC<{words: KWord[]; nowBeat: number; appear: number; color?: string; big?: boolean; portrait?: boolean}> = ({words, nowBeat, appear, color = '#ffd23f', big, portrait}) => {
  let cur = -1;
  words.forEach((w, i) => {
    if (nowBeat >= w.beat - 0.05) cur = i;
  });
  const fs = big ? 76 : portrait ? 58 : 60;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: portrait ? 300 : 58, display: 'flex', justifyContent: 'center', opacity: appear, transform: `translateY(${(1 - appear) * 30}px)`}}>
      <div style={{background: 'rgba(43,35,51,0.86)', border: `5px solid ${PAPER}`, borderRadius: 40, padding: '14px 40px 18px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', maxWidth: portrait ? 980 : 1700, fontFamily: FONT, fontWeight: 700, fontSize: fs, lineHeight: 1.25}}>
        {words.map((w, i) => {
          const active = i === cur;
          const sung = i < cur;
          const next = i + 1 < words.length ? words[i + 1].beat : w.beat + 1;
          const t = Math.min(1, Math.max(0, (nowBeat - w.beat) / Math.max(0.5, next - w.beat)));
          return (
            <span key={i} style={{position: 'relative', color: active ? color : sung ? '#fff' : 'rgba(255,255,255,0.5)', transform: active ? `scale(${1.12 - 0.12 * t})` : undefined, display: 'inline-block'}}>
              {active && <span style={{position: 'absolute', left: '50%', top: -26 - Math.sin(t * Math.PI) * 26, width: 22, height: 22, marginLeft: -11, borderRadius: 11, background: color, border: `3px solid ${INK}`}} />}
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Big letter-sound burst ("a!") – world space. */
export const SoundBurst: React.FC<{x: number; y: number; t: number; text: string; color: string}> = ({x, y, t, text, color}) => {
  if (t < 0 || t > 22) return null;
  const k = interpolate(t, [0, 5, 22], [0.3, 1.15, 1], clamp);
  const op = interpolate(t, [14, 22], [1, 0], clamp);
  return (
    <g transform={`translate(${x} ${y - t * 2}) scale(${k})`} opacity={op}>
      <path d="M 0 -95 L 24 -40 L 86 -54 L 46 -6 L 92 38 L 30 36 L 18 96 L -14 44 L -74 70 L -48 14 L -98 -22 L -36 -36 L -40 -96 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={color} stroke={INK} strokeWidth={6} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

/** Thought cloud for the mystery silhouette. */
export const ThoughtCloud: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-40} cy={190} r={14} fill="#fff" stroke={INK} strokeWidth={4} />
    <circle cx={-20} cy={150} r={22} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M -150 40 Q -190 -40 -110 -80 Q -90 -150 -10 -130 Q 50 -170 110 -110 Q 190 -100 170 -10 Q 200 70 120 100 Q 60 140 -10 110 Q -90 140 -130 90 Q -170 80 -150 40 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    {children}
  </g>
);

/** Countdown ring around a number (screen-space friendly SVG, world coords). p = 0..1 elapsed. */
export const Countdown: React.FC<{x: number; y: number; n: number; p: number; r?: number}> = ({x, y, n, p, r = 70}) => {
  const c = 2 * Math.PI * r;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 12} fill={PAPER} stroke={INK} strokeWidth={6} />
      <circle r={r} fill="none" stroke="#ffd23f" strokeWidth={16} strokeDasharray={`${c * (1 - p)} ${c}`} transform="rotate(-90)" strokeLinecap="round" />
      <text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={100} fill={INK}>
        {n}
      </text>
    </g>
  );
};

/** Disco spots for the dance section (world space). */
export const DiscoLights: React.FC<{frame: number; beat: number}> = ({frame, beat}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {['#ff3d9a', '#2fb4ff', '#ffd21f', '#4dff6a'].map((c, i) => {
      const cx = 960 + Math.sin(frame / 25 + i * 1.7) * 700;
      const cy = 700 + Math.cos(frame / 31 + i) * 220;
      const pulse = 1 + 0.15 * Math.max(0, Math.cos((beat % 1) * Math.PI * 2));
      return <ellipse key={i} cx={cx} cy={cy} rx={260 * pulse} ry={170 * pulse} fill={c} opacity={0.2} />;
    })}
  </g>
);
