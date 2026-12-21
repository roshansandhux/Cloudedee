// short05 – "Why Does Your Brain Create Fake Memories?" (9:16, ~70 s, Hope). Timed from words.json.
// Science: false recall of never-shown related items (DRM paradigm – Roediger & McDermott 1995; fruit list here is an illustration);
// reconstructive memory (Bartlett 1932; Schacter 1999 "seven sins"); misinformation effect (Loftus & Palmer 1974; Loftus 2005);
// doctored photos create false childhood memories (Wade et al. 2002); confidence ≠ accuracy (Wixted & Wells 2017 caveats).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, H, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Particles, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import {Brain, Baby, Polaroid} from '../short03-baby/Short';
import WORDS from './words.json';

export const SHORT05_DUR = Math.round(70.5 * 30);
const WD = WORDS as Wd[];
const MAG = '#ff5fa8', TEAL = '#5fe0d0', RED = '#ff5a4e', SEP = '#f6e3c0', GRN = '#4ad07a';
const Captions = makeCaptions(WD, {hi: ['childhood', 'memories', 'brain', 'banana', 'apple', 'orange', 'strawberry', 'grapes', 'yes', 'puzzle', 'reconstructs', 'emotions', 'expectations', 'incorrect', 'scary', 'question', 'photograph', 'story', 'family', 'confidence', 'accuracy', 'vividly', 'wrong', 'lying', 'reconstructing', 'saw'], red: ['never', 'scary', 'wrong', 'incorrect', 'no'], brk: ['memories', 'it', 'brain', 'banana', 'apple', 'strawberry', 'later', 'grapes', 'yes', 'saw', 'recording', 'puzzle', 'experience', 'information', 'part', 'pieces', 'question', 'photograph', 'family', 'event', 'accuracy', 'wrong', 'you', 'has']});
const KID: PersonLook = {hair: 'curly', hairColor: '#6a4426', outfit: 'shirt', top: '#5fa0e0', bottom: '#33405a', skin: '#f0c09c'};
const ADULT: PersonLook = {hair: 'short', hairColor: '#3a2a20', outfit: 'shirt', top: '#e07a5f', bottom: '#2f3646', skin: '#e8b48e'};

