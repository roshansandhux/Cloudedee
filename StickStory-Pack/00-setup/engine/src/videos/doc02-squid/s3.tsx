// Chapter 6 (giant squid vs sperm whale) + chapter 7 (why we rarely see them).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Glass, Stamp, SepiaBg, HBar} from '../../doc/kit';
import {FlatMap} from '../../doc/Globe';
import {Ocean, MarineSnow, Squid, Whale, Fish, Measure, Sonar, GlowCloud, Sub, Beam, DepthGauge, SEA} from '../../doc/sea';
import {SP, A, B, Deep, Svg, Lower, Big, Src, io} from './common';

const BeakIcon: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number}> = ({x, y, s = 1, c = '#3a2716', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -4 C -16 -40 -60 -48 -86 -20 C -70 -26 -50 -22 -40 -4 Z" fill={c} stroke="#c9a46a" strokeWidth={2} />
    <path d="M 0 4 C -10 36 -46 46 -72 22 C -56 26 -42 20 -36 4 Z" fill={c} stroke="#c9a46a" strokeWidth={2} />
  </g>
);

export const Whale1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const len = ramp(f, A(L, 'f02', 10), A(L, 'f02', 60), easeOut);
  const brain = io(f, A(L, 'f03', 0), A(L, 'f04', -4));
  const dive = ramp(f, A(L, 'f04', -6), A(L, 'f04', 10));
  const draw = ramp(f, A(L, 'f04', 10), A(L, 'f04', 220));
  const Y = (m: number) => 220 + m * 0.3;
  const prof: [number, number][] = [[0, 0], [0.1, 300], [0.18, 700], [0.28, 950], [0.36, 0], [0.48, 0], [0.56, 600], [0.64, 2100], [0.74, 1800], [0.84, 0], [1, 0]];
  const pts = prof.map(([t, m]) => `${200 + t * 1500},${Y(m)}`);
  return (
    <AbsoluteFill>
      <Deep depth={250} seed="w1" bio={0} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - dive}}>
        <Svg><Whale x={330} y={560} s={1.25} /></Svg>
        <Measure x0={330} x1={330 + 1070 * 1.25 * len} y={300} p={len} label="≈ 16 m · 40+ tonnes" o={ramp(f, A(L, 'f02', 0), A(L, 'f02', 10))} />
        <Lower at={A(L, 'f01', 10)} out={A(L, 'f02', -6)} kicker="Physeter macrocephalus" text="The sperm whale" color={T.cyan} />
        <Appear at={A(L, 'f01', 80)} out={A(L, 'f02', -6)}><Chip x={960} y={170} center text="largest predator with teeth" color={T.gold} size={30} /></Appear>
        <Svg o={brain}><ellipse cx={560} cy={500} rx={90} ry={60} fill="rgba(242,184,75,0.25)" stroke={T.gold} strokeWidth={4} /><text x={560} y={420} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold}>largest brain ever</text></Svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dive}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a6fae 0%, #0b244a 25%, #020813 70%)'}} />
        <Svg>
          {[0, 500, 1000, 1500, 2000].map((m) => <g key={m}><line x1={180} x2={1740} y1={Y(m)} y2={Y(m)} stroke="rgba(200,230,255,0.12)" strokeWidth={2} /><text x={160} y={Y(m) + 8} textAnchor="end" fontFamily={F.mono} fontSize={22} fill={T.muted}>{m} m</text></g>)}
          <polyline points={pts.join(' ')} fill="none" stroke={T.cyan} strokeWidth={6} strokeDasharray="6000" strokeDashoffset={6000 * (1 - draw)} strokeLinejoin="round" />
        </Svg>
        <Appear at={A(L, 'f04', 80)}><Chip x={450} y={Y(950) + 40} center text="usual: few hundred m – 1 km" color={T.cyan} size={24} /></Appear>
        <Appear at={A(L, 'f04', 200)}><Chip x={1160} y={Y(2100) + 50} center text="some: deeper than 2,000 m" color={T.gold} size={24} /></Appear>
        <Big at={A(L, 'f05', 0)} x={1500} y={420} text="≈ 1 hour" sub="holding its breath" color={T.cyan} size={90} />
      </div>
      <Src text="NOAA Fisheries; Aquarium of the Pacific" at={A(L, 'f02', 10)} />
    </AbsoluteFill>
  );
};

