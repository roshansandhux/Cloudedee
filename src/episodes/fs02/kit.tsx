// FINN STICKS #2 "PANIC." – episode sets, props and screen graphics
import React from 'react';
import {interpolate, random} from 'remotion';
import {OUT} from '../../finnsticks/characters';
import {FLOOR, Glow, Rain, Tree, UIText} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ───────────────────────── money maths (illustrative) ─────────────────────────
/** Index-fund share price path used for the whole episode (illustrative): $100 → crash $65 → back to $100 → $115. */
export function pricePath(month: number) {
  const k = [
    [0, 100],
    [2, 92],
    [4, 76],
    [6, 65],
    [9, 74],
    [12, 86],
    [15, 94],
    [18, 100],
    [24, 108],
    [30, 115],
  ];
  for (let i = 1; i < k.length; i++) {
    if (month <= k[i][0]) {
      const [m0, p0] = k[i - 1];
      const [m1, p1] = k[i];
      return p0 + ((p1 - p0) * (month - m0)) / (m1 - m0);
    }
  }
  return 115;
}
export const SHARES = 200; // $20,000 at $100
export const SOLD_AT = 6; // month he sells (price $65 → $13,000)
export const REBUY_AT = 18; // month he buys back (price $100 → 130 shares)
export const holderValue = (m: number) => SHARES * pricePath(m);
export const sellerValue = (m: number) => {
  const cash = SHARES * pricePath(SOLD_AT); // 13,000
  if (m < SOLD_AT) return holderValue(m);
  if (m < REBUY_AT) return cash;
  return (cash / pricePath(REBUY_AT)) * pricePath(m); // 130 shares
};
export const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;

// ───────────────────────── sets ─────────────────────────
/** Finn's new apartment living room (night: lit by the phone; day: soft). */
export const LivingRoom: React.FC<{frame: number; mood: 'night' | 'day'; red?: number; tv?: React.ReactNode; storm?: boolean}> = ({frame, mood, red = 0, tv, storm}) => {
  const night = mood === 'night';
  const P = night
    ? {wall: ['#1b1a2a', '#0c0b14'], floor: '#15121a', sofa: '#2f2d45', sofaDark: '#23213a', trim: '#0b0a10', win: ['#0a1328', '#16243f']}
    : {wall: ['#e6eef2', '#c8d6de'], floor: '#9c7a5c', sofa: '#4f7f8f', sofaDark: '#3e6a79', trim: '#b7c4cb', win: ['#a7d8f5', '#e2f4ff']};
  return (
    <g>
      <defs>
        <linearGradient id={`lr-w-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.wall[0]} />
          <stop offset="1" stopColor={P.wall[1]} />
        </linearGradient>
        <linearGradient id={`lr-win-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.win[0]} />
          <stop offset="1" stopColor={P.win[1]} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-200} width={2720} height={1110} fill={`url(#lr-w-${mood})`} />
      {/* vertical wallpaper stripes */}
      {Array.from({length: 26}).map((_, i) => (
        <rect key={i} x={-400 + i * 110} y={-200} width={4} height={1080} fill="#000" opacity={0.05} />
      ))}
      <rect x={-400} y={FLOOR - 18} width={2720} height={18} fill={P.trim} />
      <rect x={-400} y={FLOOR} width={2720} height={500} fill={P.floor} />
      <ellipse cx={900} cy={FLOOR + 60} rx={620} ry={70} fill={night ? '#26203a' : '#c98f6a'} opacity={0.7} />
      {/* big window with skyline (left) */}
      <g>
        <rect x={120} y={140} width={560} height={520} fill={`url(#lr-win-${mood})`} stroke={OUT} strokeWidth={8} />
        <path
          d="M 120 620 L 120 470 L 190 470 L 190 410 L 260 410 L 260 500 L 320 500 L 320 360 L 400 360 L 400 450 L 460 450 L 460 390 L 540 390 L 540 480 L 600 480 L 600 430 L 680 430 L 680 660 L 120 660 Z"
          fill={night ? '#060a15' : '#8fb3c7'}
        />
        {night &&
          Array.from({length: 26}).map((_, i) => (
            <rect key={i} x={140 + ((i * 97) % 520)} y={400 + ((i * 53) % 210)} width={9} height={11} fill="#f5c46a" opacity={0.25 + 0.4 * ((i * 7) % 3 === 0 ? 1 : 0.4) * (0.6 + 0.4 * Math.sin(frame / (20 + i)))} />
          ))}
        {storm && <Rain x={120} y={140} w={560} h={520} frame={frame} n={60} />}
        {storm && frame % 190 > 178 && <rect x={120} y={140} width={560} height={520} fill="#e2eaff" opacity={(frame % 190) % 2 ? 0.55 : 0.2} />}
        <path d="M 400 140 L 400 660 M 120 400 L 680 400" stroke={OUT} strokeWidth={8} />
        <rect x={100} y={652} width={600} height={22} fill={P.trim} stroke={OUT} strokeWidth={5} />
      </g>
      {/* floor lamp (right) */}
      <g>
        <rect x={1700} y={420} width={10} height={480} fill="#2a2630" stroke={OUT} strokeWidth={3} />
        <path d="M 1640 420 L 1770 420 L 1740 340 L 1670 340 Z" fill={night ? '#3a3448' : '#f2d9a2'} stroke={OUT} strokeWidth={5} />
        <ellipse cx={1705} cy={900} rx={60} ry={12} fill="#000" opacity={0.25} />
      </g>
      {/* wall TV (right) */}
      <g>
        <rect x={1220} y={250} width={400} height={240} rx={10} fill="#0b0c12" stroke={OUT} strokeWidth={8} />
        {tv && (
          <svg x={1232} y={262} width={376} height={216} viewBox="0 0 376 216">
            {tv}
          </svg>
        )}
        <rect x={1400} y={490} width={40} height={20} fill="#1a1a22" />
      </g>
      {/* plant */}
      <g transform="translate(1880 900)">
        <path d="M -40 0 L -30 -90 L 30 -90 L 40 0 Z" fill="#b36a45" stroke={OUT} strokeWidth={5} />
        {[-50, -20, 10, 40].map((a, i) => (
          <ellipse key={i} cx={a * 0.6} cy={-150 - (i % 2) * 30} rx={22} ry={70} transform={`rotate(${a} ${a * 0.6} ${-110})`} fill={night ? '#2d4a35' : '#4f9a5c'} stroke={OUT} strokeWidth={4} />
        ))}
      </g>
      {/* sofa (centre) */}
      <g>
        <rect x={640} y={600} width={760} height={170} rx={40} fill={P.sofaDark} stroke={OUT} strokeWidth={7} />
        <rect x={600} y={700} width={840} height={150} rx={30} fill={P.sofa} stroke={OUT} strokeWidth={7} />
        <rect x={580} y={650} width={90} height={210} rx={30} fill={P.sofa} stroke={OUT} strokeWidth={7} />
        <rect x={1370} y={650} width={90} height={210} rx={30} fill={P.sofa} stroke={OUT} strokeWidth={7} />
        <rect x={620} y={850} width={26} height={50} fill={OUT} />
        <rect x={1394} y={850} width={26} height={50} fill={OUT} />
      </g>
      {red > 0 && <rect x={-400} y={-200} width={2720} height={1500} fill="#ff1020" opacity={red * (0.1 + 0.05 * Math.sin(frame / 3))} style={{mixBlendMode: 'screen'}} />}
    </g>
  );
};

