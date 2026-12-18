// Ice Age kit (doc03 "What Did Ancient Humans Actually Do All Day?"): steppe landscapes with time-of-day palettes,
// fire, hide / mammoth-bone huts, Ice Age animals (also as cave paintings), cave walls, hand stencils, stars,
// forager looks for the generic Person rig and small props. All drawn in code. Reusable for any prehistory doc.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {F, T, ramp, clamp01, easeOut} from './lib';
import type {PersonLook} from './Person';

const INK = '#1b1410';

// ------------------------------------------------------------------ palettes
export type Pal = {top: string; bot: string; far: string; snow: string; mid: string; ground: string; grass: string; sun: string; light: string};
export const PAL: Record<'night' | 'predawn' | 'dawn' | 'day' | 'dusk' | 'golden', Pal> = {
  night: {top: '#03070f', bot: '#101b33', far: '#18233a', snow: '#34435e', mid: '#111a2a', ground: '#0e1520', grass: '#1f2a3a', sun: '#dfe8ff', light: '#7d9bd8'},
  predawn: {top: '#0b1430', bot: '#45375a', far: '#2a2f48', snow: '#6a6d8c', mid: '#24283a', ground: '#25262e', grass: '#3d3e44', sun: '#ffcf9a', light: '#b39ad0'},
  dawn: {top: '#2a4877', bot: '#f0a46a', far: '#57698b', snow: '#ead8d6', mid: '#5f6455', ground: '#74694a', grass: '#9c8c5c', sun: '#fff0c0', light: '#ffc58a'},
  day: {top: '#4c8bcc', bot: '#cfe2ee', far: '#7c96b3', snow: '#f3f7fb', mid: '#869463', ground: '#a29860', grass: '#bfb174', sun: '#fffbe8', light: '#fff1cf'},
  golden: {top: '#5a83b8', bot: '#f6d39a', far: '#8a8fa8', snow: '#fbeee0', mid: '#8f8a58', ground: '#a88c58', grass: '#c9a868', sun: '#fff2c4', light: '#ffd79a'},
  dusk: {top: '#26285a', bot: '#ee874a', far: '#47395c', snow: '#d6a2a0', mid: '#4a3a3c', ground: '#55432f', grass: '#866742', sun: '#ffb070', light: '#ff9a5a'},
};
const hx = (h: string) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mixC = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b); const c = A.map((v, i) => Math.round(v + (B[i] - v) * t)); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };
export const mixPal = (a: Pal, b: Pal, t: number): Pal => { const o = {} as Pal; (Object.keys(a) as (keyof Pal)[]).forEach((k) => { o[k] = mixC(a[k], b[k], clamp01(t)); }); return o; };
export const shadeC = (h: string, k: number) => { const c = hx(h).map((v) => Math.max(0, Math.min(255, Math.round(v * k)))); return `rgb(${c[0]},${c[1]},${c[2]})`; };

export const Svg: React.FC<{children: React.ReactNode; o?: number; style?: React.CSSProperties}> = ({children, o = 1, style}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o, ...style}}>{children}</svg>
);

// ------------------------------------------------------------------ sky / stars
export const Stars: React.FC<{n?: number; seed?: string; o?: number; milky?: number; h?: number}> = ({n = 220, seed = 'st', o = 1, milky = 0, h = 700}) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  return (
    <g opacity={o}>
      {milky > 0 && <g opacity={milky}>
        <ellipse cx={960} cy={h * 0.42} rx={1300} ry={120} transform={`rotate(-24 960 ${h * 0.42})`} fill="rgba(190,200,255,0.10)" style={{filter: 'blur(30px)'}} />
        <ellipse cx={960} cy={h * 0.42} rx={1100} ry={50} transform={`rotate(-24 960 ${h * 0.42})`} fill="rgba(230,220,255,0.12)" style={{filter: 'blur(14px)'}} />
        {Array.from({length: 360}).map((_, i) => { const u = random(seed + 'm' + i) * 2 - 1; const v = (random(seed + 'n' + i) - 0.5) * (random(seed + 'k' + i) * 150);
          const a = -24 * Math.PI / 180; const x = 960 + u * 1300 * Math.cos(a) - v * Math.sin(a); const y = h * 0.42 + u * 1300 * Math.sin(a) + v * Math.cos(a);
          return <circle key={'m' + i} cx={x} cy={y} r={0.6 + random(seed + 'r' + i) * 1.1} fill="#e8ecff" opacity={0.35 + 0.5 * random(seed + 'o' + i)} />; })}
      </g>}
      {Array.from({length: n}).map((_, i) => { const x = random(seed + 'x' + i) * 1920; const y = Math.pow(random(seed + 'y' + i), 1.3) * h; const r = 0.6 + Math.pow(random(seed + 's' + i), 4) * 2.6;
        const tw = 0.55 + 0.45 * Math.sin(f / (8 + 10 * random(seed + 't' + i)) + i);
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={tw * (0.4 + 0.6 * random(seed + 'b' + i))} />; })}
    </g>
  );
};

