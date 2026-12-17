// Chapter 8 (what if you met one?), 9 (giant vs colossal), 10 (mysteries) + outro.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Appear, Chip, Statement, Glass, Stamp, SepiaBg, HBar} from '../../doc/kit';
import {FlatMap} from '../../doc/Globe';
import {Ocean, MarineSnow, Squid, BigEye, Diver, Beam, Fish, Measure, DepthGauge, SEA} from '../../doc/sea';
import {SP, A, B, Deep, Svg, Lower, Big, Src, io} from './common';

export const Meet1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const Y = (m: number) => 170 + m * 0.72;
  const q = 1 - ramp(f, A(L, 'h02', -6), A(L, 'h02', 8));
  return (
    <AbsoluteFill>
      <Deep depth={500} seed="m1" bio={0.2} />
      <Statement text="What would really happen if you met a giant squid?" at={A(L, 'h01', 0)} y={400} size={68} w={1500} hi={['you']} out={A(L, 'h02', -6)} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - q}}>
        <Svg>
          <defs><linearGradient id="mcol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a9fd6" /><stop offset="0.25" stopColor="#0f4c86" /><stop offset="1" stopColor="#030a18" /></linearGradient></defs>
          <rect x={520} y={Y(0)} width={880} height={Y(1050) - Y(0)} fill="url(#mcol)" rx={8} opacity={0.85} />
          {[0, 200, 400, 600, 800, 1000].map((m) => <g key={m}><line x1={500} x2={1420} y1={Y(m)} y2={Y(m)} stroke="rgba(200,230,255,0.15)" strokeWidth={2} /><text x={480} y={Y(m) + 8} textAnchor="end" fontFamily={F.mono} fontSize={22} fill={T.muted}>{m} m</text></g>)}
          <g opacity={ramp(f, A(L, 'h05', 0), A(L, 'h05', 20))}><rect x={1000} y={Y(300)} width={380} height={Y(1000) - Y(300)} fill="rgba(194,80,63,0.3)" stroke="#c2503f" strokeWidth={3} rx={6} /><Squid x={1180} y={Y(650)} s={0.3} seed={32} /></g>
          <g opacity={ramp(f, A(L, 'h03', 0), A(L, 'h03', 16))}><line x1={520} x2={1400} y1={Y(40)} y2={Y(40)} stroke={T.green} strokeWidth={4} /><Diver x={700} y={Y(25)} s={0.45} /></g>
          <g opacity={ramp(f, A(L, 'h04', 20), A(L, 'h04', 40))}><line x1={520} x2={1400} y1={Y(332)} y2={Y(332)} stroke={T.gold} strokeWidth={4} strokeDasharray="14 8" /><Diver x={700} y={Y(318)} s={0.45} /></g>
        </Svg>
        <Appear at={A(L, 'h02', 0)}><Chip x={960} y={110} center text="good news: you almost certainly won't" color={T.green} size={28} solid /></Appear>
        <Appear at={A(L, 'h03', 10)}><Chip x={160} y={Y(40) - 20} text="most scuba divers: < 40 m" color={T.green} size={22} /></Appear>
        <Appear at={A(L, 'h04', 30)}><Chip x={160} y={Y(332) - 20} text="record scuba dive ≈ 332 m" color={T.gold} size={22} /></Appear>
        <Appear at={A(L, 'h04', 120)}><Chip x={160} y={Y(332) + 40} text="hours to come back up" color={T.muted} size={20} /></Appear>
        <Appear at={A(L, 'h05', 10)}><Chip x={1430} y={Y(650)} text="squid: usually deeper" color="#ff8a75" size={22} /></Appear>
      </div>
      <Src text="PADI; Guinness World Records (2014)" at={A(L, 'h03', 0)} />
    </AbsoluteFill>
  );
};