/** Coffee table in front of the sofa (draw in `front` so Finn can stand behind it). */
export const CoffeeTable: React.FC<{x: number; y: number; night?: boolean; children?: React.ReactNode}> = ({x, y, night, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-210} y={-70} width={420} height={26} rx={8} fill={night ? '#3a2a24' : '#a2724c'} stroke={OUT} strokeWidth={6} />
    <rect x={-180} y={-44} width={20} height={44} fill={OUT} />
    <rect x={160} y={-44} width={20} height={44} fill={OUT} />
    {children}
  </g>
);

/** Open hill with a pond and Finn's money tree. sky: day / storm / sunrise. */
export const Hill: React.FC<{frame: number; sky: 'day' | 'storm' | 'sunrise'; tree: number; treeX?: number; fruit?: number; clear?: number; uid: string}> = ({frame, sky, tree, treeX = 1240, fruit = 0, clear = 0, uid}) => {
  const SK = {day: ['#7cc3f0', '#d6efff'], storm: ['#1b2130', '#3a4256'], sunrise: ['#ff9f7a', '#ffe2b0']}[sky];
  const grass = {day: ['#7cc867', '#5aa94e'], storm: ['#2c4a34', '#1f3627'], sunrise: ['#9cc46a', '#77a654']}[sky];
  return (
    <g>
      <defs>
        <linearGradient id={`hs-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SK[0]} />
          <stop offset="1" stopColor={SK[1]} />
        </linearGradient>
      </defs>
      <rect x={-600} y={-300} width={3200} height={1300} fill={`url(#hs-${uid})`} />
      {sky === 'storm' && clear > 0 && <rect x={-600} y={-300} width={3200} height={1300} fill="#ffc690" opacity={clear * 0.75} />}
      {sky !== 'storm' && <circle cx={sky === 'sunrise' ? 420 : 1650} cy={sky === 'sunrise' ? 640 : 200} r={sky === 'sunrise' ? 120 : 70} fill={sky === 'sunrise' ? '#ffd27a' : '#fff4c2'} />}
      {sky === 'storm' && clear > 0 && <circle cx={420} cy={700 - clear * 60} r={120} fill="#ffd27a" opacity={clear} />}
      {/* clouds */}
      {Array.from({length: 6}).map((_, i) => {
        const cx = ((i * 420 + frame * (sky === 'storm' ? 1.6 : 0.4)) % 2800) - 500;
        const cy = 120 + (i % 3) * 70;
        const col = sky === 'storm' ? '#11141d' : '#ffffff';
        return (
          <g key={i} opacity={sky === 'storm' ? 0.9 - clear * 0.5 : 0.85}>
            <ellipse cx={cx} cy={cy} rx={sky === 'storm' ? 260 : 130} ry={sky === 'storm' ? 80 : 36} fill={col} />
            <ellipse cx={cx + 90} cy={cy - 30} rx={sky === 'storm' ? 180 : 80} ry={sky === 'storm' ? 70 : 34} fill={col} />
          </g>
        );
      })}
      {/* far hills */}
      <path d="M -600 720 Q 0 560 600 700 T 1800 660 T 2600 700 L 2600 1000 L -600 1000 Z" fill={grass[1]} opacity={0.7} />
      {/* main hill */}
      <path d="M -600 860 Q 400 780 1240 800 T 2600 860 L 2600 1400 L -600 1400 Z" fill={grass[0]} stroke={OUT} strokeWidth={6} />
      {/* pond */}
      <ellipse cx={560} cy={925} rx={260} ry={46} fill={sky === 'storm' ? '#141a26' : '#5fa8d8'} stroke={OUT} strokeWidth={5} />
      <ellipse cx={520} cy={915} rx={140} ry={12} fill="#fff" opacity={0.18} />
      {/* grass tufts */}
      {Array.from({length: 22}).map((_, i) => {
        const gx = -200 + i * 130 + random(`g${i}`) * 50;
        if (gx > 280 && gx < 840) return null;
        return <path key={i} d={`M ${gx} 880 l 6 -22 l 4 18 l 6 -26 l 4 30`} stroke={OUT} strokeWidth={3} fill="none" opacity={0.5} />;
      })}
      {/* the money tree */}
      {tree > 0.02 && (
        <g>
          {tree < 0.35 ? (
            <g transform={`translate(${treeX} 820) scale(${0.4 + tree * 1.6})`}>
              <path d="M 0 0 C 0 -30 0 -50 2 -70" stroke="#5a3b22" strokeWidth={6} fill="none" />
              <ellipse cx={-16} cy={-64} rx={18} ry={9} transform="rotate(-30 -16 -64)" fill="#6bc35a" stroke={OUT} strokeWidth={3} />
              <ellipse cx={18} cy={-76} rx={18} ry={9} transform="rotate(25 18 -76)" fill="#6bc35a" stroke={OUT} strokeWidth={3} />
            </g>
          ) : (
            <Tree x={treeX} y={822} s={interpolate(tree, [0.35, 1], [0.45, 1.35])} c={sky === 'storm' ? '#3f7a45' : '#5fae5a'} />
          )}
          {/* golden fruit = value */}
          {fruit > 0 &&
            Array.from({length: 12}).map((_, i) => {
              const sc = interpolate(tree, [0.35, 1], [0.45, 1.35]);
              const a = (i / 12) * Math.PI * 2;
              const r = 70 + (i % 3) * 24;
              const op = interpolate(fruit, [i / 12, i / 12 + 0.15], [0, 1], clamp);
              return <circle key={i} cx={treeX + Math.cos(a) * r * sc} cy={822 - 250 * sc + Math.sin(a) * r * 0.6 * sc} r={11 * sc} fill="#f4c542" stroke={OUT} strokeWidth={3} opacity={op} />;
            })}
        </g>
      )}
      {sky === 'storm' && <Rain x={-600} y={-300} w={3200} h={1300} frame={frame} n={160} color="#8796b5" />}
      {sky === 'storm' && clear < 0.5 && frame % 170 > 160 && <rect x={-600} y={-300} width={3200} height={1300} fill="#dfe8ff" opacity={(frame % 170) % 2 ? 0.35 : 0.12} />}
    </g>
  );
};

/** Nightmare sea: black water, falling red candles, lightning. */
export const StormSea: React.FC<{frame: number; flash?: number}> = ({frame, flash = 0}) => {
  const wave = (k: number, amp: number, y: number) => {
    let d = `M -800 ${y}`;
    for (let x = -800; x <= 2800; x += 40) d += ` L ${x} ${y + Math.sin(x / 140 + frame / (14 + k * 4) + k) * amp + Math.sin(x / 61 + frame / 9) * amp * 0.3}`;
    return d + ' L 2800 1400 L -800 1400 Z';
  };
  return (
    <g>
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050409" />
          <stop offset="0.7" stopColor="#1a0a12" />
          <stop offset="1" stopColor="#2c0d14" />
        </linearGradient>
      </defs>
      <rect x={-800} y={-400} width={3600} height={1800} fill="url(#ss-sky)" />
      {/* falling red candles in the sky (a chart collapsing) */}
      {Array.from({length: 26}).map((_, i) => {
        const x = -500 + i * 120 + random(`cx${i}`) * 40;
        const h = 80 + random(`ch${i}`) * 160;
        const y = ((frame * (3 + random(`cv${i}`) * 4) + random(`cy${i}`) * 900) % 1100) - 300;
        return (
          <g key={i} opacity={0.35 + random(`co${i}`) * 0.4}>
            <line x1={x + 14} y1={y - 30} x2={x + 14} y2={y + h + 30} stroke="#ff3045" strokeWidth={3} />
            <rect x={x} y={y} width={28} height={h} fill="#c8102e" stroke="#ff5466" strokeWidth={2} />
          </g>
        );
      })}
      {/* lightning */}
      {flash > 0 && (
        <g opacity={flash}>
          <rect x={-800} y={-400} width={3600} height={1800} fill="#ffd6dc" opacity={0.35} />
          <path d="M 1500 -100 L 1430 150 L 1500 150 L 1380 420 L 1460 420 L 1330 700" stroke="#fff" strokeWidth={9} fill="none" />
        </g>
      )}
      <path d={wave(0, 34, 700)} fill="#14070c" opacity={0.9} />
      <path d={wave(1, 46, 780)} fill="#0c0408" stroke="#5a0f1c" strokeWidth={4} />
      <path d={wave(2, 30, 880)} fill="#070205" stroke="#3a0a13" strokeWidth={4} />
    </g>
  );
};

/** Finn's paper boat (a folded page). */
export const PaperBoat: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -260 -60 L 260 -60 L 180 40 L -180 40 Z" fill="#efe6cf" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    {[-150, -60, 30, 120].map((lx) => (
      <line key={lx} x1={lx} y1={-50} x2={lx + 30} y2={30} stroke="#9fb4d8" strokeWidth={3} opacity={0.7} />
    ))}
    <path d="M -260 -60 L 0 -10 L 260 -60" stroke={OUT} strokeWidth={5} fill="none" opacity={0.5} />
  </g>
);

