// Deep-sea documentary kit (doc02 giant squid): ocean by depth, marine snow, bioluminescence, sonar,
// a fully procedural giant squid rig (8 arms + 2 tentacles + clubs + suckers + fins + huge eye),
// sperm whale, colossal squid, diver, submersible, scale figures. Everything drawn in code.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, clamp01, easeOut} from './lib';

// ------------------------------------------------------------------ colours
export const SEA = {
  squid: ['#c2503f', '#8e2c2a', '#5a1719'] as const,
  squidSpot: '#6d1d1f', rim: '#7fe3ff', glow: '#5ff0ff', bio: '#4fd7ff', bio2: '#7a8cff', whale: ['#56606c', '#363e48', '#1d232b'] as const,
  sand: '#e9d7b5', bone: '#efe6d2',
};
/** water colour for a depth in metres */
export const depthColor = (m: number): [number, number, number] => {
  const S: [number, [number, number, number]][] = [[0, [40, 170, 220]], [60, [16, 120, 180]], [200, [10, 58, 110]], [500, [6, 26, 58]], [1000, [3, 10, 26]], [2500, [1, 4, 10]]];
  for (let i = 1; i < S.length; i++) if (m <= S[i][0]) { const [a, ca] = S[i - 1]; const [b, cb] = S[i]; const t = (m - a) / (b - a); return [0, 1, 2].map((k) => Math.round(ca[k] + (cb[k] - ca[k]) * t)) as [number, number, number]; }
  return S[S.length - 1][1];
};
const rgb = (c: [number, number, number], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ------------------------------------------------------------------ backgrounds
/** water column at a depth (m): gradient, optional god rays near the surface, haze */
export const Ocean: React.FC<{depth: number; rays?: number; tint?: string; glow?: [number, number]; glowColor?: string}> = ({depth, rays, tint, glow = [960, 380], glowColor}) => {
  const f = useCurrentFrame(); const top = depthColor(Math.max(0, depth - 120)); const bot = depthColor(depth + 250); const mid = depthColor(depth);
  const r = rays ?? clamp01(1 - depth / 260);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${rgb(top)} 0%, ${rgb(mid)} 50%, ${rgb(bot)} 100%)`}}>
      {glowColor && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 50% 45% at ${glow[0] / 19.2}% ${glow[1] / 10.8}%, ${glowColor}, transparent 70%)`}} />}
      {r > 0.01 && (
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: r}}>
          <defs><linearGradient id="rayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(200,245,255,0.38)" /><stop offset="1" stopColor="rgba(200,245,255,0)" /></linearGradient></defs>
          {Array.from({length: 9}).map((_, i) => {
            const x = 120 + i * 220 + Math.sin(f / 70 + i * 1.7) * 60; const w = 60 + 50 * random('ray' + i); const sk = 180 + 80 * Math.sin(f / 90 + i);
            return <polygon key={i} points={`${x},-10 ${x + w},-10 ${x + w + sk},1090 ${x + sk - w * 2},1090`} fill="url(#rayG)" opacity={0.35 + 0.35 * Math.sin(f / 40 + i * 2.1) ** 2} />;
          })}
        </svg>
      )}
      {tint && <div style={{position: 'absolute', inset: 0, background: tint}} />}
    </AbsoluteFill>
  );
};

/** drifting marine snow (dead plankton flakes falling slowly) */
export const MarineSnow: React.FC<{n?: number; seed?: string; speed?: number; o?: number; light?: [number, number, number]}> = ({n = 90, seed = 'sn', speed = 1, o = 1, light}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: o}}>
      {Array.from({length: n}).map((_, i) => {
        const z = 0.25 + random(seed + 'z' + i) ** 2 * 1.4;
        const x = (random(seed + 'x' + i) * 2000 + Math.sin(f / (60 + i % 13 * 7) + i) * 26 * z - f * 0.15 * z * speed + 4000) % 2000 - 40;
        const y = (random(seed + 'y' + i) * 1160 + f * 0.55 * z * speed) % 1160 - 40;
        let a = 0.16 + 0.32 * z; if (light) { const d = Math.hypot(x - light[0], y - light[1]); a *= 0.25 + 2.2 * clamp01(1 - d / light[2]); }
        return <ellipse key={i} cx={x} cy={y} rx={1.2 * z + 0.4} ry={0.9 * z + 0.4} fill={`rgba(225,240,255,${Math.min(0.9, a)})`} />;
      })}
    </svg>
  );
};

