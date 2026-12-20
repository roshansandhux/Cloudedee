// doc07 cold open + chapter 1 (A World Without Marriage Certificates).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut, easeOutBack, clamp01, Counter} from '../../doc/lib';
import {Appear, Statement, DarkBg, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Depth, LightPool, Hush} from '../../doc/cine';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, BabyProp, ReconTag, Ember, Tree, Beads, Stars} from '../../doc/ice';
import {Ring, Doc, SplitHouse} from '../../doc/div';
import {Coin, pop} from '../../doc/ins';
import {EvTag, EvCard, TALI18, KAEL, RIVAL, Heart, Field, Crown, TimeTrack, ClayTablet, INK} from '../../doc/mar';
import {SP, A, B, P, Big, Lower, Src, io, NameTag, Ill, Lit, NoChip, Svg} from './common';

// ---------------------------------------------------------------- COLD 1: waking up 30,000 years ago
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const eye = ramp(f, 6, 46, easeOut); const day = ramp(f, 20, d, easeOut);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 600, 1.25], [d, 960, 540, 1.04]]} dof={1.2} layers={[
        {depth: 0.15, node: <Steppe pal={mixPal(PAL.predawn, PAL.dawn, day)} seed="c1" sun={[1500, 700 - day * 120, 34]} stars={1 - day} clouds={0.4} snowField={0.3}>
          <Hut x={420} y={810} s={0.55} glow={0.4} /><Hut x={1480} y={800} s={0.45} seed={2} /><Fire x={960} y={850} s={0.35} k={0.5} />
          <Beast kind="reindeer" x={1720} y={760} s={0.22} walk={0.6} flip /></Steppe>},
        {depth: 1, node: <Lit k={0.6 + 0.4 * day} warm={0.4}>
          <Person x={760} y={960} s={0.33} look={LOOK.neka} pose="hold" seed={1} prop={<BabyProp />} />
          <Person x={1180} y={965} s={0.34} look={LOOK.oru} pose="hips" seed={2} flip /></Lit>},
      ]} />
      <FireGlow x={960} y={820} r={500} k={0.6 * (1 - day * 0.6)} />
      {/* eyelids opening */}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 540 * (1 - eye), background: '#020203', borderRadius: '0 0 50% 50%'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 540 * (1 - eye), background: '#020203', borderRadius: '50% 50% 0 0'}} />
      </AbsoluteFill>
      <Appear at={A(L, 'k01', 8)} out={A(L, 'k02', -6)}><Big y={170} text="30,000 years ago" sub="Ice Age Europe" color={T.gold} size={96} at={0} /></Appear>
      {['WEDDING RINGS', 'MARRIAGE CERTIFICATES', 'DATING APPS', 'DIVORCE LAWYERS'].map((t, i) => (
        <NoChip key={t} x={480 + (i % 2) * 960} y={210 + Math.floor(i / 2) * 110} text={t} at={P(L, 'k02', 0.03 + i * 0.22)} strike={P(L, 'k02', 0.13 + i * 0.22)} size={40} />))}
      <ReconTag o={io(f, 20)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: love, jealousy, children
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const love = ramp(f, P(L, 'k03', 0.05), P(L, 'k03', 0.25)); const jeal = ramp(f, P(L, 'k03', 0.38), P(L, 'k03', 0.55)); const kids = ramp(f, P(L, 'k03', 0.68), P(L, 'k03', 0.85));
  const q = ramp(f, A(L, 'k04', -6), A(L, 'k04', 14));
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.15], [A(L, 'k04'), 900, 560, 1.3], [d, 960, 540, 1.05]]} dof={1.4} layers={[
        {depth: 0.1, node: <Steppe pal={PAL.night} seed="c2" moon={[1560, 200, 40]} stars={1} milky={0.6} clouds={0.2}><Hut x={300} y={800} s={0.5} glow={0.6} /><Hut x={1650} y={790} s={0.42} glow={0.4} seed={3} /></Steppe>},
        {depth: 0.8, node: <Svg><Fire x={960} y={880} s={0.6} k={0.9} /></Svg>},
        {depth: 1, node: <Lit k={0.75} warm={0.7}>
          <Person x={700} y={980} s={0.36} look={TALI18} pose="down" mouth="smile" seed={1} />
          <Person x={1220} y={985} s={0.37} look={KAEL} pose="give" mouth="smile" seed={2} flip gaze={-1} />
          <Person x={1520} y={990} s={0.32} look={RIVAL} pose="hips" mouth="frown" brow="worry" seed={3} flip o={jeal} />
          <Person x={420} y={995} s={0.3} look={LOOK.neka} pose="hold" seed={4} o={kids} prop={<BabyProp />} />
        </Lit>},
      ]} />
      <FireGlow x={960} y={820} r={720} k={0.9} />
      <NightGrade o={0.55} lights={[[960, 820, 820]]} />
      <Ember n={26} seed="c2e" area={[700, 300, 1220, 900]} />
      <Svg><Heart x={960} y={420 - love * 40} s={0.6 + 0.1 * Math.sin(f / 8)} o={love * (1 - q * 0.6)} /></Svg>
      {[['LOVE', love, 520, '#ff8aa8'], ['JEALOUSY', jeal, 960, '#ffb35a'], ['CHILDREN', kids, 1400, T.green]].map(([t, o, x, c]) => (
        <div key={t as string} style={{position: 'absolute', left: (x as number) - 200, width: 400, top: 170, textAlign: 'center', opacity: (o as number) * (1 - q), transform: `translateY(${(1 - (o as number)) * 20}px)`,
          fontFamily: F.head, fontWeight: 900, fontSize: 54, letterSpacing: 6, color: c as string, textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>{t as string}</div>))}
      <Statement text="So how do relationships actually work?" at={A(L, 'k04', 4)} y={170} size={64} hi={['actually']} />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: three questions
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const qs = ['Stay with one person for life?', 'Does your family choose your partner?', 'Who raises the children if you leave?'];
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 540, 1.0], [d, 1100, 560, 1.12]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.dusk} seed="c3" sun={[1500, 600, 44]} clouds={0.6}><Tree x={260} y={800} s={0.7} bare /><Tree x={1700} y={790} s={0.6} bare seed={2} /></Steppe>},
        {depth: 1, node: <AbsoluteFill style={{filter: 'brightness(0.18) saturate(0)'}}>
          {[[540, LOOK.oru], [700, LOOK.neka], [820, LOOK.tali], [1020, LOOK.sena], [1160, LOOK.hunter2], [1300, LOOK.woman2]].map(([x, l], i) =>
            <Person key={i} x={x as number} y={930 + (i % 2) * 8} s={i === 2 ? 0.22 : 0.3} look={l as any} pose="down" seed={i} />)}</AbsoluteFill>},
      ]} />
      {qs.map((t, i) => { const at = P(L, 'k05', 0.02 + i * 0.32); const k = pop(f, at, 16); if (f < at) return null;
        return <div key={i} style={{position: 'absolute', left: 140 + i * 40, top: 160 + i * 130, opacity: k, transform: `translateX(${(1 - k) * -60}px)`, padding: '18px 34px', borderRadius: 18, background: 'rgba(14,8,6,0.72)', border: '2px solid rgba(243,200,140,0.5)',
          fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text}}><span style={{color: T.gold, marginRight: 18}}>?</span>{t}</div>; })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: love becomes connected to land, wealth, inheritance, power
export const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const sweep = ramp(f, 4, A(L, 'k07', 0), easeOut);
  const links = ['LAND', 'WEALTH', 'INHERITANCE', 'POWER'];
  return (
    <AbsoluteFill>
      <DarkBg tint="90,60,30" grid={false} seed="c4" />
      <Svg>
        {/* the long empty time band: 300,000 years of no paperwork */}
        <rect x={120} y={560} width={1680} height={40} rx={20} fill="rgba(243,228,196,0.08)" />
        <rect x={120} y={560} width={1680 * sweep} height={40} rx={20} fill="url(#c4g)" />
        <defs><linearGradient id="c4g" x1="0" x2="1"><stop offset="0" stopColor="#6a4422" /><stop offset="0.97" stopColor="#c98a3a" /><stop offset="1" stopColor="#f2c14e" /></linearGradient></defs>
        {Array.from({length: 26}).map((_, i) => { const x = 160 + i * 62; return x < 120 + 1680 * sweep ? <g key={i} opacity={0.55}>
          <circle cx={x} cy={520 - (i % 3) * 8} r={6} fill="#ffb35a" /><path d={`M ${x - 6} 506 q 6 -14 12 0`} stroke="#ffb35a" strokeWidth={3} fill="none" /></g> : null; })}
        <text x={120} y={650} fontFamily={F.head} fontWeight={800} fontSize={24} fill="#c6b08a" letterSpacing={3} opacity={sweep}>300,000 YEARS AGO</text>
        <text x={1800} y={650} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={24} fill={T.gold} letterSpacing={3} opacity={sweep}>TODAY</text>
        <g opacity={ramp(f, A(L, 'k07', -4), A(L, 'k07', 10))}>
          <Heart x={960} y={330} s={0.7 + 0.04 * Math.sin(f / 7)} />
          {links.map((t, i) => { const at = P(L, 'k07', 0.32 + i * 0.12); const k = pop(f, at, 14); const x = 360 + i * 400; const y = 830;
            return f < at ? null : <g key={t} opacity={k}>
              <path d={`M 960 380 Q ${(960 + x) / 2} ${560} ${x} ${y - 60}`} stroke="#f2c14e" strokeWidth={5} fill="none" strokeDasharray="12 10" pathLength={100} style={{strokeDasharray: `${k * 100} 100`}} />
              <circle cx={x} cy={y} r={56 * k} fill="rgba(20,14,8,0.9)" stroke="#f2c14e" strokeWidth={4} />
              {i === 0 && <Field x={x - 40} y={y + 10} w={80} rows={2} grow={1} seed="c4f" />}
              {i === 1 && <Coin x={x} y={y} r={30} label="$" />}
              {i === 2 && <ClayTablet x={x} y={y} w={56} h={70} p={1} seed="c4t" />}
              {i === 3 && <Crown x={x} y={y + 26} s={0.5} />}
              <text x={x} y={y + 100} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={T.text} letterSpacing={3}>{t}</text></g>; })}
        </g>
      </Svg>
      <Lower at={A(L, 'k06', 10)} out={A(L, 'k07', -8)} kicker="for most of human history" text="no legal system for relationships" color={T.gold} y={160} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 5: when did that happen? (title beat)
export const Cold5: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const t = ramp(f, A(L, 'k09', 0), A(L, 'k09', 30), easeOut);
  return (
    <AbsoluteFill style={{background: '#060403'}}>
      <Svg><Fire x={960} y={900} s={0.55} k={0.8} />
        <g transform={`translate(960,${560 - t * 40}) scale(${1.6 + f * 0.002})`}><Ring x={0} y={0} s={1} glow={0.6 + 0.4 * Math.sin(f / 9)} /></g></Svg>
      <FireGlow x={960} y={820} r={600} k={0.8} />
      <Hush at={P(L, 'k08', 0.6)} out={d} k={0.35} />
      <Statement text="When did that happen?" at={A(L, 'k08', 2)} out={A(L, 'k09', -8)} y={170} size={70} hi={['when']} />
      <Statement text="Was marriage originally about love at all?" at={A(L, 'k09', 2)} y={170} size={66} hi={['love']} hiColor="#ff8aa8" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: ramp(f, P(L, 'k09', 0.5), B(L, 'k09')), fontFamily: F.head, fontWeight: 900, fontSize: 48, letterSpacing: 16, color: '#fff4dc', textShadow: '0 0 30px rgba(255,170,80,0.6)'}}>BEFORE MARRIAGE.</div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 paper trail today
export const Paper: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const items: [string, number][] = [['LICENSE', 0.08], ['CERTIFICATE', 0.17], ['SHARED BANK ACCOUNT', 0.27], ['SHARED MORTGAGE', 0.4], ['RING = 2 MONTHS OF SAVINGS?', 0.58]];
  const half = ramp(f, A(L, 'a02', 0), P(L, 'a02', 0.4));
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,100" seed="pa" />
      <Depth ks={[[0, 960, 540, 1.08], [A(L, 'a02'), 1260, 540, 1.0], [d, 1300, 560, 1.04]]} layers={[
        {depth: 1, node: <Svg>
          <rect x={200} y={760} width={1520} height={40} rx={8} fill="#4a3426" stroke={INK} strokeWidth={6} />
          <g opacity={pop(f, P(L, 'a01', 0.08))}><Doc x={420} y={560} w={300} h={380} title="MARRIAGE LICENSE" lines={5} rot={-6} /></g>
          <g opacity={pop(f, P(L, 'a01', 0.17))}><Doc x={720} y={540} w={320} h={400} title="CERTIFICATE" lines={6} rot={3} stamp="REGISTERED" stampO={pop(f, P(L, 'a01', 0.22))} /></g>
          <g opacity={pop(f, P(L, 'a01', 0.27))} transform="translate(1020,640) rotate(-8)"><rect x={-130} y={-80} width={260} height={160} rx={16} fill="#2a5a8a" stroke={INK} strokeWidth={6} /><rect x={-100} y={-40} width={50} height={36} rx={6} fill="#f2c14e" /><text x={-100} y={50} fontFamily={F.mono} fontSize={22} fill="#e8eef8">•••• 2 NAMES</text></g>
          <g opacity={pop(f, P(L, 'a01', 0.4))}><SplitHouse x={1320} y={750} s={0.7} lit={0.6} /></g>
          <g opacity={pop(f, P(L, 'a01', 0.58))}><Ring x={1580} y={680} s={0.6} glow={0.6} /></g>
        </Svg>},
      ]} />
      {items.map(([t, fr], i) => { const at = P(L, 'a01', fr); const k = pop(f, at, 12); return f < at ? null :
        <div key={t} style={{position: 'absolute', left: 200 + i * 300, top: 170 + (i % 2) * 54, opacity: k * (1 - half), transform: `translateY(${(1 - k) * 20}px)`, fontFamily: F.head, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: T.gold, whiteSpace: 'nowrap'}}>{t}</div>; })}
      <div style={{position: 'absolute', left: 1180, top: 240, opacity: half, width: 620}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: T.muted}}>US ADULTS MARRIED</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.text, lineHeight: 1}}>≈ <Counter f0={A(L, 'a02', 6)} f1={A(L, 'a02', 50)} to={51} fmt={(v) => Math.round(v) + '%'} /></div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: '#c6d0de', marginTop: 8}}>almost every one registered by a government</div>
      </div>
      <Src at={A(L, 'a02', 10)} text="Pew Research Center 2023 (US Census data)" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 deep time: writing = the last 2%
