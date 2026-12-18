// doc02 Short 2 – "The Boy with the Hatchet" (1873). 1080×1920, narrator Hope, timed from words2.json.
// Facts: 26 Oct 1873, Portugal Cove, Conception Bay, Newfoundland – two fishermen and 12-year-old Tom Piccot; they struck a floating mass,
// it attacked the boat, Tom cut off a tentacle and an arm with a hatchet; the tentacle ≈ 19 ft (≈ 5.8 m) went to Rev. Moses Harvey
// (CBC; Smithsonian Ocean Portal; Dictionary of Canadian Biography). Figures and boat are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, clamp01} from '../../../doc/lib';
import {Squid, BigEye, limb, SEA} from '../../../doc/sea';
import {W, H, sec, Wd, SP, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, CtaCard, Chrome} from './vkit';
import WORDS from './words2.json';

export const DOC02_SHORT2_DUR = 61 * 30;
const WD = WORDS as Wd[];
const Captions = makeCaptions(WD, ['1873', 'Canada', 'Bay', 'water', 'think', 'hook', 'moves', 'boat', 'eye', 'beak', 'down', 'freeze', 'hatchet', 'swings', 'cuts', 'another', 'ink', 'dark', 'can', 'long', 'kraken', 'proof', 'real', 'channel', 'title']);
const SERIF = '"Playfair Display", Georgia, serif';
const HZ = 800; // horizon y

