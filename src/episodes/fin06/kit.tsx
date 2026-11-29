// fin06 kit – Black Friday episode (neon look continues): Tick the countdown clock, Mega Mart lot, retro Philly street,
// stadium scoreboard, Ruth's pantry, noir office, game show, checkout screen, warehouse club, Swipe's carnival, Tyler's box room.
import React from 'react';
import {FONT, INK} from '../../lib/theme';
import type {Look} from '../../rig/looks';
import {Sky} from '../../sets/sets';
import {StreetLamp} from '../../props/props';
import {FINN_05, NEON, NeonDefs, NeonText, RUTH_05} from '../fin05/kit';

export const FINN_06: Look = {...FINN_05, hat: 'beanie', hatColor: '#3ff0ff'};
export const RUTH_06: Look = {...RUTH_05, body: '#c26bd6', neckColor: '#ffd84a'};

// ------------------------------------------------------------------ Tick, the countdown clock (fake urgency)
export const Tick: React.FC<{x: number; y: number; s?: number; frame: number; talk?: number; panic?: number; time?: string; mood?: 'hype' | 'panic' | 'sad' | 'tiny'}> = ({x, y, s = 1, frame, talk = 0, panic = 0, time = '09:00', mood = 'hype'}) => {
  const shake = (mood === 'hype' || mood === 'panic' ? 1 : 0.2) * Math.sin(frame * 1.7) * (3 + panic * 6);
  const ring = mood === 'panic' || (mood === 'hype' && frame % 30 < 6);
  const blink = frame % 71 < 4;
  const sag = mood === 'sad' ? 18 : 0;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s}) rotate(${shake * 0.6})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={0} cy={170} rx={110} ry={16} fill="rgba(0,0,0,0.25)" stroke="none" />
      {/* legs */}
      <path d="M -50 110 L -70 165 M 50 110 L 70 165" strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={-76} cy={168} rx={26} ry={12} fill={INK} />
      <ellipse cx={76} cy={168} rx={26} ry={12} fill={INK} />
      {/* bells */}
      <g transform={`rotate(${ring ? Math.sin(frame * 2.4) * 18 : 0} -70 -120)`}>
        <path d="M -120 -110 Q -110 -170 -50 -160 Z" fill="#ffd84a" />
      </g>
      <g transform={`rotate(${ring ? -Math.sin(frame * 2.4) * 18 : 0} 70 -120)`}>
        <path d="M 120 -110 Q 110 -170 50 -160 Z" fill="#ffd84a" />
      </g>
      <rect x={-8} y={-168} width={16} height={30} fill="#c9a93a" />
      {/* body */}
      <circle r={130} fill="#ff4a5e" />
      <circle r={104} fill="#fffaf1" />
      {/* digital display as "forehead" */}
      <rect x={-78} y={-86} width={156} height={56} rx={10} fill="#120c2c" />
      <text y={-44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={mood === 'sad' ? '#888' : NEON.red} stroke="none">
        {time}
      </text>
      {/* eyes */}
      {[-38, 38].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={8 + sag / 3} rx={mood === 'tiny' ? 10 : 20} ry={blink ? 3 : mood === 'panic' ? 26 : 22} fill="#fff" />
          {!blink && <circle cx={ex + (mood === 'panic' ? Math.sin(frame) * 4 : 3)} cy={10 + sag / 3} r={mood === 'tiny' ? 5 : 10} fill={INK} />}
        </g>
      ))}
      {mood === 'sad' && <path d="M -62 -18 L -18 -6 M 62 -18 L 18 -6" strokeWidth={6} />}
      {/* mouth */}
      {mood === 'sad' ? (
        <path d={`M -34 ${70} Q 0 ${48 - talk * 10} 34 70`} fill="none" strokeWidth={7} strokeLinecap="round" />
      ) : (
        <path d={`M -40 52 Q 0 ${70 + talk * 40} 40 52 Q 0 ${58} -40 52 Z`} fill="#3a1030" />
      )}
      {/* clock hands as arms */}
      <path d={`M -120 10 L -190 ${-30 + Math.sin(frame / 4) * 30}`} strokeWidth={10} strokeLinecap="round" />
      <path d={`M 120 10 L 190 ${-50 - Math.cos(frame / 4) * 30}`} strokeWidth={10} strokeLinecap="round" />
      <circle cx={-190} cy={-30 + Math.sin(frame / 4) * 30} r={14} fill="#fff" />
      <circle cx={190} cy={-50 - Math.cos(frame / 4) * 30} r={14} fill="#fff" />
      {/* sweat when panicking */}
      {mood === 'panic' && <path d="M 110 -90 q 14 22 0 30 q -14 -8 0 -30 Z" fill="#9fdcff" strokeWidth={3} />}
    </g>
  );
};

