// doc05 cold open + chapter 1 (The Business That Never Runs Out of Customers).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, Counter, commas} from '../../doc/lib';
import {Appear, Chip, Stamp, Statement, DarkBg} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FlatMap} from '../../doc/Globe';
import {Svg, Skyline, Dot, Coin, pop} from '../../doc/ins';
import {Depth, ZoomInto, ZoomFrom, IconGrid, PulseRing, LightPool, Hush} from '../../doc/cine';
import {P5, Casket, Tag, FuneralHome, Hearse, Candle, Lily, Headstone, Bus, Tomato, Room, Beams, WALTER, MARIA_SCRUBS, LEO, INK} from '../../doc/fun';
import {SP, A, B, P, Big, Lower, Src, io, Card, NameTag} from './common';

/** star field + night gradient (full frame) */
export const NightSky: React.FC<{top?: string; bot?: string; stars?: number; seed?: string}> = ({top = '#05070e', bot = '#1a1828', stars = 90, seed = 'ns'}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <defs><linearGradient id={'nsk' + seed} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
      <rect width="1920" height="1080" fill={`url(#nsk${seed})`} />
      {Array.from({length: stars}).map((_, i) => <circle key={i} cx={random(seed + 'x' + i) * 1920} cy={random(seed + 'y' + i) * 620} r={0.8 + random(seed + 'r' + i) * 1.8} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(f / 30 + i))} />)}
    </svg>
  );
};

// ---------------------------------------------------------------- COLD 1: the business that never closes
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const heads = ['THE ECONOMY CRASHES', 'UNEMPLOYMENT RISES', 'THE STOCK MARKET COLLAPSES'];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.0], [d, 1160, 580, 1.18]]} dof={3} focus={1} layers={[
        {depth: 0.05, node: <NightSky seed="c1" />},
        {depth: 0.3, node: <Svg><Skyline y={760} c="#101624" lights={0.4} seed="c1s" h={0.9} /></Svg>, blur: 1.5},
        {depth: 0.7, node: <Svg><rect x={-200} y={850} width={2400} height={300} fill="#0c0d14" /><rect x={-200} y={850} width={2400} height={8} fill="#1d1c26" /></Svg>},
        {depth: 1, node: <><LightPool x={1220} y={640} r={480} o={0.35} /><Svg><FuneralHome x={1220} y={860} s={0.85} lit={1} /></Svg></>},
        {depth: 1.6, node: <Svg>{[140, 1780].map((lx) => <g key={lx}><rect x={lx - 8} y={420} width={16} height={700} fill="#0a0a10" /><circle cx={lx} cy={420} r={26} fill="#ffcf8a" opacity={0.9} /><circle cx={lx} cy={420} r={90} fill="rgba(255,200,130,0.18)" /></g>)}</Svg>},
      ]} />
      <div style={{position: 'absolute', left: 1560, top: 250, opacity: io(f, A(L, 'k01', 20), A(L, 'k02', -6)), fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 6, color: '#ffcf8a', padding: '10px 22px', border: '3px solid #ffcf8a', borderRadius: 10, boxShadow: `0 0 ${20 + 8 * Math.sin(f / 6)}px rgba(255,207,138,0.6)`}}>OPEN 24 / 7</div>
      {heads.map((h, i) => {
        const at = P(L, 'k02', 0.12 + i * 0.28); const t = io(f, at, B(L, 'k02', 8)); if (t <= 0) return null; const r = pop(f, at, 14);
        return (
          <div key={h} style={{position: 'absolute', left: 90 + i * 20, top: 260 + i * 120, opacity: t, transform: `translateX(${(1 - r) * -60}px)`, display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.red, lineHeight: 1}}>▼</div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, letterSpacing: 1, textShadow: '0 3px 16px rgba(0,0,0,0.9)'}}>{h}</div>
          </div>
        );
      })}
      <Appear at={P(L, 'k02', 0.85)}><Chip x={420} y={680} center text="customers still arrive" color={T.gold} size={28} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: everyone
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const n = 240; const lit = Math.round(ramp(f, A(L, 'k03', 6), B(L, 'k03', -4)) * n);
  return (
    <AbsoluteFill>
      <DarkBg tint="60,40,70" grid={false} seed="c2" />
      <ZoomFrom from={1.25} dur={40}>
        <Svg><IconGrid x={300} y={260} cols={24} n={n} gap={55} lit={lit} at={0} dur={30} icon={(x, y, on) => <Dot x={x} y={y} r={15} c={on ? '#ffcf8a' : '#3a3a4c'} />} /></Svg>
      </ZoomFrom>
      <Statement text="Eventually, everyone." at={A(L, 'k03', 4)} y={860} size={64} hi={['everyone.']} hiColor="#ffcf8a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: the hardest moment, the biggest decision
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.05], [d, 900, 640, 1.3]]} dof={4} focus={1} layers={[
        {depth: 0.2, node: <Room wall="#3a2a32" wall2="#1a1218" floor="#22161a" fy={760} wainscot="#2e1f26" />},
        {depth: 0.5, node: <Svg><rect x={1300} y={180} width={360} height={260} rx={6} fill="#4a3a40" stroke={INK} strokeWidth={8} /><rect x={1320} y={200} width={320} height={220} fill="#1a1620" /><path d="M 1340 400 Q 1480 240 1620 400" fill="#3a4a5a" opacity={0.6} /></Svg>, blur: 2},
        {depth: 1, node: <Svg>
          <rect x={200} y={640} width={1520} height={40} rx={10} fill="#4a2e22" stroke={INK} strokeWidth={8} />
          <rect x={260} y={680} width={1400} height={420} fill="#3a2218" />
          <rect x={620} y={520} width={420} height={128} rx={4} fill="#f1ead8" stroke={INK} strokeWidth={6} transform="rotate(-3 830 584)" />
          {Array.from({length: 5}).map((_, i) => <rect key={i} x={650} y={540 + i * 20} width={300 - (i % 2) * 80} height={8} fill="#b0a898" transform="rotate(-3 830 584)" />)}
          <rect x={1160} y={560} width={160} height={84} rx={8} fill="#cfd8e6" stroke={INK} strokeWidth={6} /><path d="M 1210 560 q 30 -50 60 0" fill="#f6f6f6" stroke={INK} strokeWidth={4} />
          <Candle x={460} y={640} s={0.9} />
        </Svg>},
        {depth: 1.5, node: <Svg><Lily x={1700} y={1080} s={1.8} /><Lily x={1800} y={1080} s={1.5} /></Svg>},
      ]} />
      <LightPool x={460} y={500} r={300} o={0.55} flicker={0.2} />
      <Statement text="their most expensive decisions…" at={P(L, 'k04', 0.12)} y={150} size={60} hi={['expensive']} hiColor={T.gold} />
      <Statement text="…in their hardest moment." at={P(L, 'k04', 0.6)} y={240} size={60} hi={['hardest']} hiColor="#e9899a" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: box, land, ceremony → debt