/** Surreal waiting room – Shadow is the receptionist. */
export const WaitingRoom: React.FC<{frame: number; serving: string; rise: number; blink?: boolean}> = ({frame, serving, rise, blink}) => {
  const months = rise * 12; // window chart: from the bottom (month 6) up to month 18
  const pts = Array.from({length: 25}).map((_, i) => {
    const m = SOLD_AT + (i / 24) * 12;
    return {x: 220 + (i / 24) * 420, y: 560 - (pricePath(m) - 60) * 5.2, show: m <= SOLD_AT + months};
  });
  const shown = pts.filter((p) => p.show);
  return (
    <g>
      <rect x={-400} y={-200} width={2720} height={1110} fill="#cfe0d8" />
      <rect x={-400} y={560} width={2720} height={340} fill="#b7cfc4" />
      <rect x={-400} y={556} width={2720} height={8} fill="#8fa89c" />
      <rect x={-400} y={FLOOR - 16} width={2720} height={16} fill="#7f978b" />
      {Array.from({length: 22}).map((_, i) => (
        <rect key={i} x={-400 + i * 130} y={FLOOR} width={128} height={500} fill={i % 2 ? '#dfe5e2' : '#c9d1cd'} />
      ))}
      {/* the window: the market recovering in sunshine, out of reach */}
      <g>
        <rect x={180} y={160} width={500} height={420} fill="#bfe6ff" stroke={OUT} strokeWidth={8} />
        <path d="M 180 520 Q 340 470 480 510 T 680 490 L 680 580 L 180 580 Z" fill="#88cf6e" />
        <circle cx={600} cy={230} r={36} fill="#fff1b0" />
        <polyline points={shown.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#1db954" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        {shown.length > 0 && <circle cx={shown[shown.length - 1].x} cy={shown[shown.length - 1].y} r={12} fill="#fff" stroke="#1db954" strokeWidth={5} />}
        <path d="M 430 160 L 430 580 M 180 370 L 680 370" stroke={OUT} strokeWidth={6} opacity={0.6} />
        <rect x={160} y={572} width={540} height={20} fill="#8fa89c" stroke={OUT} strokeWidth={5} />
      </g>
      {/* "now serving" display */}
      <g transform="translate(960 230)">
        <rect x={-210} y={-80} width={420} height={160} rx={14} fill="#111" stroke={OUT} strokeWidth={7} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={24} fill="#ff7b5c" letterSpacing={4}>
          NOW SERVING
        </text>
        <text x={0} y={48} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={78} fill="#ff4a2e" opacity={blink && Math.floor(frame / 6) % 2 ? 0.3 : 1}>
          {serving}
        </text>
      </g>
      {/* poster */}
      <g transform="translate(1490 230) rotate(2)">
        <rect x={-150} y={-110} width={300} height={220} fill="#f7f3e6" stroke={OUT} strokeWidth={5} />
        <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#2b2333">
          PLEASE WAIT
        </text>
        <text x={0} y={0} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#2b2333">
          until it feels safe.
        </text>
        <text x={0} y={60} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={18} fill="#7a6f7e">
          Average wait: forever
        </text>
      </g>
      {/* wall clock */}
      <g transform="translate(1800 200)">
        <circle r={60} fill="#fff" stroke={OUT} strokeWidth={6} />
        <line x1={0} y1={0} x2={Math.sin(frame / 8) * 44} y2={-Math.cos(frame / 8) * 44} stroke={OUT} strokeWidth={4} />
        <line x1={0} y1={0} x2={Math.sin(frame / 90) * 30} y2={-Math.cos(frame / 90) * 30} stroke={OUT} strokeWidth={6} />
      </g>
      {/* row of chairs */}
      {[300, 470, 640, 810].map((cx) => (
        <g key={cx} transform={`translate(${cx} 900)`}>
          <rect x={-70} y={-200} width={140} height={110} rx={14} fill="#e57f5c" stroke={OUT} strokeWidth={6} />
          <rect x={-74} y={-100} width={148} height={34} rx={10} fill="#d96f4c" stroke={OUT} strokeWidth={6} />
          <rect x={-60} y={-66} width={12} height={66} fill={OUT} />
          <rect x={48} y={-66} width={12} height={66} fill={OUT} />
        </g>
      ))}
    </g>
  );
};

/** Reception desk (front layer so Shadow stands behind it). */
export const ReceptionDesk: React.FC<{x: number}> = ({x}) => (
  <g transform={`translate(${x} 900)`}>
    <rect x={-260} y={-300} width={520} height={300} fill="#e9ece9" stroke={OUT} strokeWidth={7} />
    <rect x={-280} y={-320} width={560} height={30} rx={6} fill="#bfc8c3" stroke={OUT} strokeWidth={6} />
    <text x={0} y={-160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill="#9aa59f">
      RECEPTION
    </text>
    <g transform="translate(170 -330)">
      <path d="M -26 0 L 26 0 L 18 -16 L -18 -16 Z" fill="#c9a227" stroke={OUT} strokeWidth={4} />
      <circle cx={0} cy={-22} r={6} fill="#c9a227" stroke={OUT} strokeWidth={3} />
    </g>
  </g>
);

/** Morning kitchen. */
export const Kitchen: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="kt-w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff1d6" />
        <stop offset="1" stopColor="#f2d8ae" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-200} width={2720} height={1110} fill="url(#kt-w)" />
    {/* tiles */}
    {Array.from({length: 13}).map((_, c) =>
      Array.from({length: 3}).map((__, r) => <rect key={`${c}-${r}`} x={1060 + c * 70} y={460 + r * 70} width={66} height={66} fill="#f9fbfc" stroke="#d8dfe3" strokeWidth={3} />),
    )}
    {/* counter + cabinets */}
    <rect x={1040} y={670} width={1300} height={230} fill="#6b9bb0" stroke={OUT} strokeWidth={7} />
    <rect x={1030} y={650} width={1320} height={26} fill="#e9e4da" stroke={OUT} strokeWidth={6} />
    {[1100, 1330, 1560, 1790].map((x) => (
      <g key={x}>
        <rect x={x} y={700} width={200} height={170} rx={8} fill="#77a9bf" stroke={OUT} strokeWidth={5} />
        <rect x={x + 90} y={720} width={20} height={8} rx={3} fill={OUT} />
      </g>
    ))}
    {[1100, 1400, 1700].map((x) => (
      <rect key={x} x={x} y={120} width={260} height={220} rx={8} fill="#77a9bf" stroke={OUT} strokeWidth={6} />
    ))}
    {/* window with morning sun */}
    <g>
      <rect x={180} y={160} width={500} height={400} fill="#bfe6ff" stroke={OUT} strokeWidth={8} />
      <circle cx={560} cy={260} r={50} fill="#fff4c2" />
      <path d="M 180 480 Q 330 440 470 470 T 680 460 L 680 560 L 180 560 Z" fill="#8bcf72" />
      <path d="M 430 160 L 430 560 M 180 360 L 680 360" stroke={OUT} strokeWidth={7} />
      <rect x={160} y={552} width={540} height={22} fill="#d9b98c" stroke={OUT} strokeWidth={5} />
    </g>
    {/* sunbeam */}
    <path d="M 180 160 L 680 160 L 1100 900 L 300 900 Z" fill="#fff6cf" opacity={0.18 + 0.03 * Math.sin(frame / 30)} />
    <rect x={-400} y={FLOOR - 16} width={2720} height={16} fill="#c79a6a" />
    <rect x={-400} y={FLOOR} width={2720} height={500} fill="#d8b38a" />
  </g>
);