// ------------------------------------------------------------------ props
export const Detergent: React.FC<{x: number; y: number; s?: number; big?: boolean; label?: string; rot?: number}> = ({x, y, s = 1, big = true, label, rot = 0}) => {
  const w = big ? 150 : 100;
  const h = big ? 210 : 150;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h + 30} Q ${-w / 2} ${-h} ${-w / 2 + 30} ${-h} L ${w / 2 - 50} ${-h} L ${w / 2} ${-h + 40} L ${w / 2} 0 Z`} fill="#9b7bff" />
      <rect x={-w / 2 + 14} y={-h - 26} width={40} height={30} rx={6} fill="#ffd84a" />
      <path d={`M ${w / 2 - 30} ${-h + 20} q 40 20 0 70`} fill="none" strokeWidth={10} />
      <rect x={-w / 2 + 12} y={-h + 60} width={w - 24} height={h * 0.45} rx={10} fill="#fffaf1" />
      <text x={0} y={-h + 60 + h * 0.25} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={big ? 26 : 20} fill="#7a4adf" stroke="none">
        LAVENDER
      </text>
      <text x={0} y={-h + 60 + h * 0.4} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={big ? 22 : 16} fill={INK} stroke="none">
        {label ?? (big ? '146 loads' : '64 loads')}
      </text>
    </g>
  );
};

export const Tent: React.FC<{x: number; y?: number; s?: number; frame?: number; open?: number}> = ({x, y = 900, s = 1, frame = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={260} ry={26} fill="rgba(0,0,0,0.3)" stroke="none" />
    <path d="M -240 0 L 0 -300 L 240 0 Z" fill="#ff7a1a" />
    <path d="M 0 -300 L 80 0 L -80 0 Z" fill={open > 0 ? '#2a1a3a' : '#e05a10'} />
    <path d="M 0 -300 L -60 -200" strokeWidth={4} />
    <rect x={-210} y={-40} width={90} height={30} rx={10} fill="#3ff0ff" />
    <text x={150} y={-30} fontFamily={FONT} fontWeight={700} fontSize={26} fill="#fff" stroke="none">
      DAY 4
    </text>
    {/* snoring Zs */}
    {open === 0 && [0, 1, 2].map((i) => <text key={i} x={60 + i * 30} y={-320 - ((frame + i * 20) % 60)} fontSize={30 + i * 6} fontFamily={FONT} fontWeight={700} fill="#fff" stroke="none" opacity={1 - ((frame + i * 20) % 60) / 60}>z</text>)}
  </g>
);

export const Box: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; rot?: number; color?: string}> = ({x, y, w = 160, h = 120, label, rot = 0, color = '#c98f5e'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} />
    <rect x={-w / 2} y={-h} width={w} height={20} fill="#a5703f" />
    <rect x={-14} y={-h} width={28} height={h} fill="#e8d2a8" strokeWidth={3} />
    {label && (
      <text x={0} y={-h / 2 + 10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={INK} stroke="none">
        {label}
      </text>
    )}
  </g>
);

export const LlamaLamp: React.FC<{x: number; y: number; s?: number; on?: number}> = ({x, y, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {on > 0 && <circle cx={0} cy={-120} r={150} fill="#fff3a0" opacity={0.25 * on} stroke="none" />}
    <ellipse cx={0} cy={-60} rx={70} ry={45} fill="#fff3d6" />
    <rect x={-50} y={-30} width={14} height={40} fill="#fff3d6" />
    <rect x={36} y={-30} width={14} height={40} fill="#fff3d6" />
    <path d="M 40 -80 L 60 -190 Q 70 -205 85 -195 L 80 -170 L 95 -160 L 70 -150 L 64 -80 Z" fill="#fff3d6" />
    <circle cx={74} cy={-178} r={4} fill={INK} />
    <path d="M 60 -195 L 56 -215 M 72 -200 L 74 -220" strokeWidth={6} />
  </g>
);

// ------------------------------------------------------------------ SETS
/** Mega Mart parking lot, 4:59 AM (pre-dawn). doors 0..1 opens. */
export const MegaMart: React.FC<{frame: number; doors?: number}> = ({frame, doors = 0}) => (
  <g>
    <NeonDefs />
    <defs>
      <linearGradient id="mm-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b0b2a" />
        <stop offset="1" stopColor="#3a2a6a" />
      </linearGradient>
    </defs>
    <rect x={-500} y={-400} width={2920} height={1300} fill="url(#mm-sky)" />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 211) % 2400 - 240} cy={(i * 67) % 300} r={2 + (i % 3)} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(frame / 30 + i))} />)}
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <rect x={300} y={300} width={1500} height={580} fill="#2f3a6a" />
      <rect x={280} y={260} width={1540} height={60} fill="#1f2650" />
      {/* doors */}
      <rect x={880} y={560} width={360} height={320} fill="#ffe9a8" />
      <rect x={880 - doors * 170} y={560} width={180} height={320} fill="#9fd4ff" opacity={0.85} />
      <rect x={1060 + doors * 170} y={560} width={180} height={320} fill="#9fd4ff" opacity={0.85} />
      {[420, 1340, 1560].map((wx) => (
        <rect key={wx} x={wx} y={580} width={180} height={200} fill="#5a6aa0" />
      ))}
    </g>
    <NeonText x={1060} y={430} text="MEGA MART" size={110} color={NEON.red} />
    <NeonText x={1060} y={515} text="BLACK FRIDAY ★ DOORS 5 AM" size={44} color={NEON.gold} flicker={frame % 40 < 30 ? 1 : 0.4} />
    {/* parking lot */}
    <rect x={-500} y={880} width={2920} height={400} fill="#33334a" />
    {Array.from({length: 12}, (_, i) => (
      <line key={i} x1={-400 + i * 260} y1={900} x2={-500 + i * 290} y2={1100} stroke="#e6e0d0" strokeWidth={6} />
    ))}
    <StreetLamp x={150} y={890} on />
    <StreetLamp x={1950} y={890} on />
    <ellipse cx={1060} cy={900} rx={500} ry={40} fill="#ffe9a8" opacity={0.15 + doors * 0.25} />
  </g>
);

/** Retro 1960s Philadelphia downtown (sepia), traffic jam. */
export const RetroStreet: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#e9d6b0" />
    {Array.from({length: 8}, (_, i) => (
      <g key={i} stroke={INK} strokeWidth={5}>
        <rect x={-300 + i * 300} y={180 + (i % 3) * 60} width={260} height={720} fill={['#c9a27a', '#b88a64', '#d4b48c'][i % 3]} />
        {Array.from({length: 12}, (_, k) => (
          <rect key={k} x={-280 + i * 300 + (k % 3) * 80} y={220 + (i % 3) * 60 + Math.floor(k / 3) * 120} width={50} height={70} fill="#f6e7c8" />
        ))}
      </g>
    ))}
    <g transform="translate(960 160)" stroke={INK} strokeWidth={5}>
      <rect x={-260} y={-60} width={520} height={100} rx={14} fill="#8a3b2a" />
      <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#f6e7c8" stroke="none">
        DEPARTMENT STORE
      </text>
    </g>
    <rect x={-500} y={880} width={2920} height={400} fill="#8a7a62" />
    {/* jammed vintage cars */}
    {Array.from({length: 7}, (_, i) => {
      const cx = -200 + i * 330 + Math.sin(frame / 10 + i) * 3;
      return (
        <g key={i} transform={`translate(${cx} 960)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M -140 -10 L -140 -70 Q -130 -90 -90 -95 L -60 -140 L 60 -140 L 90 -95 Q 140 -90 145 -60 L 145 -10 Z" fill={['#b8a088', '#a08470', '#c8b49a'][i % 3]} />
          <rect x={-50} y={-130} width={45} height={34} fill="#f6e7c8" />
          <rect x={5} y={-130} width={45} height={34} fill="#f6e7c8" />
          <circle cx={-80} cy={-10} r={30} fill="#3a3028" />
          <circle cx={80} cy={-10} r={30} fill="#3a3028" />
        </g>
      );
    })}
    {/* film grain lines */}
    {Array.from({length: 6}, (_, i) => (
      <line key={i} x1={(i * 431 + frame * 37) % 2400 - 240} y1={-400} x2={(i * 431 + frame * 37) % 2400 - 240} y2={1300} stroke="#3a2a1a" strokeOpacity={0.08} strokeWidth={3} />
    ))}
  </g>
);