const Harbor: React.FC<{f: number}> = ({f}) => (
  <Svg>
    <defs><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c7fa8" /><stop offset="1" stopColor="#0a2a44" /></linearGradient></defs>
    <rect x={0} y={0} width={1920} height={260} fill="#9fc3d6" />
    <rect x={0} y={150} width={1920} height={110} fill="#5d7f93" />
    {Array.from({length: 8}).map((_, i) => <rect key={i} x={120 + i * 230} y={110 - (i % 3) * 30} width={150} height={150 + (i % 3) * 30} fill="#4a6577" />)}
    <rect x={0} y={250} width={1920} height={830} fill="url(#hw)" />
    <path d={`M 0 258 ${Array.from({length: 25}).map((_, i) => `Q ${i * 80 + 40} ${250 + Math.sin(f / 10 + i) * 6} ${i * 80 + 80} 258`).join(' ')}`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={4} />
    <rect x={1500} y={200} width={420} height={70} fill="#7a6a58" />{[1540, 1660, 1780, 1900].map((x) => <rect key={x} x={x} y={260} width={18} height={300} fill="#5a4a3a" />)}
  </Svg>
);
export const Meet2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const diver = ramp(f, A(L, 'h09', 0), A(L, 'h09', 50), easeOut);
  const ink = ramp(f, A(L, 'h10', 50), A(L, 'h10', 120));
  const out = ramp(f, A(L, 'h11', 60), A(L, 'h11', 170), easeOut);
  return (
    <AbsoluteFill>
      <Harbor f={f} />
      <MarineSnow seed="m2" o={0.3} />
      <Svg>
        <Squid x={900 + out * 1200} y={560} s={0.45} spread={0.3 + ink * 0.3} seed={33} rim={0.3} rot={-4} />
        <ellipse cx={760} cy={560} rx={260 * ink} ry={140 * ink} fill="rgba(10,8,12,0.55)" opacity={ink * (1 - out)} />
        <Diver x={400 + diver * 320 + out * 300} y={430} s={0.7} torch={0} o={diver} />
      </Svg>
      <Statement text="But sometimes, the squid comes up." at={A(L, 'h06', 0)} out={B(L, 'h06', 6)} y={330} size={58} />
      <Appear at={A(L, 'h07', 0)}><Chip x={960} y={330} center text="24 December 2015 · Toyama Bay, Japan" color={T.gold} size={30} solid /></Appear>
      <Measure x0={680} x1={1120} y={700} p={ramp(f, A(L, 'h07', 100), A(L, 'h07', 150))} label="≈ 4 m" o={io(f, A(L, 'h07', 100), A(L, 'h09', 0))} />
      <Appear at={A(L, 'h08', 10)} out={A(L, 'h09', 0)}><Chip x={960} y={850} center text="probably sick or weak · far from home" color={T.muted} size={26} /></Appear>
      <Appear at={A(L, 'h10', 10)} out={A(L, 'h11', -4)}><Chip x={960} y={850} center text="ink · tried to wrap its arms around him" color="#ff8a75" size={26} /></Appear>
      <Appear at={A(L, 'h11', 0)}><Chip x={960} y={850} center text="nobody hurt · guided back to the deep" color={T.green} size={28} solid /></Appear>
      <Src text="Japan Times (29 Dec 2015); Smithsonian Magazine" at={A(L, 'h07', 0)} />
    </AbsoluteFill>
  );
};

