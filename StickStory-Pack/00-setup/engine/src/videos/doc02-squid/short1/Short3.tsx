// doc02 Short 3 – "The First Photos" (2004). 1080×1920, narrator Hope, timed from words3.json.
// Facts: Kubodera & Mori 2005, Proc. R. Soc. B 272: 30 Sep 2004 off the Ogasawara Islands (≈ 1,000 km / 600 mi south of Tokyo),
// camera + bait at ≈ 900 m, a photo every 30 s, the squid was snagged for more than 4 h, broke free leaving a ≈ 5.5 m tentacle;
// first images of a live giant squid in its natural habitat, showing it as an active predator.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut} from '../../../doc/lib';
import {Ocean, MarineSnow, Bio, Squid, SEA, limb} from '../../../doc/sea';
import {W, sec, Wd, SP, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, CtaCard, Chrome} from './vkit';
import WORDS from './words3.json';

export const DOC02_SHORT3_DUR = 65 * 30;
const WD = WORDS as Wd[];
const Captions = makeCaptions(WD, ['2004', 'Tokyo', 'scientists', 'Pacific', 'deep', 'wait', 'it', 'seconds', 'appears', 'bait', 'go', 'line', 'free', 'does', 'behind', 'long', 'gripping', 'knew', 'drifter', 'hunter', 'century', 'home', 'channel', 'title']);
const MONO = '"JetBrains Mono", "Courier New", monospace';

// ---------------------------------------------------------------- pieces
const Boat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame(); const bob = Math.sin(f / 16) * 6;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${Math.sin(f / 20) * 1.5}) scale(${s})`}>
      <path d="M -260 -10 L 250 -10 L 200 70 L -220 70 Z" fill="#eef1f2" stroke="#1d2a33" strokeWidth={5} />
      <rect x={-260} y={40} width={460} height={14} fill="#c8372f" />
      <rect x={-120} y={-90} width={200} height={80} rx={8} fill="#f6f7f8" stroke="#1d2a33" strokeWidth={5} />
      {[-90, -40, 10].map((wx) => <rect key={wx} x={wx} y={-74} width={34} height={28} rx={4} fill="#5c8fb0" />)}
      <line x1={150} y1={-10} x2={150} y2={-170} stroke="#1d2a33" strokeWidth={8} /><line x1={150} y1={-170} x2={300} y2={-120} stroke="#1d2a33" strokeWidth={6} />
      <circle cx={300} cy={-120} r={10} fill="#1d2a33" />
    </g>
  );
};
/** camera rig: frame, camera box, strobe, bait jar below */
const Rig: React.FC<{x: number; y: number; s?: number; flash?: number}> = ({x, y, s = 1, flash = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-50} y={-40} width={100} height={70} rx={10} fill="#2b3640" stroke="#9fb4c8" strokeWidth={3} />
    <circle cx={0} cy={-5} r={20} fill="#0b1118" stroke="#9fb4c8" strokeWidth={3} /><circle cx={-6} cy={-11} r={6} fill="#5a7a90" />
    <rect x={60} y={-30} width={36} height={40} rx={6} fill="#e9eef2" opacity={0.6 + flash * 0.4} />
    {flash > 0 && <circle cx={78} cy={-10} r={220 * flash} fill="rgba(240,250,255,0.35)" />}
    <line x1={0} y1={30} x2={0} y2={140} stroke="#cfd8de" strokeWidth={3} />
    <ellipse cx={0} cy={160} rx={26} ry={20} fill="#d58a6a" stroke="#6b3a2a" strokeWidth={3} />
  </g>
);
const flashAt = (f: number, start: number, every = 44) => { if (f < start) return 0; const k = (f - start) % every; return k < 5 ? 1 - k / 5 : 0; };

/** polaroid-style deep-sea photo with a timestamp */
const Photo: React.FC<{x: number; y: number; rot: number; t: string; stage: number; seed: number; at: number}> = ({x, y, rot, t, stage, seed, at}) => {
  const f = useCurrentFrame(); if (f < at) return null; const k = ramp(f, at, at + 8, easeOut);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 460, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1.3 - 0.3 * k})`, opacity: k, background: '#f3efe6', padding: '18px 18px 60px', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
      <svg viewBox="560 200 800 800" width={424} height={424} style={{display: 'block', background: '#02060b'}}>
        <rect x={560} y={200} width={800} height={800} fill="#03101a" />
        <radialGradient id={'ph' + seed}><stop offset="0" stopColor="rgba(160,200,220,0.35)" /><stop offset="1" stopColor="rgba(0,0,0,0)" /></radialGradient>
        <circle cx={960} cy={560} r={420} fill={`url(#ph${seed})`} />
        {stage > 0 && <Squid x={1100 - (stage > 1 ? 60 : 0)} y={600} s={0.9} rot={-20} spread={stage > 1 ? 0.1 : 0.5} reach={stage > 1 ? 0.8 : 0} reachLen={420} seed={seed} dark={stage > 1 ? 0 : 0.4} />}
        <ellipse cx={720} cy={560} rx={24} ry={18} fill="#d58a6a" />
        <line x1={720} y1={200} x2={720} y2={540} stroke="#8fa3b2" strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 24, bottom: 14, fontFamily: MONO, fontSize: 26, color: '#3a3a3a'}}>30.09.2004 · {t}</div>
    </div>
  );
};