/** Kitchen table (front layer). */
export const KitchenTable: React.FC<{x: number; children?: React.ReactNode}> = ({x, children}) => (
  <g transform={`translate(${x} 900)`}>
    <rect x={-330} y={-250} width={660} height={34} rx={8} fill="#b07a4e" stroke={OUT} strokeWidth={7} />
    <rect x={-300} y={-216} width={26} height={216} fill="#8a5a36" stroke={OUT} strokeWidth={5} />
    <rect x={274} y={-216} width={26} height={216} fill="#8a5a36" stroke={OUT} strokeWidth={5} />
    {children}
  </g>
);

// ───────────────────────── screens & papers ─────────────────────────
/** Portfolio app (inside PhoneInsert, coordinates centred). */
export const PortfolioScreen: React.FC<{value: number; month: number; label?: string; time?: string; crashMode?: boolean}> = ({value, month, label = 'Index fund', time, crashMode}) => {
  const chg = value / 20000 - 1;
  const neg = chg < -0.001;
  const col = neg ? '#ff4a4a' : '#2fd17a';
  const pts = Array.from({length: 41}).map((_, i) => {
    const m = (i / 40) * Math.max(0.01, month);
    return `${-200 + (i / 40) * 400},${170 - (pricePath(m) - 60) * 4}`;
  });
  return (
    <g>
      {time && (
        <UIText x={0} y={-400} size={28} color="#8fa3c8">
          {time}
        </UIText>
      )}
      <UIText x={0} y={-320} size={32} color="#c9d4ea">
        {label}
      </UIText>
      <UIText x={0} y={-210} size={100} weight={800} color="#fff">
        {money(value)}
      </UIText>
      <UIText x={0} y={-150} size={40} weight={800} color={col}>
        {`${neg ? '▼' : '▲'} ${(Math.abs(chg) * 100).toFixed(1)}%`}
      </UIText>
      <rect x={-210} y={-100} width={420} height={300} rx={16} fill={crashMode ? '#1c0a10' : '#0b1426'} />
      <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      <line x1={-200} y1={170 - 40 * 4} x2={200} y2={170 - 40 * 4} stroke="#ffffff" strokeDasharray="6 8" opacity={0.25} />
      <UIText x={0} y={260} size={22} color="#6f7f9f">
        Illustrative example
      </UIText>
    </g>
  );
};