/** Stadium scoreboard at night. */
export const Stadium: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <NeonDefs />
    <rect x={-500} y={-400} width={2920} height={1300} fill="#0d0b26" />
    {/* stand lights */}
    {[-100, 2020].map((lx, i) => (
      <g key={i}>
        <rect x={lx - 10} y={100} width={20} height={800} fill="#3a3456" />
        <rect x={lx - 80} y={60} width={160} height={70} rx={10} fill="#fff6c2" />
        <path d={`M ${lx} 130 L ${lx + (i ? -900 : 900)} 900 L ${lx + (i ? -500 : 500)} 900 Z`} fill="#fff6c2" opacity={0.06} />
      </g>
    ))}
    {/* crowd */}
    {Array.from({length: 60}, (_, i) => (
      <circle key={i} cx={-300 + (i * 47) % 2500} cy={760 + (i % 3) * 30 + Math.sin(frame / 5 + i) * 6} r={22} fill={['#ff4fd8', '#3ff0ff', '#ffd84a', '#b6ff4a'][i % 4]} opacity={0.5} />
    ))}
    {/* scoreboard */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={360} y={80} width={1200} height={520} rx={26} fill="#120c2c" />
      <rect x={340} y={600} width={60} height={300} fill="#3a3456" />
      <rect x={1520} y={600} width={60} height={300} fill="#3a3456" />
    </g>
    <rect x={380} y={100} width={1160} height={480} rx={20} fill="none" stroke={NEON.cyan} strokeWidth={6} filter="url(#nglow)" />
    <rect x={-500} y={880} width={2920} height={400} fill="#2f7a3a" />
    {Array.from({length: 8}, (_, i) => (
      <rect key={i} x={-500 + i * 400} y={880} width={200} height={400} fill="#348a40" />
    ))}
  </g>
);