// ---------- fruit (centred, ~200 px) ----------
const Banana: React.FC = () => <g><path d="M -110 -40 Q -60 90 100 60 Q 130 50 120 30 Q -20 50 -80 -60 Z" fill="#ffd84a" stroke={INK2} strokeWidth={7} /><path d="M -80 -60 L -96 -80" stroke="#6a4a20" strokeWidth={10} strokeLinecap="round" /></g>;
const Apple: React.FC = () => <g><path d="M 0 -50 C -60 -90 -110 -40 -100 20 C -90 90 -30 110 0 90 C 30 110 90 90 100 20 C 110 -40 60 -90 0 -50 Z" fill="#e84a4a" stroke={INK2} strokeWidth={7} /><path d="M 0 -50 L 6 -90" stroke="#5a3a20" strokeWidth={8} /><path d="M 8 -80 Q 50 -110 70 -80 Q 40 -60 8 -80 Z" fill="#5fbf5a" stroke={INK2} strokeWidth={5} /><ellipse cx={-40} cy={-10} rx={16} ry={26} fill="#fff" opacity={0.35} /></g>;
const Orange: React.FC = () => <g><circle r={95} fill="#ff9a2e" stroke={INK2} strokeWidth={7} />{Array.from({length: 12}).map((_, i) => <circle key={i} cx={Math.cos(i * 2.1) * 55} cy={Math.sin(i * 1.7) * 55} r={4} fill="#e07a10" />)}<path d="M 0 -95 Q 30 -130 60 -110" fill="none" stroke="#3f8a3a" strokeWidth={10} strokeLinecap="round" /></g>;
const Strawberry: React.FC = () => <g><path d="M 0 100 C -70 60 -100 -10 -80 -50 C -50 -80 50 -80 80 -50 C 100 -10 70 60 0 100 Z" fill="#ff3d5a" stroke={INK2} strokeWidth={7} />{Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={-50 + (i % 4) * 33 + (Math.floor(i / 4) % 2) * 16} cy={-30 + Math.floor(i / 4) * 30} rx={4} ry={6} fill="#ffe07a" />)}<path d="M -60 -60 L -20 -90 L 0 -60 L 20 -95 L 40 -60 L 70 -80 L 50 -50 Z" fill="#4cae4a" stroke={INK2} strokeWidth={5} /></g>;
const Grapes: React.FC<{ghost?: number}> = ({ghost = 0}) => <g opacity={1 - ghost * 0.4}>{[[0, -60], [-40, -30], [40, -30], [-60, 10], [0, 10], [60, 10], [-30, 50], [30, 50], [0, 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={34} fill={ghost ? 'none' : '#8a4ad0'} stroke={ghost ? '#b89aff' : INK2} strokeWidth={6} strokeDasharray={ghost ? '12 8' : undefined} />)}<path d="M 0 -94 L 10 -130" stroke="#5a3a20" strokeWidth={8} /></g>;
const FRUIT = [Banana, Apple, Orange, Strawberry];
/** puzzle piece (square + right knob) */
const Piece: React.FC<{x: number; y: number; s?: number; c: string; label?: string; rot?: number; o?: number; wrong?: boolean}> = ({x, y, s = 1, c, label, rot = 0, o = 1, wrong}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M -110 -110 L -20 -110 C -20 -150 20 -150 20 -110 L 110 -110 L 110 -20 C 150 -20 150 20 110 20 L 110 110 L -110 110 Z" fill={c} stroke={wrong ? RED : INK2} strokeWidth={wrong ? 10 : 7} style={{filter: wrong ? `drop-shadow(0 0 16px ${RED})` : undefined}} />
    {label && <text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={INK2}>{label}</text>}
  </g>
);
/** childhood "birthday" photo scene inside a Polaroid; balloon colour + glitch */
const Party: React.FC<{balloon: string; extra?: number}> = ({balloon, extra = 0}) => (
  <g>
    <rect x={-300} y={-330} width={600} height={600} fill="#ffd9a8" />
    <rect x={-300} y={130} width={600} height={140} fill="#d79a6a" />
    <g transform="translate(-170 -150)"><line x1={0} y1={60} x2={20} y2={260} stroke="#666" strokeWidth={3} /><ellipse rx={56} ry={68} fill={balloon} stroke={INK2} strokeWidth={5} /></g>
    <g transform="translate(180 -170)"><line x1={0} y1={60} x2={-30} y2={280} stroke="#666" strokeWidth={3} /><ellipse rx={50} ry={62} fill="#7fc8ff" stroke={INK2} strokeWidth={5} /></g>
    <g transform="translate(30 140)"><rect x={-120} y={-40} width={240} height={90} rx={10} fill="#fff" stroke={INK2} strokeWidth={5} /><rect x={-120} y={-40} width={240} height={26} fill="#ff9ec7" />{[-60, 0, 60].map((cx) => <g key={cx}><rect x={cx - 6} y={-90} width={12} height={50} fill="#7fe3ff" /><ellipse cx={cx} cy={-100} rx={8} ry={14} fill="#ffb02e" /></g>)}</g>
    <Baby x={-30} y={130} s={0.62} mouth="open" arm={0.9} onesie="#8fe08a" />
    {extra > 0 && <g opacity={extra}><Baby x={200} y={130} s={0.55} mouth="smile" onesie="#c9a8ff" /></g>}
  </g>
);

// ================= scenes =================
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const g = (f > r(2.6) && f % 9 < 3) ? 1 : 0; const flip = f > r(3.0);
  return (
    <Fade d={d} inF={0} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2b1e2e, #0d0810)'}} />
      <Glow x={540} y={900} r={620} c="rgba(255,180,120,0.25)" />
      <Motes seed="h5" />
      <div style={{position: 'absolute', inset: 0, transform: `translate(${g * 14}px,0)`, filter: g ? 'hue-rotate(160deg) saturate(2)' : undefined}}>
        <Polaroid x={540} y={900} w={700} rot={-3 + Math.sin(f / 30) * 1.5} label="my 5th birthday">{<Party balloon={flip ? '#4ad07a' : '#ff4b4b'} extra={ramp(f, r(3.4), r(4.2))} />}</Polaroid>
      </div>
      {g > 0 && <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(95,224,208,0.15) 0 6px, transparent 6px 18px)'}} />}
      <Head at={0} y={210} size={100} glow="rgba(255,95,168,0.5)">DID IT <span style={{color: MAG}}>REALLY</span><br />HAPPEN?</Head>
      <Tag at={r(3.2)} x={300} y={500} c={TEAL}>balloon was red?</Tag>
      <Tag at={r(3.9)} x={790} y={560} c={MAG}>who is that?</Tag>
    </Fade>
  );
};
const Editor: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const pen = Math.sin(f / 3) * 30;
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #1e1430, #07050c)'}} />
      <Polaroid x={360} y={1060} w={460} rot={-8} label="memory.jpg"><Party balloon="#4ad07a" extra={1} /></Polaroid>
      <VSvg>
        <Brain x={700} y={620} s={0.62} reveal={1} />
        <g transform={`translate(${520 + pen} ${880 + Math.cos(f / 3) * 20}) rotate(-35)`}><rect x={-16} y={-160} width={32} height={180} rx={8} fill={YEL} stroke={INK2} strokeWidth={5} /><path d="M -16 20 L 0 60 L 16 20 Z" fill="#f3c4a2" stroke={INK2} strokeWidth={5} /><line x1={180} y1={-280} x2={10} y2={-150} stroke="#c9708a" strokeWidth={14} strokeLinecap="round" /></g>
      </VSvg>
      <Head at={r(5.1)} y={220} size={80}>EDITED BY:<br /><span style={{color: MAG}}>YOUR BRAIN</span></Head>
    </Fade>
  );
};
const Fruits: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ts = [10.3, 11.2, 12.1, 13.0];
  const pos: [number, number][] = [[300, 720], [780, 720], [300, 1120], [780, 1120]];
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #fff3d6, #f0c88a 70%, #c98a4a)'}} />
      <VSvg>{FRUIT.map((Fr, i) => { const k = ramp(f, r(ts[i]), r(ts[i]) + 10, easeOutBack); if (k <= 0) return null; const [x, y] = pos[i];
        return <g key={i} transform={`translate(${x} ${y + Math.sin(f / 12 + i) * 8}) scale(${k * 1.3}) rotate(${Math.sin(f / 20 + i) * 6})`}><ellipse cy={120} rx={110} ry={18} fill="rgba(0,0,0,0.15)" /><Fr /></g>; })}</VSvg>
      <Head at={r(9.3)} y={260} size={86} color="#fff" glow="rgba(200,120,40,0.6)">MEMORY <span style={{color: MAG}}>TEST</span></Head>
      <Tag at={r(9.6)} x={540} y={400} c={MAG} size={36}>remember these 4</Tag>
    </Fade>
  );
};
const Later: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const spin = ramp(f, 0, r(15.6)); const q = ramp(f, r(17.0), r(17.5), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a2238, #0d0a14)'}} />
      <VSvg>
        <g transform="translate(540 720)" opacity={1 - ramp(f, r(15.8), r(16.4))}><circle r={220} fill="#f6f1e7" stroke={INK2} strokeWidth={12} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-190} x2={0} y2={-170} stroke={INK2} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-160} stroke={INK2} strokeWidth={10} strokeLinecap="round" transform={`rotate(${spin * 360 * 3})`} /><line x1={0} y1={0} x2={0} y2={-110} stroke={MAG} strokeWidth={14} strokeLinecap="round" transform={`rotate(${spin * 60})`} /><circle r={14} fill={INK2} /></g>
        {q > 0 && <g transform={`translate(540 800) scale(${1.6 * q})`}><Grapes ghost={1} /></g>}
      </VSvg>
      <Head at={r(14.2)} out={r(15.8)} y={1100} size={110} color={YEL}>+10 MIN</Head>
      <Head at={r(16.0)} y={330} size={110} color="#fff" glow="rgba(184,154,255,0.6)">GRAPES<span style={{color: MAG}}>?</span></Head>
    </Fade>
  );
};
const Yes: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const no = ramp(f, r(20.6), r(21.2), easeOutBack); const nod = f < r(20.4) ? Math.sin(f / 3) * 6 : 0;
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2e4a6a, #142236)'}} />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${nod}px)`}}><Person x={380} y={1400} s={0.95} look={ADULT} mouth={no > 0.5 ? 'o' : 'grin'} brow={no > 0.5 ? 'worry' : 'raise'} pose={no > 0.5 ? 'down' : 'point'} seed={2} /></div>
      <VSvg>
        <g transform={`translate(800 700) scale(${0.9 + 0.1 * Math.sin(f / 8)})`}><Grapes ghost={no > 0.5 ? 1 : 0} /></g>
        {no > 0 && <g transform={`translate(800 700) scale(${no})`} stroke={RED} strokeWidth={26} strokeLinecap="round"><line x1={-150} y1={-150} x2={150} y2={150} /><line x1={150} y1={-150} x2={-150} y2={150} /></g>}
      </VSvg>
      <Head at={r(19.5)} out={r(20.4)} y={300} size={140} color={GRN} glow="rgba(74,208,122,0.6)">"YES!"</Head>
      <Head at={r(20.6)} y={300} size={110} color={RED} glow="rgba(255,90,78,0.6)" x={540 + shake(f, r(21.2), 12)}>NO GRAPES.</Head>
      <Tag at={r(18.5)} x={760} y={1010} c={YEL}>100% sure</Tag>
    </Fade>
  );
};
const How: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const z = 1 + ramp(f, 0, d) * 0.3;
  return (
    <Fade d={d} inF={3} outF={3}>
      <AbsoluteFill style={{background: '#08060e'}} />
      <Glow x={540} y={900} r={600} c="rgba(255,95,168,0.25)" />
      <VSvg><g transform={`translate(540 950) scale(${z}) translate(-540 -950)`}><Brain x={540} y={950} s={0.9} reveal={1} /></g>
        <text x={540} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={200} fill={YEL} stroke={INK2} strokeWidth={8} opacity={ramp(f, r(23.0), r(23.4))}>?</text></VSvg>
      <Head at={r(22.5)} y={300} size={96}>HOW DOES IT<br /><span style={{color: MAG}}>INVENT IT?</span></Head>
    </Fade>
  );
};
const NotVideo: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const x = ramp(f, r(27.1), r(27.5)); const pz = ramp(f, r(29.2), r(29.7), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a2236, #070a12)'}} />
      <VSvg>
        <g transform="translate(540 680)" opacity={1 - pz * 0.8}><rect x={-240} y={-130} width={380} height={260} rx={30} fill="#3a4258" stroke={INK2} strokeWidth={8} /><path d="M 140 -60 L 260 -120 L 260 120 L 140 60 Z" fill="#3a4258" stroke={INK2} strokeWidth={8} /><circle cx={-150} cy={-190} r={70} fill="#2a3044" stroke={INK2} strokeWidth={8} /><circle cx={0} cy={-190} r={70} fill="#2a3044" stroke={INK2} strokeWidth={8} /><circle cx={-190} cy={-90} r={14} fill={RED} />
          {x > 0 && <g stroke={RED} strokeWidth={26} strokeLinecap="round" opacity={x}><line x1={-300} y1={-280} x2={300} y2={200} /><line x1={300} y1={-280} x2={-300} y2={200} /></g>}</g>
        {pz > 0 && <g transform={`translate(540 1060) scale(${pz})`}><Piece x={-120} y={-120} c={TEAL} /><Piece x={120} y={-120} c={MAG} rot={90} /><Piece x={-120} y={120} c={YEL} rot={-90} /><Piece x={120} y={120} c="#b89aff" rot={180} /></g>}
      </VSvg>
      <Head at={r(26.1)} out={r(29.0)} y={260} size={84}>NOT A <span style={{color: RED}}>RECORDING</span></Head>
      <Head at={r(29.2)} y={260} size={110} color={TEAL} glow="rgba(95,224,208,0.6)">A PUZZLE</Head>
    </Fade>
  );
};
const Rebuild: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const P: [string, string, number, number, number, number][] = [['STORED INFO', TEAL, 34.4, 420, 780, 0], ['EMOTIONS', MAG, 35.5, 660, 780, 90], ['EXPECT-', YEL, 36.4, 420, 1020, -90]];
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1430, #07050c)'}} />
      <Glow x={540} y={900} r={600} c="rgba(184,154,255,0.2)" />
      <VSvg>
        <rect x={290} y={650} width={500} height={500} rx={10} fill="none" stroke="#4a4070" strokeWidth={6} strokeDasharray="18 12" />
        {P.map(([l, c, t, x, y, rot], i) => { const k = ramp(f, r(t) - 8, r(t) + 6, easeOut); const sx = i % 2 ? 1300 : -300; return <Piece key={i} x={sx + (x + 0 - sx) * k} y={y - 400 * (1 - k)} c={c} rot={rot * (1 - k)} label={l} s={0.95} />; })}
        <rect x={545} y={905} width={240} height={240} fill="none" stroke={YEL} strokeWidth={6} strokeDasharray="12 10" opacity={0.6 + 0.4 * Math.sin(f / 5)} />
      </VSvg>
      <Head at={r(30.5)} y={260} size={78}>EVERY TIME YOU<br /><span style={{color: TEAL}}>REMEMBER…</span></Head>
      <Tag at={r(32.5)} x={540} y={470} c={MAG} size={40}>your brain REBUILDS it</Tag>
    </Fade>
  );
};
const Wrong: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(38.6), r(39.5), easeOut); const flag = ramp(f, r(40.1), r(40.5), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1430, #07050c)'}} />
      <VSvg>
        <Piece x={420} y={780} c={TEAL} s={0.95} label="STORED INFO" /><Piece x={660} y={780} c={MAG} s={0.95} label="EMOTIONS" /><Piece x={420} y={1020} c={YEL} s={0.95} label="EXPECT-" />
        <g transform={`translate(${660 + (1 - k) * 400} ${1020 - (1 - k) * 300}) rotate(${(1 - k) * 60})`}><Piece x={0} y={0} c="#8a4ad0" s={0.95} wrong={flag > 0.5} /><g transform="scale(0.55)"><Grapes /></g></g>
      </VSvg>
      <Head at={r(38.0)} y={260} size={80}>MISSING PIECE?</Head>
      <Tag at={r(40.1)} x={660} y={1220} c={RED} size={44}>✗ INCORRECT</Tag>
    </Fade>
  );
};
const Scary: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={2} outF={3}>
      <AbsoluteFill style={{background: '#120406'}} />
      <Glow x={540} y={960} r={560} c="rgba(255,90,78,0.3)" />
      <Head at={r(42.0)} y={920} size={140} color="#fff" glow="rgba(255,90,78,0.7)" x={540 + shake(f, r(42.4), 14)}>THE <span style={{color: RED}}>SCARY</span><br />PART</Head>
    </Fade>
  );
};
const Influence: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const hand = ramp(f, r(43.8), r(45.6), easeOut);
  const step = f >= r(49.8) ? 3 : f >= r(48.6) ? 2 : f >= r(46.9) ? 1 : 0; const change = ramp(f, r(51.6), r(53.0));
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1420, #0c0508)'}} />
      <Polaroid x={540} y={760} w={520} rot={-2} label="my 5th birthday" gray={0}><Party balloon={change > 0.5 ? '#4ad07a' : '#ff4b4b'} extra={change} /></Polaroid>
      <VSvg>
        <g transform={`translate(${1250 - hand * 420} ${560})`}><rect x={0} y={-40} width={600} height={80} rx={40} fill="#d9a07a" stroke={INK2} strokeWidth={6} /><rect x={-30} y={-60} width={120} height={120} rx={40} fill="#d9a07a" stroke={INK2} strokeWidth={6} /><g transform="translate(-80 0) scale(0.45)"><Piece x={0} y={0} c="#8a4ad0" /></g></g>
      </VSvg>
      {step >= 1 && <div style={{position: 'absolute', left: 60, top: 1110, width: 300, padding: 22, borderRadius: 30, background: '#fff', border: `5px solid ${INK2}`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: INK2, transform: `scale(${ramp(f, r(46.9), r(46.9) + 8, easeOutBack)})`}}>"Was the balloon <span style={{color: '#2a9a5a'}}>GREEN</span>?"</div>}
      {step >= 2 && <div style={{position: 'absolute', left: 390, top: 1100, width: 300, height: 220, transform: `rotate(6deg) scale(${ramp(f, r(48.6), r(48.6) + 8, easeOutBack)})`, background: '#e9d6b4', border: `5px solid ${INK2}`, borderRadius: 8, filter: 'sepia(0.6)', overflow: 'hidden'}}><div style={{margin: 16, height: 150, background: 'linear-gradient(180deg,#c9a07a,#8a6a4a)'}} /><div style={{textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 26, color: INK2}}>old photo</div></div>}
      {step >= 3 && <div style={{position: 'absolute', left: 730, top: 1110, width: 300, padding: 22, borderRadius: 30, background: '#fff', border: `5px solid ${INK2}`, fontFamily: F.head, fontWeight: 800, fontSize: 30, color: INK2, transform: `scale(${ramp(f, r(49.8), r(49.8) + 8, easeOutBack)})`}}>"Remember when your cousin came?"</div>}
      <Head at={r(43.7)} y={250} size={84}>SOMEONE ELSE<br /><span style={{color: MAG}}>ADDS PIECES</span></Head>
      <Tag at={r(51.8)} x={540} y={1000} c={MAG} size={40}>memory changed</Tag>
    </Fade>
  );
};
const Meters: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const conf = ramp(f, r(54.1), r(55.0)); const acc = ramp(f, r(55.6), r(56.4)) * 0.35;
  const bar = (y: number, label: string, v: number, c: string) => (
    <g transform={`translate(140 ${y})`}><text y={-30} fontFamily={F.head} fontWeight={900} fontSize={50} fill="#fff">{label}</text><rect width={800} height={90} rx={45} fill="#1a1626" stroke="#4a4070" strokeWidth={6} /><rect x={8} y={8} width={784 * v} height={74} rx={37} fill={c} style={{filter: `drop-shadow(0 0 14px ${c})`}} /><text x={780} y={62} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={46} fill="#fff">{Math.round(v * 100)}%</text></g>);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #161226, #06050c)'}} />
      <VSvg>{bar(640, 'CONFIDENCE', conf, GRN)}{bar(900, 'ACCURACY', acc, RED)}</VSvg>
      <Head at={r(57.0)} y={1200} size={100} color="#fff">VIVID <span style={{color: RED}}>≠</span> TRUE</Head>
      <Head at={r(54.0)} y={300} size={84}>SURE…<br /><span style={{color: RED}}>AND WRONG</span></Head>
    </Fade>
  );
};
const NotLying: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const re = ramp(f, r(64.0), r(66.0));
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #13202a, #05080c)'}} />
      <Glow x={540} y={800} r={600} c="rgba(95,224,208,0.2)" />
      <VSvg>
        <Brain x={540} y={760} s={0.75} reveal={1} />
        {[0, 1, 2, 3].map((i) => { const k = clamp01(re * 4 - i); const tx = 440 + (i % 2) * 200, ty = 1010 + Math.floor(i / 2) * 200; return <Piece key={i} x={tx + (1 - k) * (i % 2 ? 300 : -300)} y={ty - (1 - k) * 200} c={[TEAL, MAG, YEL, '#b89aff'][i]} s={0.8} o={k} />; })}
      </VSvg>
      <Head at={r(61.4)} y={250} size={88}>NOT <span style={{color: GRN}}>LYING</span>…<br />REBUILDING</Head>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const st = ramp(f, r(68.9), r(69.3), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={0}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #2b1e2e, #0d0810)'}} />
      <Motes seed="e5" />
      <Polaroid x={540} y={860} w={640} rot={2} label="my 5th birthday"><Party balloon="#4ad07a" extra={1} /></Polaroid>
      {st > 0 && <div style={{position: 'absolute', left: 140, top: 700, width: 800, textAlign: 'center', transform: `rotate(-12deg) scale(${0.5 + 0.5 * st})`, opacity: st, border: `10px solid ${RED}`, borderRadius: 20, color: RED, fontFamily: F.head, fontWeight: 900, fontSize: 110, padding: '10px 0', textShadow: '0 0 20px rgba(255,90,78,0.6)'}}>EDITED</div>}
      <Head at={r(67.2)} y={260} size={86}>THE STORY…<br /><span style={{color: RED}}>REWRITTEN</span></Head>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 5.0, Hook], [5.0, 9.2, Editor], [9.2, 14.0, Fruits], [14.0, 18.1, Later], [18.1, 22.3, Yes], [22.3, 25.9, How], [25.9, 30.3, NotVideo],
  [30.3, 37.8, Rebuild], [37.8, 41.8, Wrong], [41.8, 43.5, Scary], [43.5, 53.9, Influence], [53.9, 61.2, Meters], [61.2, 67.0, NotLying], [67.0, 70.5, Ending],
];

export const Short05Memory: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT05_DUR} c={MAG} />
    {withAudio && <Audio src={staticFile('short05/full_mix.wav')} />}
  </AbsoluteFill>
);
