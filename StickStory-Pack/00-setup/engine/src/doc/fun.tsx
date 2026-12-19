// Funeral-industry kit for doc05 ("How the Funeral Industry Makes Money From Death").
// Flat vector, thick ink outlines, soft gradients. All props are SVG <g> drawn in 1920×1080 world units.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01} from './lib';
import {INK, sh} from './ins';
import type {PersonLook} from './Person';

export const P5 = {
  night: '#070a12', char: '#14121a', plum: '#2a1830', wine: '#6e2a3a', candle: '#ffcf8a', lily: '#f4efe6', stone: '#9a9aa6', moss: '#4f6b48',
  wood: '#8a5a34', mahog: '#6a2e22', steel: '#8fa6bf', blue: '#7fa7d6', brass: '#d8b25a', paper: '#f1ead8',
};

// ---------------------------------------------------------------- family looks (fictional)
export const WALTER: PersonLook = {hair: 'side', hairColor: '#d8d8dc', old: true, glasses: true, mustache: true, outfit: 'vest', top: '#7d8f6a', accent: '#b98f5a', bottom: '#4a4a58', skin: '#f0c3a0'};
export const WALTER_BUS: PersonLook = {...WALTER, outfit: 'shirt', top: '#5e7fb0', hair: 'cap', hairColor: '#2f4466'};
export const MARIA: PersonLook = {hair: 'bun', hairColor: '#3a2620', outfit: 'shirt', top: '#4f5f78', bottom: '#2c3446', skin: '#e6b08c'};
export const MARIA_SCRUBS: PersonLook = {...MARIA, outfit: 'scrubs', top: '#3fa39a'};
export const MARIA_BLACK: PersonLook = {...MARIA, outfit: 'dress', top: '#2a2a34', accent: '#9a3040'};
export const LEO: PersonLook = {hair: 'curly', hairColor: '#3a2620', outfit: 'shirt', top: '#d0743c', bottom: '#33405a', skin: '#e6b08c'};
export const LEO_BLACK: PersonLook = {...LEO, top: '#30323c'};
export const DIRECTOR: PersonLook = {hair: 'short', hairColor: '#5a5a5a', outfit: 'suit', top: '#2a2c38', accent: '#6e2a3a', glasses: true, skin: '#f3c09a'};
export const SALESMAN: PersonLook = {hair: 'short', hairColor: '#8a6a3a', outfit: 'suit', top: '#5a5a70', accent: '#d8b25a', skin: '#f3c09a', mustache: true};

