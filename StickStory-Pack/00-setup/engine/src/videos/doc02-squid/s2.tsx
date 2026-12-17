// Chapter 4 (the hunter) + chapter 5 (arms, tentacles and a beak).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Glass, Stamp, SepiaBg} from '../../doc/kit';
import {FlatMap} from '../../doc/Globe';
import {Ocean, MarineSnow, Squid, Whale, Fish, ELure, Callout, Measure, DepthGauge, Beam, SEA} from '../../doc/sea';
import {SP, A, B, Deep, Svg, Lower, Big, Src, io} from './common';

/** camera + bait rig on a line */
const CamRig: React.FC<{x: number; y: number; flash?: number}> = ({x, y, flash = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={0} y1={-1200} x2={0} y2={0} stroke="rgba(220,230,240,0.6)" strokeWidth={2} />
    <rect x={-40} y={-30} width={80} height={60} rx={10} fill="#d9dee4" stroke="#4b5866" strokeWidth={3} /><circle cx={-40} cy={0} r={16} fill="#1a1f26" stroke="#9aa3ad" strokeWidth={3} />
    {flash > 0 && <circle cx={-40} cy={0} r={400 * flash} fill="rgba(255,255,240,0.5)" opacity={1 - flash} />}
    <line x1={0} y1={30} x2={0} y2={170} stroke="rgba(220,230,240,0.6)" strokeWidth={2} />
    <path d="M 0 170 q -14 20 0 34 q 10 0 10 -10" fill="none" stroke="#c9d2db" strokeWidth={3} />
    <Fish x={0} y={150} s={0.7} color="#c9b48a" />
  </g>
);

export const Hunt1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const old = 1 - ramp(f, A(L, 'd03', -6), A(L, 'd03', 8));
  const map = io(f, A(L, 'd03', 0), A(L, 'd03', 120));
  const rigO = ramp(f, A(L, 'd03', 110), A(L, 'd03', 130));
  const m = keys(f, [[A(L, 'd03', 120), 0], [B(L, 'd03', 0), 900]]);
  const flash = clamp01((f - A(L, 'd04', 40)) / 10);
  const photo = ramp(f, A(L, 'd04', 50), A(L, 'd04', 64), easeOutBack);
  return (
    <AbsoluteFill style={{background: '#02050a'}}>
      <div style={{position: 'absolute', inset: 0, opacity: old}}>
        <SepiaBg seed="h1" dark />
        <Svg><Squid x={1100} y={560 + Math.sin(f / 40) * 20} s={0.9} spread={0.05} speed={0.25} rim={0} seed={13} rot={-8} /></Svg>
        <Lower at={A(L, 'd01', 20)} kicker="the old idea" text="A lazy, drifting giant" color={T.gold} />
        <Appear at={A(L, 'd02', 60)}><Chip x={1100} y={250} center text="hanging in the water · waiting" color="#d7bf95" size={28} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <FlatMap scale={900} focus={[142, 27]} at={[960, 560]} lights={0.2} hubs={[{name: 'Tokyo', o: 0.6}]}>
          {(proj) => { const [x, y] = proj([142.2, 27.1]); return <g><circle cx={x} cy={y} r={14} fill="#ff7a63" /><circle cx={x} cy={y} r={30 + (f % 45) / 2} fill="none" stroke="#ff7a63" strokeWidth={3} opacity={1 - (f % 45) / 45} />
            <text x={x + 34} y={y + 10} fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text} stroke="#02050a" strokeWidth={6} paintOrder="stroke">Ogasawara Islands</text></g>; }}
        </FlatMap>
        <Appear at={A(L, 'd03', 10)}><Chip x={960} y={150} center text="September 2004 · Japan" color={T.gold} size={32} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: rigO * (1 - map)}}>
        <Ocean depth={Math.max(200, m)} />
        <MarineSnow seed="h1s" speed={1.6} />
        <Svg><CamRig x={960} y={560} flash={flash} />{photo > 0 && <Squid x={1300} y={720} s={0.5} spread={0.6} seed={14} o={0.5} dark={0.3} />}</Svg>
        <DepthGauge m={m} max={1000} />
        {photo > 0 && <div style={{position: 'absolute', left: 260, top: 210, width: 620, height: 450, transform: `rotate(-4deg) scale(${photo})`, background: '#f4f1ea', padding: 18, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{width: '100%', height: 360, background: 'radial-gradient(circle at 60% 50%, #1b3a55, #050b14)', position: 'relative', overflow: 'hidden'}}>
            <svg width="584" height="360" style={{position: 'absolute', inset: 0}}><Squid x={380} y={180} s={0.42} spread={0.7} seed={15} rim={0.2} /></svg>
          </div>
          <div style={{fontFamily: F.mono, fontSize: 22, color: '#333', marginTop: 16}}>2004 · 900 m · FIRST PHOTO ALIVE</div>
        </div>}
      </div>
      <Src text="Kubodera & Mori 2005, Proc. R. Soc. B" at={A(L, 'd03', 20)} />
    </AbsoluteFill>
  );
};