/** layered steppe landscape (sky, sun/moon, clouds, snowy range, hills, ground, grass). px = parallax pan in px. */
export const Steppe: React.FC<{pal: Pal; px?: number; sun?: [number, number, number]; moon?: [number, number, number]; stars?: number; milky?: number; seed?: string;
  horizon?: number; clouds?: number; grass?: boolean; snowField?: number; children?: React.ReactNode; mist?: number}> = ({pal, px = 0, sun, moon, stars = 0, milky = 0, seed = 'sp', horizon = 640, clouds = 0.6, grass = true, snowField = 0, children, mist = 0.25}) => {
  const f = useCurrentFrame(); const H = horizon; const id = 'st' + seed;
  const far = `M -400 ${H + 10} L -200 ${H - 120} L -60 ${H - 60} L 120 ${H - 190} L 300 ${H - 70} L 470 ${H - 150} L 640 ${H - 40} L 820 ${H - 230} L 1010 ${H - 80} L 1180 ${H - 170} L 1360 ${H - 50} L 1540 ${H - 210} L 1720 ${H - 90} L 1900 ${H - 160} L 2100 ${H - 40} L 2400 ${H - 130} L 2400 ${H + 10} Z`;
  const capPts = [[120, H - 190], [470, H - 150], [820, H - 230], [1180, H - 170], [1540, H - 210], [1900, H - 160], [-200, H - 120], [2400, H - 130]];
  const mid = `M -400 ${H + 40} Q -100 ${H - 40} 250 ${H + 10} T 900 ${H - 10} T 1500 ${H + 20} T 2100 ${H - 20} T 2700 ${H + 10} L 2700 1200 L -400 1200 Z`;
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id={id + 'sky'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.top} /><stop offset="1" stopColor={pal.bot} /></linearGradient>
          <linearGradient id={id + 'gr'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.ground} /><stop offset="1" stopColor={shadeC(pal.ground, 0.62)} /></linearGradient>
          <linearGradient id={id + 'mid'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.mid} /><stop offset="1" stopColor={shadeC(pal.mid, 0.8)} /></linearGradient>
          <radialGradient id={id + 'sun'}><stop offset="0" stopColor={pal.sun} stopOpacity="0.85" /><stop offset="0.25" stopColor={pal.sun} stopOpacity="0.35" /><stop offset="1" stopColor={pal.sun} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1920" height="1080" fill={`url(#${id}sky)`} />
        <Stars seed={seed} o={stars} milky={milky} h={H} />
        {sun && <g><circle cx={sun[0]} cy={sun[1]} r={sun[2] * 5} fill={`url(#${id}sun)`} /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill={pal.sun} /></g>}
        {moon && <g><circle cx={moon[0]} cy={moon[1]} r={moon[2] * 4} fill="rgba(200,215,255,0.10)" /><circle cx={moon[0]} cy={moon[1]} r={moon[2]} fill="#e9eefc" />
          <circle cx={moon[0] - moon[2] * 0.3} cy={moon[1] - moon[2] * 0.2} r={moon[2] * 0.18} fill="#cfd6ea" /><circle cx={moon[0] + moon[2] * 0.25} cy={moon[1] + moon[2] * 0.3} r={moon[2] * 0.12} fill="#cfd6ea" /></g>}
        {clouds > 0 && Array.from({length: 6}).map((_, i) => { const w = 260 + 220 * random(seed + 'cw' + i); const x = ((random(seed + 'cx' + i) * 2600 + f * (0.15 + 0.2 * random(seed + 'cs' + i)) - px * 0.1) % 2600) - 340; const y = 80 + random(seed + 'cy' + i) * (H - 340);
          return <g key={i} opacity={clouds * 0.55} fill={mixC(pal.bot, '#ffffff', 0.35)}><ellipse cx={x} cy={y} rx={w / 2} ry={22} /><ellipse cx={x - w * 0.15} cy={y - 14} rx={w * 0.22} ry={20} /><ellipse cx={x + w * 0.12} cy={y - 10} rx={w * 0.25} ry={18} /></g>; })}
        <g transform={`translate(${-px * 0.15},0)`}>
          <path d={far} fill={pal.far} />
          {capPts.map(([x, y], i) => <path key={i} d={`M ${x - 58} ${y + 52} L ${x} ${y} L ${x + 62} ${y + 56} L ${x + 30} ${y + 44} L ${x + 8} ${y + 58} L ${x - 20} ${y + 42} Z`} fill={pal.snow} opacity={0.9} />)}
          <rect x={-400} y={H - 80} width={3000} height={120} fill={pal.bot} opacity={mist} style={{filter: 'blur(18px)'}} />
        </g>
        <g transform={`translate(${-px * 0.4},0)`}><path d={mid} fill={`url(#${id}mid)`} /></g>
        <g transform={`translate(${-px},0)`}>
          <path d={`M -800 ${H + 90} Q 400 ${H + 50} 1200 ${H + 80} T 3200 ${H + 70} L 3200 1300 L -800 1300 Z`} fill={`url(#${id}gr)`} />
          {snowField > 0 && Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={-300 + i * 420 + 140 * random(seed + 'sf' + i)} cy={H + 140 + 300 * random(seed + 'sy' + i)} rx={160 + 120 * random(seed + 'sr' + i)} ry={22 + 16 * random(seed + 'sq' + i)} fill={pal.snow} opacity={snowField * 0.7} />)}
          {grass && Array.from({length: 70}).map((_, i) => { const gx = -600 + random(seed + 'gx' + i) * 3000; const gy = H + 110 + Math.pow(random(seed + 'gy' + i), 0.8) * (1080 - H); const sc = 0.5 + (gy - H) / (1080 - H) * 1.4;
            const sw = Math.sin(f / 22 + gx / 140) * 6 * sc;
            return <g key={i} stroke={shadeC(pal.grass, 0.85 + 0.3 * random(seed + 'gc' + i))} strokeWidth={2.6 * sc} strokeLinecap="round" fill="none">
              {[-14, -6, 0, 7, 14].map((dx, k) => <path key={k} d={`M ${gx + dx * sc} ${gy} Q ${gx + dx * sc * 1.4 + sw * 0.5} ${gy - 22 * sc} ${gx + dx * sc * 2 + sw} ${gy - (34 + 10 * ((k * 7) % 3)) * sc}`} />)}
            </g>; })}
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ fire
export const Fire: React.FC<{x: number; y: number; s?: number; k?: number; seed?: number; logs?: boolean}> = ({x, y, s = 1, k = 1, seed = 0, logs = true}) => {
  const f = useCurrentFrame() + seed * 31; const id = 'fire' + Math.round(x) + '_' + Math.round(y);
  const fl = (a: number, b: number) => Math.sin(f / a + b) * 0.5 + Math.sin(f / (a * 0.47) + b * 2.3) * 0.3;
  const flame = (w: number, h: number, c: string, ph: number, dx = 0) => {
    const hh = h * k * (1 + 0.12 * fl(3.1, ph)); const tip = 14 * fl(2.3, ph + 1) * k;
    return <path d={`M ${dx - w} 0 Q ${dx - w * 1.05} ${-hh * 0.45} ${dx + tip * 0.4} ${-hh * 0.82} Q ${dx + tip} ${-hh * 0.92} ${dx + tip * 0.8} ${-hh} Q ${dx + w * 0.5 + tip * 0.3} ${-hh * 0.55} ${dx + w} 0 Z`} fill={c} />;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffb347" stopOpacity={0.55 * k} /><stop offset="0.4" stopColor="#ff7a1a" stopOpacity={0.18 * k} /><stop offset="1" stopColor="#ff5a00" stopOpacity="0" /></radialGradient></defs>
      <circle cx={0} cy={-60} r={(420 + 18 * fl(5, 2)) * Math.max(0.4, k)} fill={`url(#${id})`} />
      <ellipse cx={0} cy={6} rx={120} ry={22} fill="rgba(0,0,0,0.35)" />
      {Array.from({length: 9}).map((_, i) => { const a = (i / 9) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 96} cy={Math.sin(a) * 18 + 2} rx={24} ry={14} fill="#5a5450" stroke={INK} strokeWidth={4} />; })}
      {logs && <g stroke={INK} strokeWidth={5}>
        <rect x={-90} y={-22} width={180} height={26} rx={12} fill="#5b3a22" transform="rotate(-14)" />
        <rect x={-90} y={-22} width={180} height={26} rx={12} fill="#6b4428" transform="rotate(16)" />
        <ellipse cx={0} cy={-4} rx={52} ry={12} fill="#ff6a20" opacity={0.9} stroke="none" />
      </g>}
      {k > 0.02 && <>
        {flame(58, 170, '#ff6a1a', 0, -22)}{flame(52, 200, '#ff8a22', 1.7, 20)}{flame(44, 150, '#ffb43a', 3.1, -4)}{flame(26, 100, '#ffe48a', 4.2, 4)}
        {Array.from({length: 10}).map((_, i) => { const life = ((f * (0.9 + 0.3 * random('sp' + i + seed)) + i * 17) % 60) / 60; const sx = (random('sx' + i + seed) - 0.5) * 80 + Math.sin(f / 9 + i) * 20 * life;
          return <circle key={i} cx={sx} cy={-60 - life * 320 * k} r={2.6 * (1 - life)} fill="#ffd27a" opacity={(1 - life) * k} />; })}
      </>}
      {k <= 0.6 && Array.from({length: 6}).map((_, i) => <circle key={'e' + i} cx={-40 + i * 16} cy={-8 + (i % 2) * 6} r={6} fill="#ff5a1a" opacity={0.5 + 0.5 * Math.sin(f / 7 + i * 2)} />)}
    </g>
  );
};