// ---------------------------------------------------------------- caskets
/** side-view casket. `lid` 0 closed → 1 open (upper half lid lifts). `e` exploded view (0..1). */
export const Casket: React.FC<{x: number; y: number; s?: number; c?: string; trim?: string; lid?: number; e?: number; o?: number; wood?: boolean; lining?: string; glow?: number}> = ({x, y, s = 1, c = P5.steel, trim = P5.brass, lid = 0, e = 0, o = 1, wood = false, lining = '#f3ece4', glow = 0}) => {
  const W = 620, H = 150; const ex = (k: number) => easeOutBack(clamp01(e * 1.2 - k * 0.1));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {glow > 0 && <ellipse cx={0} cy={-H / 2} rx={W * 0.7} ry={H * 1.4} fill={`rgba(255,210,140,${0.07 * glow})`} />}
      <ellipse cx={0} cy={6} rx={W * 0.52} ry={16} fill="rgba(0,0,0,0.35)" />
      {/* body */}
      <g transform={`translate(0,${ex(0) * 120})`}>
        <path d={`M ${-W / 2} ${-H * 0.62} L ${W / 2} ${-H * 0.62} L ${W / 2 - 14} 0 L ${-W / 2 + 14} 0 Z`} fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M ${-W / 2 + 6} ${-H * 0.62 + 10} L ${W / 2 - 6} ${-H * 0.62 + 10}`} stroke="rgba(255,255,255,0.35)" strokeWidth={6} />
        {wood && Array.from({length: 4}).map((_, i) => <path key={i} d={`M ${-W / 2 + 30} ${-H * 0.5 + i * 18} Q 0 ${-H * 0.5 + i * 18 + 6} ${W / 2 - 30} ${-H * 0.5 + i * 18}`} stroke={sh(c, 0.75)} strokeWidth={3} fill="none" />)}
        <rect x={-W / 2 + 10} y={-H * 0.36} width={W - 20} height={16} fill={trim} stroke={INK} strokeWidth={5} />
      </g>
      {/* handles (bar) */}
      <g transform={`translate(0,${ex(1) * 190})`}>
        {[-180, 0, 180].map((hx) => <g key={hx}><rect x={hx - 50} y={-H * 0.3} width={100} height={14} rx={7} fill={trim} stroke={INK} strokeWidth={5} /><rect x={hx - 44} y={-H * 0.36} width={10} height={14} fill={trim} stroke={INK} strokeWidth={4} /><rect x={hx + 34} y={-H * 0.36} width={10} height={14} fill={trim} stroke={INK} strokeWidth={4} /></g>)}
      </g>
      {/* lining (visible when open/exploded) */}
      <g transform={`translate(0,${-ex(2) * 120})`} opacity={Math.max(lid, e)}>
        <path d={`M ${-W / 2 + 18} ${-H * 0.62} Q 0 ${-H * 0.62 - 40} ${W / 2 - 18} ${-H * 0.62}`} fill={lining} stroke={INK} strokeWidth={5} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-W / 2 + 60 + i * 80} ${-H * 0.62} q 20 -18 40 0`} fill="none" stroke={sh(lining, 0.85)} strokeWidth={3} />)}
      </g>
      {/* lid (two halves: foot closed, head opens) */}
      <g transform={`translate(0,${-ex(3) * 260})`}>
        <path d={`M ${-W / 2 - 8} ${-H * 0.62} Q ${-W / 2} ${-H - 10} ${-W / 2 + 40} ${-H - 12} L ${W / 2 - 40} ${-H - 12} Q ${W / 2} ${-H - 10} ${W / 2 + 8} ${-H * 0.62} Z`} fill={sh(c, 1.08)} stroke={INK} strokeWidth={8} strokeLinejoin="round"
          transform={lid > 0 ? `rotate(${-lid * 32} ${-W / 2} ${-H * 0.62})` : undefined} />
        <path d={`M ${-W / 2 + 40} ${-H - 4} L ${W / 2 - 40} ${-H - 4}`} stroke="rgba(255,255,255,0.4)" strokeWidth={6} transform={lid > 0 ? `rotate(${-lid * 32} ${-W / 2} ${-H * 0.62})` : undefined} />
      </g>
      {/* gasket ring (exploded only) */}
      {e > 0 && <g transform={`translate(0,${-ex(2.5) * 190})`} opacity={ramp(e, 0.3, 0.6)}><rect x={-W / 2 + 6} y={-H * 0.66} width={W - 12} height={10} rx={5} fill="#2a2a2a" stroke={INK} strokeWidth={3} /></g>}
    </g>
  );
};