export const Meet3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const end = ramp(f, A(L, 'h14', -6), A(L, 'h14', 10));
  const cut = ramp(f, A(L, 'h13', 80), A(L, 'h13', 110));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - end}}>
        <SepiaBg seed="nf" />
        <Svg>
          <g stroke="#3a2a16" strokeWidth={4} fill="none">
            {Array.from({length: 8}).map((_, i) => <path key={i} d={`M 0 ${640 + i * 40} Q 480 ${620 + i * 40 + Math.sin(f / 25 + i) * 8} 960 ${640 + i * 40} T 1920 ${640 + i * 40}`} opacity={0.35} />)}
            <path d={`M 700 ${620 + Math.sin(f / 20) * 6} L 1200 ${620 + Math.sin(f / 20) * 6} L 1140 700 L 760 700 Z`} fill="rgba(110,80,40,0.45)" />
            <circle cx={1050} cy={570} r={22} fill="rgba(60,40,20,0.6)" /><path d="M 1050 592 L 1050 640" strokeWidth={10} />
            <circle cx={880} cy={575} r={20} fill="rgba(60,40,20,0.6)" /><path d="M 880 595 L 880 640" strokeWidth={10} />
            <path d={`M 640 760 C 700 560 820 500 ${940 - cut * 200} ${480 + cut * 300}`} strokeWidth={16} stroke="#5a2a1e" />
            <path d="M 600 780 C 640 640 700 620 760 640" strokeWidth={12} stroke="#5a2a1e" />
          </g>
        </Svg>
        <Appear at={A(L, 'h12', 10)}><Chip x={960} y={160} center text="1873 · Newfoundland" color="#5a3b20" size={34} solid /></Appear>
        <Appear at={A(L, 'h13', 0)}><Chip x={960} y={250} center text="according to their story…" color="#5a3b20" size={26} /></Appear>
        <Appear at={A(L, 'h13', 180)}><Chip x={960} y={900} center text="tentacle ≈ 6 m · to a local naturalist" color="#5a3b20" size={28} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <Deep depth={700} seed="m3" />
        <Statement text="Stories like that are hard to check." at={A(L, 'h14', 0)} y={260} size={60} />
        <Stamp x={960} y={600} at={A(L, 'h14', 110)} text="no confirmed deaths" color={T.green} size={70} rot={-4} />
      </div>
      <Src text="CBC; Dictionary of Canadian Biography (Moses Harvey)" at={A(L, 'h12', 20)} />
    </AbsoluteFill>
  );
};

