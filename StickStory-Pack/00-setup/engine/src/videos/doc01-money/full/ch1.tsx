// Chapter 1 – The Message: four-party model, the 1958 Fresno Drop, card fees.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, Kicker, Illustrative} from '../../../doc/lib';
import {Cam, Appear, DarkBg, SepiaBg, Badge, Packet, BigStat, Stamp, Chip, Statement, Glass} from '../../../doc/kit';
import {FinnSuit} from '../../../doc/FinnSuit';
import {Person} from '../../../doc/Person';
import {BankIcon, HubIcon, CafeIcon, TerminalIcon, CardIcon, CoffeeCup} from '../../../doc/icons';
import {SP, A, B, PersonGlyph, EnvelopeGlyph, CoinGlyph} from './common';

// ------------------------------------------------------------------ the four players
export const Players: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const X = {cafe: 230, cbank: 600, net: 960, ybank: 1320, you: 1690}; const Y = 560;
  const intro = 1 - ramp(f, A(L, 'a02', -6), A(L, 'a02', 10));
  const q = A(L, 'a07', 4); const qq = A(L, 'a07', 70);
  const hubRot = f * 0.8;
  return (
    <AbsoluteFill>
      <DarkBg tint="30,80,140" seed="pl" />
      <Cam d={d} z={[1.04, 1]}>
        {/* intro: Finn with his coffee */}
        <div style={{position: 'absolute', inset: 0, opacity: intro}}>
          <FinnSuit x={960} y={980} s={0.62} pose="cup" mouth="flat" seed={3} />
          <Statement text="Start with the simplest trip of all." at={A(L, 'a01', 4)} y={150} size={64} hi={['simplest']} />
        </div>
        <Kicker text="Four players · one tap" x={110} y={150} o={ramp(f, A(L, 'a02'), A(L, 'a02', 14))} />
        <Appear at={A(L, 'a02', 10)}>
          <div style={{position: 'absolute', left: 110, top: 200, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.text}}>Who touched your <span style={{color: T.gold}}>$5</span>?</div>
        </Appear>
        {/* connection line */}
        <svg width="1920" height="1080" style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'a05'), A(L, 'a05', 20))}}>
          <path d={`M ${X.cafe} ${Y} L ${X.you} ${Y}`} stroke="rgba(111,214,255,0.25)" strokeWidth={3} strokeDasharray="8 10" />
        </svg>
        <Appear at={A(L, 'a03', 0)} pop><Badge x={X.you} y={Y} color={T.text} label="You" sub="the cardholder"><PersonGlyph /></Badge></Appear>
        <Appear at={A(L, 'a03', 40)} pop><Badge x={X.cafe} y={Y} color={T.gold} label="The café" sub="the merchant"><CafeIcon /></Badge></Appear>
        <Appear at={A(L, 'a04', 0)} pop><Badge x={X.ybank} y={Y} color={T.teal} label="Your bank" sub="gave you the card"><BankIcon color={T.teal} /></Badge></Appear>
        <Appear at={A(L, 'a04', 52)} pop><Badge x={X.cbank} y={Y} color={T.teal} label="Café's bank" sub="takes its card payments"><BankIcon color={T.teal} /></Badge></Appear>
        <Appear at={A(L, 'a05', 6)} pop><Badge x={X.net} y={Y} r={118} color={T.cyan} label="Card network" sub="Visa · Mastercard · others" glow={1}><HubIcon rot={hubRot} /></Badge></Appear>
        {/* switchboard explanation */}
        <Appear at={A(L, 'a06', 0)} out={A(L, 'a07', -6)}><Chip x={720} y={300} text="✕ doesn't lend you money" color={T.red} /></Appear>
        <Appear at={A(L, 'a06', 40)} out={A(L, 'a07', -6)}><Chip x={1000} y={300} text="✕ doesn't hold savings" color={T.red} /></Appear>
        <Stamp x={960} y={810} at={A(L, 'a06', 82)} text="A switchboard" color={T.cyan} rot={-4} size={52} />
        {/* question + answer */}
        <Packet from={[X.cafe, Y - 10]} to={[X.cbank, Y - 10]} a={q} b={q + 18} label="CAN THEY PAY?" />
        <Packet from={[X.cbank, Y - 10]} to={[X.net, Y - 10]} a={q + 18} b={q + 36} />
        <Packet from={[X.net, Y - 10]} to={[X.ybank, Y - 10]} a={q + 36} b={q + 54} />
        <Packet from={[X.ybank, Y + 20]} to={[X.net, Y + 20]} a={qq} b={qq + 16} color={T.green} label="YES" />
        <Packet from={[X.net, Y + 20]} to={[X.cbank, Y + 20]} a={qq + 16} b={qq + 32} color={T.green} />
        <Packet from={[X.cbank, Y + 20]} to={[X.cafe, Y + 20]} a={qq + 32} b={qq + 48} color={T.green} />
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Fresno, 1958
const Mailbox: React.FC = () => (
  <g stroke="#2a1a0c" strokeWidth={6} strokeLinejoin="round">
    <rect x={-14} y={0} width={28} height={190} fill="#5b4126" />
    <path d="M -80 0 L -80 -90 Q -80 -150 0 -150 Q 80 -150 80 -90 L 80 0 Z" fill="#7a5a36" />
    <rect x={-50} y={-100} width={100} height={14} rx={4} fill="#3a2614" />
    <text x={0} y={-30} textAnchor="middle" fill="#f0dcb4" fontFamily={F.head} fontWeight={900} fontSize={24} stroke="none">U.S. MAIL</text>
  </g>
);
const House: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} stroke="#2a1a0c" strokeWidth={5} strokeLinejoin="round">
    <rect x={-90} y={-110} width={180} height={110} fill="#a88358" />
    <path d="M -110 -105 L 0 -180 L 110 -105 Z" fill="#6e4f30" />
    <rect x={-60} y={-80} width={40} height={36} fill={lit > 0 ? `rgba(255,220,150,${0.4 + lit * 0.6})` : '#5a4128'} />
    <rect x={18} y={-70} width={36} height={70} fill="#5a4128" />
  </g>
);
const Shop: React.FC<{x: number; w: number; name: string; sign: number}> = ({x, w, name, sign}) => (
  <g transform={`translate(${x},0)`} stroke="#2a1a0c" strokeWidth={5}>
    <rect x={0} y={520} width={w} height={300} fill="#9c7a50" />
    <rect x={14} y={600} width={w - 28} height={130} fill="#5d4428" />
    <rect x={0} y={520} width={w} height={60} fill="#6e4f30" />
    <text x={w / 2} y={562} textAnchor="middle" fill="#f0dcb4" stroke="none" fontFamily={F.head} fontWeight={900} fontSize={26} letterSpacing={2}>{name}</text>
    <g opacity={sign}><rect x={w / 2 - 92} y={620} width={184} height={70} rx={6} fill="#f3e2b8" /><text x={w / 2} y={652} textAnchor="middle" fill="#7a3b1c" stroke="none" fontFamily={F.head} fontWeight={800} fontSize={18}>CARDS</text><text x={w / 2} y={676} textAnchor="middle" fill="#7a3b1c" stroke="none" fontFamily={F.head} fontWeight={800} fontSize={18}>WELCOME HERE</text></g>
  </g>
);
export const Fresno: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const drop = A(L, 'a09', 20); const shopsOn = A(L, 'a11', 10);
  const toCard = ramp(f, A(L, 'a13', 50), A(L, 'a13', 80));
  const streetO = 1 - ramp(f, A(L, 'a13', 10), A(L, 'a13', 30));
  return (
    <AbsoluteFill>
      <SepiaBg seed="fr" />
      <Cam d={d} z={[1.0, 1.08]} origin="50% 60%">
        <div style={{position: 'absolute', inset: 0, opacity: streetO}}>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <circle cx={1600} cy={210} r={90} fill="#f3d9a0" opacity={0.8} />
            {/* palms */}
            {[140, 1780].map((x, i) => <g key={i} stroke="#3a2614" strokeWidth={10} fill="none"><path d={`M ${x} 820 Q ${x + 20} 600 ${x - 10} 420`} />
              {[-70, -30, 20, 60].map((a) => <path key={a} d={`M ${x - 10} 420 q ${a} -30 ${a * 1.8} 40`} strokeWidth={14} />)}</g>)}
            {/* shops */}
            {[['DRUGS', 260, 280], ['SHOES', 560, 240], ['DINER', 820, 300], ['HARDWARE', 1140, 330], ['FLOWERS', 1490, 230]].map(([n, x, w], i) => (
              <Shop key={i} x={x as number} w={w as number} name={n as string} sign={ramp(f, shopsOn + i * 6, shopsOn + i * 6 + 10)} />
            ))}
            <rect x={0} y={820} width={1920} height={260} fill="#7d6040" />
            <rect x={0} y={900} width={1920} height={8} fill="#c9a878" opacity={0.6} />
          </svg>
          {/* mailbox + envelopes */}
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform="translate(960,860)"><Mailbox /></g>
            {Array.from({length: 46}).map((_, i) => {
              const st = drop + i * 2.2; const u = (f - st) / 36; if (u < 0 || u > 1) return null;
              const ang = -Math.PI / 2 + (i % 2 ? 1 : -1) * (0.3 + (i % 9) * 0.12); const dist = 300 + (i % 7) * 120;
              const x = 960 + Math.cos(ang) * dist * u * 1.6; const y = 720 + Math.sin(ang) * dist * u - 300 * u + 420 * u * u;
              return <g key={i} transform={`translate(${x},${y}) rotate(${u * 300 * (i % 2 ? 1 : -1)}) scale(0.32)`} opacity={1 - u * 0.4}><EnvelopeGlyph color="#4a2c12" fill="#f3e2b8" /></g>;
            })}
          </svg>
          <Appear at={A(L, 'a08', 4)}><div style={{position: 'absolute', left: 90, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 30, letterSpacing: 8, color: '#3a2614'}}>FRESNO, CALIFORNIA · SEPTEMBER 1958</div></Appear>
          <BigStat x={90} y={210} at={A(L, 'a09', 30)} value={60000} fmt={(v) => Math.round(v).toLocaleString('en-US')} sub="unrequested credit cards in the mail" color="#7a3b1c" size={100} out={A(L, 'a11', -4)} />
          <Stamp x={1450} y={330} at={A(L, 'a10', 10)} text="No applications" color="#9b2a1a" rot={-10} size={48} out={A(L, 'a11', 0)} />
          <Appear at={A(L, 'a11', 4)} out={A(L, 'a12', -4)}><div style={{position: 'absolute', left: 90, top: 220, fontFamily: F.head, fontWeight: 900, fontSize: 86, color: '#3a2614'}}>~300 <span style={{fontSize: 40}}>shops said yes</span></div></Appear>
          <Stamp x={520} y={420} at={A(L, 'a12', 40)} text="Fraud" color="#9b2a1a" rot={-12} size={60} />
          <Stamp x={1300} y={420} at={A(L, 'a12', 58)} text="Unpaid" color="#9b2a1a" rot={8} size={60} />
          <Appear at={A(L, 'a12', 76)}><div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 58, color: '#3a2614'}}>Losses: millions of dollars</div></Appear>
        </div>
        {/* 1976: the card gets a new name */}
        <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'a13', 14), A(L, 'a13', 34))}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 150, color: 'rgba(58,38,20,0.85)'}}>1976</div>
          <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
            <g transform={`translate(960,${640 - toCard * 10}) rotate(${-6 + toCard * 6}) scale(${1 + toCard * 0.08})`}>
              <rect x={-260} y={-160} width={520} height={320} rx={26} fill="#f4ead2" stroke="#2a1a0c" strokeWidth={6} />
              <rect x={-260} y={-86} width={520} height={56} fill="#2c4f8c" opacity={1 - toCard} /><rect x={-260} y={34} width={520} height={56} fill="#d39b2c" opacity={1 - toCard} />
              <text x={0} y={-6} textAnchor="middle" fill="#2a1a0c" fontFamily={F.head} fontWeight={900} fontSize={46} opacity={1 - toCard}>BankAmericard</text>
              <rect x={-260} y={-160} width={520} height={320} rx={26} fill="#16234a" opacity={toCard} />
              <text x={0} y={30} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={110} letterSpacing={10} fontStyle="italic" opacity={toCard}>VISA</text>
            </g>
          </svg>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ fees + promises