export const Deep: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const p = ramp(f, 0, A(L, 'a03', 10), easeOut); const zoom = ramp(f, A(L, 'a05', 0), P(L, 'a05', 0.5), easeOut);
  const w = 1600; const wr = (5000 / 300000) * w;
  return (
    <AbsoluteFill>
      <DarkBg tint="60,50,30" grid={false} seed="de" />
      <Svg style={{transform: `scale(${1.04 - f * 0.00008})`}}>
        <g>
          <rect x={160} y={520} width={w * p} height={60} rx={10} fill="#7a5a36" />
          {Array.from({length: 40}).map((_, i) => { const x = 180 + i * 40; return x < 160 + w * p ? <circle key={i} cx={x} cy={550} r={5} fill="#c9a26a" opacity={0.6} /> : null; })}
          <rect x={160 + w - wr} y={520} width={wr} height={60} fill="#6fc8ff" opacity={ramp(f, A(L, 'a03', 0), A(L, 'a03', 20))} />
          <text x={160} y={630} fontFamily={F.head} fontWeight={800} fontSize={26} fill="#c6b08a" opacity={p}>300,000 years of Homo sapiens</text>
          <g opacity={ramp(f, A(L, 'a03', 10), A(L, 'a03', 30)) * (1 - zoom)}><line x1={160 + w - wr / 2} y1={500} x2={160 + w - wr / 2} y2={440} stroke="#6fc8ff" strokeWidth={4} />
            <text x={160 + w - 10} y={420} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={30} fill="#6fc8ff">writing ≈ 5,000 years</text></g>
          <g opacity={zoom}>
            <rect x={156} y={510} width={(w - wr) * zoom} height={80} rx={12} fill="none" stroke={T.gold} strokeWidth={5} />
            <path d={`M 160 700 L 160 720 L ${160 + (w - wr) * zoom} 720 L ${160 + (w - wr) * zoom} 700`} stroke={T.gold} strokeWidth={4} fill="none" />
            <text x={160 + (w - wr) / 2} y={780} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.gold}>no writing · no governments · no paperwork</text>
          </g>
        </g>
      </Svg>
      <Statement text="Writing is only about 5,000 years old." at={A(L, 'a03', 4)} out={A(L, 'a04', -6)} y={170} size={60} hi={['5,000']} hiColor="#6fc8ff" />
      <Big at={A(L, 'a05', 10)} y={170} text="98%+" sub="of our history: no certificates, no officials" color={T.gold} size={140} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 four kinds of clues
