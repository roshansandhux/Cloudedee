// doc02 Short 1 – "It Sees You" (1080×1920, 30 fps). Narrator Hope, timed from words.json.
// POV dive → the eye (≈27 cm, Nilsson et al. 2012) → giant squid (≈12–13 m, Smithsonian) → sperm whale (≈16 m, >40 t, NOAA)
// → the eye can spot plankton glow stirred up by a whale > 120 m away (Nilsson et al. 2012 hypothesis) → "the hunted" → CTA to the full doc.
// The scenes are drawn in the doc02 1920×1080 "world" (sea kit) and framed vertically by <World>.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../../doc/lib';
import {Ocean, MarineSnow, Bio, GlowCloud, Sonar, Squid, BigEye, Whale, Beam} from '../../../doc/sea';
import WORDS from './words.json';

export const DOC02_SHORT1_DUR = 70 * 30;
const W = 1080, H = 1920, S0 = H / 1080;
const sec = (s: number) => Math.round(s * 30);
type Wd = {word: string; start: number; end: number};
const WD = WORDS as Wd[];
type SP = {d: number; o: number};

/** shows the 1920×1080 world, centred on (cx, cy), scaled to fill the 9:16 frame */
const World: React.FC<{cx?: number; cy?: number; zoom?: number; children: React.ReactNode; rot?: number}> = ({cx = 960, cy = 540, zoom = 1, children, rot = 0}) => {
  const s = S0 * zoom;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${W / 2}px,${H / 2}px) rotate(${rot}deg) scale(${s}) translate(${-cx}px,${-cy}px)`}}>{children}</div>
    </AbsoluteFill>
  );
};
const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) => <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible', opacity: o}}>{children}</svg>;
const Fade: React.FC<{d: number; children: React.ReactNode; inF?: number; outF?: number}> = ({d, children, inF = 8, outF = 8}) => {
  const f = useCurrentFrame(); const o = Math.min(inF ? ramp(f, 0, inF) : 1, outF ? 1 - ramp(f, d - outF, d) : 1);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
const Pop: React.FC<{at: number; out?: number; y: number; children: React.ReactNode; x?: number}> = ({at, out, y, children, x = W / 2}) => {
  const f = useCurrentFrame(); if (f < at) return null; const t = ramp(f, at, at + 12, easeOutBack); const o = clamp01((f - at) / 6) * (out !== undefined ? 1 - ramp(f, out, out + 8) : 1);
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - t) * 30}px) scale(${0.6 + 0.4 * t})`, opacity: o}}>{children}</div>;
};
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string; glow?: string}> = ({children, size = 120, color = T.text, glow = 'rgba(100,200,255,0.5)'}) => (
  <div style={{width: 1000, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: -1, textShadow: `0 6px 0 rgba(0,0,0,0.55), 0 0 60px ${glow}`}}>{children}</div>
);
const Kick: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = T.cyan, size = 36}) => (
  <div style={{fontFamily: F.head, fontWeight: 800, fontSize: size, letterSpacing: 8, color, textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'center', textShadow: '0 2px 14px rgba(0,0,0,0.9)'}}>{children}</div>
);
const Chip: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = T.gold}) => (
  <div style={{padding: '14px 30px', borderRadius: 18, border: `3px solid ${color}`, background: 'rgba(3,10,20,0.72)', fontFamily: F.head, fontWeight: 900, fontSize: 50, color, whiteSpace: 'nowrap', boxShadow: `0 0 40px ${color}44`}}>{children}</div>
);

