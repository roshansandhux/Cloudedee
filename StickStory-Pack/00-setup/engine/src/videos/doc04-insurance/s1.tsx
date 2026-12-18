// doc04 chapter 2 (Great Fire, Lloyd's, Halley, Franklin) + chapter 3 (why fear influences money decisions).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Chip, Stamp, BigStat, Statement, HBar} from '../../doc/kit';
import {FinnSuit} from '../../doc/FinnSuit';
import {Person} from '../../doc/Person';
import {CoffeeCup} from '../../doc/icons';
import {Svg, House, Flames, Smoke, Coin, Shield, Policy, SkyGround, Skyline, Dot, LineChart, Plane, Brain, Headphones, FireMark, MiniTown, Ship, Water, pop, INK, sh} from '../../doc/ins';
import {SP, A, B, P, Big, Lower, Src, io, NoChip, Card, NameTag} from './common';

// ---------------------------------------------------------------- FIRE: London 1666 → Barbon's fire office → fire marks
export const Fire: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const burn = ramp(f, A(L, 'b09', 0), B(L, 'b10', 0));
  const city = io(f, 0, A(L, 'b11', -6));
  const office = io(f, A(L, 'b11', -6), A(L, 'b12', -6));
  const mark = ramp(f, A(L, 'b12', -6), A(L, 'b12', 10));
  const hits = Array.from({length: 66}).map((_, i) => i).filter((i) => random('ld' + i) < burn * 1.05);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: city}}>
        <SkyGround top="#1a0c08" bot={`rgb(${120 + burn * 90},${50 + burn * 30},20)`} ground="#140a06" hills="#20110a" gy={940} />
        <Cam d={d} z={[1.0, 1.12]} origin="50% 70%">
          <Svg>
            <MiniTown x={160} y={560} cols={11} rows={6} gap={150} s={0.42} hit={hits} fire={1} seed="ldn" />
            <Smoke x={960} y={420} s={3} k={burn} seed="lsm" c="40,24,20" />
          </Svg>
        </Cam>
        <Big at={A(L, 'b09', 4)} out={A(L, 'b10', -4)} y={140} text="London, 1666" sub="the Great Fire" color={T.red} size={110} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: io(f, A(L, 'b10', 0), B(L, 'b10', 4))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text, textShadow: '0 0 50px rgba(255,93,93,0.6)'}}>≈ <Counter f0={A(L, 'b10', 2)} f1={P(L, 'b10', 0.4)} to={13200} fmt={(v) => Math.round(v).toLocaleString('en-US')} /></div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: '#ffc9a0'}}>HOMES DESTROYED · IN 4 DAYS</div>
        </div>
        <Src at={A(L, 'b10', 10)} text="Museum of London; estimates of ≈13,200 houses destroyed, Sept 2–6, 1666" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: office}}>
        <SepiaBg seed="fo" />
        <Policy x={240} y={170} w={600} rot={-2} title="THE FIRE OFFICE" lines={['Pay a small fee every year.', 'If your house burns —', 'we pay to rebuild it.']} fine={5} />
        <Lower at={A(L, 'b11', 8)} kicker="c. 1680 · Nicholas Barbon" text="One of the first fire insurance offices" color={T.gold} x={980} y={300} />
        <Svg><House x={1340} y={860} s={0.95} c="#e6d2b0" roof="#8f4a42" /><Coin x={1600} y={560} r={50} label="£" spin={Math.abs(Math.cos(f / 8)) * 0.7 + 0.3} /></Svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: mark}}>
        <SkyGround top="#e6d6b8" bot="#cdb894" ground="#8a7a64" hills="#b0a080" gy={900} />
        <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'b12', 0), 1.0, 0, 0], [d, 1.25, 120, 80]]} origin="40% 45%">
          <Svg>
            <rect x={360} y={180} width={820} height={720} fill="#b8886a" stroke={INK} strokeWidth={8} />
            {Array.from({length: 14}).map((_, r) => <line key={r} x1={360} y1={180 + r * 52} x2={1180} y2={180 + r * 52} stroke="rgba(60,30,20,0.25)" strokeWidth={4} />)}
            <rect x={460} y={290} width={170} height={210} fill="#5f7894" stroke={INK} strokeWidth={7} /><rect x={900} y={290} width={170} height={210} fill="#5f7894" stroke={INK} strokeWidth={7} />
            <rect x={680} y={620} width={170} height={280} fill="#5a3a28" stroke={INK} strokeWidth={7} />
            <FireMark x={765} y={430} s={1.5 * pop(f, A(L, 'b12', 30), 14) + 0.001} />
            {[0, 1, 2].map((i) => { const x = 1380 + i * 140 - ramp(f, P(L, 'b12', 0.1), P(L, 'b12', 0.5)) * 160; return <g key={i}><Dot x={x} y={860} r={36} c={['#b5462e', '#8a3a28', '#a04a32'][i]} /><rect x={x + 26} y={800} width={30} height={34} rx={4} fill="#7a5a3a" stroke={INK} strokeWidth={4} /></g>; })}
          </Svg>
        </Cam>
        <Appear at={P(L, 'b12', 0.15)}><Chip x={1560} y={200} center text="company firefighters" color={T.red} size={26} /></Appear>
        <Appear at={P(L, 'b12', 0.6)}><Chip x={1560} y={270} center text="a fire mark on the wall" color={T.gold} size={26} /></Appear>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COFFEE: Lloyd's coffee house → underwriters