export const Evid: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const k: [any, string, string][] = [['arch', 'a07', 'bones · graves · tools · jewelry'], ['anth', 'a08', 'hunter-gatherers living today'], ['hyp', 'a09', 'educated guesses, still being tested'], ['write', 'a10', 'only the last ~5,000 years']];
  const myth = A(L, 'a11', 0);
  return (
    <AbsoluteFill>
      <DarkBg tint="70,50,30" seed="ev" />
      <Statement text="A detective story. Four kinds of clues." at={A(L, 'a06', 4)} out={myth - 6} y={160} size={56} hi={['detective']} />
      <AbsoluteFill style={{opacity: 1 - ramp(f, myth, myth + 14), transform: `scale(${1 + f * 0.00008})`}}>
        {k.map(([kind, id, sub], i) => { const at = A(L, id, -4); const t = pop(f, Math.min(at, A(L, 'a06', 20) + i * 8), 16); const hi = io(f, A(L, id, 0), B(L, id, 0));
          return <EvCard key={kind} kind={kind} x={300 + i * 440} y={380} t={t} hi={hi} sub={sub} />; })}
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: ramp(f, myth, myth + 14)}}>
        <Svg>
          <g transform="translate(960,640)">
            <rect x={-420} y={-300} width={840} height={440} rx={20} fill="#1e160e" stroke="#6a5030" strokeWidth={4} />
            <text x={0} y={-230} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#c6b08a" letterSpacing={4}>"CAVEMAN" CLICHÉS</text>
            {['grunting brutes with clubs', 'one man, many wives', '"stone age" = no feelings'].map((t, i) => <text key={i} x={0} y={-130 + i * 80} textAnchor="middle" fontFamily={F.body} fontWeight={700} fontSize={40} fill={T.text}>{t}</text>)}
          </g>
        </Svg>
        <Stamp x={960} y={560} at={P(L, 'a11', 0.55)} text="MOSTLY MADE UP" color={T.red} size={90} rot={-8} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 the family from before