/** The SELL ALL screen. */
export const SellScreen: React.FC<{press: number; filled: number}> = ({press, filled}) => (
  <g>
    <UIText x={0} y={-400} size={28} color="#8fa3c8">
      2:14 AM
    </UIText>
    <UIText x={0} y={-320} size={34} color="#c9d4ea">
      Sell all shares?
    </UIText>
    <UIText x={0} y={-240} size={30} color="#8fa3c8">
      200 shares × $65.00
    </UIText>
    <UIText x={0} y={-150} size={96} weight={800} color="#fff">
      $13,000
    </UIText>
    <UIText x={0} y={-90} size={34} weight={800} color="#ff4a4a">
      ▼ 35.0% (−$7,000)
    </UIText>
    {filled <= 0 ? (
      <g transform={`translate(0 160) scale(${1 - press * 0.08})`}>
        <rect x={-200} y={-70} width={400} height={140} rx={70} fill={press > 0 ? '#a8101f' : '#e01b2f'} stroke="#ff8a95" strokeWidth={4} />
        <UIText x={0} y={18} size={56} weight={800} color="#fff" title>
          SELL ALL
        </UIText>
      </g>
    ) : (
      <g opacity={filled}>
        <circle cx={0} cy={130} r={70} fill="#1d1d26" stroke="#9aa3b5" strokeWidth={5} />
        <path d="M -30 130 L -6 154 L 36 104" stroke="#9aa3b5" strokeWidth={12} fill="none" strokeLinecap="round" />
        <UIText x={0} y={260} size={38} weight={800} color="#e6e9f0">
          ORDER FILLED
        </UIText>
        <UIText x={0} y={310} size={26} color="#8fa3c8">
          Cash: $13,000.00
        </UIText>
      </g>
    )}
  </g>
);

