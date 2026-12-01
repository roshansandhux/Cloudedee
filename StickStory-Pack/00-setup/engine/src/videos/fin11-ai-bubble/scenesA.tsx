// fin11 scenes A: open on the thumbnail scene (tech boss inflating Bubbles over a data-center skyline), studio intro, Tyler's lemonade stand
// (what a bubble is), the spending (money hose → data centers), the trillion promises (contracts), the money circle (Nvidia ⇄ OpenAI + pizza),
// the revenue gap (seesaw). Every speaker on screen; mouths follow the voice; facts live in in-scene signs (no captions).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, Flash, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Sparkle, Tag} from '../../styles/stickstory/fx';
import {DataCenter, Money, Slam} from '../ai-trillion-day/kit';
import {Gigi} from '../fin08-nvidia/kit';
import {BigNum, BOSS, Bubbles, Card, ChapterCard, FINN11, Floor, G, GOLD, hold, INK, Moth, RED, RUTH11, Sign, T, T2, TYLER11, useTalk, W, Who} from './kit';

const Pump: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => { const {s} = useSec(); const p = Math.abs(Math.sin((s - t) * 4)); return <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
  <rect x={-30} y={-140 + p * 40} width={60} height={160} rx={10} fill="#c9ccd6" /><rect x={-80} y={-160 + p * 40} width={160} height={26} rx={10} fill="#5a5a6a" /><rect x={-50} y={20} width={100} height={60} rx={10} fill="#3a3a48" /></g>; };
