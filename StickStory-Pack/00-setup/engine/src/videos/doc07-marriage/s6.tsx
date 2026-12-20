// doc07 ch12 (Bride Prices, Dowries) · ch13 (When Love Became the Reason) · ch14 (What If Marriage Disappeared?) · ch15 (ending + outro).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, clamp01, easeOutBack} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp, Chip} from '../../doc/kit';
import {Person, PersonLook} from '../../doc/Person';
import {FinnSuit} from '../../doc/FinnSuit';
import {Depth} from '../../doc/cine';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Ember, ReconTag, BabyProp} from '../../doc/ice';
import {pop} from '../../doc/ins';
import {EvTag, TALI18, TALI_OLD, KAEL, KAEL_OLD, LUMI_GROWN, MODERN_A, MODERN_B, AMA, TEO, Goat, Cow, Shell, MudHouse, Village, Field, ClayTablet, City, WeddingArch, AppPhone, Factory, WoodHouse, Heart, TimeTrack, Castle, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Lit, Svg} from './common';

const drift = (f: number, k = 0.00012) => ({transform: `scale(${1 + Math.max(0, f) * k})`, transformOrigin: '50% 55%'});
const RIVER: typeof PAL.day = {top: '#6a9ad0', bot: '#e8e0c0', far: '#8a9aa8', snow: '#e0e4ea', mid: '#7a9a58', ground: '#9a8a52', grass: '#aaa060', sun: '#fff6d8', light: '#fff0c8'};
const HeadLine: React.FC<{at: number; out?: number; y?: number; size?: number; children: React.ReactNode}> = ({at, out, y = 170, size = 54, children}) => {
  const f = useCurrentFrame(); const t = io(f, at, out, 14); if (t <= 0) return null;
  return <div style={{position: 'absolute', left: 120, right: 120, top: y, textAlign: 'center', opacity: t, transform: `translateY(${(1 - ramp(f, at, at + 14, easeOut)) * 20}px)`, fontFamily: F.head, fontWeight: 900, fontSize: size, color: T.text, lineHeight: 1.2, textShadow: '0 4px 20px rgba(0,0,0,0.85)'}}>{children}</div>;
};
const Gold: React.FC<{children: React.ReactNode; c?: string}> = ({children, c = T.gold}) => <span style={{color: c}}>{children}</span>;

// ---------------------------------------------------------------- CH12 which way does the payment flow?
export const Pay: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const q = ramp(f, A(L, 'm02', 0), A(L, 'm02', 14)); const sw = Math.sin(f / 18);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 960, 560, 1.08]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="py" sun={[960, 300, 40]} clouds={0.4}><MudHouse x={200} y={820} s={0.8} smoke /><MudHouse x={1720} y={820} s={0.8} c="#b88a5a" smoke /></Steppe>},
        {depth: 1, node: <>
          <Person x={420} y={1000} s={0.34} look={TEO} pose="give" seed={1} />
          <Person x={1500} y={1000} s={0.34} look={{...TEO, top: '#8a7a5a', beard: false, mustache: true}} pose="give" seed={2} flip />
          <Svg><g opacity={q}>
            <path d={`M 620 ${560 + sw * 6} L 1300 ${560 + sw * 6}`} stroke={T.gold} strokeWidth={10} markerEnd="url(#ap1)" />
            <path d={`M 1300 ${680 - sw * 6} L 620 ${680 - sw * 6}`} stroke="#ff8aa8" strokeWidth={10} markerEnd="url(#ap2)" />
            <text x={960} y={530} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={T.gold}>?</text>
            <text x={960} y={740} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#ff8aa8">?</text></g>
            <defs><marker id="ap1" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 Z" fill={T.gold} /></marker><marker id="ap2" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 Z" fill="#ff8aa8" /></marker></defs></Svg>
        </>},
      ]} />
      <NameTag x={420} y={560} at={A(L, 'm01', 20)} name="groom's family" color={T.gold} />
      <NameTag x={1500} y={560} at={A(L, 'm01', 30)} name="bride's family" color="#ff8aa8" />
      <Statement text="Marriage often came with a direct payment." at={A(L, 'm01', 4)} out={A(L, 'm02', -4)} y={160} size={56} hi={['payment.']} />
      <Statement text="Which way it flows tells you a lot." at={A(L, 'm02', 4)} y={160} size={56} hi={['flows']} />
      <EvTag kind="anth" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 bridewealth