// ---------------------------------------------------------------- captions (3-word chunks, current word gold)
const BRK = new Set(['ocean', 'meters', 'blue', 'die', 'dark', 'here', 'reaches', 'ball', 'food', 'it', 'squid', 'bus', 'arms', 'teeth', 'afraid', 'diving', 'long', 'tons', 'sonar', 'up', 'away', 'chance', 'Disappear', 'hunter', 'hunted', 'channel', 'title']);
const chunks: Wd[][] = (() => { const out: Wd[][] = []; let cur: Wd[] = []; WD.forEach((w) => { cur.push(w); if (cur.length >= 3 || BRK.has(w.word)) { out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30;
  const i = chunks.findIndex((ch, k) => t >= ch[0].start - 0.05 && t < Math.min((chunks[k + 1]?.[0].start ?? 99) - 0.05, ch[ch.length - 1].end + 0.6));
  if (i < 0) return null; const c = chunks[i];
  const k = ramp(f, sec(c[0].start) - 2, sec(c[0].start) + 4, easeOutBack);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1330, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 64, lineHeight: 1.1}}>
      {c.map((w, j) => { const on = t >= w.start - 0.03; return <span key={j} style={{display: 'inline-block', margin: '0 10px', color: on ? (t < w.end + 0.08 ? T.gold : T.text) : 'rgba(238,242,247,0.35)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 4px 0 #000'}}>{w.word.toUpperCase()}</span>; })}
    </div>
  );
};

// ---------------------------------------------------------------- 1. POV: you are sinking (0 – 13.9 s)
const Sink: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const m = keys(f, [[0, 4], [r(3.1), 50], [r(6.2), 200], [r(10.0), 600], [d, 640]]);
  const torch = ramp(f, r(11.7), r(12.4));
  const fall = f * (2.2 + m / 120); // marine snow streams up past us while we sink
  return (
    <Fade d={d} inF={0} outF={10}>
      <World cy={540} zoom={1.02 + f / d * 0.06}>
        <Ocean depth={m} rays={clamp01(1 - m / 230) * 1.2} />
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${-(fall % 1080)}px)`}}><MarineSnow seed="sk" o={0.5 + clamp01(m / 300)} speed={0} /><div style={{position: 'absolute', top: 1080, left: 0, right: 0, height: 1080}}><MarineSnow seed="sk" o={0.5 + clamp01(m / 300)} speed={0} /></div></div>
        <Bio seed="skb" o={clamp01((m - 350) / 250)} n={12} area={[600, 100, 720, 900]} />
        <Svg><Beam x={960} y={1150} ang={-90} len={900} spread={14} o={torch * 0.8} /></Svg>
      </World>
      {/* our own breath bubbles rising */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 7}).map((_, i) => { const t = ((f + i * 11) % 75) / 75; return <circle key={i} cx={760 + Math.sin(t * 8 + i) * 30 + i * 9} cy={1800 - t * 1900} r={10 + t * 16} fill="none" stroke="rgba(220,245,255,0.55)" strokeWidth={3} opacity={(1 - t) * clamp01(1 - m / 700)} />; })}
      </svg>
      {/* dive-mask frame */}
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 62% 52% at 50% 46%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.92) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center'}}>
        <div style={{fontFamily: F.mono, fontWeight: 600, fontSize: 150, color: T.text, textShadow: `0 0 50px ${m > 300 ? 'rgba(120,150,255,0.6)' : 'rgba(100,220,255,0.6)'}, 0 6px 0 rgba(0,0,0,0.6)`}}>{Math.round(m)} m</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 32, letterSpacing: 10, color: T.cyan, marginTop: 6, opacity: 0.85}}>DEPTH</div>
      </div>
      <Pop at={r(4.5)} out={r(6.0)} y={620}><Kick>the water turns blue</Kick></Pop>
      <Pop at={r(7.9)} out={r(9.8)} y={620}><Kick color="#9fb4ff">sunlight dying</Kick></Pop>
      <Pop at={r(11.7)} y={620}><Kick color={T.gold}>almost total darkness</Kick></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 2. the eye (13.9 – 28.5 s)
const Eye: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const shadow = ramp(f, 0, r(19.6));
  const eye = ramp(f, r(19.9), r(21.0), easeOut);
  const rr = 150 + 120 * eye + f * 0.12;
  const pupil = keys(f, [[r(19.9), 0.25], [r(21.5), 0.7], [r(24.5), 0.7], [r(26.5), 0.95]]);
  const look = keys(f, [[r(24.4), 0], [r(25.4), -1]]);
  return (
    <Fade d={d} inF={10} outF={6}>
      <World zoom={1 + eye * 0.05}>
        <Ocean depth={820} />
        <MarineSnow seed="e" o={0.8} light={[960, 600, 420]} />
        <Bio seed="eb" n={16} o={0.7} area={[650, 80, 620, 920]} />
        <Svg o={1 - eye}>
          <Beam x={960} y={1150} ang={-90} len={1100} spread={13} o={0.7} />
          <Squid x={1500 - shadow * 1100} y={420 + Math.sin(f / 40) * 20} s={1.2} dark={0.9} o={0.25 + shadow * 0.35} spread={0.15} rim={0.3} pupil={0.6} />
        </Svg>
        <div style={{position: 'absolute', inset: 0, opacity: eye}}>
          <BigEye x={960} y={540} r={rr} pupil={pupil} look={[0, look * 0.9]} reflect={<g><circle cx={960 + rr * 0.15} cy={540 + rr * 0.2} r={rr * 0.06} fill="#fffbe0" opacity={0.55} /><path d={`M ${960 + rr * 0.08} ${540 + rr * 0.32} l ${rr * 0.07} ${-rr * 0.12} l ${rr * 0.07} ${rr * 0.12} Z`} fill="#fffbe0" opacity={0.18} /></g>} />
        </div>
      </World>
      <Pop at={r(15.7)} out={r(19.6)} y={330}><Kick color="#9fb4ff">no sunlight reaches here</Kick></Pop>
      <Pop at={r(21.0)} out={r(24.3)} y={300}><Chip>⚽ SOCCER-BALL EYE</Chip></Pop>
      <Pop at={r(21.6)} out={r(24.3)} y={420}><Kick color={T.cyan} size={32}>≈ 27 cm · biggest eye on Earth</Kick></Pop>
      <Pop at={r(22.9)} out={r(24.3)} y={1100}><Kick color={T.muted} size={30}>not looking for food…</Kick></Pop>
      <Pop at={r(25.6)} y={300}><Big size={92} color={T.text} glow="rgba(255,80,80,0.5)">IT'S WATCHING<br /><span style={{color: T.red}}>FOR ITS HUNTER</span></Big></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 3. the giant squid (28.5 – 37.8 s)
const SquidReveal: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const reveal = ramp(f, 0, 18, easeOut);
  const zoomS = ramp(f, r(33.0), r(34.0), easeOut) * (1 - ramp(f, r(35.6), r(36.4), easeOut));
  const afraid = ramp(f, r(35.9), r(36.6));
  const shiver = afraid * Math.sin(f * 1.7) * 3;
  return (
    <Fade d={d} inF={4} outF={8}>
      <World cy={keys(f, [[0, 470], [r(30.2), 540]]) + zoomS * 20} zoom={1 + zoomS * 1.4}>
        <Ocean depth={760} glowColor="rgba(160,40,40,0.25)" glow={[960, 520]} />
        <MarineSnow seed="sq" o={0.7} />
        <Svg>
          <g opacity={reveal}>
            <Squid x={960 + shiver} y={360 + Math.sin(f / 35) * 12} s={0.78} rot={-90} spread={0.3 + afraid * 0.3} reach={0.15} reachLen={720} suckers seed={4} pupil={0.55 + afraid * 0.4} eyeGlow={0.3} rim={1} />
          </g>
        </Svg>
      </World>
      <div style={{opacity: 1 - zoomS}}>
        <Pop at={r(28.5)} out={r(30.0)} y={260}><Big size={118}>THE GIANT SQUID</Big></Pop>
        <Pop at={r(30.2)} out={r(31.9)} y={260}><Chip>≈ 12–13 m · A SCHOOL BUS</Chip></Pop>
        <Pop at={r(32.0)} out={r(33.1)} y={260}><Chip color={T.cyan}>8 ARMS + 2 TENTACLES</Chip></Pop>
      </div>
      <Pop at={r(33.4)} out={r(35.5)} y={260}><Chip color={T.red}>SUCKERS RINGED WITH TEETH</Chip></Pop>
      <Pop at={r(36.6)} y={260}><Big size={110} color={T.text} glow="rgba(150,180,255,0.4)">…AND IT'S AFRAID</Big></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 4. the sperm whale dives (37.8 – 49.0 s)
const WhaleDive: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const hy = keys(f, [[0, -420], [r(41.0), 420], [d, 640]], easeOut);
  const dark = ramp(f, r(47.0), r(48.0));
  return (
    <Fade d={d} inF={8} outF={6}>
      <World cy={540} zoom={1.0}>
        <Ocean depth={keys(f, [[0, 300], [d, 700]])} />
        <MarineSnow seed="wh" o={0.8} speed={1.6} />
        <Svg>
          <Whale x={960} y={hy} s={0.62} rot={-90} speed={1.4} dark={0.15 + dark * 0.6} />
        </Svg>
        <div style={{position: 'absolute', inset: 0}}><Sonar x={960} y={hy + 40} dir={90} every={7} from={r(44.4)} to={r(47.0)} spread={42} reach={700} /></div>
      </World>
      <Pop at={r(37.9)} out={r(40.9)} y={270}><Big size={100} glow="rgba(140,200,255,0.4)">SPERM WHALE<br /><span style={{fontSize: 52, color: T.cyan}}>diving into the dark</span></Big></Pop>
      <Pop at={r(41.1)} out={r(44.4)} y={260}><Chip>16 m LONG</Chip></Pop>
      <Pop at={r(42.8)} out={r(44.4)} y={380}><Chip color={T.cyan}>40+ TONS</Chip></Pop>
      <Pop at={r(44.6)} out={r(47.0)} y={300}><Kick color="#b9f1ff" size={44}>click · click · click</Kick></Pop>
      <Pop at={r(47.1)} y={300}><Big size={92} glow="rgba(0,0,0,0)">CAN'T SEE<br />IN THE DARK</Big></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 5. the glow – early warning (49.0 – 55.0 s)
const Glow: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const glow = ramp(f, r(50.7), r(51.6));
  const meas = ramp(f, r(52.7), r(54.0), easeOut);
  return (
    <Fade d={d} inF={6} outF={6}>
      <World cy={540}>
        <Ocean depth={900} />
        <MarineSnow seed="gl" o={0.6} />
        <Svg>
          <Whale x={830} y={235} s={0.28} dark={0.75} />
          <Squid x={960} y={900} s={0.5} rot={-90} flip spread={0.2} pupil={0.5 + glow * 0.4} eyeGlow={0.6} seed={6} />
        </Svg>
        <GlowCloud cx={960} cy={232} rx={170} ry={62} o={glow} seed="wg" n={140} />
        <Bio seed="glb" n={24} o={glow} area={[800, 170, 320, 140]} rate={2} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <line x1={700} y1={300} x2={700} y2={300 + 500 * meas} stroke={T.gold} strokeWidth={4} strokeDasharray="14 10" />
          {meas > 0.98 && <><line x1={682} y1={300} x2={718} y2={300} stroke={T.gold} strokeWidth={4} /><line x1={682} y1={800} x2={718} y2={800} stroke={T.gold} strokeWidth={4} /></>}
        </svg>
      </World>
      <Pop at={r(49.0)} out={r(50.6)} y={300}><Kick color={T.cyan} size={44}>but that eye…</Kick></Pop>
      <Pop at={r(50.8)} y={1150}><Kick color="#7fe3ff" size={34}>plankton glow when disturbed</Kick></Pop>
      <Pop at={r(53.2)} y={300}><Chip>120+ m AWAY</Chip></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 6. one chance: disappear (55.0 – 59.3 s)
const Vanish: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const go = ramp(f, r(57.6), r(58.6), (x) => x * x);
  return (
    <Fade d={d} inF={4} outF={2}>
      <World cy={540} zoom={1.1}>
        <Ocean depth={950} />
        <MarineSnow seed="vn" o={0.6 * (1 - go)} />
        <Svg>
          <Squid x={960 + go * 120} y={520 + go * 900} s={0.7 * (1 - go * 0.5)} rot={-90 + go * 20} spread={0.05} pupil={0.95} eyeGlow={0.4 * (1 - go)} o={1 - go} seed={7} speed={1 + go * 3} />
        </Svg>
      </World>
      <AbsoluteFill style={{background: '#000', opacity: go * 0.85}} />
      <Pop at={r(55.4)} out={r(57.5)} y={320}><Kick color={T.text} size={46}>one chance</Kick></Pop>
      <Pop at={r(57.7)} y={320}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, letterSpacing: 12 + go * 30, opacity: 1 - ramp(f, r(58.6), r(59.2))}}>VANISH</div></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 7. the hunted (59.3 – 63.8 s)
const Hunted: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const swap = ramp(f, r(62.4), r(62.9), easeOut);
  return (
    <Fade d={d} inF={12} outF={8}>
      <World zoom={1.0 + f / d * 0.08}>
        <Ocean depth={1000} />
        <MarineSnow seed="hn" o={0.6} />
        <div style={{position: 'absolute', inset: 0, opacity: 0.55}}><BigEye x={960} y={560} r={230} pupil={0.9} glint={0.6} /></div>
      </World>
      <Pop at={r(60.4)} y={330}><Big size={96} color={T.muted} glow="rgba(0,0,0,0)"><span style={{textDecoration: swap > 0.5 ? 'line-through' : 'none', textDecorationColor: T.red}}>THE MONSTER<br />IS THE HUNTER</span></Big></Pop>
      <Pop at={r(62.5)} y={1080}><Big size={130} color={T.red} glow="rgba(255,60,60,0.6)">THE HUNTED</Big></Pop>
    </Fade>
  );
};

// ---------------------------------------------------------------- 8. CTA (63.8 – 70 s)
const Cta: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} inF={8} outF={0}>
      <World cy={540}>
        <Ocean depth={780} glowColor="rgba(40,110,170,0.3)" glow={[960, 520]} />
        <MarineSnow seed="ct" o={0.7} />
        <Bio seed="ctb" n={14} o={0.8} area={[650, 100, 620, 880]} />
        <Svg><Squid x={960} y={660} s={0.55} rot={-90} spread={0.3} reach={0.1} reachLen={600} seed={9} eyeGlow={0.5} /></Svg>
      </World>
      <Pop at={2} y={150}><Kick color={T.gold} size={40}>the full story</Kick></Pop>
      <Pop at={r(64.5)} y={400}><Big size={80}>WHY YOU'D NEVER WANT<br />TO MEET A GIANT SQUID</Big></Pop>
      <Pop at={r(65.9)} y={1190}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, background: '#e8322e', padding: '18px 40px', borderRadius: 20, boxShadow: '0 0 40px rgba(232,50,46,0.5)'}}>▶ WATCH THE FULL VIDEO</div></Pop>
      <Pop at={r(66.3)} y={1580 + bob}><div style={{fontSize: 110, color: T.gold, textShadow: '0 0 30px rgba(242,184,75,0.6)'}}>↓</div></Pop>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 13.9, Sink], [13.9, 28.45, Eye], [28.45, 37.75, SquidReveal], [37.75, 48.95, WhaleDive], [48.95, 54.95, Glow],
  [54.95, 59.25, Vanish], [59.25, 63.85, Hunted], [63.85, 70, Cta],
];

export const Doc02Short1: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#02060c', overflow: 'hidden'}}>
      {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
      <Captions />
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(f / DOC02_SHORT1_DUR) * 100}%`, background: T.cyan, boxShadow: `0 0 16px ${T.cyan}`}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)'}} />
      {withAudio && <Audio src={staticFile('doc02/short1_mix.wav')} />}
    </AbsoluteFill>
  );
};