export const Meet4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const leave = ramp(f, A(L, 'h16', 90), A(L, 'h16', 160), easeOut);
  const risk = io(f, A(L, 'h18', -6), A(L, 'h19', 60));
  const threats = ramp(f, A(L, 'h20', -6), A(L, 'h20', 10));
  return (
    <AbsoluteFill>
      <Ocean depth={850} />
      <MarineSnow seed="m4" light={[700, 560, 460]} />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - risk - threats}}>
        <Svg>
          <Beam x={520} y={560} ang={0} len={1000} spread={14} o={0.7} />
          <Diver x={400} y={560} s={0.9} torch={1} />
          <Squid x={1500 + leave * 700} y={520} s={0.7} spread={0.15} eyeGlow={0.7 - leave * 0.5} dark={0.6} o={0.8} seed={34} />
        </Svg>
        <Statement text="So what would realistically happen?" at={A(L, 'h15', 0)} out={B(L, 'h15', 4)} y={140} size={58} />
        <Appear at={A(L, 'h16', 20)} out={A(L, 'h17', -4)}><Chip x={960} y={150} center text="it sees you first · and leaves" color={T.cyan} size={32} /></Appear>
        <Appear at={A(L, 'h17', 120)}><Chip x={960} y={150} center text="to the squid, you look like a whale" color={T.gold} size={32} /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: risk}}>
        <AbsoluteFill style={{background: 'rgba(3,6,12,0.85)'}} />
        {[['Suckers', 'painful scratches', '#ff8a75'], ['Beak', 'can cut', T.gold], ['Humboldt squid', 'has bitten divers', T.red]].map(([a, b, c], k) => (
          <Appear key={a} at={A(L, 'h18', 20 + k * 90)}><Glass x={180 + k * 540} y={330} w={480} h={260} accent={c}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}>{a}</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 30, color: T.muted, marginTop: 14}}>{b}</div>
          </Glass></Appear>))}
        <Appear at={A(L, 'h19', 0)}><Chip x={960} y={720} center text="no reason to hunt something as big as you" color={T.green} size={30} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: threats}}>
        <AbsoluteFill style={{background: '#04070c'}} />
        <Statement text="The real danger runs the other way." at={A(L, 'h20', 0)} y={170} size={64} hi={['other']} hiColor={T.red} />
        <Svg>
          <g opacity={ramp(f, A(L, 'h20', 90), A(L, 'h20', 104))} transform="translate(500 600)">{Array.from({length: 9}).map((_, i) => <line key={i} x1={-120 + i * 30} y1={-100} x2={-120 + i * 30} y2={100} stroke="#9fb4c8" strokeWidth={3} />)}{Array.from({length: 7}).map((_, i) => <line key={'h' + i} x1={-130} y1={-90 + i * 30} x2={130} y2={-90 + i * 30} stroke="#9fb4c8" strokeWidth={3} />)}</g>
          <g opacity={ramp(f, A(L, 'h20', 130), A(L, 'h20', 144))} transform="translate(960 640)"><path d="M -160 -40 L 160 -40 L 120 40 L -130 40 Z" fill="#9fb4c8" /><rect x={-60} y={-100} width={110} height={60} fill="#9fb4c8" /></g>
          <g opacity={ramp(f, A(L, 'h20', 170), A(L, 'h20', 184))} transform="translate(1420 600)"><rect x={-18} y={-110} width={36} height={170} rx={18} fill="none" stroke={T.red} strokeWidth={6} /><circle cx={0} cy={80} r={40} fill={T.red} /><rect x={-8} y={-40} width={16} height={110} fill={T.red} /></g>
        </Svg>
        {['nets', 'ship strikes', 'warming seas'].map((t, i) => <Appear key={t} at={A(L, 'h20', 90 + i * 40)}><Chip x={500 + i * 460} y={790} center text={t} color={i === 2 ? T.red : '#9fb4c8'} size={28} /></Appear>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 colossal
const ICE = 'rgba(150,210,255,0.12)';
export const Col1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = io(f, A(L, 'i02', -6), A(L, 'i03', -6));
  const w = ramp(f, A(L, 'i03', -6), A(L, 'i03', 10));
  const mus = ramp(f, A(L, 'i04', -6), A(L, 'i04', 10));
  return (
    <AbsoluteFill style={{background: '#02060c'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - map - w}}>
        <Ocean depth={900} tint={ICE} />
        <MarineSnow seed="c1s" />
        <Svg><Squid x={1300 - f * 0.6} y={560} s={1.1} colossal spread={0.35} eyeGlow={0.4} seed={35} /></Svg>
        <Lower at={A(L, 'i01', 40)} kicker="Mesonychoteuthis hamiltoni" text="The colossal squid" color="#b07cff" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <FlatMap scale={420} focus={[0, -62]} at={[960, 560]} lights={0.2}>
          {(proj) => { const [x, y] = proj([0, -66]); return <g><ellipse cx={x} cy={y} rx={760} ry={160} fill="rgba(176,124,255,0.18)" stroke="#b07cff" strokeWidth={3} strokeDasharray="12 8" /><text x={x} y={y - 180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.text} stroke="#02060c" strokeWidth={6} paintOrder="stroke">Southern Ocean · around Antarctica</text></g>; }}
        </FlatMap>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: w * (1 - mus)}}>
        <Ocean depth={300} tint={ICE} />
        <Svg><line x1={1100} y1={-10} x2={1100} y2={520} stroke="rgba(220,230,240,0.6)" strokeWidth={2} /><Fish x={1100} y={540} s={1.4} color="#9fb4c8" /><Squid x={1500} y={600} s={0.8} colossal spread={0.8} seed={36} /></Svg>
        <Big at={A(L, 'i03', 120)} x={600} y={360} text="495 kg" sub="caught in 2007" color="#b07cff" size={140} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: mus}}>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1c2a3a, #05080e 70%)'}} />
        <Svg><rect x={360} y={260} width={1200} height={460} rx={20} fill="rgba(170,220,255,0.08)" stroke="#9fc8e6" strokeWidth={5} /><Squid x={1150} y={490} s={0.75} colossal spread={0.1} speed={0.05} seed={37} /></Svg>
        <Appear at={A(L, 'i04', 20)}><Chip x={960} y={800} center text="Te Papa museum · New Zealand" color={T.cyan} size={28} /></Appear>
        <Appear at={A(L, 'i04', 90)}><Chip x={960} y={880} center text="heaviest invertebrate ever recorded" color="#b07cff" size={30} solid /></Appear>
      </div>
      <Src text="Te Papa Tongarewa (Museum of New Zealand)" at={A(L, 'i03', 0)} />
    </AbsoluteFill>
  );
};

