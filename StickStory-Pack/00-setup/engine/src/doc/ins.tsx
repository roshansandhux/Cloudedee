// Insurance documentary kit (doc04): houses, fire, flood, cars, boats, ships, coins, umbrella, shield, policy paper,
// hurricane, skyline, risk tower, charts. Flat vector style, thin dark outlines, soft gradients. Reusable for money docs.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {T, F, ramp, clamp01, easeOut} from './lib';

export const INK = '#1b1a22';
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const sh = (h: string, k: number) => { const c = hx(h).map((v) => Math.max(0, Math.min(255, Math.round(v * k)))); return `rgb(${c[0]},${c[1]},${c[2]})`; };

export const Svg: React.FC<{children: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({children, o = 1, style}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o, ...style}}>{children}</svg>
);

/** channel wordmark FINN EXPLAINS (top-left) */
export const WordmarkFE: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', left: 64, top: 52, opacity: 0.6 * o, fontFamily: F.head, fontWeight: 900, fontSize: 20, letterSpacing: 7, color: T.text}}>
    FINN <span style={{color: T.gold}}>EXPLAINS</span>
  </div>
);

/** flickering flames, base at (x,y) */
export const Flames: React.FC<{x: number; y: number; s?: number; k?: number; seed?: number; w?: number}> = ({x, y, s = 1, k = 1, seed = 0, w = 1}) => {
  const f = useCurrentFrame() + seed * 13; if (k <= 0) return null;
  const tongues = 7;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={clamp01(k * 1.5)}>
      <ellipse cx={0} cy={-60} rx={190 * w} ry={150} fill="#ff8a2a" opacity={0.18 * k} />
      {Array.from({length: tongues}).map((_, i) => {
        const u = i / (tongues - 1) - 0.5; const h = (140 + 90 * random('fl' + seed + i)) * k * (0.85 + 0.15 * Math.sin(f / 3 + i * 1.7));
        const bx = u * 180 * w; const sway = Math.sin(f / 4 + i) * 14;
        return (
          <g key={i}>
            <path d={`M ${bx - 34} 0 Q ${bx - 40} ${-h * 0.5} ${bx + sway} ${-h} Q ${bx + 40} ${-h * 0.5} ${bx + 34} 0 Z`} fill="#ff6a1f" opacity={0.9} />
            <path d={`M ${bx - 18} 0 Q ${bx - 20} ${-h * 0.4} ${bx + sway * 0.6} ${-h * 0.7} Q ${bx + 22} ${-h * 0.4} ${bx + 18} 0 Z`} fill="#ffd24a" />
          </g>
        );
      })}
    </g>
  );
};

/** rising smoke puffs (no noise), base at (x,y) */
export const Smoke: React.FC<{x: number; y: number; s?: number; k?: number; seed?: string; c?: string}> = ({x, y, s = 1, k = 1, seed = 'sm', c = '60,60,70'}) => {
  const f = useCurrentFrame(); if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({length: 10}).map((_, i) => {
        const u = ((f / 80 + random(seed + i)) % 1); const r = 40 + u * 120; const dx = Math.sin(u * 3 + i) * 50 + u * 80;
        return <circle key={i} cx={dx} cy={-u * 520} r={r} fill={`rgba(${c},${0.35 * k * (1 - u)})`} />;
      })}
    </g>
  );
};