export const Whale2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const echo = (k: number) => ramp(f, A(L, 'f08', 20 + k * 45), A(L, 'f08', 32 + k * 45));
  return (
    <AbsoluteFill>
      <Ocean depth={1100} />
      <MarineSnow seed="w2" o={0.5} />
      <Svg><Whale x={1080} y={560} s={0.72} dark={0.35} /></Svg>
      <Sonar x={1080} y={530} dir={180} every={10} from={A(L, 'f07', 0)} reach={1000} spread={40} />
      <Svg>
        <g opacity={echo(0)}><path d="M 140 900 L 260 640 L 380 900 Z" fill="none" stroke="#b9f1ff" strokeWidth={4} strokeDasharray="10 8" /><text x={260} y={950} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill="#b9f1ff">A rock.</text></g>
        <g opacity={echo(1)}><g transform="translate(400 330) scale(1.6)"><path d="M -40 0 C -20 -18 20 -18 34 0 C 20 18 -20 18 -40 0 Z M 30 0 L 60 -16 L 60 16 Z" fill="none" stroke="#b9f1ff" strokeWidth={3} strokeDasharray="6 5" /></g><text x={400} y={420} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill="#b9f1ff">A fish.</text></g>
        <g opacity={echo(2)}><Squid x={600} y={600} s={0.42} o={0.5} spread={0.2} seed={25} dark={0.6} rim={1.5} /><text x={560} y={700} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={26} fill="#b9f1ff">A squid.</text></g>
      </Svg>
      <Statement text="It hunts with sound." at={A(L, 'f06', 40)} out={A(L, 'f07', 10)} y={140} size={64} hi={['sound.']} hiColor={T.cyan} />
      <Appear at={A(L, 'f07', 30)}><Chip x={960} y={150} center text="clicks among the loudest sounds of any animal" color="#b9f1ff" size={28} /></Appear>
    </AbsoluteFill>
  );
};

export const Whale3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const n = Math.floor(ramp(f, A(L, 'f10', 40), A(L, 'f11', 80)) * 160);
  const big = ramp(f, A(L, 'f12', 50), A(L, 'f12', 80));
  const end = ramp(f, A(L, 'f13', -6), A(L, 'f13', 10));
  return (
    <AbsoluteFill style={{background: '#04070c'}}>
      <Deep depth={600} seed="w3" bio={0.2} />
      <div style={{opacity: 1 - end}}>
        <Svg>
          <Whale x={240} y={500} s={1.35} o={0.25} />
          <ellipse cx={1000} cy={600} rx={420} ry={240} fill="rgba(120,60,60,0.25)" stroke="#a65a5a" strokeWidth={4} strokeDasharray="12 8" />
          {Array.from({length: n}).map((_, i) => { const a = i * 2.4; const r = Math.sqrt(i / 160); return <BeakIcon key={i} x={1000 + Math.cos(a) * r * 380} y={600 + Math.sin(a) * r * 210} s={0.32} rot={i * 47} />; })}
          {big > 0 && [0, 1, 2].map((i) => <g key={i} opacity={big}><BeakIcon x={880 + i * 140} y={560 + (i % 2) * 70} s={1.0 * big} rot={-10 + i * 20} c="#5a1f12" /><circle cx={840 + i * 140} cy={560 + (i % 2) * 70} r={70} fill="none" stroke={T.gold} strokeWidth={4} /></g>)}
        </Svg>
        <Statement text="Squid beaks are too hard to digest." at={A(L, 'f10', 0)} out={A(L, 'f11', -4)} y={130} size={56} />
        <Big at={A(L, 'f11', 0)} out={A(L, 'f12', -4)} y={120} text="thousands" sub="of beaks in a single whale" color={T.gold} size={100} />
        <Appear at={A(L, 'f12', 60)}><Chip x={960} y={170} center text="some came from giants" color={T.gold} size={32} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Statement text="Sperm whales have caught far more giant squid than scientists ever have." at={A(L, 'f13', 0)} y={380} size={64} w={1500} hi={['far', 'more']} />
      </div>
      <Src text="Discover Magazine; Carnegie Museum of Natural History" at={A(L, 'f10', 20)} />
    </AbsoluteFill>
  );
};

