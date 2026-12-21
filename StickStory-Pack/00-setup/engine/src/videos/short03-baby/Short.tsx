// short03 – "Why Can't You Remember Being a Baby?" (9:16, ~62 s, narrator Hope ×1.07). Timed from words.json.
// Science (peer-reviewed): infantile amnesia – most adults recall little before ~3–4 (Bauer 2014, Rubin 2000);
// infants form memories: newborns prefer mother's voice (DeCasper & Fifer 1980), 3-month-olds remember a kicked mobile for days
// (Rovee-Collier 1980s), infant hippocampus encodes memories ~12 months (Yates et al., Science 2025); hippocampal maturation
// (Josselyn & Frankland 2012); high neurogenesis may degrade older memories (Akers et al., Science 2014 – a proposed contributor);
// language + self-concept (mirror self-recognition ~18–24 months; Howe & Courage 1993; Nelson & Fivush 2004); early experience
// shapes emotional development (e.g. attachment research). Shown as "may/proposed", not final answers.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, H, sec, Wd, SP, VSvg, Fade, Pop, Big, Kick, Chip} from '../doc02-squid/short1/vkit';
import {Bg, Push} from '../short01-debt/Short';
import WORDS from './words.json';

export const SHORT03_DUR = 62 * 30;
const WD = WORDS as Wd[];
const YEL = '#ffd23f', AMB = '#ffb35c', CY = '#7fe3ff', PINK = '#ff9ec7', INK2 = '#2b2333', SKIN = '#f3c4a2';
const ADULT: PersonLook = {hair: 'short', hairColor: '#4a3426', outfit: 'shirt', top: '#5b7fb8', bottom: '#2f3646', skin: SKIN};
const TEEN: PersonLook = {...ADULT, top: '#d0664f', hair: 'curly'};
const CHILD: PersonLook = {...ADULT, top: '#f2b84b', bottom: '#4a6aa8', hair: 'curly'};
const MOM: PersonLook = {hair: 'long', hairColor: '#6a3a28', outfit: 'shirt', top: '#c96a8a', bottom: '#3a3448', skin: '#eab28c'};