const Skyline: React.FC<{glow?: string; n?: number}> = ({glow = G, n = 9}) => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${-100 + i * 260} ${820 - (i % 3) * 30}) scale(${0.45 + (i % 3) * 0.08})`}><DataCenter w={520} glow={glow} /></g>)}</svg>;

// ================= OPEN – the thumbnail scene =================
export const OpenScene: React.FC = () => {
  const {s} = useSec(); const bt = useTalk('bubbles'); const grow = 0.75 + prog(s, 0.2, T('f202'), Easing.out(Easing.quad)) * 0.45;
  const cam: K[] = [{t: 0, x: 960, y: 500, z: 1.0}, {t: T('b201'), x: 1150, y: 430, z: 1.2}, {t: T('f202'), x: 960, y: 520, z: 1.0}, {t: T('f203'), x: 700, y: 540, z: 1.2}, {t: T('b202'), x: 1150, y: 430, z: 1.2}];
  return <AbsoluteFill style={{background: '#030806'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 55% 45%, #0e3a2a 0%, #04120c 60%, #010403 100%)'}} />
      <Depth d={1.5}><Skyline /></Depth>
      <Floor y={860} c="#06140c" top="#0e2a18" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Particles w={1920} h={1080} n={40} color="rgba(118,255,58,0.35)" seed="op" rise={30} />
        <Bubbles x={1180} y={360} s={grow} talk={bt} mood={s > T('b202') ? 'worried' : 'happy'} stretch={grow - 0.8} id="b0" />
        <path d={`M840,690 Q${930 + Math.sin(s * 3) * 10},640 ${1180 - 220 * grow},${360 + 120 * grow}`} stroke="#c9ccd6" strokeWidth={14} fill="none" />
        <Pump x={820} y={760} t={0} />
        <Who id="boss" x={640} y={600} R={92} L={BOSS} clipY={1080} poses={[{t: 0, p: 'armsUp'}, {t: T('f203'), p: 'present'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f203'), e: 'smirk'}]} />
        <Who id="f0" who="finn" x={300} y={640} R={84} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('b201'), p: 'idle'}, {t: T('f202'), p: 'point'}, {t: T('f203'), p: 'shrug'}, {t: T('b202'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f203'), e: 'worried'}]} />
        <Sign x={1600} y={760} text={`$730 BILLION / YEAR`} w={520} c={GOLD} size={38} r={-4} t={W('f201', 'seven hundred')} />
        {s > T('f202') && <Sign x={1630} y={880} text="~$1 TRILLION IN DEALS" w={560} c="#fffdf4" size={36} r={3} t={W('f202', 'one trillion')} />}
        {s > T('b202') && <g transform={`translate(${1500 + Math.sin(s * 5) * 8} 200) rotate(-30)`}><path d="M0,0 L120,0" stroke="#c9ccd6" strokeWidth={8} /><circle cx={130} cy={0} r={14} fill={RED} stroke={INK} strokeWidth={4} /></g>}
      </svg>
    </Cam>
    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', opacity: interpolate(s, [0, 0.3, T('f202'), T('f202') + 0.4], [0, 1, 1, 0], clamp)}}>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>AI </span>
      <span style={{fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: '#fff', background: RED, padding: '0 20px', borderRadius: 10, border: '6px solid #000'}}>BUBBLE?</span></div>
    {s > T('f203') && <Label2 t={T('f203') + 0.2} text="future of the world… or a bubble? 🤔" />}
  </AbsoluteFill>;
};
const Label2: React.FC<{t: number; text: string; y?: number; c?: string}> = ({t, text, y = 120, c = GOLD}) => { const {s} = useSec(); const p = prog(s, t, 0.3);
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: p, fontFamily: S.hand, fontWeight: 700, fontSize: 56, color: c, textShadow: '0 4px 0 #000'}}>{text}</div>; };

// ================= INTRO =================
export const Intro: React.FC = () => {
  const {s} = useSec(); const t0 = T('f204'); const agenda = s >= T('f205');
  const cam: K[] = [{t: t0 - 0.3, x: 900, y: 540, z: 1.15}, {t: T('f205'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#14080a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#2a1424 0%, #1a0c18 60%, #0c060c 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 173) % 2200 - 140} cy={(i * 97) % 700 + 60} r={20 + (i % 4) * 14} fill="none" stroke="#c99bff" strokeWidth={3} opacity={0.25 + 0.15 * Math.sin(s * 2 + i)} />)}</svg></Depth>
      <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: '0 0 20px #ff7a2a, 0 0 50px #ff7a2a'}}>FINNOMICS</div>
      <div style={{position: 'absolute', left: 960, top: 220, width: 780, height: 460, borderRadius: 20, background: '#0e0a12', border: `10px solid ${agenda ? GOLD : '#ff7a2a'}`}}>
        {!agenda && <svg width={760} height={440} style={{position: 'absolute'}}><rect x={250} y={250} width={260} height={150} rx={60} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={380} y={180} s={2.2} /><text x={380} y={420} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>100% cash · 0% AI</text></svg>}
        {agenda && <div style={{padding: '34px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: '#fff', lineHeight: 1.5}}>{['💸 who is SPENDING it', '💳 who is BORROWING it', '💰 who is EARNING it', '📜 what HISTORY says'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f205') + 0.4 + i * 0.7, 0.3)}}>{x}</div>)}</div>}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="f1" who="finn" x={560} y={600} R={100} L={FINN11} clipY={790} poses={[{t: 0, p: 'present'}, {t: W('f204', 'not financial'), p: 'shrug'}, {t: T('f205'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: W('f204', 'not financial'), e: 'laugh'}, {t: T('f205'), e: 'focused'}]} />
        <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#3a1e2a" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#5a2e40" stroke={INK} strokeWidth={6} />
      </svg>
    </Cam>
    {s > W('f204', 'not financial') && s < T('f205') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14)" t={W('f204', 'not financial') + 0.1} cps={24} color={RED} size={44} />}
  </AbsoluteFill>;
};

// ================= CH1 – the lemonade stand =================
export const LemonScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f206'); const price = s < T('t202') ? 1 : s < W('t202', 'hundred') ? 50 : s < W('t202', 'thousand') ? 100 : 1000; const crowd = prog(s, T('f207'), 1.5);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t201'), x: 1100, y: 520, z: 1.2}, {t: T('f207'), x: 960, y: 540, z: 1.0}, {t: T('t202'), x: 1100, y: 500, z: 1.2}, {t: T('f208'), x: 960, y: 540, z: 1.0}, {t: T('r201'), x: 1300, y: 520, z: 1.2}];
  return <AbsoluteFill style={{background: '#8fd0ff'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#7ac4ff 0%, #c8ecff 60%, #e8f8ff 100%)'}} />
      <Depth d={1.5}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><circle cx={1650} cy={140} r={70} fill="#fff3a0" />{[[300, 160], [900, 110], [1400, 210]].map(([x, y]) => <g key={x} fill="#fff"><ellipse cx={x} cy={y} rx={110} ry={34} /><circle cx={x - 40} cy={y - 24} r={40} /><circle cx={x + 30} cy={y - 34} r={50} /></g>)}
        {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-100 + i * 420} 520)`} stroke={INK} strokeWidth={5}><rect x={0} y={0} width={260} height={220} fill={['#ffd8a8', '#d8e8ff', '#ffe8f0'][i % 3]} /><path d="M-20,0 L130,-110 L280,0Z" fill="#c25a3a" /><rect x={100} y={120} width={60} height={100} fill="#7a4a2a" /></g>)}</svg></Depth>
      <Floor y={840} c="#7ac45a" top="#9ae07a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1180 840)" stroke={INK} strokeWidth={7}><rect x={-230} y={-260} width={460} height={260} fill="#fff3c0" /><rect x={-260} y={-300} width={520} height={60} fill="#f0c93a" /><text y={-255} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill={INK} stroke="none">TYLER'S LEMONADE</text>
          {[-120, 0, 120].map((x) => <g key={x} transform={`translate(${x} -60)`}><path d="M-26,-60 L26,-60 L20,0 L-20,0Z" fill="#fff8a0" /><circle cx={0} cy={-70} r={10} fill="#ffe14a" /></g>)}</g>
        <g transform="translate(1180 700)"><Sign x={0} y={0} text={`1 CUP = $1`} w={260} c="#fffdf4" size={38} /></g>
        {s > T('t202') && <g transform="translate(1640 420)"><rect x={-180} y={-110} width={360} height={220} rx={14} fill="#0a0c12" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">1% OF THE STAND</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill={G}>${price.toLocaleString('en-US')}</text></g>}
        {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${520 + i * 66 - (1 - crowd) * 1000} ${840})`} opacity={crowd}><circle cy={-150} r={34} fill={['#ffd8b0', '#c98a5e', '#f2c08f'][i % 3]} stroke={INK} strokeWidth={5} /><rect x={-30} y={-116} width={60} height={110} rx={20} fill={['#3f8cff', '#e5302f', '#2f9a5a', '#8a3a6a'][i % 4]} stroke={INK} strokeWidth={5} /><text y={-200} textAnchor="middle" fontSize={34}>💵</text></g>)}
        <Who id="t1" who="tyler" x={1180} y={440} R={80} L={TYLER11} clipY={540} poses={[{t: 0, p: 'present'}, {t: T('t202'), p: 'armsUp'}, {t: T('f208'), p: 'idle'}]} exprs={[{t: 0, e: 'happy'}, {t: T('t202'), e: 'laugh'}, {t: T('f209'), e: 'worried'}]} />
        <Who id="f2" who="finn" x={300} y={620} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('t201'), p: 'idle'}, {t: T('f207'), p: 'point'}, {t: T('f208'), p: 'think'}, {t: T('f209'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f208'), e: 'focused'}, {t: T('f209'), e: 'smirk'}]} />
        {s > T('r201') - 0.4 && <g transform={`translate(${interpolate(prog(s, T('r201') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r1" who="ruth" x={1680} y={630} R={84} L={RUTH11} clipY={1080} poses={[{t: 0, p: 'holdCup'}, {t: W('r201', 'poof'), p: 'shrug'}]} exprs={[{t: 0, e: 'smirk'}, {t: W('r201', 'poof'), e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={1} year="BUBBLE?" title="WHAT EVEN IS A BUBBLE" color={GOLD} />
    {s > T('f209') && s < T('r201') && <Card x={980} y={130} w={820} t={T('f209') + 0.2} title="BUBBLE = 🫧" color={RED} size={44}><div>price goes up because people</div><div>EXPECT the price to go up</div><div style={{color: GOLD, opacity: prog(s, W('f209', 'how much'), 0.3)}}>…until: how much lemonade? 🍋</div></Card>}
  </AbsoluteFill>;
};

// ================= CH2 – the spending =================
export const SpendScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f210'); const gt = useTalk('gigi'); const bars = s < T('f212');
  const cos: [string, number, string][] = [['AMAZON', 220, '#ff9a3c'], ['ALPHABET', 200, '#3f8cff'], ['MICROSOFT', 170, '#2fd0c0'], ['META', 140, '#9a6aff']];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t203'), x: 760, y: 540, z: 1.2}, {t: T('f213'), x: 960, y: 540, z: 1.0}, {t: T('g201'), x: 1250, y: 520, z: 1.15}, {t: T('f214'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#050810'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 60% 40%, #10204a 0%, #050814 70%)'}} />
      {!bars && <Depth d={1.3}><Skyline glow="#3fd0ff" n={8} /></Depth>}
      <Floor y={860} c="#0c1224" top="#1a2448" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {bars && <g transform="translate(760 820)">{cos.map(([n, v, c], i) => { const h = v * 2.4 * prog(s, t0 + 0.5 + i * 0.3, 0.7, Easing.out(Easing.cubic)); return <g key={n} transform={`translate(${i * 220} 0)`}><rect x={-70} y={-h} width={140} height={h} rx={10} fill={c} stroke={INK} strokeWidth={6} /><text y={-h - 20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#fff">~${v}B</text><text y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#cfd8e8">{n}</text></g>; })}</g>}
        {!bars && <g>{Array.from({length: 18}, (_, i) => { const u = ((s * 0.8 + i / 18) % 1); return <text key={i} x={460 + u * 900} y={430 - Math.sin(u * Math.PI) * 160} fontSize={50}>💵</text>; })}
          <g transform="translate(440 470) rotate(-10)" stroke={INK} strokeWidth={6}><rect x={-80} y={-34} width={160} height={68} rx={20} fill="#c9ccd6" /><circle cx={-80} cy={0} r={40} fill="#5a5a6a" /></g></g>}
        {s > T('g201') - 0.3 && s < T('f214') && <Gigi x={1640} y={520} s={0.42} talk={gt} />}
        <Who id="f3" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f211'), p: 'point'}, {t: T('f212'), p: 'armsUp'}, {t: T('t203'), p: 'idle'}, {t: T('f213'), p: 'present'}, {t: T('g201'), p: 'idle'}, {t: T('f214'), p: 'think'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f212'), e: 'shock'}, {t: T('f213'), e: 'focused'}]} />
        {s > T('t203') - 0.4 && s < T('f213') && <g transform={`translate(${interpolate(prog(s, T('t203') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t2" who="tyler" x={620} y={650} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}]} sweat /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={2} year="$730B" title="THE SPENDING" color="#3fd0ff" />
    {bars && s > T('f211') && <div style={{position: 'absolute', left: 1500, top: 220, width: 380, textAlign: 'center', fontFamily: S.bold, fontWeight: 900}}><div style={{fontSize: 36, color: '#cfd8e8'}}>2025 → 2026</div><div style={{fontSize: 70, color: '#fff'}}>$410B →</div><div style={{fontSize: 100, color: GOLD}}>~$730B</div><div style={{fontSize: 34, color: '#ff9a3c'}}>almost 2×</div></div>}
    <BigNum x={1250} y={130} t={W('f212', 'two billion') - 0.2} t2={T('t203')} n={<Money from={0} to={2} t={W('f212', 'two billion') - 0.2} d={0.8} unit="B" />} sub="EVERY. SINGLE. DAY." color={GOLD} />
    {s > T('f214') && <Card x={980} y={120} w={820} t={T('f214') + 0.2} title="BEFORE $1 OF PROFIT…" color="#3fd0ff" size={46}><div>⚡ electricity · ❄️ cooling</div><div>🏗️ land · 🔲 chips</div></Card>}
  </AbsoluteFill>;
};

// ================= CH3 – the trillion promises =================
const DEALS: [string, number, string, string][] = [['ORACLE', 300, '#e5302f', '$300B'], ['MICROSOFT', 250, '#2fd0c0', '$250B'], ['NVIDIA', 100, G, '$100B'], ['AMAZON', 38, '#ffcf3a', '$38B'], ['AMD', 0, '#e8e8e8', '6 GW'], ['BROADCOM', 0, '#ff9a3c', '10 GW']];
export const PromiseScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f215'); const bt = useTalk('bubbles');
  const shown = s < T('f216') ? 0 : Math.min(DEALS.length, 1 + Math.floor((s - T('f216')) / 0.9)); const total = s > T('f217') ? 1000 : DEALS.slice(0, shown).reduce((a, d) => a + d[1], 0);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('b203'), x: 1350, y: 480, z: 1.2}, {t: T('f218'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0812'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#2a1e3a 0%, #160e22 70%, #0a0612 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-200 + i * 300} y={100} width={220} height={560} fill="#3a2a4a" stroke="#22182e" strokeWidth={6} />)}</svg></Depth>
      <Floor y={860} c="#22182e" top="#3a2a4a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(760 140)">{DEALS.slice(0, shown).map(([n, v, c, lab], i) => { const p = prog(s, T('f216') + i * 0.9, 0.4, Easing.out(Easing.back(1.5))); return <g key={n} transform={`translate(${(i % 3) * 270} ${Math.floor(i / 3) * 200}) scale(${p}) rotate(${(i % 2) * 6 - 3})`} stroke={INK} strokeWidth={6}>
          <rect x={-120} y={-80} width={240} height={160} rx={10} fill="#fffdf4" /><rect x={-120} y={-80} width={240} height={44} rx={10} fill={c} /><text y={-48} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill={INK} stroke="none">{n}</text><text y={30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill={INK} stroke="none">{lab}</text><path d="M-80,56 q30,-20 60,0 t60,0" fill="none" stroke="#3f6ad8" strokeWidth={4} /></g>; })}</g>
        {s > T('f215') && <g transform="translate(1600 500)"><rect x={-50} y={-300} width={100} height={600} rx={50} fill="#1a1222" stroke={INK} strokeWidth={6} /><rect x={-40} y={290 - 580 * Math.min(1, total / 1000)} width={80} height={580 * Math.min(1, total / 1000)} rx={40} fill={GOLD} style={{filter: `drop-shadow(0 0 20px ${GOLD})`}} /><text y={-320} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">~${Math.round(total).toLocaleString('en-US')}B</text></g>}
        {s > T('b203') - 0.4 && s < T('f218') && <Bubbles x={1250} y={560} s={0.9} talk={bt} stretch={1} id="b3" />}
        <Who id="f4" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f216'), p: 'point'}, {t: T('f217'), p: 'armsUp'}, {t: T('b203'), p: 'idle'}, {t: T('f218'), p: 'think'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f217'), e: 'shock'}, {t: T('f218'), e: 'focused'}]} />
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={3} year="$1 TRILLION" title="THE PROMISES" color={GOLD} />
    {s > T('f218') && <Card x={600} y={560} w={800} t={T('f218') + 0.2} title='KEY WORD: "PROMISES" 📜' color={GOLD} size={44}><div>paid over many years</div><div>money must come from FUTURE growth</div></Card>}
  </AbsoluteFill>;
};

// ================= CH4 – the money circle =================
export const CircleScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f219'); const gt = useTalk('gigi'); const pizza = s >= T('f221') && s < T('f222');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t204'), x: 760, y: 540, z: 1.15}, {t: T('f221'), x: 960, y: 540, z: 1.0}, {t: T('t205'), x: 760, y: 540, z: 1.2}, {t: T('f222'), x: 960, y: 540, z: 1.0}, {t: T('r202'), x: 1250, y: 520, z: 1.15}, {t: T('g202'), x: 1250, y: 520, z: 1.15}];
  const ang = s * 1.6;
  return <AbsoluteFill style={{background: '#04100a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: pizza ? 'linear-gradient(#ffe0b0 0%, #f2c08a 100%)' : 'radial-gradient(ellipse at 60% 40%, #10301c 0%, #04100a 70%)'}} />
      <Floor y={860} c={pizza ? '#c98a4a' : '#06180c'} top={pizza ? '#e8b878' : '#0e2a18'} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {!pizza && s > T('f220') && <g transform="translate(1080 470)">
          <circle r={260} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="30 22" strokeDashoffset={-s * 120} opacity={0.8} />
          {[0, Math.PI].map((a0, i) => { const a = ang + a0; return <text key={i} x={Math.cos(a) * 260} y={Math.sin(a) * 260 + 20} textAnchor="middle" fontSize={64}>💰</text>; })}
          {[['NVIDIA', -320, G], ['OPENAI', 320, '#fff']].map(([n, x, c]) => <g key={n as string} transform={`translate(${x} 0)`} stroke={INK} strokeWidth={7}><rect x={-140} y={-70} width={280} height={140} rx={18} fill="#1a1d24" /><text y={16} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill={c as string} stroke="none">{n}</text></g>)}
          <text x={0} y={-290} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill={GOLD}>invests up to $100B →</text><text x={0} y={330} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill={G}>← buys Nvidia chips</text></g>}
        {pizza && <g transform="translate(1180 640)"><circle r={170} fill="#f2b84a" stroke={INK} strokeWidth={8} /><circle r={140} fill="#e5302f" />{Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(i) * 90} cy={Math.sin(i * 1.3) * 90} r={18} fill="#8a1a1a" />)}
          <text x={-330} y={-120} fontFamily="Anton, Impact" fontSize={80} fill="#2f9a5a">$10 →</text><text x={190} y={-120} fontFamily="Anton, Impact" fontSize={80} fill="#2f9a5a">→ $10</text></g>}
        {s > T('g202') - 0.3 && <Gigi x={1640} y={540} s={0.42} talk={gt} />}
        <Who id="f5" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f220'), p: 'point'}, {t: T('t204'), p: 'idle'}, {t: T('f221'), p: 'present'}, {t: T('t205'), p: 'facepalm'}, {t: T('f222'), p: 'present'}, {t: T('r202'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f221'), e: 'smirk'}, {t: T('t205'), e: 'laugh'}, {t: T('f222'), e: 'focused'}]} />
        {s > T('t204') - 0.4 && s < T('r202') && <g transform={`translate(${interpolate(prog(s, T('t204') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t3" who="tyler" x={620} y={650} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'think'}, {t: T('t205'), p: 'armsUp'}]} exprs={[{t: 0, e: 'shock'}, {t: T('t205'), e: 'laugh'}]} /></g>}
        {s > T('r202') - 0.4 && s < T('g202') && <g transform={`translate(${interpolate(prog(s, T('r202') - 0.4, 0.4), [0, 1], [500, 0])} 0)`}><Who id="r2" who="ruth" x={1740} y={640} R={84} L={RUTH11} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={4} year="🔁" title="THE MONEY CIRCLE" color={G} />
    {s > T('f222') && s < T('r202') && <Card x={980} y={800} w={820} t={T('f222') + 0.2} title='"CIRCULAR DEALS"' color={GOLD} size={42}><div>critics: sales look bigger than real demand</div><div style={{opacity: prog(s, W('f222', 'supporters'), 0.3)}}>supporters: partners invest in each other</div></Card>}
  </AbsoluteFill>;
};

// ================= CH5 – the revenue gap =================
export const GapScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f223'); const bt = useTalk('bubbles'); const tilt = interpolate(s, [T('f225'), T('f225') + 1.2], [0, 12], clamp);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t206'), x: 760, y: 540, z: 1.15}, {t: T('f226'), x: 960, y: 540, z: 1.0}, {t: T('b204'), x: 1300, y: 500, z: 1.2}, {t: T('f228'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#100608'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 60% 45%, #3a1018 0%, #12060a 70%)'}} />
      <Floor y={860} c="#22080e" top="#3a1018" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f227') && <g transform="translate(1150 700)"><path d="M-40,160 L0,40 L40,160Z" fill="#5a5a6a" stroke={INK} strokeWidth={6} /><g transform={`rotate(${tilt})`}><rect x={-460} y={20} width={920} height={30} rx={10} fill="#c9a26a" stroke={INK} strokeWidth={6} />
          <g transform="translate(-380 20)"><rect x={-110} y={-150} width={220} height={150} rx={14} fill="#2f9a5a" stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">REVENUE</text><text y={-36} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff">$10B</text></g>
          {s > T('f225') && <g transform="translate(380 20)"><rect x={-120} y={-170} width={240} height={170} rx={14} fill={RED} stroke={INK} strokeWidth={6} /><text y={-104} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">LOSS</text><text y={-44} textAnchor="middle" fontFamily="Anton, Impact" fontSize={56} fill="#fff">$10.9B</text></g>}</g></g>}
        {s >= T('f227') && s < T('f228') && <g transform="translate(1050 520)" stroke={INK} strokeWidth={6}><rect x={-300} y={-200} width={600} height={400} rx={18} fill="#fffdf4" /><text y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} stroke="none">OPENAI FUNDING TARGET</text>
          <text y={-30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={90} fill="#8a8a94" stroke="none" textDecoration="line-through">$30B</text><text y={90} textAnchor="middle" fontFamily="Anton, Impact" fontSize={100} fill={RED} stroke="none">≤ $20B</text><text y={160} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill={INK} stroke="none">at a $1.25T valuation</text></g>}
        {s > T('b204') - 0.4 && s < T('f228') && <Bubbles x={1600} y={520} s={0.6} talk={bt} mood="worried" id="b5" />}
        {s >= T('f228') && <g transform="translate(1150 560)" stroke={INK} strokeWidth={6}>{[['OPENAI · Q3', '$10B', '#fff'], ['ANTHROPIC · Q3', '$17B', '#ff9a3c']].map(([n, v, c], i) => <g key={n} transform={`translate(${(i - 0.5) * 380} 0)`}><rect x={-170} y={-130} width={340} height={260} rx={16} fill="#1a1222" /><text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8" stroke="none">{n}</text><text y={40} textAnchor="middle" fontFamily="Anton, Impact" fontSize={96} fill={c} stroke="none">{v}</text><text y={95} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={28} fill={G} stroke="none">revenue · growing fast</text></g>)}</g>}
        <Who id="f6" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f224'), p: 'armsUp'}, {t: T('f225'), p: 'headGrab'}, {t: T('t206'), p: 'idle'}, {t: T('f226'), p: 'present'}, {t: T('f227'), p: 'point'}, {t: T('b204'), p: 'facepalm'}, {t: T('f228'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f224'), e: 'happy'}, {t: T('f225'), e: 'shock'}, {t: T('f226'), e: 'focused'}, {t: T('b204'), e: 'smirk'}, {t: T('f228'), e: 'focused'}]} />
        {s > T('t206') - 0.4 && s < T('f227') && <g transform={`translate(${interpolate(prog(s, T('t206') - 0.4, 0.35), [0, 1], [-500, 0])} 0)`}><Who id="t4" who="tyler" x={620} y={650} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={5} year="-$10.9B" title="THE REVENUE GAP" color={RED} />
    {s > T('f224') && s < T('f225') && <BigNum x={1150} y={130} t={T('f224')} t2={T('f225')} n="+50%" sub="revenue growth in one quarter" color={G} />}
  </AbsoluteFill>;
};
export {Flash, Sparkle, Slam, T2};