export const Col2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const eye = ramp(f, A(L, 'i08', -4), A(L, 'i08', 12));
  return (
    <AbsoluteFill>
      <Ocean depth={850} tint={ICE} />
      <MarineSnow seed="c2s" o={0.5} />
      <div style={{opacity: 1 - eye}}>
        <Svg>
          <Squid x={1350} y={300} s={0.72} spread={0.05} reach={0.9} reachLen={1250} seed={38} />
          <Squid x={1350} y={700} s={0.95} colossal spread={0.1} seed={39} />
          <text x={1680} y={310} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#ff8a75">GIANT</text>
          <text x={1680} y={710} fontFamily={F.head} fontWeight={900} fontSize={30} fill="#b07cff">COLOSSAL</text>
        </Svg>
        <Statement text="Which one is bigger? It depends." at={A(L, 'i05', 0)} out={B(L, 'i05', 4)} y={470} size={56} />
        <Appear at={A(L, 'i06', 0)}><Chip x={960} y={140} center text="giant: LONGER (tentacles)" color="#ff8a75" size={30} /></Appear>
        <Appear at={A(L, 'i07', 0)}><Chip x={960} y={900} center text="colossal: HEAVIER · the heavyweight champion" color="#b07cff" size={30} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: eye}}>
        <BigEye x={960} y={540} r={330} pupil={0.6} />
        <Big at={A(L, 'i08', 40)} x={960} y={60} text="up to ≈ 30 cm" sub="possibly the largest eye ever measured" color="#b07cff" size={80} />
      </div>
    </AbsoluteFill>
  );
};

const Hook: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={50} fill="#b5483d" stroke="#5a1719" strokeWidth={4} />
    <path d="M -10 20 C -30 -40 10 -90 40 -100 C 30 -70 20 -30 20 20 Z" fill="#efe6d2" stroke="#6f5a3a" strokeWidth={4} />
  </g>
);
export const Col3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 10) * 40 * ramp(f, A(L, 'i10', 0), A(L, 'i10', 20));
  const map = ramp(f, A(L, 'i11', -6), A(L, 'i11', 10));
  return (
    <AbsoluteFill style={{background: '#04070c'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - map}}>
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #3a1416, #06070c 70%)'}} />
        <Svg>{[0, 1, 2, 3, 4].map((i) => <Hook key={i} x={420 + i * 270} y={600 + (i % 2) * 60} s={1.2} rot={(i === 2 ? sw : 0) - 10 + i * 6} />)}</Svg>
        <Statement text="A weapon the giant squid doesn't have: hooks." at={A(L, 'i09', 0)} y={160} size={58} hi={['hooks.']} hiColor="#b07cff" />
        <Appear at={A(L, 'i10', 20)}><Chip x={960} y={880} center text="some hooks swivel" color="#b07cff" size={30} solid /></Appear>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <FlatMap scale={300} ty={560} lights={0.2}>
          {(proj) => <g>
            {[[140, 33], [174, -42], [-6, 44], [6, 63], [-55, 48], [19, -35], [-89, 27]].map((p, i) => { const [x, y] = proj(p as [number, number]); return <circle key={i} cx={x} cy={y} r={12} fill="#ff7a63" opacity={ramp(f, A(L, 'i11', 20 + i * 6), A(L, 'i11', 30 + i * 6))} />; })}
            {(() => { const [x, y] = proj([0, -68]); return <ellipse cx={x} cy={y} rx={700} ry={70} fill="rgba(176,124,255,0.25)" stroke="#b07cff" strokeWidth={3} opacity={ramp(f, A(L, 'i11', 110), A(L, 'i11', 130))} />; })()}
          </g>}
        </FlatMap>
        <Appear at={A(L, 'i11', 20)}><Chip x={600} y={140} center text="giant: worldwide" color="#ff7a63" size={28} /></Appear>
        <Appear at={A(L, 'i11', 120)}><Chip x={1320} y={140} center text="colossal: only around Antarctica" color="#b07cff" size={28} /></Appear>
      </div>
      <Src text="Te Papa Tongarewa" at={A(L, 'i10', 0)} />
    </AbsoluteFill>
  );
};