/** Grandma's pantry: shelves stacked with paper towels and detergent. */
export const Pantry: React.FC<{frame: number; open?: number}> = ({frame, open = 1}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#f6e2c8" />
    <rect x={-500} y={880} width={2920} height={400} fill="#b07a4a" />
    {/* pantry shelves */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={760} y={120} width={1000} height={760} fill="#8a5a3c" />
      {[0, 1, 2, 3].map((r) => (
        <rect key={r} x={760} y={290 + r * 170} width={1000} height={20} fill="#c98f5e" />
      ))}
    </g>
    {Array.from({length: 42}, (_, i) => {
      const row = Math.floor(i / 11);
      const col = i % 11;
      return (
        <g key={i} transform={`translate(${800 + col * 88} ${290 + row * 170})`} stroke={INK} strokeWidth={4}>
          <rect x={-34} y={-130} width={68} height={130} rx={14} fill="#fffaf1" />
          <rect x={-34} y={-90} width={68} height={40} fill={['#5fb3a3', '#ff7a8a', '#9b7bff'][i % 3]} />
        </g>
      );
    })}
    {/* pantry doors */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={760 - open * 480} y={120} width={500} height={760} fill="#d4a06a" />
      <rect x={1260 + open * 480} y={120} width={500} height={760} fill="#d4a06a" />
    </g>
    {/* kitchen bits */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-200} y={600} width={700} height={280} fill="#fffaf1" />
      <rect x={-200} y={580} width={700} height={30} fill="#5fb3a3" />
      <rect x={0} y={200} width={300} height={240} fill="#bfe6ff" />
    </g>
  </g>
);

/** Noir detective office (night, blinds). */
export const NoirOffice: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#1c1a2a" />
    {/* window with blinds + neon */}
    <rect x={1100} y={140} width={620} height={520} fill="#2a2850" stroke={INK} strokeWidth={6} />
    <NeonText x={1410} y={330} text="SALE" size={140} color={NEON.red} flicker={frame % 50 < 44 ? 1 : 0.3} />
    {Array.from({length: 13}, (_, i) => (
      <rect key={i} x={1100} y={150 + i * 40} width={620} height={16} fill="#3a3456" />
    ))}
    {/* blinds shadow on floor */}
    {Array.from({length: 8}, (_, i) => (
      <path key={i} d={`M ${200 + i * 70} 880 L ${600 + i * 70} 880 L ${700 + i * 80} 1200 L ${250 + i * 80} 1200 Z`} fill="#fff" opacity={0.05} />
    ))}
    <rect x={-500} y={880} width={2920} height={400} fill="#2a2638" />
    {/* desk */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={-80} y={640} width={760} height={40} fill="#5a3a2a" />
      <rect x={-50} y={680} width={40} height={200} fill="#4a2a1a" />
      <rect x={610} y={680} width={40} height={200} fill="#4a2a1a" />
      <rect x={60} y={560} width={120} height={80} fill="#3a3456" />
      <circle cx={440} cy={600} r={40} fill="#ffd84a" opacity={0.8} />
      <path d="M 420 640 L 400 560 L 480 560 L 460 640 Z" fill="#2b2333" />
    </g>
    {/* lamp cone */}
    <path d="M 440 560 L 260 880 L 640 880 Z" fill="#ffe8a0" opacity={0.08} />
  </g>
);

/** Game show stage for Tick. */
export const ShowStage: React.FC<{frame: number; alarm?: number}> = ({frame, alarm = 0}) => (
  <g>
    <NeonDefs />
    <rect x={-500} y={-400} width={2920} height={1300} fill={alarm > 0 ? '#3a0a1a' : '#1a0f3a'} />
    {Array.from({length: 16}, (_, i) => (
      <path key={i} d={`M 960 1000 L ${-600 + i * 200} -400 L ${-500 + i * 200} -400 Z`} fill={i % 2 ? NEON.pink : NEON.violet} opacity={0.08 + (alarm > 0 && (i + Math.floor(frame / 3)) % 2 ? 0.12 : 0)} />
    ))}
    {Array.from({length: 24}, (_, i) => (
      <circle key={i} cx={-200 + i * 100} cy={120} r={14} fill={(i + Math.floor(frame / 4)) % 3 ? NEON.gold : '#fff'} filter="url(#nglow)" />
    ))}
    <NeonText x={960} y={250} text="DEAL OR DOOM" size={110} color={NEON.pink} />
    <rect x={-500} y={880} width={2920} height={400} fill="#120c2c" />
    <ellipse cx={960} cy={890} rx={760} ry={60} fill={NEON.violet} opacity={0.3} />
    {/* podium with BUY button */}
    <g transform="translate(1500 880)" stroke={INK} strokeWidth={6}>
      <rect x={-120} y={-260} width={240} height={260} fill="#3a3456" />
      <ellipse cx={0} cy={-270} rx={90} ry={30} fill="#ff4a5e" />
      <text y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff" stroke="none">
        BUY!
      </text>
    </g>
  </g>
);

/** Online checkout screen UI (world space, fills the frame) – the threshold trick. */
export const Checkout: React.FC<{frame: number; subtotal: number; target?: number}> = ({frame, subtotal, target = 100}) => {
  const frac = Math.min(1, subtotal / target);
  return (
    <g>
      <NeonDefs />
      <rect x={-500} y={-400} width={2920} height={1300} fill="#0f1030" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={160} y={80} width={1600} height={760} rx={30} fill="#f4f6ff" />
        <rect x={160} y={80} width={1600} height={80} rx={30} fill="#3a3456" />
      </g>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={220 + i * 40} cy={120} r={12} fill={['#ff6b6b', '#f6c945', '#5fd38a'][i]} />
      ))}
      <text x={960} y={135} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">
        shopmart.example/cart
      </text>
      <text x={260} y={260} fontFamily={FONT} fontWeight={700} fontSize={56} fill={INK}>
        Your cart
      </text>
      <text x={1660} y={260} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={64} fill={INK}>
        ${subtotal.toFixed(2)}
      </text>
      {/* progress bar */}
      <rect x={260} y={320} width={1400} height={60} rx={30} fill="#dde0f0" stroke={INK} strokeWidth={5} />
      <rect x={260} y={320} width={1400 * frac} height={60} rx={30} fill={frac >= 1 ? '#5fd38a' : '#ffb03a'} />
      <text x={960} y={362} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={INK}>
        {frac >= 1 ? '🎉 $20 OFF UNLOCKED!' : `Spend $${(target - subtotal).toFixed(2)} more to get $20 OFF!`}
      </text>
      {/* items */}
      {['🧦 socks ×3 · $24.00', '🔌 phone charger · $18.00', '🧴 detergent · $30.00'].map((t, i) => (
        <text key={t} x={300} y={480 + i * 80} fontFamily={FONT} fontWeight={600} fontSize={44} fill={INK}>
          {t}
        </text>
      ))}
      {subtotal >= 99 && (
        <text x={300} y={720} fontFamily={FONT} fontWeight={700} fontSize={44} fill="#7a4adf">
          🦙 llama lamp (glows!) · $28.00
        </text>
      )}
      <g transform={`translate(1480 ${730 + Math.sin(frame / 6) * 4})`} stroke={INK} strokeWidth={5}>
        <rect x={-160} y={-50} width={320} height={90} rx={45} fill="#ff4a5e" />
        <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff" stroke="none">
          CHECKOUT
        </text>
      </g>
      <rect x={-500} y={880} width={2920} height={400} fill="#1a1a40" />
    </g>
  );
};