export const Hunt2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const att = ramp(f, A(L, 'd06', 0), A(L, 'd06', 40), easeOut);
  const ball = ramp(f, A(L, 'd06', 60), A(L, 'd06', 120));
  const sx = 1500 - att * 420;
  const hooked = f > A(L, 'd07', 20);
  const tug = hooked && f < A(L, 'd08', 150) ? Math.sin(f / 4) * 14 : 0;
  const hours = Math.min(4, ramp(f, A(L, 'd08', 10), A(L, 'd08', 110)) * 4);
  const freed = ramp(f, A(L, 'd08', 140), A(L, 'd08', 200));
  const end = ramp(f, A(L, 'd09', -6), A(L, 'd09', 10));
  return (
    <AbsoluteFill>
      <Deep depth={900} seed="h2" bio={0.4} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - end}}>
        <Svg>
          <line x1={960} y1={-10} x2={960} y2={560} stroke="rgba(220,230,240,0.6)" strokeWidth={2} />
          <Fish x={960} y={580} s={0.9} color="#c9b48a" o={1 - ball * 0.8} />
          <Squid x={sx + freed * 900 + tug} y={570 + tug * 0.3} s={0.85} rot={-6 + ball * 4} spread={ball > 0 ? 1 - ball : att * 0.9} reach={hooked ? 0.6 : 0} reachLen={700} seed={16} suckers />
          {freed > 0 && <path d={`M 840 600 q -120 40 -260 10 q -120 -30 -200 20`} stroke="#8e2c2a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={freed} />}
        </Svg>
        <Statement text="Nobody expected this." at={A(L, 'd05', 0)} out={B(L, 'd05', 6)} y={140} size={60} />
        <Appear at={A(L, 'd06', 70)} out={A(L, 'd07', -4)}><Chip x={960} y={150} center text="arms wrapped into a ball · like a python" color={T.gold} size={28} /></Appear>
        <Appear at={A(L, 'd07', 20)} out={A(L, 'd08', -4)}><Chip x={960} y={150} center text="tentacle caught on the hook" color={T.red} size={28} /></Appear>
        <Big at={A(L, 'd08', 10)} out={A(L, 'd08', 140)} y={120} text={`${hours.toFixed(1)} h`} sub="fighting the line" color={T.red} />
        <Measure x0={380} x1={840} y={700} p={freed} label="5.5 m piece left behind" o={freed} color={T.gold} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Svg><Squid x={1300} y={560} s={1.05} spread={0.55} reach={0.2} seed={17} eyeGlow={0.4} suckers /></Svg>
        <Stamp x={700} y={480} at={A(L, 'd09', 40)} text="active predator" color={T.red} size={72} />
      </div>
      <Src text="Kubodera & Mori 2005, Proc. R. Soc. B" at={0} />
    </AbsoluteFill>
  );
};