/** bioluminescent sparks that flash on and off */
export const Bio: React.FC<{n?: number; seed?: string; o?: number; color?: string; area?: [number, number, number, number]; rate?: number}> = ({n = 26, seed = 'bio', o = 1, color = SEA.bio, area = [0, 0, 1920, 1080], rate = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: o}}>
      <defs><radialGradient id={'bioG' + seed}><stop offset="0" stopColor={color} stopOpacity={1} /><stop offset="0.35" stopColor={color} stopOpacity={0.45} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      {Array.from({length: n}).map((_, i) => {
        const per = Math.round((90 + random(seed + 'p' + i) * 150) / rate); const ph = Math.floor(random(seed + 'o' + i) * per); const k = Math.floor((f + ph) / per); const t = ((f + ph) % per) / per;
        const x = area[0] + random(seed + 'x' + i + '_' + k) * area[2]; const y = area[1] + random(seed + 'y' + i + '_' + k) * area[3];
        const a = t < 0.12 ? t / 0.12 : Math.max(0, 1 - (t - 0.12) / 0.45); if (a <= 0) return null; const r = 5 + random(seed + 'r' + i) * 12;
        return <circle key={i} cx={x} cy={y + t * -10} r={r * (0.7 + a * 0.5)} fill={`url(#bioG${seed})`} opacity={a} />;
      })}
    </svg>
  );
};

/** a glowing outline that forms around a big moving shape (the "burglar alarm" of plankton) */
export const GlowCloud: React.FC<{cx: number; cy: number; rx: number; ry: number; o: number; seed?: string; n?: number; color?: string}> = ({cx, cy, rx, ry, o, seed = 'gc', n = 120, color = SEA.bio}) => {
  const f = useCurrentFrame(); if (o <= 0) return null;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: o}}>
      <defs><filter id={'gcb' + seed} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter></defs>
      <g filter={`url(#gcb${seed})`}>
        {Array.from({length: n}).map((_, i) => {
          const a = random(seed + i) * Math.PI * 2; const rr = 0.82 + random(seed + 'r' + i) * 0.35; const tw = 0.5 + 0.5 * Math.sin(f / (5 + i % 7) + i);
          return <circle key={i} cx={cx + Math.cos(a) * rx * rr} cy={cy + Math.sin(a) * ry * rr} r={2 + random(seed + 's' + i) * 4} fill={color} opacity={0.35 + 0.65 * tw} />;
        })}
      </g>
    </svg>
  );
};

/** expanding sonar arcs (sperm-whale clicks) */
export const Sonar: React.FC<{x: number; y: number; dir?: number; every?: number; from?: number; to?: number; color?: string; spread?: number; reach?: number; o?: number}> = ({x, y, dir = 180, every = 14, from = 0, to = 1e9, color = '#b9f1ff', spread = 50, reach = 900, o = 1}) => {
  const f = useCurrentFrame(); const out: React.ReactNode[] = [];
  for (let k = Math.max(from, Math.floor((f - 70) / every) * every); k <= Math.min(f, to); k += every) {
    if (k < from) continue; const p = (f - k) / 70; if (p < 0 || p > 1) continue; const r = 30 + p * reach; const a0 = (dir - spread) * Math.PI / 180, a1 = (dir + spread) * Math.PI / 180;
    out.push(<path key={k} d={`M ${x + Math.cos(a0) * r} ${y + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${x + Math.cos(a1) * r} ${y + Math.sin(a1) * r}`} fill="none" stroke={color} strokeWidth={4 - p * 3} opacity={(1 - p) * 0.8 * o} strokeLinecap="round" />);
  }
  return <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>{out}</svg>;
};