export const Coffee: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const slip = io(f, A(L, 'b15', -6), A(L, 'b16', -6));
  const names = ['J. Whitcombe', 'R. Ashby', 'T. Marlowe', 'E. Fenwick'];
  const room = io(f, 0, A(L, 'b15', -6)) + io(f, A(L, 'b16', -6), d) * 0;
  const today = ramp(f, A(L, 'b16', -6), A(L, 'b16', 10));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: room}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#3a2416 0%,#5a3a22 60%,#2a1a10 100%)'}} />
        <Cam d={d} z={[1.06, 1.0]}>
          <Svg>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 460} y={160} width={300} height={260} rx={8} fill="#6a5a40" stroke={INK} strokeWidth={6} opacity={0.6} />)}
            {[0, 1, 2, 3].map((i) => <g key={i}><rect x={120 + i * 460} y={160} width={300} height={260} rx={8} fill="rgba(255,220,150,0.25)" /><line x1={270 + i * 460} y1={160} x2={270 + i * 460} y2={420} stroke={INK} strokeWidth={6} /></g>)}
            <rect x={-20} y={830} width={1960} height={260} fill="#2a1a10" />
            <rect x={340} y={760} width={560} height={30} rx={6} fill="#7a4e2e" stroke={INK} strokeWidth={6} /><rect x={1060} y={760} width={560} height={30} rx={6} fill="#7a4e2e" stroke={INK} strokeWidth={6} />
            <Ship x={1500} y={400} s={0.25} dark={0.2} />
          </Svg>
          <Person x={420} y={1000} s={0.42} look={{top: '#5a3a5a', hair: 'side', hairColor: '#6a5040', outfit: 'suit', accent: '#e8e0d0'}} pose="point" mouth="o" />
          <Person x={760} y={1000} s={0.42} look={{top: '#2f4a6a', hair: 'curly', hairColor: '#3a2a20', outfit: 'vest'}} pose="hold" mouth="smile" flip seed={2} />
          <Person x={1180} y={1000} s={0.42} look={{top: '#6a3a2a', hair: 'short', hairColor: '#c0b0a0', old: true, mustache: true, outfit: 'suit'}} pose="give" mouth="flat" seed={3} />
          <Person x={1520} y={1000} s={0.42} look={{top: '#3a5a3a', hair: 'long', hairColor: '#2a1a10', outfit: 'shirt'}} pose="phone" mouth="o" flip seed={4} prop={<CoffeeCup s={0.6} />} />
        </Cam>
        <Lower at={A(L, 'b13', 8)} kicker="London · late 1600s" text="Edward Lloyd's coffee house" color={T.gold} y={100} />
        {['SHIPS', 'STORMS', 'PIRATES'].map((w, i) => <Appear key={w} at={P(L, 'b14', 0.4 + i * 0.15)}><Chip x={1350 + i * 0} y={110 + i * 70} text={w} color={T.cyan} size={26} /></Appear>)}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: slip}}>
        <SepiaBg seed="lly" dark />
        <div style={{position: 'absolute', left: 560, top: 110, width: 800, padding: '44px 54px', background: 'linear-gradient(170deg,#f2e6c8,#dcc89a)', borderRadius: 8, transform: 'rotate(1.5deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)', color: '#3a2a18'}}>
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 36}}>Ship <b>Mary Anne</b> · London → Lisbon</div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 26, marginTop: 8, opacity: 0.8}}>cargo: wool & tin · value £2,000</div>
          <div style={{height: 3, background: '#3a2a18', margin: '26px 0', opacity: 0.6}} />
          {names.map((n, i) => { const t = ramp(f, P(L, 'b15', 0.35 + i * 0.1), P(L, 'b15', 0.43 + i * 0.1), easeOut);
            return <div key={n} style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 34, margin: '12px 0', clipPath: `inset(0 ${(1 - t) * 100}% 0 0)`}}><span>{n}</span><span>£{[500, 500, 600, 400][i]}</span></div>; })}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: ramp(f, P(L, 'b15', 0.82), P(L, 'b15', 0.92))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 86, color: T.text}}>UNDER<span style={{color: T.gold}}>·</span>WRITER</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: T.gold}}>THOSE WHO WROTE THEIR NAMES UNDER THE RISK</div>
        </div>
      </div>
      {today > 0 && <div style={{position: 'absolute', inset: 0, opacity: today}}>
        <DarkBg tint="40,60,100" seed="lt" />
        <Svg><Skyline y={1000} c="#16223a" lights={0.6} seed="lon" h={1.3} /></Svg>
        <BigStat x={960} y={260} at={A(L, 'b16', 0)} align="center" kicker="from a coffee house to" text="Lloyd's of London" sub="one of the most famous insurance markets in the world — still open today" color={T.gold} size={110} w={1500} />
        <Src at={A(L, 'b16', 10)} text="Lloyd's of London history (Lloyd's coffee house, c. 1688)" />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HALLEY: life table 1693, Franklin 1752, one simple idea
const SURV: [number, number][] = [[0, 1], [0.05, 0.82], [0.1, 0.74], [0.2, 0.68], [0.3, 0.62], [0.4, 0.55], [0.5, 0.47], [0.6, 0.38], [0.7, 0.26], [0.8, 0.14], [0.9, 0.05], [1, 0.01]];
export const Halley: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const chart = io(f, A(L, 'b18', -6), A(L, 'b20', -6));
  const fr = io(f, A(L, 'b20', -6), A(L, 'b21', -6));
  const end = ramp(f, A(L, 'b21', -6), A(L, 'b21', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,50,90" seed="hal" />
      <div style={{position: 'absolute', inset: 0, opacity: io(f, 0, A(L, 'b18', -6))}}>
        <Statement text="The last piece was mathematics." at={A(L, 'b17', 2)} y={420} size={86} hi={['mathematics.']} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: chart}}>
        <Svg>
          {/* comet */}
          {(() => { const t = ramp(f, A(L, 'b18', 0), P(L, 'b18', 0.3)); const x = 1900 - t * 500, y = 80 + t * 120; return <g opacity={1 - ramp(f, P(L, 'b18', 0.3), P(L, 'b18', 0.4))}><path d={`M ${x} ${y} L ${x + 360} ${y - 90}`} stroke="rgba(180,220,255,0.35)" strokeWidth={26} strokeLinecap="round" /><circle cx={x} cy={y} r={20} fill="#eaf6ff" /></g>; })()}
          <rect x={760} y={250} width={1040} height={620} rx={24} fill="rgba(8,14,26,0.85)" stroke="rgba(111,214,255,0.3)" strokeWidth={2} />
          <LineChart x={840} y={320} w={900} h={460} p={ramp(f, P(L, 'b18', 0.55), B(L, 'b18', 10))} pts={SURV} color={T.cyan} />
          {[0, 20, 40, 60, 80].map((a, i) => <text key={a} x={840 + i * 225} y={820} fill={T.muted} fontFamily={F.body} fontSize={22} textAnchor="middle">{a}</text>)}
          <text x={1290} y={858} fill={T.muted} fontFamily={F.head} fontWeight={800} fontSize={18} letterSpacing={4} textAnchor="middle">AGE</text>
        </Svg>
        <div style={{position: 'absolute', left: 120, top: 280, width: 580}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.cyan}}>1693 · EDMOND HALLEY</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, marginTop: 10, lineHeight: 1.1}}>Yes — the comet guy.</div>
          <div style={{fontFamily: F.body, fontSize: 30, color: '#c6d0de', marginTop: 20, lineHeight: 1.4, opacity: ramp(f, P(L, 'b18', 0.45), P(L, 'b18', 0.55))}}>Birth & death records from Breslau → one of the first tables of how likely people were to die at each age.</div>
        </div>
        <Appear at={A(L, 'b19', 4)}><Chip x={1280} y={210} center text="a price based on numbers, not gut feeling" color={T.gold} size={28} /></Appear>
        <Src at={A(L, 'b18', 20)} text="E. Halley, Philosophical Transactions (1693) · curve shape illustrative" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: fr}}>
        <SepiaBg seed="frk" />
        <Svg><House x={1340} y={880} s={1.2} c="#a8583a" roof="#4a3a3a" /><FireMark x={1340} y={740} s={0.6} /></Svg>
        <BigStat x={150} y={300} at={A(L, 'b20', 4)} kicker="1752 · Philadelphia" text="Benjamin Franklin" sub="helped start a fire insurance company that still operates today" color={T.gold} size={86} w={820} />
        <Src at={A(L, 'b20', 10)} text="The Philadelphia Contributionship (founded 1752)" />
      </div>
      {end > 0 && <div style={{position: 'absolute', inset: 0, opacity: end}}>
        <DarkBg tint="60,50,20" seed="one" />
        <Svg>
          {Array.from({length: 60}).map((_, i) => { const c = i % 15, r = Math.floor(i / 15); const x = 420 + c * 76; const y = 560 + r * 80; const unlucky = i === 22 || i === 47;
            const t = ramp(f, P(L, 'b21', 0.45), P(L, 'b21', 0.8));
            return <g key={i}><Dot x={x} y={y} r={20} c={unlucky ? T.red : '#cfd8e6'} />{!unlucky && t > 0 && <line x1={x} y1={y - 30} x2={unlucky ? x : (i < 30 ? 420 + 7 * 76 : 420 + 2 * 76)} y2={i < 30 ? 560 - 30 : 640 - 30} stroke={T.gold} strokeOpacity={0.25 * t} strokeWidth={2} />}</g>; })}
        </Svg>
        <Statement text="Many people each pay a little, so the unlucky few don't lose everything." at={A(L, 'b21', 6)} y={220} size={60} hi={['little,', 'unlucky']} w={1500} />
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BRAIN: built to survive, not for spreadsheets
export const BrainScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const anc = ramp(f, A(L, 'c03', -4), A(L, 'c03', 10));
  return (
    <AbsoluteFill>
      <DarkBg tint="90,30,60" seed="br" />
      <Cam d={d} z={[1.12, 1.0]}>
        <Svg o={1 - anc * 0.85}><Brain x={960} y={520} s={1.4} glow={ramp(f, A(L, 'c02', 0), B(L, 'c02', 0))} hot={ramp(f, P(L, 'c02', 0.5), B(L, 'c02', 0))} /></Svg>
        <NoChip x={500} y={300} text="SPREADSHEETS" at={P(L, 'c02', 0.05)} strike={P(L, 'c02', 0.3)} out={A(L, 'c03', -4)} />
        <Appear at={P(L, 'c02', 0.55)} out={A(L, 'c03', -4)}><Chip x={1440} y={300} center text="BUILT TO SURVIVE" color={T.red} size={40} solid /></Appear>
      </Cam>
      {anc > 0 && <div style={{position: 'absolute', inset: 0, opacity: anc}}>
        <SkyGround top="#1a2a20" bot="#3a4a30" ground="#2a3220" hills="#243020" gy={820} />
        <Svg>
          {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${i * 80} 840 q 20 -110 40 0`} fill="#1a2418" />)}
          {[[1300, 700], [1480, 690]].map(([x, y], i) => { const bl = (f + i * 40) % 90 < 4 ? 0.1 : 1; return <g key={i} opacity={ramp(f, P(L, 'c03', 0.4), P(L, 'c03', 0.5))}><ellipse cx={x} cy={y} rx={26} ry={16 * bl} fill="#ffd24a" /><ellipse cx={x + 60} cy={y} rx={26} ry={16 * bl} fill="#ffd24a" /><circle cx={x} cy={y} r={6 * bl} fill="#111" /><circle cx={x + 60} cy={y} r={6 * bl} fill="#111" /></g>; })}
        </Svg>
        <Person x={600} y={1010} s={0.46} look={{top: '#8a6a4a', hair: 'long', hairColor: '#2a1a10', fur: '#c8b090', outfit: 'robe'}} pose="hold" mouth="o" brow="worry" />
        <Card x={130} y={140} w={520} at={P(L, 'c03', 0.05)} kicker="Missed a meal" title="Bad." color={T.gold} />
        <Card x={1180} y={140} w={600} at={P(L, 'c03', 0.35)} kicker="Caught by a predator" title="The end." color={T.red} />
        <Appear at={P(L, 'c03', 0.75)}><Chip x={960} y={470} center text="we evolved to pay extra attention to danger" color={T.text} size={30} /></Appear>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COIN: loss aversion
export const CoinFlip: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const paper = io(f, 0, A(L, 'c05', -6));
  const scale = io(f, A(L, 'c05', -6), A(L, 'c06', -6));
  const flip = io(f, A(L, 'c06', -6), A(L, 'c07', -6));
  const tilt = ramp(f, P(L, 'c05', 0.3), P(L, 'c05', 0.7), easeOutBack) * 16;
  const spin = ramp(f, A(L, 'c06', 0), P(L, 'c06', 0.45));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,110" seed="cf" />
      <div style={{position: 'absolute', inset: 0, opacity: paper}}>
        <Policy x={640} y={160} w={640} rot={-1.5} title="PROSPECT THEORY" lines={['Kahneman & Tversky', 'Econometrica, 1979', 'An analysis of decision under risk']} fine={6} />
        <Lower at={A(L, 'c04', 20)} kicker="1979" text="One of the most famous ideas in economics" color={T.gold} x={140} y={860} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: scale}}>
        <Svg>
          <g transform={`translate(960,560) rotate(${-tilt})`}>
            <rect x={-520} y={-12} width={1040} height={24} rx={12} fill="#c8ced8" stroke={INK} strokeWidth={6} />
            <g transform="translate(-420,-12)"><rect x={-130} y={-150} width={260} height={150} rx={18} fill={sh(T.green, 0.5)} stroke={T.green} strokeWidth={6} /><text y={-60} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={60}>+$100</text></g>
            <g transform="translate(420,-12)"><rect x={-130} y={-150} width={260} height={150} rx={18} fill={sh(T.red, 0.5)} stroke={T.red} strokeWidth={6} /><text y={-60} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={60}>−$100</text></g>
          </g>
          <path d="M 960 572 L 900 760 L 1020 760 Z" fill="#8d96a6" stroke={INK} strokeWidth={6} />
        </Svg>
        <BigStat x={960} y={160} at={P(L, 'c05', 0.6)} align="center" kicker="losses hurt about" text="2× more" sub="than an equal gain feels good" color={T.red} size={120} w={1200} />
        <Src at={P(L, 'c05', 0.6)} text="Kahneman & Tversky (1979); later estimates of loss aversion ≈ 2" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: flip}}>
        <Svg><Coin x={960} y={430 - Math.sin(spin * Math.PI) * 200} r={130} label={spin < 1 ? '?' : '$'} spin={Math.abs(Math.cos(spin * 14))} /></Svg>
        <Card x={300} y={640} w={500} at={P(L, 'c06', 0.12)} kicker="Heads" title="You win $100" color={T.green} />
        <Card x={1120} y={640} w={500} at={P(L, 'c06', 0.25)} kicker="Tails" title="You lose $100" color={T.red} />
        <Stamp x={960} y={560} at={P(L, 'c06', 0.42)} text="MOST PEOPLE REFUSE" color={T.red} size={58} rot={-5} />
      </div>
      {f > A(L, 'c07', -6) && <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'c07', -6), A(L, 'c07', 8))}}>
        <DarkBg tint="90,40,40" seed="la" />
        <Statement text="LOSS AVERSION" at={A(L, 'c07', 0)} y={300} size={130} color={T.red} />
        <Statement text="Insurance is loss aversion turned into a product." at={P(L, 'c07', 0.45)} y={540} size={56} hi={['product.']} />
        <Svg><Shield x={960} y={830} s={0.8} c={T.teal} check={ramp(f, P(L, 'c07', 0.6), P(L, 'c07', 0.85))} o={ramp(f, P(L, 'c07', 0.5), P(L, 'c07', 0.6))} /></Svg>
      </div>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- NEWS: availability — what we can picture feels likely
export const News: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tv = ramp(f, 0, 16);
  const bars = ramp(f, A(L, 'c09', 0), A(L, 'c09', 20));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,30,30" seed="nw" />
      <Cam d={d} ks={[[0, 1.06, 0, 0], [A(L, 'c09'), 1.0, 0, 0], [d, 1.02, 0, 0]]}>
        <div style={{position: 'absolute', left: 200, top: 200, width: 760, height: 470, borderRadius: 26, background: '#111', border: `10px solid #2a2d35`, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', overflow: 'hidden', opacity: tv}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#3a2a30,#1a1418)'}} />
          <svg width={740} height={450} style={{position: 'absolute', inset: 0}}>
            <g transform="translate(0,-60)"><Plane x={380 + Math.sin(f / 20) * 10} y={250} s={0.9} rot={-8} c="#c8ccd6" /></g>
            {Array.from({length: 6}).map((_, i) => <circle key={i} cx={560 + i * 18} cy={170 - i * 10} r={20 + i * 6} fill={`rgba(80,80,90,${0.5 - i * 0.07})`} />)}
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 74, background: T.red, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#fff', letterSpacing: 2}}>BREAKING NEWS</div>
        </div>
        <Statement text="If we can picture it, it feels likely." at={P(L, 'c08', 0.5)} out={B(L, 'c08', 20)} y={760} size={54} hi={['picture', 'likely.']} w={1100} />
        <div style={{position: 'absolute', inset: 0, opacity: bars}}>
          <div style={{position: 'absolute', left: 1040, top: 190, fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>HOW DANGEROUS IT FEELS</div>
          <HBar x={1040} y={250} w={620} frac={0.85} at={A(L, 'c09', 4)} label="A plane crash on the news" value="SCARY" color={T.red} />
          <HBar x={1040} y={370} w={620} frac={0.18} at={P(L, 'c09', 0.5)} label="Not saving for retirement" value="meh" color={T.muted} />
          <div style={{position: 'absolute', left: 1040, top: 500, width: 760, fontFamily: F.body, fontSize: 28, color: '#c6d0de', lineHeight: 1.4, opacity: ramp(f, P(L, 'c09', 0.75), P(L, 'c09', 0.85))}}>The boring risk is often the bigger one.</div>
          <Src at={P(L, 'c09', 0.2)} text="Tversky & Kahneman (1973), availability heuristic · bars illustrative" />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FLIGHT: terrorism-only policy priced higher
export const Flight: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fly = ramp(f, 0, d);
  return (
    <AbsoluteFill>
      <SkyGround top="#1c3a6a" bot="#6a9ac8" ground="#6a9ac8" hills="#6a9ac8" gy={1100} />
      <Svg>
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 560 - f * 3) % 2400 + 2400) % 2400 - 240} cy={200 + i * 160} rx={170} ry={40} fill="rgba(255,255,255,0.35)" />)}
        <Plane x={260 + fly * 300} y={200} s={0.7} rot={-4} o={1 - ramp(f, A(L, 'c11', 0), A(L, 'c11', 14)) * 0.65} />
      </Svg>
      <Lower at={A(L, 'c10', 6)} out={A(L, 'c11', -4)} kicker="A famous experiment" text="How much would you pay for flight insurance?" color={T.gold} y={820} />
      <Card x={240} y={330} w={620} at={P(L, 'c11', 0.05)} kicker="Policy A" title="Pays if you die in a crash for ANY reason" color={T.cyan}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.text, opacity: ramp(f, P(L, 'c12', 0.3), P(L, 'c12', 0.4))}}>$12.03</div>
      </Card>
      <Card x={1060} y={330} w={620} at={P(L, 'c11', 0.55)} kicker="Policy B" title="Pays ONLY if the crash is caused by terrorism" color={T.red}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: T.red, opacity: ramp(f, P(L, 'c12', 0.45), P(L, 'c12', 0.55))}}>$14.12</div>
      </Card>
      <Appear at={P(L, 'c12', 0.1)}><Chip x={1370} y={290} center text="covers LESS" color={T.red} size={26} solid /></Appear>
      <Appear at={P(L, 'c12', 0.7)}><Chip x={960} y={850} center text="terrorism is easier to picture — and scarier" color={T.text} size={32} /></Appear>
      <Src at={P(L, 'c12', 0.3)} text="Johnson, Hershey, Meszaros & Kunreuther (1993), average willingness to pay" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FLOOD: fear spikes after a flood, then fades