export const Hunt3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const spot = ramp(f, A(L, 'd11', 20), A(L, 'd11', 60));
  const shoot = keys(f, [[A(L, 'd12', 10), 0], [A(L, 'd12', 30), 1], [A(L, 'd13', 0), 1], [A(L, 'd13', 90), 0.05]], easeOut);
  const pull = ramp(f, A(L, 'd13', 0), A(L, 'd13', 90));
  const fx = 1350 - 180 - (1350 - 180 - 820) * 0 - pull * 0;
  const preyX = keys(f, [[0, 520], [A(L, 'd13', 0), 520], [A(L, 'd13', 90), 1200]]);
  const step = f >= A(L, 'd13') ? 2 : f >= A(L, 'd12') ? 1 : f >= A(L, 'd11') ? 0 : -1;
  return (
    <AbsoluteFill>
      <Deep depth={850} seed="h3" bio={0.3} />
      <Svg>
        <Squid x={1460} y={560} s={0.8} spread={0.2 + pull * 0.5} reach={shoot} reachLen={1160} eyeGlow={spot * 0.8} seed={18} suckers />
        <g opacity={1 - ramp(f, A(L, 'd13', 80), A(L, 'd13', 100))}>
          <Fish x={preyX} y={560} s={1.3} color="#9fd6ff" />
          <circle cx={preyX} cy={560} r={60} fill={SEA.bio} opacity={spot * 0.25 * (0.6 + 0.4 * Math.sin(f / 4))} />
        </g>
      </Svg>
      <Statement text="So how does it hunt?" at={A(L, 'd10', 0)} out={B(L, 'd10', 6)} y={150} size={64} />
      {['1 · SPOT', '2 · STRIKE', '3 · PULL & HOLD'].map((t, i) => <Chip key={t} x={500 + i * 460} y={170} center text={t} color={step === i ? T.gold : T.dim} size={30} solid={step === i} o={step >= 0 ? 1 : 0} />)}
      <Appear at={A(L, 'd12', 40)}><Chip x={600} y={720} center text="toothed suckers lock on" color={T.red} size={26} /></Appear>
    </AbsoluteFill>
  );
};

