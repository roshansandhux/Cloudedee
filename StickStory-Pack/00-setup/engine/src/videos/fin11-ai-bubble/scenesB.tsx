// fin11 scenes B: the debt (Swipe's IOU vault + off-the-books drawer), does AI pay (95 grey bulbs, 5 lit), the first crack (Nov 5 2026 red
// trading floor, Bubbles leaking, Tyler the yo-yo), history (2000 dot-com, Cisco trophy, 25-year calendar), the other side (balance scale),
// what it means for you (Ruth's fridge rules + egg baskets), ending (Bubbles floats into the sunset, moth diversifies).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles} from '../../styles/stickstory/fx';
import {LineDraw, Money, Ticker} from '../ai-trillion-day/kit';
import {Gigi, Swipe} from '../fin08-nvidia/kit';
import {BigNum, Bubbles, Card, ChapterCard, FINN11, Floor, G, GOLD, hold, INK, Moth, RED, RUTH11, Sign, T, TYLER11, useTalk, W, Who} from './kit';

const slideIn = (s: number, t: number, from: number) => interpolate(prog(s, t - 0.4, 0.4), [0, 1], [from, 0]);

// ================= CH6 – the debt =================
export const DebtScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('s201'); const sw = useTalk('swipe'); const ch = T('f229');
  const bars: [string, number, string][] = [['2020', 40, '#5a6a8a'], ['2025', 121, '#ff9a3c'], ['2026?', 400, RED]];
  const cam: K[] = [{t: t0 - 0.3, x: 1250, y: 480, z: 1.2}, {t: ch, x: 960, y: 540, z: 1.0}, {t: T('s202'), x: 1300, y: 480, z: 1.2}, {t: T('r203'), x: 1250, y: 520, z: 1.15}];
  return <AbsoluteFill style={{background: '#0c0608'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#3a2a18 0%, #22180e 70%, #100a06 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-200 + i * 420} 120)`}><rect width={320} height={560} fill="#4a3a22" stroke="#22180e" strokeWidth={6} />{Array.from({length: 5}, (_, j) => <rect key={j} x={20} y={20 + j * 108} width={280} height={88} fill="#5a4a2a" stroke="#22180e" strokeWidth={4} />)}</g>)}
        <text x={960} y={90} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={44} fill={GOLD}>BIG TECH IOU VAULT</text></svg></Depth>
      <Floor y={860} c="#2a1e10" top="#4a3a22" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s > T('f230') && s < T('f233') && <g transform="translate(820 820)">{bars.map(([y, v, c], i) => { const p = prog(s, (i < 2 ? T('f230') : T('f232')) + 0.3 + (i % 2) * 0.6, 0.7, Easing.out(Easing.cubic)); const h = v * 1.3 * p; return (i < 2 || s > T('f232')) && <g key={y} transform={`translate(${i * 230} 0)`}><rect x={-70} y={-h} width={140} height={h} rx={10} fill={c} stroke={INK} strokeWidth={6} /><text y={-h - 18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#fff">${v}B</text><text y={46} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">{y}</text></g>; })}</g>}
        {s > T('f231') && s < T('f232') && <g transform="translate(1550 420) rotate(-6)" stroke={INK} strokeWidth={6}><rect x={-200} y={-120} width={400} height={240} rx={12} fill="#f4e2b8" /><text y={-50} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={64} fill={INK} stroke="none">I.O.U.</text><text y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill={INK} stroke="none">= a BOND</text><text y={70} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={24} fill={RED} stroke="none">pay back later + interest</text></g>}
        {s >= T('f233') && <g transform="translate(1120 640)" stroke={INK} strokeWidth={7}><rect x={-260} y={-170} width={520} height={340} rx={14} fill="#5a3a22" /><g transform={`translate(0 ${prog(s, T('f233') + 0.4, 0.6) * 90})`}><rect x={-230} y={20} width={460} height={130} rx={10} fill="#7a5a32" /><circle cx={0} cy={60} r={14} fill={GOLD} /></g>
          <text y={-100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={36} fill="#fff" stroke="none">"OFF THE BOOKS" 🤫</text><text y={-30} textAnchor="middle" fontFamily="Anton, Impact" fontSize={70} fill={GOLD} stroke="none">~$27B</text><text y={240} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill="#fff" stroke="none">Meta · Louisiana data center · via a partnership</text></g>}
        <g transform={`translate(${slideIn(s, t0, 600)} 0)`}><Swipe x={1600} y={500} s={0.6} talk={sw} mood={s > T('r203') ? 'shock' : 'sly'} /></g>
        <Who id="f7" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'recoil'}, {t: ch, p: 'present'}, {t: T('f230'), p: 'point'}, {t: T('f231'), p: 'present'}, {t: T('f232'), p: 'armsUp'}, {t: T('f233'), p: 'point'}, {t: T('s202'), p: 'facepalm'}, {t: T('r203'), p: 'idle'}]} exprs={[{t: 0, e: 'shock'}, {t: ch, e: 'focused'}, {t: T('f232'), e: 'shock'}, {t: T('f233'), e: 'focused'}, {t: T('s202'), e: 'smirk'}]} />
        {s > T('r203') - 0.4 && <g transform={`translate(0 ${slideIn(s, T('r203'), 500)})`}><Who id="r3" who="ruth" x={760} y={650} R={84} L={RUTH11} clipY={1080} poses={[{t: 0, p: 'point'}, {t: W('r203', 'otherwise'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: W('r203', 'otherwise'), e: 'smirk'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={ch + 0.1} n={6} year="💳 DEBT" title="BORROWING TO BUILD" color="#ff9a3c" />
    {s > T('r203') && <Card x={980} y={110} w={820} t={T('r203') + 0.3} title="BORROWING WORKS ONLY IF…" color={GOLD} size={42}><div>what you build earns MORE than the interest</div><div style={{color: '#ffb3b3'}}>otherwise: "renting a dream"</div></Card>}
  </AbsoluteFill>;
};

// ================= CH7 – does AI pay? (MIT) =================
export const MitScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f234'); const gt = useTalk('gigi'); const lit = s > T('f235');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t207'), x: 760, y: 540, z: 1.15}, {t: T('f236'), x: 960, y: 540, z: 1.0}, {t: T('g203'), x: 1250, y: 520, z: 1.15}];
  return <AbsoluteFill style={{background: '#0a0a10'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#1a1a2a 0%, #0e0e18 100%)'}} />
      <Floor y={880} c="#14141e" top="#22222e" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(760 150)">{Array.from({length: 100}, (_, i) => { const on = lit && [7, 23, 48, 66, 91].includes(i); const x = (i % 20) * 52, y = Math.floor(i / 20) * 110; const show = prog(s, t0 + 0.3 + i * 0.012, 0.2);
          return <g key={i} transform={`translate(${x} ${y}) scale(${show})`}><path d="M-16,0 A18,18 0 1 1 16,0 L10,16 L-10,16Z" fill={on ? '#ffe14a' : '#4a4a5a'} stroke={INK} strokeWidth={3} style={on ? {filter: 'drop-shadow(0 0 16px #ffe14a)'} : undefined} /><rect x={-9} y={16} width={18} height={10} fill="#8a8a94" /></g>; })}</g>
        {s > T('g203') - 0.3 && <Gigi x={1640} y={720} s={0.4} talk={gt} />}
        <Who id="f8" who="finn" x={300} y={660} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f235'), p: 'point'}, {t: T('t207'), p: 'idle'}, {t: T('f236'), p: 'present'}, {t: T('g203'), p: 'idle'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f235'), e: 'worried'}, {t: T('f236'), e: 'focused'}]} />
        {s > T('t207') - 0.4 && s < T('f236') && <g transform={`translate(${slideIn(s, T('t207'), -500)} 0)`}><Who id="t5" who="tyler" x={620} y={670} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'shrug'}]} exprs={[{t: 0, e: 'laugh'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={7} year="95%" title="IS AI PAYING OFF?" color="#ffe14a" />
    {lit && s < T('f236') && <BigNum x={1280} y={720} t={T('f235')} t2={T('f236')} n="95% 💡❌" sub="of company AI pilots: no measurable profit (MIT, 2025)" color="#ffe14a" size={110} />}
    {s > T('f236') && <Card x={900} y={720} w={900} t={T('f236') + 0.2} title="NOT USELESS ≠ PROFITABLE" color={G} size={42}><div>people use AI daily · profit is the hard part</div></Card>}
  </AbsoluteFill>;
};

// ================= CH8 – the first crack (Nov 5 2026) =================
export const CrackScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f237'); const bt = useTalk('bubbles'); const hit = T('f238');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('b205'), x: 1350, y: 480, z: 1.2}, {t: T('f240'), x: 960, y: 540, z: 1.0}, {t: T('t208'), x: 760, y: 540, z: 1.15}, {t: T('r204'), x: 1250, y: 520, z: 1.15}];
  const yo = Math.sin(s * 5) * 120;
  return <AbsoluteFill style={{background: '#0c0404'}}>
    <Cam keys={hold(cam)} shake={[{t: hit, amp: 14}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: s > hit ? 'radial-gradient(ellipse at 50% 40%, #5a0a0a 0%, #1c0404 70%)' : 'radial-gradient(ellipse at 50% 40%, #1a2a4a 0%, #06080e 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-200 + i * 420} 140)`}><rect width={360} height={240} rx={10} fill="#05070c" stroke={INK} strokeWidth={6} /><LineDraw pts={[[10, 60], [100, 50], [180, 80], [220, 160], [260, 200], [350, 215]]} t={hit + i * 0.05} d={0.8} color={RED} w={6} /></g>)}</svg></Depth>
      <Floor y={860} c="#2a0e0e" top="#4a1a1a" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s > T('b205') - 0.4 && s < T('t208') && <g><Bubbles x={1500} y={560} s={0.7} talk={bt} mood="ouch" id="b8" />{Array.from({length: 8}, (_, i) => <circle key={i} cx={1650 + ((s * 120 + i * 40) % 300)} cy={470 - i * 8} r={6} fill="#bfe8ff" opacity={0.6} />)}</g>}
        {s > T('t208') && <g transform={`translate(1150 ${380 + yo})`} stroke={INK} strokeWidth={6}><line x1={0} y1={-380 - yo} x2={0} y2={-30} stroke="#cfd8e8" strokeWidth={4} /><circle r={60} fill={RED} /><circle r={20} fill="#fff" /></g>}
        <Who id="f9" who="finn" x={300} y={640} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: hit, p: 'recoil', stiff: 240}, {t: T('f239'), p: 'point'}, {t: T('b205'), p: 'idle'}, {t: T('f240'), p: 'present'}, {t: T('t208'), p: 'facepalm'}, {t: T('r204'), p: 'idle'}]} exprs={[{t: 0, e: 'worried'}, {t: hit, e: 'shock'}, {t: T('f240'), e: 'focused'}, {t: T('t208'), e: 'smirk'}]} sweat={s > hit && s < T('f240')} />
        {s > T('t208') - 0.4 && <g transform={`translate(${slideIn(s, T('t208'), -500)} 0)`}><Who id="t6" who="tyler" x={720} y={650} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'phone'}, {t: W('t208', 'yo yo'), p: 'shrug'}]} exprs={[{t: 0, e: 'worried'}, {t: W('t208', 'yo yo'), e: 'sad'}]} sweat /></g>}
        {s > T('r204') - 0.4 && <g transform={`translate(${slideIn(s, T('r204'), 500)} 0)`}><Who id="r4" who="ruth" x={1650} y={650} R={84} L={RUTH11} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'focused'}]} /></g>}
      </svg>
    </Cam>
    {s > hit && s < T('b205') && <><div style={{position: 'absolute', left: 0, right: 0, bottom: 70}}><Ticker y={0} red={1} /></div>
      <div style={{position: 'absolute', left: 760, top: 140, width: 1100, display: 'flex', gap: 24, justifyContent: 'center'}}>{[['S&P 500', '−4.4%', hit + 0.4], ['NASDAQ', '−5.5%', W('f238', 'nasdaq')], ['NVIDIA', '−9.3%', T('f239')]].map(([n, v, t]) => <div key={n as string} style={{opacity: prog(s, t as number, 0.3), padding: '14px 24px', background: 'rgba(10,6,8,0.9)', border: `5px solid ${RED}`, borderRadius: 16, textAlign: 'center', fontFamily: S.bold, fontWeight: 900}}><div style={{fontSize: 30, color: '#cfd8e8'}}>{n}</div><div style={{fontSize: 80, color: RED}}>{v}</div></div>)}</div>
      {s > W('f239', 'two and a half') && <BigNum x={1300} y={420} t={W('f239', 'two and a half')} t2={T('b205')} n="−$2.5 TRILLION" sub="Nasdaq 100 value, in one day" color="#fff" size={110} />}</>}
    <ChapterCard t={t0 + 0.2} n={8} year="NOV 5, 2026" title="THE FIRST CRACK" color={RED} />
    {s > T('f240') && s < T('t208') && <Card x={980} y={120} w={820} t={T('f240') + 0.2} title="WHY?" color={GOLD} size={44}><div>🏗️ data-center costs · 💳 borrowing</div><div>⏳ is the AI money coming fast enough?</div></Card>}
    {s > T('r204') && <Card x={700} y={110} w={760} t={T('r204') + 0.3} title="RUTH'S RULE 👵" color={GOLD} size={44}><div>panic = the most expensive emotion</div></Card>}
  </AbsoluteFill>;
};