const FLOODPTS: [number, number][] = [[0, 0.2], [0.18, 0.21], [0.22, 0.78], [0.3, 0.72], [0.42, 0.58], [0.56, 0.45], [0.7, 0.34], [0.84, 0.26], [1, 0.21]];
export const Flood: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = ramp(f, A(L, 'c14', 0), P(L, 'c14', 0.5)) * 0.32 + ramp(f, A(L, 'c15', 0), B(L, 'c15', -10)) * 0.68;
  const rain = io(f, P(L, 'c14', 0.15), P(L, 'c14', 0.5));
  return (
    <AbsoluteFill>
      <DarkBg tint="20,60,90" seed="fl" />
      <Statement text="Fear also fades." at={A(L, 'c13', 0)} out={A(L, 'c14', -4)} y={430} size={110} hi={['fades.']} hiColor={T.cyan} />
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'c14', -6), A(L, 'c14', 6))}}>
        <Svg>
          <rect x={200} y={200} width={1520} height={620} rx={24} fill="rgba(8,14,26,0.85)" stroke="rgba(111,214,255,0.3)" strokeWidth={2} />
          <LineChart x={280} y={270} w={1360} h={460} p={p} pts={FLOODPTS} color={T.cyan} />
          <g opacity={rain}><rect x={280 + 0.2 * 1360 - 30} y={270} width={60} height={460} fill={T.cyan} opacity={0.12} /></g>
          {['flood', '1 yr', '3 yrs', '5 yrs', '8 yrs'].map((t, i) => <text key={t} x={280 + [0.2, 0.32, 0.5, 0.68, 0.95][i] * 1360} y={780} fill={T.muted} fontFamily={F.body} fontSize={22} textAnchor="middle">{t}</text>)}
        </Svg>
        <div style={{position: 'absolute', left: 280, top: 140, fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.cyan}}>PEOPLE WITH FLOOD INSURANCE</div>
        <Appear at={P(L, 'c14', 0.55)}><Chip x={720} y={300} center text="even nearby towns that only saw it on TV" color={T.gold} size={24} /></Appear>
        <Appear at={P(L, 'c15', 0.25)}><Chip x={1300} y={360} center text="policies cancelled as memories fade" color={T.red} size={24} /></Appear>
        <Appear at={P(L, 'c15', 0.75)}><Chip x={1100} y={890} center text="the river was just as dangerous as before" color={T.text} size={30} /></Appear>
        <Src at={A(L, 'c14', 10)} text="J. Gallagher (2014), AEJ: Applied Economics · curve shape illustrative" />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- WARRANTY: the checkout question
