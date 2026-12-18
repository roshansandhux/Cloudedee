// doc02 Short 4 – "Three Hearts, Blue Blood" (weird body). 1080×1920, narrator Hope, timed from words4.json.
// Facts: cephalopods have one systemic heart + two branchial (gill) hearts; blood uses copper-based hemocyanin (blue when oxygenated);
// the brain surrounds the oesophagus, so food is cut small by the beak (and radula) first; giant squid sucker rings carry tiny teeth;
// eye ≈ 27 cm (Nilsson et al. 2012); ammonium-chloride fluid in the tissues gives neutral buoyancy and a bitter taste (Smithsonian Ocean Portal).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack} from '../../../doc/lib';
import {Ocean, MarineSnow, Bio, Squid, BigEye, Whale, SEA} from '../../../doc/sea';
import {W, sec, Wd, SP, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, CtaCard, Chrome} from './vkit';
import WORDS from './words4.json';

export const DOC02_SHORT4_DUR = 60 * 30;
const WD = WORDS as Wd[];
const Captions = makeCaptions(WD, ['hearts', 'blood', 'donut', 'squid', 'body', 'gills', 'red', 'blue', 'iron', 'ring', 'brain', 'first', 'teeth', 'ball', 'seawater', 'float', 'terrible', 'middle', 'alive', 'channel', 'title']);
const BLUE = '#4f8cff', XR = '#7fe3ff';

// ---------------------------------------------------------------- pieces
const Heart: React.FC<{x: number; y: number; s?: number; beat?: number; color?: string; o?: number}> = ({x, y, s = 1, beat = 0, color = T.red, o = 1}) => {
  const f = useCurrentFrame(); const p = 1 + Math.max(0, Math.sin((f + beat) / 5)) ** 6 * 0.18;
  return <g transform={`translate(${x},${y}) scale(${s * p})`} opacity={o}><path d="M 0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill={color} stroke="#fff" strokeWidth={3} style={{filter: `drop-shadow(0 0 16px ${color})`}} /></g>;
};
/** x-ray view of the squid body, vertical (mantle up, arms down) */
const XRay: React.FC<{hearts?: number; gills?: number; flow?: number; brain?: number; o?: number}> = ({hearts = 0, gills = 0, flow = 0, brain = 0, o = 1}) => {
  const f = useCurrentFrame();
  const vessels = ['M 540 820 Q 540 600 540 330', 'M 540 820 Q 380 780 380 900', 'M 540 820 Q 700 780 700 900', 'M 380 900 Q 420 1000 540 1030', 'M 700 900 Q 660 1000 540 1030'];
  return (
    <g opacity={o}>
      <path d="M 540 180 Q 660 250 650 520 L 620 1040 Q 540 1080 460 1040 L 430 520 Q 420 250 540 180 Z" fill="rgba(127,227,255,0.06)" stroke={XR} strokeWidth={4} />
      <path d="M 540 180 L 450 260 L 540 300 L 630 260 Z" fill="rgba(127,227,255,0.1)" stroke={XR} strokeWidth={3} />
      <ellipse cx={540} cy={1110} rx={110} ry={70} fill="rgba(127,227,255,0.06)" stroke={XR} strokeWidth={4} />
      {[-1, 1].map((k) => <circle key={k} cx={540 + k * 95} cy={1110} r={34} fill="none" stroke={XR} strokeWidth={3} />)}
      {Array.from({length: 8}).map((_, i) => { const a = -60 + i * 17; const sx = 540 + (i - 3.5) * 22; return <path key={i} d={`M ${sx} 1170 q ${Math.sin(f / 12 + i) * 30 + a} 200 ${a * 1.6} 380`} stroke={XR} strokeWidth={6} fill="none" opacity={0.6} />; })}
      {gills > 0 && [-1, 1].map((k) => <g key={k} opacity={gills}>{Array.from({length: 7}).map((_, i) => <line key={i} x1={540 + k * 160} y1={860 + i * 14} x2={540 + k * (120 + i * 4)} y2={940 + i * 10} stroke="#c9a7ff" strokeWidth={5} />)}</g>)}
      {flow > 0 && vessels.map((v, i) => <path key={i} d={v} stroke={BLUE} strokeWidth={8} fill="none" opacity={flow * 0.7} strokeDasharray="14 18" strokeDashoffset={-f * 4} style={{filter: `drop-shadow(0 0 8px ${BLUE})`}} />)}
      {hearts > 0 && <Heart x={540} y={820} s={1.7} color={flow > 0.5 ? BLUE : T.red} o={ramp(hearts, 0, 0.3)} />}
      {hearts > 1 && <><Heart x={380} y={900} s={1.25} beat={8} color={flow > 0.5 ? BLUE : T.red} o={ramp(hearts, 1, 1.3)} /><Heart x={700} y={900} s={1.25} beat={8} color={flow > 0.5 ? BLUE : T.red} o={ramp(hearts, 1, 1.3)} /></>}
      {brain > 0 && <ellipse cx={540} cy={1110} rx={60} ry={34} fill="none" stroke="#ffb3d1" strokeWidth={16} opacity={brain} />}
    </g>
  );
};
const Tile: React.FC<{sym: string; name: string; color: string; x: number; y: number; at: number; cross?: number}> = ({sym, name, color, x, y, at, cross = 0}) => (
  <Pop at={at} y={y} x={x}><div style={{position: 'relative', width: 260, height: 300, border: `5px solid ${color}`, borderRadius: 22, background: 'rgba(5,12,24,0.85)', textAlign: 'center', boxShadow: `0 0 40px ${color}55`}}>
    <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 140, color, marginTop: 30}}>{sym}</div>
    <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 36, color: T.text, letterSpacing: 4}}>{name}</div>
    {cross > 0 && <div style={{position: 'absolute', left: -20, top: 140, width: 300 * cross, height: 14, background: T.red, transform: 'rotate(-35deg)', transformOrigin: '0 50%', borderRadius: 7}} />}
  </div></Pop>
);
const Food: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <g opacity={o}><circle cx={x} cy={y} r={r} fill="#d8b07a" stroke="#6b4a2c" strokeWidth={3} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.25} fill="#f0d3a6" /></g>;