export const Whale4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const clue = (k: number) => ramp(f, A(L, 'f16', 30 + k * 70), A(L, 'f16', 46 + k * 70), easeOutBack);
  return (
    <AbsoluteFill style={{background: '#04070c'}}>
      <Deep depth={1100} seed="w4" bio={0.2} />
      <Statement text="What does a battle look like?" at={A(L, 'f14', 0)} out={A(L, 'f15', 120)} y={140} size={64} />
      <div style={{opacity: io(f, A(L, 'f15', 0), A(L, 'f16', 10))}}>
        <Svg><g transform="translate(960 520)"><rect x={-180} y={-110} width={300} height={220} rx={24} fill="none" stroke={T.muted} strokeWidth={8} /><path d="M 120 -50 L 220 -110 L 220 110 L 120 50 Z" fill="none" stroke={T.muted} strokeWidth={8} /><line x1={-240} y1={-170} x2={280} y2={170} stroke={T.red} strokeWidth={14} strokeLinecap="round" /></g></Svg>
        <Appear at={A(L, 'f15', 60)}><Chip x={960} y={800} center text="never filmed · not once" color={T.red} size={32} /></Appear>
      </div>
      {[['sucker scars', 'on whale skin'], ['beaks', 'in whale stomachs'], ['remains', 'of squid that didn\'t escape']].map(([a, b], k) => (
        <div key={a} style={{position: 'absolute', left: 230 + k * 500, top: 360, width: 460, opacity: clamp01(clue(k)), transform: `scale(${0.7 + 0.3 * clue(k)})`}}>
          <Glass x={0} y={0} w={440} h={300} accent={[T.gold, T.cyan, '#ff8a75'][k]}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 24, letterSpacing: 6, color: T.muted}}>CLUE {k + 1}</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text, marginTop: 30}}>{a}</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.muted, marginTop: 12}}>{b}</div>
          </Glass>
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const Whale5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const wx = keys(f, [[0, 1750], [A(L, 'f18', 0), 1450], [A(L, 'f19', 0), 1250], [A(L, 'f20', 0), 1000], [A(L, 'f20', 150), 900]]);
  const glow = ramp(f, A(L, 'f18', 60), A(L, 'f18', 120));
  const turn = ramp(f, A(L, 'f19', 40), A(L, 'f19', 60));
  const jet = ramp(f, A(L, 'f19', 60), A(L, 'f19', 150), easeOut);
  const fight = io(f, A(L, 'f20', 0), A(L, 'f21', -4));
  const comp = io(f, A(L, 'f21', -4), A(L, 'f22', -4));
  const end = ramp(f, A(L, 'f22', -6), A(L, 'f22', 10));
  const sqx = 760 - jet * 520 + fight * 300; const shake = fight * Math.sin(f / 2.5) * 6;
  return (
    <AbsoluteFill>
      <Ocean depth={1000} />
      <MarineSnow seed="w5" o={0.6} speed={1 + jet} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - comp}}>
        <Svg>
          <Whale x={wx + shake} y={500} s={0.62} dark={0.45} jaw={fight * 0.8} />
          <Squid x={sqx} y={560 - jet * 40} s={0.6} flip={false} rot={turn * -8} spread={fight > 0 ? 0.9 : 0.15 + jet * -0.1} reach={fight * 0.5} reachLen={600} eyeGlow={glow * 0.8} seed={26} />
        </Svg>
        <Sonar x={wx} y={480} dir={180} every={12} from={0} to={A(L, 'f20', 0)} reach={900} />
        <GlowCloud cx={wx + 330} cy={500} rx={380} ry={130} o={glow * (1 - fight * 0.5)} n={150} />
        <Svg o={jet * (1 - fight)}>{Array.from({length: 8}).map((_, i) => <line key={i} x1={sqx + 280 + i * 30} y1={540 + (i % 3 - 1) * 20} x2={sqx + 400 + i * 40} y2={540 + (i % 3 - 1) * 26} stroke="rgba(200,240,255,0.35)" strokeWidth={3} strokeLinecap="round" />)}</Svg>
        <Lower at={A(L, 'f17', 0)} out={A(L, 'f18', 40)} kicker="a reconstruction" text="Imagined carefully" color={T.gold} />
        <Appear at={A(L, 'f19', 70)} out={A(L, 'f20', 0)}><Chip x={960} y={170} center text="jet propulsion" color={T.cyan} size={30} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: comp}}>
        <div style={{position: 'absolute', left: 140, top: 160, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: T.gold}}>WEIGHT</div>
        <HBar x={140} y={260} w={1400} frac={1} at={A(L, 'f21', 20)} label="Sperm whale" value="40,000+ kg" color={T.cyan} h={70} />
        <HBar x={140} y={440} w={1400} frac={0.0069} at={A(L, 'f21', 60)} label="Giant squid (big female)" value="≈ 275 kg" color="#ff7a63" h={70} />
        <Big at={A(L, 'f21', 100)} y={640} text="100× +" sub="heavier · the whale usually wins" color={T.red} size={120} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Ocean depth={1000} />
        <Svg><Squid x={1300 - (f - A(L, 'f22', 0)) * 3} y={540} s={0.8} spread={0.05} eyeGlow={0.6} seed={27} /></Svg>
        <Statement text="Its best weapon: seeing the whale first — and getting away." at={A(L, 'f22', 0)} y={160} size={58} w={1500} hi={['first']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH7
const Kraken: React.FC<{f: number}> = ({f}) => (
  <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
    <g stroke="#3a2a16" strokeWidth={4} fill="none">
      <path d="M 0 640 Q 480 620 960 640 T 1920 640" />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M 0 ${670 + i * 30} Q 480 ${650 + i * 30 + Math.sin(f / 30 + i) * 6} 960 ${670 + i * 30} T 1920 ${670 + i * 30}`} opacity={0.4} />)}
      <path d="M 520 640 C 600 520 900 500 1060 640" fill="rgba(90,60,30,0.35)" />
      {Array.from({length: 6}).map((_, i) => <path key={'t' + i} d={`M ${560 + i * 90} 640 q ${30 + Math.sin(f / 20 + i) * 20} -160 ${-20 + i * 6} -260 q -40 -40 -10 -70`} strokeWidth={10} />)}
      <path d="M 1300 640 L 1420 560 L 1540 640 Z M 1420 560 L 1420 400 L 1500 520 Z" fill="rgba(90,60,30,0.3)" />
      <path d="M 700 560 Q 760 520 820 560" />
    </g>
  </svg>
);
export const Rare1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const beach = io(f, 0, A(L, 'g03', -6));
  const kr = io(f, A(L, 'g03', -6), A(L, 'g04', -6));
  const dane = ramp(f, A(L, 'g04', -6), A(L, 'g04', 10));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <div style={{position: 'absolute', inset: 0, opacity: beach}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #5d7b8f 0%, #9bb4c2 45%, #c9b48f 62%, #a68e66 100%)'}} />
        <Svg>
          <path d="M 0 610 Q 480 590 960 620 T 1920 610 L 1920 650 Q 1400 640 960 660 T 0 650 Z" fill="rgba(255,255,255,0.5)" />
          <g transform="translate(1200 800) rotate(3)"><Squid x={0} y={0} s={0.8} spread={0} reach={0.9} reachLen={1100} seed={28} speed={0.03} rim={0} /></g>
          <g opacity={ramp(f, A(L, 'g02', 120), A(L, 'g02', 140))}>{Array.from({length: 12}).map((_, i) => <line key={i} x1={200 + i * 40} y1={700} x2={200 + i * 40 + 120} y2={960} stroke="#4a3a22" strokeWidth={2} />)}{Array.from({length: 7}).map((_, i) => <line key={'h' + i} x1={180} y1={720 + i * 36} x2={760} y2={720 + i * 36} stroke="#4a3a22" strokeWidth={2} />)}</g>
        </Svg>
        <Statement text="For thousands of years, people only knew them from bodies." at={A(L, 'g01', 0)} y={130} size={52} w={1500} color="#13202c" hi={['bodies.']} hiColor="#8e2c2a" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: kr}}>
        <SepiaBg seed="kr" />
        <Kraken f={f} />
        <Appear at={A(L, 'g03', 10)}><Chip x={960} y={150} center text="1750s · a Norwegian bishop" color="#5a3b20" size={30} solid /></Appear>
        <Appear at={A(L, 'g03', 90)}><div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 110, color: '#3a2a16', letterSpacing: 16}}>THE KRAKEN</div></Appear>
        <Appear at={A(L, 'g03', 150)}><Chip x={790} y={480} center text="“mistaken for an island”" color="#5a3b20" size={26} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dane}}>
        <SepiaBg seed="dk" dark />
        <Svg><g transform="translate(960 540) scale(3.2)"><BeakIcon x={60} y={0} c="#2b1d12" /></g></Svg>
        <Big at={A(L, 'g04', 10)} y={160} text="1857" sub="Architeuthis is named · from one beak" color={T.gold} size={140} />
        <Appear at={A(L, 'g04', 130)}><Chip x={960} y={860} center text="washed up on a Danish beach" color={T.gold} size={28} /></Appear>
      </div>
      <Src text="National Geographic; Smithsonian Ocean Portal" at={A(L, 'g03', 20)} />
    </AbsoluteFill>
  );
};

export const Rare2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const vol = io(f, A(L, 'g06', -6), A(L, 'g07', -6));
  const dark = io(f, A(L, 'g07', -6), A(L, 'g08', -6));
  const sub = ramp(f, A(L, 'g08', -6), A(L, 'g08', 10));
  const fill = ramp(f, A(L, 'g06', 40), A(L, 'g06', 140), easeOut);
  return (
    <AbsoluteFill style={{background: '#02050a'}}>
      <Deep depth={700} seed="r2" bio={0.3} />
      <Statement text="Why is a twelve-meter animal so hard to find?" at={A(L, 'g05', 0)} out={B(L, 'g05', 4)} y={440} size={64} hi={['hard']} />
      <div style={{position: 'absolute', inset: 0, opacity: vol}}>
        <Svg>
          <rect x={760} y={200} width={400} height={700} rx={14} fill="none" stroke="#6f8bb0" strokeWidth={4} />
          <rect x={764} y={204} width={392} height={60} fill="#2a9fd6" />
          <rect x={764} y={264} width={392} height={632 * fill} fill="#0b244a" />
          <text x={1190} y={242} fontFamily={F.head} fontWeight={800} fontSize={26} fill={T.cyan}>above 200 m</text>
          <text x={1190} y={600} fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text} opacity={fill}>deeper than 200 m</text>
          <text x={1190} y={650} fontFamily={F.head} fontWeight={700} fontSize={26} fill={T.muted} opacity={fill}>most of the ocean's volume</text>
          <circle cx={960} cy={300} r={10} fill={T.gold} opacity={ramp(f, A(L, 'g06', 250), A(L, 'g06', 270))} />
        </Svg>
        <Appear at={A(L, 'g06', 250)}><Chip x={560} y={300} center text="explored: a tiny part" color={T.gold} size={26} /></Appear>
        <Chip x={160} y={160} text="1 · it's huge" color={T.gold} size={28} solid />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dark}}>
        <Ocean depth={1000} />
        <MarineSnow seed="r2d" light={[500, 540, 420]} />
        <Svg><Beam x={260} y={540} ang={0} len={460} spread={20} o={0.9} /><Sub x={200} y={540} s={0.5} /><Squid x={1500} y={540} s={0.8} dark={0.9} o={0.35} seed={29} /></Svg>
        <Measure x0={260} x1={720} y={680} label="a few meters" color={T.cyan} />
        <Chip x={160} y={160} text="2 · it's dark" color={T.gold} size={28} solid />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: sub}}>
        <Ocean depth={900} />
        <Svg>
          <Beam x={760} y={540} ang={-6} len={1200} spread={22} o={0.8 * (0.7 + 0.3 * Math.sin(f / 3))} />
          <Sub x={600} y={540} s={1.1} />
          {[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <circle key={i} cx={600} cy={540} r={200 + t * 400} fill="none" stroke="rgba(255,240,180,0.5)" strokeWidth={3} opacity={1 - t} />; })}
          <Squid x={1700 + ramp(f, A(L, 'g08', 150), A(L, 'g08', 260)) * 500} y={460} s={0.5} eyeGlow={0.8} seed={30} />
        </Svg>
        <Chip x={160} y={160} text="3 · our machines are loud and bright" color={T.gold} size={28} solid />
        <Appear at={A(L, 'g08', 160)}><Chip x={1500} y={300} center text="to the squid: a flashing alarm" color={T.red} size={26} /></Appear>
      </div>
      <Src text="NOAA Ocean Exploration" at={A(L, 'g06', 40)} />
    </AbsoluteFill>
  );
};

export const Rare3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ev: [string, string, string, string][] = [['g10', '2004', 'first photos alive', 'Ogasawara · 900 m'], ['g11', '2006', 'filmed alive at the surface', 'caught on a line'], ['g12', '2012', 'first video in its habitat', 'submersible · > 600 m'], ['g13', '2019', 'first video in US waters', 'Gulf of Mexico · ≈ 760 m']];
  const line = ramp(f, A(L, 'g09', 0), A(L, 'g09', 60), easeOut);
  const end = ramp(f, A(L, 'g14', -6), A(L, 'g14', 10));
  return (
    <AbsoluteFill style={{background: '#03070d'}}>
      <Deep depth={800} seed="r3" bio={0.3} />
      <div style={{opacity: 1 - end}}>
        <Svg><line x1={200} x2={200 + 1520 * line} y1={540} y2={540} stroke={T.gold} strokeWidth={4} /></Svg>
        {ev.map(([id, y, t, s], i) => { const o = ramp(f, A(L, id, 0), A(L, id, 16), easeOutBack); const x = 300 + i * 440;
          return <div key={y} style={{position: 'absolute', left: x - 190, top: i % 2 ? 580 : 260, width: 380, opacity: clamp01(o), transform: `scale(${0.8 + 0.2 * o})`, textAlign: 'center'}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.gold}}>{y}</div>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.text, marginTop: 6}}>{t}</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.muted, marginTop: 6}}>{s}</div>
          </div>; })}
        <Svg>{ev.map(([id], i) => <circle key={id} cx={300 + i * 440} cy={540} r={14 * ramp(f, A(L, id, 0), A(L, id, 10))} fill={T.gold} />)}</Svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Ocean depth={900} />
        <Svg><Squid x={1300} y={560} s={0.9} spread={0.3} seed={31} o={ramp(f, A(L, 'g14', 100), A(L, 'g14', 170))} /></Svg>
        {['Be quiet.', 'Be dark.', 'Let the squid come to you.'].map((t, i) => <Appear key={t} at={A(L, 'g14', 40 + i * 30)}><div style={{position: 'absolute', left: 160, top: 300 + i * 110, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: i === 2 ? T.gold : T.text}}>{t}</div></Appear>)}
      </div>
      <Src text="Kubodera & Mori 2005; NOAA 2019; Smithsonian Magazine 2013" at={A(L, 'g10', 0)} />
    </AbsoluteFill>
  );
};

export const SCENES3: Record<string, React.FC<SP>> = {whale1: Whale1, whale2: Whale2, whale3: Whale3, whale4: Whale4, whale5: Whale5, rare1: Rare1, rare2: Rare2, rare3: Rare3};