// ================= CH9 – history: the dot-com bubble =================
export const HistoryScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f241'); const cisco = s >= T('f244') && s < T('t209');
  const pts: [number, number][] = [[20, 600], [120, 560], [220, 480], [320, 330], [400, 120], [460, 300], [540, 420], [640, 520], [760, 560], [880, 590]];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t209'), x: 760, y: 540, z: 1.15}, {t: T('r205'), x: 1250, y: 520, z: 1.15}, {t: T('f246'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#0a0a14', filter: s < T('f246') ? 'sepia(0.25)' : undefined}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#1e2a5a 0%, #121a3a 60%, #080c1e 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${-100 + i * 480} 160)`} stroke={INK} strokeWidth={6}><rect width={300} height={240} rx={20} fill="#d8d2c2" /><rect x={20} y={20} width={260} height={170} rx={10} fill="#2a4a8a" /><text x={150} y={120} textAnchor="middle" fontFamily="Courier New" fontWeight={900} fontSize={34} fill="#9fe8ff" stroke="none">.com</text></g>)}
        <text x={960} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#ffe14a">YEAR 2000 · DOT-COM MANIA</text></svg></Depth>
      <Floor y={880} c="#1a1a2e" top="#2a2a48" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {s < T('f244') && <g transform="translate(860 200)"><rect x={0} y={0} width={920} height={640} rx={16} fill="rgba(5,8,16,0.85)" stroke="#9fe8ff" strokeWidth={5} /><LineDraw pts={pts} t={T('f242')} d={T('f243') - T('f242') + 1.5} color={s > T('f243') ? RED : G} w={10} />
          <text x={400} y={100} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={G}>MAR 2000 · 5,048</text>{s > T('f243') && <text x={760} y={480} textAnchor="middle" fontFamily="Anton, Impact" fontSize={110} fill={RED}>−78%</text>}<text x={20} y={40} fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#cfd8e8">NASDAQ</text></g>}
        {cisco && <g transform="translate(1250 560)"><g stroke={INK} strokeWidth={8}><path d="M-120,-200 L120,-200 Q120,-40 0,-10 Q-120,-40 -120,-200Z" fill="#ffcf3a" /><rect x={-26} y={-10} width={52} height={90} fill="#d8a42a" /><rect x={-110} y={80} width={220} height={50} rx={8} fill="#8a5a10" /></g>
          <text y={-120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK}>#1</text><Sign x={0} y={210} text="CISCO · $555B · MAR 2000" w={560} c="#fffdf4" size={34} />
          {s > T('f245') && <g><path d="M-150,-260 L150,140" stroke={RED} strokeWidth={22} /><Sign x={0} y={-310} text="−85% · 25 YEARS TO RECOVER" w={680} c={RED} fg="#fff" size={34} t={T('f245') + 0.3} /></g>}</g>}
        {s >= T('t209') && s < T('f246') && <Sign x={1250} y={400} text="2000 → 2025 ⏳ 25 YEARS" w={640} c="#fffdf4" size={44} t={T('t209')} />}
        {s >= T('f247') && <g transform="translate(1250 560)">{[['$100', 1, G], ['−78% → $22', 0.22, RED], ['needs +355%', 1, GOLD]].map(([l, h, c], i) => { const p = prog(s, T('f247') + 0.4 + i * 0.9, 0.6); return <g key={i} transform={`translate(${(i - 1) * 250} 0)`}><rect x={-80} y={240 - 380 * (h as number) * p} width={160} height={380 * (h as number) * p} rx={10} fill={c as string} stroke={INK} strokeWidth={6} /><text y={290} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">{l}</text></g>; })}</g>}
        <Who id="f10" who="finn" x={300} y={660} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f242'), p: 'point'}, {t: T('f243'), p: 'headGrab'}, {t: T('f244'), p: 'present'}, {t: T('t209'), p: 'idle'}, {t: T('f246'), p: 'armsUp'}, {t: T('f247'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f243'), e: 'shock'}, {t: T('f244'), e: 'focused'}, {t: T('f246'), e: 'happy'}, {t: T('f247'), e: 'focused'}]} />
        {s > T('t209') - 0.4 && s < T('f246') && <g transform={`translate(${slideIn(s, T('t209'), -500)} 0)`}><Who id="t7" who="tyler" x={620} y={670} R={80} L={TYLER11} clipY={1080} poses={[{t: 0, p: 'headGrab'}]} exprs={[{t: 0, e: 'shock'}, {t: T('r205'), e: 'sad'}]} /></g>}
        {s > T('r205') - 0.4 && s < T('f246') && <g transform={`translate(${slideIn(s, T('r205'), 500)} 0)`}><Who id="r5" who="ruth" x={1650} y={670} R={84} L={RUTH11} clipY={1080} poses={[{t: 0, p: 'point'}]} exprs={[{t: 0, e: 'angry'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={9} year="2000" title="IT HAPPENED BEFORE" color="#9fe8ff" />
    {s > T('f246') && s < T('f247') && <Card x={900} y={150} w={900} t={T('f246') + 0.2} title="THE TWIST" color={G} size={50}><div>🌐 the internet was REAL</div><div style={{color: RED}}>💸 the PRICE was the bubble</div></Card>}
  </AbsoluteFill>;
};

// ================= CH10 – the other side (balance scale) =================
export const OtherScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f248'); const gt = useTalk('gigi'); const bt = useTalk('bubbles'); const tilt = Math.sin(s * 1.3) * 8;
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('g204'), x: 1250, y: 520, z: 1.15}, {t: T('f250'), x: 960, y: 540, z: 1.0}, {t: T('b206'), x: 1300, y: 480, z: 1.15}];
  return <AbsoluteFill style={{background: '#08100e'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 50% 40%, #1a3a3a 0%, #081414 70%)'}} />
      <Floor y={880} c="#0e1e1e" top="#1a3232" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1050 520)"><rect x={-14} y={0} width={28} height={340} fill="#c9a26a" stroke={INK} strokeWidth={6} /><g transform={`rotate(${tilt})`}><rect x={-420} y={-14} width={840} height={28} rx={10} fill="#c9a26a" stroke={INK} strokeWidth={6} />
          {[[-380, 'BUBBLE 🫧', RED, ['costs', 'debt', 'losses']], [380, 'REAL 🚀', G, ['users', 'revenue', 'profits']]].map(([x, l, c, items]) => <g key={l as string} transform={`translate(${x} 0) rotate(${-tilt})`}><path d="M-130,0 L-160,160 L160,160 L130,0" fill="none" stroke="#c9a26a" strokeWidth={6} /><path d="M-170,160 Q0,230 170,160Z" fill={c as string} stroke={INK} strokeWidth={6} /><text y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#fff">{l}</text>
            {(items as string[]).map((it, i) => <text key={it} y={-20 - i * 40} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill="#fff" opacity={prog(s, t0 + 0.6 + i * 0.4, 0.3)}>{it}</text>)}</g>)}</g></g>
        {s > T('g204') - 0.3 && s < T('f250') && <Gigi x={1650} y={780} s={0.38} talk={gt} />}
        {s > T('b206') - 0.4 && <Bubbles x={1600} y={720} s={0.5} talk={bt} id="b10" />}
        <Who id="f11" who="finn" x={300} y={660} R={86} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f249'), p: 'point'}, {t: T('g204'), p: 'idle'}, {t: T('f250'), p: 'shrug'}, {t: T('b206'), p: 'facepalm'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f250'), e: 'happy'}, {t: T('b206'), e: 'laugh'}]} />
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={10} year="⚖️" title="THE OTHER SIDE" color={G} />
    {s > T('f250') && s < T('b206') && <Card x={600} y={110} w={760} t={T('f250') + 0.2} title="HONEST ANSWER" color={GOLD} size={46}><div>nobody knows for sure 🤷</div><div>maybe both (like the internet)</div></Card>}
  </AbsoluteFill>;
};