export const Warranty: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const ask = P(L, 'c17', 0.08);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg,#e8eef5,#c8d4e2)'}} />
      <Cam d={d} z={[1.0, 1.08]} origin="55% 60%">
        <Svg>
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={80 + i * 300} y={110} width={260} height={360} rx={10} fill="#d8e0ea" stroke="#b0bccb" strokeWidth={4} />)}
          {Array.from({length: 18}).map((_, i) => <rect key={'b' + i} x={100 + (i % 6) * 300 + (i % 3) * 70} y={140 + Math.floor(i / 6) * 110} width={60} height={80} rx={6} fill={['#e26a5a', '#5a8ae2', '#f2b84b', '#45d98a'][i % 4]} opacity={0.7} />)}
          <rect x={-20} y={760} width={1960} height={340} fill="#5a4a3a" stroke={INK} strokeWidth={6} />
          <rect x={1100} y={690} width={300} height={70} rx={8} fill="#2a2d35" stroke={INK} strokeWidth={6} />
          <Headphones x={830} y={690} s={1.1} />
        </Svg>
        <Person x={1440} y={1060} s={0.5} look={{top: T.red, hair: 'bun', hairColor: '#3a2a20', outfit: 'shirt', accent: '#fff'}} pose="point" mouth={f > ask && f < B(L, 'c17', -10) ? 'o' : 'smile'} flip />
        <Person x={420} y={1060} s={0.5} look={{top: '#3a6ac8', hair: 'curly', hairColor: '#2a1a10'}} pose="hold" mouth="grin" seed={5} />
      </Cam>
      <div style={{position: 'absolute', left: 1180, top: 180, opacity: io(f, ask, B(L, 'c17', 20)), transform: `scale(${0.8 + 0.2 * pop(f, ask, 12)})`, transformOrigin: '80% 100%',
        background: '#fff', borderRadius: 26, padding: '24px 34px', boxShadow: '0 20px 40px rgba(0,0,0,0.25)', border: `3px solid ${INK}`, fontFamily: F.head, fontWeight: 800, fontSize: 36, color: '#1b1a22', width: 520}}>
        Want to protect your new headphones for just $14.99?
      </div>
      <Statement text="Sellers know about these feelings." at={A(L, 'c16', 0)} out={A(L, 'c17', -4)} y={120} size={64} color="#1b1a22" hi={['feelings.']} hiColor={T.red} />
      <Appear at={P(L, 'c17', 0.6)}><Chip x={720} y={140} center text="extended warranties on cheap gadgets: often among a store's most profitable products" color={T.red} size={24} solid /></Appear>
      <Src at={P(L, 'c17', 0.6)} text="Consumer Reports; FTC guidance on extended warranties · price illustrative" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- BALANCE: fear isn't always irrational (Bernoulli)
