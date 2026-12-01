// fin09 scenes A: Tyler Town (cold open), title card, Finn's Christmas studio, "how big is a trillion" (per second + bill stack),
// North Pole accounting (Jingles), the giant shopping cart (the twist), 2 a.m. couch (online). Every speaker is on screen.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {Cam, clamp, Depth, Flash, FreezeLook, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Particles, Shock, Sparkle, Tag} from '../../styles/stickstory/fx';
import {RingBox} from '../../styles/stickstory/fx2';
import {Glow, Label, LineDraw, Money, Slam} from '../ai-trillion-day/kit';
import {beanie, C, Card, Chip, elfHat, FINN, Gift, GOLD, GREEN, INK, JINGLES, RUTH, Lights, Moth, Piggy, RED, santaHat, Snow, SNOW, T, T2, TYLER, W, Who, hold} from './kit';

const Floor: React.FC<{y?: number; c?: string; top?: string}> = ({y = 820, c = '#2a2238', top = '#4a3a5a'}) => <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
  <path d={`M-300,${y} L2220,${y} L2220,1400 L-300,1400Z`} fill={c} stroke={INK} strokeWidth={8} /><rect x={-300} y={y - 8} width={2520} height={20} fill={top} stroke={INK} strokeWidth={6} /></svg>;

// ================= 1. COLD OPEN – Tyler Town =================
const House: React.FC<{on: number}> = ({on}) => { const {s} = useSec(); const inf = 1 + Math.sin(s * 2) * 0.03;
  return <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <rect x={860} y={330} width={760} height={470} fill="#3a2f4a" />
      <path d="M800,350 L1240,90 L1680,350Z" fill="#5a3a3a" />
      <path d="M800,350 L1240,90 L1680,350" fill="none" stroke={SNOW} strokeWidth={22} />
      {[[930, 430], [1360, 430]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={180} height={150} fill={on ? '#ffd27a' : '#1a1626'} /><path d={`M${x + 90},${y} V${y + 150} M${x},${y + 75} H${x + 180}`} /></g>)}
      <rect x={1160} y={560} width={150} height={240} fill="#7a2a2a" /><circle cx={1235} cy={640} r={40} fill="none" stroke={GREEN} strokeWidth={14} />
      <g transform={`translate(1500 130) scale(${inf * 0.85})`}><ellipse cx={0} cy={120} rx={110} ry={130} fill={RED} /><circle cx={0} cy={-20} r={70} fill="#ffd9c2" /><path d="M-70,10 Q0,120 70,10 Q40,60 0,60 Q-40,60 -70,10Z" fill={SNOW} />
        <path d="M-70,-40 Q0,-160 90,-80 L70,-40Z" fill={RED} /><circle cx={90} cy={-80} r={18} fill={SNOW} /><circle cx={-22} cy={-30} r={8} fill={INK} /><circle cx={22} cy={-30} r={8} fill={INK} /><rect x={-110} y={160} width={220} height={24} fill={INK} /></g>
      <g transform="translate(700 690)"><ellipse rx={90} ry={50} fill="#a8743a" /><circle cx={80} cy={-60} r={40} fill="#a8743a" /><path d="M60,-100 l-20,-50 M100,-96 l20,-50" strokeWidth={8} /><circle cx={110} cy={-60} r={10} fill={RED} style={{filter: `drop-shadow(0 0 12px ${RED})`}} />
        <path d="M-50,40 L-50,110 M50,40 L50,110" strokeWidth={12} /><text x={40} y={-150} fontFamily="Kalam" fontWeight={700} fontSize={36} fill={GOLD} stroke="none">♪ ♫</text></g>
    </g>
    <Lights x1={800} x2={1240} y={350} sag={-60} n={14} on={on} /><Lights x1={1240} x2={1680} y={90} sag={60} n={14} on={on} />
    <Lights x1={860} x2={1620} y={340} sag={14} n={22} on={on} /><Lights x1={300} x2={860} y={420} sag={30} n={14} on={on} />
  </svg>; };