/** depth gauge on the right edge */
export const DepthGauge: React.FC<{m: number; o?: number; max?: number; x?: number}> = ({m, o = 1, max = 1200, x = 1790}) => {
  const y0 = 170, y1 = 900; const yy = y0 + (y1 - y0) * clamp01(m / max);
  const ticks = [0, 200, 400, 600, 800, 1000, 1200].filter((t) => t <= max);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <line x1={x} y1={y0} x2={x} y2={y1} stroke="rgba(190,230,255,0.35)" strokeWidth={2} />
        {ticks.map((t) => { const ty = y0 + (y1 - y0) * t / max; return <g key={t}><line x1={x - 10} y1={ty} x2={x + 10} y2={ty} stroke="rgba(190,230,255,0.5)" strokeWidth={2} />
          <text x={x + 20} y={ty + 7} fill="rgba(200,230,255,0.6)" fontFamily={F.mono} fontSize={17}>{t}</text></g>; })}
        <polygon points={`${x - 30},${yy - 11} ${x - 10},${yy} ${x - 30},${yy + 11}`} fill={T.gold} />
      </svg>
      <div style={{position: 'absolute', left: x - 210, top: yy - 22, width: 170, textAlign: 'right', fontFamily: F.mono, fontWeight: 500, fontSize: 30, color: T.text, textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>{Math.round(m).toLocaleString('en-US')} m</div>
    </div>
  );
};

/** torch / camera light cone (screen blend) */
export const Beam: React.FC<{x: number; y: number; ang: number; len?: number; spread?: number; o?: number; color?: string}> = ({x, y, ang, len = 900, spread = 18, o = 1, color = '220,240,255'}) => {
  const a0 = (ang - spread) * Math.PI / 180, a1 = (ang + spread) * Math.PI / 180; const id = 'bm' + Math.round(x) + '_' + Math.round(y);
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen', opacity: o}}>
      <defs><radialGradient id={id} cx={x} cy={y} r={len} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={`rgba(${color},0.55)`} /><stop offset="0.6" stopColor={`rgba(${color},0.12)`} /><stop offset="1" stopColor={`rgba(${color},0)`} /></radialGradient></defs>
      <polygon points={`${x},${y} ${x + Math.cos(a0) * len},${y + Math.sin(a0) * len} ${x + Math.cos(a1) * len},${y + Math.sin(a1) * len}`} fill={`url(#${id})`} />
    </svg>
  );
};

// ------------------------------------------------------------------ squid rig
type Pt = [number, number];
/** tapered limb: returns outline path + centreline points */
export const limb = (bx: number, by: number, ang: number, len: number, w0: number, curl: number, amp: number, ph: number, segs = 26, club = 0, w1 = 0.6) => {
  const pts: Pt[] = []; let x = bx, y = by, a = ang * Math.PI / 180; const step = len / segs;
  for (let i = 0; i <= segs; i++) {
    pts.push([x, y]); const t = i / segs;
    a += (curl * Math.PI / 180) / segs + Math.sin(ph - t * 5.5) * amp * 0.012 * (0.3 + t);
    x += Math.cos(a) * step; y += Math.sin(a) * step;
  }
  const wd = (t: number) => { let w = w0 * Math.pow(1 - t, 0.75) + w1; if (club > 0 && t > 0.78) w += w0 * club * Math.sin(clamp01((t - 0.78) / 0.22) * Math.PI) * 0.9; return w; };
  const L: Pt[] = [], R: Pt[] = [];
  pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)]; const dx = q[0] - o[0], dy = q[1] - o[1]; const n = Math.hypot(dx, dy) || 1; const w = wd(i / segs);
    L.push([p[0] - dy / n * w, p[1] + dx / n * w]); R.push([p[0] + dy / n * w, p[1] - dx / n * w]); });
  const d = 'M ' + L.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ') + ' L ' + R.reverse().map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L ') + ' Z';
  return {d, pts, L, wd};
};

