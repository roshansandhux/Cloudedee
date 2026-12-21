// short08 – "How Visa Makes Money Without Lending You Money" (9:16, ~68 s, Hope). Timed from words.json.
// Facts: four-party model (cardholder, issuer, acquirer/merchant provider, network); Visa authorizes/clears/settles and earns
// service, data-processing and international fees from issuers and acquirers (Visa 10-K); interchange goes mostly to the issuer;
// the issuer is the lender and earns card interest / bears credit risk. Visa processed ≈ 234B transactions in FY2024 (Visa 10-K).
// Generic card art ("NETWORK"), no brand logo.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT08_DUR = Math.round(68.5 * 30);
const WD = WORDS as Wd[];
const CY = '#35d6ff', BLU = '#2a5bd8', ORG = '#ff9a3a', GRN = '#3fcf6a', RED = '#ff4d3d', CREAM = '#fff4dc', PUR = '#a77bff';
const Captions = makeCaptions(WD, {
  hi: ['restaurant', 'chicken', 'burger', 'visa', "visa's", 'card', 'bank', 'payment', 'network', 'approve', 'seconds', 'money', 'fees', 'billions', 'transactions', 'coffee', 'car', 'flight', 'lender', 'interest', 'risk', 'genius', 'provider', 'move', 'issuing'],
  red: ['risk', "don't"],
  brk: ['restaurant', 'burger', 'card', 'paid', 'payment', 'do', 'burger', 'bank', 'provider', 'visa', 'card', 'message', 'response', 'seconds', 'money', 'providers', 'services', 'transactions', 'coffee', 'car', 'flight', 'bill', 'lender', 'interest', 'repaying', 'model', 'chicken', 'restaurant', 'money', 'move'],
  merge: [[['ten-dollar'], '$10']],
});
const YOU: PersonLook = {hair: 'curly', hairColor: '#2a1a12', outfit: 'shirt', top: ORG, bottom: '#2f3646', skin: '#b5795a'};
const CHEF: PersonLook = {hair: 'cap', hairColor: '#3a2618', outfit: 'vest', top: RED, bottom: '#2a2a33', skin: '#f0c49a', mustache: true};
const BANKER: PersonLook = {hair: 'bun', hairColor: '#4a3020', outfit: 'suit', top: '#1f4a3a', bottom: '#1c2438', skin: '#e9b48c', accent: GRN};