// ---------------------------------------------------------------- scenes
const Surface: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const drop = ramp(f, r(5.9), d, easeOut);
  return (
    <Fade d={d} inF={0} outF={4}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 900, background: 'linear-gradient(180deg, #2f7fbf, #9fd3ea)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, bottom: 0, background: 'linear-gradient(180deg, #1f6f9a, #062a44 60%, #020b14)'}} />
      <VSvg>
        <circle cx={190} cy={640} r={70} fill="#fff6d8" opacity={0.9} />
        {Array.from({length: 16}).map((_, i) => { const y = 910 + i * i * 3; return <path key={i} d={`M -40 ${y} ` + Array.from({length: 14}).map((__, k) => `Q ${k * 90 + 5} ${y - 6 + Math.sin(f / 10 + i + k) * 4} ${k * 90 + 45} ${y} T ${k * 90 + 90} ${y}`).join(' ')} fill="none" stroke={`rgba(255,255,255,${0.25 - i * 0.012})`} strokeWidth={2} />; })}
        <Boat x={470} y={880} s={1.05} />
        <line x1={785} y1={757} x2={785} y2={930 + drop * 900} stroke="#e8eef2" strokeWidth={3} />
        <Rig x={785} y={1000 + drop * 900} s={1} />
      </VSvg>
      <Pop at={3} y={300}><Big size={130}>SEPT 2004</Big></Pop>
      <Pop at={r(1.8)} y={450}><Kick color="#ffffff" size={38}>Ogasawara Islands · Japan</Kick></Pop>
      <Pop at={r(3.6)} y={520}><Kick color={T.gold} size={32}>≈ 600 miles south of Tokyo</Kick></Pop>
    </Fade>
  );
};
const Descent: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const m = Math.round(keys(f, [[0, 40], [r(8.3), 900]], easeOut));
  const wait = ramp(f, r(15.0), d);
  return (
    <Fade d={d} inF={4} outF={0}>
      <World cy={540}><Ocean depth={Math.min(m, 900)} /><MarineSnow seed="d3" speed={1 + (1 - ramp(f, 0, r(8.3))) * 4} /></World>
      <VSvg><line x1={540} y1={0} x2={540} y2={860} stroke="#cfd8de" strokeWidth={3} /><Rig x={540} y={900} s={1.6} /></VSvg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 150, color: '#e8f6ff', textShadow: '0 0 40px rgba(80,200,255,0.5)'}}>{m} m</div>
      <Pop at={r(8.9)} out={r(10.6)} y={410}><Kick color={T.cyan} size={36}>Pacific Ocean · no sunlight</Kick></Pop>
      <Pop at={r(10.6)} out={r(13.6)} y={560}><Big size={80} color={T.text}>NEVER PHOTOGRAPHED<br />ALIVE IN THE DEEP</Big></Pop>
      <Pop at={r(14.0)} y={1180} x={680}><Chip color={T.gold} size={40}>BAIT</Chip></Pop>
      {wait > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.dim ?? '#9fb4c8', opacity: wait}}>…wait…</div>}
    </Fade>
  );
};
const Grab: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const jerk = f > r(17.0) ? Math.sin(f * 2.3) * 22 * Math.exp(-(f - r(17.0)) / 14) : 0;
  const fl = flashAt(f, r(19.0), 30);
  return (
    <Fade d={d} inF={0} outF={4}>
      <World cy={540}><Ocean depth={900} /><MarineSnow seed="g3" /></World>
      <VSvg><g transform={`translate(${jerk},${Math.abs(jerk)})`}><line x1={540} y1={0} x2={540} y2={860} stroke="#cfd8de" strokeWidth={3} /><Rig x={540} y={900} s={1.6} flash={fl} /></g>
        {f > r(17.0) && <g opacity={ramp(f, r(17.0), r(17.6))}><path d={limb(1150, 1560, 215, 520 + ramp(f, r(17.0), r(17.8)) * 260, 26, -30, 6, f / 8, 30, 0.6).d} fill={SEA.squid[1]} /></g>}
      </VSvg>
      <AbsoluteFill style={{background: '#eaf6ff', opacity: fl * 0.6}} />
      <Pop at={r(17.0)} y={330}><Big size={130} color={T.red} glow="rgba(255,60,60,0.5)">SOMETHING<br />GRABS IT</Big></Pop>
      <Pop at={r(19.0)} y={560}><Kick color="#ffffff" size={46}>click</Kick></Pop>
      <Pop at={r(20.2)} y={1150}><Chip color={T.cyan}>📷 EVERY 30 SECONDS</Chip></Pop>
    </Fade>
  );
};
const Photos: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #1b2a35, #070b10)'}} />
      <Photo x={330} y={600} rot={-6} t="09:15:30" stage={0} seed={31} at={0} />
      <Photo x={760} y={680} rot={5} t="09:16:00" stage={1} seed={32} at={r(22.9)} />
      <Photo x={540} y={980} rot={-2} t="09:16:30" stage={2} seed={33} at={r(24.5)} />
      <Pop at={r(21.6)} out={r(22.9)} y={180}><Kick color="#ffffff" size={40}>in the dark…</Kick></Pop>
      <Pop at={r(23.0)} y={180}><Big size={90} color={T.red} glow="rgba(255,60,60,0.5)">A GIANT RED SHAPE</Big></Pop>
      <Pop at={r(27.8)} y={1250}><Big size={84} color={T.text}>IT DOESN'T LET GO</Big></Pop>
    </Fade>
  );
};
const Fight: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const mins = Math.floor(keys(f, [[r(29.4), 0], [r(36.6), 253]]));
  const pull = Math.sin(f / 5) * 18 + Math.sin(f / 2.3) * 6; const twist = f > r(33.0) ? Math.sin(f / 4) * 14 : 0;
  const vib = Math.sin(f * 3.1) * 4;
  return (
    <Fade d={d} inF={4} outF={0}>
      <World cx={1060} cy={540} zoom={1.05}>
        <Ocean depth={900} /><MarineSnow seed="f3" />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <path d={`M 860 0 Q ${870 + vib} 260 ${880 + pull} 500`} stroke="#dfe7ec" strokeWidth={4} fill="none" />
          <g transform={`translate(${pull},0) rotate(${twist} 1000 560)`}><Squid x={960} y={560} s={0.75} rot={-15} spread={0.12} reach={0.9} reachLen={300} seed={34} pupil={0.8} rim={0.9} /></g>
        </svg>
      </World>
      <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 120, color: '#ffe6a8', textShadow: '0 0 40px rgba(242,184,75,0.5)'}}>{Math.floor(mins / 60)}h {String(mins % 60).padStart(2, '0')}m</div>
      <Pop at={r(29.5)} out={r(32.3)} y={380}><Kick color={T.gold} size={40}>more than four hours</Kick></Pop>
      <Pop at={r(32.4)} out={r(33.1)} y={1180}><Big size={110}>PULLING.</Big></Pop>
      <Pop at={r(33.1)} out={r(34.4)} y={1180}><Big size={110}>TWISTING.</Big></Pop>
      <Pop at={r(34.4)} y={1180}><Big size={80} color={T.red} glow="rgba(255,60,60,0.5)">TRYING TO TEAR FREE</Big></Pop>
    </Fade>
  );
};
const Snap: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const fl = 1 - ramp(f, 0, 8); const away = ramp(f, 0, r(39.5), easeOut);
  const lay = ramp(f, r(39.8), r(40.4)); const meas = ramp(f, r(40.8), r(42.0), easeOut);
  return (
    <Fade d={d} inF={0} outF={6}>
      <AbsoluteFill style={{opacity: 1 - lay}}>
        <World cx={1020} cy={540}><Ocean depth={900} /><MarineSnow seed="s3" />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <g opacity={1 - away}><Squid x={1000 + away * 500} y={560 + away * 200} s={0.75 * (1 - away * 0.5)} rot={-15} spread={0.4} seed={34} /></g>
            <path d={`M 860 0 Q 870 260 ${880 - away * 40} ${500 - away * 200}`} stroke="#dfe7ec" strokeWidth={4} fill="none" />
            <path d={limb(880 - away * 40, 500 - away * 200, 100, 360, 14, 30, 8, f / 6, 26, 0.6).d} fill={SEA.squid[1]} />
          </svg></World>
        <Pop at={2} y={330}><Big size={150} color={T.text}>SNAP.</Big></Pop>
        <Pop at={r(38.2)} y={480}><Kick color={T.gold} size={40}>but it leaves something behind</Kick></Pop>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: fl * 0.8}} />
      {lay > 0 && <AbsoluteFill style={{opacity: lay, background: 'linear-gradient(180deg, #c9d4da, #8fa1ad)'}}>
        <VSvg>
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={160 * i} x2={W} y2={160 * i + 40} stroke="rgba(60,70,80,0.15)" strokeWidth={4} />)}
          <g transform="translate(300 230)"><path d={limb(0, 0, 90, 1100 * meas, 30, 6, 3, f / 20, 34, 1.4, 0.4).d} fill={SEA.squid[0]} stroke="#3a0e10" strokeWidth={3} /></g>
          {f >= r(43.0) && Array.from({length: 10}).map((_, i) => { const y = 1100 + i * 22; return <circle key={i} cx={300 + (i % 2 ? 12 : -12)} cy={y} r={9 + Math.sin(f / 4 + i) * 2} fill="#f4c6b4" stroke="#7a2020" strokeWidth={2} opacity={meas} />; })}
          <line x1={560} y1={230} x2={560} y2={230 + 1100 * meas} stroke="#1d2a33" strokeWidth={5} strokeDasharray="16 10" />
        </VSvg>
        <Pop at={r(41.0)} y={700} x={790}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: '#1d2a33', textAlign: 'center', lineHeight: 1, whiteSpace: 'nowrap'}}>5.5 m<br /><span style={{fontSize: 46}}>(18 ft)</span></div></Pop>
        <Pop at={r(43.0)} y={1000} x={760}><Chip color={T.red} size={40}>SUCKERS STILL GRIPPING</Chip></Pop>
      </AbsoluteFill>}
    </Fade>
  );
};
const Changed: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const cross = ramp(f, r(49.6), r(50.1)); const swim = f / 30;
  return (
    <Fade d={d} inF={6} outF={6}>
      <World cx={1150} cy={540}><Ocean depth={880} /><MarineSnow seed="c3" /><Bio seed="c3b" n={18} o={0.6} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <Squid x={1250 - swim * 40} y={560 + Math.sin(swim) * 20} s={0.8} rot={-8} spread={0.2} seed={35} speed={f > r(50.4) ? 2.5 : 1} rim={1} eyeGlow={0.3} />
        </svg></World>
      <Pop at={r(45.6)} out={r(48.6)} y={300}><Big size={90}>THOSE PHOTOS<br />CHANGED EVERYTHING</Big></Pop>
      <Pop at={r(48.8)} y={300}><div style={{position: 'relative'}}><Big size={100} color="#9fb4c8" glow="rgba(0,0,0,0)">SLOW DRIFTER</Big>
        <div style={{position: 'absolute', left: 150, top: '50%', height: 14, width: `${cross * 700}px`, background: T.red, transform: 'rotate(-4deg)', borderRadius: 7}} /></div></Pop>
      <Pop at={r(51.3)} y={1150}><Big size={120} color={T.gold} glow="rgba(242,184,75,0.6)">ACTIVE HUNTER</Big></Pop>
    </Fade>
  );
};
const Home: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={6} outF={6}>
      <World cy={540} zoom={1 + ramp(f, 0, d) * 0.15}><Ocean depth={900} glowColor="rgba(60,140,200,0.25)" /><MarineSnow seed="h3" /><Bio seed="h3b" n={30} o={0.9} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><Squid x={980} y={600} s={0.6} rot={-90} spread={0.35} seed={36} eyeGlow={0.6} /></svg></World>
      <Pop at={r(52.7)} y={300}><Kick color="#ffffff" size={40}>studied for over a century</Kick></Pop>
      <Pop at={r(56.0)} y={440}><Big size={100} color={T.gold} glow="rgba(242,184,75,0.6)">FIRST TIME<br />SEEN AT HOME</Big></Pop>
    </Fade>
  );
};
const Cta: React.FC<SP> = ({d, o}) => <CtaCard d={d} at={sec(58.8) - o} btn={sec(60.6) - o} seed="c3x" />;

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 6.9, Surface], [6.9, 16.95, Descent], [16.95, 21.55, Grab], [21.55, 29.3, Photos], [29.3, 36.85, Fight],
  [36.85, 45.4, Snap], [45.4, 52.5, Changed], [52.5, 58.6, Home], [58.6, 65, Cta],
];
export const Doc02Short3: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#020910', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <Chrome dur={DOC02_SHORT3_DUR} color={T.cyan} />
    {withAudio && <Audio src={staticFile('doc02/short3_mix.wav')} />}
  </AbsoluteFill>
);