// ---------- captions (3 words, yellow science terms) ----------
const HI = new Set(['walk', 'learning', 'why', 'infantile', 'amnesia', 'weird', 'memories', 'faces', 'voices', 'experience', 'hippocampus', 'neurons', 'language', 'self-awareness', 'fascinating', 'emotions', 'behavior', 'became', 'smile', 'word', 'steps', 'developing', 'explanation', 'least']);
const BRK = new Set(['walk', 'how', 'why', 'life', 'world', 'smile', 'word', 'steps', 'them', 'amnesia', 'weird', 'memories', 'faces', 'voices', 'experience', 'go', 'hippocampus', 'developing', 'neurons', 'quickly', 'access', 'explanation', 'self-awareness', 'difficult', 'part', 'experiences', 'today', 'least', 'became']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); const lw = w.word.toLowerCase().replace(/[^a-z'-]/g, ''); if (cur.length >= 3 || BRK.has(lw)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1440, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 66, lineHeight: 1.1}}>
      {c.map((w, j) => { const lw = w.word.toLowerCase().replace(/[^a-z'-]/g, ''); const on = t >= w.start - 0.03; const now = on && t < w.end + 0.08; const hi = HI.has(lw);
        return <span key={j} style={{display: 'inline-block', margin: '0 22px', transform: `scale(${now ? (hi ? 1.08 : 1.03) : 1})`, color: on ? (hi ? YEL : '#ffffff') : 'rgba(255,255,255,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: hi && now ? '0 4px 0 #000, 0 0 30px rgba(255,210,63,0.7)' : '0 4px 0 #000'}}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
};

// ---------- drawn props ----------
/** toddler – feet at (x,y); walk = phase in frames (0 = still) */
export const Baby: React.FC<{x: number; y: number; s?: number; walk?: number; mouth?: 'smile' | 'o' | 'open' | 'flat'; onesie?: string; eyes?: number; arm?: number; o?: number; flip?: boolean; touch?: number}> = ({x, y, s = 1, walk = 0, mouth = 'smile', onesie = '#8fc7e8', eyes = 1, arm = 0, o = 1, flip = false, touch = 0}) => {
  const f = useCurrentFrame(); const ph = walk ? f / 4 : 0; const sw = walk ? Math.sin(ph) : 0; const bob = walk ? Math.abs(Math.sin(ph)) * -10 : Math.sin(f / 18) * 2;
  const blink = ((f + 13) % 97) < 4 ? 0.15 : 1; const ey = eyes * blink;
  const sh = (c: string) => c;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="rgba(0,0,0,0.25)" />
      {[-1, 1].map((d) => <g key={d} transform={`rotate(${d * sw * 18} ${d * 24} -90)`}><rect x={d * 24 - 20} y={-100} width={40} height={96} rx={20} fill={onesie} stroke={INK2} strokeWidth={6} /><ellipse cx={d * 24 + 6} cy={-6} rx={26} ry={14} fill="#f7f1e6" stroke={INK2} strokeWidth={5} /></g>)}
      <g transform={`translate(0 ${bob})`}>
        <path d="M -62 -110 Q -70 -200 0 -210 Q 70 -200 62 -110 Q 50 -80 0 -78 Q -50 -80 -62 -110 Z" fill={onesie} stroke={INK2} strokeWidth={6} />
        <circle cx={0} cy={-150} r={10} fill={sh('#ffffff')} opacity={0.5} />
        {[-1, 1].map((d) => { const up = d === 1 && touch > 0 ? touch : arm; const a = -60 - up * 80 + (walk ? d * sw * 15 : 0);
          return <g key={d} transform={`translate(${d * 52} -180) rotate(${d * (90 + a)})`}><rect x={-15} y={-8} width={30} height={78} rx={15} fill={onesie} stroke={INK2} strokeWidth={6} /><circle cx={0} cy={74} r={17} fill={SKIN} stroke={INK2} strokeWidth={5} /></g>; })}
        <g transform="translate(0 -285)">
          <circle cx={-86} cy={0} r={18} fill={SKIN} stroke={INK2} strokeWidth={5} /><circle cx={86} cy={0} r={18} fill={SKIN} stroke={INK2} strokeWidth={5} />
          <circle cx={0} cy={0} r={88} fill={SKIN} stroke={INK2} strokeWidth={6} />
          <path d="M -10 -86 Q 10 -120 30 -96 Q 10 -100 4 -84" fill="#c98a5a" stroke={INK2} strokeWidth={4} />
          <ellipse cx={-50} cy={30} rx={16} ry={10} fill="#f29a8a" opacity={0.6} /><ellipse cx={50} cy={30} rx={16} ry={10} fill="#f29a8a" opacity={0.6} />
          {[-1, 1].map((d) => <g key={d}><ellipse cx={d * 32} cy={0} rx={13} ry={16 * ey} fill={INK2} />{ey > 0.5 && <circle cx={d * 32 + 4} cy={-6} r={5} fill="#fff" />}</g>)}
          {mouth === 'smile' && <path d="M -22 36 Q 0 58 22 36" fill="none" stroke={INK2} strokeWidth={6} strokeLinecap="round" />}
          {mouth === 'open' && <path d="M -24 34 Q 0 70 24 34 Z" fill="#8a2b3a" stroke={INK2} strokeWidth={5} />}
          {mouth === 'o' && <ellipse cx={0} cy={42} rx={11} ry={13} fill="#8a2b3a" stroke={INK2} strokeWidth={5} />}
          {mouth === 'flat' && <path d="M -14 42 L 14 42" stroke={INK2} strokeWidth={6} strokeLinecap="round" />}
          {touch > 0.5 && <circle cx={0} cy={14} r={11} fill="#ff4b4b" stroke={INK2} strokeWidth={3} />}
        </g>
      </g>
    </g>
  );
};
/** dreamy warm nursery/park background */
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => <AbsoluteFill style={{pointerEvents: 'none', opacity: o, background: `radial-gradient(circle ${r}px at ${x}px ${y}px, ${c}, rgba(0,0,0,0) 70%)`}} />;
const Motes: React.FC<{seed: string; c?: string; n?: number; up?: number}> = ({seed, c = '255,220,170', n = 36, up = 0.6}) => {
  const f = useCurrentFrame();
  return <VSvg>{Array.from({length: n}).map((_, i) => { const x = random(seed + i) * W, y0 = random(seed + 'y' + i) * H; const y = ((y0 - f * up * (0.5 + random(seed + 's' + i))) % H + H) % H;
    return <circle key={i} cx={x + Math.sin(f / 35 + i) * 14} cy={y} r={2 + random(seed + 'r' + i) * 4} fill={`rgba(${c},${0.12 + 0.4 * random(seed + 'o' + i)})`} />; })}</VSvg>;
};
/** memory photo (polaroid) with an svg scene inside; burn = 0..1 dissolves it */
export const Polaroid: React.FC<{x: number; y: number; w?: number; rot?: number; label?: string; burn?: number; gray?: number; children: React.ReactNode; o?: number}> = ({x, y, w = 420, rot = 0, label, burn = 0, gray = 0, children, o = 1}) => {
  const h = w * 1.18; const inner = w - 40;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg)`, opacity: o * (1 - burn), filter: `grayscale(${gray}) blur(${burn * 6}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#f6f1e7', borderRadius: 10, boxShadow: '0 24px 60px rgba(0,0,0,0.55)'}} />
      <svg width={inner} height={inner} viewBox="-300 -330 600 600" style={{position: 'absolute', left: 20, top: 20, borderRadius: 4, background: 'linear-gradient(180deg,#ffe2b8,#f7b98a)'}}>{children}</svg>
      {label && <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: w * 0.075, color: '#4a3a30'}}>{label}</div>}
    </div>
  );
};
const Particles: React.FC<{x: number; y: number; w: number; h: number; p: number; seed: string; c?: string}> = ({x, y, w, h, p, seed, c = '255,214,160'}) => p <= 0 ? null : (
  <VSvg>{Array.from({length: 90}).map((_, i) => { const px = x + (random(seed + i) - 0.5) * w, py = y + (random(seed + 'q' + i) - 0.5) * h; const d = p * (120 + random(seed + 'd' + i) * 420);
    return <rect key={i} x={px + Math.sin(i) * d * 0.4} y={py - d} width={8} height={8} fill={`rgba(${c},${(1 - p) * 0.9})`} transform={`rotate(${d} ${px} ${py - d})`} />; })}</VSvg>
);

// brain (side view, facing left) – centred on (0,0), ~700 px wide at s=1
const BRAIN = 'M -340 30 C -372 -120 -262 -286 -70 -306 C 110 -324 296 -250 344 -94 C 368 -6 336 70 268 98 C 236 112 214 118 196 122 C 150 150 80 160 20 150 C -40 176 -120 182 -180 150 C -250 140 -322 104 -340 30 Z';
const GYRI = ['M -280 -120 Q -220 -170 -160 -130 Q -110 -200 -40 -170', 'M -20 -250 Q 40 -200 20 -140 Q 70 -110 130 -150', 'M 160 -230 Q 200 -170 260 -150 Q 300 -100 290 -40', 'M -300 -20 Q -240 -60 -180 -20 Q -120 -60 -60 -30', 'M 40 -70 Q 100 -30 160 -70 Q 210 -40 250 10', 'M -240 70 Q -170 40 -100 80 Q -40 50 20 90', 'M -150 -240 Q -110 -280 -60 -250'];
export const Brain: React.FC<{x: number; y: number; s?: number; hip?: number; o?: number; reveal?: number}> = ({x, y, s = 1, hip = 0, o = 1, reveal = 1}) => {
  const f = useCurrentFrame(); const pulse = 0.6 + 0.4 * Math.sin(f / 6);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <defs><radialGradient id="brg" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#f6b7c2" /><stop offset="1" stopColor="#c9708a" /></radialGradient></defs>
      <path d="M 120 130 C 130 190 120 260 100 330 L 50 330 C 60 260 60 200 50 150 Z" fill="#d9899c" stroke={INK2} strokeWidth={7} />
      <g><ellipse cx={210} cy={160} rx={110} ry={70} fill="#d98aa0" stroke={INK2} strokeWidth={7} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${120 + i * 10} ${130 + i * 16} Q 210 ${120 + i * 22} ${300 - i * 10} ${140 + i * 14}`} fill="none" stroke="#a95a72" strokeWidth={5} />)}</g>
      <path d={BRAIN} fill="url(#brg)" stroke={INK2} strokeWidth={8} />
      {GYRI.map((d, i) => <path key={i} d={d} fill="none" stroke="#a95a72" strokeWidth={6} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - clamp01(reveal * 1.4 - i * 0.06))} />)}
      <path d="M -160 -10 Q -40 -60 120 -20" fill="none" stroke="#a95a72" strokeWidth={5} opacity={0.6} />
      {hip > 0 && <g opacity={hip}>
        <ellipse cx={-40} cy={70} rx={130} ry={70} fill={`rgba(255,210,63,${0.18 * pulse})`} />
        <path d="M -130 90 C -110 40 -50 30 0 50 C 40 64 60 100 30 116 C 10 126 -10 110 4 96" fill="none" stroke="#ffd23f" strokeWidth={26} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${14 * pulse}px #ffd23f)`}} />
        <path d="M -130 90 C -110 40 -50 30 0 50 C 40 64 60 100 30 116 C 10 126 -10 110 4 96" fill="none" stroke="#fff6c8" strokeWidth={8} strokeLinecap="round" />
      </g>}
    </g>
  );
};
/** neuron: soma + dendrites, grows with p */
export const Neuron: React.FC<{x: number; y: number; s?: number; p: number; c?: string; seed: string}> = ({x, y, s = 1, p, c = CY, seed}) => {
  if (p <= 0) return null; const n = 5;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 + random(seed + i); const L = 70 + random(seed + 'l' + i) * 60; const ex = Math.cos(a) * L, ey = Math.sin(a) * L;
        const b = a + 0.6, bx = ex + Math.cos(b) * 34, by = ey + Math.sin(b) * 34;
        return <g key={i} opacity={clamp01(p * 2)}><path d={`M 0 0 Q ${ex * 0.5 + 10} ${ey * 0.5 - 10} ${ex} ${ey} L ${bx} ${by}`} fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - p)} /></g>; })}
      <circle r={16 * Math.min(1, p * 2)} fill={c} style={{filter: `drop-shadow(0 0 10px ${c})`}} />
    </g>
  );
};

