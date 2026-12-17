// Chapter 9 – The Answer: back to the coffee, the recap, "who keeps the score?", "Money doesn't travel. Trust does.", subscribe.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, Kicker} from '../../../doc/lib';
import {Cam, Appear, DarkBg, Badge, Packet, Chip, Statement, Glass} from '../../../doc/kit';
import {FinnSuit} from '../../../doc/FinnSuit';
import {BankIcon, CardIcon} from '../../../doc/icons';
import {Cafe} from '../Sample';
import {SP, A, B, ColumnsGlyph, EnvelopeGlyph, CoinGlyph} from './common';

export const Finale: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const rec = ramp(f, A(L, 'z02', -8), A(L, 'z02', 10));
  const st = (id: string) => ramp(f, A(L, id, 0), A(L, id, 16));
  const steps: [string, string, string, string][] = [
    ['z02', '1 · Authorize', 'card → network → your bank → back', '≈ 2 seconds'],
    ['z03', '2 · Clear & net', 'banks add up what they owe', 'most of it cancels out'],
    ['z03', '3 · Settle', 'the difference moves', 'at the central bank'],
    ['z04', '4 · Abroad', 'swap currencies · settle on two continents', 'same idea, more hops'],
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - rec * 0.85, transform: `scale(${1 + rec * 0.06})`}}><Cafe f={160 + f} /></div>
      <Appear at={A(L, 'z01', 0)} out={A(L, 'z02', -8)}><Chip x={960} y={180} center text="Back to that coffee" color={T.gold} size={30} solid /></Appear>
      <div style={{position: 'absolute', inset: 0, opacity: rec}}>
        <Kicker text="What really happened" x={110} y={150} />
        {steps.map(([id, t, a, b], i) => { const o = ramp(f, A(L, id, 10 + (i === 2 ? 90 : 0)), A(L, id, 26 + (i === 2 ? 90 : 0)), easeOut);
          return <Glass key={t} x={110 + i * 435} y={300 + (1 - o) * 40} w={405} h={360} accent={[T.cyan, T.gold, T.green, T.teal][i]} style={{opacity: o}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 36, color: [T.cyan, T.gold, T.green, T.teal][i]}}>{t}</div>
            <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: T.text, marginTop: 24, lineHeight: 1.35}}>{a}</div>
            <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 24, color: T.muted, marginTop: 18}}>{b}</div>
          </Glass>; })}
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
          {[0, 1, 2].map((i) => <path key={i} d={`M ${520 + i * 435} 480 l 20 0 m -10 -10 l 10 10 l -10 10`} fill="none" stroke={T.dim} strokeWidth={4} opacity={ramp(f, A(L, steps[i + 1][0], 20), A(L, steps[i + 1][0], 30))} />)}
        </svg>
        <Appear at={A(L, 'z04', 40)}><Chip x={960} y={780} center text="Manila café · American card" color={T.teal} size={26} /></Appear>
      </div>
    </AbsoluteFill>
  );
};