// ---------- props ----------
const Burger: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><path d="M -110 -10 Q -110 -110 0 -110 Q 110 -110 110 -10 Z" fill="#e8a24a" stroke={INK2} strokeWidth={7} />{[-60, -20, 30, 70].map((x, i) => <ellipse key={i} cx={x} cy={-70 + (i % 2) * 14} rx={7} ry={4} fill={CREAM} />)}
    <path d="M -120 -10 Q -60 14 0 -6 Q 60 14 120 -10 L 120 4 L -120 4 Z" fill="#5fbf5a" stroke={INK2} strokeWidth={5} /><rect x={-116} y={4} width={232} height={34} rx={14} fill="#c9a26a" stroke={INK2} strokeWidth={6} />
    <path d="M -112 38 L 112 38 Q 112 80 0 80 Q -112 80 -112 38 Z" fill="#e8a24a" stroke={INK2} strokeWidth={7} /></g>
);
const CardG: React.FC<{x: number; y: number; s?: number; rot?: number; glow?: number}> = ({x, y, s = 1, rot = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} style={{filter: glow ? `drop-shadow(0 0 ${30 * glow}px ${CY})` : undefined}}>
    <rect x={-170} y={-108} width={340} height={216} rx={22} fill={BLU} stroke={INK2} strokeWidth={8} /><rect x={-170} y={-108} width={340} height={216} rx={22} fill="url(#cg8)" />
    <rect x={-130} y={-50} width={60} height={46} rx={8} fill="#ffd36a" stroke={INK2} strokeWidth={4} />
    <text x={-130} y={50} fontFamily={F.head} fontWeight={800} fontSize={26} fill="#dfe8ff" letterSpacing={4}>•••• 4821</text>
    <text x={140} y={-62} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={26} fill="#fff" letterSpacing={2}>NETWORK</text>
    <defs><linearGradient id="cg8" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.25} /><stop offset="0.6" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
  </g>
);
const Bank: React.FC<{x: number; y: number; s?: number; label?: string; c?: string}> = ({x, y, s = 1, label = 'YOUR BANK', c = GRN}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -150 -150 L 0 -230 L 150 -150 Z" fill="#e6e0d0" stroke={INK2} strokeWidth={7} /><rect x={-140} y={-150} width={280} height={24} fill="#d0c8b4" stroke={INK2} strokeWidth={6} />
    {[-100, -35, 35, 100].map((xx) => <rect key={xx} x={xx - 14} y={-126} width={28} height={110} fill="#f2ecdc" stroke={INK2} strokeWidth={5} />)}<rect x={-160} y={-16} width={320} height={30} fill="#d0c8b4" stroke={INK2} strokeWidth={6} />
    <text y={-168} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={30} fill={INK2}>$</text>
    <rect x={-120} y={30} width={240} height={50} rx={12} fill={c} stroke={INK2} strokeWidth={5} /><text y={66} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill="#fff">{label}</text></g>
);
const Hub: React.FC<{x: number; y: number; s?: number; pulse?: number}> = ({x, y, s = 1, pulse = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={120 + pulse * 20} fill="none" stroke={CY} strokeWidth={4} opacity={0.5 - pulse * 0.4} /><circle r={100} fill="#0e1e3a" stroke={CY} strokeWidth={8} style={{filter: `drop-shadow(0 0 20px ${CY})`}} />
    {Array.from({length: 6}).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 1.047) * 70} y2={Math.sin(i * 1.047) * 70} stroke={CY} strokeWidth={5} />)}{Array.from({length: 6}).map((_, i) => <circle key={i} cx={Math.cos(i * 1.047) * 70} cy={Math.sin(i * 1.047) * 70} r={12} fill={CY} />)}<circle r={22} fill="#fff" />
    <text y={150} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={CY}>VISA NETWORK</text></g>
);
const Shopfront: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-160} y={-220} width={320} height={220} fill={CREAM} stroke={INK2} strokeWidth={7} /><rect x={-180} y={-280} width={360} height={66} rx={10} fill={RED} stroke={INK2} strokeWidth={7} /><text y={-235} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill="#fff">BURGER BARN</text>
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${-160 + i * 53.3} -214 l 53.3 0 l 0 28 q -26.6 18 -53.3 0 Z`} fill={i % 2 ? '#fff' : RED} stroke={INK2} strokeWidth={4} />)}<rect x={-120} y={-150} width={140} height={110} fill="#ffe2a0" stroke={INK2} strokeWidth={5} /><rect x={50} y={-140} width={80} height={140} fill="#8a4a2a" stroke={INK2} strokeWidth={5} /></g>
);
const Terminal: React.FC<{x: number; y: number; s?: number; ok?: number}> = ({x, y, s = 1, ok = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-90} y={-150} width={180} height={300} rx={24} fill="#2a2f3a" stroke={INK2} strokeWidth={7} /><rect x={-66} y={-124} width={132} height={110} rx={10} fill={ok ? GRN : '#9fe8ff'} />
    {ok > 0 ? <path d="M -30 -70 L -8 -46 L 34 -92" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" /> : <text y={-56} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={INK2}>$10</text>}
    {Array.from({length: 9}).map((_, i) => <rect key={i} x={-60 + (i % 3) * 44} y={10 + Math.floor(i / 3) * 40} width={32} height={28} rx={6} fill="#4a5262" />)}</g>
);
const Coin: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 22, o = 1}) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r} fill="#ffcf3a" stroke={INK2} strokeWidth={4} /><text y={r * 0.38} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 1.1} fill="#a06a10">$</text></g>;
const Bg: React.FC<{a: string; b: string}> = ({a, b}) => <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b})`}} />;
const Grid: React.FC<{o?: number}> = ({o = 0.25}) => { const f = useCurrentFrame(); return <VSvg o={o}>{Array.from({length: 14}).map((_, i) => <line key={'h' + i} x1={0} x2={W} y1={((i * 150 + f * 2) % 2100) - 90} y2={((i * 150 + f * 2) % 2100) - 90} stroke={CY} strokeWidth={2} />)}{Array.from({length: 8}).map((_, i) => <line key={'v' + i} y1={0} y2={1920} x1={i * 150 + 15} x2={i * 150 + 15} stroke={CY} strokeWidth={2} />)}</VSvg>; };