/** simple house, feet at (x,y), ~260 wide at s=1 */
export const House: React.FC<{x: number; y: number; s?: number; c?: string; roof?: string; fire?: number; flood?: number; lit?: number; o?: number; seed?: number; burnt?: number; flag?: string; glow?: string}> = ({x, y, s = 1, c = '#e8d6b8', roof = '#b8574a', fire = 0, flood = 0, lit = 0, o = 1, seed = 0, burnt = 0, flag, glow}) => {
  const wall = burnt > 0 ? sh(c, 1 - burnt * 0.75) : c; const rf = burnt > 0 ? sh(roof, 1 - burnt * 0.8) : roof;
  const win = lit > 0 ? `rgba(255,214,120,${0.35 + 0.65 * lit})` : '#5f7894';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      {glow && <ellipse cx={0} cy={-120} rx={210} ry={190} fill={glow} opacity={0.25} />}
      <ellipse cx={0} cy={4} rx={150} ry={14} fill="rgba(0,0,0,0.25)" />
      <rect x={-120} y={-170} width={240} height={170} fill={wall} stroke={INK} strokeWidth={6} />
      <rect x={-120} y={-170} width={240} height={40} fill="rgba(0,0,0,0.08)" />
      <path d="M -145 -165 L 0 -280 L 145 -165 Z" fill={rf} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={60} y={-262} width={30} height={60} fill={sh(rf, 0.85)} stroke={INK} strokeWidth={5} />
      <rect x={-92} y={-130} width={58} height={52} rx={4} fill={win} stroke={INK} strokeWidth={5} />
      <rect x={34} y={-130} width={58} height={52} rx={4} fill={win} stroke={INK} strokeWidth={5} />
      <rect x={-26} y={-92} width={52} height={92} rx={4} fill={sh(rf, 0.7)} stroke={INK} strokeWidth={5} />
      <circle cx={14} cy={-46} r={4} fill="#f2d48a" />
      {flag && <g><rect x={-24} y={-230} width={48} height={34} rx={4} fill={flag} stroke={INK} strokeWidth={3} /></g>}
      {burnt > 0.5 && <g opacity={(burnt - 0.5) * 2}><path d="M -120 -60 L -80 -110 L -40 -80 L 10 -140 L 50 -90 L 120 -120" stroke={INK} strokeWidth={8} fill="none" opacity={0.5} /></g>}
      {fire > 0 && <><Smoke x={0} y={-260} s={0.8} k={fire} seed={'hs' + seed} /><Flames x={0} y={-150} s={0.95} k={fire} seed={seed} w={0.9} /></>}
      {flood > 0 && <g>
        <rect x={-200} y={-170 * flood} width={400} height={170 * flood + 10} fill="rgba(70,120,160,0.78)" />
        <path d={`M -200 ${-170 * flood} q 25 -10 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0`} fill="none" stroke="#bfe0f2" strokeWidth={4} />
      </g>}
    </g>
  );
};

/** generic family car (side view), feet at (x,y), ~300 wide at s=1 */
export const Car: React.FC<{x: number; y: number; s?: number; c?: string; flip?: boolean; o?: number; sport?: boolean; dent?: number}> = ({x, y, s = 1, c = '#3c78c8', flip = false, o = 1, sport = false, dent = 0}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
    <ellipse cx={0} cy={4} rx={160} ry={12} fill="rgba(0,0,0,0.25)" />
    {sport ? <path d="M -150 -30 L -150 -60 Q -100 -70 -60 -100 L 50 -104 Q 110 -80 150 -64 L 158 -30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      : <path d="M -150 -30 L -150 -70 Q -140 -84 -110 -86 L -80 -130 L 70 -130 L 110 -86 Q 150 -84 156 -66 L 158 -30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
    {sport ? <path d="M -50 -94 L 40 -98 Q 80 -84 96 -76 L -64 -76 Z" fill="#9fd0ea" stroke={INK} strokeWidth={5} />
      : <><path d="M -70 -120 L -12 -120 L -12 -88 L -96 -88 Z" fill="#9fd0ea" stroke={INK} strokeWidth={5} /><path d="M 4 -120 L 62 -120 L 92 -88 L 4 -88 Z" fill="#9fd0ea" stroke={INK} strokeWidth={5} /></>}
    {dent > 0 && <path d={`M 140 -70 l ${-20 * dent} 10 l ${10 * dent} 12 l ${-16 * dent} 10`} stroke={INK} strokeWidth={5} fill="none" />}
    <rect x={136} y={-62} width={18} height={12} rx={3} fill="#ffe7a0" stroke={INK} strokeWidth={3} />
    {[-92, 92].map((wx) => <g key={wx}><circle cx={wx} cy={-24} r={32} fill="#262a33" stroke={INK} strokeWidth={6} /><circle cx={wx} cy={-24} r={13} fill="#b8c0cc" /></g>)}
  </g>
);

/** small river boat with cargo, waterline at (x,y) */
export const Boat: React.FC<{x: number; y: number; s?: number; c?: string; cargo?: string[]; sink?: number; rock?: number; o?: number}> = ({x, y, s = 1, c = '#8a5a34', cargo = ['#c9a66b', '#b4553f', '#6f8f5a'], sink = 0, rock = 0, o = 1}) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 18 + x) * 3 * (1 + rock) + sink * 25; const dy = Math.sin(f / 14 + x) * 4 + sink * 120;
  return (
    <g transform={`translate(${x},${y + dy}) rotate(${r}) scale(${s})`} opacity={o * (1 - clamp01((sink - 0.7) / 0.3))}>
      {cargo.map((cc, i) => <rect key={i} x={-110 + i * 74} y={-92} width={66} height={58} rx={4} fill={cc} stroke={INK} strokeWidth={5} />)}
      <path d="M -170 -40 L 170 -40 L 130 30 L -130 30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -160 -26 L 160 -26" stroke={sh(c, 1.25)} strokeWidth={6} />
    </g>
  );
};