/** Buy-back receipt. */
export const BuyScreen: React.FC<{reveal: number}> = ({reveal}) => {
  const r = (i: number) => interpolate(reveal, [i * 0.22, i * 0.22 + 0.2], [0, 1], clamp);
  return (
    <g>
      <UIText x={0} y={-360} size={34} color="#c9d4ea">
        Buy order
      </UIText>
      <g opacity={r(0)}>
        <UIText x={0} y={-270} size={30} color="#8fa3c8">
          Price now
        </UIText>
        <UIText x={0} y={-200} size={70} weight={800} color="#fff">
          $100.00
        </UIText>
      </g>
      <g opacity={r(1)}>
        <UIText x={0} y={-110} size={30} color="#8fa3c8">
          $13,000 buys
        </UIText>
        <UIText x={0} y={-20} size={110} weight={800} color="#ffcf4a">
          130 shares
        </UIText>
      </g>
      <g opacity={r(2)}>
        <line x1={-200} y1={40} x2={200} y2={40} stroke="#2a3550" strokeWidth={3} />
        <UIText x={0} y={110} size={30} color="#8fa3c8">
          Before you sold
        </UIText>
        <UIText x={0} y={180} size={60} weight={800} color="#7f8aa3">
          200 shares
        </UIText>
      </g>
      <g opacity={r(3)}>
        <UIText x={0} y={280} size={36} weight={800} color="#ff4a4a">
          −70 shares. For good.
        </UIText>
        <UIText x={0} y={330} size={20} color="#6f7f9f">
          Illustrative example
        </UIText>
      </g>
    </g>
  );
};

