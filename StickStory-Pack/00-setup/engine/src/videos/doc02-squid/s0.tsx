// Cold open + chapter 1 (where giant squid live).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Glass} from '../../doc/kit';
import {FlatMap} from '../../doc/Globe';
import {Ocean, MarineSnow, Bio, Squid, BigEye, Diver, DepthGauge, Beam, Bus, Whale, HumanFig, Fish, Callout} from '../../doc/sea';
import {SP, A, B, Deep, Svg, Lower, Big, Src, io} from './common';

// ---------------------------------------------------------------- COLD 1: the descent
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const m = keys(f, [[0, 5], [A(L, 'k02'), 30], [A(L, 'k02', 70), 60], [A(L, 'k02', 160), 200], [A(L, 'k03'), 330], [A(L, 'k03', 90), 500], [B(L, 'k04'), 620], [d, 650]]);
  const torch = ramp(f, A(L, 'k03', 60), A(L, 'k03', 80));
  return (
    <AbsoluteFill>
      <Ocean depth={m} />
      <MarineSnow speed={2.2} o={0.4 + clamp01(m / 400)} seed="c1" light={torch > 0 ? [1350, 560, 460 * torch] : undefined} />
      <Bio seed="c1b" o={clamp01((m - 300) / 300)} n={14} />
      <Svg>
        <Beam x={1044} y={370 + Math.sin(f / 30) * 12} ang={25} len={1000} spread={16} o={torch * 0.9} />
        <Diver x={960} y={530 + Math.sin(f / 30) * 12} s={1.8} rot={-75} torch={torch} kick={0.3} />
      </Svg>
      <DepthGauge m={m} max={800} />
      <Big at={A(L, 'k02', 4)} out={A(L, 'k02', 80)} y={200} text="50 m" sub="the water turns blue" color={T.cyan} />
      <Big at={A(L, 'k02', 100)} out={B(L, 'k02', -4)} y={200} text="200 m" sub="sunlight almost gone" color={T.cyan} />
      <Big at={A(L, 'k03', 2)} out={B(L, 'k03', -4)} y={200} text="500 m" sub="darker than any night" color="#9fb4ff" />
      <Appear at={A(L, 'k04', 0)}><Chip x={420} y={230} center text="≈ 4 °C" color={T.cyan} size={34} /></Appear>
      <Appear at={A(L, 'k04', 70)}><Chip x={420} y={320} center text="pressure ×50+" color={T.red} size={34} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: something moves… an eye
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const shadow = ramp(f, A(L, 'k05', 20), A(L, 'k05', 90));
  const eye = ramp(f, A(L, 'k06', -4), A(L, 'k06', 30), easeOut);
  const r = 120 + 230 * eye + f * 0.15;
  const pupil = keys(f, [[A(L, 'k06'), 0.2], [A(L, 'k06', 40), 0.75], [A(L, 'k07'), 0.85]]);
  const look = keys(f, [[A(L, 'k07'), 0], [A(L, 'k07', 30), 1]]);
  return (
    <AbsoluteFill>
      <Ocean depth={850} />
      <MarineSnow seed="c2" o={0.8} light={[960, 560, 500]} />
      <Svg o={1 - eye}>
        <Beam x={300} y={760} ang={-18} len={1500} spread={14} o={0.65} />
        <Squid x={1600 - shadow * 700} y={430} s={1.5} dark={0.85} o={shadow * 0.55} spread={0.2} rim={0.4} />
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: eye}}>
        <BigEye x={960} y={540} r={r} pupil={pupil} look={[look * 0.2, look * 0.1]} reflect={<circle cx={960 + r * 0.18} cy={540 + r * 0.05} r={r * 0.06} fill="#fffbe0" opacity={0.25 + 0.4 * look} />} />
      </div>
      <Appear at={A(L, 'k06', 40)} out={B(L, 'k06', -4)}><Chip x={960} y={980} center text="wider than a dinner plate" color={T.gold} size={30} /></Appear>
      <Appear at={A(L, 'k06', 100)} out={B(L, 'k06', 10)}><Chip x={960} y={120} center text="largest eyes of any animal" color={T.cyan} size={26} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: the giant squid
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const x = 1750 - f * 0.9;
  const busO = io(f, A(L, 'k09', 0), A(L, 'k09', 70));
  const whaleO = io(f, A(L, 'k09', 70), B(L, 'k09', 0));
  const q = ramp(f, A(L, 'k11', -6), A(L, 'k11', 10));
  return (
    <AbsoluteFill>
      <Deep depth={700} seed="c3" />
      <Cam d={d} z={[1.05, 1]}>
        <Svg o={1 - q * 0.7}>
          <Squid x={x} y={470} s={1.0} spread={0.25} suckers seed={2} reachLen={1300} />
          <g opacity={busO}><Bus x={x - 680} y={830} w={1050} /></g>
          <g opacity={whaleO}><Whale x={x - 1500} y={720} s={0.75} dark={0.55} /></g>
        </Svg>
      </Cam>
      <div style={{opacity: 1 - q}}>
        <Appear at={A(L, 'k08', 0)} out={A(L, 'k08', 60)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, letterSpacing: 4, textShadow: '0 0 60px rgba(100,200,255,0.4)'}}>THE GIANT SQUID</div></Appear>
        <Appear at={A(L, 'k08', 66)} out={B(L, 'k08', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.red, letterSpacing: 10, textShadow: '0 0 60px rgba(255,80,80,0.4)'}}>"THE KRAKEN"</div></Appear>
        <Lower at={A(L, 'k08', 20)} out={B(L, 'k08')} kicker="scientific name" text="Architeuthis dux" />
        <Appear at={A(L, 'k09', 10)} out={A(L, 'k09', 70)}><Chip x={960} y={170} center text="longer than a school bus" color={T.gold} size={32} /></Appear>
        <Appear at={A(L, 'k09', 80)} out={B(L, 'k09')}><Chip x={960} y={170} center text="fights sperm whales" color={T.red} size={32} /></Appear>
        <Big at={A(L, 'k10', 10)} out={B(L, 'k10', 0)} y={130} text="2004" sub="first photo of one alive, at home" color={T.cyan} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: q}}>
        {['How big is it really?', 'How does it hunt?', 'What if you met one?'].map((t, i) => {
          const o = ramp(f, A(L, 'k11', [0, 50, 100][i]), A(L, 'k11', [0, 50, 100][i] + 14), easeOut);
          return <div key={t} style={{position: 'absolute', left: 0, right: 0, top: 330 + i * 150, textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 30}px)`, fontFamily: F.head, fontWeight: 900, fontSize: 70, color: i === 2 ? T.gold : T.text, textShadow: '0 4px 30px rgba(0,0,0,0.9)'}}>{t}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1: zones
const ZONES = [
  {name: 'SUNLIGHT ZONE', range: '0 – 200 m', y0: 150, y1: 330, c: '#2a9fd6', id: 'a02'},
  {name: 'TWILIGHT ZONE', range: '200 – 1,000 m', y0: 330, y1: 720, c: '#123c74', id: 'a03'},
  {name: 'MIDNIGHT ZONE', range: '1,000 m +', y0: 720, y1: 960, c: '#040b1a', id: 'a04'},
];
export const Zones: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const build = ramp(f, 10, 60, easeOut);
  const act = f >= A(L, 'a04') ? 2 : f >= A(L, 'a03') ? 1 : f >= A(L, 'a02') ? 0 : -1;
  return (
    <AbsoluteFill style={{background: '#030810'}}>
      <Cam d={d} z={[1, 1.04]}>
        <Svg>
          <defs><linearGradient id="zcol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3cb5e6" /><stop offset="0.2" stopColor="#1a6fae" /><stop offset="0.6" stopColor="#0b244a" /><stop offset="1" stopColor="#010309" /></linearGradient></defs>
          <rect x={560} y={150} width={800 * build} height={810} fill="url(#zcol)" rx={8} />
          {/* floors like a building */}
          {Array.from({length: 18}).map((_, i) => <line key={i} x1={560} x2={560 + 800 * build} y1={150 + i * 45} y2={150 + i * 45} stroke="rgba(255,255,255,0.06)" strokeWidth={2} />)}
          {ZONES.map((z, i) => <g key={z.name} opacity={0.35 + 0.65 * (act === i ? 1 : act < 0 ? 0.6 : 0.4)}>
            <line x1={540} x2={1380} y1={z.y1} y2={z.y1} stroke="rgba(200,230,255,0.4)" strokeWidth={2} strokeDasharray="10 8" />
            {act === i && <rect x={556} y={z.y0 + 2} width={808} height={z.y1 - z.y0 - 4} fill="none" stroke={T.gold} strokeWidth={4} rx={6} />}
          </g>)}
          {/* sunlight life */}
          <g opacity={io(f, A(L, 'a02', 160))}>
            {[[700, 230], [820, 270], [1180, 210]].map(([x, y], i) => <Fish key={i} x={x} y={y} s={0.8} color="#ffd36b" flip={i === 1} />)}
            <path d="M 1000 300 c 10 -40 -10 -60 0 -100 M 1030 310 c 14 -30 -8 -50 6 -80" stroke="#3fae6a" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          <g opacity={io(f, A(L, 'a03', 20))}>{[[760, 520], [1110, 600]].map(([x, y], i) => <Fish key={i} x={x} y={y} s={0.6} color="#5f7fa8" />)}</g>
          <Bio seed="zb" o={io(f, A(L, 'a04', 10))} area={[570, 730, 780, 220]} n={10} />
        </Svg>
        {ZONES.map((z, i) => <Appear key={z.name} at={A(L, z.id, 0)}>
          <div style={{position: 'absolute', left: 1420, top: (z.y0 + z.y1) / 2 - 40}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: act === i ? T.gold : T.text}}>{z.name}</div>
            <div style={{fontFamily: F.mono, fontSize: 28, color: T.muted, marginTop: 6}}>{z.range}</div>
          </div>
        </Appear>)}
        <Appear at={A(L, 'a01', 40)}><div style={{position: 'absolute', left: 110, top: 160, width: 400, fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, lineHeight: 1.2}}>The ocean is a tall building<span style={{color: T.cyan}}> with floors you can't see.</span></div></Appear>
        <Appear at={A(L, 'a03', 140)}><Chip x={110} y={560} text="too dark for plants" color={T.cyan} size={24} /></Appear>
        <Appear at={A(L, 'a04', 90)}><Chip x={110} y={820} text="no sunlight · ever" color={T.red} size={24} /></Appear>
      </Cam>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1: home range
export const Home: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const Y = (m: number) => 140 + m * 0.78;
  const band = ramp(f, A(L, 'a05', 20), A(L, 'a05', 60), easeOut);
  const seen = [[630, '2012 · off Japan'], [759, '2019 · Gulf of Mexico'], [900, '2004 · Ogasawara']] as const;
  const p = ramp(f, A(L, 'a08', 30), A(L, 'a08', 200));
  return (
    <AbsoluteFill>
      <Deep depth={650} seed="hm" bio={0.4} />
      <Svg>
        <line x1={300} x2={300} y1={Y(0)} y2={Y(1100)} stroke="rgba(200,230,255,0.5)" strokeWidth={3} />
        {[0, 200, 400, 600, 800, 1000].map((m) => <g key={m}><line x1={285} x2={315} y1={Y(m)} y2={Y(m)} stroke="rgba(200,230,255,0.6)" strokeWidth={3} /><text x={270} y={Y(m) + 9} textAnchor="end" fontFamily={F.mono} fontSize={24} fill={T.muted}>{m} m</text></g>)}
        <rect x={320} y={Y(300)} width={360 * band} height={Y(1000) - Y(300)} fill="rgba(194,80,63,0.28)" stroke="#c2503f" strokeWidth={3} rx={8} />
        {seen.map(([m, t], i) => { const o = ramp(f, A(L, 'a06', 40 + i * 30), A(L, 'a06', 54 + i * 30)); return <g key={m} opacity={o}><circle cx={500} cy={Y(m)} r={12} fill={T.gold} /><circle cx={500} cy={Y(m)} r={22 + (f % 40) / 2} fill="none" stroke={T.gold} strokeWidth={2} opacity={1 - (f % 40) / 40} /><text x={530} y={Y(m) + 9} fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.text}>{t}</text></g>; })}
        <g opacity={band}><Squid x={520} y={Y(470)} s={0.32} spread={0.2} seed={4} /></g>
      </Svg>
      <Appear at={A(L, 'a05', 30)}><Chip x={330} y={Y(300) - 50} text="home: ≈ 300 – 1,000 m" color="#ff8a75" size={24} /></Appear>
      <Appear at={A(L, 'a07', 0)}>
        <Glass x={1080} y={200} w={680} accent={T.cyan} title="Water temperature">
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text}}>4 – 6 °C</div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted}}>about as cold as your fridge</div>
        </Glass>
      </Appear>
      <Appear at={A(L, 'a08', 0)}>
        <Glass x={1080} y={540} w={680} accent={T.red} title="Pressure at 800 m">
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted}}>+1 atmosphere every 10 m</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text, marginTop: 6}}>≈ {Math.round(1 + p * 80)}×</div>
          <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.muted}}>the pressure you feel right now</div>
        </Glass>
      </Appear>
      <Src text="Smithsonian Ocean · NOAA Ocean Exploration" at={A(L, 'a06', 40)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1: worldwide, one species
const PINS: [string, [number, number]][] = [['Japan', [140, 33]], ['New Zealand', [174, -42]], ['Spain', [-6, 44]], ['Norway', [6, 63]], ['Newfoundland', [-55, 48]], ['South Africa', [19, -35]], ['Gulf of Mexico', [-89, 27]]];
export const World: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mapO = 1 - ramp(f, A(L, 'a10', -10), A(L, 'a10', 6)) + ramp(f, A(L, 'a12', -10), A(L, 'a12', 6));
  const dna = io(f, A(L, 'a10', -6), A(L, 'a12', -10));
  const fam = ramp(f, A(L, 'a12', 20), A(L, 'a12', 90), easeOut);
  return (
    <AbsoluteFill style={{background: '#030914'}}>
      <div style={{position: 'absolute', inset: 0, opacity: clamp01(mapO)}}>
        <FlatMap scale={330} ty={560} lights={0.3}>
          {(proj) => <g>
            {PINS.map(([n, p], i) => { const [x, y] = proj(p); const o = ramp(f, A(L, 'a09', 50 + i * 26), A(L, 'a09', 62 + i * 26), easeOut); return <g key={n} opacity={o}>
              <circle cx={x} cy={y} r={11} fill="#ff7a63" /><circle cx={x} cy={y} r={20 + (f % 45) / 2} fill="none" stroke="#ff7a63" strokeWidth={2} opacity={1 - (f % 45) / 45} />
              <text x={x} y={y - 24} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={22} fill={T.text} stroke="#030914" strokeWidth={5} paintOrder="stroke">{n}</text></g>; })}
            {(() => { const a = proj([140, 33]); const b = proj([-82, 27]); const mx = (a[0] + b[0]) / 2; const pth = `M ${a[0]} ${a[1]} Q ${mx} ${Math.min(a[1], b[1]) - 260} ${b[0]} ${b[1]}`;
              return <path d={pth} fill="none" stroke={T.gold} strokeWidth={5} strokeDasharray="2400" strokeDashoffset={2400 * (1 - fam)} opacity={fam > 0 ? 1 : 0} />; })()}
          </g>}
        </FlatMap>
      </div>
      <Appear at={A(L, 'a12', 70)} out={A(L, 'a13', -6)}><Chip x={960} y={140} center text="Japan ↔ Florida: practically family" color={T.gold} size={30} solid /></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: dna}}>
        <Statement text="Up to 20 different species?" at={A(L, 'a10', 0)} out={A(L, 'a11', -8)} y={200} size={70} hi={['20']} />
        <Svg>{Array.from({length: 43}).map((_, i) => { const cx = 260 + (i % 15) * 100; const cy = 420 + Math.floor(i / 15) * 150; const o = ramp(f, A(L, 'a11', 50 + i * 2), A(L, 'a11', 60 + i * 2));
          return <g key={i} opacity={o} transform={`translate(${cx} ${cy})`}>{Array.from({length: 6}).map((_, k) => <line key={k} x1={-22} x2={22} y1={-36 + k * 14} y2={-36 + k * 14} stroke={k % 2 ? T.cyan : '#ff8a75'} strokeWidth={4} transform={`rotate(${Math.sin(k + f / 20) * 30})`} />)}</g>; })}</Svg>
        <Appear at={A(L, 'a11', 30)}><Chip x={960} y={250} center text="2013 · DNA of 43 giant squid" color={T.cyan} size={30} /></Appear>
      </div>
      <Appear at={A(L, 'a13', 0)}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text, textShadow: '0 4px 30px #000'}}>ONE SPECIES</div>
          <div style={{fontFamily: F.head, fontWeight: 700, fontStyle: 'italic', fontSize: 44, color: T.gold, marginTop: 6, opacity: ramp(f, A(L, 'a13', 120), A(L, 'a13', 136))}}>Architeuthis dux</div>
        </div>
      </Appear>
      <Src text="Winkelmann et al. 2013, Proc. R. Soc. B" at={A(L, 'a11', 30)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1: marine snow + light
export const Snow: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bio = ramp(f, A(L, 'a15', 0), A(L, 'a15', 60));
  const eye = ramp(f, A(L, 'a17', 40), A(L, 'a17', 100));
  return (
    <AbsoluteFill>
      <Ocean depth={800} />
      <Cam d={d} z={[1, 1.12]}>
        <Svg><defs><radialGradient id="snl"><stop offset="0" stopColor="rgba(160,210,255,0.22)" /><stop offset="1" stopColor="rgba(160,210,255,0)" /></radialGradient></defs><ellipse cx={960} cy={420} rx={620} ry={520} fill="url(#snl)" opacity={1 - bio * 0.6} /></Svg>
        <MarineSnow n={260} seed="sn2" speed={0.7} light={[960, 420, 620]} />
        <Bio seed="snb" n={10 + Math.round(bio * 50)} o={0.3 + bio} rate={1.4} />
        <Bio seed="snb2" color="#7a8cff" n={Math.round(bio * 20)} o={bio} />
        <Svg o={eye}><Squid x={1250} y={560} s={1.1} dark={0.4} spread={0.15} eyeGlow={0.6} seed={6} /></Svg>
      </Cam>
      <Lower at={A(L, 'a14', 110)} out={A(L, 'a15', -10)} kicker="what scientists call it" text="“Marine snow”" />
      <Big at={A(L, 'a15', 60)} out={B(L, 'a15', 0)} y={330} text="3 in 4" sub="deep-sea animals make their own light" color={T.cyan} size={160} />
      {['to hunt', 'to hide', 'to call for help'].map((t, i) => <Appear key={t} at={A(L, 'a16', 40 + i * 30)} out={B(L, 'a16', 0)}><Chip x={560 + i * 400} y={520} center text={t} color={T.cyan} size={32} /></Appear>)}
      <Src text="Martini & Haddock 2017, Scientific Reports" at={A(L, 'a15', 60)} />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, zones: Zones, home: Home, world: World, snow: Snow};
