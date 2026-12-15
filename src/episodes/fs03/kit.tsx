// FINN STICKS #3 "CRYPTO." – sets, props and screens (all drawn in code)
import React from 'react';
import {interpolate, random} from 'remotion';
import {OUT} from '../../finnsticks/characters';
import {FLOOR, Rain} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;

// ── illustrative coin maths (fictional coin) ──
export const COINS = 5000; // $5,000 at $1.00
export const coinValue = (price: number) => COINS * price;

// ───────────────────────── sets ─────────────────────────
/** Small studio apartment at night: mattress on the floor, rainy window with city lights, radiator. */
export const Studio: React.FC<{frame: number; light?: number; morning?: number}> = ({frame, light = 0, morning = 0}) => {
  const wall = morning ? ['#f3dfc2', '#e6c9a3'] : ['#1a1c2b', '#11121d'];
  return (
    <g>
      <defs>
        <linearGradient id="stu-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall[0]} />
          <stop offset="1" stopColor={wall[1]} />
        </linearGradient>
      </defs>
      <rect x={-600} y={-300} width={3200} height={1200} fill="url(#stu-wall)" />
      {/* window */}
      <g>
        <rect x={1180} y={170} width={520} height={440} fill={morning ? '#ffd9a8' : '#0b1020'} stroke={OUT} strokeWidth={9} />
        {!morning &&
          Array.from({length: 14}).map((_, i) => (
            <rect key={i} x={1200 + i * 36} y={420 + (i % 4) * 30} width={26} height={190 - (i % 4) * 30} fill="#1b2238" />
          ))}
        {!morning &&
          Array.from({length: 30}).map((_, i) => (
            <rect key={`w${i}`} x={1206 + random(`wx${i}`) * 480} y={440 + random(`wy${i}`) * 150} width={6} height={8} fill="#ffd27a" opacity={0.5 + 0.5 * random(`wo${i}`)} />
          ))}
        {morning > 0 && <circle cx={1580} cy={300} r={60} fill="#fff1c2" opacity={morning} />}
        {!morning && <Rain x={1185} y={175} w={510} h={430} frame={frame} n={40} color="#7f95c2" />}
        <path d="M 1440 170 L 1440 610 M 1180 390 L 1700 390" stroke={OUT} strokeWidth={8} />
        <rect x={1160} y={604} width={560} height={22} fill={morning ? '#cfa77a' : '#2a2a3a'} stroke={OUT} strokeWidth={5} />
      </g>
      {/* radiator */}
      <g transform="translate(1250 700)">
        {Array.from({length: 8}).map((_, i) => (
          <rect key={i} x={i * 48} y={0} width={40} height={150} rx={14} fill={morning ? '#e8e2d6' : '#3a3d52'} stroke={OUT} strokeWidth={5} />
        ))}
      </g>
      {/* mattress on the floor + crumpled blanket */}
      <g>
        <rect x={60} y={790} width={760} height={90} rx={26} fill={morning ? '#9fb7d6' : '#2e3550'} stroke={OUT} strokeWidth={7} />
        <path d="M 120 800 Q 300 740 520 790 Q 640 770 760 800 L 760 850 L 120 850 Z" fill={morning ? '#e98f6f' : '#5a2f3a'} stroke={OUT} strokeWidth={6} />
        <rect x={90} y={760} width={190} height={60} rx={22} fill={morning ? '#f7f2e6' : '#4a4d63'} stroke={OUT} strokeWidth={6} />
      </g>
      {/* floor */}
      <rect x={-600} y={FLOOR - 14} width={3200} height={14} fill={morning ? '#b8895c' : '#1a1520'} />
      <rect x={-600} y={FLOOR} width={3200} height={400} fill={morning ? '#cc9f72' : '#221b26'} />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1={-600 + i * 300} y1={FLOOR} x2={-600 + i * 300 - 120} y2={1300} stroke={OUT} strokeWidth={3} opacity={0.25} />
      ))}
      {light > 0 && <rect x={-600} y={-300} width={3200} height={1600} fill="#ffd27a" opacity={light * 0.12} />}
    </g>
  );
};