export const Balance: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bern = io(f, A(L, 'c19', -6), A(L, 'c20', -6));
  const ruin = io(f, A(L, 'c20', -6), A(L, 'c21', -6));
  const skill = ramp(f, A(L, 'c21', -6), A(L, 'c21', 8));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,80,80" seed="bal" />
      <Cam d={d} ks={[[0, 1.0, 0, 0], [d, 1.05, -30, 0]]}>
        <Statement text="Fear isn't always irrational." at={A(L, 'c18', 6)} out={A(L, 'c19', -6)} x={1250} y={360} size={92} hi={['irrational.']} hiColor={T.teal} w={1100} />
        <div style={{position: 'absolute', inset: 0, opacity: bern}}>
          <div style={{position: 'absolute', left: 820, top: 150, fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.teal}}>1738 · DANIEL BERNOULLI</div>
          <HBar x={820} y={230} w={900} frac={0.0001 + 0.002} at={P(L, 'c19', 0.25)} label="A millionaire loses $100" value="0.01% of their wealth" color={T.teal} />
          <HBar x={820} y={370} w={900} frac={1} at={P(L, 'c19', 0.6)} label="A family loses its house" value="" color={T.red} h={60} />
          <div style={{position: 'absolute', left: 1080, top: 418, fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#fff', opacity: ramp(f, P(L, 'c19', 0.7), P(L, 'c19', 0.8))}}>almost everything</div>
          <Src at={A(L, 'c19', 10)} text="D. Bernoulli, Exposition of a New Theory on the Measurement of Risk (1738)" />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: ruin}}>
          <Card x={820} y={180} w={440} at={P(L, 'c20', 0.25)} kicker="Small · certain" title="$1,200 a year" color={T.teal} />
          <Card x={1300} y={180} w={460} at={P(L, 'c20', 0.4)} kicker="Huge · unlikely" title="Lose a $300,000 home" color={T.red} />
          <Statement text="Paying a little to avoid ruin can be very smart — even if, on average, you pay more than you get back." at={P(L, 'c20', 0.55)} x={1290} y={560} size={42} w={960} hi={['ruin']} hiColor={T.red} />
          <Src at={P(L, 'c20', 0.25)} text="Illustrative numbers" />
        </div>
        {skill > 0 && <div style={{position: 'absolute', left: 760, width: 1060, top: 260, textAlign: 'center', opacity: skill}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.gold}}>MOST INSURERS DON'T INVENT FEAR</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text, marginTop: 20, lineHeight: 1.1, opacity: ramp(f, P(L, 'c21', 0.45), P(L, 'c21', 0.6))}}>Their real skill:<br /><span style={{color: T.gold}}>pricing risk.</span></div>
        </div>}
      </Cam>
      <FinnSuit x={400} y={1030} s={0.76} pose={skill > 0 ? 'tap' : bern > 0.5 ? 'cup' : 'cross'} brow={ruin > 0.5 ? 'raise' : 'flat'} mouth={skill > 0 ? 'o' : 'frown'} look={0.3} />
    </AbsoluteFill>
  );
};

export const SCENES1: Record<string, React.FC<SP>> = {fire: Fire, coffee: Coffee, halley: Halley, brain: BrainScene, coin: CoinFlip, news: News, flight: Flight, flood: Flood, warranty: Warranty, balance: Balance};