// ---------------------------------------------------------------- scenes
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #0d1d33, #02060c)'}} />
      <VSvg>
        {f >= r(1.0) && <g transform={`translate(0 ${-(1 - ramp(f, r(1.0), r(1.4), easeOutBack)) * 60})`}><Heart x={300} y={430} s={2.4} /><Heart x={540} y={380} s={2.4} beat={4} /><Heart x={780} y={430} s={2.4} beat={8} /></g>}
        {f >= r(2.6) && <g opacity={ramp(f, r(2.6), r(3.0))}>{[0, 1, 2].map((i) => { const y = ((f * 3 + i * 40) % 120); return <path key={i} d={`M ${470 + i * 70} ${700 + y * 0.2} q 30 50 0 70 q -30 -20 0 -70 Z`} fill={BLUE} style={{filter: `drop-shadow(0 0 14px ${BLUE})`}} />; })}</g>}
        {f >= r(3.9) && <g transform={`translate(540 1010) scale(${ramp(f, r(3.9), r(4.4), easeOutBack)})`}><ellipse cx={0} cy={0} rx={170} ry={110} fill="none" stroke="#ffb3d1" strokeWidth={70} style={{filter: 'drop-shadow(0 0 20px rgba(255,150,200,0.6))'}} />{Array.from({length: 10}).map((_, i) => <circle key={i} cx={Math.cos(i * 0.63) * 170} cy={Math.sin(i * 0.63) * 110} r={6} fill={['#ff6b6b', '#ffd166', '#06d6a0', '#4f8cff'][i % 4]} />)}</g>}
      </VSvg>
      <Pop at={r(1.1)} y={180}><Big size={110} color={T.text}>3 HEARTS</Big></Pop>
      <Pop at={r(2.7)} y={880}><Big size={100} color={BLUE} glow="rgba(79,140,255,0.6)">BLUE BLOOD</Big></Pop>
      <Pop at={r(4.6)} y={1250}><Big size={90} color="#ffb3d1" glow="rgba(255,150,200,0.5)">DONUT BRAIN</Big></Pop>
    </Fade>
  );
};
const Meet: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={6}>
      <World cy={540} zoom={1 + ramp(f, 0, d) * 0.1}><Ocean depth={800} glowColor="rgba(60,140,200,0.3)" /><MarineSnow seed="m4" /><Bio seed="m4b" n={16} o={0.7} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}><Squid x={960} y={420} s={0.62} rot={-90} flip spread={0.4} seed={41} eyeGlow={0.4} /></svg></World>
      <Pop at={r(6.2)} y={260}><Kick color={T.gold} size={40}>meet the</Kick></Pop>
      <Pop at={r(6.8)} y={360}><Big size={120}>GIANT SQUID</Big></Pop>
    </Fade>
  );
};
const Hearts: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const h = keys(f, [[r(8.4), 0], [r(8.9), 0.5], [r(11.2), 0.5], [r(11.6), 1.5]]);
  return (
    <Fade d={d} inF={6} outF={0}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, #0b2236, #01060b)'}} />
      <VSvg><XRay hearts={h * 2} gills={ramp(f, r(12.6), r(13.4))} /></VSvg>
      <Pop at={r(8.5)} y={140}><Chip color={T.red}>♥ 1 · BODY</Chip></Pop>
      <Pop at={r(11.3)} y={250}><Chip color="#c9a7ff">♥ 2 + ♥ 3 · GILLS</Chip></Pop>
    </Fade>
  );
};
const Blood: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const flow = ramp(f, r(15.8), r(16.4));
  const tiles = f >= r(17.9);
  return (
    <Fade d={d} inF={0} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, #0b2236, #01060b)'}} />
      <VSvg o={tiles ? 1 - ramp(f, r(17.9), r(18.3)) * 0.75 : 1}><XRay hearts={2} gills={1} flow={flow} /></VSvg>
      <Pop at={r(14.9)} out={r(15.9)} y={200}><Big size={100}>NOT RED…</Big></Pop>
      <Pop at={r(16.0)} out={r(17.8)} y={200}><Big size={130} color={BLUE} glow="rgba(79,140,255,0.7)">BLUE</Big></Pop>
      <Tile sym="Cu" name="COPPER" color={BLUE} x={330} y={640} at={r(18.0)} />
      <Tile sym="Fe" name="IRON" color={T.red} x={750} y={640} at={r(19.0)} cross={ramp(f, r(19.3), r(19.7))} />
      <Pop at={r(18.1)} y={220}><Kick color={T.text} size={34}>oxygen carried by</Kick></Pop>
      <Pop at={r(19.1)} y={960}><Kick color={T.muted} size={30}>(ours uses iron)</Kick></Pop>
    </Fade>
  );
};
const Brain: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const ring = ramp(f, r(20.2), r(22.2), easeOut);
  const fy = keys(f, [[r(23.2), 150], [r(24.4), 640], [r(25.6), 1250]]); const inRing = Math.abs(fy - 700) < 110;
  const big = f >= r(25.8);
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, #2a0f22, #07020a)'}} />
      <VSvg>
        <path d="M 470 0 L 470 1300 M 610 0 L 610 1300" stroke="#f0a9b0" strokeWidth={6} opacity={0.7} />
        <rect x={470} y={0} width={140} height={1300} fill="rgba(240,169,176,0.12)" />
        {f >= r(23.0) && <Food x={540} y={fy} r={big ? 90 : 44} />}
        <g opacity={ring}>
          <path d={`M 400 700 A 140 70 0 0 0 680 700`} fill="none" stroke="#ffb3d1" strokeWidth={70} />
          <ellipse cx={540} cy={700} rx={140 * (inRing && big ? 1.15 : 1)} ry={70} fill="none" stroke="#ffb3d1" strokeWidth={70 * ring} opacity={0.9} style={{filter: 'drop-shadow(0 0 22px rgba(255,150,200,0.6))'}} />
          <path d={`M 400 700 A 140 70 0 0 1 680 700`} fill="none" stroke="#ff9cc4" strokeWidth={70} />
        </g>
      </VSvg>
      <Pop at={r(20.2)} y={230}><Big size={92} color="#ffb3d1" glow="rgba(255,150,200,0.5)">THE BRAIN IS<br />A RING</Big></Pop>
      <Pop at={r(21.5)} y={1020} x={830}><Kick color="#f0a9b0" size={42}>← throat</Kick></Pop>
      {big && <Pop at={r(25.9)} y={1150}><Big size={120} color={T.red} glow="rgba(255,60,60,0.5)">OUCH.</Big></Pop>}
    </Fade>
  );
};
const Beak: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const chomp = f >= r(28.0) ? Math.abs(Math.sin((f - r(28.0)) / 3.2)) : 0.2;
  const bites = Math.min(6, Math.max(0, Math.floor((f - r(28.0)) / 10)));
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, #3a1418, #0a0304)'}} />
      <VSvg>
        <g transform="translate(600 760) scale(1.7)">
          <path d={`M -10 ${-20 - chomp * 70} Q -230 ${-150 - chomp * 60} -270 ${40 - chomp * 50} Q -150 ${-40 - chomp * 50} -10 ${-10 - chomp * 40} Z`} fill="#2a1d20" stroke="#e7c3b0" strokeWidth={3} />
          <path d={`M -10 ${20 + chomp * 70} Q -200 ${140 + chomp * 60} -250 ${-10 + chomp * 50} Q -140 ${40 + chomp * 50} -10 ${10 + chomp * 40} Z`} fill="#352427" stroke="#e7c3b0" strokeWidth={3} />
        </g>
        {f < r(29.4) && <Food x={200 + (f < r(28.0) ? 0 : 20)} y={760} r={80 - bites * 8} />}
        {Array.from({length: bites * 3}).map((_, i) => { const t = ((f - r(28.0)) - i * 3) / 40; return <circle key={i} cx={520 + (i % 5) * 18 + t * 80} cy={760 + Math.sin(i * 2.1) * 40 + t * 200} r={9} fill="#d8b07a" opacity={Math.max(0, 1 - t)} />; })}
      </VSvg>
      <Pop at={r(27.6)} y={260}><Big size={110}>SHARP BEAK</Big></Pop>
      <Pop at={r(29.4)} y={1130}><Kick color={T.gold} size={44}>tiny pieces first</Kick></Pop>
    </Fade>
  );
};
const Suckers: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const teeth = ramp(f, r(32.8), r(33.6));
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${SEA.squid[1]}, ${SEA.squid[2]})`}} />
      <VSvg>
        {[[540, 760, 260], [200, 340, 110], [880, 330, 100], [180, 1660, 90], [900, 1640, 110]].map(([x, y, rr], i) => (
          <g key={i} transform={`translate(${x},${y}) scale(${1 + Math.sin(f / 7 + i) * 0.03})`}>
            <circle r={rr} fill="#e9b9a8" stroke="#6d1d1f" strokeWidth={6} />
            <circle r={rr * 0.72} fill="#f6d9cc" stroke="#b0826e" strokeWidth={4} />
            {Array.from({length: 22}).map((_, k) => { const a = k / 22 * Math.PI * 2; const t1 = rr * 0.72, t2 = rr * (0.72 - 0.16 * teeth); return <path key={k} d={`M ${Math.cos(a - 0.1) * t1} ${Math.sin(a - 0.1) * t1} L ${Math.cos(a) * t2} ${Math.sin(a) * t2} L ${Math.cos(a + 0.1) * t1} ${Math.sin(a + 0.1) * t1} Z`} fill="#fffdf6" stroke="#8a7060" strokeWidth={1.5} />; })}
            <circle r={rr * 0.4} fill="#7a2a2c" />
          </g>
        ))}
      </VSvg>
      <Pop at={r(31.4)} y={1150}><Big size={96}>RINGS OF<br />TINY TEETH</Big></Pop>
    </Fade>
  );
};
const Eye: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const ball = ramp(f, r(35.8), r(36.4), easeOutBack);
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: '#2a0d0e'}} /><World cy={640} zoom={0.8}><div style={{position: 'absolute', inset: 0, background: '#2a0d0e'}} /><BigEye x={960} y={420} r={240} pupil={0.75} /></World>
      <VSvg><g transform={`translate(540 1150) scale(${ball * 0.95})`}>
        <circle r={160} fill="#f8f8f8" stroke="#1a1a1a" strokeWidth={5} />
        <path d="M 0 -50 L 48 -15 L 30 42 L -30 42 L -48 -15 Z" fill="#1a1a1a" />
        {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M 0 -50 L 0 -110 M 48 -15 L 100 -40" stroke="#1a1a1a" strokeWidth={4} /><path d="M -22 -160 L 22 -160 L 30 -128 L 0 -110 L -30 -128 Z" fill="#1a1a1a" /></g>)}
      </g></VSvg>
      <Pop at={r(34.7)} y={170}><Big size={90}>ITS EYE =</Big></Pop>
      <Pop at={r(36.0)} y={1500}><Big size={80} color={T.gold} glow="rgba(242,184,75,0.5)">A SOCCER BALL</Big></Pop>
    </Fade>
  );
};
const Float: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const rise = keys(f, [[r(40.6), 0], [r(44.5), 1]], easeOut);
  return (
    <Fade d={d} inF={4} outF={0}>
      <World cy={540}><Ocean depth={700} /><MarineSnow seed="f4" /></World>
      <VSvg>
        <g transform={`translate(0 ${-rise * 260})`}>
          <g transform="translate(540 980)"><Squid x={0} y={0} s={0.85} rot={-90} flip spread={0.25} seed={42} /></g>
          {f >= r(38.5) && Array.from({length: 14}).map((_, i) => { const t = ((f + i * 9) % 60) / 60; return <g key={i} opacity={(1 - t) * ramp(f, r(38.5), r(39.3))}><circle cx={470 + (i % 5) * 34} cy={760 - t * 300} r={10 + (i % 3) * 4} fill="none" stroke="#bff3d4" strokeWidth={3} /><text x={470 + (i % 5) * 34} y={765 - t * 300} fontSize={12} fill="#bff3d4" textAnchor="middle">NH₄</text></g>; })}
        </g>
        {rise > 0 && <path d={`M 870 ${1100 - rise * 400} l 0 260 M 870 ${1100 - rise * 400} l -40 50 M 870 ${1100 - rise * 400} l 40 50`} stroke={T.green} strokeWidth={14} strokeLinecap="round" fill="none" opacity={rise} />}
      </VSvg>
      <Pop at={r(37.5)} y={200}><Kick color="#bff3d4" size={36}>filled with a salty fluid</Kick></Pop>
      <Pop at={r(38.6)} y={290}><Chip color="#bff3d4">AMMONIA-RICH</Chip></Pop>
      <Pop at={r(40.7)} y={420}><Big size={80} color={T.text}>LIGHTER THAN<br />SEAWATER</Big></Pop>
    </Fade>
  );
};
const Taste: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const bite = ramp(f, 0, r(44.9)); const spit = ramp(f, r(45.0), r(45.6), easeOut);
  return (
    <Fade d={d} inF={0} outF={4}>
      <World cx={880} cy={540}><Ocean depth={700} /><MarineSnow seed="t4" />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <Squid x={760 - spit * 260} y={520 - spit * 80} s={0.4} rot={-spit * 60} spread={0.4} seed={43} />
          <Whale x={1000 - bite * 120 + spit * 40} y={560} s={0.45} jaw={f < r(45.0) ? bite : 1 - spit} />
        </svg></World>
      <Pop at={r(45.0)} y={330}><Big size={160} color={T.green} glow="rgba(69,217,138,0.5)">BLEH!</Big></Pop>
      <Pop at={r(45.2)} y={1150}><Kick color={T.text} size={42}>it tastes terrible</Kick></Pop>
    </Fade>
  );
};
const Recap: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={6} outF={6}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #0d1d33, #02060c)'}} />
      <VSvg>
        {f >= r(46.8) && <g opacity={ramp(f, r(46.8), r(47.1))}><Heart x={420} y={300} s={0.8} /><Heart x={540} y={260} s={0.8} beat={4} /><Heart x={660} y={300} s={0.8} beat={8} /></g>}
        {f >= r(47.9) && <path d="M 540 470 q 50 80 0 110 q -50 -30 0 -110 Z" fill={BLUE} opacity={ramp(f, r(47.9), r(48.2))} style={{filter: `drop-shadow(0 0 14px ${BLUE})`}} />}
        {f >= r(49.0) && <ellipse cx={540} cy={760} rx={130} ry={80} fill="none" stroke="#ffb3d1" strokeWidth={50} opacity={ramp(f, r(49.0), r(49.4))} />}
      </VSvg>
      <Pop at={r(46.8)} y={400}><Kick color={T.red} size={36}>three hearts</Kick></Pop>
      <Pop at={r(47.9)} y={640}><Kick color={BLUE} size={36}>blue blood</Kick></Pop>
      <Pop at={r(49.7)} y={900}><Kick color="#ffb3d1" size={36}>a brain with a hole</Kick></Pop>
      <Pop at={r(51.3)} y={1150}><Big size={80} color={T.gold} glow="rgba(242,184,75,0.5)">BARELY EVER<br />SEEN ALIVE</Big></Pop>
    </Fade>
  );
};
const Cta: React.FC<SP> = ({d, o}) => <CtaCard d={d} at={sec(53.9) - o} btn={sec(55.7) - o} seed="c4x" />;

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 6.05, Hook], [6.05, 8.3, Meet], [8.3, 14.75, Hearts], [14.75, 20.05, Blood], [20.05, 27.4, Brain], [27.4, 31.2, Beak],
  [31.2, 34.55, Suckers], [34.55, 37.35, Eye], [37.35, 44.7, Float], [44.7, 46.65, Taste], [46.65, 53.7, Recap], [53.7, 60, Cta],
];
export const Doc02Short4: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#02060c', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <Chrome dur={DOC02_SHORT4_DUR} color={BLUE} />
    {withAudio && <Audio src={staticFile('doc02/short4_mix.wav')} />}
  </AbsoluteFill>
);