/** price tag hanging on a string */
export const Tag: React.FC<{x: number; y: number; text: string; s?: number; c?: string; rot?: number; o?: number; tc?: string}> = ({x, y, text, s = 1, c = P5.paper, rot = -8, o = 1, tc = INK}) => {
  const w = 40 + text.length * 30;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <line x1={0} y1={-60} x2={12} y2={0} stroke={INK} strokeWidth={3} />
      <path d={`M 0 0 L 30 -26 L ${w} -26 L ${w} 26 L 30 26 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={22} cy={0} r={7} fill="#fff" stroke={INK} strokeWidth={3} />
      <text x={36 + (w - 36) / 2} y={13} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={tc}>{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- funeral home, hearse, chapel
export const FuneralHome: React.FC<{x: number; y: number; s?: number; sign?: string; lit?: number; o?: number; corp?: number; small?: string}> = ({x, y, s = 1, sign = 'HENDRICKS & SONS', lit = 1, o = 1, corp = 0, small = 'FUNERAL HOME · EST. 1966'}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={560} ry={22} fill="rgba(0,0,0,0.35)" />
      <rect x={-470} y={-420} width={940} height={420} fill="#e9dfcc" stroke={INK} strokeWidth={9} />
      <path d="M -520 -420 L 0 -640 L 520 -420 Z" fill="#4a3a44" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -150 -420 L 0 -540 L 150 -420 Z" fill="#e9dfcc" stroke={INK} strokeWidth={8} />
      {[-330, -250, 250, 330].map((cx) => <rect key={cx} x={cx - 18} y={-410} width={36} height={410} fill="#f6efe2" stroke={INK} strokeWidth={6} />)}
      {[-400, 400].map((wx) => <g key={wx}><rect x={wx - 60} y={-330} width={120} height={160} fill={`rgba(255,${190 + lit * 20},${110 + lit * 30},${0.35 + lit * 0.55})`} stroke={INK} strokeWidth={7} /><line x1={wx} y1={-330} x2={wx} y2={-170} stroke={INK} strokeWidth={5} /><line x1={wx - 60} y1={-250} x2={wx + 60} y2={-250} stroke={INK} strokeWidth={5} /></g>)}
      <rect x={-90} y={-250} width={180} height={250} rx={10} fill="#3a2430" stroke={INK} strokeWidth={8} />
      <rect x={-80} y={-240} width={160} height={6} fill={`rgba(255,210,150,${0.4 * lit})`} />
      <circle cx={60} cy={-120} r={8} fill={P5.brass} stroke={INK} strokeWidth={3} />
      {/* sign */}
      <rect x={-330} y={-470} width={660} height={60} rx={8} fill="#1d1a22" stroke={INK} strokeWidth={6} />
      <text x={0} y={-430} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={36} letterSpacing={6} fill={P5.brass}>{sign}</text>
      <text x={0} y={-368} textAnchor="middle" fontFamily={F.head} fontWeight={700} fontSize={18} letterSpacing={5} fill="#6a5a52" opacity={0.9}>{small}</text>
      {/* corporate tag (behind the old sign) */}
      {corp > 0 && <g opacity={corp} transform={`translate(330,-470) rotate(${6 - corp * 6})`}><rect x={-10} y={-8} width={240} height={52} rx={6} fill={T.cyan} stroke={INK} strokeWidth={5} /><text x={110} y={27} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={24} fill={INK}>OWNED BY: CORP.</text></g>}
      {/* lamps */}
      {[-150, 150].map((lx) => <g key={lx}><rect x={lx - 10} y={-230} width={20} height={36} fill="#2a2a2a" stroke={INK} strokeWidth={4} /><circle cx={lx} cy={-200} r={30 + Math.sin(f / 7 + lx) * 1.5} fill={`rgba(255,210,140,${0.25 * lit})`} /></g>)}
      {/* bushes */}
      {[-430, -300, 300, 430].map((bx, i) => <ellipse key={bx} cx={bx} cy={-20} rx={70} ry={44} fill={i % 2 ? '#3f5f3c' : '#4b6e44'} stroke={INK} strokeWidth={6} />)}
    </g>
  );
};

export const Hearse: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; flip?: boolean; lights?: number}> = ({x, y, s = 1, c = '#1e1e26', o = 1, flip = false, lights = 0}) => {
  const f = useCurrentFrame(); const wr = (f * 6) % 360;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={330} ry={16} fill="rgba(0,0,0,0.4)" />
      <path d="M -320 -60 L -320 -170 Q -318 -200 -290 -200 L 120 -200 Q 170 -200 200 -150 L 250 -100 L 310 -90 Q 330 -86 330 -60 L 330 -40 L -320 -40 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 130 -186 L 186 -186 L 220 -110 L 130 -110 Z" fill="#7a92ad" stroke={INK} strokeWidth={5} />
      <rect x={-290} y={-182} width={380} height={64} rx={6} fill="#2e2e3a" stroke={INK} strokeWidth={5} />
      <path d="M -250 -150 q 30 -30 60 0 q 30 -30 60 0" fill="none" stroke={P5.brass} strokeWidth={5} />
      <rect x={-320} y={-104} width={650} height={8} fill="#6a6a7a" />
      {[-210, 210].map((wx) => <g key={wx} transform={`translate(${wx},-36)`}><circle r={46} fill="#16161c" stroke={INK} strokeWidth={6} /><circle r={22} fill="#9aa0ad" stroke={INK} strokeWidth={4} /><line x1={-18} y1={0} x2={18} y2={0} stroke={INK} strokeWidth={4} transform={`rotate(${wr})`} /></g>)}
      {lights > 0 && <circle cx={320} cy={-80} r={40} fill={`rgba(255,230,170,${0.35 * lights})`} />}
    </g>
  );
};

export const Candle: React.FC<{x: number; y: number; s?: number; o?: number; seed?: number}> = ({x, y, s = 1, o = 1, seed = 0}) => {
  const f = useCurrentFrame() + seed * 13; const fl = Math.sin(f * 0.8) * 2 + Math.sin(f * 2.1) * 1.2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <circle cx={0} cy={-140} r={70 + fl * 2} fill="rgba(255,190,110,0.12)" />
      <rect x={-18} y={-110} width={36} height={110} rx={4} fill="#f1e8d6" stroke={INK} strokeWidth={5} />
      <path d={`M 0 ${-112} Q ${-14 + fl} ${-136} ${fl * 0.6} ${-162 - Math.abs(fl)} Q ${14 + fl} ${-136} 0 -112 Z`} fill={P5.candle} stroke="#e08a3a" strokeWidth={2} />
      <path d={`M 0 -116 Q ${-5 + fl * 0.4} -128 ${fl * 0.3} -142 Q ${5} -128 0 -116 Z`} fill="#fff6d6" />
    </g>
  );
};

export const Lily: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = P5.lily}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M 0 0 Q -6 -80 4 -150" stroke="#4f7a46" strokeWidth={7} fill="none" />
    <path d="M 2 -60 Q 40 -80 50 -50 Q 20 -46 2 -60 Z" fill="#5c8a52" stroke={INK} strokeWidth={4} />
    {[-50, 0, 50].map((a) => <path key={a} d="M 4 -150 Q -18 -190 4 -220 Q 26 -190 4 -150 Z" fill={c} stroke={INK} strokeWidth={4} transform={`rotate(${a} 4 -150)`} />)}
    <circle cx={4} cy={-156} r={6} fill={P5.brass} />
  </g>
);

export const Wreath: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <line x1={-60} y1={140} x2={0} y2={0} stroke="#4a3a2a" strokeWidth={8} /><line x1={60} y1={140} x2={0} y2={0} stroke="#4a3a2a" strokeWidth={8} />
    {Array.from({length: 18}).map((_, i) => { const a = (i / 18) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 90} cy={-60 + Math.sin(a) * 90} r={30} fill={i % 3 === 0 ? P5.lily : i % 3 === 1 ? '#c9566a' : '#4f7a46'} stroke={INK} strokeWidth={4} />; })}
  </g>
);

// ---------------------------------------------------------------- cemetery
export const Headstone: React.FC<{x: number; y: number; s?: number; text?: string; sub?: string; c?: string; o?: number; dollar?: boolean}> = ({x, y, s = 1, text = '', sub, c = P5.stone, o = 1, dollar = false}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={130} ry={14} fill="rgba(0,0,0,0.3)" />
    <path d="M -100 0 L -100 -200 Q -100 -280 0 -280 Q 100 -280 100 -200 L 100 0 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -86 -10 L -86 -196 Q -86 -262 -10 -266" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={8} />
    {dollar ? <text x={0} y={-110} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={150} fill={sh(c, 0.55)}>$</text>
      : <><text x={0} y={-170} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={34} fill={sh(c, 0.45)}>{text}</text>{sub && <text x={0} y={-124} textAnchor="middle" fontFamily="Georgia, serif" fontSize={22} fill={sh(c, 0.5)}>{sub}</text>}</>}
    <rect x={-120} y={-14} width={240} height={16} fill={sh(c, 0.75)} stroke={INK} strokeWidth={5} />
  </g>
);

/** top-down cemetery map: `cols×rows` plots filled in order up to `fill` (0..1) */
export const PlotMap: React.FC<{x: number; y: number; cols: number; rows: number; cell: number; fill: number; seed?: string; o?: number; hi?: number}> = ({x, y, cols, rows, cell, fill, seed = 'pm', o = 1, hi = -1}) => {
  const n = cols * rows; const order = Array.from({length: n}).map((_, i) => i).sort((a, b) => (random(seed + a) - random(seed + b)) * 0.6 + (Math.floor(a / cols) - Math.floor(b / cols)) * 0.4 / rows * 10);
  const rank: number[] = []; order.forEach((idx, r) => { rank[idx] = r; });
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <rect x={-24} y={-24} width={cols * cell + 48} height={rows * cell + 48} rx={20} fill="#3e5a3a" stroke={INK} strokeWidth={6} />
      {Array.from({length: n}).map((_, i) => {
        const cx = (i % cols) * cell, cy = Math.floor(i / cols) * cell; const used = rank[i] < fill * n; const isHi = i === hi;
        return <rect key={i} x={cx + cell * 0.12} y={cy + cell * 0.12} width={cell * 0.76} height={cell * 0.76} rx={4} fill={isHi ? T.gold : used ? '#8d8f9c' : '#5c7a54'} stroke={used || isHi ? INK : 'rgba(0,0,0,0.25)'} strokeWidth={used ? 2.5 : 1.5} />;
      })}
    </g>
  );
};

export const Urn: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; trim?: string}> = ({x, y, s = 1, c = '#3e5f7a', o = 1, trim = P5.brass}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={80} ry={10} fill="rgba(0,0,0,0.3)" />
    <path d="M -50 0 L -60 -20 Q -95 -110 -60 -170 L -40 -190 L 40 -190 L 60 -170 Q 95 -110 60 -20 L 50 0 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -50 -170 Q -78 -110 -52 -40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={8} />
    <rect x={-46} y={-212} width={92} height={24} rx={6} fill={trim} stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-226} r={14} fill={trim} stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-110} width={132} height={14} fill={trim} stroke={INK} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- the family's world
export const Bus: React.FC<{x: number; y: number; s?: number; c?: string; o?: number; num?: string}> = ({x, y, s = 1, c = '#7fa7d6', o = 1, num = '31'}) => {
  const f = useCurrentFrame(); const wr = (f * 5) % 360;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={430} ry={16} fill="rgba(0,0,0,0.35)" />
      <rect x={-420} y={-300} width={840} height={260} rx={30} fill={c} stroke={INK} strokeWidth={9} />
      <rect x={-420} y={-120} width={840} height={30} fill="#f1ead8" stroke={INK} strokeWidth={6} />
      {Array.from({length: 6}).map((_, i) => <rect key={i} x={-380 + i * 118} y={-270} width={96} height={100} rx={10} fill="#cfe2f2" stroke={INK} strokeWidth={6} />)}
      <rect x={300} y={-270} width={100} height={220} rx={8} fill="#a9c6e0" stroke={INK} strokeWidth={6} />
      <rect x={-400} y={-340} width={240} height={44} rx={8} fill="#1d1a22" stroke={INK} strokeWidth={5} />
      <text x={-280} y={-308} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={28} fill="#ffcf5a">ROUTE {num}</text>
      {[-260, 260].map((wx) => <g key={wx} transform={`translate(${wx},-40)`}><circle r={52} fill="#16161c" stroke={INK} strokeWidth={6} /><circle r={24} fill="#9aa0ad" stroke={INK} strokeWidth={4} /><line x1={-20} y1={0} x2={20} y2={0} stroke={INK} strokeWidth={4} transform={`rotate(${wr})`} /></g>)}
    </g>
  );
};

export const Tomato: React.FC<{x: number; y: number; s?: number; o?: number; n?: number}> = ({x, y, s = 1, o = 1, n = 5}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-6} y={-260} width={10} height={260} fill="#8a6a3a" />
      <path d={`M 0 0 Q ${-10 + Math.sin(f / 30) * 4} -120 0 -240`} stroke="#4f7a46" strokeWidth={10} fill="none" />
      {Array.from({length: 6}).map((_, i) => <path key={i} d={`M 0 ${-40 - i * 36} q ${i % 2 ? 60 : -60} -20 ${i % 2 ? 80 : -80} 10 q ${i % 2 ? -40 : 40} 10 ${i % 2 ? -80 : 80} -10 Z`} fill="#5c8a52" stroke={INK} strokeWidth={4} />)}
      {Array.from({length: n}).map((_, i) => <g key={'t' + i}><circle cx={(i % 2 ? 36 : -34) + Math.sin(i) * 6} cy={-60 - i * 38} r={22} fill="#d9493a" stroke={INK} strokeWidth={5} /><circle cx={(i % 2 ? 30 : -40)} cy={-68 - i * 38} r={6} fill="rgba(255,255,255,0.5)" /></g>)}
    </g>
  );
};

export const PhoneBig: React.FC<{x: number; y: number; s?: number; o?: number; ring?: number; text?: string; sub?: string}> = ({x, y, s = 1, o = 1, ring = 0, text = 'INCOMING CALL', sub = ''}) => {
  const f = useCurrentFrame(); const sh2 = ring ? Math.sin(f * 2.2) * 6 * ring : 0;
  return (
    <g transform={`translate(${x + sh2},${y}) rotate(${sh2 * 0.6}) scale(${s})`} opacity={o}>
      {ring > 0 && [0, 1, 2].map((i) => { const p = ((f + i * 12) % 36) / 36; return <rect key={i} x={-130 - p * 60} y={-250 - p * 60} width={260 + p * 120} height={500 + p * 120} rx={50 + p * 30} fill="none" stroke={T.cyan} strokeWidth={4} opacity={(1 - p) * 0.6 * ring} />; })}
      <rect x={-130} y={-250} width={260} height={500} rx={40} fill="#14161e" stroke={INK} strokeWidth={8} />
      <rect x={-114} y={-226} width={228} height={452} rx={28} fill="#1d2a44" />
      <text x={0} y={-120} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={3} fill={T.muted}>{text}</text>
      <text x={0} y={-80} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text}>{sub}</text>
      <circle cx={-60} cy={150} r={34} fill={T.red} /><circle cx={60} cy={150} r={34} fill={T.green} />
    </g>
  );
};

export const Folder: React.FC<{x: number; y: number; s?: number; o?: number; text?: string; text2?: string; open?: number; rot?: number}> = ({x, y, s = 1, o = 1, text = 'For Maria.', text2 = 'Not for a fancy box.', open = 0, rot = -3}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-230} y={-160} width={460} height={320} rx={12} fill="#d6a85a" stroke={INK} strokeWidth={7} />
    <path d="M -230 -160 L -230 -190 Q -230 -200 -220 -200 L -90 -200 L -70 -160 Z" fill="#d6a85a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {open > 0 && <rect x={-200} y={-150 - open * 80} width={400} height={260} fill={P5.paper} stroke={INK} strokeWidth={5} transform={`rotate(${open * 4})`} />}
    <rect x={-230} y={-140} width={460} height={300} rx={12} fill="#e2b868" stroke={INK} strokeWidth={7} />
    <text x={0} y={-30} textAnchor="middle" fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={54} fill="#2a2a3a">{text}</text>
    <text x={0} y={40} textAnchor="middle" fontFamily="'Patrick Hand', 'Comic Sans MS', cursive" fontSize={40} fill="#2a2a3a">{text2}</text>
  </g>
);

// ---------------------------------------------------------------- history
export const Pyramid: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -400 0 L 0 -380 L 400 0 Z" fill="#d9b277" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 0 -380 L 400 0 L 140 0 Z" fill="#b98f55" />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-400 + i * 50} y1={-i * 47.5} x2={400 - i * 50} y2={-i * 47.5} stroke="rgba(80,50,20,0.25)" strokeWidth={3} />)}
  </g>
);

export const Sarcophagus: React.FC<{x: number; y: number; s?: number; tier?: 0 | 1 | 2; o?: number}> = ({x, y, s = 1, tier = 2, o = 1}) => {
  const c = ['#b0a08a', '#c89a52', '#e6bf4a'][tier];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <path d="M -60 0 L -70 -300 Q -70 -380 0 -390 Q 70 -380 70 -300 L 60 0 Z" fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={0} cy={-320} rx={44} ry={52} fill={tier === 2 ? '#f0d08a' : sh(c, 1.1)} stroke={INK} strokeWidth={5} />
      {tier > 0 && <path d="M -50 -270 L 50 -270 L 40 -240 L -40 -240 Z" fill={tier === 2 ? '#2f6fa8' : '#7a5a3a'} stroke={INK} strokeWidth={4} />}
      {tier === 2 && Array.from({length: 5}).map((_, i) => <rect key={i} x={-46} y={-200 + i * 36} width={92} height={10} fill={i % 2 ? '#2f6fa8' : '#c0392b'} />)}
      <circle cx={-16} cy={-326} r={5} fill={INK} /><circle cx={16} cy={-326} r={5} fill={INK} />
    </g>
  );
};

export const Train: React.FC<{x: number; y: number; s?: number; o?: number; cars?: number; drape?: boolean}> = ({x, y, s = 1, o = 1, cars = 3, drape = true}) => {
  const f = useCurrentFrame(); const wr = (f * 8) % 360;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {Array.from({length: 6}).map((_, i) => { const p = ((f * 0.6 + i * 20) % 120) / 120; return <circle key={i} cx={260 - p * 200} cy={-330 - p * 160} r={30 + p * 60} fill={`rgba(200,200,210,${0.5 * (1 - p)})`} />; })}
      {/* locomotive */}
      <rect x={60} y={-240} width={260} height={150} rx={20} fill="#2a2a32" stroke={INK} strokeWidth={8} />
      <rect x={-60} y={-300} width={140} height={210} rx={8} fill="#3a3040" stroke={INK} strokeWidth={8} />
      <rect x={240} y={-330} width={44} height={90} fill="#2a2a32" stroke={INK} strokeWidth={7} />
      <path d="M 320 -110 L 380 -60 L 320 -60 Z" fill="#8a3a2a" stroke={INK} strokeWidth={6} />
      {[100, 190, 280].map((wx) => <g key={wx} transform={`translate(${wx},-60)`}><circle r={36} fill="#c0392b" stroke={INK} strokeWidth={6} /><line x1={-30} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={4} transform={`rotate(${wr})`} /></g>)}
      {drape && <path d="M 60 -230 q 30 30 60 0 q 30 30 60 0 q 30 30 60 0 q 30 30 60 0" fill="none" stroke="#111" strokeWidth={10} />}
      {/* cars */}
      {Array.from({length: cars}).map((_, i) => <g key={i} transform={`translate(${-420 - i * 400},0)`}>
        <rect x={0} y={-270} width={360} height={190} rx={14} fill="#4a3a30" stroke={INK} strokeWidth={8} />
        {Array.from({length: 4}).map((_, w) => <rect key={w} x={24 + w * 84} y={-240} width={60} height={60} rx={6} fill="#e8d6a8" stroke={INK} strokeWidth={5} />)}
        {drape && <path d="M 0 -270 q 45 40 90 0 q 45 40 90 0 q 45 40 90 0 q 45 40 90 0" fill="none" stroke="#111" strokeWidth={10} />}
        {[70, 290].map((wx) => <g key={wx} transform={`translate(${wx},-60)`}><circle r={28} fill="#2a2a2a" stroke={INK} strokeWidth={5} /><line x1={-24} y1={0} x2={24} y2={0} stroke="#888" strokeWidth={4} transform={`rotate(${wr})`} /></g>)}
      </g>)}
    </g>
  );
};

export const Book: React.FC<{x: number; y: number; s?: number; o?: number; title?: string; sub?: string; rot?: number}> = ({x, y, s = 1, o = 1, title = 'THE AMERICAN WAY OF DEATH', sub = '1963', rot = -4}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-190} y={-270} width={380} height={540} rx={10} fill="#1f1f26" stroke={INK} strokeWidth={8} />
    <rect x={-190} y={-270} width={34} height={540} fill="#111" />
    <rect x={-140} y={-200} width={300} height={6} fill={P5.brass} /><rect x={-140} y={150} width={300} height={6} fill={P5.brass} />
    {title.split(' ').reduce<string[][]>((acc, w) => { const l = acc[acc.length - 1]; if (l && (l.join(' ') + ' ' + w).length <= 10) l.push(w); else acc.push([w]); return acc; }, []).map((ln, i) =>
      <text key={i} x={10} y={-120 + i * 64} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={52} fill="#f1ead8">{ln.join(' ')}</text>)}
    <text x={10} y={210} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} letterSpacing={6} fill={P5.brass}>{sub}</text>
  </g>
);

// ---------------------------------------------------------------- the itemized bill (HTML)
export type BillRow = {label: string; value: string; at: number; hi?: boolean; note?: string};
export const Receipt: React.FC<{x: number; y: number; w?: number; rows: BillRow[]; title?: string; total?: {label: string; value: string; at: number}; scroll?: number; o?: number; rot?: number}> = ({x, y, w = 760, rows, title = 'STATEMENT OF FUNERAL GOODS & SERVICES', total, scroll = 0, o = 1, rot = -1.5}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg) translateY(${-scroll}px)`, transformOrigin: '50% 0%',
      background: 'linear-gradient(180deg,#f7f2e6,#ede5d2)', borderRadius: 6, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', padding: '34px 44px 40px', boxSizing: 'border-box', fontFamily: F.mono, color: '#2a2a33'}}>
      <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 20, letterSpacing: 3, textAlign: 'center', marginBottom: 6}}>HENDRICKS &amp; SONS</div>
      <div style={{fontSize: 15, letterSpacing: 2, textAlign: 'center', color: '#6a6a74', marginBottom: 18}}>{title}</div>
      <div style={{borderTop: '2px dashed #9a948a', marginBottom: 10}} />
      {rows.map((r, i) => {
        const t = ramp(f, r.at, r.at + 10, easeOut); if (t <= 0) return null;
        return (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 26, padding: '8px 0', opacity: t, transform: `translateX(${(1 - t) * -20}px)`,
            background: r.hi ? `rgba(242,184,75,${0.35 * ramp(f, r.at, r.at + 20)})` : undefined, borderRadius: 6, paddingLeft: r.hi ? 8 : 0, paddingRight: r.hi ? 8 : 0}}>
            <span>{r.label}{r.note && <span style={{fontSize: 16, color: '#8a5a3a', marginLeft: 10}}>{r.note}</span>}</span><span style={{fontWeight: 700}}>{r.value}</span>
          </div>
        );
      })}
      {total && f >= total.at && <>
        <div style={{borderTop: '3px double #2a2a33', margin: '14px 0 8px'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 700, opacity: ramp(f, total.at, total.at + 12)}}><span>{total.label}</span><span style={{color: '#9a2a3a'}}>{total.value}</span></div>
      </>}
    </div>
  );
};