/** Inside a night bus: seats, poles, a long window; the night city slides past; rocket riders streak across the sky. */
export const BusInterior: React.FC<{frame: number; rockets: number}> = ({frame, rockets}) => {
  const slide = (frame * 7) % 600;
  return (
    <g>
      <rect x={-600} y={-300} width={3200} height={1500} fill="#2a2f45" />
      {/* window band */}
      <g>
        <defs>
          <linearGradient id="bus-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d1026" />
            <stop offset="1" stopColor="#2b2350" />
          </linearGradient>
          <clipPath id="bus-win">
            <rect x={-200} y={150} width={2400} height={430} rx={30} />
          </clipPath>
        </defs>
        <g clipPath="url(#bus-win)">
          <rect x={-200} y={150} width={2400} height={430} fill="url(#bus-sky)" />
          {Array.from({length: 40}).map((_, i) => (
            <circle key={`s${i}`} cx={-200 + random(`bs${i}`) * 2400} cy={160 + random(`bsy${i}`) * 200} r={2 + random(`bsr${i}`) * 2} fill="#fff" opacity={0.5} />
          ))}
          {/* rockets streaking across the sky – other people "getting rich" */}
          {Array.from({length: 6}).map((_, i) => {
            const t = ((frame * (2.2 + i * 0.4) + i * 380) % 2800) - 400;
            const y = 330 - i * 26 - t * 0.08;
            return (
              <g key={`r${i}`} opacity={rockets} transform={`translate(${t} ${y}) rotate(-12) scale(${0.35 + (i % 3) * 0.08})`}>
                <path d="M -260 0 Q -140 -18 -60 0 Q -140 18 -260 0 Z" fill="#7cff9a" opacity={0.6} />
                <MiniRocket />
              </g>
            );
          })}
          {/* city silhouettes sliding past */}
          {Array.from({length: 9}).map((_, i) => {
            const bx = -200 + i * 300 - slide;
            const h = 120 + (i * 53) % 140;
            return (
              <g key={`b${i}`}>
                <rect x={bx} y={580 - h} width={250} height={h} fill="#141728" />
                {Array.from({length: 6}).map((__, k) => (
                  <rect key={k} x={bx + 20 + (k % 3) * 75} y={600 - h + Math.floor(k / 3) * 45} width={22} height={26} fill="#ffcf6a" opacity={random(`bw${i}${k}`) > 0.4 ? 0.7 : 0.1} />
                ))}
              </g>
            );
          })}
          {/* streetlights passing */}
          {[0, 1, 2, 3].map((i) => {
            const lx = ((i * 700 - frame * 22) % 2800 + 2800) % 2800 - 200;
            return <rect key={`l${i}`} x={lx} y={150} width={18} height={430} fill="#ffe7a8" opacity={0.18} />;
          })}
        </g>
        <rect x={-200} y={150} width={2400} height={430} rx={30} fill="none" stroke={OUT} strokeWidth={10} />
        {[300, 900, 1500].map((x) => (
          <rect key={x} x={x} y={150} width={16} height={430} fill="#3d4360" stroke={OUT} strokeWidth={4} />
        ))}
      </g>
      {/* poles + handles */}
      {[180, 1640].map((x) => (
        <g key={x}>
          <rect x={x} y={-300} width={22} height={1200} fill="#c9ccd6" stroke={OUT} strokeWidth={5} />
        </g>
      ))}
      {[500, 760, 1020, 1280].map((x, i) => (
        <path key={x} d={`M ${x} 40 L ${x} ${110 + Math.sin(frame / 9 + i) * 4} M ${x - 22} ${130 + Math.sin(frame / 9 + i) * 4} a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0`} stroke="#c9ccd6" strokeWidth={8} fill="none" />
      ))}
      <rect x={-600} y={0} width={3200} height={46} fill="#3d4360" stroke={OUT} strokeWidth={5} />
      {/* seats */}
      {[-120, 520, 1160, 1800].map((x) => (
        <g key={x}>
          <rect x={x} y={640} width={300} height={130} rx={24} fill="#5a3c8a" stroke={OUT} strokeWidth={7} />
          <rect x={x} y={760} width={300} height={60} rx={16} fill="#4a2f74" stroke={OUT} strokeWidth={7} />
        </g>
      ))}
      <rect x={-600} y={FLOOR - 50} width={3200} height={500} fill="#1d2030" />
    </g>
  );
};