/** Flying newspaper with a headline. */
export const Newspaper: React.FC<{x: number; y: number; s?: number; rot?: number; head: string; sub?: string}> = ({x, y, s = 1, rot = 0, head, sub = 'MARKETS'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-260} y={-180} width={520} height={360} fill="#efeadf" stroke={OUT} strokeWidth={6} />
    <text x={-230} y={-130} fontFamily={TITLE_FONT} fontSize={34} fill="#555">
      THE DAILY {sub}
    </text>
    <rect x={-230} y={-118} width={460} height={4} fill="#333" />
    <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={head.length > 14 ? 62 : 78} fill="#151215">
      {head}
    </text>
    <path d="M -220 40 L -130 0 L -60 70 L 30 20 L 120 120 L 220 150" stroke="#c0141f" strokeWidth={8} fill="none" />
    {[40, 70, 100, 130].map((ly) => (
      <rect key={ly} x={-230} y={ly + 20} width={150} height={6} fill="#a39d92" />
    ))}
  </g>
);

/** TV news panel (drawn inside a 376×216 viewBox). */
export const TvNews: React.FC<{frame: number; head: string; pct: string}> = ({frame, head, pct}) => (
  <g>
    <rect x={0} y={0} width={376} height={216} fill="#0f1e3d" />
    <rect x={0} y={0} width={376} height={216} fill="#ff1a2a" opacity={0.12 + 0.08 * Math.sin(frame / 4)} />
    <path d={`M 20 60 L 80 75 L 130 70 L 190 120 L 240 110 L 300 165 L 356 180`} stroke="#ff4a4a" strokeWidth={6} fill="none" />
    <text x={356} y={50} textAnchor="end" fontFamily={TITLE_FONT} fontSize={44} fill="#ff4a4a">
      {pct}
    </text>
    <rect x={0} y={170} width={376} height={46} fill="#c0141f" />
    <text x={12} y={204} fontFamily={TITLE_FONT} fontSize={30} fill="#fff">
      {head}
    </text>
    <rect x={0} y={150} width={90} height={22} fill="#fff" />
    <text x={45} y={167} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={14} fill="#c0141f">
      BREAKING
    </text>
  </g>
);

