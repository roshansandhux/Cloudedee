// Finnomics documentary – episode 1 sample: "How Money Travels Around the World" (opening minute).
// Frames are anchored to the narration timing in documentaries/doc01-money-travels/audio/timing.json (30 fps).
// Facts on screen: Visa FY2025 Annual Report, BIS Triennial Survey 2025, Federal Reserve H.6 (Oct 2025). See research/sources.md.
import React from 'react';
import {AbsoluteFill, Audio, random, staticFile, useCurrentFrame} from 'remotion';
import {T, F, ramp, inOut, keys, easeOut, easeOutBack, Grain, Vignette, LightLeak, Motes, Kicker, RiseText, Counter, commas, Source, Illustrative, Wordmark, clamp01} from '../../doc/lib';
import {Globe, FlatMap, CITIES, arcProgress, Arc, LonLat} from '../../doc/Globe';
import {geoInterpolate, geoOrthographic} from 'd3-geo';
import {FinnSuit} from '../../doc/FinnSuit';
import {TerminalIcon, BankIcon, HubIcon, CafeIcon, Banknote, CardIcon, CoffeeCup} from '../../doc/icons';

export const DOC01_DUR = 1890;

// ---------------------------------------------------------------- S1a: café (wide)
export const Cafe: React.FC<{f: number}> = ({f}) => {
  const z = keys(f, [[0, 1.0], [118, 1.09]]); const px = keys(f, [[0, 0], [118, -40]]);
  const tap = ramp(f, 62, 96, easeOut);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z}) translateX(${px}px)`, transformOrigin: '62% 66%'}}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f140e" /><stop offset="1" stopColor="#3a2418" /></linearGradient>
            <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d9a6" /><stop offset="0.6" stopColor="#e9b77a" /><stop offset="1" stopColor="#c98d5c" /></linearGradient>
            <linearGradient id="cBeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(255,214,150,0.45)" /><stop offset="1" stopColor="rgba(255,214,150,0)" /></linearGradient>
            <linearGradient id="cWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a36" /><stop offset="1" stopColor="#5a3820" /></linearGradient>
            <linearGradient id="cFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1b13" /><stop offset="1" stopColor="#140d09" /></linearGradient>
            <linearGradient id="cChrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5d646e" /><stop offset="0.45" stopColor="#d7dde4" /><stop offset="1" stopColor="#4a5058" /></linearGradient>
            <radialGradient id="cLamp"><stop offset="0" stopColor="rgba(255,200,120,0.55)" /><stop offset="1" stopColor="rgba(255,200,120,0)" /></radialGradient>
            <filter id="cBlur"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="cBlur2"><feGaussianBlur stdDeviation="14" /></filter>
          </defs>
          <rect width="1920" height="1080" fill="url(#cWall)" />
          {/* window with morning street */}
          <rect x={70} y={110} width={560} height={600} fill="url(#cSky)" />
          <g filter="url(#cBlur)" opacity={0.75}>
            {[[90, 380, 120, 330], [230, 300, 90, 410], [340, 420, 140, 290], [500, 340, 110, 370]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#a8724c" />)}
            <rect x={70} y={640} width={560} height={70} fill="#8d6244" />
          </g>
          {[70, 257, 444, 630].map((x) => <rect key={x} x={x - 6} y={104} width={12} height={612} fill="#120c08" />)}
          <rect x={64} y={104} width={572} height={14} fill="#120c08" /><rect x={64} y={404} width={572} height={10} fill="#120c08" /><rect x={64} y={704} width={572} height={14} fill="#120c08" />
          <polygon points="630,120 630,700 1250,1080 900,1080" fill="url(#cBeam)" opacity={0.55} />
          {/* shelf with cups */}
          <rect x={700} y={330} width={520} height={14} rx={3} fill="#6b4529" />
          {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${740 + i * 70},300)`}><path d="M -22 -26 L 22 -26 L 18 26 L -18 26 Z" fill={i % 2 ? '#e9e1d4' : '#cfc3b0'} stroke="#2b2320" strokeWidth={3} /></g>)}
          <rect x={700} y={470} width={520} height={14} rx={3} fill="#6b4529" />
          {Array.from({length: 5}).map((_, i) => <rect key={i} x={730 + i * 96} y={404} width={60} height={66} rx={6} fill={['#7a4b2e', '#a56a3c', '#5d3a22', '#8f5b35', '#6e4428'][i]} stroke="#2b2320" strokeWidth={3} />)}
          {/* menu board */}
          <rect x={1300} y={130} width={500} height={330} rx={8} fill="#171a1c" stroke="#5a3d27" strokeWidth={12} />
          <text x={1550} y={196} textAnchor="middle" fill="#f1e6d2" fontFamily={F.head} fontWeight={900} fontSize={38} letterSpacing={10}>MENU</text>
          {[['ESPRESSO', '3.50'], ['FLAT WHITE', '4.75'], ['LATTE', '5.00'], ['COLD BREW', '4.50']].map(([a, b], i) => (
            <g key={a}><text x={1345} y={262 + i * 52} fill="#d9cdb8" fontFamily={F.body} fontWeight={600} fontSize={28} letterSpacing={2}>{a}</text>
              <text x={1755} y={262 + i * 52} textAnchor="end" fill={i === 2 ? '#f2b84b' : '#d9cdb8'} fontFamily={F.body} fontWeight={700} fontSize={28}>{b}</text></g>
          ))}
          {/* pendant lamps */}
          {[880, 1240, 1600].map((x) => (
            <g key={x}><line x1={x} y1={0} x2={x} y2={70} stroke="#0d0907" strokeWidth={4} />
              <circle cx={x} cy={150} r={230} fill="url(#cLamp)" opacity={0.6 + 0.04 * Math.sin(f / 7 + x)} />
              <path d={`M ${x - 44} 112 Q ${x} 58 ${x + 44} 112 Z`} fill="#1b1410" stroke="#0d0907" strokeWidth={4} />
              <ellipse cx={x} cy={113} rx={26} ry={7} fill="#ffe2a8" /></g>
          ))}
          {/* espresso machine */}
          <g transform="translate(1280,560)">
            <rect x={0} y={0} width={360} height={200} rx={16} fill="url(#cChrome)" stroke="#2b2b2b" strokeWidth={5} />
            <rect x={20} y={20} width={320} height={50} rx={8} fill="#2a2d31" />
            {[70, 180, 290].map((x) => <g key={x}><rect x={x - 16} y={70} width={32} height={60} fill="#3a3e44" /><rect x={x - 36} y={130} width={72} height={14} rx={4} fill="#1f2226" /></g>)}
            <circle cx={180} cy={44} r={14} fill="#f2b84b" opacity={0.8} />
          </g>
          {/* counter */}
          <rect x={0} y={760} width={1920} height={34} fill="url(#cWood)" />
          <rect x={0} y={794} width={1920} height={286} fill="url(#cFront)" />
          {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 82} y={800} width={3} height={280} fill="rgba(255,255,255,0.04)" />)}
          {/* terminal + cup on counter */}
          <g transform="translate(1040,708) scale(0.42)"><TerminalIcon glow={tap} screen={<>
            <text x={0} y={-60} textAnchor="middle" fill={T.teal} fontFamily={F.mono} fontSize={22}>$5.00</text>
            <text x={0} y={-30} textAnchor="middle" fill="#9fe7dc" fontFamily={F.mono} fontSize={14}>TAP CARD</text></>} /></g>
          <g transform="translate(1190,712) scale(0.62)"><CoffeeCup /></g>
          {[0, 1, 2].map((i) => {
            const t = ((f + i * 22) % 66) / 66; return <path key={i} d={`M ${1180 + i * 10} ${650 - t * 90} q 12 -20 0 -40 q -12 -20 0 -40`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={4} opacity={Math.sin(t * Math.PI)} filter="url(#cBlur)" />;
          })}
        </svg>
        <FinnSuit x={760} y={1140} s={0.66} pose="tap" tapReach={tap} mouth="flat" look={0.6} />
        <Motes n={34} seed="cafe" color="255,226,170" speed={0.18} opacity={0.55} />
      </div>
      {/* foreground bokeh */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, transform: `translateX(${keys(f, [[0, 0], [118, -90]])}px)`}}>
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={120 + i * 300 + random('bk' + i) * 120} cy={980 + random('bky' + i) * 80} r={60 + random('bkr' + i) * 60} fill={`rgba(255,${180 + i * 8},120,0.12)`} filter="url(#cBlur2)" />)}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S1b: macro tap
const Macro: React.FC<{f: number}> = ({f}) => {
  const cardIn = ramp(f, 116, 146, easeOut); const approved = f >= 174; const proc = f >= 150 && !approved;
  const dive = ramp(f, 198, 232, (x) => x * x * x); const sc = 2.7 + dive * 9;
  const elapsed = Math.min(1.9, Math.max(0, (f - 146) / 28 * 1.9));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#1a110b'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs><filter id="mB"><feGaussianBlur stdDeviation="28" /></filter><filter id="mG"><feGaussianBlur stdDeviation="10" /></filter></defs>
        {Array.from({length: 12}).map((_, i) => <circle key={i} cx={random('mx' + i) * 1920} cy={random('my' + i) * 1080} r={50 + random('mr' + i) * 120} fill={`rgba(255,${170 + random('mc' + i) * 60},110,${0.12 + random('mo' + i) * 0.16})`} filter="url(#mB)" />)}
        <rect x={0} y={760} width={1920} height={320} fill="#2b1a10" opacity={0.85} />
        <g transform={`translate(${1180 - dive * 260},${560 + dive * 200}) scale(${sc})`}>
          <TerminalIcon glow={1} screen={<g>
            {!proc && !approved && <><text x={0} y={-58} textAnchor="middle" fill={T.teal} fontFamily={F.mono} fontWeight={500} fontSize={20}>$5.00</text><text x={0} y={-30} textAnchor="middle" fill="#9fe7dc" fontFamily={F.mono} fontSize={11}>TAP CARD</text></>}
            {proc && <><circle cx={0} cy={-58} r={13} fill="none" stroke="rgba(56,209,194,0.25)" strokeWidth={3} /><path d={`M 0 -71 A 13 13 0 0 1 ${13 * Math.sin((f - 150) / 3)} ${-58 - 13 * Math.cos((f - 150) / 3)}`} fill="none" stroke={T.teal} strokeWidth={3} strokeLinecap="round" /><text x={0} y={-28} textAnchor="middle" fill="#9fe7dc" fontFamily={F.mono} fontSize={10}>PROCESSING</text></>}
            {approved && <><circle cx={0} cy={-60} r={15 * easeOutBack(ramp(f, 174, 184))} fill={T.green} /><path d="M -7 -60 L -2 -54 L 8 -66" fill="none" stroke="#06210f" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={ramp(f, 178, 184)} /><text x={0} y={-28} textAnchor="middle" fill={T.green} fontFamily={F.mono} fontWeight={500} fontSize={11}>APPROVED</text></>}
          </g>} />
        </g>
        {approved && <circle cx={1180 - dive * 260} cy={420 + dive * 200} r={170 * (1 + ramp(f, 174, 196))} fill="none" stroke={T.green} strokeWidth={4} opacity={1 - ramp(f, 174, 196)} />}
        {/* contactless waves */}
        {f > 138 && f < 176 && [0, 1, 2].map((i) => { const t = ((f - 138 + i * 6) % 18) / 18; return <path key={i} d={`M ${920 + t * 60} ${400 - 50 - t * 40} Q ${960 + t * 90} ${400} ${920 + t * 60} ${400 + 50 + t * 40}`} fill="none" stroke={T.cyan} strokeWidth={6} opacity={(1 - t) * 0.9} filter="url(#mG)" />; })}
        {/* card in hand */}
        <g transform={`translate(${-300 + cardIn * 1020 - dive * 600},${470 - cardIn * 40}) rotate(${-18 + cardIn * 10})`} opacity={1 - dive}>
          <circle cx={-140} cy={60} r={92} fill="#f8c398" stroke="#141414" strokeWidth={8} />
          <rect x={-560} y={20} width={420} height={120} rx={60} fill="#1d1d21" stroke="#141414" strokeWidth={8} />
          <CardIcon w={400} />
          <circle cx={-118} cy={92} r={46} fill="#f8c398" stroke="#141414" strokeWidth={8} />
        </g>
      </svg>
      {/* elapsed chip */}
      <div style={{position: 'absolute', left: 120, top: 150, opacity: inOut(f, 140, 210, 10) * (1 - dive), fontFamily: F.mono, color: T.text}}>
        <div style={{fontSize: 20, letterSpacing: 4, color: T.muted}}>ELAPSED</div>
        <div style={{fontSize: 84, fontWeight: 500}}>{elapsed.toFixed(1)}<span style={{fontSize: 40, color: T.muted}}> s</span></div>
      </div>
      <AbsoluteFill style={{background: T.cyan, opacity: ramp(f, 218, 232) * 0.9, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S2: the hidden network
const NODES = [{x: 360, label: 'THE CAFÉ', sub: 'Card terminal', at: 296}, {x: 960, label: 'CARD NETWORK', sub: 'Routes the message', at: 322}, {x: 1560, label: 'YOUR BANK', sub: 'Issued your card', at: 352}];
const bez = (t: number, a: number[], c: number[], b: number[]) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
const Network: React.FC<{f: number}> = ({f}) => {
  const Y = 440; const dim = 1 - 0.72 * ramp(f, 430, 456); const pan = keys(f, [[219, -60], [400, 40], [545, 40]]);
  // forward path café→network→bank (two arcs), return path (one long low arc)
  const fwd = ramp(f, 300, 372, (x) => x); const back = ramp(f, 376, 400, (x) => x);
  const seg = (t: number) => t < 0.5 ? bez(t * 2, [360, Y], [660, Y - 210], [960, Y]) : bez(t * 2 - 1, [960, Y], [1260, Y - 210], [1560, Y]);
  const ret = (t: number) => bez(t, [1560, Y + 40], [960, Y + 330], [360, Y + 40]);
  const pk = f < 376 ? seg(fwd) : ret(back); const showPk = f >= 300 && f <= 404;
  const elapsed = Math.min(1.9, Math.max(0, (f - 290) / 112 * 1.9));
  const trail = (fn: (t: number) => number[], t1: number) => 'M ' + Array.from({length: 40}).map((_, i) => fn(t1 * i / 39).map((v) => v.toFixed(1)).join(',')).join(' L ');
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 50% 45%, #0c1a30, ${T.bg})`, overflow: 'hidden'}}>
      {/* perspective grid floor */}
      <div style={{position: 'absolute', left: -600, right: -600, top: 640, height: 900, transform: 'perspective(700px) rotateX(62deg)', transformOrigin: 'top',
        backgroundImage: 'linear-gradient(rgba(111,214,255,0.12) 2px, transparent 2px), linear-gradient(90deg, rgba(111,214,255,0.12) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${(f * 2) % 90}px`, opacity: 0.7}} />
      <Motes n={50} seed="net" color="111,214,255" speed={0.3} size={2.4} opacity={0.5} />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${-pan}px)`, opacity: dim}}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs><filter id="nG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" /></filter></defs>
          {/* static links */}
          <path d={`M 360 ${Y} Q 660 ${Y - 210} 960 ${Y} Q 1260 ${Y - 210} 1560 ${Y}`} fill="none" stroke="rgba(111,214,255,0.18)" strokeWidth={3} strokeDasharray="4 10" opacity={ramp(f, 300, 330)} />
          <path d={`M 1560 ${Y + 40} Q 960 ${Y + 330} 360 ${Y + 40}`} fill="none" stroke="rgba(69,217,138,0.18)" strokeWidth={3} strokeDasharray="4 10" opacity={ramp(f, 370, 390)} />
          {f >= 300 && <path d={trail(seg, fwd)} fill="none" stroke={T.cyan} strokeWidth={4} opacity={0.85} />}
          {f >= 376 && <path d={trail(ret, back)} fill="none" stroke={T.green} strokeWidth={4} opacity={0.85} />}
          {showPk && <><circle cx={pk[0]} cy={pk[1]} r={22} fill={f < 376 ? T.cyan : T.green} filter="url(#nG)" /><circle cx={pk[0]} cy={pk[1]} r={8} fill="#fff" /></>}
          {NODES.map((n, i) => {
            const a = easeOutBack(ramp(f, n.at - 8, n.at + 10)); const hot = (i === 0 && f > 296 && f < 330) || (i === 1 && fwd > 0.45 && fwd < 0.62) || (i === 2 && f > 366 && f < 390);
            return (
              <g key={i} transform={`translate(${n.x},${Y}) scale(${a})`} opacity={clamp01(a)}>
                <circle r={118} fill="rgba(14,26,45,0.85)" stroke={hot ? T.gold : 'rgba(111,214,255,0.45)'} strokeWidth={hot ? 5 : 3} />
                {hot && <circle r={130} fill="none" stroke={T.gold} strokeWidth={10} opacity={0.35} filter="url(#nG)" />}
                <g transform="scale(0.78)">{i === 0 ? <CafeIcon /> : i === 1 ? <HubIcon rot={f * 2} /> : <BankIcon color={T.text} />}</g>
                <text y={178} textAnchor="middle" fill={T.text} fontFamily={F.head} fontWeight={800} fontSize={28} letterSpacing={4}>{n.label}</text>
                <text y={214} textAnchor="middle" fill={T.muted} fontFamily={F.body} fontWeight={500} fontSize={22}>{n.sub}</text>
              </g>
            );
          })}
        </svg>
        {showPk && <div style={{position: 'absolute', left: pk[0] + 24, top: pk[1] - 58, fontFamily: F.mono, fontSize: 18, letterSpacing: 2, color: '#06121f', background: f < 376 ? T.cyan : T.green, padding: '4px 10px', borderRadius: 6}}>{f < 376 ? 'REQUEST · $5.00' : 'APPROVED'}</div>}
      </div>
      {/* timer */}
      <div style={{position: 'absolute', right: 110, top: 120, textAlign: 'right', fontFamily: F.mono, color: T.text, opacity: inOut(f, 282, 450, 12)}}>
        <div style={{fontSize: 18, letterSpacing: 4, color: T.muted}}>ELAPSED · SHOWN IN SLOW MOTION</div>
        <div style={{fontSize: 72, fontWeight: 500}}>{elapsed.toFixed(2)}<span style={{fontSize: 34, color: T.muted}}> s</span></div>
      </div>
      <Kicker text="Authorization" x={110} y={128} o={inOut(f, 240, 450, 12)} color={T.cyan} />
      {/* the $5 that did not move */}
      <div style={{position: 'absolute', inset: 0, opacity: ramp(f, 440, 470)}}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs><radialGradient id="vG"><stop offset="0" stopColor="rgba(127,191,122,0.35)" /><stop offset="1" stopColor="rgba(127,191,122,0)" /></radialGradient></defs>
          <circle cx={1180} cy={500} r={360} fill="url(#vG)" />
          <rect x={900} y={300} width={560} height={400} rx={26} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.25)" strokeWidth={3} />
          <text x={1180} y={350} textAnchor="middle" fill={T.muted} fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={6}>YOUR ACCOUNT</text>
          <g transform={`translate(1180,${510 + Math.sin(f / 18) * 6}) rotate(-3)`}><Banknote w={380} h={170} label="$5" /></g>
        </svg>
        <div style={{position: 'absolute', left: 900, width: 560, top: 728, textAlign: 'center', fontFamily: F.mono, fontSize: 38, color: T.text, opacity: ramp(f, 500, 516)}}>
          MONEY MOVED: <span style={{color: T.red, fontWeight: 500}}>$0.00</span>
        </div>
        <FinnSuit x={keys(f, [[440, 230], [470, 330]])} y={1110} s={0.58} pose="cup" brow={f > 495 ? 'raise' : 'flat'} mouth={f > 505 ? 'o' : 'flat'} look={0.8} seed={30} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S3: authorization, clearing & settlement
const Row: React.FC<{k: string; v: string; o: number}> = ({k, v, o}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', opacity: o, transform: `translateY(${(1 - o) * 12}px)`, fontFamily: F.body, fontSize: 28, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
    <span style={{color: T.muted}}>{k}</span><span style={{color: T.text, fontWeight: 600}}>{v}</span>
  </div>
);
const Check: React.FC<{t: string; o: number}> = ({t, o}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: o, transform: `translateX(${(1 - o) * 20}px)`, fontFamily: F.body, fontSize: 28, color: T.text, padding: '9px 0'}}>
    <span style={{width: 36, height: 36, borderRadius: 18, background: T.green, color: '#062010', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22, transform: `scale(${easeOutBack(o)})`}}>✓</span>{t}
  </div>
);
const Auth: React.FC<{f: number}> = ({f}) => {
  const cardX = keys(f, [[556, -700], [586, 0], [672, 0], [700, -330]]); const bankO = ramp(f, 672, 692);
  const out1 = 1 - ramp(f, 776, 792); const stamp = ramp(f, 738, 748, easeOutBack);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 80% at 50% 40%, #0d1a2e, ${T.bg})`, overflow: 'hidden'}}>
      <Motes n={30} seed="auth" color="111,214,255" speed={0.2} size={2} opacity={0.35} />
      <div style={{position: 'absolute', inset: 0, opacity: out1}}>
        <Kicker text="Step 1 · Authorization" x={110} y={110} o={ramp(f, 556, 572)} color={T.cyan} />
        {/* request card */}
        <div style={{position: 'absolute', left: 960 - 360 + cardX, top: 250, width: 720, padding: '34px 44px', borderRadius: 26, background: 'linear-gradient(180deg, rgba(30,48,78,0.92), rgba(14,24,42,0.92))', border: '2px solid rgba(111,214,255,0.4)', boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(111,214,255,0.12)'}}>
          <div style={{fontFamily: F.mono, fontSize: 20, letterSpacing: 4, color: T.cyan, marginBottom: 10}}>MESSAGE · AUTHORIZATION REQUEST</div>
          <Row k="Amount" v="$5.00" o={ramp(f, 590, 602)} /><Row k="Merchant" v="Corner Café" o={ramp(f, 596, 608)} /><Row k="Card" v="•••• 4021" o={ramp(f, 602, 614)} />
          <div style={{marginTop: 26, fontFamily: F.head, fontWeight: 800, fontSize: 50, color: T.text, opacity: ramp(f, 626, 640), transform: `translateY(${(1 - ramp(f, 626, 640, easeOut)) * 16}px)`}}>
            Can this person pay<span style={{color: T.gold}}>?</span>
          </div>
        </div>
        {/* bank checks */}
        <div style={{position: 'absolute', left: 1040, top: 250, width: 720, padding: '34px 44px', borderRadius: 26, opacity: bankO, transform: `translateX(${(1 - bankO) * 80}px)`, background: 'linear-gradient(180deg, rgba(22,44,38,0.92), rgba(10,24,22,0.92))', border: `2px solid rgba(69,217,138,0.45)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14}}>
            <svg width="60" height="60" viewBox="-110 -110 220 220"><BankIcon color={T.green} /></svg>
            <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: T.green}}>YOUR BANK CHECKS</div>
          </div>
          <Check t="The card is real and active" o={ramp(f, 684, 694)} /><Check t="Enough money is available" o={ramp(f, 694, 704)} /><Check t="It looks like normal spending" o={ramp(f, 704, 714)} />
          <div style={{marginTop: 22, display: 'inline-block', fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#062010', background: T.green, padding: '10px 26px', borderRadius: 12, transform: `scale(${easeOutBack(ramp(f, 710, 722))})`}}>YES</div>
        </div>
        {/* stamp */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: clamp01(stamp * 1.4)}}>
          <div style={{display: 'inline-block', transform: `scale(${2.2 - 1.2 * stamp}) rotate(-2deg)`, fontFamily: F.head, fontWeight: 900, fontSize: 92, letterSpacing: 10, color: T.text, borderTop: `4px solid ${T.gold}`, borderBottom: `4px solid ${T.gold}`, padding: '4px 30px'}}>AUTHORIZATION</div>
          <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 30, color: T.muted, marginTop: 14, opacity: ramp(f, 750, 764)}}>Permission to pay. <span style={{color: T.gold}}>Not the payment itself.</span></div>
        </div>
      </div>
      <Settle f={f} />
    </AbsoluteFill>
  );
};
const Settle: React.FC<{f: number}> = ({f}) => {
  const o = ramp(f, 784, 800); if (o <= 0) return null;
  const sun = ramp(f, 792, 822); const add = ramp(f, 836, 880, (x) => x); const net = ramp(f, 888, 908, easeOut);
  const L = 520, R = 1400, Y = 560;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Kicker text="Step 2 · Clearing & settlement" x={110} y={110} o={o} color={T.gold} />
      {/* day → night strip */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs><filter id="sG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
        <path d="M 760 250 Q 960 120 1160 250" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={2} strokeDasharray="3 8" />
        {(() => { const t = sun; const x = 760 + 400 * t; const y = 250 - 4 * 130 * t * (1 - t); const moon = t > 0.5;
          return <g><circle cx={x} cy={y} r={20} fill={moon ? '#cfd8ea' : T.gold} filter="url(#sG)" /><circle cx={x} cy={y} r={14} fill={moon ? '#e8eef8' : '#ffe1a0'} /></g>; })()}
        <text x={960} y={300} textAnchor="middle" fill={T.muted} fontFamily={F.head} fontWeight={800} fontSize={22} letterSpacing={6} opacity={ramp(f, 800, 814)}>LATER</text>
        {/* payment streams both ways */}
        {Array.from({length: 60}).map((_, i) => {
          const dir = i % 2 === 0; const ph = ((f - 830) * (0.018 + random('sp' + i) * 0.012) + random('ph' + i)) % 1; if (f < 830 || f > 900) return null;
          const t = dir ? ph : 1 - ph; const x = L + 120 + (R - L - 240) * t; const y = Y + (dir ? -58 : 58) + Math.sin(t * Math.PI * 2 + i) * 14;
          return <circle key={i} cx={x} cy={y} r={4} fill={dir ? T.gold : T.cyan} opacity={(1 - net) * 0.9 * Math.sin(Math.PI * Math.min(1, t * 1.02))} />;
        })}
        {/* the single net transfer */}
        {net > 0 && <g opacity={net}>
          <line x1={L + 130} y1={Y} x2={L + 130 + (R - L - 280) * net} y2={Y} stroke={T.gold} strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${L + 130 + (R - L - 280) * net + 34} ${Y} l -40 -26 l 0 52 z`} fill={T.gold} />
          <line x1={L + 130} y1={Y} x2={L + 130 + (R - L - 280) * net} y2={Y} stroke={T.gold} strokeWidth={34} opacity={0.25} filter="url(#sG)" />
        </g>}
        {[L, R].map((x, i) => (
          <g key={i} transform={`translate(${x},${Y})`}>
            <circle r={110} fill="rgba(14,26,45,0.9)" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
            <g transform="scale(0.7)"><BankIcon /></g>
            <text y={160} textAnchor="middle" fill={T.text} fontFamily={F.head} fontWeight={800} fontSize={26} letterSpacing={4}>{i === 0 ? 'YOUR BANK' : "THE CAFÉ'S BANK"}</text>
          </g>
        ))}
      </svg>
      {/* tallies */}
      <div style={{position: 'absolute', left: 660, width: 600, top: 400, textAlign: 'center', fontFamily: F.mono, fontSize: 30, color: T.gold, opacity: ramp(f, 836, 846) * (1 - net)}}>
        → <Counter f0={836} f1={884} to={48210} fmt={(v) => '$' + commas(v)} /> owed
      </div>
      <div style={{position: 'absolute', left: 660, width: 600, top: 680, textAlign: 'center', fontFamily: F.mono, fontSize: 30, color: T.cyan, opacity: ramp(f, 840, 850) * (1 - net)}}>
        <Counter f0={840} f1={884} to={45760} fmt={(v) => '$' + commas(v)} /> owed ←
      </div>
      <div style={{position: 'absolute', left: 660, width: 600, top: 470, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text, opacity: net}}>$2,450</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 830, display: 'flex', justifyContent: 'center', gap: 70, fontFamily: F.body, fontSize: 30}}>
        <div style={{opacity: ramp(f, 836, 850)}}><b style={{fontFamily: F.head, color: T.text, letterSpacing: 3}}>CLEARING</b> <span style={{color: T.muted}}>— add it all up</span></div>
        <div style={{opacity: ramp(f, 888, 902)}}><b style={{fontFamily: F.head, color: T.gold, letterSpacing: 3}}>SETTLEMENT</b> <span style={{color: T.muted}}>— pay only the difference</span></div>
      </div>
      <Illustrative o={ramp(f, 840, 856)} text="Illustrative numbers · real networks settle many banks at once" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S4a: multiply → globe of transactions
const NAMES = Object.keys(CITIES);
const randArcs = (f: number, a: number, b: number, n: number, seed: string): Arc[] => Array.from({length: n}).map((_, i) => {
  const s = a + random(seed + 's' + i) * (b - a - 40); const d = 30 + random(seed + 'd' + i) * 30;
  const A = CITIES[NAMES[Math.floor(random(seed + 'a' + i) * NAMES.length)]]; let B = CITIES[NAMES[Math.floor(random(seed + 'b' + i) * NAMES.length)]]; if (A === B) B = CITIES['London'];
  const [p0, p1] = arcProgress(f, s, s + d, 0.5);
  return {from: A, to: B, p0, p1, color: random(seed + 'c' + i) > 0.7 ? T.cyan : T.gold, width: 1.8};
});
const Multiply: React.FC<{f: number}> = ({f}) => {
  const lv = f < 962 ? 0 : f < 976 ? 1 : f < 990 ? 2 : 3; const grids = [1, 5, 15, 45]; const g = grids[lv];
  const zoom = keys(f, [[944, 1], [962, 1], [976, 0.3], [990, 0.11], [1010, 0.05]]);
  const gridO = 1 - ramp(f, 996, 1018); const globeO = ramp(f, 998, 1024);
  const lon = keys(f, [[995, -110], [1185, -15]], (x) => x); const r = keys(f, [[995, 500], [1060, 400]]);
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: gridO}}>
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(960,540) scale(${zoom})`}>
            {Array.from({length: g * g}).map((_, i) => {
              const cx = (i % g - (g - 1) / 2) * 260, cy = (Math.floor(i / g) - (g - 1) / 2) * 260; const pop = lv === 0 ? 1 : easeOutBack(ramp(f, [962, 962, 976, 990][lv] + random('pp' + i) * 6, [962, 962, 976, 990][lv] + 10 + random('pp' + i) * 6));
              return lv < 3 ? <g key={i} transform={`translate(${cx},${cy}) scale(${(i === Math.floor(g * g / 2) ? 1 : pop) * 1.2})`}><CoffeeCup /></g>
                : <circle key={i} cx={cx} cy={cy} r={70} fill={T.gold} opacity={0.85 * pop} />;
            })}
          </g>
        </svg>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: globeO}}>
        <Globe lon={lon} lat={22} r={r} cx={1420} cy={560} lights={1.1} arcs={randArcs(f, 1000, 1185, 46, 'tx')} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 300, opacity: ramp(f, 1020, 1036) * (1 - ramp(f, 1176, 1186))}}>
        <Kicker text="One card network · One year" x={0} y={0} />
        <div style={{position: 'absolute', top: 60, fontFamily: F.head, fontWeight: 900, fontSize: 92, color: T.gold, letterSpacing: -2, whiteSpace: 'nowrap', textShadow: '0 0 40px rgba(242,184,75,0.35)'}}>
          <Counter f0={1050} f1={1136} to={257.5e9} fmt={(v) => commas(Math.floor(v / 1e8) * 1e8)} />
        </div>
        <div style={{position: 'absolute', top: 196, width: 760, fontFamily: F.body, fontWeight: 600, fontSize: 32, color: T.text, opacity: ramp(f, 1136, 1150)}}>transactions processed on Visa's network</div>
        <div style={{position: 'absolute', top: 244, width: 760, fontFamily: F.body, fontWeight: 500, fontSize: 26, color: T.muted, opacity: ramp(f, 1146, 1160)}}>≈ 8,000 every second, on average · fiscal year 2025</div>
      </div>
      <Source text="Visa Inc., Fiscal 2025 Annual Report (year ended Sept 30, 2025)" o={ramp(f, 1100, 1116) * (1 - ramp(f, 1176, 1186))} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S4b: currency markets map
const HUBS = ['London', 'New York', 'Singapore', 'Hong Kong', 'Tokyo'];
const FX_ROUTES: [string, string, string][] = [['New York', 'London', '$'], ['London', 'Singapore', '£'], ['Tokyo', 'New York', '¥'], ['London', 'Hong Kong', '€'], ['Singapore', 'Tokyo', '$'], ['Hong Kong', 'New York', '€'], ['London', 'New York', '¥'], ['Tokyo', 'London', '$']];
const FxMap: React.FC<{f: number}> = ({f}) => {
  const z = keys(f, [[1178, 1.0], [1340, 1.07]], (x) => x);
  const arcs: Arc[] = FX_ROUTES.flatMap(([a, b, sym], i) => [0, 1].map((k) => {
    const s = 1196 + i * 9 + k * 70; const [p0, p1] = arcProgress(f, s, s + 46, 0.45);
    return {from: CITIES[a], to: CITIES[b], p0, p1, color: i % 3 === 0 ? T.cyan : T.gold, width: 2.4, label: sym, lift: 0.22} as Arc;
  }));
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 60%'}}>
        <FlatMap scale={292} tx={960} ty={700} arcs={arcs} hubs={HUBS.map((h, i) => ({name: h, o: ramp(f, 1190 + i * 5, 1204 + i * 5), dx: h === 'Hong Kong' ? -150 : 16, dy: h === 'Hong Kong' ? 30 : -18}))} lights={0.5} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}>
        <Kicker text="Global currency markets" x={960} y={0} align="center" o={ramp(f, 1186, 1200)} />
        <div style={{position: 'absolute', top: 46, left: 0, right: 0, fontFamily: F.head, fontWeight: 900, fontSize: 116, color: T.text, letterSpacing: -2, opacity: ramp(f, 1210, 1222), textShadow: '0 10px 40px rgba(0,0,0,0.7)'}}>
          $<Counter f0={1212} f1={1246} to={9.6} fmt={(v) => v.toFixed(1)} /> <span style={{color: T.gold}}>TRILLION</span>
        </div>
        <div style={{position: 'absolute', top: 186, left: 0, right: 0, fontFamily: F.body, fontWeight: 600, fontSize: 32, color: T.text, opacity: ramp(f, 1252, 1266)}}>traded every day · daily average, April 2025</div>
      </div>
      <Source text="BIS Triennial Central Bank Survey of FX turnover, April 2025 (published Sept 2025)" o={ramp(f, 1230, 1246)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S5: cash vs digital
const Cash: React.FC<{f: number}> = ({f}) => {
  const flip = (i: number) => ramp(f, 1390 + i * 3, 1402 + i * 3); // tiles 1..8 flip to digital
  const barO = ramp(f, 1420, 1436); const b1 = ramp(f, 1426, 1462); const b2 = ramp(f, 1450, 1476);
  const BW = 760; const w2 = BW * 2416.9 / 22298.1;
  const dive = ramp(f, 1538, 1572, (x) => x * x); const dbO = ramp(f, 1548, 1572);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 80% at 40% 50%, #0d1828, ${T.bg})`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + dive * 2.6})`, transformOrigin: '34% 52%', opacity: 1 - dbO}}>
        <Kicker text="United States · All the money" x={110} y={110} o={ramp(f, 1338, 1352)} />
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          <defs><linearGradient id="dTile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#173a66" /><stop offset="1" stopColor="#0b1b33" /></linearGradient></defs>
          {Array.from({length: 9}).map((_, i) => {
            const cx = 380 + (i % 3) * 230, cy = 400 + Math.floor(i / 3) * 150; const pop = easeOutBack(ramp(f, 1340 + i * 2, 1354 + i * 2));
            const fl = i === 0 ? 0 : flip(i); const sx = Math.abs(Math.cos(fl * Math.PI)); const digital = fl > 0.5;
            return (
              <g key={i} transform={`translate(${cx},${cy}) scale(${pop * sx},${pop})`}>
                {!digital ? <Banknote w={200} h={110} label="$" /> : <>
                  <rect x={-100} y={-55} width={200} height={110} rx={10} fill="url(#dTile)" stroke={T.cyan} strokeWidth={2.5} />
                  <text x={0} y={10} textAnchor="middle" fill={T.cyan} fontFamily={F.mono} fontSize={24} opacity={0.9}>{['01101', '10010', '00111', '11010', '01001', '10110', '01110', '11001'][i - 1]}</text>
                </>}
              </g>
            );
          })}
          {f > 1486 && <rect x={380 - 112} y={400 - 66} width={224} height={132} rx={14} fill="none" stroke={T.gold} strokeWidth={4} opacity={ramp(f, 1488, 1498)} />}
        </svg>
        <div style={{position: 'absolute', left: 230, top: 800, width: 760, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.text, opacity: ramp(f, 1488, 1502)}}>
          About <span style={{color: T.cash}}>1 dollar in 9</span> is cash
        </div>
        {/* bars */}
        <div style={{position: 'absolute', left: 1020, top: 330, width: 800, opacity: barO, fontFamily: F.body}}>
          <div style={{fontSize: 26, color: T.muted, fontWeight: 600, marginBottom: 12}}>All money in the US (M2)</div>
          <div style={{height: 64, width: BW * b1, borderRadius: 8, background: 'linear-gradient(90deg, #1f5fa8, #3aa0e8)', boxShadow: '0 0 40px rgba(58,160,232,0.3)'}} />
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, marginTop: 10}}>$<Counter f0={1426} f1={1462} to={22.3} fmt={(v) => v.toFixed(1)} /> trillion</div>
          <div style={{fontSize: 26, color: T.muted, fontWeight: 600, margin: '44px 0 12px'}}>Physical cash: notes & coins</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{height: 64, width: w2 * b2, borderRadius: 8, background: 'linear-gradient(90deg, #4f8f4a, #8fcf86)'}} />
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.cash, opacity: ramp(f, 1470, 1480)}}>$<Counter f0={1450} f1={1476} to={2.4} fmt={(v) => v.toFixed(1)} /> trillion <span style={{fontSize: 30, color: T.muted}}>≈ 11%</span></div>
          </div>
        </div>
        <Source text="Federal Reserve H.6 Money Stock Measures, October 2025 (M2 seasonally adjusted; currency in circulation)" o={ramp(f, 1440, 1456)} />
      </div>
      <Database f={f} o={dbO} />
    </AbsoluteFill>
  );
};
const ROWS = Array.from({length: 46}).map((_, i) => {
  const acct = `${String(1000 + Math.floor(random('ac' + i) * 8999))}-${String(1000 + Math.floor(random('ad' + i) * 8999))}`;
  const amt = (random('am' + i) > 0.5 ? '+' : '−') + (random('av' + i) * 900 + 1).toFixed(2).padStart(7, ' ');
  const t = `08:${String(10 + Math.floor(random('tm' + i) * 49)).padStart(2, '0')}:${String(Math.floor(random('ts' + i) * 59)).padStart(2, '0')}.${String(Math.floor(random('tq' + i) * 999)).padStart(3, '0')}`;
  return {acct, amt, t, hi: i === 23};
});
const Database: React.FC<{f: number; o: number}> = ({f, o}) => {
  if (o <= 0) return null; const scroll = (f - 1548) * 3.2;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 160, right: 160, top: -200, height: 1700, transform: 'perspective(900px) rotateX(48deg)', transformOrigin: '50% 30%'}}>
        <div style={{transform: `translateY(${-scroll}px)`}}>
          {ROWS.map((r, i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontSize: 34, padding: '14px 30px', color: r.hi ? '#06121f' : 'rgba(150,200,255,0.75)', background: r.hi ? T.gold : i % 2 ? 'rgba(111,214,255,0.04)' : 'transparent', borderBottom: '1px solid rgba(111,214,255,0.08)'}}>
              <span>ACCT {r.acct}</span><span>{r.hi ? '−   5.00' : r.amt}</span><span>{r.hi ? 'CORNER CAFÉ' : 'TRANSFER'}</span><span>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${T.bg} 0%, rgba(5,8,15,0) 30%, rgba(5,8,15,0) 70%, ${T.bg} 100%)`}} />
      <RiseText text="The rest: numbers in databases." f0={1564} x={960} y={470} size={74} align="center" width={1700} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- S6: the mystery + title