export type SquidProps = {
  x: number; y: number; s?: number; rot?: number; flip?: boolean; o?: number;
  /** 0 = arms bundled forward (cruising) … 1 = arms flared open (attack) */ spread?: number;
  /** 0 = tentacles relaxed … 1 = shot straight out */ reach?: number; reachLen?: number;
  /** pupil size 0..1, eye glow 0..1 */ pupil?: number; eyeGlow?: number;
  /** animation speed multiplier and phase */ speed?: number; seed?: number; rim?: number; dark?: number; suckers?: boolean; colossal?: boolean; ghost?: number;
};
/** procedural giant squid. Local frame: head at 0, mantle extends to +x (≈ 430 units), arms to −x. Faces left unless flip. */
export const Squid: React.FC<SquidProps> = ({x, y, s = 1, rot = 0, flip = false, o = 1, spread = 0.25, reach = 0, reachLen = 900, pupil = 0.55, eyeGlow = 0, speed = 1, seed = 1, rim = 0.8, dark = 0, suckers = false, colossal = false, ghost = 0}) => {
  const f = useCurrentFrame() * speed + seed * 97; const id = 'sq' + seed;
  const C = SEA.squid; const ML = colossal ? 360 : 420; const MW = colossal ? 92 : 64;
  const fin = Math.sin(f / 9) * 0.22;
  // mantle outline
  const mantle = colossal
    ? `M 0 -64 C 60 -102 200 -110 300 -78 C 340 -60 362 -24 366 0 C 362 24 340 60 300 78 C 200 110 60 102 0 64 Z`
    : `M 0 -${MW} C 80 -${MW + 10} 240 -52 360 -26 C 400 -14 424 -6 430 0 C 424 6 400 14 360 26 C 240 52 80 ${MW + 10} 0 ${MW} Z`;
  const finD = (sgn: number) => { const k = 1 + fin * sgn; return colossal ? `M 250 0 C 270 ${-sgn * 120 * k} 340 ${-sgn * 150 * k} 372 ${-sgn * 10} Z` : `M 300 0 C 330 ${-sgn * 92 * k} 410 ${-sgn * 104 * k} 440 ${-sgn * 6} Z`; };
  // arms: 8, fanned
  const arms = Array.from({length: 8}).map((_, i) => {
    const k = (i - 3.5) / 3.5; const base = 180 + k * (14 + spread * 46); const len = (colossal ? 250 : 360) * (0.82 + 0.18 * (1 - Math.abs(k))) * (1 - spread * 0.08);
    const curl = -k * (10 + spread * 70) + Math.sin(f / 23 + i) * 10; const amp = 6 + spread * 4;
    return {i, k, ...limb(-86, k * 30, base, len, colossal ? 22 : 19, curl, amp, f / 11 + i * 0.9, 24, 0, 0.8), back: i % 2 === 0};
  });
  // tentacles
  const tents = [-1, 1].map((sg) => {
    const rl = reach > 0 ? 1 : 0; const len = (reachLen * (0.55 + 0.45 * reach)) * (colossal ? 0.55 : 1);
    const ang = 180 + sg * (6 - reach * 4) + Math.sin(f / 30 + sg) * 3 * (1 - reach); const curl = sg * (40 * (1 - reach)) + Math.sin(f / 19 + sg * 2) * 16 * (1 - reach);
    return limb(-86, sg * 6, ang, len, colossal ? 8 : 6, curl, 7 * (1 - reach * 0.8) + rl, f / 14 + sg * 1.7, 40, colossal ? 1.6 : 1.9, 0.6);
  });
  const ex = -42, ey = -6, er = colossal ? 40 : 34;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <defs>
        <linearGradient id={id + 'b'} x1="0" y1="-1" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stopColor={C[0]} /><stop offset="0.55" stopColor={C[1]} /><stop offset="1" stopColor={C[2]} /></linearGradient>
        <linearGradient id={id + 'a'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C[2]} /><stop offset="1" stopColor={C[1]} /></linearGradient>
        <radialGradient id={id + 'e'}><stop offset="0" stopColor="#050608" /><stop offset="0.62" stopColor="#0b0f14" /><stop offset="0.8" stopColor="#6f7f8c" /><stop offset="0.92" stopColor="#c9d6de" /><stop offset="1" stopColor="#2a1416" /></radialGradient>
        <radialGradient id={id + 'g'}><stop offset="0" stopColor={SEA.glow} stopOpacity={0.9} /><stop offset="1" stopColor={SEA.glow} stopOpacity={0} /></radialGradient>
      </defs>
      {ghost > 0 && <g opacity={ghost}><ellipse cx={150} cy={0} rx={700} ry={260} fill={`url(#${id}g)`} /></g>}
      {/* back arms + tentacles */}
      {tents.map((t, k) => <path key={'t' + k} d={t.d} fill={`url(#${id}a)`} stroke="rgba(0,0,0,0.35)" strokeWidth={1.2} />)}
      {tents.map((t, k) => suckers || colossal ? <g key={'ts' + k}>{t.pts.slice(31, 40).map((p, j) => colossal
        ? <path key={j} d={`M ${p[0] - 4} ${p[1] - 2} Q ${p[0]} ${p[1] - 12} ${p[0] + 5} ${p[1] - 6}`} stroke={SEA.bone} strokeWidth={2.4} fill="none" />
        : <circle key={j} cx={p[0]} cy={p[1]} r={3.2 + (j % 3)} fill="#f0c7b3" stroke="#5a1719" strokeWidth={1} />)}</g> : null)}
      {arms.filter((a) => a.back).map((a) => <path key={'ab' + a.i} d={a.d} fill={C[2]} stroke="rgba(0,0,0,0.3)" strokeWidth={1} />)}
      {/* fins */}
      <path d={finD(1)} fill={C[1]} stroke="rgba(0,0,0,0.3)" strokeWidth={1.2} />
      <path d={finD(-1)} fill={C[2]} stroke="rgba(0,0,0,0.3)" strokeWidth={1.2} />
      {/* mantle */}
      <path d={mantle} fill={`url(#${id}b)`} stroke="rgba(20,0,0,0.45)" strokeWidth={1.5} />
      {Array.from({length: 26}).map((_, i) => { const px = 20 + random('sp' + i) * (ML - 70); const py = (random('spy' + i) - 0.5) * MW * 1.4 * (1 - px / ML * 0.7);
        return <ellipse key={i} cx={px} cy={py} rx={3 + random('sr' + i) * 5} ry={2 + random('sr' + i) * 3} fill={SEA.squidSpot} opacity={0.55} />; })}
      <path d={`M 10 -${MW - 8} C 120 -${MW + 2} 260 -46 400 -12`} fill="none" stroke={SEA.rim} strokeWidth={3} opacity={0.5 * rim} strokeLinecap="round" />
      {/* head */}
      <path d={`M -96 -34 C -96 -58 -60 -${MW - 4} 6 -${MW - 2} L 6 ${MW - 2} C -60 ${MW - 4} -96 58 -96 34 Z`} fill={C[1]} stroke="rgba(20,0,0,0.45)" strokeWidth={1.5} />
      {/* front arms */}
      {arms.filter((a) => !a.back).map((a) => <g key={'af' + a.i}><path d={a.d} fill={`url(#${id}a)`} stroke="rgba(0,0,0,0.3)" strokeWidth={1} />
        {suckers && a.pts.slice(3, 22).map((p, j) => j % 2 === 0 ? <circle key={j} cx={p[0]} cy={p[1] + 3} r={2.2 * (1 - j / 26)} fill="#f0c7b3" opacity={0.9} /> : null)}</g>)}
      {/* eye */}
      {eyeGlow > 0 && <circle cx={ex} cy={ey} r={er * 3} fill={`url(#${id}g)`} opacity={eyeGlow * 0.7} />}
      <circle cx={ex} cy={ey} r={er + 5} fill={C[2]} />
      <circle cx={ex} cy={ey} r={er} fill={`url(#${id}e)`} />
      <ellipse cx={ex} cy={ey} rx={er * (0.35 + pupil * 0.35)} ry={er * (0.3 + pupil * 0.32)} fill="#000" />
      <ellipse cx={ex - er * 0.32} cy={ey - er * 0.36} rx={er * 0.22} ry={er * 0.14} fill="#fff" opacity={0.85} transform={`rotate(-25 ${ex - er * 0.32} ${ey - er * 0.36})`} />
      {dark > 0 && <path d={mantle} fill="#000" opacity={dark} />}
    </g>
  );
};