// ================= CH11 – what it means for you =================
export const YouScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f251'); const sw = useTalk('swipe');
  const rules: [string, string, string][] = [['r206', '① spread it out (many baskets)', '#3fd0ff'], ['f253', '② never buy hype with borrowed money', RED], ['f254', '③ cash emergency fund', G], ['t210', "④ ignore your cousin's group chat", '#ff9a3c'], ['r207', '⑤ time > timing', GOLD]];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('s203'), x: 1250, y: 480, z: 1.15}, {t: T('f254'), x: 960, y: 540, z: 1.0}, {t: T('t210'), x: 860, y: 540, z: 1.1}, {t: T('r207'), x: 1100, y: 540, z: 1.05}];
  return <AbsoluteFill style={{background: '#1a1410'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f6e6c8 0%, #ecd3a8 70%, #d9b888 100%)'}} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth={8}><rect x={-300} y={700} width={2520} height={500} fill="#c98a4a" /><rect x={-300} y={690} width={2520} height={24} fill="#e8b878" />
        <rect x={760} y={60} width={420} height={640} rx={20} fill="#eef2f7" /><path d="M760,330 H1180" /><rect x={1140} y={120} width={14} height={160} fill="#c9ccd6" /></svg>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {rules.map(([id, x, c], i) => s > T(id) && <g key={id} transform={`translate(${970 + (i % 2 ? 10 : -10)} ${130 + i * 112}) rotate(${(i % 2 ? 2 : -2)})`}><rect x={-190} y={-40} width={380} height={86} rx={6} fill="#fffdf4" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={27} fill={c}>{x}</text><circle cx={0} cy={-40} r={10} fill={RED} /></g>)}
        {s > T('r206') && <g transform="translate(1500 690)">{[0, 1, 2].map((b) => <g key={b} transform={`translate(${(b - 1) * 150} 0)`} stroke={INK} strokeWidth={5}><path d="M-60,-40 L60,-40 L45,20 L-45,20Z" fill="#c9a26a" />{[0, 1].map((e) => <ellipse key={e} cx={-18 + e * 36} cy={-50} rx={18} ry={24} fill="#fff8e0" />)}</g>)}</g>}
        {s > T('f252') && s < T('r206') && <g transform="translate(1390 300)"><rect x={-200} y={-140} width={400} height={280} rx={16} fill="#1a1d24" stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill="#cfd8e8">YOUR INDEX FUND</text>{['NVIDIA', 'MICROSOFT', 'APPLE', 'AMAZON', '…'].map((n, i) => <text key={n} y={-30 + i * 38} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={28} fill={G}>{n}</text>)}</g>}
        <Who id="f12" who="finn" x={300} y={520} R={86} L={FINN11} clipY={700} poses={[{t: 0, p: 'present'}, {t: T('f252'), p: 'point'}, {t: T('r206'), p: 'idle'}, {t: T('f253'), p: 'point'}, {t: T('s203'), p: 'idle'}, {t: T('f254'), p: 'present'}, {t: T('f255'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f253'), e: 'focused'}, {t: T('f255'), e: 'laugh'}]} />
        <Who id="r6" who="ruth" x={1650} y={520} R={88} L={RUTH11} clipY={700} poses={[{t: 0, p: 'holdCup'}, {t: T('r206'), p: 'point'}, {t: T('f253'), p: 'holdCup'}, {t: T('r207'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r206'), e: 'focused'}, {t: T('r207'), e: 'smirk'}]}
          prop={<g stroke={INK} strokeWidth={4}><rect x={-26} y={-30} width={52} height={60} rx={8} fill="#8a3a6a" /><path d="M26,-14 q22,0 22,16 q0,16 -22,16" fill="none" strokeWidth={6} /></g>} />
        {s > T('s203') - 0.4 && s < T('f254') && <g transform={`translate(${slideIn(s, T('s203'), 600)} 0)`}><Swipe x={1300} y={420} s={0.42} talk={sw} mood="sad" /></g>}
        {s > T('t210') - 0.4 && <g transform={`translate(${slideIn(s, T('t210'), -500)} 0)`}><Who id="t8" who="tyler" x={560} y={530} R={80} L={TYLER11} clipY={700} poses={[{t: 0, p: 'present'}, {t: T('t211'), p: 'facepalm'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t211'), e: 'sad'}]} /></g>}
      </svg>
    </Cam>
    <ChapterCard t={t0 + 0.2} n={11} year="YOU" title="WHAT IT MEANS FOR YOUR MONEY" color={GOLD} />
  </AbsoluteFill>;
};

// ================= ENDING =================
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f256'); const bt = useTalk('bubbles'); const sub = W('f258', 'subscribe');
  return <AbsoluteFill style={{background: '#1a0a14'}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#ff9a6a 0%, #d85a7a 35%, #5a2a6a 70%, #2a1440 100%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <circle cx={1500} cy={620} r={140} fill="#ffd27a" opacity={0.85} />
      <Particles w={1920} h={1080} n={30} color="rgba(255,255,255,0.5)" seed="o11" rise={20} />
      <Bubbles x={1560 + Math.sin(s * 0.7) * 50} y={380 - prog(s, T('b207'), 6) * 140} s={0.7} talk={bt} id="b11" />
      <path d="M-100,880 Q500,820 1000,880 T2020,860 L2020,1100 L-100,1100Z" fill="#3a1e3a" stroke={INK} strokeWidth={8} />
      <Who id="f13" who="finn" x={420} y={650} R={96} L={FINN11} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('b207'), p: 'idle'}, {t: T('f257'), p: 'present'}, {t: sub, p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f257'), e: 'laugh'}, {t: sub, e: 'laugh'}]} />
      {s > T('f257') && <g transform="translate(760 760)"><rect x={-110} y={-50} width={220} height={100} rx={44} fill="#ff9ec0" stroke={INK} strokeWidth={6} /><Moth x={0} y={-120} s={1.8} />{[0, 1].map((i) => <circle key={i} cx={-30 + i * 60} cy={-56} r={12} fill="#c08a4a" stroke={INK} strokeWidth={3} opacity={i === 1 ? prog(s, W('f257', 'two crumbs'), 0.3) : 1} />)}</g>}
    </svg>
    {s > T('f256') && s < T('b207') && <div style={{position: 'absolute', left: 900, top: 150, width: 900, fontFamily: S.hand, fontWeight: 700, fontSize: 52, color: '#fff', textShadow: '0 4px 0 #000', lineHeight: 1.35}}><div>bubble? <span style={{color: GOLD}}>maybe</span></div><div style={{opacity: prog(s, W('f256', 'real'), 0.3)}}>AI real? <span style={{color: G}}>definitely</span></div><div style={{opacity: prog(s, W('f256', 'rent'), 0.3)}}>rent money on it? <span style={{color: RED}}>never</span></div></div>}
    {s > sub && <div style={{position: 'absolute', left: 1240, top: 860, transform: `translate(-50%,-50%) scale(${prog(s, sub, 0.4, Easing.out(Easing.back(1.6)))})`, padding: '24px 70px', borderRadius: 24, background: s > sub + 1.4 ? '#2a2a33' : '#ff2d2d', border: '6px solid #fff', fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: '#fff'}}>{s > sub + 1.4 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>}
    {s > T('f258') + 1 && <div style={{position: 'absolute', left: 0, width: 1920, top: 1010, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 28, color: '#fff'}}>education & entertainment only · not financial advice · Finn is 14</div>}
  </AbsoluteFill>;
};
export {Money, clamp};