export const Family: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 520, 1.25], [A(L, 'a13', 0), 960, 540, 1.0], [d, 1000, 560, 1.08]]} dof={1.2} layers={[
        {depth: 0.15, node: <Steppe pal={PAL.day} seed="fa" sun={[1600, 220, 34]} snowField={0.4} clouds={0.7}>
          <Beast kind="mammoth" x={1500} y={700} s={0.32} walk={0.5} /><Beast kind="mammoth" x={1700} y={712} s={0.26} walk={0.5} seed={2} />
          <Hut x={360} y={800} s={0.6} bones /><Hut x={1140} y={796} s={0.45} seed={3} /></Steppe>},
        {depth: 1, node: <>
          <Person x={560} y={960} s={0.36} look={LOOK.oru} pose="hips" seed={1} />
          <Person x={800} y={965} s={0.34} look={LOOK.neka} pose="wave" seed={2} />
          <Person x={1010} y={970} s={0.24} look={LOOK.tali} pose="wave" mouth="grin" seed={3} />
          <Person x={1240} y={968} s={0.33} look={LOOK.sena} pose="down" seed={4} flip />
        </>},
      ]} />
      <NameTag x={560} y={540} at={P(L, 'a13', 0.45)} out={A(L, 'a14', -4)} name="Oru" sub="father" />
      <NameTag x={800} y={560} at={P(L, 'a13', 0.38)} out={A(L, 'a14', -4)} name="Neka" sub="mother" />
      <NameTag x={1240} y={560} at={P(L, 'a13', 0.75)} out={A(L, 'a14', -4)} name="Sena" sub="grandmother" />
      <NameTag x={1010} y={680} at={A(L, 'a14', 0)} name="Tali" sub="age 8" color={T.green} />
      <Lower at={A(L, 'a13', 6)} out={A(L, 'a14', -6)} kicker="30,000 years ago" text="the steppe of Ice Age Europe" color={T.gold} y={160} />
      <ReconTag /><Ill at={10} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 Tali is 18 now