/** Warehouse club aisle with giant shelves. */
export const Warehouse: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#dfe6ee" />
    {/* ceiling lights */}
    {Array.from({length: 8}, (_, i) => (
      <rect key={i} x={-300 + i * 320} y={20} width={200} height={20} fill="#fffbe0" stroke={INK} strokeWidth={3} />
    ))}
    {/* shelving racks */}
    {[0, 1].map((side) => (
      <g key={side} transform={`translate(${side ? 1320 : -260} 0)`} stroke={INK} strokeWidth={6}>
        <rect x={0} y={120} width={860} height={760} fill="#ff7a1a" opacity={0.15} />
        <rect x={0} y={120} width={24} height={760} fill="#ff7a1a" />
        <rect x={836} y={120} width={24} height={760} fill="#ff7a1a" />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={0} y={360 + r * 250} width={860} height={20} fill="#3a7bd5" />
        ))}
        {Array.from({length: 18}, (_, i) => (
          <rect key={i} x={40 + (i % 6) * 135} y={240 + Math.floor(i / 6) * 250} width={110} height={120} fill={['#9b7bff', '#5fb3a3', '#ffd84a', '#ff7a8a'][i % 4]} />
        ))}
      </g>
    ))}
    <rect x={-500} y={880} width={2920} height={400} fill="#b8c0cc" />
    {Array.from({length: 10}, (_, i) => (
      <line key={i} x1={-500 + i * 300} y1={880} x2={-700 + i * 340} y2={1300} stroke="#a0a8b4" strokeWidth={4} />
    ))}
  </g>
);