/** soft vertical light beams through a window (screen-blended) */
export const Beams: React.FC<{x?: number; o?: number; color?: string; n?: number}> = ({x = 300, o = 0.25, color = '255,226,170', n = 4}) => {
  const f = useCurrentFrame();
  return <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: o, pointerEvents: 'none'}}>
    <defs><linearGradient id="bm5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={`rgba(${color},0.7)`} /><stop offset="1" stopColor={`rgba(${color},0)`} /></linearGradient></defs>
    {Array.from({length: n}).map((_, i) => <path key={i} d={`M ${x + i * 120} -20 L ${x + i * 120 + 80} -20 L ${x + i * 120 + 520 + Math.sin(f / 40 + i) * 20} 1100 L ${x + i * 120 + 300} 1100 Z`} fill="url(#bm5)" opacity={0.5 + 0.5 * Math.sin(f / 50 + i * 1.7)} />)}
  </svg>;
};

/** interior wall + floor used for rooms (arrangement room, showroom, kitchen) */
export const Room: React.FC<{wall?: string; wall2?: string; floor?: string; fy?: number; wainscot?: string}> = ({wall = '#3a2e36', wall2 = '#241c22', floor = '#2a1e1a', fy = 820, wainscot}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
    <defs><linearGradient id={'rw' + wall.slice(1)} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={wall2} /><stop offset="1" stopColor={wall} /></linearGradient></defs>
    <rect width="1920" height="1080" fill={`url(#rw${wall.slice(1)})`} />
    {wainscot && <><rect x={0} y={fy - 220} width={1920} height={220} fill={wainscot} /><rect x={0} y={fy - 228} width={1920} height={12} fill={sh(wainscot, 1.25)} /></>}
    <rect x={0} y={fy} width={1920} height={1080 - fy} fill={floor} />
    <rect x={0} y={fy} width={1920} height={10} fill="rgba(0,0,0,0.35)" />
  </svg>
);

export {T, F, ramp, easeOut, clamp01, INK, sh};