export const Bride: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const walk = ramp(f, A(L, 'm03', 10), B(L, 'm03'), (x) => x); const bar = ramp(f, P(L, 'm04', 0.2), P(L, 'm04', 0.5), easeOut);
  const bind = ramp(f, P(L, 'm05', 0.6), B(L, 'm05')); const back = ramp(f, A(L, 'm06', 0), P(L, 'm06', 0.6));
  const gx = 520 + 760 * walk - 760 * back;
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [A(L, 'm05'), 960, 560, 1.06], [d, 960, 560, 1.1]]} layers={[
        {depth: 0.2, node: <Steppe pal={RIVER} seed="bw" sun={[1650, 220, 32]} clouds={0.6}>
          <MudHouse x={320} y={830} s={0.7} smoke /><MudHouse x={1620} y={830} s={0.7} c="#b88a5a" smoke />
          <path d={`M 420 760 Q 960 ${760 - 260 * bind} 1520 760`} stroke="#ff8aa8" strokeWidth={8} fill="none" strokeDasharray="18 12" opacity={bind} />
        </Steppe>},
        {depth: 1, node: <Svg>
          <Cow x={gx} y={1000} s={0.62} flip={back > 0} seed={1} />
          <Goat x={gx - 230} y={1000} s={0.7} walk={walk < 1 && walk > 0 ? 1 : 0} flip={back > 0} seed={2} />
          <Goat x={gx + 230} y={1002} s={0.64} walk={walk < 1 && walk > 0 ? 1 : 0} flip={back > 0} seed={3} />
          {[0, 1, 2].map((i) => <Shell key={i} x={gx - 80 + i * 80} y={800 - Math.abs(Math.sin(f / 6 + i)) * 10} s={0.5} />)}
        </Svg>},
      ]} />
      <Big at={A(L, 'm03', 2)} out={A(L, 'm04', -4)} y={300} text="BRIDEWEALTH" sub="the groom's family pays the bride's family" color={T.gold} size={100} />
      <div style={{position: 'absolute', left: 560, top: 200, width: 800, opacity: io(f, A(L, 'm04', 0), A(L, 'm05', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: T.muted}}>ETHNOGRAPHIC ATLAS · SOCIETIES WITH SOME BRIDEWEALTH</div>
        <div style={{marginTop: 14, height: 46, borderRadius: 23, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}><div style={{width: `${56 * bar}%`, height: '100%', background: T.gold}} /></div>
        <div style={{marginTop: 10, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.gold}}>more than half</div></div>
      {['COMPENSATES FOR A LOST WORKER', 'BINDS TWO FAMILIES'].map((t, i) => <Appear key={t} at={P(L, 'm05', 0.3 + i * 0.3)} out={A(L, 'm06', -4)}><Chip x={960} y={220 + i * 76} text={t} color={T.gold} size={30} center /></Appear>)}
      <Appear at={A(L, 'm05', 2)} out={P(L, 'm05', 0.3)}><Chip x={960} y={220} text="NOT SIMPLY 'BUYING A WIFE'" color="#b59cff" size={30} center /></Appear>
      <Appear at={A(L, 'm06', 4)}><Chip x={960} y={220} text="MARRIAGE FAILS → WEALTH MAY GO BACK" color="#ff8aa8" size={30} center /></Appear>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'm04', 10)} text="Murdock, Ethnographic Atlas; Gray 1998 (D-PLACE)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 dowry
export const Dowry: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const go = ramp(f, A(L, 'm07', 10), B(L, 'm07'), easeOut); const bars = ramp(f, A(L, 'm08', 0), P(L, 'm08', 0.3), easeOut);
  const debt = ramp(f, A(L, 'm10', 0), A(L, 'm10', 16));
  const chest = (x: number, y: number, s: number) => <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-120} y={-110} width={240} height={110} rx={10} fill="#8a4a2a" stroke={INK} strokeWidth={8} /><path d="M -120 -110 Q 0 -190 120 -110 Z" fill="#a85a32" stroke={INK} strokeWidth={8} />
    <rect x={-20} y={-90} width={40} height={40} rx={6} fill={T.gold} stroke={INK} strokeWidth={5} />
    {[-80, 80].map((cx) => <rect key={cx} x={cx - 6} y={-110} width={12} height={110} fill="#d8a84a" />)}
    {[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={-150 - Math.abs(Math.sin(f / 8 + i)) * 8} r={14} fill={T.gold} stroke={INK} strokeWidth={4} />)}
  </g>;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - bars * (1 - ramp(f, A(L, 'm09', -4), A(L, 'm09', 10)))}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 960, 560, 1.08]]} layers={[
          {depth: 0.2, node: <Steppe pal={PAL.golden} seed="dw" sun={[960, 300, 40]} clouds={0.4}><MudHouse x={360} y={830} s={0.75} c="#b88a5a" smoke /><MudHouse x={1580} y={830} s={0.75} smoke /></Steppe>},
          {depth: 1, node: <>
            <Person x={300} y={1000} s={0.34} look={{...TEO, top: '#8a7a5a', beard: false, mustache: true}} pose="give" seed={1} />
            <Person x={1640} y={1000} s={0.34} look={TEO} pose="hips" mouth="grin" seed={2} flip />
            <Svg>{chest(520 + 820 * go, 990, 0.7)}</Svg>
            <Person x={1380} y={1000} s={0.3} look={{...AMA, accent: '#d84a6a'}} pose="down" mouth="smile" seed={3} flip o={ramp(f, A(L, 'm09', 0), A(L, 'm09', 14))} />
          </>},
        ]} />
        <Big at={A(L, 'm07', 2)} out={A(L, 'm08', -4)} y={300} text="DOWRY" sub="the bride's family gives wealth" color="#ff8aa8" size={110} />
        {['HELPS MARRY INTO A RICHER FAMILY', 'HER INHERITANCE, GIVEN EARLY'].map((t, i) => <Appear key={t} at={P(L, 'm09', 0.1 + i * 0.4)} out={A(L, 'm10', -4)}><Chip x={960} y={220 + i * 76} text={t} color="#ff8aa8" size={30} center /></Appear>)}
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: bars * (1 - ramp(f, A(L, 'm09', -4), A(L, 'm09', 10)))}}>
        <DarkBg tint="70,40,60" seed="db" />
        <Svg>{[[56, 'bridewealth', T.gold], [3, 'dowry', '#ff8aa8']].map(([v, n, c], i) => <g key={n as string} transform={`translate(${620 + i * 680},860)`}>
          <rect x={-120} y={-(v as number) * 9 * bars} width={240} height={(v as number) * 9 * bars} rx={14} fill={c as string} />
          <text x={0} y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={38} fill={T.text}>{n as string}</text>
          <text x={0} y={-(v as number) * 9 * bars - 24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={c as string}>{i ? 'a few %' : '> half'}</text></g>)}</Svg>
        <Appear at={P(L, 'm08', 0.4)}><Chip x={1300} y={300} text="BUT: MANY BIG FARMING CIVILIZATIONS" color="#ff8aa8" size={28} center /></Appear>
        <Appear at={P(L, 'm08', 0.6)}><Chip x={1300} y={370} text="EUROPE · ASIA · LAND & STATUS" color="#ff8aa8" size={28} center /></Appear>
        <div style={{position: 'absolute', left: 72, top: 1010, opacity: 0.7, fontFamily: F.body, fontWeight: 600, fontSize: 18, color: T.muted}}>Share of societies in the Ethnographic Atlas · bars not to exact scale</div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(60,10,10,${0.55 * debt})`}} />
      <HeadLine at={A(L, 'm10', 4)} y={420} size={58}>Rising dowry demands → <Gold c={T.red}>families deep in debt</Gold></HeadLine>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'm08', 10)} text="Gray 1998; Anderson, J. Econ. Perspectives 2007" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH12 Mosuo walking marriage
export const Mosuo: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const night = io(f, A(L, 'm12', 0), A(L, 'm13', 30)); const dawn = ramp(f, P(L, 'm13', 0.4), P(L, 'm13', 0.7));
  const walk = ramp(f, P(L, 'm13', 0.55), B(L, 'm13'), (x) => x); const fam = ramp(f, A(L, 'm14', 0), A(L, 'm14', 16)); const many = ramp(f, A(L, 'm15', 0), A(L, 'm15', 16));
  const pal = mixPal(mixPal(RIVER, PAL.night, night * (1 - dawn)), PAL.dawn, dawn * (1 - fam));
  return (
    <AbsoluteFill>
      <Statement text="Not every society tied children to marriage." at={A(L, 'm11', 2)} out={A(L, 'm12', -4)} y={160} size={56} />
      <AbsoluteFill style={{opacity: ramp(f, A(L, 'm12', -6), A(L, 'm12', 8)) * (1 - many * 0.75)}}>
        <Depth ks={[[0, 960, 540, 1.0], [A(L, 'm14'), 900, 600, 1.15], [d, 900, 600, 1.18]]} layers={[
          {depth: 0.15, node: <Steppe pal={pal} seed="mo" moon={night > 0.5 && dawn < 0.5 ? [1600, 200, 30] : undefined} sun={dawn > 0.5 ? [1700, 420, 36] : undefined} stars={night * (1 - dawn)} clouds={0.4} grass={false}>
            <path d="M -200 700 Q 960 660 2200 700 L 2200 780 L -200 780 Z" fill="#5a86b0" opacity={0.85} />
            <WoodHouse x={620} y={880} s={0.85} lit={night * (1 - dawn) + fam * 0.3} />
          </Steppe>},
          {depth: 1, node: <>
            <Person x={1080 + walk * 700} y={1000} s={0.36} look={{skin: '#c08a62', hair: 'short', hairColor: '#1a120c', outfit: 'shirt', top: '#3a5a8a', bottom: '#2a2a3a'}} pose={walk > 0 ? 'wave' : 'down'} seed={1} flip={walk > 0} o={1 - fam} />
            <Person x={860} y={1000} s={0.36} look={{skin: '#c98e64', hair: 'long', hairColor: '#1a120c', outfit: 'dress', top: '#a83a3a', bottom: '#2a2a3a', accent: '#f2c14e'}} pose={fam > 0 ? 'hold' : 'down'} mouth="smile" seed={2} prop={fam > 0 ? <BabyProp /> : undefined} />
            {[[1060, 'short', '#3a4a3a'], [1220, 'side', '#4a3a5a'], [700, 'bun', '#7a2a2a']].map(([x, h, c], i) => <Person key={i} x={x as number} y={1002} s={i === 2 ? 0.34 : 0.37} look={{skin: '#c08a62', hair: h as any, hairColor: i === 2 ? '#b0aaa0' : '#1a120c', outfit: i === 2 ? 'dress' : 'shirt', top: c as string, old: i === 2}} pose="down" seed={i + 3} o={fam} flip={i === 2} />)}
          </>},
        ]} />
        <NightGrade o={0.35 * night * (1 - dawn)} lights={[[620, 800, 400]]} />
      </AbsoluteFill>
      <Lower at={A(L, 'm12', 6)} out={A(L, 'm13', -4)} kicker="Mosuo people · southwest China" text="a 'walking marriage'" color={T.cyan} y={160} />
      <Appear at={A(L, 'm13', 4)} out={P(L, 'm13', 0.5)}><Chip x={960} y={220} text="NIGHT: HE VISITS" color={T.cyan} size={32} center /></Appear>
      <Appear at={P(L, 'm13', 0.55)} out={A(L, 'm14', -4)}><Chip x={960} y={220} text="MORNING: HE WALKS HOME" color={T.gold} size={32} center /></Appear>
      <Appear at={P(L, 'm14', 0.2)} out={A(L, 'm15', -4)}><Chip x={960} y={220} text="CHILDREN: MOTHER · HER BROTHERS · HER FAMILY" color={T.gold} size={28} center /></Appear>
      <HeadLine at={A(L, 'm15', 6)} y={380} size={62}>There has never been <Gold>one natural form</Gold> of family.</HeadLine>
      <EvTag kind="anth" at={4} />
      <Src at={A(L, 'm12', 10)} text="Shih 2010; Mattison 2010 (Mosuo)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 when did love become the reason?
export const Shift: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const beat = 1 + 0.06 * Math.max(0, Math.sin(f / 4.4)) ** 6; const tl = ramp(f, A(L, 'n02', 0), B(L, 'n02', -6), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="90,30,60" seed="sh" />
      <Svg><Heart x={960} y={520} s={0.9 * beat} /></Svg>
      <HeadLine at={A(L, 'n01', 2)} y={170} size={60}>When did <Gold c="#ff8aa8">love</Gold> become the reason to marry?</HeadLine>
      <Svg><TimeTrack x={260} y={840} w={1400} p={tl} o={ramp(f, A(L, 'n02', 0), A(L, 'n02', 10))} ticks={[{t: 0, label: '300,000 yrs'}, {t: 0.5, label: '5,000 yrs'}, {t: 0.985, label: '≈ 250 yrs', c: '#ff8aa8'}]} /></Svg>
      <Appear at={P(L, 'n02', 0.4)}><Chip x={1560} y={720} text="MUCH MORE RECENTLY" color="#ff8aa8" size={30} center /></Appear>
      <EvTag kind="write" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 Coontz
export const Coontz: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const tilt = ramp(f, A(L, 'n03', 30), P(L, 'n03', 0.7), easeOut) * 14; const after = ramp(f, A(L, 'n04', 0), A(L, 'n04', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,30" seed="cz" />
      <Svg style={drift(f)}><g transform={`translate(960,780)`}>
        <rect x={-10} y={-300} width={20} height={300} fill="#c9a272" stroke={INK} strokeWidth={6} />
        <g transform={`translate(0,-300) rotate(${-tilt})`}>
          <line x1={-380} y1={0} x2={380} y2={0} stroke="#c9a272" strokeWidth={14} strokeLinecap="round" />
          <g transform="translate(-360,20)"><Castle x={-40} y={60} s={0.22} /><Goat x={60} y={60} s={0.28} /><text x={0} y={120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.gold}>ECONOMICS · POLITICS</text></g>
          <g transform="translate(360,20)"><Heart x={0} y={20} s={0.3} /><text x={0} y={120} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#ff8aa8">LOVE</text></g>
        </g></g></Svg>
      <Lower at={A(L, 'n03', 6)} out={A(L, 'n04', -4)} kicker="historian Stephanie Coontz" text="marriage was too important to leave to love" color={T.gold} y={160} />
      <HeadLine at={A(L, 'n04', 4)} y={170} size={54}>Love was hoped for <Gold c="#ff8aa8">after</Gold> the wedding — not required <Gold>before</Gold> it.</HeadLine>
      <div style={{opacity: after}} />
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'n03', 10)} text="Coontz, Marriage, a History (2005)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 late 1700s: novels and choice
export const Letters: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const books = ramp(f, A(L, 'n06', 0), P(L, 'n06', 0.6)); const warn = ramp(f, A(L, 'n07', 0), A(L, 'n07', 14)); const leave = ramp(f, P(L, 'n07', 0.65), B(L, 'n07'));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 960, 580, 1.12]]} layers={[
        {depth: 0.2, node: <Steppe pal={mixPal(PAL.golden, PAL.dusk, warn * 0.5)} seed="lt" sun={[1700, 320, 32]} clouds={0.5}><Village x0={-100} x1={700} y={780} n={3} s={0.6} seed="ltv" /></Steppe>},
        {depth: 1, node: <>
          <Person x={900} y={1000} s={0.36} look={{...MODERN_A, outfit: 'dress', top: '#6a8aa8', bottom: '#5a7a98'}} pose="hold" mouth="smile" seed={1} />
          <Person x={1140} y={1000} s={0.38} look={{...MODERN_B, outfit: 'shirt', top: '#5a3a2a', bottom: '#3a2a1e'}} pose="down" mouth="smile" seed={2} flip />
          <Person x={1560} y={1000} s={0.38} look={{skin: '#f0c3a0', hair: 'side', hairColor: '#8a8a8a', old: true, outfit: 'robe', top: '#2a2a34', bottom: '#1e1e28'}} pose="point" mouth="frown" brow="worry" seed={3} flip o={warn} />
          <Svg>{Array.from({length: 6}).map((_, i) => { const t = clamp01(books * 6 - i); return <g key={i} opacity={t} transform={`translate(${380 + i * 56},${930 - t * 20})`}>
            <rect x={-24} y={-90} width={48} height={90} rx={4} fill={['#a83a3a', '#2a5a8a', '#3a7a4a', '#8a6a2a', '#6a3a7a', '#a8603a'][i]} stroke={INK} strokeWidth={4} /><path d="M -6 -60 C -14 -66 -12 -74 -6 -70 C 0 -74 2 -66 -6 -60 Z" fill="#ffd0da" /></g>; })}
            <Heart x={1020} y={560} s={0.22} o={1 - leave} crack={leave} /></Svg>
        </>},
      ]} />
      <Lower at={A(L, 'n05', 6)} out={A(L, 'n06', -4)} kicker="late 1700s · Western Europe & North America" text="love begins to matter" color={T.gold} y={160} />
      {['INDIVIDUAL FREEDOM', 'LOVE NOVELS = BESTSELLERS', 'WE CHOOSE FOR OURSELVES'].map((t, i) => <Appear key={t} at={P(L, 'n06', 0.05 + i * 0.3)} out={A(L, 'n07', -4)}><Chip x={420 + i * 540} y={220} text={t} color={T.gold} size={28} center /></Appear>)}
      <Appear at={A(L, 'n07', 4)} out={P(L, 'n07', 0.6)}><Chip x={960} y={220} text='"LOVE MATCHES WILL BE UNSTABLE"' color={T.red} size={32} center /></Appear>
      <HeadLine at={P(L, 'n07', 0.62)} y={160} size={52}>If love is the reason to marry, <Gold c={T.red}>losing love</Gold> is a reason to leave.</HeadLine>
      <EvTag kind="write" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 wages, courtship, apps
export const Wage: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const court = ramp(f, A(L, 'n09b', -6), A(L, 'n09b', 10)); const app = ramp(f, A(L, 'n09c', -6), A(L, 'n09c', 12));
  const steps = ['DANCES', 'CHURCH', 'WORK', 'THE MOVIES', 'ONLINE']; const st = ramp(f, P(L, 'n09b', 0.25), P(L, 'n09b', 0.95));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - court}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 1000, 560, 1.1]]} layers={[
          {depth: 0.2, node: <Steppe pal={mixPal(PAL.day, PAL.dusk, 0.3)} seed="wg" sun={[300, 260, 30]} clouds={0.7}><Factory x={1400} y={800} s={0.9} /><Factory x={1700} y={810} s={0.6} /><Field x={-100} y={860} w={700} rows={3} seed="wgf" /></Steppe>},
          {depth: 1, node: <>
            <Person x={360} y={1000} s={0.38} look={{...TEO, hairColor: '#8a8478', old: true}} pose="hips" mouth="frown" seed={1} />
            <Person x={880 + ramp(f, A(L, 'n08', 20), B(L, 'n08')) * 260} y={1000} s={0.34} look={{...MODERN_B, outfit: 'shirt', top: '#4a5a7a', bottom: '#2a2a3a'}} pose="wave" mouth="grin" seed={2} flip />
          </>},
        ]} />
        <Appear at={P(L, 'n08', 0.5)} out={A(L, 'n09', -4)}><Chip x={1100} y={600} text="WAGES OF YOUR OWN" color={T.green} size={30} center /></Appear>
        <HeadLine at={A(L, 'n09', 4)} y={170} size={54}>No need for his land → <Gold>no need for his permission</Gold></HeadLine>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: court * (1 - app)}}>
        <DarkBg tint="60,40,80" seed="cr" />
        {steps.map((s, i) => { const on = st * 5 >= i; return <div key={s} style={{position: 'absolute', left: 160 + i * 330, top: 480, width: 270, textAlign: 'center', opacity: on ? 1 : 0.25, transform: `scale(${on ? 1 : 0.9})`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 64, color: on ? '#ff8aa8' : T.muted}}>{['♫', '✝', '⚙', '★', '☏'][i]}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 30, color: on ? T.text : T.muted, marginTop: 10}}>{s}</div></div>; })}
        <HeadLine at={A(L, 'n09b', 2)} y={170} size={52}>Courtship changed: from families negotiating → <Gold c="#ff8aa8">young people meeting</Gold></HeadLine>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: app}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 960, 540, 1.04]]} layers={[
          {depth: 0.2, node: <Steppe pal={RIVER} seed="ap" sun={[1650, 240, 30]} clouds={0.5}><path d="M -200 760 Q 600 720 1000 760 T 2200 740 L 2200 820 Q 1400 790 1000 830 T -200 840 Z" fill="#5a8ab0" opacity={0.8} />
            {[300, 520, 1500, 1700].map((x, i) => <Hut key={x} x={x} y={800} s={0.35} seed={i} />)}</Steppe>},
        ]} />
        <Svg><g transform={`scale(${0.96 + 0.04 * app})`} style={{transformOrigin: '960px 560px'}}><AppPhone x={960} y={600} s={1.05} swipe={clamp01(((f - A(L, 'n09c', 30)) % 90) / 30) * (f > A(L, 'n09c', 30) ? 1 : 0)} /></g></Svg>
        <HeadLine at={A(L, 'n09c', 4)} y={150} size={50}>A gathering by the river — <Gold c="#ff8aa8">rebuilt on a phone screen</Gold></HeadLine>
        <Ill text="Illustration · app screen is not a real product" at={A(L, 'n09c', 10)} />
      </AbsoluteFill>
      <EvTag kind="write" at={4} />
      <Src at={A(L, 'n09c', 10)} text="Rosenfeld, Thomas & Hausen, PNAS 2019" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 20th century rights
export const Modern: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items = ['OWN PROPERTY', 'EARN', 'VOTE', 'DIVORCE', 'CONTRACEPTION']; const p = ramp(f, A(L, 'n10', 10), B(L, 'n10', -10)); const eq = ramp(f, A(L, 'n11', 0), A(L, 'n11', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,80" seed="md" />
      <Svg><TimeTrack x={200} y={760} w={1520} p={p} o={1 - eq * 0.8} ticks={items.map((t, i) => ({t: 0.1 + i * 0.2, label: t, c: i === 4 ? T.cyan : '#ff8aa8'}))} /></Svg>
      <Lower at={A(L, 'n10', 4)} out={A(L, 'n11', -4)} kicker="the twentieth century" text="women win new rights" color="#ff8aa8" y={160} />
      <AbsoluteFill style={{opacity: eq}}>
        <Person x={800} y={1000} s={0.4} look={MODERN_A} pose="give" mouth="smile" seed={1} />
        <Person x={1120} y={1000} s={0.42} look={MODERN_B} pose="give" mouth="smile" seed={2} flip />
        <Svg><g transform="translate(960,380)"><line x1={-160} y1={0} x2={160} y2={0} stroke={T.gold} strokeWidth={10} /><rect x={-8} y={0} width={16} height={120} fill={T.gold} /><Heart x={0} y={-60} s={0.25} /></g></Svg>
        <HeadLine at={A(L, 'n11', 4)} y={170} size={54}>A partnership of <Gold>two equals</Gold>, chosen for <Gold c="#ff8aa8">love</Gold></HeadLine>
      </AbsoluteFill>
      <EvTag kind="write" at={4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH13 the wedding industry
export const Industry: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const items = ['Engagement ring', 'Venue', 'Dress', 'Photographer', 'Honeymoon']; const p = ramp(f, A(L, 'n13', 0), P(L, 'n13', 0.75));
  const tk = ramp(f, A(L, 'n14', -6), A(L, 'n14', 10));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - tk}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 940, 560, 1.12]]} layers={[
          {depth: 0.15, node: <Steppe pal={PAL.golden} seed="in" sun={[1600, 300, 34]} clouds={0.4}><City y={720} lit={0.5} /></Steppe>},
          {depth: 1, node: <><Svg><WeddingArch x={620} y={1000} s={0.9} /></Svg>
            <Person x={540} y={1000} s={0.38} look={MODERN_A} pose="down" mouth="grin" seed={1} /><Person x={720} y={1000} s={0.4} look={MODERN_B} pose="down" mouth="grin" seed={2} flip /></>},
        ]} />
        <HeadLine at={A(L, 'n12', 2)} out={A(L, 'n13', -4)} y={170} size={54}>The more marriage was about love, the more <Gold>money</Gold> it attracted.</HeadLine>
        <div style={{position: 'absolute', left: 1080, top: 230, width: 620, padding: '28px 34px', background: '#f6f1e6', borderRadius: 8, boxShadow: '0 30px 60px rgba(0,0,0,0.45)', opacity: ramp(f, A(L, 'n13', -4), A(L, 'n13', 8)), transform: `rotate(2deg) translateY(${(1 - p) * 30}px)`, fontFamily: F.head, color: '#2a2333'}}>
          <div style={{fontWeight: 900, fontSize: 30, letterSpacing: 4}}>WEDDING BILL</div>
          {items.map((t, i) => <div key={t} style={{opacity: clamp01(p * 5 - i), display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 30, marginTop: 14, borderBottom: '2px dashed #c8c0b0', paddingBottom: 8}}><span>{t}</span><span>$ ███</span></div>)}
          <div style={{marginTop: 18, display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 34, opacity: ramp(f, P(L, 'n13', 0.75), P(L, 'n13', 0.85))}}><span>TYPICAL US TOTAL</span><span style={{color: '#c0392b'}}>tens of $1,000s</span></div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: tk}}>
        <Depth ks={[[0, 960, 600, 1.0], [d, 960, 640, 1.08]]} layers={[
          {depth: 0.1, node: <Steppe pal={PAL.night} seed="tk" moon={[1500, 200, 30]} stars={1} clouds={0} />},
          {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.5} k={0.8} /></Svg>},
          {depth: 1, node: <Lit k={0.8} warm={0.8}><Person x={740} y={1010} s={0.38} look={TALI18} pose="hold" mouth="o" brow="raise" seed={1} /><Person x={1180} y={1012} s={0.39} look={KAEL} pose="down" mouth="o" brow="worry" seed={2} flip /></Lit>},
        ]} />
        <FireGlow x={960} y={840} r={760} k={1} /><NightGrade o={0.5} lights={[[960, 840, 860]]} />
        <div style={{position: 'absolute', left: 640, top: 300, width: 300, padding: '14px 18px', background: '#f6f1e6', borderRadius: 6, transform: `rotate(-6deg) scale(${0.6 + 0.4 * easeOutBack(clamp01(tk))})`, fontFamily: F.head, fontWeight: 900, fontSize: 22, color: '#2a2333'}}>WEDDING BILL<div style={{fontSize: 18, fontWeight: 700, color: '#6a6070'}}>Venue · Dress · Photographer…</div></div>
        {[1180, 1250, 1320].map((x, i) => <div key={x} style={{position: 'absolute', left: x, top: 420 - i * 50, opacity: ramp(f, A(L, 'n14', 10 + i * 8), A(L, 'n14', 18 + i * 8)), fontFamily: F.head, fontWeight: 900, fontSize: 56 + i * 10, color: T.gold}}>?</div>)}
        <ReconTag />
      </AbsoluteFill>
      <EvTag kind="anth" at={4} text="MODERN DATA" />
      <Src at={A(L, 'n13', 10)} text="The Knot Real Weddings Study (≈ $33,000 avg, 2025)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 what if it disappeared?
export const Now: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const fade = ramp(f, A(L, 'o01', 20), B(L, 'o02'));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,40,60" seed="nw" />
      <Svg style={drift(f)}><g opacity={1 - fade * 0.85} style={{filter: `blur(${fade * 6}px)`}}>
        <circle cx={900} cy={560} r={110} fill="none" stroke={T.gold} strokeWidth={26} /><circle cx={1040} cy={560} r={110} fill="none" stroke="#e8e0d0" strokeWidth={26} /></g>
        {Array.from({length: 30}).map((_, i) => { const t = fade; const a = i * 2.4; return <circle key={i} cx={970 + Math.cos(a) * (130 + t * 400 * ((i % 5) / 5 + 0.4))} cy={560 + Math.sin(a) * (110 + t * 300 * ((i % 3) / 3 + 0.4))} r={6} fill={T.gold} opacity={t * (1 - t * 0.6)} />; })}</Svg>
      <HeadLine at={A(L, 'o01', 2)} y={170} size={64}>What if marriage <Gold>disappeared</Gold> tomorrow?</HeadLine>
      <HeadLine at={A(L, 'o02', 2)} y={860} size={44}>In some ways, we're already testing that.</HeadLine>
    </AbsoluteFill>
  );
};

export const Stats: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const half = ramp(f, A(L, 'o03', 10), P(L, 'o03', 0.6), easeOut); const q = ramp(f, A(L, 'o04', 0), P(L, 'o04', 0.4), easeOut); const nord = ramp(f, A(L, 'o05', 0), A(L, 'o05', 16));
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,80" seed="stt" />
      <AbsoluteFill style={{opacity: 1 - nord}}>
        <div style={{position: 'absolute', left: 160, top: 300, width: 760}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: T.muted}}>US ADULTS WHO ARE MARRIED</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 140, color: T.gold, lineHeight: 1.05}}>≈ {Math.round(50 * half)}%</div>
          <div style={{marginTop: 10, height: 40, borderRadius: 20, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}><div style={{width: `${50 * half}%`, height: '100%', background: T.gold}} /></div>
          <div style={{marginTop: 12, fontFamily: F.head, fontWeight: 800, fontSize: 28, color: '#c6d0de', opacity: ramp(f, P(L, 'o03', 0.6), P(L, 'o03', 0.8))}}>far lower than a few decades ago</div></div>
        <div style={{position: 'absolute', left: 1060, top: 300, width: 720, opacity: q}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: T.muted}}>40-YEAR-OLDS NEVER MARRIED</div>
          <div style={{display: 'flex', gap: 22, marginTop: 24}}>{[0, 1, 2, 3].map((i) => <svg key={i} width={130} height={200} style={{transform: `scale(${i === 3 ? 0.9 + 0.1 * Math.sin(f / 8) : 1})`}}><circle cx={65} cy={50} r={40} fill={i === 3 ? '#ff8aa8' : '#4a5a70'} /><path d="M 10 200 Q 10 100 65 100 Q 120 100 120 200 Z" fill={i === 3 ? '#ff8aa8' : '#4a5a70'} /></svg>)}</div>
          <div style={{marginTop: 16, fontFamily: F.head, fontWeight: 900, fontSize: 48, color: '#ff8aa8'}}>1 in 4 · a record</div></div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: nord}}>
        <HeadLine at={A(L, 'o05', 2)} y={200} size={52}>Some Nordic countries: <Gold>most children</Gold> born to unmarried parents</HeadLine>
        <Person x={760} y={1000} s={0.4} look={{...MODERN_A, outfit: 'shirt', top: '#5a7a9a', bottom: '#2a3448'}} pose="hold" mouth="smile" seed={1} prop={<BabyProp />} />
        <Person x={1100} y={1000} s={0.42} look={{...MODERN_B, outfit: 'shirt', top: '#8a5a3a', bottom: '#2a2a3a'}} pose="wave" mouth="smile" seed={2} flip />
        <Appear at={P(L, 'o05', 0.6)}><Chip x={960} y={520} text="MANY STAY TOGETHER FOR DECADES" color={T.green} size={30} center /></Appear>
      </AbsoluteFill>
      <EvTag kind="anth" at={4} text="MODERN DATA" />
      <Src at={A(L, 'o03', 10)} text="Pew Research Center 2023; Eurostat / Statistics Iceland, Norway" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 the legal bundle
export const Legal: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const qs = ['WHO INHERITS?', 'MEDICAL DECISIONS?', 'WHO PAYS FOR THE CHILDREN?', 'WHO GETS THE HOUSE?'];
  const bundle = ramp(f, A(L, 'o08', 0), P(L, 'o08', 0.6), easeOut); const apart = ramp(f, A(L, 'o09', 0), P(L, 'o09', 0.5)); const civ = ramp(f, A(L, 'o09b', 0), A(L, 'o09b', 16));
  const tags = ['TAXES', 'INHERITANCE', 'HEALTH CARE', 'PROPERTY', 'CHILDREN', 'PENSIONS', 'IMMIGRATION', 'DEBTS'];
  return (
    <AbsoluteFill>
      <DarkBg tint="50,40,70" seed="lg" />
      <HeadLine at={A(L, 'o06', 2)} out={A(L, 'o07', -4)} y={300} size={56}>Life would still need answers to the questions <Gold>marriage answers</Gold>.</HeadLine>
      {qs.map((t, i) => <Appear key={t} at={P(L, 'o07', 0.02 + i * 0.22)} out={A(L, 'o08', -4)}><Chip x={i % 2 ? 1320 : 600} y={340 + Math.floor(i / 2) * 120} text={t} color={T.gold} size={34} center /></Appear>)}
      <Svg><g opacity={io(f, A(L, 'o08', -4), A(L, 'o09b', -4))}>{tags.map((t, i) => { const a = (i / tags.length) * Math.PI * 2 + f / 200; const r = 60 + 300 * (1 - bundle) + apart * 260;
        const x = 960 + Math.cos(a) * r * 1.4, y = 600 + Math.sin(a) * r * 0.7; return <g key={t}><line x1={960} y1={600} x2={x} y2={y} stroke="#c9a272" strokeWidth={4} opacity={1 - apart} />
        <rect x={x - 110} y={y - 26} width={220} height={52} rx={26} fill="rgba(20,16,30,0.92)" stroke={T.gold} strokeWidth={3} /><text x={x} y={y + 10} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={T.gold}>{t}</text></g>; })}
        <circle cx={960} cy={600} r={40 * (1 - apart)} fill={T.gold} stroke={INK} strokeWidth={5} /></g></Svg>
      <Lower at={A(L, 'o08', 4)} out={A(L, 'o09', -4)} kicker="today" text="a bundle of hundreds of legal rights & duties" color={T.gold} y={160} />
      {['CONTRACTS', 'REGISTRATIONS', 'COURTS'].map((t, i) => <Appear key={t} at={P(L, 'o09', 0.4 + i * 0.15)} out={A(L, 'o09b', -4)}><Chip x={500 + i * 460} y={220} text={t} color={T.cyan} size={32} center /></Appear>)}
      <AbsoluteFill style={{opacity: civ}}>
        <HeadLine at={A(L, 'o09b', 2)} y={420} size={56}>Civil unions & registered partnerships:<br /><Gold>many of the same rights</Gold>, without the word</HeadLine>
      </AbsoluteFill>
      <EvTag kind="write" at={4} text="MODERN LAW" />
      <Src at={A(L, 'o08', 10)} text="US GAO-04-353R: 1,138 federal provisions tied to marital status" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH14 back to the web
export const Echo: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const web = ramp(f, P(L, 'o11', 0.4), B(L, 'o11')); const city = ramp(f, A(L, 'o12', 0), A(L, 'o12', 20));
  const ring: [number][] = [[560], [700], [1240], [1380]];
  const looks: PersonLook[] = [{...TALI18, hair: 'bun', hairColor: '#b9b2a8', old: true}, {...TALI18, hairColor: '#5a3a22', top: '#8a5a34'}, {...KAEL, top: '#6a5a3a', beard: true}, {...KAEL, top: '#7a4a30', hair: 'curly'}];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - city}}>
        <Depth ks={[[0, 960, 600, 1.0], [d, 960, 620, 1.12]]} dof={1.2} layers={[
          {depth: 0.1, node: <Steppe pal={PAL.night} seed="ec" moon={[1500, 200, 30]} stars={1} milky={1} clouds={0} />},
          {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.55} k={0.9} /></Svg>},
          {depth: 1, node: <Lit k={0.8} warm={0.8}>
            <Person x={860} y={1010} s={0.38} look={TALI18} pose="down" mouth="smile" seed={1} />
            <Person x={1070} y={1012} s={0.39} look={KAEL} pose="down" mouth="smile" seed={2} flip />
            {ring.map(([x], i) => <Person key={i} x={x} y={1000} s={0.32} look={looks[i]} pose={i % 2 ? 'wave' : 'down'} seed={i + 3} flip={i > 1} o={ramp(f, P(L, 'o11', 0.3 + i * 0.08), P(L, 'o11', 0.4 + i * 0.08))} />)}
          </Lit>},
        ]} />
        <FireGlow x={960} y={840} r={800} k={1} /><NightGrade o={0.45} lights={[[960, 840, 900]]} />
        <Svg><g opacity={web}>{[[560, 700], [700, 700], [860, 680], [1070, 680], [1240, 700], [1380, 700]].map(([x, y], i, a) => a.slice(i + 1).map(([x2, y2], k) => <line key={i + '-' + k} x1={x} y1={y} x2={x2} y2={y2} stroke={T.gold} strokeWidth={2} opacity={0.5} />))}</g></Svg>
        <Statement text="What held her life together was a web of people." at={P(L, 'o11', 0.35)} y={160} size={52} hi={['web']} />
        <ReconTag />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: city}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 960, 540, 1.05]]} layers={[{depth: 0.2, node: <Steppe pal={PAL.dusk} seed="ecc" clouds={0.4}><City y={820} lit={0.8} /></Steppe>}]} />
        <HeadLine at={A(L, 'o12', 4)} y={170} size={50}>Marriage may be one way societies <Gold>replaced that web</Gold> — once they grew too big for everyone to know everyone.</HeadLine>
        <EvTag kind="hyp" at={A(L, 'o12', 0)} />
      </AbsoluteFill>
      <Statement text="In a strange way, back toward the beginning." at={A(L, 'o10', 2)} out={A(L, 'o11', -4)} y={160} size={56} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 what did they do?
export const Why: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const did = ['MET', 'FLIRTED', 'CHOSE', 'ARGUED', 'FELL IN LOVE', 'RAISED CHILDREN', 'SEPARATED']; const didnt = ['CONTRACTS', 'CERTIFICATES', 'DOWRIES IN SILVER', 'WEDDING BILLS'];
  const a = ramp(f, A(L, 'p02', 0), B(L, 'p02', -10)); const b = ramp(f, A(L, 'p03', 0), B(L, 'p03', -10));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 960, 560, 1.1]]} layers={[{depth: 0.2, node: <Steppe pal={PAL.dusk} seed="wy" sun={[1650, 520, 40]} clouds={0.5}>{[300, 1650].map((x, i) => <Hut key={x} x={x} y={790} s={0.45} seed={i} />)}</Steppe>}]} />
      <AbsoluteFill style={{background: 'rgba(10,8,16,0.45)'}} />
      <HeadLine at={A(L, 'p01', 2)} out={A(L, 'p02', -4)} y={400} size={66}>So, what did humans do <Gold>before marriage</Gold> existed?</HeadLine>
      {did.map((t, i) => <Appear key={t} at={A(L, 'p02', 0) + (B(L, 'p02') - A(L, 'p02')) * (0.12 + i * 0.11)} pop><Chip x={300 + (i % 4) * 440} y={260 + Math.floor(i / 4) * 90} text={'✓ ' + t} color={T.green} size={32} center /></Appear>)}
      {didnt.map((t, i) => <Appear key={t} at={A(L, 'p03', 0) + (B(L, 'p03') - A(L, 'p03')) * (0.2 + i * 0.16)} pop><Chip x={300 + i * 440} y={560} text={'✗ ' + t} color={T.red} size={30} center /></Appear>)}
      <div style={{opacity: a * b}} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 the long recap timeline
export const Recap: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const p = ramp(f, A(L, 'p05', 0), B(L, 'p05', -10)); const rules = ramp(f, A(L, 'p06', 0), B(L, 'p06')); const keep = ramp(f, A(L, 'p06b', -4), A(L, 'p06b', 12));
  const steps = ['PARTNERSHIPS FOR CHILDREN', 'ALLIANCES OF FAMILIES', 'CONTRACTS: LAND & WEALTH', 'A CHOICE MADE FOR LOVE'];
  return (
    <AbsoluteFill>
      <DarkBg tint="60,45,30" seed="rc" />
      <AbsoluteFill style={{opacity: 1 - keep}}>
        <HeadLine at={A(L, 'p04', 2)} out={A(L, 'p05', -4)} y={200} size={54}>Pair bonds: probably <Gold>very old</Gold>. A single invention date: <Gold c={T.red}>none</Gold>.</HeadLine>
        <Svg><TimeTrack x={220} y={640} w={1480} p={p} o={ramp(f, A(L, 'p05', -4), A(L, 'p05', 8))} ticks={steps.map((t, i) => ({t: 0.05 + i * 0.3, label: t, c: i === 3 ? '#ff8aa8' : T.gold}))} />
          <g opacity={rules}>{Array.from({length: 4}).map((_, i) => <rect key={i} x={220 + (0.05 + i * 0.3) * 1480 - 30} y={560 - (i === 3 ? 1 : i + 1) * 60 * rules} width={60} height={(i === 3 ? 1 : i + 1) * 60 * rules} fill={T.red} opacity={0.7} rx={6} />)}</g></Svg>
        <HeadLine at={A(L, 'p06', 2)} y={200} size={50}>The more there was to <Gold>inherit</Gold>, the more <Gold c={T.red}>rules</Gold> about who could love whom.</HeadLine>
        <Appear at={A(L, 'p06', 10)}><Chip x={960} y={880} text="RED BARS = RULES (ILLUSTRATIVE)" color={T.red} size={22} center /></Appear>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: keep}}>
        <HeadLine at={A(L, 'p06b', 2)} y={160} size={52}>What <Gold>didn't</Gold> change</HeadLine>
        {['CHILDREN STILL NEED MANY PEOPLE', 'COUPLES STILL NEED FRIENDS & FAMILY', "LOVE STILL DOESN'T FOLLOW ANYONE'S RULES"].map((t, i) => <Appear key={t} at={A(L, 'p06b', 0) + (B(L, 'p06b') - A(L, 'p06b')) * (0.2 + i * 0.25)}><Chip x={960} y={380 + i * 130} text={t} color={i === 2 ? '#ff8aa8' : T.green} size={38} center /></Appear>)}
      </AbsoluteFill>
      <EvTag kind="hyp" at={A(L, 'p04', 0)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 Tali and Kael, old
export const Old: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const lumi = ramp(f, A(L, 'p08', 0), B(L, 'p08'), (x) => x); const sing = A(L, 'p09', 0);
  const dusk = 1 - ramp(f, A(L, 'p09', -10), A(L, 'p09', 20));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: dusk}}>
        <Depth ks={[[0, 960, 540, 1.0], [d, 960, 560, 1.06]]} layers={[
          {depth: 0.15, node: <Steppe pal={mixPal(PAL.dusk, PAL.day, 0.3)} seed="ol" sun={[1700, 500, 36]} clouds={0.6} snowField={0.5}>
            <path d="M -200 760 Q 600 720 1000 760 T 2200 740 L 2200 820 Q 1400 790 1000 830 T -200 840 Z" fill="#5a8ab0" opacity={0.8} />
            {[1500, 1700].map((x, i) => <Hut key={x} x={x} y={800} s={0.4} seed={i} />)}</Steppe>},
          {depth: 1, node: <Person x={300 + lumi * 1300} y={1000} s={0.38} look={LUMI_GROWN} pose="wave" mouth="smile" seed={1} flip={false} />},
        ]} />
        <Statement text="Many winters have passed." at={A(L, 'p07', 2)} out={A(L, 'p08', -4)} y={160} size={60} />
        <NameTag x={300 + lumi * 1300} y={560} at={A(L, 'p08', 30)} out={B(L, 'p08')} name="Lumi" sub="grown, walking to the gathering" color="#3fa39a" />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - dusk}}>
        <Depth ks={[[0, 960, 620, 1.1], [d, 960, 640, 1.25]]} dof={1.4} layers={[
          {depth: 0.1, node: <Steppe pal={PAL.night} seed="o2" moon={[1500, 200, 30]} stars={1} milky={1} clouds={0} />},
          {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.5} k={0.75} /></Svg>},
          {depth: 1, node: <Lit k={0.8} warm={0.8}>
            <Person x={780} y={1010} s={0.37} look={TALI_OLD} pose="down" mouth={f > P(L, 'p09', 0.6) ? 'grin' : 'smile'} seed={1} gaze={1} />
            <Person x={1150} y={1012} s={0.38} look={KAEL_OLD} pose="wave" mouth={f > P(L, 'p09', 0.25) && f < P(L, 'p09', 0.6) ? 'o' : 'smile'} seed={2} flip />
          </Lit>},
        ]} />
        <FireGlow x={960} y={840} r={760} k={1} /><NightGrade o={0.5} lights={[[960, 840, 860]]} />
        <Ember n={24} seed="ole" area={[600, 300, 1320, 900]} />
        {Array.from({length: 5}).map((_, i) => { const t = ((f - sing - i * 14) % 70) / 70; const on = f > P(L, 'p09', 0.25) && f < P(L, 'p09', 0.7); return on ? <div key={i} style={{position: 'absolute', left: 1180 + Math.sin(t * 6 + i) * 40 + i * 14, top: 520 - t * 220, opacity: (1 - t), fontSize: 40, color: '#ffd0a0', transform: `rotate(${Math.sin(t * 9 + i) * 30}deg)`}}>{i % 2 ? '♪' : '♫'}</div> : null; })}
      </AbsoluteFill>
      <ReconTag /><Ill at={10} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH15 the ending (owner's words)
export const End: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const a1 = A(L, 'p10', 0), a2 = A(L, 'p11', 0), a3 = A(L, 'p12', 0);
  const st = [ramp(f, a2 - 10, a2 + 10), ramp(f, P(L, 'p11', 0.33) - 6, P(L, 'p11', 0.33) + 10), ramp(f, P(L, 'p11', 0.66) - 6, P(L, 'p11', 0.66) + 10), ramp(f, a3 - 12, a3 + 16)];
  const layer = (i: number) => (i === 0 ? 1 - st[0] : i === 4 ? st[3] : st[i - 1] * (1 - st[i]));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: layer(0)}}>
        <Depth ks={[[0, 960, 600, 1.0], [a2, 960, 640, 1.15]]} layers={[
          {depth: 0.1, node: <Steppe pal={PAL.night} seed="e0" moon={[1500, 200, 30]} stars={1} milky={1} clouds={0} />},
          {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.55} k={0.85} /></Svg>},
          {depth: 1, node: <Lit k={0.8} warm={0.8}><Person x={780} y={1010} s={0.38} look={TALI18} pose="hold" mouth="smile" seed={1} prop={<BabyProp />} /><Person x={1160} y={1012} s={0.39} look={KAEL} pose="down" mouth="smile" seed={2} flip gaze={-1} /></Lit>},
        ]} />
        <FireGlow x={960} y={840} r={760} k={1} /><NightGrade o={0.5} lights={[[960, 840, 860]]} />
        <Ember n={26} seed="e0e" area={[600, 300, 1320, 900]} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: layer(1)}}>
        <Depth ks={[[a2 - 10, 960, 540, 1.0], [d, 960, 560, 1.2]]} layers={[{depth: 0.2, node: <Steppe pal={PAL.golden} seed="e1" sun={[1600, 300, 36]} clouds={0.4}><Village x0={200} x1={1000} y={790} n={4} s={0.6} seed="e1v" /><Field x={1050} y={850} w={800} rows={4} seed="e1f" /></Steppe>}]} />
        <HeadLine at={a2} y={170} size={60}>Civilization changed the rules.</HeadLine>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: layer(2)}}>
        <DarkBg tint="80,55,30" seed="e2" grid={false} /><Svg style={drift(f - a2)}><ClayTablet x={960} y={620} w={360} h={440} seed="e2t" glow={0.6} /></Svg>
        <HeadLine at={P(L, 'p11', 0.33)} y={170} size={60}>Agriculture changed the economics.</HeadLine>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: layer(3)}}>
        <Depth ks={[[a2, 960, 540, 1.0], [d, 960, 540, 1.12]]} layers={[{depth: 0.2, node: <Steppe pal={PAL.dusk} seed="e3" clouds={0.4}><City y={820} lit={0.8} /></Steppe>}]} />
        <HeadLine at={P(L, 'p11', 0.66)} y={170} size={60}>Governments changed the laws.</HeadLine>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: layer(4)}}>
        <Depth ks={[[a3 - 12, 960, 640, 1.2], [d, 960, 700, 1.45]]} dof={1.6} layers={[
          {depth: 0.1, node: <Steppe pal={PAL.night} seed="e4" moon={[1500, 200, 30]} stars={1} milky={1} clouds={0} />},
          {depth: 0.85, node: <Svg><Fire x={960} y={900} s={0.5} k={0.7} /></Svg>},
          {depth: 1, node: <Lit k={0.75} warm={0.9}><Person x={800} y={1010} s={0.37} look={TALI_OLD} pose="down" mouth="smile" seed={1} gaze={1} /><Person x={1120} y={1012} s={0.38} look={KAEL_OLD} pose="down" mouth="smile" seed={2} flip gaze={-1} /></Lit>},
        ]} />
        <FireGlow x={960} y={840} r={760} k={1} /><NightGrade o={0.55} lights={[[960, 840, 860]]} />
        <Ember n={30} seed="e4e" area={[600, 300, 1320, 900]} />
        <HeadLine at={P(L, 'p12', 0.4)} y={180} size={54}>One of humanity's oldest desires:<br /><Gold c="#ffd0a0">finding someone to share life with.</Gold></HeadLine>
      </AbsoluteFill>
      <HeadLine at={a1 + 20} out={a2 - 10} y={160} size={46}>Long before contracts, rings and wedding venues…</HeadLine>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- outro
export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, 0, 20); const btn = pop(f, P(L, 'p13', 0.35), 14);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,30" seed="ou" />
      <FinnSuit x={560} y={1020} s={0.86} pose="cup" mouth="frown" brow="raise" look={0.4} />
      <div style={{position: 'absolute', left: 900, top: 300, opacity: t}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 4}}>FINN <span style={{color: T.gold}}>EXPLAINS</span></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: '#c6d0de', marginTop: 14}}>stories hiding in plain sight</div>
        <div style={{marginTop: 50, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '22px 44px', borderRadius: 16, background: '#e62117', opacity: btn, transform: `scale(${0.7 + 0.3 * easeOutBack(btn)})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: 2, boxShadow: '0 20px 40px rgba(230,33,23,0.35)'}}>
          <svg width={52} height={38}><rect width={52} height={38} rx={10} fill="#fff" /><path d="M 20 10 L 36 19 L 20 28 Z" fill="#e62117" /></svg>SUBSCRIBE</div>
      </div>
    </AbsoluteFill>
  );
};

export const SCENES6: Record<string, React.FC<SP>> = {pay: Pay, bride: Bride, dowry: Dowry, mosuo: Mosuo, shift: Shift, coontz: Coontz, letters: Letters, wage: Wage, modern: Modern, industry: Industry,
  now: Now, stats: Stats, legal: Legal, echo: Echo, why: Why, recap: Recap, old: Old, end: End, outro: Outro};
export const _s6 = [Cow, Castle, Stamp, Ill, AMA, TEO, ReconTag, FireGlow, Hut, Big, NameTag];