export const Tali: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame(); const g = ramp(f, P(L, 'a15', 0.05), P(L, 'a15', 0.3), easeOut); const age = Math.round(8 + g * 10);
  return (
    <AbsoluteFill>
      <Depth ks={[[0, 960, 560, 1.0], [A(L, 'a16'), 960, 500, 1.35], [d, 960, 480, 1.45]]} layers={[
        {depth: 0.2, node: <Steppe pal={PAL.golden} seed="ta" sun={[1500, 520, 40]} clouds={0.5}><Tree x={360} y={790} s={0.6} /><Hut x={1560} y={800} s={0.4} /></Steppe>},
        {depth: 1, node: <>
          <Person x={960} y={980} s={0.24 + g * 0.13} look={LOOK.tali} pose="down" seed={3} o={1 - g} />
          <Person x={960} y={980} s={0.24 + g * 0.13} look={TALI18} pose="down" mouth="smile" gaze={0.6} seed={3} o={g} />
        </>},
      ]} />
      <LightPool x={1500} y={520} r={700} o={0.35} color="255,200,120" />
      <div style={{position: 'absolute', left: 1240, top: 300, opacity: io(f, 6, A(L, 'a16', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: T.muted}}>TALI · AGE</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, lineHeight: 1}}>{age}</div>
      </div>
      <Statement text="Who will she share her life with?" at={A(L, 'a16', 2)} y={160} size={66} hi={['share']} hiColor="#ff8aa8" />
      <ReconTag />
    </AbsoluteFill>
  );
};

export const SCENES0: Record<string, React.FC<SP>> = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, cold5: Cold5, paper: Paper, deep: Deep, evid: Evid, family: Family, tali: Tali};
export const _s0 = [random, easeOutBack, clamp01, Beads, Stars, EvTag];