/** close-up of the huge eye (fills a circle of radius r) */
export const BigEye: React.FC<{x: number; y: number; r: number; pupil?: number; o?: number; glint?: number; look?: [number, number]; reflect?: React.ReactNode; skin?: boolean}> = ({x, y, r, pupil = 0.5, o = 1, glint = 1, look = [0, 0], skin = true, reflect}) => {
  const f = useCurrentFrame(); const pr = r * (0.3 + pupil * 0.32); const lx = look[0] * r * 0.12, ly = look[1] * r * 0.12;
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: o}}>
      <defs>
        <radialGradient id="bigIris" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#020304" /><stop offset="0.6" stopColor="#0a1218" /><stop offset="0.8" stopColor="#2d4a58" /><stop offset="0.9" stopColor="#7d9aa8" /><stop offset="0.95" stopColor="#3b2a2c" /><stop offset="1" stopColor="#1d0809" /></radialGradient>
        <radialGradient id="eyeShade" cx="50%" cy="50%" r="50%"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient>
        <radialGradient id="bigSkin" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#a5403a" /><stop offset="0.6" stopColor="#6e2224" /><stop offset="1" stopColor="#2c0b0d" /></radialGradient>
        <clipPath id="eyeClip"><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      {skin && <><ellipse cx={x} cy={y} rx={r * 2.4} ry={r * 1.9} fill="url(#bigSkin)" /><ellipse cx={x} cy={y} rx={r * 2.4} ry={r * 1.9} fill="url(#eyeShade)" />
        {Array.from({length: 70}).map((_, i) => { const a = random('ek' + i) * Math.PI * 2; const d = r * (1.12 + random('ed' + i) * 1.3); const pul = 0.6 + 0.4 * Math.sin(f / (12 + i % 9) + i);
          return <circle key={i} cx={x + Math.cos(a) * d * 1.15} cy={y + Math.sin(a) * d * 0.9} r={(3 + random('er' + i) * 9) * pul * r / 300} fill="#4a1012" opacity={0.7} />; })}
        <circle cx={x} cy={y} r={r * 1.08} fill="none" stroke="#2a090b" strokeWidth={r * 0.08} opacity={0.8} /></>}
      <circle cx={x} cy={y} r={r} fill="url(#bigIris)" />
      <g clipPath="url(#eyeClip)">
        {Array.from({length: 90}).map((_, i) => { const a = i / 90 * Math.PI * 2; return <line key={i} x1={x + lx + Math.cos(a) * pr * 1.05} y1={y + ly + Math.sin(a) * pr * 1.05} x2={x + Math.cos(a) * r * 0.93} y2={y + Math.sin(a) * r * 0.93} stroke="rgba(170,200,215,0.16)" strokeWidth={r / 110} />; })}
        <ellipse cx={x + lx} cy={y + ly} rx={pr * 1.08} ry={pr} fill="#000" />
        {reflect}
        <ellipse cx={x - r * 0.34} cy={y - r * 0.4} rx={r * 0.2} ry={r * 0.11} fill="#fff" opacity={0.75 * glint} transform={`rotate(-28 ${x - r * 0.34} ${y - r * 0.4})`} />
        <circle cx={x + r * 0.3} cy={y + r * 0.34} r={r * 0.04} fill="#fff" opacity={0.4 * glint} />
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ sperm whale
/** sperm whale, side view, facing left. Local length ≈ 1000 units, head at x 0..360. */
export const Whale: React.FC<{x: number; y: number; s?: number; rot?: number; flip?: boolean; o?: number; scars?: number; jaw?: number; speed?: number; dark?: number}> = ({x, y, s = 1, rot = 0, flip = false, o = 1, scars = 0, jaw = 0, speed = 1, dark = 0}) => {
  const f = useCurrentFrame() * speed; const C = SEA.whale; const tail = Math.sin(f / 16) * 14;
  const body = `M 0 -136 C 0 -168 30 -176 120 -176 L 360 -170 C 460 -160 560 -120 660 -80 C 760 -46 820 -30 860 -22 L 860 22 C 780 36 640 64 500 92 C 400 112 300 120 200 118 L 60 110 C 14 104 0 80 0 40 Z`;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <defs>
        <linearGradient id="whB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C[0]} /><stop offset="0.6" stopColor={C[1]} /><stop offset="1" stopColor={C[2]} /></linearGradient>
      </defs>
      {/* flukes */}
      <g transform={`translate(860 0) rotate(${tail})`}>
        <path d="M 0 -24 C 40 -20 70 -10 90 0 C 70 10 40 20 0 24 Z" fill={C[1]} />
        <path d="M 80 0 C 110 -40 160 -90 210 -96 C 190 -60 160 -20 120 0 C 160 20 190 60 210 96 C 160 90 110 40 80 0 Z" fill={C[1]} stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
      </g>
      <path d={body} fill="url(#whB)" stroke="rgba(0,0,0,0.4)" strokeWidth={2} />
      {/* wrinkles on the back half */}
      {Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${430 + i * 26} ${-120 + i * 6} q 8 ${40 + (i % 3) * 10} 0 ${90 - i * 4}`} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth={3} />)}
      {/* lower jaw */}
      <g transform={`rotate(${jaw * 14} 300 100)`}>
        <path d="M 60 96 C 120 112 220 116 300 104 L 300 118 C 220 132 120 130 64 112 Z" fill="#d8d2c4" stroke="rgba(0,0,0,0.35)" strokeWidth={2} />
        {jaw > 0 && Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${90 + i * 22} 98 l 4 -14 l 4 14 Z`} fill="#f3eee2" />)}
      </g>
      <path d="M 40 70 C 120 100 220 108 310 100" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth={3} />
      <ellipse cx={318} cy={62} rx={9} ry={6} fill="#0b0d10" /><circle cx={315} cy={60} r={2} fill="#fff" opacity={0.7} />
      {/* rim light on top */}
      <path d="M 20 -132 C 40 -162 120 -168 200 -166 C 340 -162 440 -144 540 -112" fill="none" stroke="rgba(170,225,255,0.5)" strokeWidth={4} strokeLinecap="round" />
      {/* pectoral fin */}
      <path d="M 380 80 C 400 120 430 150 460 156 C 450 130 430 100 410 78 Z" fill={C[2]} />
      {/* sucker scars */}
      {scars > 0 && Array.from({length: 14}).map((_, i) => <circle key={i} cx={60 + random('sc' + i) * 260} cy={-110 + random('scy' + i) * 160} r={5 + random('scr' + i) * 9} fill="none" stroke="#c9c2b6" strokeWidth={2.2} opacity={scars * 0.85} />)}
      {dark > 0 && <path d={body} fill="#000" opacity={dark} />}
    </g>
  );
};