const Truck: React.FC = () => (
  <g fill="none" stroke={T.muted} strokeWidth={6} strokeLinejoin="round"><rect x={-120} y={-60} width={150} height={100} rx={8} /><path d="M 30 -30 L 80 -30 L 110 5 L 110 40 L 30 40" /><circle cx={-80} cy={50} r={18} /><circle cx={70} cy={50} r={18} />
    <text x={-45} y={0} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={T.muted} stroke="none">$</text></g>
);
const Plane: React.FC = () => (
  <g fill="none" stroke={T.muted} strokeWidth={6} strokeLinejoin="round"><path d="M -120 0 Q -110 -18 -60 -16 L 100 -12 Q 130 -6 130 0 Q 130 6 100 12 L -60 16 Q -110 18 -120 0 Z" /><path d="M -10 -14 L -50 -80 L -20 -80 L 40 -14" /><path d="M -10 14 L -50 80 L -20 80 L 40 14" /><path d="M -100 -10 L -120 -50 L -100 -50 L -80 -14" /></g>
);
export const Finale2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const info = ramp(f, A(L, 'z06', -6), A(L, 'z06', 10));
  const q = ramp(f, A(L, 'z08', -10), A(L, 'z08', 6));
  const X = (a: number) => <path d="M -150 -100 L 150 100 M 150 -100 L -150 100" stroke={T.red} strokeWidth={10} strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - ramp(f, a, a + 12))} />;
  return (
    <AbsoluteFill>
      <DarkBg tint="30,40,100" seed="f2" />
      <Cam d={d} z={[1, 1.06]}>
        <div style={{opacity: 1 - info}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(600,560) scale(1.4)" opacity={ramp(f, A(L, 'z05', 40), A(L, 'z05', 54))}><Truck />{X(A(L, 'z05', 70))}</g>
            <g transform="translate(1320,540) scale(1.4)" opacity={ramp(f, A(L, 'z05', 90), A(L, 'z05', 104))}><Plane />{X(A(L, 'z05', 120))}</g>
          </svg>
          <Statement text="Money almost never travels the way we imagine." at={A(L, 'z05', 0)} y={200} size={56} w={1500} hi={['never']} hiColor={T.red} />
        </div>
        <div style={{opacity: info * (1 - q)}}>
          <Glass x={460} y={330} w={1000} accent={T.gold} title="What travels: information">
            <div style={{fontFamily: F.mono, fontSize: 34, lineHeight: 1.7}}>
              <div style={{opacity: ramp(f, A(L, 'z06', 40), A(L, 'z06', 54))}}><span style={{color: T.gold}}>PROMISE</span>  I owe you $200</div>
              <div style={{opacity: ramp(f, A(L, 'z06', 80), A(L, 'z06', 94))}}><span style={{color: T.cyan}}>LEDGER </span>  written · −200 / +200</div>
              <div style={{opacity: ramp(f, A(L, 'z06', 120), A(L, 'z06', 134))}}><span style={{color: T.green}}>ACCEPTED</span> ✓ by someone else</div>
            </div>
          </Glass>
          {['Hawala', 'Telegraph', 'Swift', 'Cards', 'M-Pesa', 'UPI', 'Pix'].map((n, i) => <Chip key={n} x={330 + i * 195} y={800} text={n} color={T.gold} size={22} o={ramp(f, A(L, 'z07', i * 8), A(L, 'z07', i * 8 + 10))} />)}
          <Appear at={A(L, 'z07', 60)}><div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 30, color: T.muted}}>all answers to one question</div></Appear>
        </div>
        <div style={{opacity: q}}>
          <Statement text="Who do you trust to keep the score?" at={A(L, 'z08', -10)} y={430} size={86} hi={['trust']} w={1600} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Finale3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const end = ramp(f, A(L, 'z11', -8), A(L, 'z11', 8));
  const chain = ramp(f, A(L, 'z10', 0), A(L, 'z10', 140));
  const tap = ramp(f, A(L, 'z09', 20), A(L, 'z09', 46), easeOut);
  return (
    <AbsoluteFill>
      <DarkBg tint="30,60,120" seed="f3" glow={[960, 600]} />
      <Cam d={d} z={[1, 1.08]}>
        <div style={{opacity: 1 - end}}>
          <FinnSuit x={480} y={1150} s={0.62} pose="tap" tapReach={tap} mouth="flat" look={0.6} seed={91} />
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            {Array.from({length: 9}).map((_, i) => { const x = 820 + i * 130, y = 620 - i * 30; const on = chain * 9 > i;
              return <g key={i}><circle cx={x} cy={y} r={14 - i * 0.8} fill={on ? T.gold : 'transparent'} stroke={T.gold} strokeWidth={3} opacity={0.4 + (on ? 0.6 : 0)} />
                {i < 8 && <line x1={x + 14} y1={y} x2={x + 116} y2={y - 30} stroke={T.gold} strokeWidth={2} opacity={on ? 0.8 : 0.2} />}</g>; })}
            <g transform={`translate(${keys(f, [[A(L, 'z09', 60), 720], [A(L, 'z09', 150), 900]])},${keys(f, [[A(L, 'z09', 60), 640], [A(L, 'z09', 150), 560]])}) scale(0.8)`} opacity={ramp(f, A(L, 'z09', 60), A(L, 'z09', 74)) * (1 - chain)}><EnvelopeGlyph /></g>
          </svg>
          <Statement text="You're not sending money." at={A(L, 'z09', 60)} out={A(L, 'z10', 0)} y={180} size={60} />
          <Statement text="You're sending a message." at={A(L, 'z09', 110)} out={A(L, 'z10', 0)} y={260} size={60} hi={['message.']} hiColor={T.cyan} />
          <Statement text="…and someone decided to believe it." at={A(L, 'z10', 30)} y={200} size={56} hi={['believe']} />
        </div>
        <div style={{opacity: end}}>
          <Statement text="Money doesn't travel." at={A(L, 'z11', -8)} y={360} size={100} />
          <Statement text="Trust does." at={A(L, 'z11', 40)} y={490} size={120} hi={['Trust']} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const Outro: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const press = ramp(f, A(L, 'z12', 90), A(L, 'z12', 100)) * (1 - ramp(f, A(L, 'z12', 100), A(L, 'z12', 108)));
  const subbed = f > A(L, 'z12', 100);
  return (
    <AbsoluteFill>
      <DarkBg tint="40,60,120" seed="oo" glow={[1200, 500]} />
      <FinnSuit x={keys(f, [[0, 400], [40, 440]])} y={1160} s={0.64} pose="cross" mouth="flat" brow="raise" look={0.6} seed={95} />
      <div style={{position: 'absolute', left: 820, top: 300, width: 1000}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 96, color: T.text, letterSpacing: 10, opacity: ramp(f, 0, 14)}}>FIN<span style={{color: T.gold}}>N</span>OMICS</div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 34, color: T.muted, marginTop: 10, opacity: ramp(f, 10, 24)}}>Where the world's money goes next.</div>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, marginTop: 50, padding: '22px 46px', borderRadius: 999, background: subbed ? '#3a4152' : '#e5322d', transform: `scale(${1 - press * 0.08})`,
          fontFamily: F.head, fontWeight: 900, fontSize: 40, color: '#fff', letterSpacing: 3, opacity: ramp(f, A(L, 'z12', 20), A(L, 'z12', 34)), boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
          <svg width={44} height={32} viewBox="0 0 44 32"><rect width={44} height={32} rx={9} fill="#fff" /><path d="M 17 9 L 29 16 L 17 23 Z" fill={subbed ? '#3a4152' : '#e5322d'} /></svg>
          {subbed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
        </div>
      </div>
      {/* cursor */}
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'z12', 40), A(L, 'z12', 50)) * (1 - ramp(f, A(L, 'z12', 130), A(L, 'z12', 140)))}}>
        <path transform={`translate(${keys(f, [[A(L, 'z12', 40), 1500], [A(L, 'z12', 85), 1080]])},${keys(f, [[A(L, 'z12', 40), 760], [A(L, 'z12', 85), 548]])}) scale(${1 - press * 0.15})`} d="M 0 0 L 0 40 L 10 30 L 18 48 L 25 45 L 17 27 L 30 27 Z" fill="#fff" stroke="#05080f" strokeWidth={2.5} />
      </svg>
    </AbsoluteFill>
  );
};

export const SCENES9: Record<string, React.FC<SP>> = {finale: Finale, finale2: Finale2, finale3: Finale3, outro: Outro};