/** warm firelight pool over a scene (HTML overlay, screen blend) */
export const FireGlow: React.FC<{x: number; y: number; r?: number; k?: number}> = ({x, y, r = 700, k = 1}) => {
  const f = useCurrentFrame(); const fl = 1 + 0.06 * Math.sin(f / 3.3) + 0.04 * Math.sin(f / 1.7);
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', background: `radial-gradient(circle ${r * fl}px at ${x}px ${y}px, rgba(255,150,60,${0.42 * k}), rgba(255,110,30,${0.14 * k}) 45%, rgba(0,0,0,0) 75%)`}} />;
};
/** darkness with a hole (night grade); lights = [[x,y,r]] */
export const NightGrade: React.FC<{o?: number; lights?: [number, number, number][]; color?: string}> = ({o = 0.7, lights = [], color = '4,8,20'}) => {
  const f = useCurrentFrame(); const fl = 1 + 0.05 * Math.sin(f / 3.1);
  const g = lights.map(([x, y, r]) => `radial-gradient(circle ${r * fl}px at ${x}px ${y}px, rgba(${color},0) 0%, rgba(${color},0) 35%, rgba(${color},${o}) 100%)`);
  return <AbsoluteFill style={{pointerEvents: 'none', background: g.length ? g.join(',') : `rgba(${color},${o})`, mixBlendMode: 'multiply'}} />;
};

// ------------------------------------------------------------------ shelters
export const Hut: React.FC<{x: number; y: number; s?: number; bones?: boolean; glow?: number; hide?: string; seed?: number; dark?: number}> = ({x, y, s = 1, bones = false, glow = 0, hide: hide0 = '#8b6440', seed = 0, dark = 0}) => {
  const f = useCurrentFrame(); const fl = 0.8 + 0.2 * Math.sin(f / 3 + seed); const hide = dark > 0 ? mixC(hide0, '#0a0c14', dark) : hide0;
  const hd = shadeC(hide, 0.75);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={300} ry={34} fill="rgba(0,0,0,0.32)" />
      {/* poles */}
      <g stroke={INK} strokeWidth={10} strokeLinecap="round">
        <line x1={-40} y1={-430} x2={-10} y2={-330} stroke="#6a4a2c" /><line x1={30} y1={-440} x2={0} y2={-330} stroke="#6a4a2c" /><line x1={-5} y1={-450} x2={0} y2={-330} stroke="#7a5634" />
      </g>
      {bones ? <>
        <path d="M -260 0 Q -250 -230 -40 -350 L 40 -350 Q 250 -230 260 0 Z" fill={hide} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* stacked mammoth jaws / long bones around the base */}
        {Array.from({length: 11}).map((_, i) => { const xx = -250 + i * 50; const yy = -18 - Math.abs(i - 5) * -2;
          return <g key={i}><path d={`M ${xx - 26} ${yy + 16} Q ${xx - 30} ${yy - 40} ${xx} ${yy - 52} Q ${xx + 30} ${yy - 40} ${xx + 26} ${yy + 16} Z`} fill="#e9dcc0" stroke={INK} strokeWidth={6} />
            <path d={`M ${xx - 12} ${yy - 10} Q ${xx} ${yy - 30} ${xx + 12} ${yy - 10}`} fill="none" stroke="#b8a888" strokeWidth={4} /></g>; })}
        {Array.from({length: 7}).map((_, i) => { const xx = -190 + i * 63; const yy = -110 - Math.max(0, 3 - Math.abs(i - 3)) * 22;
          return <rect key={'b' + i} x={xx - 30} y={yy - 18} width={60} height={30} rx={15} fill="#efe4cc" stroke={INK} strokeWidth={6} transform={`rotate(${(i - 3) * 12} ${xx} ${yy})`} />; })}
        {/* tusk arch over the door */}
        <path d="M -95 -20 Q -120 -230 0 -250 Q 120 -230 95 -20" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M -95 -20 Q -120 -230 0 -250 Q 120 -230 95 -20" fill="none" stroke="#f4ead2" strokeWidth={18} strokeLinecap="round" />
      </> : <>
        <path d="M -250 0 L -20 -360 L 20 -360 L 250 0 Z" fill={hide} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M -250 0 L -20 -360 L -60 -360 L -160 0 Z" fill={hd} opacity={0.55} />
        {[-140, -60, 40, 130].map((xx, i) => <path key={i} d={`M ${xx} ${-10 - i % 2 * 6} Q ${xx * 0.6} -170 ${xx * 0.15} -330`} fill="none" stroke={hd} strokeWidth={5} strokeDasharray="14 10" />)}
        {/* fur patches */}
        <path d="M -150 -150 Q -100 -190 -50 -150 Q -100 -120 -150 -150 Z" fill={shadeC(hide, 1.18)} opacity={0.6} />
        <path d="M 60 -90 Q 120 -130 170 -80 Q 110 -60 60 -90 Z" fill={shadeC(hide, 1.18)} opacity={0.6} />
      </>}
      {/* door */}
      <path d="M -70 0 Q -60 -170 0 -200 Q 60 -170 70 0 Z" fill="#1a0f08" stroke={INK} strokeWidth={6} />
      {glow > 0 && <path d="M -62 0 Q -54 -160 0 -188 Q 54 -160 62 0 Z" fill="#ff9a3a" opacity={glow * fl * 0.85} />}
      {glow > 0 && <circle cx={0} cy={-80} r={200} fill="#ff8a2a" opacity={glow * 0.12 * fl} style={{filter: 'blur(30px)'}} />}
    </g>
  );
};