export const ColdOpen: React.FC = () => {
  const {s} = useSec(); const big = T('f903'); const fz0 = W('f903', 'one trillion'), fz1 = fz0 + 1.0;
  const cam: K[] = [{t: 0, x: 1240, y: 300, z: 1.35}, {t: T('t901', 0.5), x: 960, y: 520, z: 1.0}, {t: T('f901'), x: 620, y: 560, z: 1.3}, {t: T('t902'), x: 760, y: 560, z: 1.25}, {t: T('f902'), x: 960, y: 520, z: 1.05}, {t: T('t903'), x: 820, y: 560, z: 1.3}, {t: big, x: 960, y: 520, z: 1.0}, {t: T('f904'), x: 620, y: 560, z: 1.25}];
  return <AbsoluteFill style={{background: '#070818'}}>
    <Cam keys={hold(cam)} shake={[{t: fz0, amp: 8}]}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#0b0f2e 0%, #1b1f4a 55%, #2a2450 100%)'}} />
      <Depth d={1.6}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 337) % 2600 - 300} cy={(i * 131) % 400 - 100} r={i % 4 === 0 ? 3 : 1.5} fill="#fff" opacity={0.7} />)}<circle cx={200} cy={60} r={60} fill="#fff8d8" opacity={0.9} /></svg></Depth>
      <Depth d={1.25}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-300 + i * 400},620 l140,-180 l140,180Z`} fill="#0f2a22" stroke={INK} strokeWidth={5} />)}</svg></Depth>
      <House on={1} />
      <Floor y={800} c="#e8eef8" top="#ffffff" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="ty1" who="tyler" x={760} y={590} L={TYLER} clipY={1080} hat={beanie(RED)} poses={[{t: 0, p: 'armsUp'}, {t: T('t902'), p: 'present'}, {t: T('t903'), p: 'shrug'}, {t: big, p: 'recoil', stiff: 240}]} exprs={[{t: 0, e: 'laugh'}, {t: T('t902'), e: 'smirk'}, {t: T('t903'), e: 'happy'}, {t: big, e: 'shock'}]} />
        <Who id="fn1" who="finn" x={400} y={610} R={84} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'idle'}, {t: T('f901'), p: 'think'}, {t: T('f903'), p: 'present'}, {t: T('f904'), p: 'point'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f901'), e: 'focused'}, {t: T('f902'), e: 'worried'}, {t: T('f903'), e: 'focused'}]} />
        <g transform="translate(1720 600)" stroke={INK} strokeWidth={5}><rect x={-70} y={-90} width={140} height={180} rx={14} fill="#c9ccd6" /><circle r={50} fill="#fff" /><g transform={`rotate(${s * (s > T('f902') ? 900 : 60)})`}><path d="M0,0 L0,-42" strokeWidth={7} stroke={RED} /></g><text y={74} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={INK} stroke="none">kWh</text></g>
      </svg>
      <Snow n={80} seed={3} />
    </Cam>
    <FreezeLook t={fz0} t2={fz1} />
    <Tag x={70} y={80} text="TYLER TOWN" sub="40,000 LIGHTS · DEC 1" t={0.4} cps={22} color={GOLD} size={40} />
    {s > T('f902') && s < T('f903') && <Tag x={1230} y={420} text="ELECTRIC METER 😵" t={T('f902') + 0.2} cps={24} color={RED} size={36} />}
    {s > big && s < T('f904') + 0.4 && <div style={{position: 'absolute', left: 960, top: 200, transform: `translate(-50%,-50%) scale(${prog(s, big, 0.35, Easing.out(Easing.back(1.7)))})`, fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: GOLD, WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textShadow: `0 0 40px ${GOLD}`}}>
      <Money from={0} to={1013000000000} t={big + 0.1} d={1.6} /></div>}
    {s > big && s < T('f904') + 0.4 && <Label x={960} y={290} t={big + 0.4} center text="in just 2 months (Nov + Dec)" size={48} color="#fff" />}
    {s > T('f904') && <><Slam x={1400} y={430} t={W('f904', 'where')} text="WHERE DOES IT GO? 🎁" size={70} color={GOLD} /><Tag x={1120} y={560} text="STILL ON A CARD NEXT SUMMER?" t={W('f904', 'credit')} cps={26} color={RED} size={36} /></>}
  </AbsoluteFill>;
};

// ================= 2. TITLE CARD =================
export const TitleCard: React.FC = () => {
  const {s} = useSec(); const t = T2('f904') + 0.1;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #3a0d12 0%, #0a0204 70%)'}}>
    <Snow n={70} seed={7} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}><Shock x={960} y={500} t={t + 0.1} r={900} color={GOLD} />
      {[[300, 900, RED], [520, 960, GREEN], [1400, 940, '#3f8cff'], [1640, 900, RED]].map(([x, y, c], i) => <g key={i} transform={`scale(${prog(s, t + 0.2 + i * 0.1, 0.3, Easing.out(Easing.back(2)))})`} style={{transformOrigin: `${x}px ${y}px`}}><Gift x={x as number} y={y as number} w={150} c={c as string} /></g>)}</svg>
    <div style={{position: 'absolute', left: 960, top: 450, transform: `translate(-50%,-50%) scale(${interpolate(s, [t, t + 0.15, t + 0.3], [0.4, 1.1, 1], clamp)})`, textAlign: 'center', fontFamily: S.bold, fontWeight: 900, lineHeight: 0.95}}>
      <div style={{fontSize: 96, color: '#fff', WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>CHRISTMAS WILL COST</div>
      <div style={{fontSize: 210, color: GOLD, WebkitTextStroke: '12px #000', paintOrder: 'stroke fill', textShadow: `0 0 50px ${GOLD}`}}>$1 TRILLION</div>
      <div style={{fontSize: 70, color: '#ff6a6a', WebkitTextStroke: '6px #000', paintOrder: 'stroke fill'}}>WHERE DOES IT ALL GO?</div>
    </div>
    <Flash t={t} d={0.3} color="255,220,150" max={0.4} />
  </AbsoluteFill>;
};

// ================= 3. INTRO – Finn's Christmas studio =================
export const Fireplace: React.FC<{x: number; y: number}> = ({x, y}) => { const {s} = useSec();
  return <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={6}>
    <rect x={-220} y={-300} width={440} height={300} fill="#8a4a3a" />{Array.from({length: 18}, (_, i) => <rect key={i} x={-220 + (i % 6) * 73 + (Math.floor(i / 6) % 2) * 36} y={-300 + Math.floor(i / 6) * 50} width={73} height={50} fill="none" strokeWidth={2} opacity={0.5} />)}
    <rect x={-250} y={-330} width={500} height={40} fill="#5a3022" /><rect x={-130} y={-180} width={260} height={180} fill="#1a0e0a" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 60},0 Q${-90 + i * 60 + Math.sin(s * 9 + i) * 10},${-70 - i * 10} ${-60 + i * 60},${-130 - Math.abs(Math.sin(s * 7 + i)) * 30} Q${-30 + i * 60},${-70} ${-60 + i * 60},0Z`} fill={i === 1 ? GOLD : '#ff7a2a'} stroke="none" style={{filter: 'drop-shadow(0 0 20px #ff9a2a)'}} />)}
    {[-150, 0, 150].map((sx, i) => <g key={sx} transform={`translate(${sx} -290)`}><path d="M-20,0 L20,0 L20,60 L40,70 L40,90 L-20,90Z" fill={[RED, GREEN, RED][i]} /><rect x={-24} y={-6} width={48} height={16} fill={SNOW} /></g>)}
  </g>; };