/** Comparison chart: stayed invested vs sold in panic (illustrative, months 0–30). */
export const CompareChart: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 1}) => {
  const W = 1280;
  const H = 520;
  const M = 30 * p;
  const sx = (m: number) => (m / 30) * W;
  const sy = (v: number) => H - ((v - 10000) / 15000) * H;
  const line = (fn: (m: number) => number) =>
    Array.from({length: 121})
      .map((_, i) => (i / 120) * M)
      .map((m) => `${sx(m)},${sy(fn(m))}`)
      .join(' ');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-80} y={-150} width={W + 280} height={H + 260} rx={20} fill="#0e0f17" stroke="#2b2e3f" strokeWidth={3} />
      <text x={W / 2} y={-90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#f2f4fa">
        SAME CRASH. TWO CHOICES.
      </text>
      <text x={W / 2} y={-50} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={22} fill="#8f94a8">
        Illustrative: $20,000 in an index fund · price falls 35% · back to its old price at month 18
      </text>
      {[10000, 15000, 20000, 25000].map((v) => (
        <g key={v}>
          <line x1={0} y1={sy(v)} x2={W} y2={sy(v)} stroke="#262938" strokeWidth={2} />
          <text x={-14} y={sy(v) + 8} textAnchor="end" fontFamily={SUB_FONT} fontSize={20} fill="#6d7187">
            ${v / 1000}K
          </text>
        </g>
      ))}
      {[0, 6, 12, 18, 24, 30].map((m) => (
        <text key={m} x={sx(m)} y={H + 36} textAnchor="middle" fontFamily={SUB_FONT} fontSize={20} fill="#6d7187">
          {m === 0 ? 'Start' : `Month ${m}`}
        </text>
      ))}
      {/* sell / buy markers */}
      {M >= SOLD_AT && (
        <g>
          <line x1={sx(SOLD_AT)} y1={0} x2={sx(SOLD_AT)} y2={H} stroke="#ff4a4a" strokeDasharray="8 8" opacity={0.6} />
          <text x={sx(SOLD_AT)} y={H - 10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={22} fill="#ff7b7b" transform={`translate(0 0)`}>
            SOLD
          </text>
        </g>
      )}
      {M >= REBUY_AT && (
        <g>
          <line x1={sx(REBUY_AT)} y1={0} x2={sx(REBUY_AT)} y2={H} stroke="#ffcf4a" strokeDasharray="8 8" opacity={0.6} />
          <text x={sx(REBUY_AT)} y={H - 10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={22} fill="#ffcf4a">
            BOUGHT BACK
          </text>
        </g>
      )}
      <polyline points={line(holderValue)} fill="none" stroke="#2fd17a" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={line(sellerValue)} fill="none" stroke="#ff4a4a" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={sx(M)} cy={sy(holderValue(M))} r={11} fill="#fff" stroke="#2fd17a" strokeWidth={5} />
      <circle cx={sx(M)} cy={sy(sellerValue(M))} r={11} fill="#fff" stroke="#ff4a4a" strokeWidth={5} />
      <text x={sx(M) + 22} y={sy(holderValue(M)) - 6} fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#2fd17a">
        {money(holderValue(M))}
      </text>
      <text x={sx(M) + 22} y={sy(sellerValue(M)) + 40} fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#ff4a4a">
        {money(sellerValue(M))}
      </text>
      {/* legend */}
      <g transform={`translate(0 ${H + 80})`}>
        <rect x={0} y={-16} width={40} height={10} fill="#2fd17a" />
        <text x={52} y={-4} fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#cfd3e0">
          Stayed invested (200 shares)
        </text>
        <rect x={560} y={-16} width={40} height={10} fill="#ff4a4a" />
        <text x={612} y={-4} fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#cfd3e0">
          Sold in the crash, bought back later (130 shares)
        </text>
      </g>
    </g>
  );
};

/** "MY STORM PLAN" paper. */
export const StormPlan: React.FC<{x: number; y: number; s?: number; reveal: number}> = ({x, y, s = 1, reveal}) => {
  const items = [
    ['Emergency fund: 3–6 months of expenses', 'so I never HAVE to sell in a storm'],
    ["Only invest money I won't need for 5+ years", 'time to wait out the bad years'],
    ['Stay spread out: the whole forest, not one tree', 'one broad index fund'],
    ['Keep investing $300 every month', 'falling prices = more shares'],
    ['Price alerts: OFF', 'decide BEFORE the storm, not during it'],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-1.5)`}>
      <rect x={-560} y={-380} width={1120} height={760} fill="#fbf8ef" stroke={OUT} strokeWidth={7} />
      {Array.from({length: 13}).map((_, i) => (
        <line key={i} x1={-560} y1={-250 + i * 50} x2={560} y2={-250 + i * 50} stroke="#a9c4e8" strokeWidth={2} />
      ))}
      <line x1={-460} y1={-380} x2={-460} y2={380} stroke="#e8a0a0" strokeWidth={3} />
      <text x={0} y={-290} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill="#2b2a4a">
        MY STORM PLAN
      </text>
      {items.map(([a, b], i) => {
        const o = interpolate(reveal, [i / items.length, i / items.length + 0.12], [0, 1], clamp);
        return (
          <g key={i} opacity={o}>
            <text x={-430} y={-196 + i * 122} fontFamily={SUB_FONT} fontWeight={700} fontSize={38} fill="#2b2a4a">
              {i + 1}. {a}
            </text>
            <text x={-390} y={-148 + i * 122} fontFamily={SUB_FONT} fontWeight={500} fontSize={28} fill="#c0392b">
              → {b}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Notification banner (phone). */
export const Banner: React.FC<{y: number; title: string; body: string; o?: number; red?: boolean}> = ({y, title, body, o = 1, red}) => (
  <g opacity={o} transform={`translate(0 ${y})`}>
    <rect x={-225} y={-55} width={450} height={110} rx={22} fill={red ? '#3a0c14' : '#eef1f7'} stroke={red ? '#ff4a4a' : 'none'} strokeWidth={3} />
    <text x={-200} y={-15} fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill={red ? '#ff8a8a' : '#1d2333'}>
      {title}
    </text>
    <text x={-200} y={22} fontFamily={SUB_FONT} fontWeight={500} fontSize={22} fill={red ? '#ffd0d0' : '#3d4558'}>
      {body}
    </text>
  </g>
);

export {Glow};