// ------------------------------------------------------------------ animals (side view, facing right, feet at y=0)
export type BeastKind = 'mammoth' | 'reindeer' | 'horse' | 'lion' | 'hyena' | 'wolf' | 'bison' | 'rhino';
const BEAST: Record<BeastKind, {c: string; legs: [number, number, number, number][]; }> = {
  // legs: [x, topY, length, width]
  mammoth: {c: '#6e4a31', legs: [[-95, -150, 150, 48], [-55, -150, 150, 46], [70, -160, 160, 48], [108, -160, 160, 46]]},
  reindeer: {c: '#8b7259', legs: [[-72, -125, 125, 15], [-52, -125, 125, 15], [56, -125, 125, 15], [76, -125, 125, 15]]},
  horse: {c: '#b88b55', legs: [[-78, -125, 125, 19], [-56, -125, 125, 19], [62, -125, 125, 19], [84, -125, 125, 19]]},
  lion: {c: '#c79c63', legs: [[-88, -100, 100, 24], [-64, -100, 100, 24], [66, -104, 104, 25], [90, -104, 104, 25]]},
  hyena: {c: '#9c8560', legs: [[-70, -86, 86, 18], [-52, -86, 86, 18], [52, -118, 118, 19], [70, -118, 118, 19]]},
  wolf: {c: '#8b9097', legs: [[-64, -88, 88, 14], [-48, -88, 88, 14], [50, -92, 92, 14], [66, -92, 92, 14]]},
  bison: {c: '#5b3b26', legs: [[-80, -110, 110, 26], [-56, -110, 110, 26], [70, -118, 118, 28], [94, -118, 118, 28]]},
  rhino: {c: '#6b5642', legs: [[-90, -100, 100, 36], [-58, -100, 100, 36], [74, -100, 100, 38], [106, -100, 100, 38]]},
};
export const Beast: React.FC<{kind: BeastKind; x: number; y: number; s?: number; flip?: boolean; o?: number; walk?: number; run?: boolean; seed?: number;
  paint?: boolean; paintColor?: string; dark?: number; eyes?: boolean; heads?: number; head?: number}> = ({kind, x, y, s = 1, flip = false, o = 1, walk = 0, run = false, seed = 0, paint = false, paintColor = '#2a1a12', dark = 0, eyes = false, heads = 1, head = 0}) => {
  const f = useCurrentFrame() + seed * 23; const B = BEAST[kind];
  const ph = f * walk * (run ? 0.42 : 0.2); const amp = walk > 0 ? (run ? 34 : 20) : 0;
  const bob = walk > 0 ? Math.abs(Math.sin(ph)) * (run ? 10 : 4) : Math.sin(f / 26) * 1.5;
  const col = dark > 0 ? mixC(B.c, '#06080c', dark) : B.c; const sh = shadeC(col, 0.72); const lite = shadeC(col, 1.16);
  const st = paint ? paintColor : INK; const sw = paint ? 9 : 6;
  const fill = paint ? 'rgba(150,62,34,0.5)' : col; const fillSh = paint ? 'none' : sh;
  const leg = ([lx, ty, len, w]: [number, number, number, number], i: number, far: boolean) => {
    const a = Math.sin(ph + (i % 2 === 0 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * amp;
    const kx = Math.sin(a * Math.PI / 180) * len * 0.5;
    return <path key={i + (far ? 'f' : 'n')} d={`M ${lx} ${ty} L ${lx + kx * 0.6} ${ty + len * 0.55} L ${lx + kx} ${ty + len}`} fill="none" stroke={paint ? st : far ? shadeC(col, 0.55) : col} strokeWidth={paint ? w * 0.55 : w} strokeLinecap="round" strokeLinejoin="round" />;
  };
  const legsOut = (far: boolean) => B.legs.filter((_, i) => (i % 2 === 0) === far).map((L, k) => leg(L, B.legs.indexOf(L), far));
  const legsInk = (far: boolean) => !paint && B.legs.filter((_, i) => (i % 2 === 0) === far).map((L) => { const i = B.legs.indexOf(L); const [lx, ty, len, w] = L;
    const a = Math.sin(ph + (i % 2 === 0 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * amp; const kx = Math.sin(a * Math.PI / 180) * len * 0.5;
    return <path key={'i' + i} d={`M ${lx} ${ty} L ${lx + kx * 0.6} ${ty + len * 0.55} L ${lx + kx} ${ty + len}`} fill="none" stroke={INK} strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" />; });
  const eye = (ex: number, ey: number, r = 5) => eyes ? <><circle cx={ex} cy={ey} r={r * 2.4} fill="#ffd36a" opacity={0.35} /><circle cx={ex} cy={ey} r={r * 1.2} fill="#ffe9a0" /></> : <circle cx={ex} cy={ey} r={r} fill={paint ? st : INK} />;
  let body: React.ReactNode = null; let front: React.ReactNode = null; let back: React.ReactNode = null;
  const hb = Math.sin(f / 30) * 3 + (walk > 0 ? Math.sin(ph * 2) * 4 : 0) + head;
  if (kind === 'mammoth') {
    back = <path d="M -150 -230 Q -200 -170 -186 -120" fill="none" stroke={st} strokeWidth={sw + 6} strokeLinecap="round" />;
    body = <>
      <path d="M -165 -150 Q -190 -300 -40 -330 Q 60 -380 140 -320 Q 190 -270 175 -150 Q 120 -120 0 -126 Q -100 -122 -165 -150 Z" fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      {!paint && <path d="M -150 -170 Q -150 -280 -40 -310 Q -120 -250 -110 -150 Z" fill={lite} opacity={0.35} />}
      {!paint && <path d={Array.from({length: 13}).map((_, i) => `${i === 0 ? 'M' : 'L'} ${-160 + i * 27} ${-140 + (i % 2) * 22}`).join(' ')} fill="none" stroke={sh} strokeWidth={10} strokeLinejoin="round" />}
    </>;
    front = <g transform={`rotate(${hb * 0.4} 150 -280)`}>
      <path d="M 120 -340 Q 170 -390 215 -330 Q 240 -280 215 -230 Q 180 -205 140 -230 Z" fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M 205 -250 Q 245 -170 ${222 + Math.sin(f / 20) * 6} -95 Q ${215 + Math.sin(f / 20) * 6} -55 ${238 + Math.sin(f / 20) * 8} -48`} fill="none" stroke={st} strokeWidth={paint ? 14 : 38} strokeLinecap="round" />
      {!paint && <path d={`M 205 -250 Q 245 -170 ${222 + Math.sin(f / 20) * 6} -95 Q ${215 + Math.sin(f / 20) * 6} -55 ${238 + Math.sin(f / 20) * 8} -48`} fill="none" stroke={col} strokeWidth={26} strokeLinecap="round" />}
      <path d="M 190 -215 Q 260 -150 300 -235" fill="none" stroke={paint ? st : INK} strokeWidth={paint ? 8 : 20} strokeLinecap="round" />
      {!paint && <path d="M 190 -215 Q 260 -150 300 -235" fill="none" stroke="#f2e8d2" strokeWidth={11} strokeLinecap="round" />}
      {eye(180, -290, 5)}
    </g>;
  } else if (kind === 'reindeer' || kind === 'horse') {
    const isR = kind === 'reindeer';
    back = <path d={isR ? 'M -100 -170 Q -116 -168 -112 -150' : 'M -100 -175 Q -140 -130 -130 -80'} fill="none" stroke={isR ? '#f0e6d6' : '#3a2a1c'} strokeWidth={isR ? 12 : 16} strokeLinecap="round" />;
    body = <>
      <ellipse cx={0} cy={-158} rx={110} ry={50} fill={fill} stroke={st} strokeWidth={sw} />
      {!paint && <ellipse cx={-10} cy={-140} rx={90} ry={24} fill={isR ? '#e6dccb' : lite} opacity={isR ? 0.65 : 0.3} />}
    </>;
    front = <g transform={`rotate(${hb} 80 -180)`}>
      <path d="M 60 -195 L 110 -265 L 150 -250 L 108 -165 Z" fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      {isR && !paint && <path d="M 70 -170 Q 90 -150 112 -168 Q 100 -200 80 -200 Z" fill="#f0e6d6" />}
      {!isR && <path d="M 62 -200 L 105 -275 L 116 -262 L 74 -190 Z" fill={paint ? st : '#3a2a1c'} />}
      <path d={isR ? 'M 108 -270 Q 150 -280 184 -248 Q 186 -232 170 -230 Q 140 -238 112 -240 Z' : 'M 104 -275 Q 150 -285 196 -238 Q 196 -220 178 -218 Q 140 -230 112 -242 Z'} fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M 112 -272 L 104 -298 L 124 -278 Z" fill={fill} stroke={st} strokeWidth={4} />
      {isR && <g fill="none" stroke={paint ? st : '#5a4632'} strokeWidth={paint ? 6 : 9} strokeLinecap="round">
        <path d="M 120 -280 Q 90 -340 120 -400 Q 140 -430 170 -440" /><path d="M 108 -330 Q 80 -350 70 -380" /><path d="M 120 -398 Q 100 -420 98 -446" /><path d="M 125 -285 Q 150 -300 160 -320" />
        <path d="M 130 -278 Q 120 -320 150 -360 Q 170 -380 196 -384" /><path d="M 152 -360 Q 150 -390 160 -404" />
      </g>}
      {eye(146, -256, 4)}
    </g>;
  } else if (kind === 'lion' || kind === 'hyena' || kind === 'wolf') {
    const isL = kind === 'lion', isH = kind === 'hyena';
    const tailW = Math.sin(f / 14) * 10;
    back = <path d={isL ? `M -118 -140 Q -170 -120 -180 ${-60 + tailW} ` : isH ? 'M -90 -118 Q -120 -90 -118 -60' : `M -84 -110 Q -140 -100 -150 ${-60 + tailW}`} fill="none" stroke={st} strokeWidth={isL ? 12 : 18} strokeLinecap="round" />;
    body = <>
      {isH ? <path d="M -95 -96 Q -100 -140 -40 -142 Q 40 -168 90 -150 Q 110 -120 80 -100 Q 0 -86 -95 -96 Z" fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
        : <ellipse cx={0} cy={isL ? -130 : -118} rx={isL ? 125 : 88} ry={isL ? 44 : 32} fill={fill} stroke={st} strokeWidth={sw} />}
      {isH && !paint && [[-60, -120], [-20, -132], [20, -130], [50, -120], [-40, -108], [10, -112]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill={sh} />)}
      {isL && !paint && <circle cx={-178} cy={-58 + tailW} r={12} fill="#3a2a1c" />}
      {!isH && !isL && !paint && <ellipse cx={-150} cy={-62 + tailW} rx={18} ry={30} fill={col} stroke={INK} strokeWidth={5} />}
    </>;
    const hx0 = isL ? 120 : isH ? 105 : 95, hy0 = isL ? -150 : isH ? -158 : -134;
    front = <g transform={`rotate(${hb * 0.6} ${hx0 - 20} ${hy0})`}>
      <ellipse cx={hx0} cy={hy0} rx={isL ? 44 : 32} ry={isL ? 38 : 28} fill={fill} stroke={st} strokeWidth={sw} />
      <path d={`M ${hx0 + 20} ${hy0 - 14} L ${hx0 + (isL ? 72 : 66)} ${hy0 + 2} L ${hx0 + (isL ? 66 : 60)} ${hy0 + 22} L ${hx0 + 14} ${hy0 + 22} Z`} fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      <circle cx={hx0 + (isL ? 70 : 64)} cy={hy0 + 6} r={7} fill={paint ? st : INK} />
      {isL ? <circle cx={hx0 - 18} cy={hy0 - 34} r={12} fill={fill} stroke={st} strokeWidth={5} />
        : <path d={`M ${hx0 - 22} ${hy0 - 16} L ${hx0 - 12} ${hy0 - (isH ? 50 : 54)} L ${hx0 + 4} ${hy0 - 20} Z`} fill={fill} stroke={st} strokeWidth={5} strokeLinejoin="round" />}
      {eye(hx0 + 14, hy0 - 8, 4)}
    </g>;
  } else {
    const isB = kind === 'bison';
    body = <>
      <path d={isB ? 'M -110 -120 Q -120 -190 -40 -200 Q 30 -270 100 -230 Q 140 -190 120 -110 Q 0 -96 -110 -120 Z' : 'M -150 -110 Q -170 -220 -20 -225 Q 120 -230 150 -150 Q 150 -100 120 -96 Q 0 -86 -150 -110 Z'} fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      {!paint && <path d={isB ? 'M 20 -230 Q 80 -250 110 -200 Q 120 -150 100 -120 Q 60 -170 20 -230 Z' : 'M -140 -150 Q -120 -210 -30 -215 Q -90 -180 -100 -120 Z'} fill={isB ? shadeC(col, 0.7) : lite} opacity={0.5} />}
    </>;
    front = <g transform={`rotate(${hb * 0.4} 130 -150)`}>
      <path d={isB ? 'M 100 -190 Q 150 -200 170 -150 Q 175 -110 140 -100 Q 110 -110 100 -150 Z' : 'M 130 -180 Q 200 -180 230 -130 Q 230 -100 200 -96 Q 150 -96 130 -120 Z'} fill={fill} stroke={st} strokeWidth={sw} strokeLinejoin="round" />
      {isB ? <path d="M 135 -188 Q 150 -225 128 -238" fill="none" stroke={paint ? st : '#e8dcc0'} strokeWidth={8} strokeLinecap="round" />
        : <><path d="M 215 -122 Q 250 -190 222 -220 Q 236 -170 200 -128 Z" fill={paint ? st : '#d8ccb0'} stroke={st} strokeWidth={4} /><path d="M 180 -150 Q 196 -186 182 -196 Q 186 -170 168 -152 Z" fill={paint ? st : '#d8ccb0'} stroke={st} strokeWidth={4} /></>}
      {eye(isB ? 150 : 170, isB ? -160 : -150, 4)}
    </g>;
  }
  const extraHeads = heads > 1 ? Array.from({length: heads - 1}).map((_, i) => <g key={'h' + i} transform={`translate(${-14 * (i + 1)},${-10 * (i + 1)})`} opacity={0.75 - i * 0.2}>{front}</g>) : null;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      {!paint && <ellipse cx={10} cy={4} rx={kind === 'mammoth' ? 210 : 130} ry={18} fill="rgba(0,0,0,0.28)" />}
      <g transform={`translate(0,${-bob})`}>
        {legsInk(true)}{legsOut(true)}
        {back}
        {body}
        {legsInk(false)}{legsOut(false)}
        {extraHeads}
        {front}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ cave
export const CaveWall: React.FC<{light?: [number, number]; seed?: string; children?: React.ReactNode; warm?: number; r?: number}> = ({light = [960, 500], seed = 'cv', children, warm = 1, r = 900}) => {
  const f = useCurrentFrame(); const fl = 1 + 0.05 * Math.sin(f / 3.3) + 0.03 * Math.sin(f / 1.9);
  const id = 'cw' + seed;
  return (
    <AbsoluteFill style={{background: '#1a120c'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="4" seed={7} /><feColorMatrix values="0 0 0 0 0.62  0 0 0 0 0.47  0 0 0 0 0.33  0 0 0 0.9 0" /></filter>
          <filter id={id + 'b'}><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed={3} /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.14  0 0 0 0 0.1  0 0 0 0.35 0" /></filter>
        </defs>
        <rect width="1920" height="1080" fill="#a88560" />
        <rect width="1920" height="1080" filter={`url(#${id})`} />
        <rect width="1920" height="1080" filter={`url(#${id}b)`} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-100 + i * 330} ${random(seed + i) * 1080} q 200 ${-60 + 120 * random(seed + 'q' + i)} 420 ${-30 + 60 * random(seed + 'w' + i)}`} fill="none" stroke="rgba(60,40,25,0.35)" strokeWidth={6 + 8 * random(seed + 'z' + i)} strokeLinecap="round" />)}
        {children}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle ${r * fl}px at ${light[0]}px ${light[1]}px, rgba(255,170,80,${0.22 * warm}) 0%, rgba(20,10,4,0) 40%, rgba(10,5,2,0.88) 100%)`}} />
    </AbsoluteFill>
  );
};
/** a hand stencil (sprayed ochre around a hand) for cave walls (inside an svg) */
export const HandStencil: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string; o?: number; wall?: string; positive?: boolean}> = ({x, y, s = 1, rot = 0, color = '#b0301c', o = 1, wall = '#9a7652', positive = false}) => {
  const hand = 'M -40 60 Q -48 10 -44 -10 L -70 -70 Q -78 -88 -62 -92 Q -50 -94 -42 -76 L -28 -40 L -34 -120 Q -34 -138 -18 -138 Q -4 -138 -4 -120 L 0 -54 L 6 -140 Q 8 -156 22 -154 Q 36 -152 34 -136 L 28 -54 L 40 -122 Q 44 -136 58 -132 Q 70 -128 66 -112 L 52 -40 L 76 -84 Q 84 -96 96 -90 Q 106 -84 98 -70 L 64 -4 Q 56 40 48 60 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      {!positive && <><circle cx={10} cy={-40} r={150} fill={color} opacity={0.5} style={{filter: 'blur(26px)'}} /><circle cx={10} cy={-40} r={110} fill={color} opacity={0.55} style={{filter: 'blur(14px)'}} />
        <path d={hand} fill={wall} /></>}
      {positive && <path d={hand} fill={color} opacity={0.85} />}
    </g>
  );
};

// ------------------------------------------------------------------ people looks
const HIDE = '#8a5a36';
export const LOOK: Record<'neka' | 'oru' | 'tali' | 'sena' | 'hunter1' | 'hunter2' | 'woman2' | 'kid2' | 'man3', PersonLook> = {
  neka: {skin: '#c98e64', hair: 'long', hairColor: '#3a2418', outfit: 'dress', top: '#8e5c36', bottom: '#7a4c2c', shoes: '#4e3420', fur: '#e2cfae', accent: '#c4552e'},
  oru: {skin: '#b97c55', hair: 'short', hairColor: '#2a1a12', beard: true, outfit: 'shirt', top: '#6f4a2c', bottom: '#4f3622', shoes: '#4a3220', fur: '#d8c3a0'},
  tali: {skin: '#c98e64', hair: 'curly', hairColor: '#4a2c1c', outfit: 'dress', top: '#a7703f', bottom: '#93602f', shoes: '#4e3420', fur: '#ead8b8'},
  sena: {skin: '#c08a62', hair: 'bun', hairColor: '#cfcac2', old: true, outfit: 'robe', top: '#7a5a3e', bottom: '#6a4c32', shoes: '#4a3220', fur: '#d6c6a8'},
  hunter1: {skin: '#a86c48', hair: 'long', hairColor: '#1e140e', outfit: 'shirt', top: '#5e432a', bottom: '#43301e', shoes: '#3e2a1a', fur: '#c9b391', mustache: true},
  hunter2: {skin: '#d29a70', hair: 'side', hairColor: '#5a3a22', beard: true, outfit: 'shirt', top: '#7a5634', bottom: '#4a3420', shoes: '#3e2a1a', fur: '#e0cca8'},
  woman2: {skin: '#a8714c', hair: 'bun', hairColor: '#24160e', outfit: 'dress', top: '#9a6a40', bottom: '#83552f', shoes: '#4e3420', fur: '#dcc7a2'},
  kid2: {skin: '#b47a52', hair: 'short', hairColor: '#2a1a12', outfit: 'shirt', top: '#8a6440', bottom: '#5a4028', shoes: '#4e3420', fur: '#e6d4b4'},
  man3: {skin: '#c48c62', hair: 'curly', hairColor: '#2a1a12', outfit: 'shirt', top: HIDE, bottom: '#4f3622', shoes: '#4a3220', fur: '#d8c3a0', beard: true},
};

// ------------------------------------------------------------------ props (Person-unit coordinates; ~1000 units = a person)
export const SpearProp: React.FC<{len?: number}> = ({len = 1100}) => (
  <g>
    <line x1={0} y1={len * 0.45} x2={0} y2={-len * 0.55} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <line x1={0} y1={len * 0.45} x2={0} y2={-len * 0.55} stroke="#8a6238" strokeWidth={14} strokeLinecap="round" />
    <path d={`M -22 ${-len * 0.55 + 10} L 0 ${-len * 0.55 - 110} L 22 ${-len * 0.55 + 10} Z`} fill="#c9c3b6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-16} y={-len * 0.55} width={32} height={40} fill="#5a3a20" stroke={INK} strokeWidth={6} />
  </g>
);
export const BabyProp: React.FC = () => {
  const f = useCurrentFrame(); const z = Math.sin(f / 30) * 4;
  return (
    <g transform={`rotate(${z})`}>
      <ellipse cx={0} cy={10} rx={150} ry={90} fill="#d9c4a0" stroke={INK} strokeWidth={10} />
      <path d="M -150 10 Q -100 -70 0 -60 Q 100 -60 150 20" fill="#e8d8b8" stroke={INK} strokeWidth={8} />
      <circle cx={70} cy={-40} r={64} fill="#c98e64" stroke={INK} strokeWidth={10} />
      <path d="M 50 -50 q 10 -8 20 0 M 86 -52 q 10 -8 20 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={40} cy={-24} r={10} fill="#ee8466" opacity={0.6} />
    </g>
  );
};
export const StickProp: React.FC = () => <g><line x1={0} y1={420} x2={30} y2={-420} stroke={INK} strokeWidth={24} strokeLinecap="round" /><line x1={0} y1={420} x2={30} y2={-420} stroke="#9a7044" strokeWidth={13} strokeLinecap="round" /></g>;
export const BasketProp: React.FC<{fill?: number}> = ({fill = 1}) => (
  <g>
    <path d="M -130 -40 L 130 -40 L 100 110 L -100 110 Z" fill="#b48a52" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[-20, 20, 60].map((yy) => <line key={yy} x1={-120 + (yy + 40) * 0.2} y1={yy} x2={120 - (yy + 40) * 0.2} y2={yy} stroke="#7a5a30" strokeWidth={6} />)}
    {fill > 0 && Array.from({length: Math.round(9 * fill)}).map((_, i) => <circle key={i} cx={-90 + (i % 5) * 45} cy={-50 - Math.floor(i / 5) * 30} r={24} fill={i % 3 === 0 ? '#5a2a5a' : '#b02a3a'} stroke={INK} strokeWidth={5} />)}
  </g>
);
export const TorchProp: React.FC = () => { const f = useCurrentFrame(); const h = 120 + 14 * Math.sin(f / 3);
  return <g><line x1={0} y1={300} x2={0} y2={-160} stroke={INK} strokeWidth={26} strokeLinecap="round" /><line x1={0} y1={300} x2={0} y2={-160} stroke="#7a5634" strokeWidth={14} strokeLinecap="round" />
    <circle cx={0} cy={-220} r={180} fill="#ff9a3a" opacity={0.25} style={{filter: 'blur(30px)'}} />
    <path d={`M -40 -170 Q -50 ${-170 - h * 0.6} ${Math.sin(f / 4) * 10} ${-170 - h} Q 50 ${-170 - h * 0.6} 40 -170 Z`} fill="#ff8a22" /><path d={`M -20 -170 Q -24 ${-170 - h * 0.4} 0 ${-170 - h * 0.7} Q 24 ${-170 - h * 0.4} 20 -170 Z`} fill="#ffe48a" /></g>; };
