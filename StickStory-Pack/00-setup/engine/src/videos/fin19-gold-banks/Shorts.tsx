// fin19 Shorts (9:16, no captions, mouths follow the voice), "one chicken" parable style:
// S1 "One gold bar" (panic sellers / holders / buyers = central banks), S2 "Three vaults" (only-dollars / buyers / sellers).
// CTA end card (ctx19) WITHOUT a thumbnail image (owner rule). Fictional characters only; numbers ≈ WGC / market reports, Dec 4 2026.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile} from 'remotion';
import {clamp, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {Swipe} from '../fin08-nvidia/kit';
import {PriceChart} from '../fin14-gold/kit';
import {Badge, Bar, Basket, Big, Drawer, FINN19 as FINN, G, GOLD, INK, mkT, Moth, Pile, Pop, RED, RUTH19 as RUTH, SHORT1, SHORT2, SvgText, Taco, Track, TYLER19 as TYLER, useTalkT, Vault, Who} from './kit';

export const S1_DUR = SHORT1.duration + 0.4, S2_DUR = SHORT2.duration + 0.4;
const Cta: React.FC<{t: number; env: number[]}> = ({t, env}) => { const {s, f, fr, fps} = useSec(); if (s < t) return null; const p = spring({frame: f - fr(t), fps, config: {damping: 11, stiffness: 140}}); const bob = Math.sin(s * 5) * 14;
  const tr = {duration: 99, lines: [{id: 'c', who: 'finn', t, t2: t + 99, text: ''}], env};
  const txt = (top: number, size: number, c: string, d: number, children: React.ReactNode) => <div style={{position: 'absolute', left: 40, width: 1000, top, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: c, WebkitTextStroke: `${size * 0.08}px #000`, paintOrder: 'stroke fill', opacity: prog(s, t + d, 0.3), transform: `scale(${0.85 + 0.15 * prog(s, t + d, 0.3)})`}}>{children}</div>;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2a06 0%, #0a0703 75%)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><Particles w={1080} h={1920} n={60} color="rgba(255,210,90,0.5)" seed="cta19" rise={60} /></svg>
    {txt(130, 84, '#fff', 0, <>WATCH THE<br /><span style={{color: GOLD}}>FULL BREAKDOWN</span></>)}
    <div style={{position: 'absolute', left: 0, width: 1080, top: 380 - bob * 0.6, textAlign: 'center', fontSize: 120, transform: `scale(${p})`}}>⬆️</div>
    {txt(540, 64, '#fff', 0.6, <>TAP THE <span style={{color: '#ff3355'}}>VIDEO LINK</span><br />JUST BELOW OUR<br />VIDEO TITLE</>)}
    {txt(860, 58, '#c9a8ff', 2.6, <>or check our<br /><span style={{color: '#ff7ad9'}}>INSTAGRAM BIO 📲</span></>)}
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><Who id="ctaF" who="finn" tr={tr as any} x={540} y={1460} R={130} L={FINN} clipY={1920} poses={[{t: 0, p: 'point'}, {t: t + 3, p: 'armsUp'}]} exprs={[{t: 0, e: 'happy'}, {t: t + 3, e: 'laugh'}]} /></svg>
  </AbsoluteFill>; };
const win = (s: number, a: number, b: number) => s >= a && s < b;
const Glow: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 34%, ${c} 0%, transparent 60%)`, opacity: 0.5}} />;

// ---------------- Short 1: one gold bar ----------------
export const Short1: React.FC = () => {
  const {s} = useSec(); const tr: Track = SHORT1; const {T} = mkT(tr.lines as any); const cta = T('ctx19');
  const a1 = T('f9a1'), a2 = T('f9a2'), t1 = T('t9a1'), a3 = T('f9a3'), a4 = T('f9a4'), a5 = T('f9a5'), a6 = T('f9a6'), a7 = T('f9a7'), a8 = T('f9a8'); const mid5 = (a5 + T('f9a5', 1)) / 2 - 0.4;
  const pileN = Math.min(10, 1 + Math.floor(Math.max(0, s - a4 - 1.6) * 3));
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#2a1a3a 0%, #140a1c 100%)'}}>
      <Glow c="#ffb020" />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <Particles w={1080} h={1400} n={30} color="rgba(255,210,90,0.35)" seed="s19a" rise={40} />
        {s < a1 && <g><Bar x={540} y={640 + Math.sin(s * 3) * 12} s={3.2 * interpolate(s, [0, 0.3], [0.4, 1], clamp)} r={Math.sin(s * 2) * 4} /><SvgText x={540} y={860} size={64} c={RED}>−35%</SvgText></g>}
        {win(s, a1, a2) && <g>{[220, 540, 860].map((x, i) => <Pop key={i} t={a1 + 0.3 + i * 0.35}><Bar x={x} y={620} s={1.7} /><SvgText x={x} y={530} size={54}>{`${i + 1}`}</SvgText></Pop>)}
          <Pop t={T('f9a1', 0.6)}><g transform="translate(540 790) rotate(-4)"><rect x={-230} y={-55} width={460} height={100} rx={14} fill={GOLD} stroke={INK} strokeWidth={6} /><SvgText x={0} y={22} size={60} c="#fff">$5,600 / oz</SvgText></g></Pop></g>}
        {win(s, a2, t1) && <PriceChart x={140} y={500} w={800} h={300} pts={[[0, 5600], [0.15, 5350], [0.3, 4700], [0.45, 4900], [0.6, 4200], [0.78, 3900], [0.9, 3730], [1, 3650]]} min={3300} max={5800} t={a2} d={2.6} color={GOLD} labels={[[7, '$3,650']]} title="GOLD $/oz · $5,600 (Jan) → Dec 2026" />}
        {win(s, t1, a3) && <g><Bar x={interpolate(s, [t1, t1 + 1.4], [300, 1250], clamp)} y={600 - Math.sin(prog(s, t1, 1.4) * Math.PI) * 140} s={1.8} r={s * 200} /><Pop t={t1 + 0.9}><Taco x={420} y={640} s={2} r={-6} /></Pop></g>}
        {win(s, a3, a4) && <Pop t={a3}><Drawer x={540} y={600} s={1.5} open={prog(s, a3 + 0.2, 0.5)} /><Moth x={760} y={470} s={1.4} /></Pop>}
        {win(s, a4, a5) && <g><Pile x={540} y={820} n={pileN} s={1.1} /><Pop t={a4 + 0.4}><g transform="translate(540 470)"><rect x={-250} y={-50} width={500} height={90} rx={12} fill="#1e2a40" stroke={GOLD} strokeWidth={6} /><SvgText x={0} y={22} size={54} c={GOLD}>🏦 CENTRAL BANKS</SvgText></g></Pop></g>}
        {win(s, a5, a6) && <g><Pop t={a5}><Taco x={270} y={680} s={1.7} wrapper /><SvgText x={270} y={830} size={44}>GROUP 1</SvgText></Pop><Pop t={mid5}><Pile x={790} y={760} n={15} s={0.72} /><SvgText x={790} y={830} size={44} c={GOLD}>GROUP 3</SvgText></Pop></g>}
        {win(s, a6, a7) && <g><Pop t={a6 + 0.2}><Pile x={540} y={560} n={6} s={0.6} /></Pop><Pop t={T('f9a6', 0.55)}><SvgText x={540} y={720} size={150} c={GOLD}>675 TONNES</SvgText><SvgText x={540} y={800} size={40}>central banks · Jan–Sep 2026</SvgText><SvgText x={540} y={860} size={40} c="#c9e8ff">≈ $79 BILLION at today's price</SvgText></Pop></g>}
        {win(s, a7, a8) && <g><Pop t={a7 + 0.2}><Basket x={330} y={680} s={1.6} eggs={5} egg="#9ae07a" wob={3} /><SvgText x={330} y={820} size={46}>DOLLARS</SvgText></Pop><Pop t={T('f9a7', 0.5)}><Basket x={760} y={680} s={1.6} eggs={4} egg={GOLD} /><SvgText x={760} y={820} size={46} c={GOLD}>GOLD</SvgText></Pop></g>}
        {win(s, a8, cta) && <g>{([['SELLERS', 200, '#ff8a8a'], ['HOLDERS', 540, '#c9a8ff'], ['BUYERS', 880, GOLD]] as [string, number, string][]).map(([l, x, c], i) => <Pop key={l} t={T('f9a8', 0.45) + i * 0.6}><rect x={x - 150} y={470} width={300} height={400} rx={18} fill="rgba(0,0,0,0.45)" stroke={c} strokeWidth={6} /><SvgText x={x} y={540} size={50} c={c}>{l}</SvgText>
          {i === 0 ? <Taco x={x} y={700} s={1.2} wrapper /> : i === 1 ? <Drawer x={x} y={710} s={0.7} /> : <Pile x={x} y={790} n={6} s={0.42} />}</Pop>)}<Moth x={880} y={430} s={1.1} /></g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#3a2440" stroke={INK} strokeWidth={8} />
        <Who id="f" who="finn" tr={tr as any} x={190} y={1260} R={118} L={FINN} clipY={1920}
          poses={[{t: 0, p: 'point'}, {t: a1, p: 'present'}, {t: a2, p: 'point'}, {t: a4, p: 'present'}, {t: a6, p: 'armsUp'}, {t: a7, p: 'present'}, {t: a8, p: 'shrug'}]} exprs={[{t: 0, e: 'shock'}, {t: a1, e: 'focused'}, {t: a2, e: 'worried'}, {t: a4, e: 'smirk'}, {t: a6, e: 'happy'}, {t: a7, e: 'focused'}, {t: a8, e: 'smirk'}]} />
        <Who id="t" who="tyler" tr={tr as any} x={540} y={1270} R={108} L={TYLER} clipY={1920} sweat={win(s, a2, a3)}
          poses={[{t: 0, p: 'idle'}, {t: a2, p: 'headGrab'}, {t: t1, p: 'armsUp'}, {t: a3, p: 'idle'}, {t: a5, p: 'shrug'}, {t: a6, p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: a2, e: 'shock'}, {t: a3, e: 'confused'}, {t: a5, e: 'worried'}, {t: a6, e: 'shock'}]} />
        <Who id="r" who="ruth" tr={tr as any} x={890} y={1270} R={108} L={RUTH} clipY={1920}
          poses={[{t: 0, p: 'idle'}, {t: T('r9a1'), p: 'present'}, {t: a4, p: 'idle'}, {t: a8, p: 'point'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r9a1'), e: 'happy'}, {t: a4, e: 'smirk'}]} />
      </svg>
      <Big y={100} t={0.05} t2={a1} text={<>GOLD CRASHED…<br /><span style={{color: GOLD}}>BANKS BUY MORE?!</span></>} color={RED} size={100} />
      <Big y={110} t={a1} t2={a2} text="EVERYONE GETS 1 GOLD BAR" size={96} />
      <Big y={110} t={a2} t2={t1} text="THEN: ABOUT −35% 📉" color={RED} size={100} />
      <Big y={110} t={t1} t2={a3} text="GROUP 1: PANIC SELL 😱" color="#ff8a8a" size={92} />
      <Big y={110} t={a3} t2={a4} text="GROUP 2: HOLD 🧦" color="#c9a8ff" size={110} />
      <Big y={110} t={a4} t2={a5} text="GROUP 3: BUY CHEAP 🏦" color={GOLD} size={100} />
      <Big y={110} t={a5} t2={mid5} text="3 WEEKS LATER…" size={110} />
      <Big y={110} t={mid5} t2={a6} text="MONTHS LATER…" color={GOLD} size={110} />
      <Big y={110} t={a6} t2={a7} text="THIS PART IS REAL" color={G} size={110} />
      <Big y={100} t={a7} t2={a8} text={<>NOT ALL SAVINGS<br />IN ONE MONEY</>} size={96} />
      <Big y={100} t={a8} t2={cta} text={<>GOLD BACK UP?<br /><span style={{color: RED}}>NOBODY KNOWS</span></>} size={96} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT1.env} />
    <Audio src={staticFile('fin19-gold-banks/s1_mix.wav')} />
  </AbsoluteFill>;
};

// ---------------- Short 2: three vaults ----------------
export const Short2: React.FC = () => {
  const {s} = useSec(); const tr: Track = SHORT2; const {T} = mkT(tr.lines as any); const cta = T('ctx19'); const swT = useTalkT(tr, 'swipe');
  const b1 = T('f9b1'), b2 = T('f9b2'), b3 = T('f9b3'), b4 = T('f9b4'), b5 = T('f9b5'), sw = T('s9b1'), b6 = T('f9b6'), b7 = T('f9b7');
  const vx = [200, 540, 880]; const hi = win(s, b2, b3) ? 0 : win(s, b3, b4) ? 1 : win(s, b4, b5) ? 2 : -1;
  return <AbsoluteFill style={{background: '#000'}}>
    {s < cta && <AbsoluteFill style={{background: 'linear-gradient(#0e2a3a 0%, #06121c 100%)'}}>
      <Glow c={hi === 2 ? '#ff4a4a' : hi === 1 ? '#ffc23a' : '#3ad0ff'} />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <Particles w={1080} h={1400} n={24} color="rgba(140,220,255,0.3)" seed="s19b" rise={30} />
        {s < b5 && <g>{vx.map((x, i) => <g key={i} opacity={hi < 0 || hi === i ? 1 : 0.35}><Vault x={x} y={560} s={hi === i ? 0.86 : 0.72} label={s < b1 ? '?' : `${i + 1}`} spin={s * (i === 2 && hi === 2 ? -160 : 40)} glow={hi === i ? (i === 2 ? RED : i === 1 ? GOLD : '#3ad0ff') : undefined} /></g>)}</g>}
        {win(s, b1, b2) && vx.map((x, i) => <Pop key={i} t={b1 + 0.5 + i * 0.3}><SvgText x={x} y={830} size={60} c={G}>$$$</SvgText></Pop>)}
        {win(s, b2, b3) && <Pop t={T('f9b2', 0.5)}><Basket x={660} y={860} s={1.3} eggs={6} egg="#9ae07a" wob={6} /><SvgText x={880} y={860} size={46} c="#ff8a8a">1 BASKET</SvgText></Pop>}
        {win(s, b3, b4) && <g>{[0, 1, 2, 3].map((i) => { const tt = (s - b3 - 0.4 - i * 0.9); if (tt < 0) return null; const p = Math.min(1, tt / 0.8); return <Bar key={i} x={540 + (i % 2 ? 60 : -60) * (1 - p)} y={interpolate(p, [0, 1], [380, 560])} s={0.8} o={1 - Math.max(0, (tt - 0.8) * 3)} />; })}
          <Pop t={T('f9b3', 0.6)}><g transform="translate(540 850)"><rect x={-280} y={-46} width={560} height={84} rx={14} fill="rgba(0,0,0,0.6)" stroke={GOLD} strokeWidth={5} /><SvgText x={0} y={18} size={46} c={GOLD}>OCT BUYERS: CHINA · POLAND</SvgText></g></Pop></g>}
        {win(s, b4, b5) && <g>{[0, 1, 2, 3, 4].map((i) => { const tt = s - b4 - 0.6 - i * 0.7; if (tt < 0) return null; return <Bar key={i} x={880 - tt * 380} y={720} s={0.7} r={-tt * 260} o={Math.max(0, 1 - tt / 2.2)} />; })}
          <Pop t={T('f9b4', 0.45)}><g transform="translate(540 820)"><rect x={-470} y={-50} width={940} height={150} rx={14} fill="rgba(0,0,0,0.65)" stroke={RED} strokeWidth={5} /><SvgText x={0} y={10} size={42} c="#ff8a8a">REPORTED SELLERS: RUSSIA · KAZAKHSTAN · TURKEY</SvgText><SvgText x={0} y={76} size={48} c="#fff">TURKEY ≈ −83 TONNES IN 2026</SvgText></g></Pop></g>}
        {win(s, b5, sw) && <g><PriceChart x={160} y={470} w={760} h={220} pts={[[0, 4300], [0.3, 4100], [0.55, 3950], [0.75, 3800], [1, 3650]]} min={3500} max={4400} t={b5} d={1.6} color={RED} title="GOLD · LAST WEEKS" />
          {(['STRONG DOLLAR 💪', 'RATE HIKE? DEC 9 📈', 'PROFIT-TAKING 💰'] as string[]).map((l, i) => <Pop key={l} t={T('f9b5', [0.3, 0.55, 0.85][i])}><SvgText x={[230, 540, 850][i]} y={[810, 870, 810][i]} size={40} c={['#7ad0ff', '#ffcf3a', G][i]}>{l}</SvgText></Pop>)}</g>}
        {win(s, sw, b6) && <g><g transform={`translate(0 ${interpolate(prog(s, sw - 0.3, 0.4, Easing.out(Easing.back(1.3))), [0, 1], [500, 0])})`}><Swipe x={560} y={720} s={1.15} talk={swT} mood={s > T('r9b1') ? 'shock' : 'sly'} /></g>
          <Pop t={T('r9b1', 0.3)}><g transform="translate(540 560) rotate(-8)"><rect x={-300} y={-60} width={600} height={110} rx={14} fill="rgba(255,255,255,0.9)" stroke={RED} strokeWidth={10} /><SvgText x={0} y={26} size={64} c={RED}>NO GOLD ON CREDIT</SvgText></g></Pop></g>}
        {win(s, b6, b7) && <g><g transform={`translate(540 640) rotate(${-12 * prog(s, b6 + 1.2, 0.8, Easing.out(Easing.back(1.5)))})`} stroke={INK} strokeWidth={8}><line x1={-330} x2={330} strokeWidth={14} strokeLinecap="round" />
            <g transform="translate(-280 0)"><line y2={80} /><path d="M-110,80 L110,80 L80,120 L-80,120Z" fill="#8a96a8" /><Pile x={0} y={60} n={6} s={0.4} /><SvgText x={0} y={170} size={48} c={G}>BUY</SvgText></g>
            <g transform="translate(280 0)"><line y2={80} /><path d="M-110,80 L110,80 L80,120 L-80,120Z" fill="#8a96a8" /><Bar x={0} y={60} s={0.5} /><SvgText x={0} y={170} size={48} c="#ff8a8a">SELL</SvgText></g></g>
          <rect x={518} y={640} width={44} height={240} fill="#5a6474" stroke={INK} strokeWidth={6} /><Pop t={T('f9b6', 0.6)}><SvgText x={540} y={480} size={84} c={G}>+40 t NET · OCTOBER</SvgText></Pop></g>}
        {win(s, b7, cta) && <g><Pop t={b7}><Basket x={200} y={760} s={1.1} eggs={6} egg="#9ae07a" /><SvgText x={200} y={860} size={40}>ONE</SvgText></Pop><Pop t={T('f9b7', 0.15)}><Basket x={540} y={760} s={1.1} eggs={3} egg="#ff8a8a" wob={12} /><SvgText x={540} y={860} size={40} c="#ff8a8a">PANIC</SvgText></Pop>
          <Pop t={T('f9b7', 0.32)}>{[0, 1, 2].map((i) => <Basket key={i} x={810 + (i - 1) * 90} y={720 + (i % 2) * 50} s={0.55} eggs={3} egg={[G, GOLD, '#fff6e6'][i]} />)}<SvgText x={860} y={860} size={40} c={GOLD}>MANY</SvgText></Pop><Moth x={560} y={600} s={1.2} /></g>}
        <rect x={0} y={1400} width={1080} height={520} fill="#173040" stroke={INK} strokeWidth={8} />
        <Who id="f" who="finn" tr={tr as any} x={290} y={1250} R={135} L={FINN} clipY={1920}
          poses={[{t: 0, p: 'shrug'}, {t: b1, p: 'present'}, {t: b2, p: 'point'}, {t: b4, p: 'present'}, {t: b5, p: 'point'}, {t: sw, p: 'idle'}, {t: b6, p: 'armsUp'}, {t: b7, p: 'present'}]} exprs={[{t: 0, e: 'confused'}, {t: b1, e: 'focused'}, {t: b4, e: 'worried'}, {t: b5, e: 'focused'}, {t: sw, e: 'shock'}, {t: b6, e: 'happy'}, {t: b7, e: 'smirk'}]} />
        <Who id="r" who="ruth" tr={tr as any} x={800} y={1260} R={122} L={RUTH} clipY={1920}
          poses={[{t: 0, p: 'idle'}, {t: b4, p: 'headGrab'}, {t: b5, p: 'idle'}, {t: T('r9b1'), p: 'point'}, {t: b6, p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: b4, e: 'worried'}, {t: b5, e: 'focused'}, {t: sw, e: 'confused'}, {t: T('r9b1'), e: 'angry'}, {t: b6, e: 'happy'}]} />
      </svg>
      <Big y={100} t={0.05} t2={b1} text={<>GOLD CRASHED.<br /><span style={{color: RED}}>WHO'S DUMPING IT?</span></>} size={100} />
      <Big y={110} t={b1} t2={b2} text="3 COUNTRIES · 3 VAULTS" size={100} />
      <Big y={110} t={b2} t2={b3} text="VAULT 1: ONLY DOLLARS 💵" color="#7ad0ff" size={90} />
      <Big y={100} t={b3} t2={b4} text={<>VAULT 2: BUYS GOLD<br />EVERY MONTH</>} color={GOLD} size={92} />
      <Big y={100} t={b4} t2={b5} text={<>VAULT 3: SELLS<br />FOR CASH 🚨</>} color="#ff8a8a" size={100} />
      <Big y={110} t={b5} t2={sw} text="WHY GOLD DROPPED 📉" size={104} />
      <Big y={110} t={sw} t2={b6} text="BUY THE DIP ON CREDIT?! ❌" color={RED} size={86} />
      <Big y={110} t={b6} t2={b7} text="TWIST: BUYERS STILL WIN" color={G} size={92} />
      <Big y={110} t={b7} t2={cta} text="NOT FINANCIAL ADVICE · I'M 14" color="#fff" size={80} />
      <Badge x={30} y={30} />
    </AbsoluteFill>}
    <Cta t={cta - 0.1} env={SHORT2.env} />
    <Audio src={staticFile('fin19-gold-banks/s2_mix.wav')} />
  </AbsoluteFill>;
};