// ---------- scenes ----------
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const tap = ramp(f, r(3.4), r(4.0), easeOut); const ok = f > r(4.2) ? 1 : 0;
  return (
    <Fade d={d} inF={0} outF={4}>
      <Bg a="#3a1a10" b="#120806" />
      <Glow x={540} y={1100} r={700} c="rgba(255,154,58,0.25)" />
      <VSvg>
        <rect x={0} y={1180} width={W} height={760} fill="#5a3422" /><rect x={0} y={1160} width={W} height={40} fill="#7a4a32" stroke={INK2} strokeWidth={6} />
        <g transform={`translate(300 1060) scale(${1 + 0.03 * Math.sin(f / 6)})`}><Burger s={1.2} /></g>
        <g transform="translate(300 900)"><rect x={-70} y={-36} width={140} height={72} rx={14} fill={YEL} stroke={INK2} strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={50} fill={INK2}>$10</text></g>
        <Terminal x={780} y={1010} s={1.05} ok={ok} />
        <CardG x={780 + (1 - tap) * 80} y={820 + tap * 60} s={0.8} rot={-14 + tap * 10} glow={tap} />
        {ok > 0 && [0, 1, 2].map((i) => <circle key={i} cx={780} cy={900} r={60 + ((f * 4 + i * 40) % 120)} fill="none" stroke={GRN} strokeWidth={6} opacity={0.5} />)}
      </VSvg>
      <Head at={-10} y={300} size={128} color={YEL} glow="rgba(255,210,63,0.6)">WHO GETS<br />YOUR MONEY?</Head>
    </Fade>
  );
};
const Paid: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const a = ramp(f, r(5.3), r(5.8), easeOutBack); const b = ramp(f, r(6.4), r(6.9), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#f4e8d4" b="#d8c4a4" />
      <VSvg>
        <g transform={`translate(300 820) scale(${a})`}><Shopfront x={0} y={0} s={1.05} /><circle cx={120} cy={-300} r={50} fill={GRN} stroke={INK2} strokeWidth={6} /><path d="M 96 -300 L 114 -282 L 146 -318" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>
        <g transform={`translate(780 1140) scale(${b})`}><Bank x={0} y={0} s={1.05} /></g>
      </VSvg>
      <Tag at={r(5.4)} x={300} y={880} c={GRN}>restaurant: PAID</Tag>
      <Tag at={r(6.9)} x={780} y={1300} c={BLU}>bank: handles it</Tag>
    </Fade>
  );
};
const What: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(8.3), r(8.9), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e1a36" b="#04070e" />
      <Grid />
      <VSvg><CardG x={540} y={860} s={1.9 * k} rot={Math.sin(f / 10) * 6} glow={0.6} /><text x={540} y={1180} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={220} fill={YEL} stroke="#000" strokeWidth={8} paintOrder="stroke" opacity={k}>?</text></VSvg>
      <Head at={r(8.2)} y={300} size={104}>WHAT DOES<br /><span style={{color: CY}}>VISA DO?</span></Head>
    </Fade>
  );
};
const Four: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const at = [r(14.5), r(15.2), r(16.1), r(17.9)]; const ks = at.map((a) => ramp(f, a, a + 9, easeOutBack));
  const P = [[270, 900], [810, 880], [270, 1250], [810, 1200]] as const; const bk = ramp(f, r(11.2), r(11.8), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a1430" b="#07060e" />
      <Glow x={540} y={1060} r={420} c="rgba(255,154,58,0.18)" />
      <VSvg>
        {[0, 1, 2, 3].map((i) => ks[i] > 0 && <line key={i} x1={540} y1={1060} x2={P[i][0]} y2={P[i][1] - 140} stroke={CY} strokeWidth={6} strokeDasharray="16 12" strokeDashoffset={-f * 3} opacity={0.6 * ks[i]} />)}
        <g transform={`translate(540 1060) scale(${bk * 0.9})`}><Burger /></g>
        {ks[1] > 0 && <g transform={`translate(${P[1][0]} ${P[1][1] - 80}) scale(${0.95 * ks[1]})`}><Bank x={0} y={0} /></g>}
        {ks[2] > 0 && <g transform={`translate(${P[2][0]} ${P[2][1] - 140}) scale(${0.9 * ks[2]})`}><Terminal x={0} y={0} /></g>}
        {ks[2] > 0 && <text x={P[2][0]} y={P[2][1] + 30} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill={PUR} opacity={ks[2]}>PAYMENT PROVIDER</text>}
        {ks[3] > 0 && <Hub x={P[3][0]} y={P[3][1] - 160} s={1.0 * ks[3]} pulse={(f % 30) / 30} />}
        {ks[0] > 0 && <text x={P[0][0]} y={P[0][1] + 50} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={ORG} opacity={ks[0]}>YOU</text>}
      </VSvg>
      {ks[0] > 0 && <Person x={P[0][0]} y={P[0][1]} s={0.46 * ks[0]} look={YOU} pose="wave" mouth="grin" seed={1} />}
      <Head at={r(10.8)} y={250} size={92}><span style={{color: YEL}}>4</span> PLAYERS<br />BETWEEN YOU &amp;</Head>
    </Fade>
  );
};
const Message: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const go = ramp(f, r(21.3), r(23.2)); const back = ramp(f, r(26.0), r(27.4)); const chk = ramp(f, r(24.7), r(25.6));
  const P = [[200, 1250], [540, 760], [880, 1250]] as const; // card → hub → bank
  const pt = (t: number) => t < 0.5 ? [P[0][0] + (P[1][0] - P[0][0]) * t * 2, P[0][1] + (P[1][1] - P[0][1]) * t * 2] : [P[1][0] + (P[2][0] - P[1][0]) * (t - 0.5) * 2, P[1][1] + (P[2][1] - P[1][1]) * (t - 0.5) * 2];
  const m = pt(go); const bk = pt(1 - back);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0a1830" b="#03060c" />
      <Grid o={0.18} />
      <VSvg>
        <polyline points={P.map((p) => p.join(',')).join(' ')} fill="none" stroke={CY} strokeWidth={10} opacity={0.35} />
        <CardG x={P[0][0]} y={P[0][1]} s={0.62} rot={-8} glow={ramp(f, r(19.0), r(19.6))} />
        <Hub x={P[1][0]} y={P[1][1]} s={0.85} pulse={(f % 24) / 24} />
        <g transform={`translate(${P[2][0]} ${P[2][1] + 60}) scale(0.62)`}><Bank x={0} y={0} /></g>
        {go > 0 && go < 1 && <g transform={`translate(${m[0]} ${m[1]})`}><rect x={-70} y={-44} width={140} height={88} rx={12} fill={CREAM} stroke={INK2} strokeWidth={6} style={{filter: `drop-shadow(0 0 18px ${CY})`}} /><path d="M -70 -44 L 0 10 L 70 -44" fill="none" stroke={INK2} strokeWidth={5} /><text y={34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={22} fill={INK2}>$10 OK?</text></g>}
        {chk > 0 && back === 0 && <g transform={`translate(880 960) scale(${chk})`}><rect x={-130} y={-60} width={260} height={120} rx={18} fill="#14281c" stroke={GRN} strokeWidth={6} /><text y={-12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={GRN}>✓ funds</text><text y={28} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={28} fill={GRN}>✓ not fraud</text></g>}
        {back > 0 && back < 1 && <g transform={`translate(${bk[0]} ${bk[1]})`}><rect x={-110} y={-40} width={220} height={80} rx={40} fill={GRN} stroke={INK2} strokeWidth={6} style={{filter: `drop-shadow(0 0 18px ${GRN})`}} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={36} fill="#fff">APPROVED</text></g>}
      </VSvg>
      <Head at={r(18.8)} y={260} size={90}>TAP →<br /><span style={{color: CY}}>A MESSAGE FLIES</span></Head>
    </Fade>
  );
};
const Seconds: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const t = Math.min(2, (f - r(27.6)) / 30 * 1.0);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#102a1c" b="#040c06" />
      <Glow x={540} y={880} r={500} c="rgba(63,207,106,0.3)" />
      <VSvg><g transform="translate(540 900)"><circle r={300} fill="#0c1a12" stroke={GRN} strokeWidth={14} /><rect x={-40} y={-370} width={80} height={60} rx={10} fill={GRN} /><circle r={300} fill="none" stroke={YEL} strokeWidth={20} strokeDasharray={`${Math.max(0, t / 2) * 1885} 1885`} transform="rotate(-90)" /><line x1={0} y1={0} x2={Math.sin(t * Math.PI) * 230} y2={-Math.cos(t * Math.PI) * 230} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><text y={160} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={90} fill="#fff">{Math.max(0, t).toFixed(1)}s</text></g></VSvg>
      <Head at={r(27.5)} y={260} size={110}>IN <span style={{color: GRN}}>SECONDS</span></Head>
    </Fade>
  );
};
const Fees: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const flow = f > r(35.3) ? 1 : 0;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a2010" b="#0a0804" />
      <Glow x={540} y={760} r={500} c="rgba(53,214,255,0.25)" />
      <VSvg>
        <Hub x={540} y={720} s={1.1} pulse={(f % 30) / 30} />
        <g transform="translate(240 1260) scale(0.6)"><Bank x={0} y={0} label="BANKS" /></g>
        <g transform="translate(840 1250)"><Terminal x={0} y={0} s={0.7} /></g>
        <text x={840} y={1400} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={32} fill={PUR}>PROVIDERS</text>
        {flow > 0 && Array.from({length: 10}).map((_, i) => { const p = ((f - r(35.3)) / 26 + i * 0.1) % 1; const from = i % 2 ? [840, 1120] : [240, 1120]; return <Coin key={i} x={from[0] + (540 - from[0]) * p} y={from[1] + (860 - from[1]) * p} r={26} o={1 - p * 0.3} />; })}
      </VSvg>
      <Head at={r(30.0)} y={250} size={92}>HOW VISA<br /><span style={{color: YEL}}>MAKES MONEY</span></Head>
      <Tag at={r(35.5)} x={540} y={1010} c={YEL}>network fees</Tag>
      <Tag at={r(36.6)} x={540} y={490} c="#9fb0d0">(the swipe fee mostly goes to the banks)</Tag>
    </Fade>
  );
};
const Billions: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = Math.round(234e9 * Math.pow(ramp(f, r(38.4), r(41.2), easeOut), 1.6));
  const items: [number, React.ReactNode, string][] = [[r(41.9), <Burger key="b" s={0.7} />, 'burger'], [r(42.7), <g key="c"><path d="M -60 -60 L 60 -60 L 46 70 L -46 70 Z" fill={CREAM} stroke={INK2} strokeWidth={7} /><rect x={-66} y={-80} width={132} height={26} rx={8} fill="#6a3a22" stroke={INK2} strokeWidth={6} /><rect x={-62} y={-10} width={124} height={34} fill="#6a3a22" /></g>, 'coffee'], [r(43.6), <g key="car"><path d="M -150 30 L -130 -20 L -60 -60 L 60 -60 L 120 -20 L 160 0 L 160 40 L -150 40 Z" fill={RED} stroke={INK2} strokeWidth={7} /><circle cx={-90} cy={44} r={28} fill={INK2} /><circle cx={100} cy={44} r={28} fill={INK2} /></g>, 'car'], [r(44.7), <g key="pl"><path d="M -170 0 Q -170 -30 -120 -30 L 120 -30 Q 170 -30 180 0 Q 170 30 120 30 L -120 30 Q -170 30 -170 0 Z" fill="#f2f4f8" stroke={INK2} strokeWidth={7} /><path d="M -20 -26 L 40 -110 L 70 -110 L 40 -26 Z M -20 26 L 40 110 L 70 110 L 40 26 Z" fill="#c8cede" stroke={INK2} strokeWidth={6} /></g>, 'flight']];
  const cur = items.filter(([a]) => f >= a).length - 1;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#0e1a36" b="#04070e" />
      <VSvg>{Array.from({length: 70}).map((_, i) => { const x = random('bx' + i) * W, y = 500 + random('by' + i) * 900; const on = (f + i * 7) % 40 < 8; return <circle key={i} cx={x} cy={y} r={on ? 9 : 4} fill={on ? YEL : CY} opacity={on ? 1 : 0.35} />; })}
        {cur >= 0 && (() => { const [a, node] = items[cur]; const k = ramp(f, a, a + 7, easeOutBack); return <g transform={`translate(540 1010) scale(${1.3 * k})`}>{node}</g>; })()}</VSvg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 92, color: YEL, WebkitTextStroke: '4px #000', paintOrder: 'stroke fill', textShadow: '0 6px 0 #000'}}>{v.toLocaleString('en-US')}</div>
      <Tag at={r(39.0)} x={540} y={560} c={CY}>payments a year (FY2024 ≈ 234 billion)</Tag>
      <Head at={r(38.1)} y={250} size={96}>NOW TIMES<br /><span style={{color: CY}}>BILLIONS</span></Head>
    </Fade>
  );
};
const Unpaid: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const st = ramp(f, r(47.7), r(48.1), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#3a1014" b="#0c0405" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, r(47.7), 14, 10)}px)`}}>
        <VSvg><g transform="translate(540 880) rotate(-3)"><rect x={-280} y={-330} width={560} height={660} rx={16} fill={CREAM} stroke={INK2} strokeWidth={8} /><text y={-240} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={INK2}>CARD BILL</text>{[-150, -90, -30, 30].map((y) => <rect key={y} x={-220} y={y} width={440} height={22} rx={10} fill="#e0d4bc" />)}<text y={170} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={70} fill={INK2}>DUE: $1,240</text></g>
          <g transform={`translate(540 900) rotate(-14) scale(${st})`} opacity={st}><rect x={-260} y={-80} width={520} height={160} rx={20} fill="none" stroke={RED} strokeWidth={14} /><text y={34} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={100} fill={RED}>UNPAID</text></g></VSvg>
      </div>
      <Head at={r(45.8)} y={250} size={100}>WHAT IF YOU<br /><span style={{color: RED}}>DON'T PAY?</span></Head>
    </Fade>
  );
};
const Lender: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ks = [r(51.8), r(54.9), r(56.0)].map((a) => ramp(f, a, a + 8, easeOutBack)); const side = ramp(f, r(49.1), r(49.8), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#12301e" b="#040c07" />
      <VSvg>
        <g transform="translate(380 1170) scale(0.95)"><Bank x={0} y={0} label="ISSUING BANK" /></g>
        <g opacity={0.5 + 0.5 * (1 - side)}><Hub x={860} y={560 + side * 40} s={0.55} /></g>
        {side > 0 && <text x={860} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="#9fb0d0" opacity={side}>not the lender</text>}
      </VSvg>
      <Person x={850} y={1380} s={0.5} look={BANKER} pose="hold" mouth="smile" seed={4} prop={<g><rect x={-60} y={-40} width={120} height={80} rx={8} fill={GRN} stroke={INK2} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill="#fff">LOAN</text></g>} />
      {['LENDER', 'EARNS INTEREST %', 'TAKES THE RISK'].map((t, i) => ks[i] > 0 && <div key={i} style={{position: 'absolute', left: 70, top: 470 + i * 110, transform: `scale(${0.7 + 0.3 * ks[i]})`, transformOrigin: 'left', opacity: ks[i], fontFamily: F.head, fontWeight: 900, fontSize: 60, color: [GRN, YEL, RED][i], WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 5px 0 #000'}}>✓ {t}</div>)}
      <Head at={r(48.4)} y={250} size={84}>YOUR <span style={{color: GRN}}>BANK</span> IS<br />THE LENDER</Head>
    </Fade>
  );
};
const Genius: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const on = ramp(f, r(58.3), r(58.8));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a1430" b="#06050c" />
      <Glow x={540} y={820} r={560} c={`rgba(255,210,63,${0.4 * on})`} />
      <VSvg><g transform="translate(540 840)"><circle cy={-60} r={190} fill={on ? '#fff2a0' : '#3a3a4a'} stroke={INK2} strokeWidth={10} style={{filter: on ? `drop-shadow(0 0 ${40 * on}px ${YEL})` : undefined}} /><rect x={-80} y={120} width={160} height={110} rx={16} fill="#8a94a8" stroke={INK2} strokeWidth={8} />{[150, 185].map((y) => <line key={y} x1={-80} x2={80} y1={y} y2={y} stroke={INK2} strokeWidth={6} />)}<path d="M -50 20 L -20 -80 L 20 -80 L 50 20" fill="none" stroke={on ? ORG : '#555'} strokeWidth={8} /></g></VSvg>
      <Head at={r(57.8)} y={260} size={110}>THE <span style={{color: YEL}}>GENIUS</span></Head>
    </Fade>
  );
};
const NoNeed: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const at = [r(61.2), r(62.3), r(63.5)];
  const L = ['SELL THE CHICKEN', 'OWN THE RESTAURANT', 'LEND THE MONEY'];
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1014" b="#0a0405" />
      {L.map((t, i) => { const k = ramp(f, at[i], at[i] + 8, easeOutBack); const x = ramp(f, at[i] + 8, at[i] + 14, easeOut); return k <= 0 ? null : (
        <div key={i} style={{position: 'absolute', left: 90, width: 900, top: 480 + i * 230, transform: `scale(${0.8 + 0.2 * k})`, opacity: k, borderRadius: 26, border: '5px solid #555', background: 'rgba(20,10,12,0.85)', padding: '30px 36px', fontFamily: F.head, fontWeight: 900, fontSize: 54, whiteSpace: 'nowrap', color: '#fff'}}>
          <span style={{color: RED}}>✗</span> {t}
          <div style={{position: 'absolute', left: 30, top: '50%', height: 10, width: `${x * 92}%`, background: RED, borderRadius: 5, boxShadow: `0 0 14px ${RED}`}} />
        </div>); })}
      <Head at={r(60.6)} y={260} size={96}>IT DOESN'T<br /><span style={{color: RED}}>NEED TO…</span></Head>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const lit = ramp(f, r(65.3), r(66.8));
  const nodes = Array.from({length: 26}).map((_, i) => [120 + random('ex' + i) * 840, 520 + random('ey' + i) * 820] as const);
  return (
    <Fade d={d} inF={3} outF={0}>
      <Bg a="#081830" b="#02050a" />
      <Motes seed="e8" c="120,220,255" />
      <VSvg>
        {nodes.map(([x, y], i) => { const [x2, y2] = nodes[(i * 7 + 3) % nodes.length]; return <line key={'l' + i} x1={x} y1={y} x2={x2} y2={y2} stroke={CY} strokeWidth={3} opacity={0.15 + 0.6 * lit} />; })}
        {nodes.map(([x, y], i) => { const [x2, y2] = nodes[(i * 7 + 3) % nodes.length]; const p = ((f / 40) + i * 0.13) % 1; return lit > 0 ? <Coin key={'c' + i} x={x + (x2 - x) * p} y={y + (y2 - y) * p} r={14} o={lit} /> : null; })}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={CY} style={{filter: `drop-shadow(0 0 ${10 * lit}px ${CY})`}} />)}
        <Hub x={540} y={930} s={0.9} pulse={(f % 30) / 30} />
      </VSvg>
      <Head at={r(64.7)} y={260} size={88}>IT RUNS THE<br /><span style={{color: CY}}>MONEY ROADS</span></Head>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 4.7, Hook], [4.7, 8.2, Paid], [8.2, 10.8, What], [10.8, 18.8, Four], [18.8, 27.5, Message], [27.5, 30.0, Seconds], [30.0, 38.1, Fees], [38.1, 45.8, Billions],
  [45.8, 48.4, Unpaid], [48.4, 57.8, Lender], [57.8, 60.6, Genius], [60.6, 64.7, NoNeed], [64.7, 68.5, Ending],
];

export const Short08Visa: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT08_DUR} c={CY} />
    {withAudio && <Audio src={staticFile('short08/full_mix.wav')} />}
  </AbsoluteFill>
);