/** wooden sailing ship (side view), waterline at (x,y) */
export const Ship: React.FC<{x: number; y: number; s?: number; o?: number; rock?: number; sail?: string; dark?: number; flip?: boolean}> = ({x, y, s = 1, o = 1, rock = 0, sail = '#efe4cc', dark = 0, flip = false}) => {
  const f = useCurrentFrame(); const r = Math.sin(f / 22) * (2 + rock * 6); const dy = Math.sin(f / 16) * (4 + rock * 10);
  const hull = sh('#6b4426', 1 - dark * 0.5);
  return (
    <g transform={`translate(${x},${y + dy}) rotate(${r}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <line x1={-20} y1={-40} x2={-20} y2={-420} stroke={INK} strokeWidth={12} /><line x1={110} y1={-40} x2={110} y2={-330} stroke={INK} strokeWidth={10} />
      <path d="M -150 -400 Q -60 -330 -150 -170 L 100 -170 Q 140 -300 100 -400 Z" fill={sh(sail, 1 - dark * 0.4)} stroke={INK} strokeWidth={6} transform="translate(-60,0) scale(0.9,1)" />
      <path d="M 30 -320 Q 100 -260 30 -150 L 190 -150 Q 210 -240 190 -320 Z" fill={sh(sail, 0.95 - dark * 0.4)} stroke={INK} strokeWidth={6} />
      <path d="M -20 -425 L 40 -410 L -20 -395 Z" fill={T.red} stroke={INK} strokeWidth={4} />
      <path d="M -260 -110 L 250 -110 L 200 20 L -220 20 Z" fill={hull} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -250 -80 L 240 -80" stroke={sh(hull, 1.3)} strokeWidth={6} />
      {[-150, -80, -10, 60, 130].map((px) => <circle key={px} cx={px} cy={-50} r={10} fill={sh(hull, 0.6)} stroke={INK} strokeWidth={3} />)}
    </g>
  );
};

/** water band with animated waves from y down */
export const Water: React.FC<{y: number; c?: string; c2?: string; amp?: number; speed?: number; o?: number}> = ({y, c = '#2c5f7f', c2 = '#173b52', amp = 10, speed = 1, o = 1}) => {
  const f = useCurrentFrame(); const ph = f * 2 * speed;
  const wave = (yy: number, a: number, off: number) => { let d = `M -40 ${yy}`; for (let x = -40; x <= 1980; x += 40) d += ` L ${x} ${yy + Math.sin((x + ph + off) / 70) * a}`; return d; };
  return (
    <g opacity={o}>
      <defs><linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
      <path d={wave(y, amp, 0) + ` L 1980 1100 L -40 1100 Z`} fill="url(#wtr)" />
      <path d={wave(y, amp, 0)} fill="none" stroke="rgba(220,240,255,0.5)" strokeWidth={4} />
      <path d={wave(y + 40, amp * 0.6, 90)} fill="none" stroke="rgba(220,240,255,0.18)" strokeWidth={3} />
      <path d={wave(y + 90, amp * 0.4, 200)} fill="none" stroke="rgba(220,240,255,0.12)" strokeWidth={3} />
    </g>
  );
};

/** gold coin, centre (x,y) radius r */
export const Coin: React.FC<{x: number; y: number; r?: number; label?: string; o?: number; spin?: number}> = ({x, y, r = 40, label = '$', o = 1, spin = 1}) => (
  <g transform={`translate(${x},${y}) scale(${spin},1)`} opacity={o}>
    <circle r={r} fill="#d99a2b" stroke={INK} strokeWidth={Math.max(3, r * 0.1)} />
    <circle r={r * 0.78} fill="#f5c454" stroke="#c98a22" strokeWidth={r * 0.06} />
    {spin > 0.3 && <text y={r * 0.32} textAnchor="middle" fill="#a56a14" fontFamily={F.head} fontWeight={900} fontSize={r * 0.95}>{label}</text>}
  </g>
);

/** coins falling into a pool/pile between frames a..b (n coins) */
export const CoinRain: React.FC<{a: number; b: number; from: [number, number, number]; to: [number, number]; n?: number; seed?: string; r?: number}> = ({a, b, from, to, n = 30, seed = 'cr', r = 22}) => {
  const f = useCurrentFrame(); if (f < a) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const st = a + (b - a) * (i / n); const u = clamp01((f - st) / 26); if (f < st) return null;
        const sx = from[0] + (random(seed + i) - 0.5) * from[2]; const sy = from[1];
        const tx = to[0] + (random(seed + 't' + i) - 0.5) * 120; const ty = to[1];
        const xx = sx + (tx - sx) * u; const yy = sy + (ty - sy) * u * u;
        return <Coin key={i} x={xx} y={yy} r={r} o={1 - clamp01((u - 0.9) / 0.1) * 0.0} spin={Math.abs(Math.cos(f / 4 + i))} />;
      })}
    </g>
  );
};

/** pile of coins that grows with p (0..1), centred at (x,y) bottom */
export const CoinPile: React.FC<{x: number; y: number; p: number; w?: number; seed?: string; r?: number}> = ({x, y, p, w = 300, seed = 'cp', r = 24}) => {
  const n = Math.round(60 * clamp01(p)); const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(Math.sqrt(i * 2)); const k = i - (row * (row + 1)) / 2;
    const cols = Math.max(1, 10 - row); const xx = x + ((k % cols) - cols / 2) * (w / 10) + (random(seed + i) - 0.5) * 10; const yy = y - row * r * 0.9 - (random(seed + 'y' + i)) * 6;
    out.push(<Coin key={i} x={xx} y={yy} r={r} spin={0.92} />);
  }
  return <g>{out}</g>;
};

/** umbrella, handle bottom at (x,y), canopy opens with `open` */
export const Umbrella: React.FC<{x: number; y: number; s?: number; open?: number; c?: string; c2?: string; o?: number; rot?: number}> = ({x, y, s = 1, open = 1, c = '#2f9e8f', c2 = '#23786c', o = 1, rot = 0}) => {
  const w = 30 + 230 * open; const h = 40 + 110 * open;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d="M 0 0 L 0 -330 M 0 0 Q 0 26 -26 26 Q -46 26 -46 8" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M 0 0 L 0 -330 M 0 0 Q 0 26 -26 26 Q -46 26 -46 8" stroke="#7a5a3a" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M ${-w} -330 Q ${-w} ${-330 - h} 0 ${-330 - h - 20} Q ${w} ${-330 - h} ${w} -330 Q ${w * 0.75} -350 ${w * 0.5} -330 Q ${w * 0.25} -350 0 -330 Q ${-w * 0.25} -350 ${-w * 0.5} -330 Q ${-w * 0.75} -350 ${-w} -330 Z`} fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M 0 ${-330 - h - 20} Q ${-w * 0.3} ${-330 - h * 0.5} ${-w * 0.5} -330 M 0 ${-330 - h - 20} Q ${w * 0.3} ${-330 - h * 0.5} ${w * 0.5} -330`} stroke={c2} strokeWidth={6} fill="none" />
    </g>
  );
};

/** shield, centre (x,y) */
export const Shield: React.FC<{x: number; y: number; s?: number; c?: string; check?: number; o?: number; label?: string}> = ({x, y, s = 1, c = T.teal, check = 0, o = 1, label}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M 0 -130 L 110 -90 Q 110 60 0 130 Q -110 60 -110 -90 Z" fill={sh(c, 0.45)} stroke={c} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 0 -104 L 86 -72 Q 86 46 0 102 Q -86 46 -86 -72 Z" fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={4} />
    {check > 0 && <path d="M -46 0 L -12 36 L 52 -36" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={170} strokeDashoffset={170 * (1 - check)} />}
    {label && <text y={20} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={54}>{label}</text>}
  </g>
);

/** policy paper (HTML), top-left at x,y */
export const Policy: React.FC<{x: number; y: number; w?: number; title?: string; lines?: string[]; rot?: number; o?: number; fine?: number; hi?: number; children?: React.ReactNode}> = ({x, y, w = 420, title = 'INSURANCE POLICY', lines = [], rot = -2, o = 1, fine = 0, hi = -1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `rotate(${rot}deg)`, background: '#f6f0e2', borderRadius: 10, padding: '26px 28px', boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', color: '#2a2230'}}>
    <div style={{fontFamily: F.head, fontWeight: 900, fontSize: w * 0.06, letterSpacing: 3, borderBottom: '3px solid #2a2230', paddingBottom: 10, marginBottom: 14}}>{title}</div>
    {lines.map((l, i) => <div key={i} style={{fontFamily: F.body, fontWeight: 600, fontSize: w * 0.047, margin: '8px 0', padding: '2px 6px', borderRadius: 4, background: i === hi ? 'rgba(255,93,93,0.25)' : undefined}}>{l}</div>)}
    {Array.from({length: Math.round(fine)}).map((_, i) => <div key={'f' + i} style={{height: 6, margin: '9px 0', borderRadius: 3, background: 'rgba(42,34,48,0.22)', width: `${70 + 30 * random('pf' + i)}%`}} />)}
    {children}
  </div>
);

/** hurricane spiral (top view), centre (x,y) */
export const Hurricane: React.FC<{x: number; y: number; r?: number; o?: number; speed?: number}> = ({x, y, r = 300, o = 1, speed = 1}) => {
  const f = useCurrentFrame(); const rot = -f * 1.6 * speed;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      <circle r={r * 1.05} fill="rgba(230,240,250,0.08)" />
      {[0, 1, 2, 3].map((k) => {
        let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60; const a = k * Math.PI / 2 + t * 4.2; const rr = r * (0.12 + t * 0.9); d += (i ? ' L ' : 'M ') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); }
        return <path key={k} d={d} fill="none" stroke="rgba(235,242,250,0.75)" strokeWidth={r * 0.16} strokeLinecap="round" opacity={0.55} />;
      })}
      <circle r={r * 0.1} fill="#0c1a2a" stroke="rgba(235,242,250,0.9)" strokeWidth={6} />
    </g>
  );
};

/** diagonal rain streaks */
export const Rain: React.FC<{n?: number; o?: number; seed?: string; slant?: number; speed?: number}> = ({n = 140, o = 1, seed = 'rn', slant = 0.25, speed = 1}) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  return (
    <g opacity={o}>
      {Array.from({length: n}).map((_, i) => {
        const x0 = random(seed + i) * 2200 - 100; const y0 = ((random(seed + 'y' + i) * 1200 + f * 38 * speed * (0.7 + random(seed + 's' + i) * 0.6)) % 1250) - 100;
        return <line key={i} x1={x0 + y0 * slant} y1={y0} x2={x0 + (y0 + 46) * slant} y2={y0 + 46} stroke="rgba(190,215,240,0.45)" strokeWidth={2} />;
      })}
    </g>
  );
};

/** city skyline silhouette along bottom (baseline y) */
export const Skyline: React.FC<{y: number; c?: string; lights?: number; seed?: string; h?: number; o?: number}> = ({y, c = '#18243a', lights = 0.6, seed = 'sk', h = 1, o = 1}) => {
  const f = useCurrentFrame(); const bs: React.ReactNode[] = []; let x = -20; let i = 0;
  while (x < 1940) {
    const w = 60 + random(seed + 'w' + i) * 110; const hh = (120 + random(seed + 'h' + i) * 360) * h;
    bs.push(<rect key={'b' + i} x={x} y={y - hh} width={w} height={hh + 40} fill={c} />);
    for (let r = 0; r < hh / 34 - 1; r++) for (let cc = 0; cc < w / 26 - 1; cc++) { const on = random(seed + i + 'l' + r + 'c' + cc) < lights * (0.7 + 0.3 * Math.sin(f / 40 + r + cc)); if (on) bs.push(<rect key={`l${i}-${r}-${cc}`} x={x + 10 + cc * 26} y={y - hh + 16 + r * 34} width={12} height={16} fill="rgba(255,214,140,0.55)" />); }
    x += w + 6; i++;
  }
  return <g opacity={o}>{bs}</g>;
};

/** animated line chart (path draws with p) inside box x,y,w,h. pts = [0..1 x, 0..1 y] */
export const LineChart: React.FC<{x: number; y: number; w: number; h: number; pts: [number, number][]; p: number; color?: string; axis?: boolean; fill?: boolean; sw?: number}> = ({x, y, w, h, pts, p, color = T.gold, axis = true, fill = true, sw = 6}) => {
  const P = pts.map(([u, v]) => [x + u * w, y + h - v * h]); const n = P.length - 1; const k = clamp01(p) * n; const i = Math.floor(k); const fr = k - i;
  const vis = P.slice(0, i + 1); if (i < n) vis.push([P[i][0] + (P[i + 1][0] - P[i][0]) * fr, P[i][1] + (P[i + 1][1] - P[i][1]) * fr]);
  const d = 'M ' + vis.map((q) => q.join(',')).join(' L '); const head = vis[vis.length - 1];
  return (
    <g>
      {axis && <><line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke="rgba(255,255,255,0.3)" strokeWidth={3} /><line x1={x} y1={y} x2={x} y2={y + h} stroke="rgba(255,255,255,0.3)" strokeWidth={3} /></>}
      {fill && vis.length > 1 && <path d={d + ` L ${head[0]} ${y + h} L ${x} ${y + h} Z`} fill={color} opacity={0.14} />}
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={head[0]} cy={head[1]} r={sw * 1.6} fill={color} /><circle cx={head[0]} cy={head[1]} r={sw * 0.7} fill="#fff" />
    </g>
  );
};

/** donut chart, parts drawn progressively with p */
export const Donut: React.FC<{x: number; y: number; r: number; parts: {v: number; c: string}[]; p: number; w?: number}> = ({x, y, r, parts, p, w = 70}) => {
  const tot = parts.reduce((s, q) => s + q.v, 0); let acc = 0; const C = 2 * Math.PI * r;
  return (
    <g transform={`translate(${x},${y}) rotate(-90)`}>
      <circle r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={w} />
      {parts.map((q, i) => { const a0 = acc / tot; acc += q.v; const a1 = acc / tot; const vis = clamp01((clamp01(p) - a0) / (a1 - a0)) * (a1 - a0);
        return vis > 0 ? <circle key={i} r={r} fill="none" stroke={q.c} strokeWidth={w} strokeDasharray={`${vis * C} ${C}`} strokeDashoffset={-a0 * C} /> : null; })}
    </g>
  );
};

/** brain (side view), centre (x,y) */
export const Brain: React.FC<{x: number; y: number; s?: number; c?: string; glow?: number; o?: number; hot?: number}> = ({x, y, s = 1, c = '#f0a5b5', glow = 0, o = 1, hot = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {glow > 0 && <circle r={260} fill={T.red} opacity={0.15 * glow} />}
    <path d="M -200 30 Q -230 -80 -150 -140 Q -110 -210 -20 -200 Q 60 -230 130 -180 Q 220 -150 215 -50 Q 250 20 200 80 Q 170 140 90 130 Q 40 170 -40 140 Q -120 160 -160 110 Q -220 90 -200 30 Z" fill={c} stroke={INK} strokeWidth={8} />
    <path d="M -150 -60 Q -100 -100 -60 -60 Q -20 -20 30 -70 Q 80 -110 130 -60 M -170 40 Q -110 10 -70 50 Q -20 90 40 40 Q 100 0 170 40 M -40 -170 Q -50 -120 -10 -100 M 90 -160 Q 70 -120 100 -90" fill="none" stroke={sh(c, 0.75)} strokeWidth={8} strokeLinecap="round" />
    <path d="M 40 130 Q 50 190 30 240 L 80 240 Q 90 180 110 130" fill={sh(c, 0.9)} stroke={INK} strokeWidth={8} />
    {hot > 0 && <ellipse cx={-40} cy={60} rx={70} ry={45} fill={T.red} opacity={0.55 * hot} />}
  </g>
);

/** reinsurance tower: stacked layers (bottom first). layers = labels; p reveals layers bottom->top */
export const RiskTower: React.FC<{x: number; y: number; w?: number; lh?: number; layers: {label: string; c: string; sub?: string}[]; p: number; fillTo?: number}> = ({x, y, w = 620, lh = 120, layers, p, fillTo = 0}) => {
  const n = layers.length;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - n * lh, width: w}}>
      {layers.slice().reverse().map((L, ri) => {
        const i = n - 1 - ri; const t = clamp01(p * n - i); const filled = clamp01(fillTo * n - i);
        return (
          <div key={i} style={{height: lh - 10, marginBottom: 10, borderRadius: 14, border: `2px solid ${L.c}`, background: `linear-gradient(90deg, ${L.c}55 ${filled * 100}%, rgba(8,14,26,0.85) ${filled * 100}%)`,
            opacity: t, transform: `translateY(${(1 - t) * -40}px) scaleX(${1 - i * 0.06})`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box'}}>
            <span style={{fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{L.label}</span>
            {L.sub && <span style={{fontFamily: F.body, fontWeight: 600, fontSize: 22, color: T.muted}}>{L.sub}</span>}
          </div>
        );
      })}
    </div>
  );
};

/** die (2D), centre x,y, face value n */
export const Die: React.FC<{x: number; y: number; s?: number; n?: number; rot?: number; o?: number}> = ({x, y, s = 1, n = 6, rot = 0, o = 1}) => {
  const P: Record<number, [number, number][]> = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-60} y={-60} width={120} height={120} rx={22} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
      {P[n].map(([a, b], i) => <circle key={i} cx={a * 30} cy={b * 30} r={11} fill={INK} />)}
    </g>
  );
};

/** plane silhouette (side), centre x,y */
export const Plane: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; c?: string}> = ({x, y, s = 1, rot = 0, o = 1, c = '#dfe6ef'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -200 0 Q -200 -26 -150 -26 L 150 -26 Q 210 -20 220 0 Q 210 20 150 22 L -150 22 Q -200 22 -200 0 Z" fill={c} stroke={INK} strokeWidth={6} />
    <path d="M -20 -10 L 60 -10 L -10 -110 L -50 -110 Z" fill={sh(c, 0.85)} stroke={INK} strokeWidth={5} /><path d="M -20 14 L 60 14 L -10 100 L -50 100 Z" fill={sh(c, 0.8)} stroke={INK} strokeWidth={5} />
    <path d="M -190 -10 L -150 -10 L -180 -80 L -205 -80 Z" fill={sh(c, 0.85)} stroke={INK} strokeWidth={5} />
    {[-110, -70, -30, 10, 50, 90].map((wx) => <circle key={wx} cx={wx} cy={-6} r={6} fill="#4a6c90" />)}
  </g>
);

/** headphones icon, centre x,y */
export const Headphones: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#e8e8f0'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -90 20 Q -90 -100 0 -100 Q 90 -100 90 20" fill="none" stroke={INK} strokeWidth={26} /><path d="M -90 20 Q -90 -100 0 -100 Q 90 -100 90 20" fill="none" stroke={c} strokeWidth={14} />
    <rect x={-120} y={0} width={56} height={96} rx={20} fill={T.red} stroke={INK} strokeWidth={6} /><rect x={64} y={0} width={56} height={96} rx={20} fill={T.red} stroke={INK} strokeWidth={6} />
  </g>
);

/** fire-insurance wall plaque (fire mark) centre x,y */
export const FireMark: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <path d="M -90 -70 L 90 -70 L 90 50 Q 0 100 -90 50 Z" fill="#c9a24a" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-8} r={34} fill="#e8c76a" stroke="#8a6a24" strokeWidth={5} />
    <path d="M -14 10 Q -20 -10 0 -34 Q 20 -10 14 10 Z" fill="#b5462e" />
    <text x={0} y={60} textAnchor="middle" fill="#5a4214" fontFamily={F.head} fontWeight={900} fontSize={22}>No. 1680</text>
  </g>
);

/** stylised person-shaped dot (for crowds / pools), centre x,y */
export const Dot: React.FC<{x: number; y: number; r?: number; c?: string; o?: number}> = ({x, y, r = 14, c = '#cfd8e6', o = 1}) => (
  <g opacity={o}><circle cx={x} cy={y - r * 1.25} r={r * 0.62} fill={c} /><path d={`M ${x - r} ${y + r * 0.7} Q ${x - r} ${y - r * 0.45} ${x} ${y - r * 0.45} Q ${x + r} ${y - r * 0.45} ${x + r} ${y + r * 0.7} Z`} fill={c} /></g>
);

/** grid of n house icons (mini), returns svg group; hit = indexes burning */
export const MiniTown: React.FC<{x: number; y: number; cols: number; rows: number; gap?: number; s?: number; hit?: number[]; fire?: number; seed?: string; o?: number; flood?: number[]}> = ({x, y, cols, rows, gap = 64, s = 0.16, hit = [], fire = 0, seed = 'mt', o = 1, flood = []}) => {
  const pal = ['#e8d6b8', '#d9c4a0', '#e3c9b4', '#cfd8c4', '#e6d2c0'], roofs = ['#b8574a', '#7a5a8a', '#5a7a9a', '#8a6a3a', '#a04a4a'];
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c; const hx2 = x + c * gap + (r % 2) * gap * 0.5; const hy = y + r * gap * 0.82;
    out.push(<House key={i} x={hx2} y={hy} s={s} c={pal[Math.floor(random(seed + i) * 5)]} roof={roofs[Math.floor(random(seed + 'r' + i) * 5)]} fire={hit.includes(i) ? fire : 0} burnt={hit.includes(i) ? fire * 0.6 : 0} flood={flood.includes(i) ? 0.6 : 0} seed={i} />);
  }
  return <g opacity={o}>{out}</g>;
};

/** ground + sky gradient backdrop (daylight / dusk / night) */
export const SkyGround: React.FC<{top?: string; bot?: string; ground?: string; gy?: number; sun?: [number, number, number]; sunC?: string; children?: React.ReactNode; hills?: string}> = ({top = '#7fb2d9', bot = '#d9e8f0', ground = '#6f9a55', gy = 820, sun, sunC = '#fff1c4', children, hills = '#8ab06a'}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
    <defs><linearGradient id={'sg' + top.slice(1) + gy} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
    <rect width="1920" height="1080" fill={`url(#sg${top.slice(1)}${gy})`} />
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={sun[2] * 3} fill={sunC} opacity={0.18} /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill={sunC} /></>}
    <path d={`M -20 ${gy - 40} Q 300 ${gy - 140} 640 ${gy - 60} T 1300 ${gy - 80} T 1960 ${gy - 50} L 1960 ${gy + 10} L -20 ${gy + 10} Z`} fill={hills} />
    <rect x={-20} y={gy} width={1960} height={1080 - gy + 20} fill={ground} />
    {children}
  </svg>
);

/** big premium number with glow (HTML) */
export const Num: React.FC<{x: number; y: number; text: string; size?: number; color?: string; o?: number; align?: 'left' | 'center' | 'right'; sub?: string}> = ({x, y, text, size = 120, color = T.gold, o = 1, align = 'center', sub}) => (
  <div style={{position: 'absolute', left: align === 'center' ? x - 700 : align === 'right' ? x - 1400 : x, width: 1400, top: y, textAlign: align, opacity: o}}>
    <div style={{fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, letterSpacing: -1, lineHeight: 1, textShadow: `0 0 44px ${color}77, 0 4px 18px rgba(0,0,0,0.8)`}}>{text}</div>
    {sub && <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 5, color, marginTop: 12, textTransform: 'uppercase', textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>{sub}</div>}
  </div>
);

export const pop = (f: number, a: number, d = 12) => ramp(f, a, a + d, easeOut);
export {T, F};