export const Tree: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const {s: sec} = useSec(); const cols = [RED, GOLD, '#3fd0ff', '#ff7ad9'];
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-30} y={-40} width={60} height={60} fill="#6a3a1a" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-200 + i * 40},${-40 - i * 150} L0,${-250 - i * 150} L${200 - i * 40},${-40 - i * 150}Z`} fill={['#1e7a40', '#238a48', '#2a9a52'][i]} />)}
    {Array.from({length: 16}, (_, i) => { const yy = -80 - (i % 8) * 70; const xx = ((i * 53) % 150 - 75) * (1 - (i % 8) / 9); const c = cols[i % 4]; const on = (i + Math.floor(sec * 2)) % 4 !== 0; return <circle key={i} cx={xx} cy={yy} r={14} fill={c} opacity={on ? 1 : 0.5} style={on ? {filter: `drop-shadow(0 0 8px ${c})`} : undefined} />; })}
    <path d="M0,-560 l14,30 l32,2 l-25,20 l9,32 l-30,-18 l-30,18 l9,-32 l-25,-20 l32,-2Z" fill={GOLD} style={{filter: `drop-shadow(0 0 16px ${GOLD})`}} />
  </g>; };
export const Intro: React.FC = () => {
  const {s} = useSec(); const t0 = T('f905'); const agenda = s >= T('f908');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f906'), x: 1260, y: 480, z: 1.45}, {t: T('f907'), x: 700, y: 520, z: 1.35}, {t: T('f908'), x: 960, y: 520, z: 1.02}];
  return <AbsoluteFill style={{background: '#160a0a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#3a1a22 0%, #2a1018 60%, #12060a 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Fireplace x={300} y={780} /><Tree x={1760} y={800} s={1.0} /><Lights x1={-200} x2={2100} y={60} sag={30} n={30} /></svg></Depth>
      <div style={{position: 'absolute', left: 560, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 100, color: '#fff', textShadow: `0 0 20px ${RED}, 0 0 50px ${RED}`}}>FINNOMICS</div>
      <div style={{position: 'absolute', left: 940, top: 220, width: 780, height: 460, borderRadius: 20, background: '#0e0a12', border: `10px solid ${agenda ? GOLD : RED}`, boxShadow: `0 0 50px ${RED}44`}}>
        {!agenda && <svg width={760} height={440} style={{position: 'absolute'}}><Piggy x={380} y={290} s={1.1} /><Moth x={380} y={120} s={2.2} /><text x={380} y={420} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={32} fill={GOLD}>moth's gift fund: 1 crumb</text></svg>}
        {agenda && <div style={{padding: '30px 50px', fontFamily: S.hand, fontWeight: 700, fontSize: 42, color: '#fff', lineHeight: 1.45}}>{['① how big is a trillion?', '② where it really goes', '③ the debt hangover 💳', '④ returns + scams 🚨', "⑤ Grandma's Christmas club"].map((x, i) => <div key={x} style={{opacity: prog(s, T('f908') + 0.3 + i * 0.6, 0.3)}}>{x}</div>)}</div>}
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="fn2" who="finn" x={560} y={600} R={100} L={FINN} clipY={790} hat={santaHat} poses={[{t: 0, p: 'deskRest'}, {t: t0, p: 'present'}, {t: T('f906'), p: 'point'}, {t: T('f907'), p: 'shrug'}, {t: T('f908'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f906'), e: 'smirk'}, {t: T('f907'), e: 'laugh'}, {t: T('f908'), e: 'focused'}]} />
        <path d="M-300,780 L2220,780 L2220,1300 L-300,1300Z" fill="#4a2a1a" stroke={INK} strokeWidth={8} /><rect x={-300} y={772} width={2520} height={20} fill="#7a4a2a" stroke={INK} strokeWidth={6} />
        <Gift x={180} y={780} w={110} c={GREEN} /><Gift x={1820} y={780} w={90} c={RED} />
      </svg>
    </Cam>
    <Snow n={30} seed={4} o={0.4} />
    {s > T('f907') && s < T('f908') && <Tag x={1100} y={120} text="NOT FINANCIAL ADVICE" sub="(I'M 14 · I GET SOCKS)" t={T('f907') + 0.3} cps={24} color={RED} size={44} />}
    <Tag x={70} y={150} text="FINN" sub="HOST · AGE 14" t={t0 + 0.2} cps={22} color={GOLD} size={36} />
  </AbsoluteFill>;
};

// ================= 4. HOW BIG IS A TRILLION – per second + bill stack around Earth =================
export const BigScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f909'); const stack = s >= T('f914');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('f912'), x: 1100, y: 520, z: 1.12}, {t: T('f914') - 0.05, x: 960, y: 540, z: 1.0}, {t: T('f915'), x: 1150, y: 540, z: 1.15}];
  const ps = T('f912'); const perSec = Math.max(0, s - W('f912', 'every')) * 192206;
  return <AbsoluteFill style={{background: '#0a0f24'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: stack ? 'radial-gradient(ellipse at 60% 40%, #10204a 0%, #040818 70%)' : 'radial-gradient(ellipse at 50% 30%, #3a1a22 0%, #12060a 75%)'}} />
      {!stack && <>
        <div style={{position: 'absolute', left: 820, top: 130, width: 980, padding: '20px 40px', borderRadius: 24, background: 'rgba(10,6,10,0.85)', border: `6px solid ${GOLD}`, textAlign: 'center'}}>
          <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: '#ffb3b3'}}>NRF HOLIDAY FORECAST · NOV + DEC 2026</div>
          <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 120, color: GOLD, textShadow: `0 0 30px ${GOLD}`}}><Money from={0} to={1.013} t={t0 + 0.6} d={1.4} dec={3} unit="T" /></div>
          {s > T('f910') && <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: '#76ff7a', opacity: prog(s, T('f910'), 0.3)}}>▲ +4.2% vs last year</div>}
        </div>
        {s > T('f910b') && s < ps && <Card x={700} y={560} w={820} t={T('f910b')} title="WHY BIGGER?" color="#ff9a3c" size={42}><div>🏷️ higher prices = bigger total</div><div>👵 Ruth's 1960s Christmas = your sneakers</div></Card>}
        {s >= ps && <div style={{position: 'absolute', left: 860, top: 560, width: 900, textAlign: 'center', fontFamily: S.bold, fontWeight: 900}}>
          <div style={{fontSize: 40, color: '#fff'}}>÷ 61 DAYS ÷ 86,400 SECONDS =</div>
          <div style={{fontSize: 110, color: GOLD, WebkitTextStroke: '7px #000', paintOrder: 'stroke fill'}}>$192,206<span style={{fontSize: 56}}> / SEC</span></div>
          {s > W('f912', 'every') && <div style={{fontSize: 44, color: '#9fe8ff'}}>spent since you started watching this: ${Math.round(perSec).toLocaleString('en-US')}</div>}
        </div>}
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          <Who id="fn3" who="finn" x={380} y={610} R={96} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('f910'), p: 'point'}, {t: T('f911'), p: 'think'}, {t: ps, p: 'present'}, {t: T('f913'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f910'), e: 'happy'}, {t: T('f911'), e: 'focused'}, {t: T('f913'), e: 'laugh'}]} />
          {s > T('r9x1') - 0.3 && s < ps && <g transform={`translate(${interpolate(prog(s, T('r9x1') - 0.3, 0.4), [0, 1], [400, 0])} 0)`}><Who id="ru3" who="ruth" x={1700} y={620} R={84} L={RUTH} clipY={1080} poses={[{t: 0, p: 'present'}]} exprs={[{t: 0, e: 'smirk'}]} /></g>}
        </svg>
        {s > T('f913') && s < T('f914') && <Slam x={1300} y={480} t={T('f913') + 0.2} text="🎁 A CAR'S WORTH OF WRAPPING PAPER" size={52} color="#ff7ad9" rot={-4} />}
      </>}
      {stack && <BillStack />}
    </Cam>
    <Chip text="HOW BIG IS A TRILLION?" t={t0 + 0.1} />
  </AbsoluteFill>;
};
const BillStack: React.FC = () => {
  const {s} = useSec(); const t = T('f914'); const wrap = prog(s, T('f915'), 2.2, Easing.inOut(Easing.cubic)); const h = prog(s, W('f914', 'stack') + 1.2, 2.0);
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Particles w={1920} h={1080} n={60} color="rgba(255,255,255,0.5)" seed="st" rise={5} size={2} />
      <g transform="translate(1250 540)" stroke={INK} strokeWidth={8}>
        <circle r={260} fill="#2a6ad8" /><path d="M-180,-120 Q-100,-200 -20,-150 Q40,-100 -40,-40 Q-120,10 -180,-60Z M40,40 Q120,0 180,60 Q200,160 100,190 Q40,150 40,40Z M-60,120 Q0,100 20,170 Q-40,230 -100,180Z" fill="#3fbf5a" strokeWidth={5} />
        <circle r={260} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={18} />
        {[0, 1, 2].map((i) => { const p = Math.min(1, Math.max(0, wrap * 2.7 - i)); return p > 0 && <ellipse key={i} rx={300 + i * 22} ry={90 + i * 10} fill="none" stroke="#7fd46a" strokeWidth={22} strokeDasharray={`${p * 1300} 3000`} transform={`rotate(${-18 + i * 14})`} style={{filter: 'drop-shadow(0 0 10px #7fd46a)'}} />; })}
      </g>
      <g transform="translate(380 900)" stroke={INK} strokeWidth={5}>
        {Array.from({length: 26}, (_, i) => i / 26 < h && <rect key={i} x={-90} y={-i * 26 - 24} width={180} height={22} rx={3} fill={i % 2 ? '#7fd46a' : '#9ae082'} />)}
        <text x={0} y={60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff" stroke="none">$1 BILLS · 0.11 mm EACH</text>
      </g>
      <RingBox x={1250} y={540} w={620} h={620} t={T('f915') + 2.4} pad={8} sw={7} color={GOLD} />
    </svg>
    <Label x={1250} y={140} t={W('f914', 'stack') + 0.6} center text="1 TRILLION × $1 = 109,000 km tall" size={56} color={GOLD} />
    {s > T('f915') && <Slam x={1250} y={930} t={W('f915', 'three') - 0.1} text="≈ 2.7× AROUND EARTH 🎀" size={70} color="#7fd46a" />}
  </>;
};

// ================= 5. NORTH POLE ACCOUNTING – Jingles splits the trillion =================
export const PoleScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('j901'); const jt = T('j902');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('j901', 0.5), x: 1250, y: 500, z: 1.2}, {t: T('f916'), x: 600, y: 520, z: 1.2}, {t: T('j9x1'), x: 1250, y: 500, z: 1.2}, {t: T('f916b'), x: 960, y: 520, z: 1.0}];
  const r = prog(s, jt, 1.5);
  return <AbsoluteFill style={{background: '#0c1a26'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#1d3a52 0%, #12283a 60%, #0a1622 100%)'}} />
      <Depth d={1.4}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-200 + i * 420} 120)`} stroke={INK} strokeWidth={5}><rect width={300} height={420} fill="#5a3a22" />{[0, 1, 2, 3].map((j) => <rect key={j} x={14} y={14 + j * 100} width={272} height={84} fill="#3a2414" />)}{[0, 1, 2, 3].map((j) => Array.from({length: 6}, (_, b) => <rect key={j * 10 + b} x={24 + b * 44} y={30 + j * 100} width={34} height={64} fill={[RED, GREEN, GOLD, '#3f8cff'][(b + j + i) % 4]} strokeWidth={3} />))}</g>)}
        <text x={960} y={110} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill={GOLD} stroke={INK} strokeWidth={4} paintOrder="stroke">NORTH POLE ACCOUNTING · EST. 1822</text>
      </svg></Depth>
      <Floor y={800} c="#3a2a1e" top="#6a4a2e" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="jg1" who="jingles" x={1460} y={590} R={88} L={JINGLES} clipY={800} hat={elfHat} poses={[{t: 0, p: 'present'}, {t: jt, p: 'point'}, {t: T('j902', 0.7), p: 'shrug'}, {t: T('j9x1'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('j902', 0.7), e: 'smirk'}, {t: T('j9x1'), e: 'happy'}]} />
        <Who id="fn4" who="finn" x={330} y={610} R={88} L={FINN} clipY={800} hat={santaHat} poses={[{t: 0, p: 'idle'}, {t: T('f916'), p: 'recoil', stiff: 220}, {t: T('j9x1'), p: 'think'}, {t: T('f916b'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f916'), e: 'shock'}, {t: T('j9x1'), e: 'focused'}, {t: T('f916b'), e: 'happy'}]} sweat={s > T('f916') && s < T('j9x1')} />
        <path d="M900,800 L1600,800 L1640,1080 L860,1080Z" fill="#7a4a2a" stroke={INK} strokeWidth={8} /><rect x={880} y={790} width={740} height={22} fill="#9a6a3a" stroke={INK} strokeWidth={6} />
        <g transform="translate(980 760) rotate(-6)" stroke={INK} strokeWidth={4}><rect width={180} height={36} rx={4} fill="#f4e2b8" /><text x={90} y={26} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill={INK} stroke="none">LEDGER 2026</text></g>
      </svg>
      {/* receipt */}
      {s > jt - 0.2 && <div style={{position: 'absolute', left: 640, top: 110, width: 520, height: 120 + r * 520, overflow: 'hidden', background: '#fffdf4', border: '5px solid #2b2333', borderRadius: 6, boxShadow: '0 20px 40px rgba(0,0,0,0.5)', fontFamily: 'Courier New, monospace', fontWeight: 700, fontSize: 30, color: '#2b2333', padding: '18px 24px', transform: 'rotate(-3deg)'}}>
        <div style={{textAlign: 'center', fontSize: 34}}>🎅 NORTH POLE RECEIPT</div><div>-------------------------</div>
        <div>US HOLIDAY SALES</div><div style={{textAlign: 'right'}}>$1,013,000,000,000</div>
        <div>÷ PEOPLE (USA)</div><div style={{textAlign: 'right'}}>341,800,000</div><div>-------------------------</div>
        <div style={{fontSize: 40, color: RED}}>PER PERSON  ≈ $2,964</div><div style={{fontSize: 24}}>incl. babies 👶 (bad at budgets)</div></div>}
    </Cam>
    <Chip text="NORTH POLE ACCOUNTING" t={t0} color={GREEN} />
    {s > T('j901') && s < jt && <Tag x={1380} y={150} text="JINGLES" sub="ELF · ACCOUNTANT" t={t0 + 0.2} cps={22} color={GREEN} size={38} />}
    {s > T('f916') && s < T('j9x1') && <Slam x={380} y={230} t={T('f916') + 0.3} text="I SPEND $3 ON GUM" size={60} color="#ff7ad9" />}
    {s > T('j9x1') && s < T('f916b') && <Tag x={1180} y={150} text="AVERAGE ≠ YOU" sub="SOME WAY MORE, SOME WAY LESS" t={T('j9x1') + 0.3} cps={24} color={GOLD} size={40} />}
  </AbsoluteFill>;
};

// ================= 6. THE TWIST – the giant shopping cart =================
const Cart: React.FC<{fill: number}> = ({fill}) => { const items = ['🦃', '🧻', '🔋', '👕', '🎮', '🧸', '🍪', '🎄', '🧦', '📺', '🎀', '🥫'];
  return <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M-340,-220 L340,-220 L290,80 L-300,80Z" fill="rgba(200,215,235,0.25)" />
    {items.map((e, i) => i / items.length < fill && <text key={i} x={-260 + (i % 6) * 100} y={40 - Math.floor(i / 6) * 120 - (i % 2) * 20} fontSize={110} stroke="none">{e}</text>)}
    <path d="M-340,-220 L340,-220 L290,80 L-300,80Z" fill="none" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-300 + i * 100},-220 L${-280 + i * 95},80`} strokeWidth={4} />)}
    <path d="M340,-220 L420,-300 L480,-300" strokeWidth={12} strokeLinecap="round" /><path d="M-300,80 L-280,150 L290,150 L290,80" fill="none" />
    <circle cx={-220} cy={190} r={40} fill="#333" /><circle cx={220} cy={190} r={40} fill="#333" />
  </g>; };
export const TwistScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f917'); const fill = prog(s, T('f918'), 5) * 0.7 + prog(s, T('j903'), 3) * 0.3; const no = T('f919');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 520, z: 1.0}, {t: T('f918'), x: 1160, y: 480, z: 1.15}, {t: no, x: 960, y: 520, z: 1.0}, {t: T('j903'), x: 1100, y: 500, z: 1.15}, {t: T('f921'), x: 960, y: 540, z: 1.0}];
  return <AbsoluteFill style={{background: '#1a1410'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#f2efe6 0%, #d9d2c2 60%, #b9b0a0 100%)'}} />
      <Depth d={1.35}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${-260 + i * 520} 120)`} stroke={INK} strokeWidth={5}><rect width={420} height={560} fill="#c9c2b2" />{[0, 1, 2, 3].map((j) => <g key={j}><rect x={0} y={60 + j * 130} width={420} height={14} fill="#8a8272" />{Array.from({length: 7}, (_, b) => <rect key={b} x={14 + b * 58} y={8 + j * 130} width={46} height={52} fill={[RED, GREEN, GOLD, '#3f8cff', '#ff7ad9'][(b + j + i) % 5]} strokeWidth={3} />)}</g>)}</g>)}
        {Array.from({length: 4}, (_, i) => <g key={i} transform={`translate(${100 + i * 520} 50)`}><rect x={-80} y={-26} width={160} height={52} rx={6} fill={GREEN} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">AISLE {i + 3}</text></g>)}</svg></Depth>
      <Floor y={820} c="#cfc6b4" top="#e8e0cf" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <g transform="translate(1200 640) scale(0.95)"><Cart fill={fill} /></g>
        <Who id="fn5" who="finn" x={430} y={610} R={92} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'think'}, {t: T('f918'), p: 'present'}, {t: no, p: 'point'}, {t: T('f920'), p: 'present'}, {t: T('f921'), p: 'shrug'}, {t: T('f921b'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f918'), e: 'focused'}, {t: T('f920'), e: 'happy'}, {t: T('f921'), e: 'worried'}, {t: T('f921b'), e: 'focused'}]} />
        {s > T('j903') - 0.5 && <g transform={`translate(0 ${interpolate(prog(s, T('j903') - 0.5, 0.4, Easing.out(Easing.back(1.4))), [0, 1], [500, 0])})`}><Who id="jg2" who="jingles" x={1700} y={640} R={74} L={JINGLES} clipY={1080} hat={elfHat} poses={[{t: 0, p: 'present'}, {t: T('f920'), p: 'idle'}]} exprs={[{t: 0, e: 'laugh'}, {t: T('f920'), e: 'happy'}]} /></g>}
      </svg>
    </Cam>
    <Chip text="THE TWIST" t={t0} color="#ff7ad9" />
    {s < T('f918') && <Slam x={1250} y={260} t={W('f917', 'not')} text="NOT ALL PRESENTS!" size={80} color={RED} />}
    {s > T('f918') && s < no && <Tag x={1000} y={110} text="NRF = ALL STORE SALES" sub="NOV + DEC · FOOD, CLOTHES, TOILET PAPER…" t={T('f918') + 0.2} cps={26} color={GREEN} size={40} />}
    {s > no && s < T('j903') && <Card x={980} y={90} w={820} t={no + 0.1} title="NOT COUNTED ✗" color={RED} size={46}>
      {['🚗 car dealers', '⛽ gas stations', '🍔 restaurants'].map((x, i) => <div key={x} style={{opacity: prog(s, no + 0.4 + i * 0.5, 0.25), textDecoration: 'line-through', textDecorationColor: RED, textDecorationThickness: 6}}>{x}</div>)}</Card>}
    {s > T('f921') && s < T('f921b') && <div style={{position: 'absolute', left: 1080, top: 120, width: 700, textAlign: 'center', fontFamily: S.bold, fontWeight: 900}}><div style={{fontSize: 170, color: GOLD, WebkitTextStroke: '9px #000', paintOrder: 'stroke fill'}}><Money from={0} to={56} t={T('f921') + 0.2} d={0.8} pre="" unit="%" /></div><div style={{fontSize: 40, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill'}}>say the economy changes their spending</div></div>}
    {s > T('f921b') && <Slam x={1280} y={240} t={T('f921b') + 0.3} text="📣 EVERY AD IS SCREAMING" size={62} color="#ff9a3c" />}
  </AbsoluteFill>;
};

// ================= 7. ONLINE – 2 a.m. couch =================
export const OnlineScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f922'); const pie = prog(s, T('f923'), 1.2);
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('t904'), x: 760, y: 560, z: 1.35}, {t: T('f924'), x: 960, y: 540, z: 1.0}, {t: T('t9x1'), x: 760, y: 560, z: 1.3}, {t: T('f925b'), x: 960, y: 540, z: 1.0}];
  const a = pie * 0.2716 * Math.PI * 2; const px = Math.sin(a) * 200, py = -Math.cos(a) * 200;
  return <AbsoluteFill style={{background: '#06061a'}}>
    <Cam keys={hold(cam)}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'radial-gradient(ellipse at 40% 60%, #1d2a6a 0%, #0a0c2a 55%, #04040f 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><rect x={80} y={120} width={360} height={300} fill="#0b1030" stroke={INK} strokeWidth={10} /><circle cx={260} cy={230} r={50} fill="#fff8d8" opacity={0.8} />{Array.from({length: 20}, (_, i) => <circle key={i} cx={100 + (i * 71) % 330} cy={140 + (i * 53) % 260} r={2} fill="#fff" />)}
        <g transform="translate(260 120)" stroke={INK} strokeWidth={4}><rect x={-30} y={-90} width={60} height={70} rx={8} fill="#fff" /><text y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} stroke="none">2:00</text></g></svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}} stroke={INK} strokeWidth={8}>
        <path d="M200,560 Q200,500 260,500 L1060,500 Q1120,500 1120,560 L1120,820 L200,820Z" fill="#6a3a8a" /><rect x={160} y={640} width={1000} height={180} rx={30} fill="#7a4a9a" />
      </svg>
      <Floor y={820} c="#1a1430" top="#2a2248" />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <Who id="ty2" who="tyler" x={760} y={560} R={92} L={{...TYLER, hoodie: ['#5a7ad8', '#33489a', '#9ab4ff']}} clipY={1080} hat={beanie(GREEN)} poses={[{t: 0, p: 'phone'}, {t: T('t904'), p: 'armsUp'}, {t: T('f924'), p: 'phone'}, {t: T('t9x1'), p: 'present'}, {t: T('f925b'), p: 'phone'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t904'), e: 'laugh'}, {t: T('f924'), e: 'focused'}, {t: T('t9x1'), e: 'smirk'}]} />
        <Who id="fn6" who="finn" x={380} y={600} R={86} L={FINN} clipY={1080} hat={santaHat} poses={[{t: 0, p: 'present'}, {t: T('t904'), p: 'facepalm'}, {t: T('f924'), p: 'point'}, {t: T('f925'), p: 'present'}, {t: T('t9x1'), p: 'think'}, {t: T('f925b'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t904'), e: 'smirk'}, {t: T('f924'), e: 'focused'}, {t: T('f925b'), e: 'happy'}]} />
        <Glow x={760} y={520} w={300} h={200} color="#9ab4ff" o={0.3} />
      </svg>
    </Cam>
    <Chip text="ONLINE VS STORES" t={t0} color="#3fd0ff" />
    {s < T('t904') && <div style={{position: 'absolute', left: 1240, top: 160, width: 560, textAlign: 'center'}}>
      <svg width={560} height={480}><g transform="translate(280 240)" stroke={INK} strokeWidth={6}><circle r={200} fill="#3a3550" />{pie > 0 && <path d={`M0,0 L0,-200 A200,200 0 ${a > Math.PI ? 1 : 0} 1 ${px},${py}Z`} fill="#3fd0ff" />}<circle r={80} fill="#0a0c2a" /></g>
        <text x={280} y={256} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={48} fill="#fff">{Math.round(pie * 27)}%</text></svg>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 52, color: '#3fd0ff', WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>ONLINE: <Money from={0} to={275.1} t={t0 + 0.6} d={1.2} dec={1} unit="B" /></div>
      <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: '#cfd8ff'}}>Adobe forecast · Nov 1 – Dec 31</div></div>}
    {s > T('t904') && s < T('f924') && <Slam x={1350} y={300} t={W('t904', 'heated')} text="🔥 BLANKET FOR MY BLANKET" size={60} color="#ff9a3c" />}
    {s > T('f924') && s < T('f925') && <Card x={1080} y={180} w={720} t={T('f924')} title="ONLINE RECORDS" color="#3fd0ff" size={52}><div>🛍️ Black Friday: $13.1B</div><div style={{opacity: prog(s, W('f924', 'cyber'), 0.3)}}>💻 Cyber Monday: $15B+</div></Card>}
    {s > T('f925') && s < T('t9x1') && <div style={{position: 'absolute', left: 1180, top: 170, width: 600, textAlign: 'center', fontFamily: S.bold, fontWeight: 900}}><div style={{fontSize: 180, color: '#ff9a3c', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill'}}>43%</div><div style={{fontSize: 44, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill'}}>start before November 🎃→🎄</div></div>}
    {s > T('t9x1') && s < T('f925b') && <Tag x={1150} y={180} text="JULY: CHRISTMAS SWEATER ☀️🥵" t={T('t9x1') + 0.3} cps={24} color={RED} size={40} />}
    {s > T('f925b') && <Card x={1100} y={180} w={720} t={T('f925b') + 0.3} title="SMART PART ✅" color={GREEN} size={46}><div>spread it out → pay cash</div><div>not one giant card bill</div></Card>}
  </AbsoluteFill>;
};
export {Sparkle, LineDraw, Flash, GOLD};