export const Col4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const baby = ramp(f, A(L, 'i13', 120), A(L, 'i13', 200));
  return (
    <AbsoluteFill>
      <Ocean depth={620} tint={ICE} />
      <MarineSnow seed="c4" light={[960, 540, 500]} />
      <Svg o={baby * 0.7} style={{filter: 'saturate(0.15) brightness(2.2)', mixBlendMode: 'screen'}}><Squid x={1060} y={540 + Math.sin(f / 30) * 10} s={0.6} colossal spread={0.25} seed={40} ghost={0.3} /></Svg>
      <Statement text="No one had seen one alive in the deep." at={A(L, 'i12', 0)} out={B(L, 'i12', 4)} y={440} size={58} />
      <Appear at={A(L, 'i13', 0)} out={B(L, 'i14')}><Chip x={960} y={150} center text="March 2025 · near the South Sandwich Islands" color={T.gold} size={30} solid /></Appear>
      <DepthGauge m={600} o={ramp(f, A(L, 'i13', 120), A(L, 'i13', 140))} max={1000} />
      <Appear at={A(L, 'i14', 0)}><Chip x={960} y={860} center text="a baby · ≈ 30 cm · almost see-through" color={T.cyan} size={30} /></Appear>
      <Appear at={A(L, 'i15', 0)}><Chip x={960} y={150} center text="an adult: never filmed alive at home" color="#b07cff" size={32} solid /></Appear>
      <Src text="Schmidt Ocean Institute (ROV SuBastian), 2025" at={A(L, 'i13', 20)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH10 mysteries
export const Myst1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const Q: [string, string][] = [['j02', 'How long do they live?'], ['j03', 'How many are there?'], ['j04', 'How do they mate? Where do babies grow up?'], ['j05', 'How big can they get?'], ['j06', 'The whale battle: never seen']];
  return (
    <AbsoluteFill>
      <Deep depth={900} seed="y1" bio={0.4} />
      <Statement text="We don't understand them. Not yet." at={A(L, 'j01', 0)} out={B(L, 'j01', 4)} y={440} size={64} hi={['don\'t']} hiColor={T.red} />
      {Q.map(([id, t], i) => { const o = ramp(f, A(L, id, 0), A(L, id, 14), easeOut); return (
        <div key={id} style={{position: 'absolute', left: 260, top: 210 + i * 130, opacity: o, transform: `translateX(${(1 - o) * -40}px)`, display: 'flex', alignItems: 'center', gap: 30}}>
          <div style={{width: 80, height: 80, borderRadius: 40, border: `3px solid ${T.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.gold}}>?</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 46, color: T.text}}>{t}</div>
        </div>); })}
      <Appear at={A(L, 'j02', 90)}><Chip x={1450} y={260} center text="clue: growth rings in tiny ear stones" color={T.muted} size={20} /></Appear>
    </AbsoluteFill>
  );
};

export const Myst2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Deep depth={800} seed="y2" bio={0.3} />
      <Statement text="Think about that." at={A(L, 'j07', 0)} out={B(L, 'j07', 0)} y={440} size={72} />
      <Statement text="Longer than a bus. The largest eyes on Earth. In every ocean." at={A(L, 'j08', 0)} out={B(L, 'j08', 0)} y={380} size={62} w={1500} hi={['every']} />
      <div style={{opacity: ramp(f, A(L, 'j09', 0), A(L, 'j09', 10))}}>
        <Svg>{[0, 1, 2, 3].map((i) => { const o = ramp(f, A(L, 'j09', 10 + i * 8), A(L, 'j09', 20 + i * 8)); return <g key={i} opacity={o} transform={`translate(${330 + i * 420} 520)`}>
          <rect x={-180} y={-110} width={360} height={220} rx={10} fill="#0c1220" stroke="#9fb4c8" strokeWidth={4} />
          {Array.from({length: 6}).map((_, k) => <rect key={k} x={-170 + k * 60} y={-104} width={30} height={14} fill="#9fb4c8" />)}{Array.from({length: 6}).map((_, k) => <rect key={'b' + k} x={-170 + k * 60} y={90} width={30} height={14} fill="#9fb4c8" />)}
          <Squid x={60} y={0} s={0.22} spread={0.2} seed={41 + i} /></g>; })}</Svg>
        <Statement text="Only a handful of videos." at={A(L, 'j09', 0)} y={760} size={56} hi={['handful']} />
      </div>
    </AbsoluteFill>
  );
};

export const Myst3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const m = keys(f, [[0, 200], [A(L, 'j10', 200), 800]]);
  const eye = io(f, A(L, 'j10', 200), A(L, 'j12', -6));
  const turn = ramp(f, A(L, 'j12', -6), A(L, 'j12', 10));
  const away = ramp(f, A(L, 'j14', 0), A(L, 'j14', 90), easeOut);
  return (
    <AbsoluteFill>
      <Ocean depth={m} />
      <MarineSnow seed="y3" speed={1.5} />
      <Svg o={1 - eye - turn}><Diver x={960} y={520} s={1.6} rot={-75} kick={0.3} /></Svg>
      <div style={{position: 'absolute', inset: 0, opacity: eye}}><BigEye x={960} y={540} r={360} pupil={0.7} /></div>
      <Statement text="Now you know what's really looking at you." at={A(L, 'j11', 0)} out={B(L, 'j11', 4)} y={80} size={52} />
      <div style={{position: 'absolute', inset: 0, opacity: turn}}>
        <Ocean depth={900} />
        <MarineSnow seed="y3b" />
        <Svg><Squid x={1100 + away * 900} y={560} s={1.05} flip={away > 0} spread={0.15} eyeGlow={0.5} seed={45} suckers /></Svg>
        <Statement text="Not a monster." at={A(L, 'j12', 0)} out={A(L, 'j12', 60)} y={160} size={76} />
        <Statement text="An animal that learned to fear one thing: a giant shape coming out of the dark." at={A(L, 'j12', 60)} out={B(L, 'j12', 4)} y={140} size={52} w={1500} />
        <Statement text="It saw you long before you saw it." at={A(L, 'j13', 0)} out={B(L, 'j13', 4)} y={150} size={60} hi={['saw']} hiColor={T.cyan} />
        <Statement text="And it was probably more afraid of you." at={A(L, 'j14', 0)} y={150} size={60} hi={['afraid']} />
      </div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const btn = ramp(f, A(L, 'j15', 30), A(L, 'j15', 46), easeOutBack);
  return (
    <AbsoluteFill>
      <Ocean depth={1000} />
      <MarineSnow seed="out" />
      <Svg><Squid x={1500 + f * 1.2} y={400} s={0.6} dark={0.5} o={0.6} seed={46} /></Svg>
      <Statement text="There's so much more down there we haven't found yet." at={A(L, 'j15', 60)} y={330} size={58} w={1400} hi={['more']} hiColor={T.cyan} />
      <div style={{position: 'absolute', left: 960, top: 620, transform: `translate(-50%,0) scale(${btn})`, opacity: clamp01(btn), padding: '22px 60px', borderRadius: 16, background: '#e62117', fontFamily: F.head, fontWeight: 900, fontSize: 46, color: '#fff', letterSpacing: 2, boxShadow: '0 10px 40px rgba(230,33,23,0.45)'}}>SUBSCRIBE</div>
    </AbsoluteFill>
  );
};

export const SCENES4: Record<string, React.FC<SP>> = {meet1: Meet1, meet2: Meet2, meet3: Meet3, meet4: Meet4, col1: Col1, col2: Col2, col3: Col3, col4: Col4, myst1: Myst1, myst2: Myst2, myst3: Myst3, outro: Outro};