export const Fees: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const split = ramp(f, A(L, 'a15', 10), A(L, 'a15', 40), easeOut);
  const parts = ramp(f, A(L, 'a16', 0), A(L, 'a16', 40), easeOut);
  const promiseO = ramp(f, A(L, 'a18', 30), A(L, 'a18', 46));
  const s1O = 1 - ramp(f, A(L, 'a17', 0), A(L, 'a17', 14));
  return (
    <AbsoluteFill>
      <DarkBg tint="70,60,30" seed="fe" glow={[960, 380]} />
      <Cam d={d} z={[1, 1.05]}>
        <div style={{position: 'absolute', inset: 0, opacity: s1O}}>
          <Kicker text="Every tap has a price" x={110} y={150} o={ramp(f, 0, 14)} />
          <Appear at={A(L, 'a14', 0)}><div style={{position: 'absolute', left: 110, top: 196, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>~2 seconds. <span style={{color: T.gold}}>Not free.</span></div></Appear>
          {/* the $5.00 bar: café keeps most, fee slice breaks off */}
          <Appear at={A(L, 'a14', 30)}>
            <div style={{position: 'absolute', left: 260, top: 470, width: 1400}}>
              <div style={{position: 'relative', height: 120}}>
                <div style={{position: 'absolute', left: 0, top: 0, height: 120, width: 1400 - 150 - split * 40, borderRadius: 16, background: 'linear-gradient(90deg, #7fbf7a, #a4d99a)', boxShadow: '0 0 30px rgba(127,191,122,0.35)'}}>
                  <div style={{position: 'absolute', left: 30, top: 0, lineHeight: '120px', fontFamily: F.head, fontWeight: 900, fontSize: 50, color: '#0b2a12'}}>$5.00 coffee · the café keeps most</div>
                </div>
                <div style={{position: 'absolute', left: 1400 - 150 + split * 30, top: split * 160, height: 120, width: 150, borderRadius: 16, background: `linear-gradient(90deg, ${T.gold}, #ffd27a)`, transform: `rotate(${split * 6}deg)`, boxShadow: `0 0 40px ${T.gold}66`, opacity: 1 - parts}}>
                  <div style={{textAlign: 'center', lineHeight: '120px', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#2a1a05'}}>FEE</div>
                </div>
              </div>
            </div>
          </Appear>
          <Appear at={A(L, 'a15', 34)}><div style={{position: 'absolute', left: 1240, top: 360, fontFamily: F.body, fontWeight: 600, fontSize: 30, color: T.gold}}>usually a few percent</div></Appear>
          {/* fee splits three ways */}
          {[['Your bank', 0.62, T.teal, 520], ['Card network', 0.2, T.cyan, 960], ["Café's bank", 0.18, T.gold, 1400]].map(([n, w, c, x], i) => (
            <div key={i} style={{position: 'absolute', left: (x as number) - 170, top: 760 - parts * 40, width: 340, opacity: parts, textAlign: 'center'}}>
              <div style={{margin: '0 auto', width: 300 * (w as number) + 40, height: 70, borderRadius: 12, background: c as string, boxShadow: `0 0 30px ${c}66`}} />
              <div style={{marginTop: 14, fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: T.text, textTransform: 'uppercase'}}>{n as string}</div>
              <div style={{fontFamily: F.body, fontSize: 21, color: T.muted}}>{['most of the fee', 'a slice', 'some'][i]}</div>
            </div>
          ))}
          <Appear at={A(L, 'a16b', 0)}><Chip x={960} y={980} center text="Split depends on card · country · shop" color={T.muted} size={20} /></Appear>
          <Illustrative o={parts} y={1012} x={1290} text="Proportions illustrative" />
        </div>
        {/* the coffee price + nothing moved */}
        <div style={{position: 'absolute', inset: 0, opacity: 1 - s1O}}>
          <FinnSuit x={360} y={1000} s={0.6} pose="cup" brow="raise" mouth="flat" seed={9} />
          <Statement text="That's part of what your coffee costs." at={A(L, 'a17', 6)} out={A(L, 'a18', -2)} y={300} size={60} hi={['costs.']} w={1100} />
          <div style={{position: 'absolute', inset: 0, opacity: ramp(f, A(L, 'a18', 0), A(L, 'a18', 14))}}>
            <Glass x={760} y={250} w={480} accent={T.gold} title="The café holds">
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56}}>a promise</div>
              <div style={{fontFamily: F.mono, fontSize: 22, color: T.muted, marginTop: 8}}>AUTH #4021 · $5.00 · pending</div>
            </Glass>
            <Glass x={1300} y={250} w={480} accent={T.teal} title="Your bank holds">
              <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56}}>a note</div>
              <div style={{fontFamily: F.mono, fontSize: 22, color: T.muted, marginTop: 8}}>HOLD −$5.00 · not settled</div>
            </Glass>
            <div style={{position: 'absolute', left: 760, top: 560, width: 1020, textAlign: 'center', opacity: promiseO, fontFamily: F.head, fontWeight: 900, fontSize: 64, color: T.red}}>MONEY MOVED: $0.00</div>
            <Statement text="Who keeps the score?" at={A(L, 'a19', 30)} y={720} size={70} hi={['score?']} w={1100} />
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};