export const ScraperProp: React.FC = () => <g><path d="M -60 -20 Q 0 -60 60 -20 L 40 30 L -40 30 Z" fill="#c9c3b6" stroke={INK} strokeWidth={8} /></g>;

/** flint core + flakes (plain svg, world px) */
export const Flint: React.FC<{x: number; y: number; s?: number; knock?: number; flakes?: number}> = ({x, y, s = 1, knock = 0, flakes = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M -90 40 Q -110 -40 -40 -80 Q 30 -110 90 -60 Q 120 0 80 50 Q 0 80 -90 40 Z" fill="#5c6670" stroke={INK} strokeWidth={6} />
    <path d="M -60 -40 Q -20 -70 30 -70 Q 0 -30 -20 10 Z" fill="#8a96a2" opacity={0.7} />
    <path d="M 20 -10 Q 50 -40 80 -30 Q 70 10 40 30 Z" fill="#7a8692" opacity={0.6} />
    {Array.from({length: Math.round(flakes)}).map((_, i) => <path key={i} d="M 0 0 L 46 -8 L 56 6 L 4 14 Z" fill="#b9c2ca" stroke={INK} strokeWidth={4} transform={`translate(${130 + i * 40},${40 - (i % 2) * 20}) rotate(${-20 + i * 30})`} />)}
    {knock > 0 && <g opacity={knock}>{Array.from({length: 6}).map((_, i) => { const a = -Math.PI / 2 + (i - 2.5) * 0.35; return <line key={i} x1={Math.cos(a) * 110} y1={Math.sin(a) * 110 - 20} x2={Math.cos(a) * 170} y2={Math.sin(a) * 170 - 20} stroke="#fff3c0" strokeWidth={5} strokeLinecap="round" />; })}</g>}
  </g>
);
export const Needle: React.FC<{x: number; y: number; s?: number; rot?: number; thread?: number}> = ({x, y, s = 1, rot = 0, thread = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {thread > 0 && <path d={`M -150 0 Q ${-300 - 200 * thread} ${60 * thread} ${-380 - 300 * thread} ${-40 * thread}`} fill="none" stroke="#c9a878" strokeWidth={5} strokeLinecap="round" />}
    <path d="M -170 -8 Q -180 0 -170 8 L 160 3 L 200 0 L 160 -3 Z" fill="#eee3c8" stroke={INK} strokeWidth={4} />
    <ellipse cx={-150} cy={0} rx={12} ry={3.5} fill="#2a1e14" />
  </g>
);
export const Flute: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -300 -18 Q -320 0 -300 18 L 300 12 Q 320 0 300 -12 Z" fill="#e6dac0" stroke={INK} strokeWidth={6} />
    <path d="M -300 -18 L 300 -12" stroke="#fff8e8" strokeWidth={4} opacity={0.6} />
    {[-140, -70, 0, 70, 140].map((xx) => <ellipse key={xx} cx={xx} cy={0} rx={11} ry={8} fill="#3a2a1c" />)}
    {[-220, 220].map((xx) => <path key={xx} d={`M ${xx} -14 L ${xx + 14} 14`} stroke="#b8a888" strokeWidth={3} />)}
  </g>
);
export const LionMan: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-150} rx={160} ry={260} fill="#ffd9a0" opacity={glow * 0.25} style={{filter: 'blur(40px)'}} />}
    <path d="M -40 0 L -46 -120 Q -70 -150 -72 -230 Q -74 -270 -56 -280 L -50 -300 Q -60 -340 -40 -360 Q 0 -390 40 -360 Q 60 -340 50 -300 L 56 -280 Q 74 -270 72 -230 Q 70 -150 46 -120 L 40 0 L 10 0 L 4 -110 L -4 -110 L -10 0 Z" fill="#e8dcc2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -44 -372 L -54 -404 L -28 -384 Z M 44 -372 L 54 -404 L 28 -384 Z" fill="#e8dcc2" stroke={INK} strokeWidth={6} />
    <path d="M -20 -344 L -8 -344 M 8 -344 L 20 -344" stroke={INK} strokeWidth={5} />
    <path d="M -14 -318 Q 0 -306 14 -318" fill="none" stroke={INK} strokeWidth={4} />
    {[-200, -180, -160].map((yy) => <line key={yy} x1={-64} y1={yy} x2={-50} y2={yy - 4} stroke="#9a8a6a" strokeWidth={4} />)}
    <path d="M -30 -250 Q 0 -230 30 -250" fill="none" stroke="#b8a888" strokeWidth={3} />
  </g>
);
/** woven bead strand (svg) */
export const Beads: React.FC<{x: number; y: number; w: number; n?: number; p?: number; color?: string; sag?: number}> = ({x, y, w, n = 24, p = 1, color = '#efe4c8', sag = 60}) => (
  <g>{Array.from({length: n}).map((_, i) => { if (i / n > p) return null; const t = i / (n - 1); const bx = x + t * w; const by = y + Math.sin(t * Math.PI) * sag;
    return <ellipse key={i} cx={bx} cy={by} rx={10} ry={8} fill={color} stroke={INK} strokeWidth={3} />; })}</g>
);
export const Footprint: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number; color?: string}> = ({x, y, s = 1, rot = 0, o = 1, color = 'rgba(40,24,14,0.7)'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o} fill={color}>
    <ellipse cx={0} cy={0} rx={18} ry={34} /><ellipse cx={0} cy={44} rx={14} ry={16} />
    {[-14, -5, 4, 12, 19].map((dx, i) => <circle key={i} cx={dx} cy={-40 + Math.abs(i - 1) * 3} r={i === 0 ? 7 : 5} />)}
  </g>
);