// ---------------------------------------------------------------- set pieces
const Bay: React.FC<{dusk?: number; storm?: number}> = ({dusk = 0, storm = 0}) => {
  const f = useCurrentFrame();
  const sky0 = dusk ? '#3b3f58' : storm ? '#5b6670' : '#8e9ba6', sky1 = dusk ? '#e39a63' : storm ? '#8f9aa3' : '#cdd3d6';
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: HZ, background: `linear-gradient(180deg, ${sky0}, ${sky1})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: HZ, bottom: 0, background: `linear-gradient(180deg, ${dusk ? '#5d5a6a' : '#4f6676'}, ${dusk ? '#20222e' : '#17242e'})`}} />
      <VSvg>
        {/* distant cliffs */}
        <path d={`M 0 ${HZ} L 0 ${HZ - 70} Q 90 ${HZ - 120} 210 ${HZ - 95} Q 300 ${HZ - 150} 420 ${HZ - 110} L 520 ${HZ - 60} L 600 ${HZ} Z`} fill={dusk ? '#2b2b3a' : '#4c5a64'} opacity={0.85} />
        <path d={`M 760 ${HZ} L 830 ${HZ - 40} Q 930 ${HZ - 90} 1080 ${HZ - 70} L 1080 ${HZ} Z`} fill={dusk ? '#2b2b3a' : '#56636c'} opacity={0.7} />
        {/* clouds */}
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 330 + f * (0.4 + i * 0.1)) % 1500) - 200} cy={180 + i * 110} rx={260} ry={46} fill={dusk ? 'rgba(255,190,150,0.18)' : 'rgba(255,255,255,0.22)'} />)}
        {/* wave lines */}
        {Array.from({length: 22}).map((_, i) => { const y = HZ + 20 + i * i * 2.6; const a = 0.08 + i * 0.012;
          return <path key={i} d={`M -40 ${y} ` + Array.from({length: 14}).map((__, k) => `Q ${k * 90 + 5} ${y - 8 - i * 0.6 + Math.sin(f / 12 + i + k) * 4} ${k * 90 + 45} ${y} T ${k * 90 + 90} ${y}`).join(' ')} fill="none" stroke={`rgba(220,235,245,${a})`} strokeWidth={2 + i * 0.12} />; })}
      </VSvg>
    </AbsoluteFill>
  );
};
/** simple 1870s fisherman / boy figure (waist-up in a boat); arm angle in degrees */
const Person: React.FC<{x: number; y: number; s?: number; coat: string; cap: string; arm?: number; arm2?: number; child?: boolean; hatchet?: boolean; hook?: boolean}> = ({x, y, s = 1, coat, cap, arm = 40, arm2 = 120, child, hatchet, hook}) => {
  const k = s * (child ? 0.8 : 1);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`}>
      <path d="M -34 0 L -30 -110 Q 0 -128 30 -110 L 34 0 Z" fill={coat} stroke="#1e1a17" strokeWidth={3} />
      <circle cx={0} cy={-142} r={30} fill="#e2b48e" stroke="#1e1a17" strokeWidth={3} />
      <path d="M -32 -150 Q -30 -186 4 -184 Q 34 -182 36 -152 L 46 -148 L -32 -146 Z" fill={cap} stroke="#1e1a17" strokeWidth={3} />
      <circle cx={10} cy={-144} r={3.2} fill="#1e1a17" />
      {!child && <path d="M -18 -124 Q 0 -112 18 -124 Q 10 -110 0 -110 Q -10 -110 -18 -124 Z" fill="#5a3d2a" />}
      <g transform={`translate(-22 -100) rotate(${arm2})`}><line x1={0} y1={0} x2={66} y2={0} stroke={coat} strokeWidth={18} strokeLinecap="round" /></g>
      <g transform={`translate(22 -100) rotate(${-arm})`}>
        <line x1={0} y1={0} x2={70} y2={0} stroke={coat} strokeWidth={18} strokeLinecap="round" /><circle cx={74} cy={0} r={10} fill="#e2b48e" />
        {hatchet && <g transform="translate(74 0) rotate(-90)"><line x1={-10} y1={0} x2={90} y2={0} stroke="#7a5230" strokeWidth={10} strokeLinecap="round" /><path d="M 70 -8 L 108 -34 Q 120 -6 104 20 L 70 8 Z" fill="#b9c2c8" stroke="#1e1a17" strokeWidth={3} /></g>}
        {hook && <g transform="translate(74 0)"><line x1={-40} y1={0} x2={230} y2={0} stroke="#7a5230" strokeWidth={8} /><path d="M 230 0 q 22 0 22 18 q 0 14 -14 14" fill="none" stroke="#6b7278" strokeWidth={6} /></g>}
      </g>
    </g>
  );
};
/** wooden dory with three people */
const Dory: React.FC<{x: number; y: number; s?: number; tilt?: number; row?: number; freeze?: boolean; swing?: number; hook?: number; scared?: number}> = ({x, y, s = 1, tilt = 0, row = 1, freeze, swing = -1, hook = 0, scared = 0}) => {
  const f = useCurrentFrame(); const bob = freeze ? 0 : Math.sin(f / 18) * 6; const ang = tilt + (freeze ? 0 : Math.sin(f / 22) * 2);
  const oar = row * Math.sin(f / 9) * 18;
  const tomArm = swing >= 0 ? (swing < 0.5 ? 150 - swing * 2 * 60 : 90 - (swing - 0.5) * 2 * 140) : 40 + scared * 60;
  return (
    <g transform={`translate(${x},${y + bob}) rotate(${ang}) scale(${s})`}>
      <Person x={-170} y={10} coat="#3f4f5a" cap="#2a2a2a" arm={20 + oar} arm2={160 - oar} />
      <Person x={10} y={14} coat="#7b3a2c" cap="#3b3328" child hatchet={swing >= 0 || scared > 0} arm={tomArm} arm2={140} />
      <Person x={180} y={10} coat="#55604a" cap="#4a3a2a" arm={-10 + hook * 30} arm2={150} hook={hook > 0} />
      <line x1={-240} y1={-30} x2={-360} y2={60 + oar} stroke="#6b4a2c" strokeWidth={9} />
      <path d="M -300 -6 Q -270 70 -170 78 L 190 78 Q 280 66 320 -20 Z" fill="#7a5634" stroke="#2a1b10" strokeWidth={5} />
      <path d="M -300 -6 L 320 -20" stroke="#c9a87a" strokeWidth={8} />
      {[-200, -60, 80, 220].map((px) => <line key={px} x1={px} y1={-10} x2={px - 6} y2={72} stroke="rgba(40,25,10,0.35)" strokeWidth={3} />)}
    </g>
  );
};
const Arm: React.FC<{bx: number; by: number; ang: number; len: number; curl: number; o?: number; w?: number}> = ({bx, by, ang, len, curl, o = 1, w = 22}) => {
  const f = useCurrentFrame(); const L = limb(bx, by, ang, len, w, curl, 4, f / 9, 30, 0.6, 1.2);
  return <g opacity={o}><path d={L.d} fill="url(#armG)" stroke="rgba(30,0,0,0.5)" strokeWidth={2} />{L.pts.filter((_, i) => i % 3 === 1 && i > 6).map((p, i) => <circle key={i} cx={p[0]} cy={p[1] + 6} r={4} fill="#f0c7b3" opacity={0.8} />)}</g>;
};
const ArmDefs = () => <defs><linearGradient id="armG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={SEA.squid[0]} /><stop offset="1" stopColor={SEA.squid[2]} /></linearGradient></defs>;
const Old: React.FC<{children: React.ReactNode; k?: number}> = ({children, k = 0.35}) => <AbsoluteFill style={{filter: `sepia(${k}) contrast(1.05)`}}>{children}</AbsoluteFill>;