// ================= scenes =================
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const morph = ramp(f, r(1.0), r(1.8)); const frz = f >= r(2.9); const tf = frz ? r(2.9) : f; const g = ramp(f, r(2.9), r(3.2)); const burn = ramp(f, r(3.3), r(4.4));
  const px = 330 + tf * 3.6;
  return (
    <Fade d={d} inF={0} outF={4}>
      <AbsoluteFill style={{filter: `grayscale(${g * 0.85}) brightness(${1 - 0.35 * g})`, opacity: 1 - burn}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffb07a 0%, #ffd9a0 45%, #8fbf7a 60%, #5f9a5a 100%)'}} />
        <Glow x={820} y={560} r={520} c="rgba(255,240,200,0.7)" />
        <VSvg>
          <circle cx={820} cy={560} r={110} fill="#fff4d6" opacity={0.9} />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${((i * 330 - tf * 1.5) % 1400 + 1400) % 1400 - 160} 1060)`}><rect x={-14} y={-160} width={28} height={160} fill="#6a4a30" /><circle cx={0} cy={-200} r={90} fill="#4f8a4a" /><circle cx={-40} cy={-160} r={60} fill="#5f9a55" /></g>)}
          <rect x={0} y={1180} width={W} height={20} fill="#d8b98a" />
          <g opacity={1 - morph}><g transform={`translate(0 ${-Math.abs(Math.sin(tf / 5)) * 10})`}></g></g>
          {morph < 1 && <g opacity={1 - morph} />}
          {morph > 0 && <g opacity={morph}><Baby x={px} y={1190} s={1.05} walk={frz ? 0 : 1} mouth="open" arm={0.6} /></g>}
        </VSvg>
        {morph < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - morph}}><Person x={px} y={1190} s={0.56} look={ADULT} mouth="smile" seed={1} /></div>}
        {morph > 0 && morph < 1 && <Glow x={px} y={1000} r={300 * Math.sin(morph * Math.PI)} c="rgba(255,255,255,0.8)" />}
      </AbsoluteFill>
      <Particles x={540} y={950} w={900} h={900} p={burn} seed="hk" />
      {frz && <div style={{position: 'absolute', left: 50, top: 520, fontFamily: F.mono, fontSize: 36, color: '#fff', opacity: g * (1 - burn) * (Math.floor(f / 12) % 2)}}>● MEMORY NOT FOUND</div>}
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, opacity: 1 - ramp(f, r(4.3), r(4.6))}}><Big size={112} color="#fff" glow="rgba(0,0,0,0.6)">WHY CAN'T YOU<br /><span style={{color: YEL}}>REMEMBER?</span></Big></div>
      <Pop at={r(4.55)} y={900}><Big size={260} color={YEL} glow="rgba(255,210,63,0.6)">WHY?</Big></Pop>
    </Fade>
  );
};
const BLOCKS: [number, number, string, string][] = [[160, 1120, 'A', '#ff7a7a'], [300, 1150, 'B', '#7ac8ff'], [880, 1110, 'C', '#ffd23f'], [760, 1170, '1', '#8fe08a'], [230, 1010, '♥', '#ff9ec7']];
const NewWorld: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const pan = ramp(f, 0, d);
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a2346 0%, #4a3a6a 50%, #c98a6a 51%, #a8705a 100%)'}} />
      <Glow x={760} y={300} r={700} c="rgba(255,214,150,0.45)" />
      <VSvg>
        <g transform={`translate(${-120 * pan} 0)`}>
          <rect x={560} y={150} width={420} height={520} rx={20} fill="#2a2a4a" stroke="#f3e0c0" strokeWidth={14} /><rect x={578} y={168} width={384} height={484} fill="#6aa0d8" /><circle cx={850} cy={300} r={60} fill="#fff3c0" />
          <path d="M 560 1000 L 1100 1000 L 1300 1920 L 360 1920 Z" fill="rgba(255,230,180,0.18)" />
          {BLOCKS.map(([x, y, t, c], i) => <g key={i} transform={`translate(${x + 120 * pan * (0.4 + i * 0.1)} ${y + Math.sin(f / 20 + i) * 4}) rotate(${(i - 2) * 6})`}><rect x={-60} y={-60} width={120} height={120} rx={14} fill={c} stroke={INK2} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={80} fill="#fff" stroke={INK2} strokeWidth={4}>{t}</text></g>)}
          <g transform={`translate(380 380) rotate(${Math.sin(f / 25) * 8})`}><line x1={0} y1={-260} x2={0} y2={0} stroke="#ccc" strokeWidth={4} />{[-1, 0, 1].map((k) => <g key={k} transform={`rotate(${f * 1.2 + k * 120})`}><line x1={0} y1={0} x2={120} y2={30} stroke="#ccc" strokeWidth={3} /><circle cx={120} cy={60} r={26} fill={['#ff9ec7', '#7fe3ff', '#ffd23f'][k + 1]} stroke={INK2} strokeWidth={4} /></g>)}</g>
        </g>
        <Baby x={360 + 360 * pan} y={1280} s={1.15} walk={1} mouth="open" arm={0.8} onesie="#ffd0a0" />
      </VSvg>
      <Motes seed="nw" />
      <Pop at={r(5.8)} y={180}><Kick color={AMB} size={40}>your first few years</Kick></Pop>
      <Pop at={r(8.0)} y={290}><Big size={96} color="#fff" glow="rgba(255,180,100,0.6)">A WHOLE NEW WORLD</Big></Pop>
    </Fade>
  );
};
const Firsts: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const fade = ramp(f, r(13.5), r(14.8)); const dr = (k: number) => Math.sin(f / 20 + k) * 3;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#3a2a3a" c2="#0a0608" />
      <Glow x={540} y={800} r={700} c="rgba(255,170,110,0.25)" />
      <Motes seed="fs" />
      {f >= r(10.0) && <Polaroid x={300} y={560} w={420} rot={-8 + dr(1)} label="first smile" gray={fade} burn={ramp(f, r(14.2), r(15.0))} o={ramp(f, r(10.0), r(10.4))}><Baby x={0} y={240} s={1.2} mouth="smile" /></Polaroid>}
      {f >= r(11.2) && <Polaroid x={780} y={720} w={420} rot={7 + dr(2)} label={'first word: "mama"'} gray={fade} burn={ramp(f, r(14.4), r(15.2))} o={ramp(f, r(11.2), r(11.6))}><Baby x={-60} y={240} s={1.1} mouth="open" /><g transform="translate(150 -230)"><rect x={-110} y={-50} width={220} height={90} rx={40} fill="#fff" stroke={INK2} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill={INK2}>MAMA!</text></g></Polaroid>}
      {f >= r(12.2) && <Polaroid x={420} y={1080} w={440} rot={-3 + dr(3)} label="first steps" gray={fade} burn={ramp(f, r(14.6), r(15.4))} o={ramp(f, r(12.2), r(12.6))}><Baby x={0} y={250} s={1.1} walk={1} mouth="open" arm={0.8} /></Polaroid>}
      <Particles x={540} y={800} w={900} h={1000} p={ramp(f, r(14.3), r(15.6))} seed="fs2" />
      <Pop at={r(13.6)} y={190}><Big size={88} color="#fff">YOU REMEMBER…<br /><span style={{color: YEL}}>NONE OF IT.</span></Big></Pop>
    </Fade>
  );
};
const Timeline: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const draw = ramp(f, 0, 30, easeOut); const dark = ramp(f, r(16.3), r(17.2)); const term = ramp(f, r(17.1), r(17.6), easeOutBack);
  const X = (age: number) => 120 + (age / 20) * 840;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#1a2036" c2="#04050a" />
      <VSvg>
        <line x1={120} y1={900} x2={120 + 840 * draw} y2={900} stroke="#e8ecf4" strokeWidth={8} strokeLinecap="round" />
        {[0, 2, 4, 6, 8, 10, 14, 20].map((a) => <g key={a} opacity={clamp01(draw * 3 - a / 10)}><line x1={X(a)} y1={880} x2={X(a)} y2={920} stroke="#e8ecf4" strokeWidth={6} /><text x={X(a)} y={980} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={36} fill="#cfd6e4">{a}</text></g>)}
        {[5, 7, 9, 12, 16, 19].map((a, i) => <g key={a} transform={`translate(${X(a)} ${800 - (i % 2) * 70})`} opacity={clamp01(draw * 2 - 0.5)}><rect x={-44} y={-34} width={88} height={68} rx={10} fill="#f6f1e7" /><rect x={-36} y={-26} width={72} height={44} fill={['#ffb07a', '#7fc8ff', '#a8e08a', '#ff9ec7', '#ffd23f', '#c9a8ff'][i]} /></g>)}
        <rect x={60} y={620} width={(X(3.5) - 60) * dark} height={420} fill="rgba(0,0,0,0.85)" />
        <rect x={60} y={620} width={(X(3.5) - 60)} height={420} fill="none" stroke={YEL} strokeWidth={5} strokeDasharray="18 12" opacity={dark} />
        <text x={X(1.75)} y={850} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={120} fill={YEL} opacity={dark}>?</text>
      </VSvg>
      <Pop at={r(15.0)} y={1040}><Kick color="#cfd6e4" size={34}>age</Kick></Pop>
      <Pop at={r(16.4)} y={1120} x={260}><Chip color={YEL} size={34}>0–3: MISSING</Chip></Pop>
      <div style={{position: 'absolute', top: 180, left: 0, right: 0, opacity: clamp01(term), transform: `scale(${0.7 + 0.3 * term})`}}><Kick color={CY} size={40}>scientists call it</Kick><div style={{height: 14}} /><Big size={104} color={YEL} glow="rgba(255,210,63,0.6)">INFANTILE<br />AMNESIA</Big></div>
      {term <= 0 && <Pop at={r(13.8)} y={250}><Big size={84} color="#fff">YEARS OF<br />MISSING MEMORIES</Big></Pop>}
    </Fade>
  );
};
const Weird: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const open = ramp(f, r(19.7), r(20.1)); const gl = f % 9 < 2 ? 8 : 0;
  return (
    <Fade d={d} inF={2} outF={3}>
      <AbsoluteFill style={{background: '#030308'}} />
      <Glow x={540} y={900} r={600} c="rgba(127,227,255,0.18)" />
      <VSvg><g transform={`translate(${540 + gl} 1760) scale(3.0)`}><Baby x={0} y={0} s={1} eyes={0.1 + 0.9 * open} mouth="o" onesie="#3a4a6a" /></g></VSvg>
      <div style={{position: 'absolute', top: 120, left: gl, right: 0}}><Big size={110} color="#fff">WAIT…</Big></div>
      <Pop at={r(19.6)} y={420}><Big size={80} color={CY} glow="rgba(127,227,255,0.6)">IT GETS WEIRD</Big></Pop>
    </Fade>
  );
};
const CanRemember: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const face = ramp(f, r(23.2), r(23.8)); const voice = f >= r(24.4) && f < r(25.5); const kick = f >= r(25.5) ? Math.max(0, Math.sin((f - r(25.5)) / 3)) : 0; const spin = f >= r(25.5) ? (f - r(25.5)) * 3 : 0;
  const net = ramp(f, r(21.0), r(27.0));
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #3a2a4a 0%, #5a3a5a 55%, #7a5040 56%, #5a3a2e 100%)'}} />
      <Glow x={400} y={700} r={600} c="rgba(255,190,140,0.35)" />
      <div style={{position: 'absolute', inset: 0}}><Person x={300} y={1420} s={0.85} look={MOM} mouth={voice ? 'grin' : 'smile'} pose="give" seed={2} talk={voice} /></div>
      <VSvg>
        {voice && [0, 1, 2].map((i) => { const p = ((f - r(24.4)) / 14 + i / 3) % 1; return <path key={i} d={`M ${440 + p * 220} ${720 + p * 120} q 30 40 0 80`} fill="none" stroke={PINK} strokeWidth={8} opacity={1 - p} strokeLinecap="round" />; })}
        <g transform={`translate(800 640) rotate(${Math.sin(spin / 10) * 10})`}><line x1={0} y1={-300} x2={0} y2={0} stroke="#ddd" strokeWidth={4} />{[0, 1, 2].map((k) => <g key={k} transform={`rotate(${spin * 2 + k * 120})`}><line x1={0} y1={0} x2={110} y2={20} stroke="#ddd" strokeWidth={3} /><g transform="translate(110 60)"><path d="M 0 -30 L 26 20 L -26 20 Z" fill={['#ffd23f', '#7fe3ff', '#ff9ec7'][k]} stroke={INK2} strokeWidth={4} /></g></g>)}</g>
        {f >= r(25.5) && <path d={`M 860 1330 Q 960 1050 810 720`} fill="none" stroke={PINK} strokeWidth={5} strokeDasharray="12 8" />}
        <g transform="translate(780 1330)"><Baby x={0} y={0} s={1.05} mouth={face > 0.5 ? 'smile' : 'o'} arm={0.4 + kick * 0.6} onesie="#a8d8b0" flip /></g>
        {face > 0 && <g opacity={face}><path d="M 720 1030 L 400 820" stroke={YEL} strokeWidth={4} strokeDasharray="14 10" /><circle cx={340} cy={750} r={115} fill="none" stroke={YEL} strokeWidth={6} /></g>}
        <g transform="translate(780 1045)">{Array.from({length: 14}).map((_, i) => { const a = random('n' + i) * 6.28, rr = random('m' + i) * 70; const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.8; const on = clamp01(net * 14 - i);
          return <g key={i} opacity={on}><circle cx={x} cy={y} r={6} fill={CY} style={{filter: `drop-shadow(0 0 6px ${CY})`}} />{i > 0 && <line x1={x} y1={y} x2={Math.cos(random('n' + (i - 1)) * 6.28) * random('m' + (i - 1)) * 70} y2={Math.sin(random('n' + (i - 1)) * 6.28) * random('m' + (i - 1)) * 56} stroke={CY} strokeWidth={2.5} opacity={0.8} />}</g>; })}</g>
      </VSvg>
      <Pop at={r(20.8)} y={180}><Big size={100} color="#fff" glow="rgba(127,227,255,0.5)">BABIES <span style={{color: CY}}>CAN</span> REMEMBER</Big></Pop>
      <Pop at={r(23.3)} y={330} x={300}><Chip color={YEL} size={36}>✓ FACES</Chip></Pop>
      <Pop at={r(24.6)} y={330} x={560}><Chip color={PINK} size={36}>✓ VOICES</Chip></Pop>
      <Pop at={r(25.7)} y={330} x={830}><Chip color={CY} size={36}>✓ LEARNING</Chip></Pop>
    </Fade>
  );
};
const WhereGo: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={3} outF={4}>
      <Bg c1="#141a30" c2="#020308" />
      <VSvg>{Array.from({length: 12}).map((_, i) => { const x = 120 + random('wg' + i) * 840; const y = 1300 - f * (6 + random('ws' + i) * 6) - random('wy' + i) * 300; const fadeO = clamp01((y - 200) / 600);
        return <g key={i} transform={`translate(${x + Math.sin(f / 12 + i) * 30} ${y})`} opacity={fadeO}><circle r={60} fill="rgba(255,214,160,0.15)" stroke={AMB} strokeWidth={4} /><circle r={22} fill={['#ff9ec7', '#7fe3ff', '#ffd23f', '#a8e08a'][i % 4]} opacity={0.8} /></g>; })}</VSvg>
      <Pop at={r(27.3)} y={760}><Big size={120} color="#fff" glow="rgba(255,180,100,0.5)">WHERE DO<br />THEY GO?</Big></Pop>
    </Fade>
  );
};
const Hippo: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const zoom = ramp(f, 0, r(30.4), easeOut); const skin = 1 - ramp(f, r(29.6), r(30.5)); const hip = ramp(f, r(29.6), r(30.2)); const build = ramp(f, r(32.6), r(33.8));
  return (
    <Fade d={d} inF={3} outF={4}>
      <Bg c1="#20122a" c2="#040208" />
      <Glow x={540} y={820} r={600} c="rgba(255,120,170,0.2)" />
      <VSvg>
        <g transform={`translate(540 860) scale(${0.75 + 0.55 * zoom}) translate(-540 -860)`}>
          <g opacity={skin}><path d="M 560 380 C 320 380 220 560 230 740 C 236 820 200 860 180 920 C 170 950 210 960 230 970 C 220 1010 240 1040 260 1050 C 250 1090 280 1120 340 1120 C 400 1120 420 1180 430 1300 L 800 1300 C 790 1180 860 1100 880 980 C 910 800 880 380 560 380 Z" fill={SKIN} stroke={INK2} strokeWidth={8} /><circle cx={320} cy={720} r={14} fill={INK2} /></g>
          <Brain x={600} y={760} s={0.72} hip={hip} reveal={1 - skin * 0.8} o={0.35 + 0.65 * (1 - skin)} />
        </g>
        {hip > 0.5 && <g opacity={hip}><line x1={480} y1={830} x2={300} y2={1120} stroke={YEL} strokeWidth={4} /><circle cx={480} cy={830} r={10} fill={YEL} /></g>}
      </VSvg>
      <Pop at={r(29.6)} y={1180} x={330}><Chip color={YEL} size={54}>HIPPOCAMPUS</Chip></Pop>
      <Pop at={r(30.5)} y={180}><Kick color={PINK} size={40}>your memory-maker</Kick></Pop>
      {build > 0 && <div style={{position: 'absolute', left: 240, right: 240, top: 270, height: 60, borderRadius: 30, border: `5px solid ${YEL}`, overflow: 'hidden', background: 'rgba(0,0,0,0.5)'}}>
        <div style={{width: `${30 + 30 * build}%`, height: '100%', background: `repeating-linear-gradient(45deg, ${YEL} 0 24px, #e0a800 24px 48px)`, backgroundPositionX: f * 2}} /></div>}
      {build > 0 && <div style={{position: 'absolute', top: 340, left: 0, right: 0, opacity: build, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 44, color: YEL, letterSpacing: 4}}>STILL UNDER CONSTRUCTION</div>}
    </Fade>
  );
};
const NODES: [number, number][] = Array.from({length: 22}).map((_, i) => [120 + random('nx' + i) * 840, 420 + random('ny' + i) * 860]);
const NewNeurons: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const grow = ramp(f, r(34.8), r(38.4)); const lost = ramp(f, r(37.9), r(39.6));
  const path: [number, number][] = [[140, 1250], [340, 1080], [480, 880], [640, 760], [820, 560]];
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg c1="#0c1e2e" c2="#020508" />
      <Glow x={540} y={850} r={700} c="rgba(127,227,255,0.15)" />
      <VSvg>
        {path.slice(1).map(([x, y], i) => { const [px, py] = path[i]; const broke = clamp01(lost * 4 - i * 0.8);
          return <line key={i} x1={px} y1={py} x2={x} y2={y} stroke={AMB} strokeWidth={10} strokeLinecap="round" opacity={1 - broke * 0.85} strokeDasharray={broke > 0 ? `${30 - 20 * broke} ${10 + 40 * broke}` : undefined} style={{filter: `drop-shadow(0 0 ${10 * (1 - broke)}px ${AMB})`}} />; })}
        <g transform="translate(820 560)" opacity={1 - 0.75 * lost}><circle r={90} fill="rgba(255,179,92,0.18)" stroke={AMB} strokeWidth={6} /><g transform="translate(0 50) scale(0.32)"><Baby x={0} y={0} mouth="smile" /></g></g>
        {NODES.map(([x, y], i) => { const p = clamp01(grow * 1.6 - i / NODES.length); return <Neuron key={i} x={x} y={y} s={0.75} p={p} seed={'nr' + i} c={i % 3 ? CY : '#b49cff'} />; })}
        {NODES.slice(1).map(([x, y], i) => { const [px, py] = NODES[i]; const p = clamp01(grow * 1.6 - (i + 1) / NODES.length - 0.1); if (p <= 0 || Math.hypot(x - px, y - py) > 420) return null;
          return <line key={i} x1={px} y1={py} x2={px + (x - px) * p} y2={py + (y - py) * p} stroke={CY} strokeWidth={2.5} opacity={0.6} />; })}
      </VSvg>
      <Pop at={r(35.1)} y={180}><Big size={110} color={CY} glow="rgba(127,227,255,0.6)">NEW NEURONS</Big></Pop>
      <Pop at={r(36.2)} y={300}><Kick color="#cfe6ff" size={38}>growing incredibly fast</Kick></Pop>
      <Pop at={r(38.2)} y={720} x={640}><Chip color={AMB} size={34}>old memory: harder to reach</Chip></Pop>
    </Fade>
  );
};
const Puzzle: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const third = ramp(f, r(41.0), r(41.8), easeOutBack);
  const piece = (x: number, y: number, c: string, label: string, k: number, dash = false) => (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={clamp01(k)}><rect x={-140} y={-140} width={280} height={280} rx={30} fill={dash ? 'rgba(0,0,0,0.4)' : c} stroke={dash ? YEL : INK2} strokeWidth={8} strokeDasharray={dash ? '22 14' : undefined} />
      <circle cx={140} cy={0} r={44} fill={dash ? 'rgba(0,0,0,0.4)' : c} stroke={dash ? YEL : INK2} strokeWidth={8} />
      <text y={label === '?' ? 50 : 14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={label === '?' ? 160 : 28} fill={dash ? YEL : INK2}>{label}</text></g>);
  return (
    <Fade d={d} inF={3} outF={4}>
      <Bg c1="#1e1a30" c2="#040308" />
      <VSvg>{piece(330, 680, YEL, 'HIPPOCAMPUS', ramp(f, 2, 10, easeOutBack))}{piece(750, 680, CY, 'NEW NEURONS', ramp(f, 6, 14, easeOutBack))}{piece(540, 1060, PINK, '?', 0.6 + 0.4 * third + 0.03 * Math.sin(f / 4), true)}</VSvg>
      <Pop at={r(40.2)} y={230}><Big size={96} color="#fff">THERE'S<br /><span style={{color: PINK}}>MORE.</span></Big></Pop>
    </Fade>
  );
};
const Mirror: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const touch = ramp(f, r(44.2), r(44.8)); const story = ramp(f, r(44.9), r(46.4)); const pan = ramp(f, r(44.9), r(45.8));
  const WORDS2: [string, number, number, number][] = [['MAMA', 220, 560, 42.6], ['DOG', 860, 600, 43.0], ['ME!', 260, 860, 43.5], ['MINE', 840, 900, 43.8]];
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2e3a5a 0%, #4a5a7a 58%, #8a6a52 59%, #6a4e3c 100%)'}} />
      <Glow x={540} y={760} r={600} c="rgba(255,220,170,0.3)" />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-pan * 0}px)`, opacity: 1 - story * 0.85}}>
        <VSvg>
          <g transform="translate(700 860)"><ellipse rx={230} ry={330} fill="#c9a24a" stroke={INK2} strokeWidth={8} /><ellipse rx={200} ry={300} fill="#bfe0f0" /><ellipse rx={200} ry={300} fill="url(#mirr)" opacity={0.5} />
            <defs><linearGradient id="mirr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
            <g opacity={0.85}><Baby x={-10} y={260} s={0.82} mouth={touch > 0.5 ? 'open' : 'o'} touch={touch} onesie="#ffc8a0" flip /></g></g>
          <Baby x={300} y={1320} s={1.1} mouth={touch > 0.5 ? 'open' : 'o'} touch={touch} onesie="#ffc8a0" />
        </VSvg>
        {WORDS2.map(([w, x, y, t], i) => <Pop key={i} at={r(t)} y={y} x={x}><div style={{padding: '14px 26px', borderRadius: 40, background: '#fff', border: `5px solid ${INK2}`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: INK2, transform: `rotate(${(i % 2 ? 1 : -1) * 6}deg)`}}>{w}</div></Pop>)}
      </div>
      {story > 0 && <VSvg o={story}>{[0, 1, 2, 3, 4].map((i) => { const x = 160 + i * 190, y = 820 + Math.sin(i * 1.3) * 120; const p = clamp01(story * 5 - i);
        return <g key={i} opacity={p}>{i > 0 && <line x1={x - 190} y1={820 + Math.sin((i - 1) * 1.3) * 120} x2={x} y2={y} stroke={YEL} strokeWidth={6} />}<rect x={x - 70} y={y - 56} width={140} height={112} rx={10} fill="#f6f1e7" stroke={YEL} strokeWidth={5} /><rect x={x - 58} y={y - 44} width={116} height={70} fill={['#ffb07a', '#7fc8ff', '#a8e08a', '#ff9ec7', '#c9a8ff'][i]} /></g>; })}</VSvg>}
      <Pop at={r(42.4)} y={180}><Big size={100} color="#fff">LANGUAGE</Big></Pop>
      <Pop at={r(43.9)} y={290}><Big size={80} color={PINK} glow="rgba(255,158,199,0.6)">+ SELF-AWARENESS</Big></Pop>
      <Pop at={r(45.2)} y={1130}><Chip color={YEL} size={40}>memories need a story</Chip></Pop>
      <Pop at={r(44.4)} out={r(45.0)} y={1380} x={300}><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, color: '#fff', textShadow: '0 2px 6px #000'}}>mirror test ≈ 18–24 months</div></Pop>
    </Fade>
  );
};
const ROOTS = Array.from({length: 9}).map((_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.33; return {a, L: 380 + random('rl' + i) * 260}; });
const Roots: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const grow = ramp(f, r(49.4), r(52.5)); const glow = ramp(f, r(54.4), r(56.0));
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffb98a 0%, #ffd9a8 38%, #3a2a22 39%, #140c08 100%)'}} />
      <VSvg>
        <rect x={0} y={720} width={W} height={14} fill="#5a8a4a" />
        {ROOTS.map(({a, L}, i) => { const ex = 540 + Math.cos(a + Math.PI) * L * 0.9 * -1, ey = 740 + Math.abs(Math.sin(a)) * L; const mx = 540 + (ex - 540) * 0.4 + Math.sin(i) * 60;
          const dLen = 900; return <g key={i}>
            <path d={`M 540 740 Q ${mx} ${740 + (ey - 740) * 0.5} ${ex} ${ey}`} fill="none" stroke={glow > 0 ? AMB : '#7a5a40'} strokeWidth={14 - i % 3 * 3} strokeLinecap="round" strokeDasharray={dLen} strokeDashoffset={dLen * (1 - grow)} style={{filter: glow > 0 ? `drop-shadow(0 0 ${16 * glow}px ${AMB})` : undefined}} />
            {grow > 0.9 && <g transform={`translate(${ex} ${ey})`} opacity={0.5 + 0.5 * glow}><circle r={34} fill="rgba(255,214,160,0.25)" stroke={AMB} strokeWidth={4} /><circle r={12} fill={['#ff9ec7', '#7fe3ff', '#ffd23f'][i % 3]} /></g>}</g>; })}
      </VSvg>
      <div style={{position: 'absolute', inset: 0}}><Person x={540} y={728} s={0.4} look={ADULT} mouth="smile" seed={3} /></div>
      <Pop at={r(49.2)} y={140}><Big size={64} color={INK2} glow="rgba(255,255,255,0.6)">THE FASCINATING PART</Big></Pop>
      <Pop at={r(51.6)} y={820} x={240}><Chip color={AMB} size={34}>forgotten…</Chip></Pop>
      <Pop at={r(55.1)} y={1300} x={300}><Chip color={PINK} size={42}>EMOTIONS</Chip></Pop>
      <Pop at={r(55.8)} y={1300} x={770}><Chip color={CY} size={42}>BEHAVIOR</Chip></Pop>
      <Pop at={r(54.5)} y={1180}><Kick color={YEL} size={40}>…but still shaping you</Kick></Pop>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const st = [r(57.2), r(57.9), r(58.6), r(59.3)]; const stage = st.filter((t) => f >= t).length - 1; const k = (i: number) => clamp01((f - st[i]) / 8) * (i === stage ? 1 : 0) + (i === stage ? 0 : 0);
  const look = ramp(f, r(59.6), r(60.4)); const x = 540;
  return (
    <Fade d={d} inF={4} outF={0}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a2a52 0%, #ff9a7a 52%, #2a3a5a 53%, #0e1a2e 100%)'}} />
      <Glow x={540} y={980} r={600} c="rgba(255,200,150,0.35)" />
      <VSvg>
        <rect x={0} y={1010} width={W} height={10} fill="#f6d0a8" opacity={0.6} />
        {stage === 0 && <g opacity={k(0)}><Baby x={x} y={1000} s={0.75} walk={1} mouth="open" /></g>}
        <g transform="translate(0 2020) scale(1 -1)" opacity={0.45 * look}><g transform="translate(0 0)"><Baby x={x} y={1000} s={0.75} mouth="smile" arm={0.6} /></g></g>
      </VSvg>
      <div style={{position: 'absolute', inset: 0}}>
        {stage === 1 && <div style={{opacity: k(1)}}><Person x={x} y={1000} s={0.34} look={CHILD} mouth="grin" seed={4} /></div>}
        {stage === 2 && <div style={{opacity: k(2)}}><Person x={x} y={1000} s={0.44} look={TEEN} mouth="smile" seed={5} /></div>}
        {stage >= 3 && <div style={{opacity: clamp01((f - st[3]) / 8)}}><Person x={x} y={1000} s={0.5} look={ADULT} mouth="smile" seed={6} gaze={0.5} /></div>}
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(14,26,46,0.5) 60%, rgba(14,26,46,0.2) 100%)'}} />
      <Pop at={r(57.3)} out={r(59.1)} y={240}><Kick color="#ffe2c8" size={40}>the years you remember least</Kick></Pop>
      <Pop at={r(59.2)} y={250}><Big size={76} color="#fff" glow="rgba(255,180,120,0.6)">FORGOTTEN,<br />BUT NOT<br /><span style={{color: YEL}}>MEANINGLESS.</span></Big></Pop>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 5.6, Hook], [5.6, 9.8, NewWorld], [9.8, 15.9, Firsts], [15.9, 18.8, Timeline], [18.8, 20.6, Weird], [20.6, 27.1, CanRemember],
  [27.1, 29.3, WhereGo], [29.3, 34.6, Hippo], [34.6, 39.9, NewNeurons], [39.9, 42.2, Puzzle], [42.2, 49.0, Mirror], [49.0, 57.0, Roots], [57.0, 62, Ending],
];

export const Short03Baby: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.5) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / SHORT03_DUR) * 100}%`, background: YEL, boxShadow: `0 0 16px ${YEL}`}} />
      {withAudio && <Audio src={staticFile('short03/full_mix.wav')} />}
    </AbsoluteFill>
  );
};