// ------------------------------------------------------------------ extra props (world px, inside an svg)
export const Tree: React.FC<{x: number; y: number; s?: number; c?: string; bare?: boolean; seed?: number}> = ({x, y, s = 1, c = '#4e6a3a', bare = false, seed = 0}) => {
  const f = useCurrentFrame(); const sw = Math.sin(f / 40 + seed) * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={120} ry={18} fill="rgba(0,0,0,0.25)" />
      <path d="M -22 0 Q -14 -150 -8 -260 L 8 -260 Q 16 -150 24 0 Z" fill="#5a3e26" stroke={INK} strokeWidth={6} />
      <path d="M -4 -170 Q -60 -220 -90 -250 M 4 -200 Q 60 -240 84 -280" stroke="#5a3e26" strokeWidth={14} strokeLinecap="round" fill="none" />
      {!bare && <g transform={`rotate(${sw} 0 -260)`} fill={c} stroke={INK} strokeWidth={6}>
        <circle cx={-70} cy={-280} r={80} /><circle cx={60} cy={-300} r={86} /><circle cx={0} cy={-360} r={96} /><circle cx={-10} cy={-250} r={70} />
        <circle cx={-30} cy={-380} r={30} fill={shadeC(c, 1.25)} stroke="none" opacity={0.6} />
      </g>}
    </g>
  );
};
export const Bird: React.FC<{x: number; y: number; s?: number; flip?: boolean; c?: string}> = ({x, y, s = 1, flip = false, c = '#8a7a5a'}) => {
  const f = useCurrentFrame(); const w = Math.sin(f / 2.2) * 26;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <ellipse cx={0} cy={0} rx={28} ry={16} fill={c} stroke={INK} strokeWidth={4} />
      <circle cx={26} cy={-8} r={12} fill={c} stroke={INK} strokeWidth={4} /><path d="M 36 -10 L 50 -6 L 36 -2 Z" fill="#e0b050" stroke={INK} strokeWidth={3} />
      <circle cx={29} cy={-11} r={2.5} fill={INK} />
      <path d={`M -4 -4 Q -10 ${-30 - w} -34 ${-24 - w}`} fill={shadeC(c, 0.8)} stroke={INK} strokeWidth={4} />
      <path d="M -26 0 L -46 -6 L -44 8 Z" fill={c} stroke={INK} strokeWidth={3} />
    </g>
  );
};
export const Hive: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={48} ry={60} fill="#c7963a" stroke={INK} strokeWidth={5} />
      {[-30, -10, 10, 30].map((yy) => <path key={yy} d={`M -42 ${yy} Q 0 ${yy + 10} 42 ${yy}`} fill="none" stroke="#8a6420" strokeWidth={4} />)}
      {open > 0 && <path d="M -20 20 Q 0 50 20 20 L 14 80 Q 0 90 -14 80 Z" fill="#f2b630" opacity={open} />}
      {Array.from({length: 6}).map((_, i) => <circle key={i} cx={Math.cos(f / 6 + i) * (60 + i * 8)} cy={Math.sin(f / 5 + i * 2) * 40} r={4} fill="#2a1e0c" />)}
    </g>
  );
};
export const Meat: React.FC<{x: number; y: number; s?: number; rot?: number; cooked?: number}> = ({x, y, s = 1, rot = 0, cooked = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -80 -30 Q -100 30 -40 50 Q 40 70 80 20 Q 100 -40 40 -50 Q -40 -70 -80 -30 Z" fill={mixC('#c0485a', '#7a3a1e', cooked)} stroke={INK} strokeWidth={6} />
    <path d="M -50 -10 Q 0 -30 50 -10" fill="none" stroke={mixC('#f0a0a0', '#b0683a', cooked)} strokeWidth={8} strokeLinecap="round" />
    <rect x={70} y={-12} width={70} height={22} rx={11} fill="#efe4cc" stroke={INK} strokeWidth={5} /><circle cx={142} cy={-10} r={14} fill="#efe4cc" stroke={INK} strokeWidth={5} /><circle cx={142} cy={10} r={14} fill="#efe4cc" stroke={INK} strokeWidth={5} />
  </g>
);
export const Berries: React.FC<{x: number; y: number; s?: number; n?: number; c?: string}> = ({x, y, s = 1, n = 9, c = '#8a1f3a'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>{Array.from({length: n}).map((_, i) => <g key={i}><circle cx={(i % 4) * 26 - 40 + (Math.floor(i / 4) % 2) * 13} cy={-Math.floor(i / 4) * 22} r={14} fill={c} stroke={INK} strokeWidth={4} /><circle cx={(i % 4) * 26 - 44 + (Math.floor(i / 4) % 2) * 13} cy={-Math.floor(i / 4) * 22 - 4} r={4} fill="#fff" opacity={0.5} /></g>)}</g>
);
/** leg bone split open lengthwise to show marrow (k = split amount) */
export const MarrowBone: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <g transform={`translate(0,${-k * 30}) rotate(${-k * 6})`}>
      <path d="M -200 -10 Q -230 -50 -190 -60 Q -170 -40 -150 -30 L 150 -30 Q 170 -40 190 -60 Q 230 -50 200 -10 Z" fill="#efe4cc" stroke={INK} strokeWidth={6} />
    </g>
    <g transform={`translate(0,${k * 30}) rotate(${k * 6})`}>
      <path d="M -200 10 Q -230 50 -190 60 Q -170 40 -150 30 L 150 30 Q 170 40 190 60 Q 230 50 200 10 Z" fill="#e6d8bc" stroke={INK} strokeWidth={6} />
    </g>
    <rect x={-140} y={-14 * Math.max(0.15, k)} width={280} height={28 * Math.max(0.15, k)} rx={10} fill="#f2c060" opacity={k} />
  </g>
);
/** dark cave mouth in a cliff (world px, inside svg) */
export const CaveMouth: React.FC<{x: number; y: number; s?: number; eyes?: number; light?: number}> = ({x, y, s = 1, eyes = 0, light = 0}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -700 40 L -640 -320 Q -500 -520 -200 -560 Q 150 -600 420 -500 Q 660 -380 720 40 Z" fill="#7a6a58" stroke={INK} strokeWidth={8} />
      <path d="M -640 -320 Q -500 -520 -200 -560 Q -300 -420 -560 -300 Z" fill="#94836e" opacity={0.6} />
      {[[-480, -200], [300, -360], [520, -120], [-200, -460]].map(([a, b], i) => <path key={i} d={`M ${a} ${b} l 60 20 l 40 -10`} stroke="#5a4c3e" strokeWidth={6} fill="none" />)}
      <path d="M -330 40 Q -320 -300 0 -330 Q 320 -300 330 40 Z" fill="#07050a" stroke={INK} strokeWidth={8} />
      {light > 0 && <path d="M -330 40 Q -320 -300 0 -330 Q 320 -300 330 40 Z" fill="#ffb060" opacity={light * 0.25} />}
      {eyes > 0 && [[-120, -120], [90, -60], [-20, -200]].map(([a, b], i) => <g key={i} opacity={eyes * (0.6 + 0.4 * Math.sin(f / 8 + i * 2))}><circle cx={a} cy={b} r={7} fill="#ffd060" /><circle cx={a + 30} cy={b} r={7} fill="#ffd060" /></g>)}
    </g>
  );
};
/** fur blanket over a lying shape (world px) */
export const Blanket: React.FC<{x: number; y: number; w: number; h?: number; c?: string}> = ({x, y, w, h = 90, c = '#8a6440'}) => {
  const f = useCurrentFrame(); const br = Math.sin(f / 26) * 3;
  return <g><path d={`M ${x} ${y} Q ${x + 10} ${y - h - br} ${x + w * 0.5} ${y - h - br} Q ${x + w - 10} ${y - h - br} ${x + w} ${y} Z`} fill={c} stroke={INK} strokeWidth={6} />
    <path d={`M ${x + 20} ${y - h * 0.55} Q ${x + w * 0.5} ${y - h * 0.8} ${x + w - 20} ${y - h * 0.55}`} fill="none" stroke={shadeC(c, 1.25)} strokeWidth={8} strokeDasharray="10 14" opacity={0.6} /></g>;
};