const Mystery: React.FC<{f: number}> = ({f}) => {
  const lon = keys(f, [[1620, -52], [1812, -34]], (x) => x); const pull = ramp(f, 1806, 1850);
  const [p0, p1] = [0, keys(f, [[1748, 0], [1790, 0.56]], easeOut)];
  const q1 = inOut(f, 1688, 1748, 10); const q2 = ramp(f, 1752, 1766) * (1 - ramp(f, 1806, 1818)); const title = ramp(f, 1818, 1842);
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 - pull * 0.18}) translateY(${pull * 60}px)`, opacity: 1 - pull * 0.65}}>
        <Globe lon={lon} lat={30} r={470} cx={960} cy={640} lights={0.9}
          nodes={[{p: CITIES['New York'], o: ramp(f, 1636, 1650), size: 1.2}]}
          arcs={p1 > 0 ? [{from: CITIES['New York'], to: CITIES['London'], p0, p1, dash: true, color: T.gold, width: 3, head: true}] : []} />
      </div>
      {f > 1640 && f < 1812 && (() => { // "$5" tag at New York, "?" at the arc head mid-ocean
        const proj = geoOrthographic().rotate([-lon, -30]).scale(470).translate([960, 640]);
        const ny = proj(CITIES['New York'])!; const hd = proj(geoInterpolate(CITIES['New York'], CITIES['London'])(Math.max(0.001, p1)) as LonLat)!;
        const lift = Math.sin(Math.PI * p1) * 0.3; const hx = 960 + (hd[0] - 960) * (1 + lift), hy = 640 + (hd[1] - 640) * (1 + lift);
        const qo = ramp(f, 1786, 1798) * (1 - pull); const bob = Math.sin(f / 8) * 6;
        return <>
          <div style={{position: 'absolute', left: ny[0] - 36, top: ny[1] + 22, fontFamily: F.head, fontWeight: 900, fontSize: 30, color: '#06121f', background: T.gold, padding: '2px 12px', borderRadius: 8, opacity: ramp(f, 1640, 1652) * (1 - pull)}}>$5</div>
          <div style={{position: 'absolute', left: hx - 30, top: hy - 110 + bob, width: 60, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.gold, textShadow: '0 0 30px rgba(242,184,75,0.6)', opacity: qo, transform: `scale(${easeOutBack(qo)})`}}>?</div>
        </>;
      })()}
      <RiseText text="Who keeps the records?" f0={1690} x={960} y={120} size={78} align="center" width={1700} out={1746} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: q2, fontFamily: F.head, fontWeight: 800, fontSize: 70, color: T.text, letterSpacing: -0.5}}>
        And what happens when it crosses an <span style={{color: T.gold}}>ocean</span>?
      </div>
      <FinnSuit x={keys(f, [[1620, 190], [1700, 230]])} y={1150} s={0.62} pose="cross" silhouette look={0.6} seed={70} style={{opacity: 1 - title}} />
      {/* title card */}
      <AbsoluteFill style={{opacity: title, justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 12, color: T.gold, marginBottom: 26, opacity: ramp(f, 1830, 1846)}}>A FINNOMICS DOCUMENTARY</div>
        <div style={{width: 760 * ramp(f, 1822, 1850), height: 2, background: 'rgba(255,255,255,0.4)', margin: '0 auto 30px'}} />
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 118, lineHeight: 1.0, color: T.text, letterSpacing: -1, textShadow: '0 20px 60px rgba(0,0,0,0.8)', transform: `scale(${1.06 - 0.06 * ramp(f, 1818, 1890, (x) => x)})`}}>
          HOW <span style={{color: T.gold}}>MONEY</span> TRAVELS<br />AROUND THE WORLD
        </div>
        <div style={{width: 760 * ramp(f, 1830, 1858), height: 2, background: 'rgba(255,255,255,0.4)', margin: '34px auto 0'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- master timeline
const Layer: React.FC<{f: number; a: number; b: number; fadeIn?: number; fadeOut?: number; children: React.ReactNode}> = ({f, a, b, fadeIn = 10, fadeOut = 10, children}) => {
  if (f < a || f > b) return null; const o = Math.min(fadeIn ? ramp(f, a, a + fadeIn, (x) => x) : 1, fadeOut ? 1 - ramp(f, b - fadeOut, b, (x) => x) : 1);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Doc01Sample: React.FC<{withAudio?: boolean}> = ({withAudio = false}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {withAudio && <Audio src={staticFile('doc01/mix.wav')} />}
      <Layer f={f} a={0} b={116} fadeIn={26} fadeOut={0}><Cafe f={f} /></Layer>
      <Layer f={f} a={112} b={236} fadeIn={4} fadeOut={6}><Macro f={f} /></Layer>
      <Layer f={f} a={226} b={548} fadeIn={12} fadeOut={10}><Network f={f} /></Layer>
      <Layer f={f} a={540} b={940} fadeIn={12} fadeOut={10}><Auth f={f} /></Layer>
      <Layer f={f} a={932} b={1190} fadeIn={10} fadeOut={12}><Multiply f={f} /></Layer>
      <Layer f={f} a={1176} b={1340} fadeIn={14} fadeOut={10}><FxMap f={f} /></Layer>
      <Layer f={f} a={1330} b={1626} fadeIn={12} fadeOut={10}><Cash f={f} /></Layer>
      <Layer f={f} a={1616} b={1890} fadeIn={14} fadeOut={0}><Mystery f={f} /></Layer>
      <LightLeak at={226} dur={26} color="120,220,255" />
      <LightLeak at={932} dur={26} />
      <LightLeak at={1810} dur={34} />
      {f > 236 && f < 1812 && <Wordmark o={inOut(f, 236, 1812, 20)} />}
      <Vignette strength={0.7} />
      <Grain opacity={0.06} />
      <AbsoluteFill style={{background: '#000', opacity: ramp(f, 1878, 1890, (x) => x)}} />
    </AbsoluteFill>
  );
};