// ------------------------------------------------------------------ people & machines
/** scuba diver, side view swimming to the right; local ≈ 220 units long */
export const Diver: React.FC<{x: number; y: number; s?: number; rot?: number; flip?: boolean; o?: number; torch?: number; kick?: number; suit?: string}> = ({x, y, s = 1, rot = 0, flip = false, o = 1, torch = 0, kick = 1, suit = '#20262e'}) => {
  const f = useCurrentFrame(); const k = Math.sin(f / 7) * 16 * kick;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <g transform={`rotate(${k} -70 0)`}><path d="M -70 -4 L -150 -12 L -190 -2 L -150 4 L -70 6 Z" fill="#f2c14e" /></g>
      <g transform={`rotate(${-k} -70 6)`}><path d="M -70 4 L -150 8 L -188 20 L -148 16 L -70 14 Z" fill="#d9a83a" /></g>
      <rect x={-80} y={-14} width={130} height={28} rx={14} fill={suit} />
      <rect x={-50} y={-34} width={90} height={20} rx={10} fill="#c7ccd3" stroke="#5c6670" strokeWidth={2} />
      <circle cx={68} cy={-4} r={20} fill={suit} />
      <rect x={70} y={-12} width={22} height={14} rx={4} fill="#9fd6ff" stroke="#1a1f26" strokeWidth={3} />
      <path d="M 20 10 L 70 28 L 96 22" stroke={suit} strokeWidth={11} strokeLinecap="round" fill="none" />
      {torch > 0 && <circle cx={98} cy={22} r={7} fill="#fffbe0" opacity={torch} />}
      {Array.from({length: 3}).map((_, i) => { const t = ((f + i * 14) % 42) / 42; return <circle key={i} cx={62 + Math.sin(t * 9 + i) * 6} cy={-30 - t * 130} r={3 + t * 5} fill="none" stroke="rgba(220,245,255,0.6)" strokeWidth={1.5} opacity={1 - t} />; })}
    </g>
  );
};