export const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const s1 = io(f, 0, A(L, 'k06', -4)), s2 = io(f, A(L, 'k06', -4), A(L, 'k07', -4)), s3 = ramp(f, A(L, 'k07', -4), A(L, 'k07', 8));
  const yrs = Math.floor(ramp(f, P(L, 'k07', 0.45), B(L, 'k07', 0)) * 36);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,40,50" grid={false} seed="c4" />
      <div style={{position: 'absolute', inset: 0, opacity: s1}}>
        <Svg><g transform={`translate(0,${(1 - pop(f, 0, 20)) * 40})`}><Casket x={960} y={720} s={1.5} c={P5.mahog} wood trim={P5.brass} glow={1} /></g>
          <Tag x={1330} y={460} text="$2,500+" s={1.4 * easeOutBack(Math.min(1, ramp(f, P(L, 'k05', 0.5), P(L, 'k05', 0.8))))} c={P5.paper} rot={-10} /></Svg>
        <Big at={A(L, 'k05', 0)} y={130} text="A wooden box" sub="costs thousands" color={T.gold} size={90} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: s2}}>
        <Svg>
          <path d="M 560 760 L 1360 760 L 1500 900 L 420 900 Z" fill="#3e5a3a" stroke={INK} strokeWidth={6} />
          <path d="M 840 790 L 1080 790 L 1120 870 L 800 870 Z" fill="#5a4a3a" stroke={T.gold} strokeWidth={5} strokeDasharray="14 10" />
          <Headstone x={960} y={790} s={0.8} text="" />
          <Tag x={1230} y={600} text="$$$$" s={1.3 * easeOutBack(Math.min(1, ramp(f, P(L, 'k06', 0.4), P(L, 'k06', 0.7))))} rot={6} />
        </Svg>
        <Big at={A(L, 'k06', 0)} y={130} text="A small piece of land" sub="can cost even more" color={T.gold} size={90} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: s3}}>
        <div style={{position: 'absolute', left: 260, top: 330, width: 560, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text}}>3<span style={{fontSize: 70}}> hrs</span></div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: T.muted}}>THE CEREMONY</div>
        </div>
        <div style={{position: 'absolute', left: 860, top: 380, fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.gold, opacity: ramp(f, P(L, 'k07', 0.35), P(L, 'k07', 0.5))}}>→</div>
        <div style={{position: 'absolute', left: 1100, top: 280, width: 560}}>
          {Array.from({length: 3}).map((_, r) => <div key={r} style={{display: 'flex', gap: 10, marginBottom: 10}}>{Array.from({length: 12}).map((_, c) => { const k = r * 12 + c; const on = k < yrs; return <div key={c} style={{width: 36, height: 40, borderRadius: 6, background: on ? '#9a2a3a' : 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', transform: `scale(${on ? 1 : 0.85})`}} />; })}</div>)}
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 52, color: T.text, marginTop: 20, opacity: ramp(f, P(L, 'k07', 0.5), P(L, 'k07', 0.65))}}>years of debt</div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>MONTHLY PAYMENTS</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 5: title + questions
export const Cold5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const qs: [string, string][] = [['k09', 'Where does the money go?'], ['k10', 'Who profits?'], ['k11', 'Why so expensive?']];
  const coins = Array.from({length: 22});
  return (
    <AbsoluteFill>
      <ZoomInto at={d - 30} x={960} y={520} to={5}>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 55%, #2a1420 0%, #07060a 75%)'}} />
        <Svg>
          {coins.map((_, i) => { const t = ((f * 0.7 + random('cn' + i) * 400) % 400) / 400; return <Coin key={i} x={200 + random('cx' + i) * 1520} y={-60 + t * 1200} r={16 + random('cr' + i) * 14} spin={Math.abs(Math.cos(f / 9 + i))} o={0.35} />; })}
          <g transform={`translate(0,${(1 - pop(f, 0, 30)) * 60})`}><Casket x={960} y={760} s={1.6} c="#111118" trim={P5.brass} glow={0.8} /></g>
        </Svg>
        <LightPool x={960} y={520} r={600} o={0.3} color="255,120,120" />
        <Hush at={A(L, 'k08', -16)} out={A(L, 'k08', 0)} k={0.6} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: io(f, A(L, 'k08', 0), A(L, 'k09', -2))}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 14, color: '#e9899a'}}>THIS IS</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 132, color: T.text, letterSpacing: 2, textShadow: '0 0 60px rgba(233,137,154,0.5)', transform: `scale(${0.9 + 0.1 * pop(f, A(L, 'k08', 4), 20)})`}}>THE ECONOMICS OF DEATH</div>
        </div>
        {qs.map(([id, q], i) => { const t = io(f, A(L, id, 0), d - 30); if (t <= 0) return null; const r = pop(f, A(L, id, 0), 14);
          return <div key={id} style={{position: 'absolute', left: 0, right: 0, top: 160 + i * 96, textAlign: 'center', opacity: t, transform: `translateY(${(1 - r) * 30}px)`, fontFamily: F.head, fontWeight: 900, fontSize: 66, color: i === 1 ? T.gold : T.text, textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>{q}</div>; })}
      </ZoomInto>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COUNT: 3.07 million, one every ~10 s
export const Count: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const icons: [string, string][] = [['carry', 'Someone to carry them'], ['care', 'Someone to care for their body'], ['rest', 'A place to rest'], ['bill', 'A family to pay the bill']];
  const iconsOn = ramp(f, A(L, 'a03', -6), A(L, 'a03', 6));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,80" seed="cnt" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - iconsOn}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 8, color: T.muted, opacity: ramp(f, 6, 20)}}>DEATHS IN THE UNITED STATES · 2024</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 180, color: T.text, textShadow: '0 0 60px rgba(242,184,75,0.35)'}}><Counter f0={A(L, 'a01', 4)} f1={P(L, 'a01', 0.9)} to={3072666} fmt={commas} /></div>
        </div>
        <div style={{opacity: ramp(f, A(L, 'a02', 0), A(L, 'a02', 12))}}>
          <PulseRing x={760} y={760} r={110} period={309} label="10 s" color={T.gold} />
          <div style={{position: 'absolute', left: 920, top: 690}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.gold}}>≈ 8,400</div>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.text}}>EVERY DAY · ONE ABOUT EVERY 10 SECONDS</div>
          </div>
        </div>
        <Src at={A(L, 'a01', 10)} text="CDC NCHS, final 2024 data: 3,072,666 deaths" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: iconsOn}}>
        <Svg>
          {icons.map(([k], i) => { const at = P(L, 'a03', 0.22 + i * 0.18); const t = pop(f, at, 16); const cx = 330 + i * 420;
            return <g key={k} opacity={t} transform={`translate(${cx},${560 - (1 - t) * 30})`}>
              <circle r={150} fill="rgba(255,255,255,0.05)" stroke="rgba(242,184,75,0.4)" strokeWidth={3} />
              {k === 'carry' && <Hearse x={0} y={70} s={0.4} />}
              {k === 'care' && <g><path d="M 0 70 C -120 -10 -90 -90 -40 -90 C -15 -90 0 -70 0 -50 C 0 -70 15 -90 40 -90 C 90 -90 120 -10 0 70 Z" fill="#e9899a" stroke={INK} strokeWidth={7} /><path d="M -50 -60 q -30 10 -30 40" stroke="rgba(255,255,255,0.6)" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
              {k === 'rest' && <Headstone x={0} y={90} s={0.6} text="R.I.P." />}
              {k === 'bill' && <g><rect x={-60} y={-80} width={120} height={160} rx={6} fill={P5.paper} stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((r) => <rect key={r} x={-40} y={-50 + r * 30} width={80 - (r % 2) * 20} height={8} fill="#b0a898" />)}<text x={0} y={70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#9a2a3a">$</text></g>}
            </g>; })}
        </Svg>
        {icons.map(([k, label], i) => <Appear key={k} at={P(L, 'a03', 0.22 + i * 0.18) + 4}><div style={{position: 'absolute', left: 330 + i * 420 - 190, width: 380, top: 740, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 28, color: i === 3 ? T.gold : T.text}}>{label}</div></Appear>)}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- HOMES: 15,401 funeral homes → quiet front door
export const Homes: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = io(f, 0, A(L, 'a05', -8)); const door = ramp(f, A(L, 'a05', -8), A(L, 'a05', 8));
  const nDots = Math.round(ramp(f, A(L, 'a04', 0), P(L, 'a04', 0.55)) * 700);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: map}}>
        <FlatMap scale={1150} focus={[-97, 39]} at={[960, 560]} lights={0} landColor={['#1d2a40', '#141e30']}>
          {(proj) => <g>{Array.from({length: nDots}).map((_, i) => { const lon = -123 + random('hx' + i) * 52, lat = 27 + random('hy' + i) * 21; const inland = !(lon < -100 && lat < 31) && !(lon > -80 && lat > 45) && !(lon < -110 && lat > 46 && random('hz' + i) < 0.4);
            if (!inland) return null; const xy = proj([lon, lat]); const fam = random('hf' + i) < 0.75; return <circle key={i} cx={xy[0]} cy={xy[1]} r={3.4} fill={fam ? '#ffcf8a' : T.cyan} opacity={0.85} />; })}</g>}
        </FlatMap>
        <div style={{position: 'absolute', left: 110, top: 150}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 120, color: T.text}}><Counter f0={A(L, 'a04', 2)} f1={P(L, 'a04', 0.5)} to={15401} fmt={commas} /></div>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: '#ffcf8a'}}>FUNERAL HOMES IN AMERICA</div>
        </div>
        <Appear at={P(L, 'a04', 0.6)}><div style={{position: 'absolute', left: 110, top: 330, display: 'flex', gap: 30, fontFamily: F.head, fontWeight: 800, fontSize: 24, color: T.text}}>
          <span><span style={{color: '#ffcf8a'}}>●</span> ≈ 3 in 4 family / privately owned</span><span><span style={{color: T.cyan}}>●</span> corporate</span></div></Appear>
        <Src at={A(L, 'a04', 10)} text="NFDA, 2025 statistics (15,401 funeral homes) · dots illustrative" />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: door}}>
        <Depth ks={[[A(L, 'a05', -8), 960, 600, 1.0], [d, 960, 640, 1.55]]} dof={3} layers={[
          {depth: 0.05, node: <NightSky top="#1a2238" bot="#5a4a6a" stars={30} seed="hm" />},
          {depth: 0.4, node: <Svg><Skyline y={800} c="#2a2a40" lights={0.3} seed="hms" h={0.7} /></Svg>, blur: 2},
          {depth: 1, node: <><Svg><rect x={-200} y={860} width={2400} height={300} fill="#232230" /><FuneralHome x={960} y={870} s={0.9} lit={1} /></Svg><LightPool x={960} y={700} r={300} o={0.4} /></>},
          {depth: 1.7, node: <Svg><Lily x={180} y={1100} s={2.2} /><Lily x={1760} y={1100} s={2} /></Svg>},
        ]} />
        {['Soft lights.', 'Carpets.', 'Flowers.'].map((w, i) => <Appear key={w} at={P(L, 'a05', 0.15 + i * 0.12)} out={A(L, 'a06', -4)}><div style={{position: 'absolute', left: 120, top: 200 + i * 70, fontFamily: F.head, fontWeight: 900, fontSize: 50, color: T.text, textShadow: '0 3px 14px rgba(0,0,0,0.9)'}}>{w}</div></Appear>)}
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,6,12,0.85) 0%, rgba(4,6,12,0) 26%)', opacity: ramp(f, A(L, 'a06', 0), A(L, 'a06', 12))}} /><Statement text="one of the most stable industries in the economy" at={A(L, 'a06', 4)} y={70} size={52} w={1800} hi={['stable']} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- STABLE: recession-proof demand
export const Stable: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const bars: [string, number, string][] = [['New cars', 0.45, 'a07'], ['Vacations', 0.38, 'a07'], ['Weddings', 0.3, 'a07'], ['Deaths', 1, 'a08']];
  const drop = ramp(f, P(L, 'a07', 0.2), B(L, 'a07', 0));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,90" seed="stb" />
      <div style={{position: 'absolute', left: 110, top: 120, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: T.muted}}>IN A RECESSION <span style={{color: T.dim}}>· illustrative</span></div>
      <Svg>
        <line x1={240} y1={820} x2={1680} y2={820} stroke="rgba(255,255,255,0.25)" strokeWidth={3} />
        {bars.map(([label, k, id], i) => {
          const x = 330 + i * 360; const grow = ramp(f, 4 + i * 5, 30 + i * 5, easeOut); const isD = label === 'Deaths'; const h = 520 * grow * (isD ? 1 : 1 - (1 - k) * drop);
          const show = isD ? ramp(f, A(L, 'a08', -4), A(L, 'a08', 8)) : 1;
          return <g key={label} opacity={show}>
            <rect x={x - 90} y={820 - h} width={180} height={h} rx={10} fill={isD ? '#9a2a3a' : '#4a6a9a'} stroke={INK} strokeWidth={5} />
            <text x={x} y={870} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill={T.text}>{label}</text>
            {!isD && drop > 0.2 && <text x={x} y={790 - h} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={T.red} opacity={drop}>▼</text>}
            {isD && <text x={x} y={790 - h} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={T.text}>steady</text>}
          </g>;
        })}
      </Svg>
      <Statement text="Nobody can delay a death." at={A(L, 'a08', 2)} out={A(L, 'a09', -6)} y={160} size={64} hi={['death.']} hiColor="#e9899a" />
      <Appear at={A(L, 'a09', 0)}><div style={{position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.gold, textShadow: '0 0 40px rgba(242,184,75,0.4)'}}>“RECESSION-PROOF DEMAND”</div></Appear>
      <Appear at={P(L, 'a09', 0.55)}><div style={{position: 'absolute', left: 1400, top: 260, padding: '18px 26px', borderRadius: 14, background: 'rgba(8,14,26,0.85)', border: `2px solid ${T.green}`, fontFamily: F.mono, fontSize: 30, color: T.text}}>
        <div style={{color: T.green, fontWeight: 700}}>NYSE ▲</div><div>listed funeral</div><div>companies</div></div></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- FAMILY: Walter, Maria, Leo