// ------------------------------------------------------------------ overlays
/** persistent "evidence-based reconstruction" tag (top-right) */
export const ReconTag: React.FC<{o?: number}> = ({o = 1}) => (
  <div style={{position: 'absolute', right: 64, top: 52, opacity: 0.72 * o, fontFamily: F.head, fontWeight: 800, fontSize: 15, letterSpacing: 4, color: '#f3e4c4', textTransform: 'uppercase',
    padding: '8px 14px', border: '1.5px solid rgba(243,228,196,0.5)', borderRadius: 6, background: 'rgba(20,12,6,0.35)'}}>Evidence-based reconstruction</div>
);
/** animated dashed walking trail (svg) */
export const Trail: React.FC<{d: string; p: number; color?: string; w?: number}> = ({d, p, color = '#f2b84b', w = 5}) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeDasharray="14 12" pathLength={1000} strokeDashoffset={0} style={{strokeDasharray: `${p * 1000} 1000`}} strokeLinecap="round" />
);
export const Ember: React.FC<{n?: number; seed?: string; o?: number; area?: [number, number, number, number]}> = ({n = 30, seed = 'em', o = 1, area = [0, 400, 1920, 1080]}) => {
  const f = useCurrentFrame();
  return <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
    {Array.from({length: n}).map((_, i) => { const sp = 0.6 + random(seed + 's' + i) * 1.2; const life = ((f * sp * 0.6 + random(seed + i) * 400) % 400) / 400;
      const x = area[0] + random(seed + 'x' + i) * (area[2] - area[0]) + Math.sin(f / 20 + i) * 30; const y = area[3] - life * (area[3] - area[1]);
      return <circle key={i} cx={x} cy={y} r={1.6 + random(seed + 'r' + i) * 2.4} fill="#ffc06a" opacity={Math.sin(life * Math.PI) * 0.8} />; })}
  </svg>;
};
export {easeOut, ramp, T, F};