/** research submersible with lights (faces right) */
export const Sub: React.FC<{x: number; y: number; s?: number; o?: number; lights?: number; flip?: boolean}> = ({x, y, s = 1, o = 1, lights = 1, flip = false}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <rect x={-150} y={-70} width={260} height={120} rx={46} fill="#e8eef3" stroke="#4b5866" strokeWidth={3} />
      <rect x={-150} y={10} width={260} height={40} rx={18} fill="#f2c14e" />
      <circle cx={110} cy={-10} r={56} fill="rgba(140,210,255,0.35)" stroke="#4b5866" strokeWidth={3} />
      <circle cx={96} cy={-24} r={12} fill="#fff" opacity={0.4} />
      <rect x={-196} y={-30} width={50} height={46} rx={8} fill="#8a96a3" />
      <g transform={`translate(-196 -7) rotate(${f * 18})`}><rect x={-4} y={-30} width={8} height={60} rx={3} fill="#5c6670" /></g>
      <rect x={-60} y={-92} width={60} height={24} rx={6} fill="#d3dae1" stroke="#4b5866" strokeWidth={2} />
      {[[-110, 56], [40, 56]].map(([lx, ly], i) => <circle key={i} cx={lx} cy={ly} r={9} fill="#fffbe0" opacity={lights} />)}
      <path d="M 150 30 l 40 20 l 20 -10" stroke="#5c6670" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** simple standing human silhouette for scale (height h px, feet at y) */
export const HumanFig: React.FC<{x: number; y: number; h: number; color?: string; o?: number}> = ({x, y, h, color = '#dfe8f2', o = 1}) => {
  const k = h / 180;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o} fill={color}>
      <circle cx={0} cy={-162} r={15} />
      <path d="M -20 -142 L 20 -142 L 24 -80 L 14 -80 L 12 0 L 3 0 L 0 -70 L -3 0 L -12 0 L -14 -80 L -24 -80 Z" />
    </g>
  );
};