/** Night library / Ruth's reading nook with lamp. */
export const Library: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#2a1f3a" />
    {[0, 1, 2, 3, 4].map((k) => (
      <g key={k} transform={`translate(${-200 + k * 460} 0)`} stroke={INK} strokeWidth={5}>
        <rect x={0} y={80} width={400} height={800} fill="#5a3a2a" />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x={0} y={220 + r * 150} width={400} height={14} fill="#3a2418" />
            {Array.from({length: 10}, (_, b) => (
              <rect key={b} x={12 + b * 38} y={110 + r * 150} width={30} height={110} fill={['#9b4a4a', '#4a6a9b', '#6a9b4a', '#c9a93a', '#7a4a9b'][(b + r + k) % 5]} strokeWidth={3} />
            ))}
          </g>
        ))}
      </g>
    ))}
    <rect x={-500} y={880} width={2920} height={400} fill="#4a2f2a" />
    <ellipse cx={600} cy={880} rx={600} ry={90} fill="#ffe8a0" opacity={0.12} />
    {/* armchair */}
    <g transform="translate(560 880)" stroke={INK} strokeWidth={6}>
      <rect x={-200} y={-250} width={400} height={250} rx={40} fill="#8a3b5a" />
      <rect x={-240} y={-160} width={80} height={160} rx={30} fill="#7a2b4a" />
      <rect x={160} y={-160} width={80} height={160} rx={30} fill="#7a2b4a" />
    </g>
  </g>
);