/** A small cartoon rocket (cardboard look), pointing right. */
export const MiniRocket: React.FC<{flame?: number; frame?: number; cracked?: number}> = ({flame = 1, frame = 0, cracked = 0}) => (
  <g>
    {flame > 0 && (
      <g opacity={flame}>
        <path d={`M -150 -34 Q ${-240 - Math.sin(frame / 2) * 30} 0 -150 34 Z`} fill="#ffb020" />
        <path d={`M -150 -18 Q ${-200 - Math.sin(frame / 1.6) * 20} 0 -150 18 Z`} fill="#fff2a8" />
      </g>
    )}
    <path d="M -150 -60 L 80 -60 Q 190 -40 220 0 Q 190 40 80 60 L -150 60 Z" fill="#d9b27a" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 80 -60 Q 190 -40 220 0 Q 190 40 80 60 Z" fill="#e04a3c" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -150 -60 L -200 -110 L -90 -60 Z M -150 60 L -200 110 L -90 60 Z" fill="#e04a3c" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={10} cy={0} r={26} fill="#9fe1ff" stroke={OUT} strokeWidth={7} />
    <path d="M -110 -30 L -40 -30 M -110 30 L -60 30" stroke="#b08a52" strokeWidth={5} />
    {cracked > 0 && <path d="M -20 -60 L 0 -20 L -30 10 L 10 60" stroke={OUT} strokeWidth={7} fill="none" opacity={cracked} />}
  </g>
);

/** Night kitchen with the fridge (STORM PLAN on it) and the EMERGENCY jar on the counter. */
export const NightKitchen: React.FC<{frame: number; morning?: number}> = ({frame, morning = 0}) => {
  const w = morning ? ['#fbe6c4', '#efd1a3'] : ['#1d1b2a', '#141220'];
  return (
    <g>
      <defs>
        <linearGradient id="nk-w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={w[0]} />
          <stop offset="1" stopColor={w[1]} />
        </linearGradient>
      </defs>
      <rect x={-600} y={-300} width={3200} height={1300} fill="url(#nk-w)" />
      {/* small window above the sink */}
      <rect x={180} y={180} width={360} height={300} fill={morning ? '#cdeaff' : '#0c1124'} stroke={OUT} strokeWidth={8} />
      {!morning && <circle cx={460} cy={250} r={34} fill="#e9eefc" opacity={0.85} />}
      {morning > 0 && <circle cx={460} cy={250} r={40} fill="#fff3c0" />}
      <path d="M 360 180 L 360 480 M 180 330 L 540 330" stroke={OUT} strokeWidth={7} />
      {/* cabinets + counter */}
      <rect x={-100} y={600} width={1240} height={300} fill={morning ? '#7fa68f' : '#2c3a3a'} stroke={OUT} strokeWidth={7} />
      <rect x={-110} y={580} width={1260} height={28} fill={morning ? '#efe8dc' : '#4b4a58'} stroke={OUT} strokeWidth={6} />
      {[-60, 230, 520, 810].map((x) => (
        <rect key={x} x={x} y={630} width={250} height={240} rx={8} fill={morning ? '#8db39c' : '#334444'} stroke={OUT} strokeWidth={5} />
      ))}
      {/* fridge */}
      <g>
        <rect x={1300} y={240} width={400} height={660} rx={26} fill={morning ? '#eef2f4' : '#3a3f4f'} stroke={OUT} strokeWidth={8} />
        <path d="M 1300 480 L 1700 480" stroke={OUT} strokeWidth={6} />
        <rect x={1320} y={300} width={14} height={140} rx={6} fill={OUT} />
        <rect x={1320} y={520} width={14} height={180} rx={6} fill={OUT} />
      </g>
      <rect x={-600} y={FLOOR - 12} width={3200} height={12} fill={morning ? '#b48a5c' : '#16121c'} />
      <rect x={-600} y={FLOOR} width={3200} height={400} fill={morning ? '#c99f72' : '#1c1722'} />
      {!morning && <rect x={-600} y={-300} width={3200} height={1600} fill="#2a3cff" opacity={0.04 + 0.01 * Math.sin(frame / 30)} />}
    </g>
  );
};