/** yellow school bus side view; length w px, wheels at y */
export const Bus: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => {
  const k = w / 1200;
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={o}>
      <path d="M 0 -300 L 1080 -300 Q 1200 -300 1200 -200 L 1200 -40 L 0 -40 Z" fill="#f2b62c" stroke="#3a2c10" strokeWidth={6} />
      {Array.from({length: 9}).map((_, i) => <rect key={i} x={40 + i * 112} y={-268} width={90} height={90} rx={8} fill="#2b3a4c" />)}
      <rect x={0} y={-150} width={1200} height={14} fill="#1b1b1b" />
      {[200, 960].map((cx) => <g key={cx}><circle cx={cx} cy={-30} r={62} fill="#1b1b1b" /><circle cx={cx} cy={-30} r={26} fill="#9aa3ad" /></g>)}
    </g>
  );
};

/** e-jelly / Atolla-like glowing ring lure */
export const ELure: React.FC<{x: number; y: number; r?: number; o?: number; spin?: number}> = ({x, y, r = 40, o = 1, spin = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <circle r={r * 2.6} fill="rgba(80,170,255,0.12)" />
      {Array.from({length: 16}).map((_, i) => { const a = i / 16 * Math.PI * 2 + f * 0.11 * spin; const on = 0.35 + 0.65 * Math.max(0, Math.sin(f * 0.45 - i * 0.8));
        return <g key={i}><circle cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.45} r={7} fill="#3fa6ff" opacity={on * 0.4} /><circle cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.45} r={3.4} fill="#c8ecff" opacity={on} /></g>; })}
    </g>
  );
};

/** small fish silhouette (faces left) */
export const Fish: React.FC<{x: number; y: number; s?: number; o?: number; color?: string; flip?: boolean}> = ({x, y, s = 1, o = 1, color = '#9fb4c8', flip = false}) => {
  const f = useCurrentFrame(); const w = Math.sin(f / 4 + x) * 8;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <path d={`M -40 0 C -20 -18 20 -18 34 0 C 20 18 -20 18 -40 0 Z M 30 0 L 60 ${-16 + w} L 60 ${16 + w} Z`} fill={color} />
      <circle cx={-26} cy={-3} r={2.6} fill="#0b0d10" />
    </g>
  );
};

/** label tag that points at something */
export const Callout: React.FC<{x: number; y: number; tx: number; ty: number; text: string; o?: number; color?: string; size?: number; align?: 'left' | 'right'}> = ({x, y, tx, ty, text, o = 1, color = T.cyan, size = 24, align = 'left'}) => (
  <div style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={color} strokeWidth={2} /><circle cx={tx} cy={ty} r={6} fill={color} /><circle cx={tx} cy={ty} r={13} fill="none" stroke={color} strokeWidth={1.5} opacity={0.6} />
    </svg>
    <div style={{position: 'absolute', left: align === 'left' ? x + 10 : undefined, right: align === 'right' ? 1920 - x + 10 : undefined, top: y - size * 0.75, fontFamily: F.head, fontWeight: 800, fontSize: size, letterSpacing: 2, color, textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>{text}</div>
  </div>
);

/** measuring line with end ticks and a label */
export const Measure: React.FC<{x0: number; x1: number; y: number; p?: number; label: string; color?: string; o?: number; vertical?: boolean}> = ({x0, x1, y, p = 1, label, color = T.gold, o = 1, vertical = false}) => {
  const xe = x0 + (x1 - x0) * p;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, pointerEvents: 'none'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {vertical ? <><line x1={y} y1={x0} x2={y} y2={xe} stroke={color} strokeWidth={3} /><line x1={y - 14} y1={x0} x2={y + 14} y2={x0} stroke={color} strokeWidth={3} />{p > 0.98 && <line x1={y - 14} y1={x1} x2={y + 14} y2={x1} stroke={color} strokeWidth={3} />}</>
          : <><line x1={x0} y1={y} x2={xe} y2={y} stroke={color} strokeWidth={3} /><line x1={x0} y1={y - 14} x2={x0} y2={y + 14} stroke={color} strokeWidth={3} />{p > 0.98 && <line x1={x1} y1={y - 14} x2={x1} y2={y + 14} stroke={color} strokeWidth={3} />}</>}
      </svg>
      <div style={{position: 'absolute', left: vertical ? y + 24 : (x0 + x1) / 2 - 300, top: vertical ? (x0 + x1) / 2 - 22 : y - 56, width: vertical ? undefined : 600, textAlign: vertical ? 'left' : 'center', opacity: ramp(p, 0.5, 1),
        fontFamily: F.head, fontWeight: 900, fontSize: 34, color, textShadow: '0 2px 14px rgba(0,0,0,0.9)', whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
};

export const clampE = (f: number, a: number, b: number) => ramp(f, a, b, easeOut);