export const Hunt4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const it = (i: number, id: string, off: number) => ramp(f, A(L, id, off + i * 8), A(L, id, off + 12 + i * 8), easeOutBack);
  return (
    <AbsoluteFill style={{background: '#03070d'}}>
      <Deep depth={700} seed="h4" bio={0.2} />
      <Glass x={360} y={200} w={1200} h={560} accent="#ff8a75" title="Stomach contents · giant squid off New Zealand">
        <svg width="1140" height="450">
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${130 + i * 120} 140) scale(${it(i, 'd14', 40)})`}><Fish x={0} y={0} s={1.2} color="#c9d2db" /></g>)}
          <text x={300} y={250} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted} opacity={it(0, 'd14', 40)}>deep-sea fish</text>
          {[0, 1].map((i) => <g key={i} transform={`translate(${720 + i * 220} 130) scale(${it(i, 'd14', 110)})`}><Squid x={60} y={0} s={0.32} spread={0.1} seed={19 + i} rim={0} /></g>)}
          <text x={840} y={250} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={28} fill={T.muted} opacity={it(0, 'd14', 110)}>other squid</text>
          <g opacity={ramp(f, A(L, 'd15', 0), A(L, 'd15', 16))}><rect x={420} y={300} width={300} height={110} rx={16} fill="rgba(255,93,93,0.12)" stroke={T.red} strokeWidth={3} />
            <text x={570} y={370} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={T.red}>giant squid ?!</text></g>
        </svg>
      </Glass>
      <Appear at={A(L, 'd15', 80)}><Chip x={720} y={850} center text="cannibalism?" color={T.red} size={30} /></Appear>
      <Appear at={A(L, 'd15', 150)}><Chip x={1200} y={850} center text="…or eaten in the net?" color={T.cyan} size={30} /></Appear>
      <Src text="Bolstad & O'Shea 2004, NZ J. Marine & Freshwater Research" at={A(L, 'd14', 20)} />
    </AbsoluteFill>
  );
};

/** red-light camera "Medusa" */
const Medusa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 0 L 900 -260 L 900 260 Z" fill="rgba(255,40,40,0.08)" />
    <rect x={-90} y={-60} width={140} height={120} rx={16} fill="#2c3440" stroke="#7b8794" strokeWidth={4} />
    <circle cx={50} cy={0} r={30} fill="#1a0505" stroke="#ff3b3b" strokeWidth={6} />
    <circle cx={50} cy={0} r={10} fill="#ff3b3b" />
    <line x1={-20} y1={-60} x2={-20} y2={-600} stroke="rgba(220,230,240,0.4)" strokeWidth={2} />
  </g>
);
export const Hunt5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sq = ramp(f, A(L, 'd19', 50), A(L, 'd19', 170), easeOut);
  const grab = ramp(f, A(L, 'd19', 150), A(L, 'd19', 185));
  const red = ramp(f, A(L, 'd17', 0), A(L, 'd17', 30));
  return (
    <AbsoluteFill>
      <Ocean depth={760} />
      <MarineSnow seed="h5" o={0.6} />
      <AbsoluteFill style={{background: `rgba(120,0,0,${0.18 * red})`, mixBlendMode: 'screen'}} />
      <Svg>
        <g opacity={red}><Medusa x={260} y={620} /></g>
        <g opacity={ramp(f, A(L, 'd18', 30), A(L, 'd18', 50))}><ELure x={1020} y={600} r={70} /></g>
        <Squid x={1900 - sq * 620} y={600 - sq * 10} s={0.85} spread={0.2 + grab * 0.7} reach={grab} reachLen={500} seed={21} o={sq} suckers />
      </Svg>
      <Appear at={A(L, 'd16', 0)}><Chip x={960} y={140} center text="2019 · Gulf of Mexico · Edith Widder's team" color={T.gold} size={30} /></Appear>
      <Appear at={A(L, 'd17', 20)}><Chip x={330} y={460} center text="red-light camera" color="#ff6b6b" size={24} /></Appear>
      <Appear at={A(L, 'd18', 40)}><Chip x={1020} y={760} center text="fake glowing jellyfish" color={SEA.bio} size={24} /></Appear>
      <DepthGauge m={keys(f, [[A(L, 'd19', 0), 600], [A(L, 'd19', 60), 760]])} max={1000} o={ramp(f, A(L, 'd19', 0), A(L, 'd19', 14))} />
      <Appear at={A(L, 'd20', 0)}><Chip x={960} y={240} center text="hunting whatever set off the alarm" color={T.cyan} size={28} solid /></Appear>
      <Src text="NOAA Ocean Exploration 2019 (Journey into Midnight)" at={A(L, 'd16', 10)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5: body
export const Body1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const zoom = ramp(f, A(L, 'e04', 0), A(L, 'e04', 40));
  return (
    <AbsoluteFill>
      <Deep depth={700} seed="b1" bio={0.2} />
      <Svg><g transform={`translate(960 540) scale(${1 + zoom * 0.8}) translate(${-(960 - zoom * 740)} ${-540})`}><Squid x={1350} y={540} s={0.95} spread={0.45} reach={0.7} reachLen={1150} seed={22} suckers /></g></Svg>
      <div style={{opacity: 1 - zoom}}>
        <Callout x={980} y={300} tx={1020} ty={500} text="8 arms · 2 rows of suckers" o={ramp(f, A(L, 'e02', 10), A(L, 'e02', 24))} color={T.gold} />
        <Callout x={420} y={800} tx={520} ty={655} text="2 feeding tentacles" o={ramp(f, A(L, 'e03', 10), A(L, 'e03', 24))} color={T.cyan} />
        <Callout x={110} y={250} tx={220} ty={355} text="the club" o={ramp(f, A(L, 'e03', 120), A(L, 'e03', 134))} color="#ff8a75" />
      </div>
      <Appear at={A(L, 'e04', 50)}><Chip x={960} y={200} center text="the strongest grip · suckers up to ≈ 5 cm" color="#ff8a75" size={30} solid /></Appear>
      <Statement text="A closer look at the weapons." at={A(L, 'e01', 0)} out={B(L, 'e01', 6)} y={130} size={58} />
    </AbsoluteFill>
  );
};

/** close-up sucker with toothed chitin ring */
const Sucker: React.FC<{x: number; y: number; r: number; teeth: number; bite?: number}> = ({x, y, r, teeth, bite = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.25} fill="#b5483d" /><circle r={r * 1.1} fill="#e8b9a8" stroke="#7a2a26" strokeWidth={4} />
    <circle r={r * 0.92} fill="#f4e6cf" stroke="#6f5a3a" strokeWidth={5} />
    {Array.from({length: 28}).map((_, i) => { const a = (i / 28) * Math.PI * 2; const k = teeth; return <path key={i} transform={`rotate(${(a * 180) / Math.PI})`} d={`M ${r * 0.9} -${r * 0.06} L ${r * (0.9 - 0.22 * k - bite * 0.05)} 0 L ${r * 0.9} ${r * 0.06} Z`} fill="#e9dcc0" stroke="#6f5a3a" strokeWidth={2} />; })}
    <circle r={r * 0.55} fill="#7a2a26" /><circle r={r * 0.4} fill="#3a0f10" />
  </g>
);
export const Body2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const teeth = ramp(f, A(L, 'e06', 30), A(L, 'e06', 80), easeOut);
  const scar = ramp(f, A(L, 'e08', -6), A(L, 'e08', 10));
  return (
    <AbsoluteFill style={{background: '#06080d'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - scar}}>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #3a1416, #0a0304 70%)'}} />
        <Svg><Sucker x={960} y={560} r={280} teeth={teeth} bite={Math.max(0, Math.sin(f / 6)) * ramp(f, A(L, 'e07', 0), A(L, 'e07', 20))} /></Svg>
        <Statement text="Not soft little suction cups." at={A(L, 'e05', 0)} y={90} size={56} />
        <Callout x={1400} y={260} tx={1210} ty={430} text="toothed ring · chitin" o={ramp(f, A(L, 'e06', 60), A(L, 'e06', 74))} color={T.gold} />
        <Appear at={A(L, 'e06', 140)}><Chip x={1520} y={330} center text="same stuff as insect shells" color={T.muted} size={22} /></Appear>
        <Appear at={A(L, 'e07', 30)}><Chip x={960} y={950} center text="slippery prey can't escape" color={T.red} size={28} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: scar}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #4f5965, #2c333c)'}} />
        <Svg>{Array.from({length: 14}).map((_, i) => { const o = ramp(f, A(L, 'e08', 20 + i * 6), A(L, 'e08', 30 + i * 6)); const x = 300 + ((i * 397) % 1320); const y = 250 + ((i * 211) % 560); const r = 30 + (i % 4) * 14;
          return <g key={i} opacity={o}><circle cx={x} cy={y} r={r} fill="none" stroke="#d7d0c3" strokeWidth={5} />{Array.from({length: 16}).map((_, k) => <circle key={k} cx={x + Math.cos(k / 16 * 6.28) * r} cy={y + Math.sin(k / 16 * 6.28) * r} r={2.2} fill="#efe9de" />)}</g>; })}
          {Array.from({length: 18}).map((_, i) => <path key={'w' + i} d={`M ${i * 120} 0 q 40 540 -10 1080`} stroke="rgba(0,0,0,0.12)" strokeWidth={6} fill="none" />)}</Svg>
        <Lower at={A(L, 'e08', 40)} kicker="sperm whale skin" text="Rings of tooth marks" color={T.gold} />
      </div>
    </AbsoluteFill>
  );
};

const Beak: React.FC<{x: number; y: number; s: number; open: number}> = ({x, y, s, open}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${-open * 14})`}><path d="M 0 -10 C -40 -120 -180 -150 -260 -60 C -220 -80 -150 -70 -120 -10 Z" fill="#2b1d12" stroke="#c9a46a" strokeWidth={4} /><path d="M -240 -66 C -200 -80 -160 -70 -130 -30" fill="none" stroke="rgba(255,220,160,0.3)" strokeWidth={6} /></g>
    <g transform={`rotate(${open * 14})`}><path d="M 0 10 C -30 110 -140 140 -220 70 C -170 80 -130 60 -110 10 Z" fill="#3a2716" stroke="#c9a46a" strokeWidth={4} /></g>
  </g>
);
export const Body3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const open = (Math.sin(f / 10) * 0.5 + 0.5) * ramp(f, A(L, 'e11', 0), A(L, 'e11', 20));
  const parrot = io(f, A(L, 'e10', 0), A(L, 'e11', -4));
  const rad = ramp(f, A(L, 'e11', 90), A(L, 'e11', 110));
  return (
    <AbsoluteFill style={{background: '#05070c'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 45% 50%, #4a1a1c, #06070c 65%)'}} />
      <Svg>
        {Array.from({length: 8}).map((_, i) => { const a = (i / 8) * 360; return <path key={i} transform={`translate(860 540) rotate(${a})`} d="M 120 -40 C 300 -60 500 -20 900 -10 L 900 10 C 500 20 300 60 120 40 Z" fill="#7a2a26" opacity={0.75 - ramp(f, A(L, 'e09', 30), A(L, 'e09', 80)) * 0.45} />; })}
        <circle cx={860} cy={540} r={150} fill="#2a0c0e" />
        <g opacity={ramp(f, A(L, 'e09', 60), A(L, 'e09', 80))}><Beak x={980} y={540} s={1.1} open={open} /></g>
        <g opacity={rad} transform="translate(1250 760)">{Array.from({length: 9}).map((_, i) => { const t = ((f / 3 + i * 10) % 90); return <path key={i} d={`M ${-t * 3} 0 l 10 -18 l 10 18`} fill="#e9dcc0" />; })}<rect x={-280} y={0} width={300} height={16} rx={8} fill="#b5483d" /></g>
        <g opacity={parrot} transform="translate(1520 330)"><path d="M 0 0 C 0 -80 90 -110 140 -60 C 170 -30 150 30 100 50 C 120 10 90 -20 60 -10 Z" fill="#e9a43a" stroke="#6b4a1a" strokeWidth={4} /><circle cx={-40} cy={-30} r={80} fill="#4aa55a" /><circle cx={-50} cy={-50} r={10} fill="#111" /></g>
      </Svg>
      <Lower at={A(L, 'e09', 60)} kicker="in the centre of the arms" text="A beak" color={T.gold} />
      <Appear at={A(L, 'e10', 20)} out={A(L, 'e11', -4)}><Chip x={1520} y={500} center text="like a parrot's · chitin + protein" color={T.gold} size={24} /></Appear>
      <Appear at={A(L, 'e11', 100)}><Chip x={1150} y={860} center text="radula: a tongue with tiny teeth" color={T.cyan} size={26} /></Appear>
    </AbsoluteFill>
  );
};

export const Body4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const big = ramp(f, A(L, 'e14', 0), A(L, 'e14', 50));
  const warn = f > A(L, 'e14', 40) ? 0.5 + 0.5 * Math.sin(f / 3) : 0;
  return (
    <AbsoluteFill style={{background: '#05070c'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #142338, #05070c 70%)'}} />
      <Svg>
        <defs><radialGradient id="brain" cx="50%" cy="40%"><stop offset="0" stopColor="#f2c9d6" /><stop offset="1" stopColor="#b56a85" /></radialGradient></defs>
        <g opacity={ramp(f, A(L, 'e13', 0), A(L, 'e13', 20))}>
          <rect x={300} y={505} width={1320} height={70} rx={35} fill="#7a3a3a" opacity={0.7} />
          <ellipse cx={960} cy={540} rx={260} ry={200} fill="url(#brain)" stroke={warn ? `rgba(255,60,60,${warn})` : '#7a3d55'} strokeWidth={warn ? 14 : 4} />
          <ellipse cx={960} cy={540} rx={70} ry={50} fill="#05070c" />
          <rect x={300} y={515} width={1320} height={50} rx={25} fill="#a14a46" opacity={0.85} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${800 + i * 60} 400 q 20 40 0 80`} stroke="#9a5470" strokeWidth={4} fill="none" />)}
        </g>
        <g transform={`translate(${keys(f, [[A(L, 'e13', 60), 320], [A(L, 'e13', 130), 700], [A(L, 'e14', 0), 700], [A(L, 'e14', 50), 760]])} 540)`}>
          <circle r={20 + big * 70} fill="#d9a46a" stroke="#6b4a1a" strokeWidth={4} opacity={ramp(f, A(L, 'e13', 50), A(L, 'e13', 60))} />
        </g>
      </Svg>
      <Statement text="A brain shaped like a doughnut." at={A(L, 'e13', 0)} out={A(L, 'e14', -4)} y={140} size={62} hi={['doughnut.']} />
      <Appear at={A(L, 'e13', 60)}><Chip x={420} y={640} center text="throat" color={T.muted} size={24} /></Appear>
      <Appear at={A(L, 'e14', 40)}><Chip x={960} y={860} center text="too big = brain injury" color={T.red} size={32} solid /></Appear>
      <Statement text="There's a strange reason the pieces must be small." at={A(L, 'e12', 0)} out={B(L, 'e12', 4)} y={440} size={56} />
    </AbsoluteFill>
  );
};

const Heart: React.FC<{x: number; y: number; s: number; beat: number; label: string; color?: string}> = ({x, y, s, beat, label, color = '#5f8cff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + beat * 0.08)})`}>
    <path d="M 0 30 C -60 -10 -60 -60 -25 -60 C -8 -60 0 -45 0 -35 C 0 -45 8 -60 25 -60 C 60 -60 60 -10 0 30 Z" fill={color} stroke="#1b2a5a" strokeWidth={3} />
    <text y={70} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={20} fill={T.text}>{label}</text>
  </g>
);
export const Body5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const beat = Math.max(0, Math.sin(f / 5)) ** 4;
  const hearts = io(f, A(L, 'e16', -6), A(L, 'e18', -6));
  const blood = ramp(f, A(L, 'e17', 0), A(L, 'e17', 30));
  const balloon = io(f, A(L, 'e18', -6), A(L, 'e20', -6));
  const whale = ramp(f, A(L, 'e20', -6), A(L, 'e20', 10));
  return (
    <AbsoluteFill style={{background: '#04070c'}}>
      <Deep depth={700} seed="b5" bio={0.25} />
      <Statement text="The rest of the body is just as alien." at={A(L, 'e15', 0)} out={B(L, 'e15', 4)} y={440} size={60} />
      <div style={{position: 'absolute', inset: 0, opacity: hearts}}>
        <Svg>
          <Squid x={1150} y={560} s={1.25} spread={0.15} seed={23} o={0.35} rim={0} />
          <Heart x={1310} y={510} s={1} beat={beat} label="gill heart" />
          <Heart x={1310} y={640} s={1} beat={beat} label="gill heart" />
          <Heart x={1450} y={575} s={1.3} beat={beat} label="body heart" />
        </Svg>
        <Big at={A(L, 'e16', 0)} x={420} y={250} text="3" sub="hearts" color="#5f8cff" size={200} />
        <div style={{position: 'absolute', left: 140, top: 640, opacity: blood, fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text}}>
          Blue blood <span style={{display: 'inline-block', padding: '4px 16px', borderRadius: 10, background: '#2f6fd6', marginLeft: 10}}>Cu</span>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted, marginTop: 10}}>copper carries the oxygen · not iron <span style={{color: '#ff6b6b'}}>Fe</span></div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: balloon}}>
        <Svg>
          <g transform={`translate(0 ${Math.sin(f / 30) * 18})`}><Squid x={1180} y={540} s={1} spread={0.15} seed={24} />
            <ellipse cx={1180 + 230} cy={540} rx={200} ry={50} fill="rgba(140,255,200,0.18)" stroke="#5fe0a0" strokeWidth={3} strokeDasharray="10 8" /></g>
        </Svg>
        <Lower at={A(L, 'e18', 30)} kicker="body fluid" text="Ammonium · lighter than seawater" color="#5fe0a0" />
        <Appear at={A(L, 'e19', 40)}><Chip x={500} y={300} center text="floats like a living balloon" color="#5fe0a0" size={30} /></Appear>
        <Appear at={A(L, 'e19', 150)}><Chip x={500} y={390} center text="…and tastes bitter" color={T.gold} size={30} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: whale}}>
        <Svg><Whale x={500} y={260 + ramp(f, A(L, 'e20', 0), d) * 400} s={0.85} rot={28} dark={0.3} /></Svg>
        <Big at={A(L, 'e20', 20)} x={1450} y={760} text="1 km" sub="worth the dive" color={T.cyan} size={110} />
      </div>
    </AbsoluteFill>
  );
};

export const SCENES2: Record<string, React.FC<SP>> = {hunt1: Hunt1, hunt2: Hunt2, hunt3: Hunt3, hunt4: Hunt4, hunt5: Hunt5, body1: Body1, body2: Body2, body3: Body3, body4: Body4, body5: Body5};