/** Swipe's buy-now-pay-later carnival. */
export const BnplCarnival: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <NeonDefs />
    <rect x={-500} y={-400} width={2920} height={1300} fill="#14082e" />
    {Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 211) % 2400 - 240} cy={(i * 59) % 400} r={2} fill="#fff" opacity={0.6} />)}
    {/* big top tent */}
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <path d="M 200 880 L 200 420 L 960 100 L 1720 420 L 1720 880 Z" fill="#e5302f" />
      {Array.from({length: 8}, (_, i) => (
        <path key={i} d={`M ${200 + i * 190} 420 L 960 100 L ${295 + i * 190} 420 L ${295 + i * 190} 880 L ${200 + i * 190} 880 Z`} fill="#fffaf1" opacity={i % 2 ? 1 : 0} />
      ))}
      <path d="M 780 880 L 960 520 L 1140 880 Z" fill="#2a1030" />
    </g>
    {Array.from({length: 16}, (_, i) => (
      <circle key={i} cx={220 + i * 100} cy={420 + Math.abs(i - 7.5) * -40 + 300 - 300} r={12} fill={(i + Math.floor(frame / 5)) % 2 ? NEON.gold : '#fff'} filter="url(#nglow)" />
    ))}
    <NeonText x={960} y={360} text="PAY LATER LAND" size={78} color={NEON.gold} />
    <NeonText x={960} y={440} text="later · later · later" size={38} color={NEON.pink} />
    <rect x={-500} y={880} width={2920} height={400} fill="#2a1a40" />
  </g>
);

/** Tyler's living room buried in boxes. */
export const BoxRoom: React.FC<{frame: number; boxes?: number}> = ({frame, boxes = 1}) => (
  <g>
    <rect x={-500} y={-400} width={2920} height={1300} fill="#a8c4e8" />
    <rect x={-500} y={-400} width={2920} height={1300} fill="url(#none)" />
    <g stroke={INK} strokeWidth={6}>
      <rect x={1300} y={180} width={420} height={320} fill="#ffe9a8" />
      <line x1={1510} y1={180} x2={1510} y2={500} />
      <rect x={-200} y={560} width={520} height={200} rx={30} fill="#5a6aa0" />
      <rect x={-220} y={520} width={560} height={70} rx={30} fill="#6a7ab0" />
    </g>
    <rect x={-500} y={880} width={2920} height={400} fill="#c9a27a" />
    {boxes > 0 &&
      [
        [820, 900, 220, 160, 'TOILET SEAT (HEATED)', -3],
        [1060, 900, 200, 140, 'PHONE CASE', 4],
        [1260, 900, 180, 120, 'PHONE CASE', -6],
        [1440, 900, 220, 180, 'AIR FRYER #2', 2],
        [940, 740, 180, 120, 'PHONE CASE', 8],
        [1680, 900, 240, 150, '???', -2],
        [1200, 780, 160, 110, 'SOCKS', -8],
      ].map(([x, y, w, h, l, r], i) => <Box key={i} x={x as number} y={(y as number) - (1 - boxes) * 700} w={w as number} h={h as number} label={l as string} rot={r as number} />)}
  </g>
);

/** Store returns counter (outro). */
export const ReturnsDesk: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <NeonDefs />
    <rect x={-500} y={-400} width={2920} height={1300} fill="#f2ede4" />
    <NeonText x={1300} y={220} text="RETURNS" size={110} color={NEON.cyan} />
    <NeonText x={1300} y={300} text="no questions · just regrets" size={38} color={NEON.pink} />
    <rect x={-500} y={880} width={2920} height={400} fill="#d6cfc2" />
    {Array.from({length: 12}, (_, i) => (
      <line key={i} x1={-500 + i * 240} y1={880} x2={-600 + i * 270} y2={1300} stroke="#c4bcae" strokeWidth={4} />
    ))}
    {/* counter in the back (behind actors) */}
    <g stroke={INK} strokeWidth={6}>
      <rect x={1000} y={560} width={760} height={200} fill="#5a6aa0" />
      <rect x={980} y={540} width={800} height={30} fill="#3a4a80" />
      <rect x={1400} y={430} width={140} height={110} rx={10} fill="#120c2c" />
      <text x={1470} y={505} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={NEON.lime} stroke="none">
        +$
      </text>
    </g>
    {/* return pile */}
    <Box x={1150} y={540} w={180} h={120} label="TOILET SEAT" rot={-4} />
    <Box x={1640} y={540} w={140} h={90} label="CASES ×3" rot={5} />
    <LlamaLamp x={1300} y={540} s={0.7} on={0.4 + 0.3 * Math.sin(frame / 8)} />
  </g>
);