/** The STORM PLAN sheet on the fridge (small). flip: 0 = face up, 1 = face down. */
export const FridgePlan: React.FC<{x: number; y: number; flip: number; extra?: number}> = ({x, y, flip, extra = 0}) => {
  const sx = Math.cos(flip * Math.PI);
  const back = sx < 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.abs(sx) < 0.04 ? 0.04 : sx} 1) rotate(-2)`}>
      <rect x={-120} y={-150} width={240} height={300} fill={back ? '#d9d2c2' : '#fbf8ef'} stroke={OUT} strokeWidth={5} />
      {!back && (
        <g>
          <text x={0} y={-108} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#2b2a4a">
            MY STORM PLAN
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={-96} y={-84 + i * 34} width={150 + (i % 2) * 40} height={9} rx={4} fill="#5a5a78" opacity={0.6} />
          ))}
          {extra > 0 && (
            <g opacity={extra}>
              <rect x={-104} y={92} width={208} height={44} fill="#fff1a8" />
              <text x={0} y={121} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={17} fill="#c0392b">
                NEVER BUY WHAT I
              </text>
              <text x={0} y={140} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={17} fill="#c0392b">
                CAN'T AFFORD TO LOSE
              </text>
            </g>
          )}
        </g>
      )}
      <circle cx={0} cy={-150} r={14} fill="#d8262b" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

/** The emergency jar. fill 0..1, label shows the amount. */
export const Jar: React.FC<{x: number; y: number; s?: number; fill: number; amount: string; glow?: number; label?: string}> = ({x, y, s = 1, fill, amount, glow = 0, label = 'EMERGENCY'}) => {
  const top = -220;
  const h = 200 * Math.max(0, Math.min(1, fill));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <ellipse cx={0} cy={-110} rx={150} ry={160} fill="#ffd27a" opacity={0.18 * glow} />}
      <path d={`M -80 ${top + 30} L -90 -10 Q -90 0 -80 0 L 80 0 Q 90 0 90 -10 L 80 ${top + 30} Z`} fill="#cfe8f2" opacity={0.35} stroke={OUT} strokeWidth={6} />
      {h > 0 && (
        <g>
          <path d={`M -86 ${-h} L -88 -10 Q -88 -4 -80 -4 L 80 -4 Q 88 -4 88 -10 L 86 ${-h} Z`} fill="#5fb36a" opacity={0.9} />
          {Array.from({length: Math.round(h / 22)}).map((_, i) => (
            <rect key={i} x={-70 + (i % 3) * 10} y={-24 - i * 20} width={130} height={14} rx={3} fill="#8fd18a" stroke="#3b7a44" strokeWidth={2} />
          ))}
        </g>
      )}
      <rect x={-92} y={top} width={184} height={34} rx={8} fill="#c9a24a" stroke={OUT} strokeWidth={6} />
      <rect x={-70} y={-150} width={140} height={70} fill="#fbf8ef" stroke={OUT} strokeWidth={4} />
      <text x={0} y={-122} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={900} fontSize={17} fill="#c0392b">
        {label}
      </text>
      <text x={0} y={-94} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#2b2a4a">
        {amount}
      </text>
      <path d="M -60 -190 L -66 -30" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/** Sky for the rocket ride: rises from city night through clouds into a neon-green "moon" space. alt 0..1 */
export const RocketSky: React.FC<{frame: number; alt: number; red?: number}> = ({frame, alt, red = 0}) => {
  const top = interpolate(alt, [0, 1], [0, 1], clamp);
  const c0 = red ? '#2a0508' : top > 0.6 ? '#05140f' : '#1a1440';
  const c1 = red ? '#5a0a12' : top > 0.6 ? '#0e3b2a' : '#5b3a8a';
  return (
    <g>
      <defs>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset="1" stopColor={c1} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-1200} width={4400} height={3400} fill="url(#rs-sky)" />
      {Array.from({length: 90}).map((_, i) => (
        <circle key={i} cx={-800 + random(`rs${i}`) * 3600} cy={-600 + random(`rsy${i}`) * 2000} r={1.5 + random(`rsr${i}`) * 3} fill={red ? '#ff8a8a' : '#e9fff2'} opacity={0.3 + 0.5 * random(`rso${i}`)} />
      ))}
      {/* big neon moon */}
      <circle cx={1500} cy={140} r={150} fill={red ? '#7a1018' : '#c8ffd8'} opacity={0.15 + alt * 0.8} />
      <circle cx={1500} cy={140} r={230} fill={red ? '#ff2b2b' : '#7cff9a'} opacity={0.08 + alt * 0.12} />
      {/* clouds rushing down (speed lines of altitude) */}
      {Array.from({length: 10}).map((_, i) => {
        const y = ((i * 260 + frame * 26) % 2600) - 900;
        const x = -400 + ((i * 731) % 2800);
        return (
          <g key={`c${i}`} opacity={red ? 0.25 : 0.55}>
            <ellipse cx={x} cy={y} rx={260} ry={60} fill={red ? '#3a0a10' : '#e8e2ff'} />
            <ellipse cx={x + 120} cy={y - 30} rx={150} ry={50} fill={red ? '#3a0a10' : '#e8e2ff'} />
          </g>
        );
      })}
    </g>
  );
};

/** Crowd of glowing hands/heads cheering on clouds (silhouettes). */
export const CheerCrowd: React.FC<{frame: number; x: number; y: number; n?: number; color?: string}> = ({frame, x, y, n = 14, color = '#1b3d2c'}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: n}).map((_, i) => {
      const bx = i * 70 - n * 35;
      const jump = Math.abs(Math.sin(frame / 6 + i * 1.3)) * 18;
      return (
        <g key={i} transform={`translate(${bx} ${-jump})`}>
          <rect x={-26} y={-120} width={52} height={90} rx={10} fill={color} />
          <circle cx={0} cy={-140} r={22} fill={color} />
          <path d={`M -20 -110 L -40 ${-170 - (i % 2) * 20} M 20 -110 L 40 ${-175 + (i % 3) * 10}`} stroke={color} strokeWidth={12} strokeLinecap="round" />
        </g>
      );
    })}
    <ellipse cx={0} cy={-10} rx={n * 42} ry={50} fill="#e8e2ff" opacity={0.6} />
  </g>
);

/** Desert of broken rockets + coin tombstones, rain. */
export const RocketGraveyard: React.FC<{frame: number; rain?: boolean; dawn?: number}> = ({frame, rain = true, dawn = 0}) => {
  const stones = ['$ROCKET', '$MOONX9', '$LAMBO99', '$ZOOMIE', '$YOLO7', '$GIGA', '$TOTHEM', '$WAGMI3'];
  return (
    <g>
      <defs>
        <linearGradient id="rg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dawn ? '#3a2a4a' : '#0a0b14'} />
          <stop offset="1" stopColor={dawn ? '#8a5a6a' : '#2a1a24'} />
        </linearGradient>
      </defs>
      <rect x={-800} y={-400} width={3600} height={1400} fill="url(#rg-sky)" />
      {/* dunes */}
      <path d="M -800 700 Q 0 620 700 690 T 2000 660 T 2800 700 L 2800 1000 L -800 1000 Z" fill="#2c2028" />
      <path d="M -800 860 Q 400 790 1100 830 T 2800 850 L 2800 1500 L -800 1500 Z" fill="#3d2c33" stroke={OUT} strokeWidth={6} />
      {/* broken rockets stuck in the sand */}
      {[
        [-260, 760, 0.55, 58],
        [380, 700, 0.4, -40],
        [1500, 690, 0.45, 70],
        [2200, 780, 0.6, -60],
        [900, 640, 0.3, 30],
      ].map(([rx, ry, rs, rr], i) => (
        <g key={i} transform={`translate(${rx} ${ry}) rotate(${rr}) scale(${rs})`} opacity={0.9}>
          <MiniRocket flame={0} cracked={1} />
        </g>
      ))}
      {/* coin tombstones */}
      {stones.map((name, i) => {
        const tx = -300 + i * 330 + (i % 2) * 60;
        const ty = 900 + (i % 3) * 30;
        const rot = (random(`ts${i}`) - 0.5) * 14;
        return (
          <g key={name} transform={`translate(${tx} ${ty}) rotate(${rot})`}>
            <path d="M -70 0 L -70 -110 Q -70 -170 0 -170 Q 70 -170 70 -110 L 70 0 Z" fill="#6f6a76" stroke={OUT} strokeWidth={6} />
            <circle cx={0} cy={-115} r={28} fill="none" stroke="#3d3a44" strokeWidth={6} />
            <text x={0} y={-106} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#3d3a44">
              ₿
            </text>
            <text x={0} y={-48} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#2a2730">
              {name}
            </text>
            <text x={0} y={-22} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={15} fill="#2a2730">
              $0.00
            </text>
          </g>
        );
      })}
      {rain && <Rain x={-800} y={-400} w={3600} h={1500} frame={frame} n={170} color="#8a94b8" />}
      {rain && frame % 190 > 182 && <rect x={-800} y={-400} width={3600} height={1500} fill="#e8ecff" opacity={(frame % 190) % 2 ? 0.25 : 0.1} />}
    </g>
  );
};

/** Window with curtain (night) for DAY 30. curtain 0 open → 1 closed. */
export const CurtainWindow: React.FC<{frame: number; curtain: number}> = ({frame, curtain}) => (
  <g>
    <rect x={-600} y={-300} width={3200} height={1500} fill="#151424" />
    <rect x={560} y={140} width={800} height={620} fill="#070a16" stroke={OUT} strokeWidth={10} />
    <Rain x={565} y={145} w={790} h={610} frame={frame} n={50} color="#5a6a94" />
    <path d="M 960 140 L 960 760 M 560 450 L 1360 450" stroke={OUT} strokeWidth={9} />
    <rect x={520} y={110} width={880} height={26} rx={10} fill="#4a3a2a" stroke={OUT} strokeWidth={5} />
    {/* curtains */}
    {([-1, 1] as const).map((sd) => {
      const w = interpolate(curtain, [0, 1], [120, 420]);
      const x0 = sd < 0 ? 540 : 1380 - w;
      return (
        <path
          key={sd}
          d={`M ${x0} 130 L ${x0 + w} 130 L ${x0 + w + sd * -10} 800 Q ${x0 + w / 2} 820 ${x0} 800 Z`}
          fill="#7a2f3a"
          stroke={OUT}
          strokeWidth={6}
        />
      );
    })}
    <rect x={-600} y={FLOOR - 10} width={3200} height={500} fill="#1c1622" />
  </g>
);

// ───────────────────────── phone screens (centred, inside PhoneInsert) ─────────────────────────
/** Group chat full of hype. n = how many messages are visible. */
export const ChatScreen: React.FC<{n: number; vanish?: number; quiet?: boolean}> = ({n, vanish = 0, quiet}) => {
  const msgs: [string, string, boolean][] = [
    ['MAX', 'ROCKETCOIN +400% THIS WEEK', true],
    ['MAX', 'just bought a new car lol', false],
    ['JESS', 'quit my job today', false],
    ['MAX', 'are you in or not?', false],
    ['DEV', 'TO THE MOON', true],
  ];
  return (
    <g>
      <rect x={-235} y={-470} width={470} height={940} rx={40} fill="#0f1220" />
      <text x={0} y={-400} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#e8ecf7">
        MOON SQUAD (48)
      </text>
      {msgs.slice(0, n).map(([who, text, chart], i) => {
        const o = 1 - interpolate(vanish, [i / msgs.length, i / msgs.length + 0.15], [0, 1], clamp);
        const y = -320 + i * 150;
        return (
          <g key={i} opacity={o}>
            <circle cx={-190} cy={y + 20} r={24} fill={['#5fd07a', '#e27d60', '#85cdca'][i % 3]} stroke={OUT} strokeWidth={3} />
            <rect x={-155} y={y - 20} width={360} height={chart ? 120 : 76} rx={18} fill="#22283d" />
            <text x={-140} y={y + 4} fontFamily={SUB_FONT} fontWeight={800} fontSize={18} fill="#7cff9a">
              {who}
            </text>
            <text x={-140} y={y + 36} fontFamily={SUB_FONT} fontWeight={600} fontSize={21} fill="#eef1f7">
              {text}
            </text>
            {chart && <path d={`M -140 ${y + 86} L -60 ${y + 78} L 0 ${y + 64} L 60 ${y + 50} L 120 ${y + 20} L 190 ${y - 4}`} stroke="#4cff7a" strokeWidth={5} fill="none" />}
          </g>
        );
      })}
      {quiet && (
        <text x={0} y={420} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#8a90a8">
          No new messages
        </text>
      )}
    </g>
  );
};

/** Trading app: price chart + balance. */
export const CoinScreen: React.FC<{price: number; history: number[]; mode: 'buy' | 'up' | 'down' | 'sold'; time?: string; pressed?: number}> = ({price, history, mode, time, pressed = 0}) => {
  const value = coinValue(price);
  const pnl = value - 5000;
  const col = pnl >= 0 ? '#4cff7a' : '#ff4a4a';
  const max = Math.max(1.5, ...history);
  const pts = history.map((p, i) => `${-190 + (i / Math.max(1, history.length - 1)) * 380} ${130 - (p / max) * 300}`).join(' L ');
  return (
    <g>
      <rect x={-235} y={-470} width={470} height={940} rx={40} fill="#0b0f14" />
      {time && (
        <text x={0} y={-410} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#9aa3b8">
          {time}
        </text>
      )}
      <text x={0} y={-350} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#e8ecf7">
        ROCKETCOIN
      </text>
      <text x={0} y={-300} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#9aa3b8">
        {`$${price.toFixed(2)} per coin`}
      </text>
      {history.length > 1 && <path d={`M ${pts}`} stroke={col} strokeWidth={6} fill="none" strokeLinejoin="round" />}
      {mode === 'buy' ? (
        <g transform={`translate(0 ${300}) scale(${1 - pressed * 0.06})`}>
          <rect x={-180} y={-50} width={360} height={100} rx={50} fill="#1fbf5b" stroke={OUT} strokeWidth={4} />
          <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#ffffff">
            BUY 5,000 ROCKET
          </text>
          <text x={0} y={-80} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={24} fill="#c9f5d6">
            Total: $5,000.00
          </text>
        </g>
      ) : (
        <g>
          <text x={0} y={250} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#9aa3b8">
            Your coins are worth
          </text>
          <text x={0} y={330} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={900} fontSize={76} fill={mode === 'down' || mode === 'sold' ? '#ff4a4a' : '#ffffff'}>
            {money(value)}
          </text>
          <text x={0} y={380} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill={col}>
            {`${pnl >= 0 ? '+' : '−'}${money(Math.abs(pnl))}`}
          </text>
        </g>
      )}
      {mode === 'sold' && (
        <g>
          <rect x={-215} y={-250} width={430} height={110} rx={20} fill="#3a0c14" stroke="#ff4a4a" strokeWidth={3} />
          <text x={0} y={-210} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={900} fontSize={22} fill="#ff8a8a">
            CREATOR WALLET
          </text>
          <text x={0} y={-170} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#ffd0d0">
            SOLD 100% OF COINS
          </text>
        </g>
      )}
      <text x={0} y={440} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={15} fill="#5a6070">
        Fictional coin · illustrative example
      </text>
    </g>
  );
};

/** An incoming bill. */
export const BillScreen: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <rect x={-235} y={-470} width={470} height={940} rx={40} fill="#f3f4f8" />
    <text x={0} y={-330} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#1d2333">
      DENTAL CLINIC
    </text>
    <text x={0} y={-280} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#59607a">
      Emergency treatment
    </text>
    <text x={0} y={-130} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={900} fontSize={96} fill="#c0392b">
      $1,200
    </text>
    <text x={0} y={-70} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={24} fill="#59607a">
      Due in 7 days
    </text>
    <rect x={-180} y={120} width={360} height={90} rx={45} fill="#1d2333" />
    <text x={0} y={178} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#fff">
      PAY NOW
    </text>
  </g>
);

/** Home screen deleting the app (DAY 1). del 0..1 */
export const DeleteScreen: React.FC<{del: number}> = ({del}) => (
  <g>
    <rect x={-235} y={-470} width={470} height={940} rx={40} fill="#26304a" />
    {Array.from({length: 12}).map((_, i) => {
      const cx = -150 + (i % 4) * 100;
      const cy = -330 + Math.floor(i / 4) * 130;
      const isRocket = i === 5;
      const sc = isRocket ? 1 - del : 1;
      return (
        <g key={i} transform={`translate(${cx} ${cy}) scale(${sc}) rotate(${isRocket ? Math.sin(del * 40) * 6 : 0})`}>
          <rect x={-38} y={-38} width={76} height={76} rx={18} fill={isRocket ? '#11281c' : ['#5aa0ff', '#ffb347', '#7fd47a', '#e27d60'][i % 4]} stroke={isRocket ? '#4cff7a' : 'none'} strokeWidth={3} />
          {isRocket && (
            <g transform="scale(0.12) rotate(-45)">
              <MiniRocket flame={0} />
            </g>
          )}
        </g>
      );
    })}
    {del > 0.05 && del < 0.95 && (
      <g>
        <rect x={-200} y={60} width={400} height={170} rx={22} fill="#eef1f7" />
        <text x={0} y={110} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#1d2333">
          Delete "ROCKETCOIN"?
        </text>
        <text x={0} y={190} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#e0322b">
          Delete App
        </text>
      </g>
    )}
  </g>
);

/** The last notification: ROCKETCOIN 2.0 */
export const Rocket2Screen: React.FC = () => (
  <g>
    <rect x={-235} y={-470} width={470} height={940} rx={40} fill="#ffe3c0" />
    <text x={0} y={-300} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={300} fontSize={110} fill="#5a3a2a">
      6:12
    </text>
    <rect x={-215} y={-150} width={430} height={130} rx={24} fill="#ffffff" opacity={0.92} />
    <text x={-190} y={-105} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#1d2333">
      MOON SQUAD
    </text>
    <text x={-190} y={-60} fontFamily={SUB_FONT} fontWeight={700} fontSize={26} fill="#1d8a45">
      ROCKETCOIN 2.0 is launching!!
    </text>
  </g>
);

// ───────────────────────── titles ─────────────────────────
/** Big white day counter (screen space). */
export const DayCard: React.FC<{text: string; o: number; scale?: number}> = ({text, o, scale = 1}) => (
  <div style={{position: 'absolute', left: 90, top: 70, opacity: o, transform: `scale(${scale})`, transformOrigin: 'left top', fontFamily: TITLE_FONT, fontSize: 150, color: '#ffffff', letterSpacing: 6, textShadow: '0 6px 24px rgba(0,0,0,0.55)'}}>
    {text}
  </div>
);