export const Family: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const fam = ramp(f, A(L, 'a12', -6), A(L, 'a12', 10));
  const memory = io(f, P(L, 'a11', 0.3), P(L, 'a11', 0.65));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 760, 560, 1.18], [A(L, 'a12', -6), 760, 560, 1.12], [A(L, 'a12', 14), 960, 560, 1.0], [d, 960, 560, 1.04]]} dof={2.5} layers={[
        {depth: 0.05, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#9cc3de 0%,#f4dcb6 70%,#e8c99a 100%)'}} />},
        {depth: 0.35, node: <Svg><path d="M -100 760 Q 400 640 900 720 T 2000 700 L 2000 1100 L -100 1100 Z" fill="#9fbf80" /></Svg>, blur: 1.5},
        {depth: 0.7, node: <Svg><rect x={1180} y={420} width={560} height={420} fill="#e8d6b8" stroke={INK} strokeWidth={8} /><path d="M 1140 430 L 1460 250 L 1780 430 Z" fill="#a0564a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={1420} y={640} width={110} height={200} fill="#6a4a3a" stroke={INK} strokeWidth={7} /><rect x={1240} y={520} width={120} height={110} fill="#bcd6ea" stroke={INK} strokeWidth={7} /></Svg>},
        {depth: 1, node: <><Svg><rect x={-200} y={830} width={2400} height={300} fill="#7aa060" /><Tomato x={420} y={860} s={1.2} n={6} /><Tomato x={560} y={860} s={1.0} n={4} /></Svg>
          <Person x={760} y={880} s={0.46} look={WALTER} pose={fam > 0.5 ? 'wave' : 'hold'} mouth="smile" seed={1} prop={<g><circle cx={0} cy={0} r={34} fill="#d9493a" stroke={INK} strokeWidth={8} /></g>} />
          <div style={{opacity: fam}}>
            <Person x={1060} y={880} s={0.44} look={MARIA_SCRUBS} pose="hips" mouth="smile" seed={2} flip />
            <Person x={1300} y={880} s={0.4} look={LEO} pose="phone" mouth="smile" seed={3} flip />
          </div></>},
      ]} />
      <div style={{position: 'absolute', inset: 0, opacity: memory * 0.9}}>
        <div style={{position: 'absolute', left: 1080, top: 140, width: 700, height: 360, borderRadius: 24, overflow: 'hidden', border: '4px solid rgba(255,255,255,0.7)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', filter: 'sepia(0.5)'}}>
          <AbsoluteFill style={{background: 'linear-gradient(180deg,#b8d0e0,#e8dcc0)'}} />
          <svg width="700" height="360" style={{position: 'absolute'}}><Bus x={340 + Math.sin(f / 40) * 10} y={320} s={0.62} num="31" /></svg>
          <div style={{position: 'absolute', left: 20, bottom: 14, fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: '#2a2a33'}}>31 YEARS · CITY BUS</div>
        </div>
      </div>
      <NameTag x={760} y={360} at={A(L, 'a11', 4)} out={A(L, 'a12', -4)} name="Walter Hale" sub="78 · retired bus driver" color={T.gold} />
      <Appear at={P(L, 'a11', 0.82)} out={A(L, 'a12', -4)}><div style={{position: 'absolute', left: 300, top: 180, padding: '12px 20px', borderRadius: 12, background: 'rgba(255,255,255,0.85)', fontFamily: F.head, fontWeight: 800, fontSize: 26, color: INK}}>☎ calls Maria every Sunday</div></Appear>
      <NameTag x={1060} y={380} at={A(L, 'a12', 6)} name="Maria" sub="his daughter · nurse" color={T.teal} />
      <NameTag x={1300} y={420} at={P(L, 'a12', 0.55)} name="Leo" sub="16" color="#e8a060" />
      <Appear at={A(L, 'a13', 0)}><div style={{position: 'absolute', right: 70, top: 980, padding: '8px 18px', borderRadius: 10, background: 'rgba(8,14,26,0.75)', border: '1.5px solid rgba(255,255,255,0.3)', fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: T.text}}>FICTIONAL FAMILY · TYPICAL STORY</div></Appear>
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, cold5: Cold5, count: Count, homes: Homes, stable: Stable, family: Family};