// ---------------------------------------------------------------- scenes
const Open: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const bx = keys(f, [[0, 1300], [r(9.0), 540]], easeOut);
  return (
    <Fade d={d} inF={0} outF={6}>
      <Old><Bay /><VSvg><Dory x={bx} y={930} s={0.95} /></VSvg></Old>
      <Pop at={4} y={300}><Big font={SERIF} size={130} color="#f4ead8" glow="rgba(0,0,0,0.4)">October 1873</Big></Pop>
      <Pop at={r(2.5)} y={440}><Kick color="#f2d6a0" size={40}>Newfoundland, Canada</Kick></Pop>
      <Pop at={r(6.5)} y={1200} x={bx + 10}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#1b1410', background: '#f2d6a0', padding: '6px 18px', borderRadius: 10}}>TOM PICCOT, 12</div></Pop>
      <Pop at={r(8.1)} y={560}><Kick color="#ffffff" size={34}>Conception Bay</Kick></Pop>
    </Fade>
  );
};
const Float: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const hook = ramp(f, r(13.8), r(14.4)); const moves = ramp(f, r(15.6), r(16.0)); const sh = f > r(15.6) ? Math.sin(f * 3) * 8 * (1 - ramp(f, r(15.6), r(16.6))) : 0;
  return (
    <Fade d={d} inF={6} outF={4}>
      <AbsoluteFill style={{transform: `translate(${sh}px,${sh * 0.6}px) scale(${1 + moves * 0.04})`}}>
        <Old><Bay storm={1} /><VSvg>
          <g transform={`translate(840 ${880 + Math.sin(f / 14) * 6})`}>
            <ellipse cx={0} cy={0} rx={150} ry={30} fill="#6e2a26" stroke="#2a0e0c" strokeWidth={4} />
            <ellipse cx={-40} cy={-6} rx={60} ry={12} fill="#8e3a33" opacity={0.7} />
            {moves > 0 && <path d={`M -150 0 q -40 ${-20 * moves} -80 ${-10 * moves}`} stroke="#6e2a26" strokeWidth={14} fill="none" strokeLinecap="round" />}
          </g>
          <Dory x={420} y={930} s={0.85} row={1 - hook} hook={hook} />
        </VSvg></Old>
      </AbsoluteFill>
      <Pop at={r(11.7)} out={r(15.4)} y={330}><Big font={SERIF} size={110} color="#f4ead8" glow="rgba(0,0,0,0.3)">Wreckage?</Big></Pop>
      <Pop at={r(15.6)} y={330}><Big size={150} color={T.red} glow="rgba(255,60,60,0.6)">IT MOVES.</Big></Pop>
    </Fade>
  );
};
const Rise: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const up = ramp(f, 0, r(19.4), easeOut);
  const eye = ramp(f, r(19.9), r(20.3)) * (1 - ramp(f, r(20.6), r(20.9)));
  const beak = ramp(f, r(20.7), r(21.0)) * (1 - ramp(f, r(21.8), r(22.0)));
  const wrap = ramp(f, r(22.4), r(23.6), easeOut); const pull = ramp(f, r(24.1), r(25.0));
  const freeze = f >= r(25.9);
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{filter: freeze ? 'saturate(0.3) brightness(0.85)' : undefined}}>
        <Old><Bay storm={1} /><VSvg>
          <ArmDefs />
          <g transform={`translate(0 ${(1 - up) * 500})`}><Squid x={760} y={820} s={1.05} rot={40} spread={0.5 + wrap * 0.2} pupil={0.7} rim={0.6} seed={21} /></g>
          <rect x={0} y={900} width={W} height={1020} fill="#22313c" opacity={0.75} />
          <Dory x={440} y={930 + pull * 30} s={0.85} tilt={pull * 9} freeze={freeze} scared={wrap} />
          {wrap > 0 && <><Arm bx={690} by={820} ang={205} len={420 * wrap} curl={-70} /><Arm bx={700} by={850} ang={190} len={480 * wrap} curl={-55} /></>}
        </VSvg></Old>
      </AbsoluteFill>
      {eye > 0 && <AbsoluteFill style={{opacity: eye}}><World><div style={{position: 'absolute', inset: 0, background: '#2a0d0e'}} /><BigEye x={960} y={540} r={330} pupil={0.85} /></World></AbsoluteFill>}
      {beak > 0 && <AbsoluteFill style={{opacity: beak, background: '#3a1112'}}><VSvg>
        {Array.from({length: 10}).map((_, i) => { const a = i / 10 * Math.PI * 2; return <ellipse key={i} cx={540 + Math.cos(a) * 330} cy={900 + Math.sin(a) * 330} rx={150} ry={60} transform={`rotate(${a * 180 / Math.PI} ${540 + Math.cos(a) * 330} ${900 + Math.sin(a) * 330})`} fill={SEA.squid[1]} stroke="#2a0b0c" strokeWidth={4} />; })}
        <circle cx={540} cy={900} r={200} fill="#5a1719" />
        <path d={`M 540 ${900 - 10 - beak * 30} q -120 -40 -150 60 q 80 -40 150 -10 Z`} fill="#141012" /><path d={`M 540 ${900 + 10 + beak * 30} q 120 40 150 -50 q -80 30 -150 0 Z`} fill="#141012" />
      </VSvg></AbsoluteFill>}
      <Pop at={r(17.5)} out={r(19.8)} y={300}><Kick color="#ffffff" size={46}>a huge shape rises</Kick></Pop>
      <Pop at={r(20.1)} out={r(20.7)} y={300}><Chip color={T.cyan}>A GIANT EYE</Chip></Pop>
      <Pop at={r(20.8)} out={r(21.9)} y={300}><Chip color={T.red}>A SHARP BEAK</Chip></Pop>
      <Pop at={r(22.6)} out={r(25.8)} y={330}><Big size={92} color={T.text} glow="rgba(255,60,60,0.5)">PULLING THE<br />BOAT DOWN</Big></Pop>
      <Pop at={r(26.0)} y={330}><Big size={120} color="#c7d3dc" glow="rgba(0,0,0,0)">FROZEN.</Big></Pop>
    </Fade>
  );
};
const Chop: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const swing1 = ramp(f, r(29.2), r(30.3)); const swing2 = ramp(f, r(32.4), r(33.2));
  const sw = f < r(32.4) ? (f >= r(29.2) ? swing1 : -1) : swing2;
  const cut1 = f >= r(30.3), cut2 = f >= r(33.2);
  const flash = Math.max(1 - Math.abs(f - r(30.3)) / 4, 1 - Math.abs(f - r(33.2)) / 4, 0);
  const z = keys(f, [[0, 1.0], [r(28.4), 1.25], [r(30.2), 1.35], [r(31.2), 1.15]]);
  const sh = flash * Math.sin(f * 4) * 14;
  const drop = (t0: number) => ramp(f, r(t0), r(t0) + 14, easeOut);
  return (
    <Fade d={d} inF={2} outF={4}>
      <AbsoluteFill style={{transform: `translate(${sh}px,0) scale(${z})`, transformOrigin: '45% 50%'}}>
        <Old k={0.25}><Bay storm={1} /><VSvg>
          <ArmDefs />
          <Squid x={760} y={820} s={1.05} rot={40} spread={0.7} pupil={0.8} seed={21} />
          <rect x={0} y={900} width={W} height={1020} fill="#22313c" opacity={0.75} />
          <Dory x={440} y={960} s={0.85} tilt={9 * (cut2 ? 0.2 : 1)} swing={sw >= 0 ? sw : -1} scared={1} />
          {!cut1 && <Arm bx={690} by={820} ang={205} len={420} curl={-70} />}
          {!cut2 && <Arm bx={700} by={850} ang={190} len={480} curl={-55} />}
          {cut1 && <g transform={`translate(${380} ${900 + drop(30.3) * 60}) rotate(${-20 + drop(30.3) * 30})`}><Arm bx={0} by={0} ang={180} len={160} curl={20} w={16} /></g>}
          {cut2 && <g transform={`translate(${470} ${910 + drop(33.2) * 50}) rotate(${10 + drop(33.2) * 20})`}><Arm bx={0} by={0} ang={160} len={150} curl={-25} w={16} /></g>}
        </VSvg></Old>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.7}} />
      <Pop at={r(27.4)} out={r(29.1)} y={330}><Big size={110} color={T.gold} glow="rgba(242,184,75,0.5)">BUT TOM…</Big></Pop>
      <Pop at={r(28.4)} out={r(29.1)} y={470}><Kick color="#ffffff" size={42}>grabs a hatchet</Kick></Pop>
      <Pop at={r(30.3)} out={r(32.8)} y={330}><Big size={160} color={T.text} glow="rgba(255,255,255,0.5)">CHOP!</Big></Pop>
      <Pop at={r(33.2)} y={330}><Big size={160} color={T.text} glow="rgba(255,255,255,0.5)">CHOP!</Big></Pop>
    </Fade>
  );
};
const Ink: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const ink = ramp(f, r(34.6), r(36.0), easeOut); const sink = ramp(f, r(35.6), r(37.2));
  return (
    <Fade d={d} inF={2} outF={6}>
      <Old k={0.3}><Bay storm={1} /><VSvg>
        <g transform={`translate(0 ${sink * 400})`} opacity={1 - sink}><Squid x={760} y={820} s={1.05} rot={40 + sink * 30} spread={0.2} pupil={0.9} seed={21} /></g>
        {Array.from({length: 14}).map((_, i) => { const a = i * 2.4; const rr = 60 + i * 22 * ink; return <circle key={i} cx={760 + Math.cos(a) * rr} cy={900 + Math.sin(a) * rr * 0.5} r={(90 + (i % 4) * 30) * ink} fill="#0b0a0c" opacity={0.75 * ink} />; })}
        <rect x={0} y={900} width={W} height={1020} fill="#22313c" opacity={0.6} />
        <Dory x={440} y={940} s={0.85} tilt={2} scared={1 - sink} />
      </VSvg></Old>
      <Pop at={r(34.6)} y={330}><Big size={110} color="#c7d3dc" glow="rgba(0,0,0,0)">A CLOUD OF INK…</Big></Pop>
      <Pop at={r(35.6)} y={470}><Kick color="#ffffff" size={40}>and it's gone</Kick></Pop>
    </Fade>
  );
};
const RowHome: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const meas = ramp(f, r(41.4), r(43.4), easeOut);
  const bx = keys(f, [[0, 760], [r(40.8), 240]]);
  return (
    <Fade d={d} inF={6} outF={6}>
      <AbsoluteFill style={{opacity: 1 - ramp(f, r(41.0), r(41.4))}}>
        <Old><Bay dusk={1} /><VSvg><Dory x={bx} y={940} s={0.85} row={2} />
          <g transform={`translate(${bx + 60} 925)`}><ArmDefs /><Arm bx={0} by={0} ang={180} len={140} curl={10} w={12} /></g></VSvg></Old>
        <Pop at={r(37.6)} y={330}><Kick color="#f2d6a0" size={46}>row for your life</Kick></Pop>
      </AbsoluteFill>
      {f >= r(41.0) && <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #e9d6b0, #8a6a44)', opacity: ramp(f, r(41.0), r(41.4))}}>
        <VSvg>
          <ArmDefs />
          <g transform="translate(470 260)"><Arm bx={0} by={0} ang={90} len={1000 * meas} curl={8} w={26} /></g>
          <line x1={760} y1={260} x2={760} y2={260 + 1000 * meas} stroke="#3a2a18" strokeWidth={5} strokeDasharray="16 10" />
          <line x1={735} y1={260} x2={785} y2={260} stroke="#3a2a18" strokeWidth={5} />{meas > 0.98 && <line x1={735} y1={1260} x2={785} y2={1260} stroke="#3a2a18" strokeWidth={5} />}
          <g transform="translate(250 1260)"><Person x={0} y={0} s={1.05} coat="#7b3a2c" cap="#3b3328" child arm={60} arm2={150} /></g>
        </VSvg>
        <Pop at={r(43.0)} y={700} x={880}><div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 74, color: '#2a1b10', textAlign: 'center', lineHeight: 1, whiteSpace: 'nowrap'}}>≈ 5.8 m<br /><span style={{fontSize: 40}}>(19 ft)</span></div></Pop>
        <Pop at={r(41.6)} y={1300} x={250}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#2a1b10'}}>TOM, 12</div></Pop>
      </AbsoluteFill>}
    </Fade>
  );
};
const Proof: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const stamp = ramp(f, r(49.0), r(49.3), easeOut); const hero = ramp(f, r(50.0), r(50.6));
  return (
    <Fade d={d} inF={8} outF={8}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #efdcb6, #8a6a44)', opacity: 1 - hero}}>
        <VSvg>
          <g style={{filter: 'sepia(1) contrast(1.2) brightness(0.8)'}} transform={`rotate(${Math.sin(f / 40) * 2} 540 900)`}>
            <Squid x={620} y={820} s={1.0} rot={-60} spread={0.6} reach={0.3} reachLen={700} seed={23} />
          </g>
          <path d="M 120 1180 q 60 -20 120 0 l -10 40 l -100 0 Z" fill="#4a3424" /><line x1={180} y1={1180} x2={180} y2={1080} stroke="#4a3424" strokeWidth={6} /><path d="M 180 1085 l 50 40 l -50 10 Z" fill="#d8c8a8" stroke="#4a3424" strokeWidth={3} />
          {Array.from({length: 5}).map((_, i) => <path key={i} d={`M 60 ${1240 + i * 30} q 120 -20 240 0 t 240 0 t 240 0 t 240 0`} fill="none" stroke="rgba(60,40,20,0.4)" strokeWidth={3} />)}
        </VSvg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 120, color: '#3a2412', letterSpacing: 6}}>THE KRAKEN</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 44, color: '#5a3a1c'}}>sailors' tales, for centuries</div>
        {stamp > 0 && <div style={{position: 'absolute', left: 540, top: 1000, transform: `translate(-50%,-50%) rotate(-12deg) scale(${2.2 - 1.2 * stamp})`, opacity: stamp, border: `10px solid ${T.red}`, borderRadius: 16, padding: '8px 40px', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.red, letterSpacing: 8, background: 'rgba(255,240,220,0.4)'}}>PROOF</div>}
      </AbsoluteFill>
      {hero > 0 && <AbsoluteFill style={{opacity: hero}}>
        <Bay dusk={1} />
        <VSvg><g transform="translate(540 1180) scale(2.6)"><Person x={0} y={0} coat="#7b3a2c" cap="#3b3328" child hatchet arm={150} arm2={150} /></g>
          <rect x={0} y={1180} width={W} height={740} fill="#20222e" /></VSvg>
        <Pop at={r(50.1)} y={330}><Big size={96} color="#f4ead8" glow="rgba(255,170,90,0.6)">A BOY WITH<br />A HATCHET</Big></Pop>
        <Pop at={r(51.5)} y={1250}><Kick color={T.gold} size={40}>helped prove it was real</Kick></Pop>
      </AbsoluteFill>}
    </Fade>
  );
};
const Cta: React.FC<SP> = ({d, o}) => <CtaCard d={d} at={sec(54.0) - o} btn={sec(56.7) - o} seed="c2" />;

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 9.4, Open], [9.4, 16.85, Float], [16.85, 27.3, Rise], [27.3, 33.95, Chop], [33.95, 37.45, Ink],
  [37.45, 44.75, RowHome], [44.75, 53.85, Proof], [53.85, 61, Cta],
];
export const Doc02Short2: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#0b0f14', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <Chrome dur={DOC02_SHORT2_DUR} color={T.gold} />
    {withAudio && <Audio src={staticFile('doc02/short2_mix.wav')} />}
  </AbsoluteFill>
);
