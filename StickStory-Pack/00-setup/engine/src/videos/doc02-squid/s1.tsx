// Chapter 2 (size) + chapter 3 (the eye).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Glass, Stamp, HBar, SepiaBg} from '../../doc/kit';
import {Ocean, MarineSnow, Squid, BigEye, Whale, Bus, HumanFig, Fish, Measure, GlowCloud, Sonar, SEA} from '../../doc/sea';
import {SP, A, B, Deep, Svg, Lower, Big, Src, io} from './common';

// squid used in the size diagrams: tentacles stretched so proportions are close to real (mantle ≈ 1/6 of total)
const SX = 1360, SY = 520, SS = 0.8;
const SizeSquid: React.FC<{o?: number; dark?: number}> = ({o = 1, dark = 0}) => <Squid x={SX} y={SY} s={SS} spread={0.08} reach={0.9} reachLen={1250} seed={7} suckers o={o} dark={dark} />;
const sx = (lx: number) => SX + lx * SS;
const TIP = -86 - 1250 * (0.55 + 0.45 * 0.9) - 10; // approx tentacle tip in local units

export const Size1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const m = ramp(f, A(L, 'b02', 40), A(L, 'b02', 120), easeOut);
  const bus = ramp(f, A(L, 'b03', 0), A(L, 'b03', 20), easeOut);
  const hum = (i: number) => ramp(f, A(L, 'b04', 10 + i * 8), A(L, 'b04', 20 + i * 8), easeOutBack);
  const x0 = sx(TIP), x1 = sx(440); const per = (x1 - x0) / 7.4;
  return (
    <AbsoluteFill>
      <Deep depth={650} seed="z1" bio={0.3} />
      <Cam d={d} z={[1.02, 1]}>
        <Svg><SizeSquid /></Svg>
        <Measure x0={x0} x1={x1} y={330} p={m} label="≈ 12 – 13 m" />
        <Svg o={bus}><Bus x={x0 + 20} y={880 - (1 - bus) * 40} w={(x1 - x0) * 0.93} /></Svg>
        <Svg o={ramp(f, A(L, 'b04', 0), A(L, 'b04', 10))}>
          {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${x0 + i * per} 960) rotate(-90)`} opacity={hum(i)}><HumanFig x={0} y={0} h={per * 0.98} color="#e4ecf5" /></g>)}
        </Svg>
      </Cam>
      <Statement text="How big is a giant squid, really?" at={A(L, 'b01', 0)} out={B(L, 'b01', 10)} y={140} size={62} hi={['really?']} />
      <Appear at={A(L, 'b03', 10)} out={B(L, 'b03', 20)}><Chip x={960} y={140} center text="a school bus" color={T.gold} size={30} /></Appear>
      <Appear at={A(L, 'b04', 40)}><Chip x={960} y={140} center text="7 people head to toe · still a little short" color={T.cyan} size={28} /></Appear>
      <Src text="Smithsonian Ocean Portal" at={A(L, 'b02', 40)} />
    </AbsoluteFill>
  );
};

export const Size2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mant = io(f, A(L, 'b06', 0), A(L, 'b07', -4));
  const car = io(f, A(L, 'b07', 0), A(L, 'b08', -4));
  const ten = ramp(f, A(L, 'b08', 0), A(L, 'b08', 16));
  const dim = (k: number) => 1 - 0.6 * k;
  return (
    <AbsoluteFill>
      <Deep depth={650} seed="z2" bio={0.3} />
      <Svg><SizeSquid /></Svg>
      {/* highlight boxes */}
      <Svg>
        <rect x={sx(0)} y={SY - 70} width={sx(440) - sx(0)} height={140} rx={60} fill="none" stroke={T.gold} strokeWidth={4} opacity={mant} />
        <rect x={sx(-460)} y={SY - 110} width={sx(440) - sx(-460)} height={220} rx={40} fill="none" stroke={T.cyan} strokeWidth={4} opacity={car} />
        <path d={`M ${sx(-460)} ${SY} L ${sx(TIP)} ${SY}`} stroke="#ff8a75" strokeWidth={130} strokeLinecap="round" opacity={0.18 * ten} />
      </Svg>
      <Measure x0={sx(0)} x1={sx(440)} y={SY - 100} p={ramp(f, A(L, 'b06', 10), A(L, 'b06', 50))} label="mantle ≤ 2 m" o={mant} />
      <Svg o={car}>
        <g transform={`translate(${sx(-10)} 860)`}><path d="M -330 0 L -330 -70 Q -300 -90 -220 -100 L -150 -150 L 140 -150 L 220 -95 Q 320 -88 330 -50 L 330 0 Z" fill="none" stroke={T.cyan} strokeWidth={5} /><circle cx={-200} cy={4} r={40} fill="none" stroke={T.cyan} strokeWidth={5} /><circle cx={200} cy={4} r={40} fill="none" stroke={T.cyan} strokeWidth={5} /></g>
      </Svg>
      <Statement text="Most of that length isn't body." at={A(L, 'b05', 0)} out={B(L, 'b05', 6)} y={150} size={64} hi={['isn\'t']} hiColor={T.red} />
      <Appear at={A(L, 'b07', 20)} out={B(L, 'b07')}><Chip x={960} y={150} center text="head + 8 arms ≈ a large car" color={T.cyan} size={30} /></Appear>
      <Appear at={A(L, 'b08', 20)}><Chip x={sx(-1150)} y={SY - 160} center text="2 feeding tentacles = most of the length" color="#ff8a75" size={28} /></Appear>
    </AbsoluteFill>
  );
};

const Scale: React.FC<{tilt: number; left: React.ReactNode; right: React.ReactNode}> = ({tilt, left, right}) => {
  const a = tilt * 8; const r = (a * Math.PI) / 180; const L = 420;
  const lx = 960 - Math.cos(r) * L, ly = 520 - Math.sin(r) * L, rx = 960 + Math.cos(r) * L, ry = 520 + Math.sin(r) * L;
  return (
    <Svg>
      <path d="M 960 520 L 900 900 L 1020 900 Z" fill="#1a2a40" stroke="#6f8bb0" strokeWidth={3} />
      <rect x={820} y={900} width={280} height={22} rx={6} fill="#1a2a40" stroke="#6f8bb0" strokeWidth={3} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#9fb4d0" strokeWidth={10} strokeLinecap="round" /><circle cx={960} cy={520} r={16} fill={T.gold} />
      {[[lx, ly, left], [rx, ry, right]].map(([x, y, c], i) => <g key={i}><line x1={x as number} y1={y as number} x2={x as number} y2={(y as number) + 160} stroke="#6f8bb0" strokeWidth={3} />
        <path d={`M ${(x as number) - 170} ${(y as number) + 160} L ${(x as number) + 170} ${(y as number) + 160} Q ${x} ${(y as number) + 200} ${(x as number) - 170} ${(y as number) + 160}`} fill="#26364d" stroke="#6f8bb0" strokeWidth={3} />
        <g transform={`translate(${x} ${(y as number) + 150})`}>{c as React.ReactNode}</g></g>)}
    </Svg>
  );
};
export const Size3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const men = Math.min(4, Math.floor(ramp(f, A(L, 'b10', 0), A(L, 'b10', 50)) * 4.99));
  const tilt = keys(f, [[A(L, 'b09', 20), 0], [A(L, 'b09', 60), -1], [A(L, 'b10', 0), -1], [A(L, 'b10', 50), 0.1], [A(L, 'b10', 70), 0]]);
  const males = io(f, A(L, 'b10', 110), A(L, 'b11', -4));
  return (
    <AbsoluteFill>
      <Deep depth={600} seed="z3" bio={0.2} />
      <div style={{opacity: 1 - ramp(f, A(L, 'b11', -6), A(L, 'b11', 8))}}>
        <Scale tilt={tilt}
          left={<g><Squid x={110} y={-50} s={0.28} spread={0.1} seed={8} /><text x={0} y={-150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text}>♀ 275 kg</text></g>}
          right={<g>{Array.from({length: men}).map((_, i) => <HumanFig key={i} x={-105 + i * 70} y={0} h={140} />)}{men > 0 && <text x={0} y={-160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>3 – 4 adults</text>}</g>} />
        <Appear at={A(L, 'b09', 0)}><Chip x={960} y={150} center text="females grow much bigger than males" color="#ff8a75" size={28} /></Appear>
        <Appear at={A(L, 'b10', 110)} out={A(L, 'b11', -4)}><Chip x={960} y={230} center text="♂ males ≈ 150 kg" color={T.cyan} size={30} /></Appear>
      </div>
      <Statement text="One of the largest animals without a backbone on the planet." at={A(L, 'b11', 0)} y={420} size={66} w={1500} hi={['largest', 'backbone']} />
      <Src text="Smithsonian Ocean Portal" at={A(L, 'b09', 30)} />
    </AbsoluteFill>
  );
};

export const Myth: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const beach = io(f, A(L, 'b13', -6), A(L, 'b15', -6));
  const stretch = ramp(f, A(L, 'b14', 30), A(L, 'b14', 150));
  const sep = io(f, A(L, 'b15', -6), A(L, 'b16', -6));
  const chart = io(f, A(L, 'b16', -6), A(L, 'b17', -6));
  const end = ramp(f, A(L, 'b17', -6), A(L, 'b17', 10));
  return (
    <AbsoluteFill style={{background: '#03070d'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - beach - sep - chart - end}}>
        {[['20 m', 0, 520], ['30 m', 40, 960], ['50 m', 80, 1400]].map(([t, o, x]) => <Big key={t as string} at={A(L, 'b12', o as number)} x={x as number} y={420} text={t as string} color={T.red} size={150} />)}
        {[0, 40, 80].map((o, i) => <Stamp key={i} x={[520, 960, 1400][i]} y={490} at={A(L, 'b12', 110 + i * 6)} text="?" size={70} />)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: beach}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #8fb7cf 0%, #c9dde6 40%, #e9d7b5 60%, #d7bf95 100%)'}} />
        <Svg>
          <path d="M 0 560 Q 480 540 960 570 T 1920 560 L 1920 620 Q 1400 600 960 630 T 0 610 Z" fill="rgba(255,255,255,0.6)" />
          <g transform="translate(1250 760) rotate(-4)"><Squid x={0} y={0} s={0.9} spread={0} reach={0.95} reachLen={900 + stretch * 900} seed={9} speed={0.05} rim={0} /></g>
        </Svg>
        <Appear at={A(L, 'b13', 10)}><Chip x={960} y={170} center text="washed up · dead" color="#5a3b20" size={28} solid /></Appear>
        <Appear at={A(L, 'b14', 50)}><Chip x={500} y={920} center text="tentacles stretch like rubber bands" color="#3b2a16" size={26} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: sep}}>
        <SepiaBg seed="my" />
        <div style={{position: 'absolute', left: 560, top: 260, width: 800, height: 520, background: '#efe2c4', transform: 'rotate(-2deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', padding: 50, fontFamily: '"Patrick Hand", cursive, serif', fontSize: 46, color: '#4a3520', lineHeight: 1.5}}>
          <div>Ship's log, 1890-something</div>
          <div style={{marginTop: 20}}>Sea monster sighted!</div>
          <div>Length: <span style={{color: '#a0291f'}}>at least 50 m</span>!!!</div>
          <div style={{fontSize: 30, opacity: 0.7, marginTop: 30}}>(measured: by eye)</div>
        </div>
        <Stamp x={1160} y={700} at={A(L, 'b15', 60)} text="NOT CHECKED" size={46} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: chart}}>
        <Svg>
          <line x1={300} x2={1640} y1={800} y2={800} stroke="#6f8bb0" strokeWidth={3} />
          {[0, 5, 10, 15, 20].map((m) => <g key={m}><line x1={300 + m * 64} x2={300 + m * 64} y1={800} y2={815} stroke="#6f8bb0" strokeWidth={3} /><text x={300 + m * 64} y={850} textAnchor="middle" fontFamily={F.mono} fontSize={26} fill={T.muted}>{m} m</text></g>)}
          <rect x={300} y={640} width={64 * 13 * ramp(f, A(L, 'b16', 10), A(L, 'b16', 50), easeOut)} height={70} rx={8} fill={T.gold} />
          <rect x={300} y={520} width={64 * 20 * ramp(f, A(L, 'b16', 120), A(L, 'b16', 170), easeOut)} height={70} rx={8} fill="none" stroke={T.red} strokeWidth={4} strokeDasharray="14 10" />
          <text x={320} y={690} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#05080f">largest measured ≈ 13 m</text>
          <text x={320} y={568} fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.red} opacity={ramp(f, A(L, 'b16', 150), A(L, 'b16', 170))}>possible ≈ 20 m? (statistical estimate)</text>
        </Svg>
        <Appear at={A(L, 'b16', 0)}><Chip x={960} y={300} center text="2016 study" color={T.cyan} size={30} /></Appear>
        <Stamp x={1400} y={420} at={A(L, 'b16', 220)} text="never measured" size={44} rot={-6} />
        <Src text="Paxton 2016, Journal of Zoology" at={A(L, 'b16', 10)} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Deep depth={800} seed="my2" />
        <Svg><Squid x={1800 - f * 0.6 + A(L, 'b17', 0) * 0.6} y={560} s={1} dark={0.5} spread={0.2} seed={10} reachLen={1300} /></Svg>
        <Statement text="Twelve meters of animal, moving silently in the dark, is more than enough." at={A(L, 'b17', 0)} y={150} size={56} w={1400} hi={['silently']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3: the eye
const PX = 22; // px per cm
export const Eye1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const comp = ramp(f, A(L, 'c02', -4), A(L, 'c02', 14));
  const r = 13.5 * PX * (0.6 + 0.4 * comp) + (1 - comp) * 220;
  const ball = io(f, A(L, 'c02', 70), A(L, 'c03', 0));
  const pup = ramp(f, A(L, 'c03', 0), A(L, 'c03', 20));
  const hu = ramp(f, A(L, 'c04', 0), A(L, 'c04', 20), easeOutBack);
  const ex = 960 - comp * 260;
  return (
    <AbsoluteFill style={{background: '#02050a'}}>
      <Ocean depth={900} />
      <BigEye x={ex} y={540} r={r} pupil={0.62} skin={comp < 0.5} />
      <Svg>
        <g opacity={ball}><circle cx={ex} cy={540} r={12 * PX} fill="none" stroke="#f08a3c" strokeWidth={6} strokeDasharray="12 10" /><text x={ex + 12 * PX + 30} y={300} fontFamily={F.head} fontWeight={900} fontSize={34} fill="#f08a3c">basketball ≈ 24 cm</text></g>
        <g opacity={pup}><circle cx={ex} cy={540} r={4.5 * PX} fill="none" stroke={T.cyan} strokeWidth={5} /></g>
        <g opacity={hu}><circle cx={1560} cy={540} r={1.25 * PX} fill="#fff" stroke="#9fb4c8" strokeWidth={2} /><circle cx={1560} cy={540} r={0.55 * PX} fill="#4a7a4a" /><circle cx={1560} cy={540} r={0.25 * PX} fill="#000" /></g>
      </Svg>
      <Measure x0={ex - 13.5 * PX} x1={ex + 13.5 * PX} y={200} p={ramp(f, A(L, 'c02', 10), A(L, 'c02', 50))} label="≈ 27 cm" o={comp} />
      <Appear at={A(L, 'c03', 10)}><Chip x={ex} y={890} center text="pupil ≈ 9 cm" color={T.cyan} size={30} /></Appear>
      <Appear at={A(L, 'c04', 10)}><Chip x={1560} y={620} center text="your eye ≈ 2.5 cm" color={T.text} size={26} /></Appear>
      <Big at={A(L, 'c04', 120)} x={1560} y={260} text="×10" sub="wider" color={T.gold} size={120} />
      <Statement text="Now… the eye." at={A(L, 'c01', 0)} out={B(L, 'c01', 4)} y={110} size={60} />
      <Src text="Nilsson et al. 2012, Current Biology" at={A(L, 'c02', 10)} />
    </AbsoluteFill>
  );
};

export const Eye2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const q = ramp(f, A(L, 'c07', -6), A(L, 'c07', 8));
  return (
    <AbsoluteFill>
      <Deep depth={700} seed="e2" bio={0.25} />
      <div style={{opacity: 1 - q}}>
        <div style={{position: 'absolute', left: 140, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: T.gold}}>BIGGEST EYES EVER MEASURED</div>
        <HBar x={140} y={250} w={1300} frac={1} at={A(L, 'c05', 40)} label="Colossal squid" value="up to ≈ 27–30 cm" color="#b07cff" />
        <HBar x={140} y={400} w={1300} frac={0.9} at={A(L, 'c05', 0)} label="Giant squid" value="≈ 27 cm" color="#ff7a63" />
        <HBar x={140} y={550} w={1300} frac={0.5} at={A(L, 'c06', 30)} label="Blue whale (largest animal ever)" value="≈ 15 cm · a grapefruit" color={T.cyan} />
        <HBar x={140} y={700} w={1300} frac={0.08} at={A(L, 'c06', 140)} label="You" value="≈ 2.5 cm" color={T.text} />
      </div>
      <Statement text="So why would a squid need eyes this huge?" at={A(L, 'c07', 0)} y={440} size={74} hi={['why']} />
      <Src text="Nilsson et al. 2012; Te Papa (colossal squid eye)" at={A(L, 'c05', 30)} />
    </AbsoluteFill>
  );
};

export const Eye3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const draw = ramp(f, A(L, 'c08', 40), A(L, 'c08', 160), easeOut);
  const fish = io(f, A(L, 'c09', -6), A(L, 'c10', -6));
  const idea = ramp(f, A(L, 'c10', 0), A(L, 'c10', 14));
  const X = (e: number) => 300 + e * 40; const Y = (v: number) => 820 - v * 520;
  const curve = (e: number) => 1 - Math.exp(-e / 3.2);
  const pts = Array.from({length: 61}).map((_, i) => { const e = (i / 60) * 30; return `${X(e)},${Y(curve(e))}`; });
  const n = Math.max(2, Math.round(61 * draw));
  return (
    <AbsoluteFill style={{background: '#03070d'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - idea}}>
        <Svg>
          <line x1={300} x2={1560} y1={820} y2={820} stroke="#6f8bb0" strokeWidth={3} /><line x1={300} x2={300} y1={820} y2={260} stroke="#6f8bb0" strokeWidth={3} />
          <text x={930} y={880} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted}>EYE SIZE →</text>
          <text x={250} y={540} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted} transform="rotate(-90 250 540)">SEEING SMALL THINGS →</text>
          <polyline points={pts.slice(0, n).join(' ')} fill="none" stroke={T.cyan} strokeWidth={7} strokeLinecap="round" />
          <g opacity={ramp(f, A(L, 'c08', 170), A(L, 'c08', 190))}><rect x={X(9)} y={240} width={X(30) - X(9)} height={580} fill="rgba(255,93,93,0.08)" /><text x={X(19)} y={300} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.red}>barely better</text></g>
          <g opacity={fish}><Fish x={X(2.5)} y={Y(curve(2.5)) - 60} s={1.6} color="#ffd36b" /><circle cx={X(2.5)} cy={Y(curve(2.5))} r={14} fill={T.gold} /></g>
          <g opacity={ramp(f, A(L, 'c08', 60), A(L, 'c08', 80))}><circle cx={X(27)} cy={Y(curve(27))} r={14} fill="#ff7a63" /><text x={X(27)} y={Y(curve(27)) - 30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#ff7a63">giant squid</text></g>
        </Svg>
        <Statement text="More light… but not much sharper." at={A(L, 'c08', 0)} y={110} size={54} />
        <Appear at={A(L, 'c09', 10)}><Chip x={X(2.5)} y={Y(curve(2.5)) + 60} center text="a fish-sized eye spots fish fine" color={T.gold} size={24} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: idea}}>
        <Deep depth={800} seed="e3" bio={0.4} />
        <Big at={A(L, 'c10', 0)} y={330} text="2012" sub="vision scientists do the maths" color={T.cyan} size={160} />
        <Statement text="…and find a fascinating idea." at={A(L, 'c10', 100)} y={620} size={56} hi={['fascinating']} />
      </div>
    </AbsoluteFill>
  );
};

export const Eye4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const wx = keys(f, [[0, 2100], [A(L, 'c12', 0), 1700], [A(L, 'c14', 0), 1500], [d, 1400]]);
  const glow = ramp(f, A(L, 'c12', 60), A(L, 'c12', 140));
  const dist = ramp(f, A(L, 'c14', 20), A(L, 'c14', 100), easeOut);
  const small = ramp(f, A(L, 'c15', 0), A(L, 'c15', 50), easeOut);
  return (
    <AbsoluteFill>
      <Ocean depth={950} />
      <MarineSnow seed="e4" o={0.6} />
      <Svg>
        <Squid x={380} y={560} s={0.5} spread={0.15} eyeGlow={0.3 + dist * 0.6} seed={11} />
        <Whale x={wx} y={520} s={0.6} dark={0.75} />
      </Svg>
      <GlowCloud cx={wx + 300} cy={520} rx={360} ry={120} o={glow} n={160} />
      <Svg>
        <line x1={380 - 20} y1={556} x2={380 + (wx - 420) * dist} y2={520} stroke={T.gold} strokeWidth={3} strokeDasharray="14 10" opacity={dist} />
        <line x1={360} y1={600} x2={360 + 260 * small} y2={620} stroke={T.red} strokeWidth={3} strokeDasharray="8 8" opacity={small} />
      </Svg>
      <Statement text="Not for finding food. For seeing something enormous coming." at={A(L, 'c11', 0)} out={B(L, 'c11', 10)} y={130} size={52} w={1500} hi={['enormous']} />
      <Appear at={A(L, 'c12', 80)} out={B(L, 'c13', 0)}><Chip x={960} y={150} center text="glowing plankton = a burglar alarm" color={SEA.bio} size={30} /></Appear>
      <Appear at={A(L, 'c13', 40)} out={B(L, 'c13', 0)}><Chip x={wx + 300} y={720} center text="diving sperm whale" color={T.muted} size={24} /></Appear>
      <Appear at={A(L, 'c14', 60)}><Chip x={(380 + wx) / 2} y={460} center text="> 120 m away" color={T.gold} size={36} solid /></Appear>
      <Appear at={A(L, 'c15', 20)}><Chip x={500} y={700} center text="smaller eye: much later" color={T.red} size={24} /></Appear>
      <Src text="Nilsson et al. 2012, Current Biology" at={A(L, 'c14', 40)} />
    </AbsoluteFill>
  );
};

export const Eye5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const light = ramp(f, A(L, 'c17', 60), A(L, 'c17', 140));
  return (
    <AbsoluteFill>
      <Ocean depth={950} />
      <MarineSnow seed="e5" o={0.5} />
      <Svg>
        <Squid x={430} y={540} s={0.55} spread={0.15} eyeGlow={0.6} seed={12} />
        <Whale x={1150} y={500} s={0.55} dark={0.6} />
      </Svg>
      <Sonar x={1150} y={480} dir={180} every={12} from={A(L, 'c16', 30)} reach={800} />
      <GlowCloud cx={1420} cy={500} rx={330} ry={110} o={0.6} n={120} />
      <Svg o={light}>{[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <line key={i} x1={1100 - t * 640} y1={500 + (i - 1) * 30 * (1 - t)} x2={1060 - t * 640} y2={500 + (i - 1) * 30 * (1 - t)} stroke={SEA.bio} strokeWidth={4} opacity={1 - t} strokeLinecap="round" />; })}</Svg>
      <Appear at={A(L, 'c17', 40)}><Chip x={1300} y={300} center text="SOUND" color="#b9f1ff" size={36} /></Appear>
      <Appear at={A(L, 'c17', 120)}><Chip x={430} y={300} center text="LIGHT" color={SEA.bio} size={36} /></Appear>
      <Stamp x={960} y={860} at={A(L, 'c18', 20)} text="hypothesis" color={T.gold} size={52} />
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {size1: Size1, size2: Size2, size3: Size3, myth: Myth, eye1: Eye1, eye2: Eye2, eye3: Eye3, eye4: Eye4, eye5: Eye5};
