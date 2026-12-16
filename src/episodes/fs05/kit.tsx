// FINN STICKS #5 "SCAM." – sets, phone screens & props (all code-drawn)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {OUT} from '../../finnsticks/characters';
import {Passerby, Tree} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {BookPerson} from '../fs04/kit';

export {BookPerson};

/** Screen-space clock badge (top right): the nine-minute countdown. */
export const ClockBadge: React.FC<{time: string; frame: number; red?: boolean; o?: number}> = ({time, frame, red, o = 1}) => {
  const [h, m] = time.split(':');
  return (
    <div style={{position: 'absolute', right: 80, top: 66, opacity: o, fontFamily: TITLE_FONT, fontSize: 76, letterSpacing: 6, color: red ? '#ff3b30' : '#ffffff', textShadow: red ? '0 0 20px rgba(255,40,40,0.6)' : '0 3px 16px rgba(0,0,0,0.7)'}}>
      {h}
      <span style={{opacity: frame % 30 < 15 ? 1 : 0.25}}>:</span>
      {m}
    </div>
  );
};

/** Two full-frame layers clipped into a left / right split with a glowing seam. */
export const SplitView: React.FC<{left: React.ReactNode; right: React.ReactNode; seam?: string}> = ({left, right, seam = '#ff2b2b'}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{clipPath: 'inset(0 50% 0 0)'}}>{left}</AbsoluteFill>
    <AbsoluteFill style={{clipPath: 'inset(0 0 0 50%)'}}>{right}</AbsoluteFill>
    <div style={{position: 'absolute', left: 957, top: 0, width: 6, height: 1080, background: seam, boxShadow: `0 0 24px ${seam}`}} />
  </AbsoluteFill>
);

/** Grey, dead-quiet park (hook + frozen world). grey 0..1 drains colour, frozen passers-by. */
export const GreyPark: React.FC<{frame: number; grey?: number; frozen?: boolean}> = ({frame, grey = 1, frozen}) => {
  const walkF = frozen ? 0 : frame;
  return (
    <g style={{filter: `saturate(${1 - grey * 0.85})`}}>
      <rect x={-800} y={-400} width={3600} height={1300} fill="#aab4bc" />
      <ellipse cx={960} cy={700} rx={1800} ry={260} fill="#8e9a8a" />
      <rect x={-800} y={890} width={3600} height={400} fill="#7c8a72" />
      <path d="M -800 960 L 2800 940" stroke="#b9b2a2" strokeWidth={70} />
      {[-200, 260, 1500, 2050].map((tx, i) => (
        <Tree key={tx} x={tx} y={880} s={0.9 + (i % 2) * 0.2} c="#6f8f63" />
      ))}
      {/* bench */}
      <g transform="translate(960 900)">
        <rect x={-260} y={-150} width={520} height={22} rx={6} fill="#8a6a4a" stroke={OUT} strokeWidth={5} />
        <rect x={-260} y={-230} width={520} height={20} rx={6} fill="#8a6a4a" stroke={OUT} strokeWidth={5} />
        <rect x={-230} y={-128} width={18} height={128} fill="#3b3b40" />
        <rect x={212} y={-128} width={18} height={128} fill="#3b3b40" />
      </g>
      <Passerby x={300 + (frozen ? 0 : (walkF * 2) % 400)} y={905} s={0.9} color="#8fa7c4" frame={walkF} walk={!frozen} />
      <Passerby x={1560 - (frozen ? 0 : (walkF * 1.6) % 400)} y={915} s={1} color="#c49a8f" frame={walkF + 20} walk={!frozen} facing={-1} hat="#5a5a66" />
      {frozen && (
        <g opacity={0.6}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={200 + i * 220} cy={200 + ((i * 97) % 300)} r={3} fill="#ffffff" />
          ))}
        </g>
      )}
    </g>
  );
};

/** Grocery store checkout: shelves, conveyor, card reader, cashier at x=1350. */
export const GroceryStore: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#f3ead2" />
    {Array.from({length: 7}).map((_, i) => (
      <rect key={i} x={-300 + i * 420} y={-30} width={260} height={14} rx={7} fill="#ffffff" opacity={0.9} />
    ))}
    {[-200, 420].map((sx) => (
      <g key={sx}>
        <rect x={sx} y={160} width={520} height={560} fill="#d9cdb0" stroke={OUT} strokeWidth={6} />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={sx} y={290 + r * 130} width={520} height={14} fill="#a8987a" />
            {Array.from({length: 7}).map((_, k) => (
              <rect key={k} x={sx + 18 + k * 72} y={214 + r * 130} width={54} height={76} rx={6} fill={['#e46a5a', '#5aa9e4', '#e4c45a', '#7ad07a', '#c98ae4', '#f0a050', '#6ad0c8'][(k + r * 3) % 7]} stroke={OUT} strokeWidth={3} />
            ))}
          </g>
        ))}
      </g>
    ))}
    <rect x={-800} y={890} width={3600} height={400} fill="#cfc6b5" />
    {Array.from({length: 22}).map((_, i) => (
      <rect key={i} x={-800 + i * 170} y={890} width={4} height={400} fill="#b9af9d" />
    ))}
    {/* checkout */}
    <g transform="translate(1180 900)">
      <rect x={-260} y={-300} width={520} height={300} fill="#5a6f88" stroke={OUT} strokeWidth={7} />
      <rect x={-270} y={-320} width={540} height={30} rx={8} fill="#2b2b33" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M ${-260 + ((i * 80 + frame * 2) % 520)} -320 L ${-260 + ((i * 80 + frame * 2) % 520)} -292`} stroke="#4a4a55" strokeWidth={4} />
      ))}
      <rect x={-200} y={-380} width={70} height={60} rx={8} fill="#e46a5a" stroke={OUT} strokeWidth={4} />
      <rect x={-110} y={-370} width={90} height={50} rx={8} fill="#7ad07a" stroke={OUT} strokeWidth={4} />
      <rect x={160} y={-420} width={70} height={100} rx={10} fill="#2b2b33" stroke={OUT} strokeWidth={4} />
      <rect x={170} y={-410} width={50} height={30} fill="#7cff9a" opacity={0.8} />
    </g>
  </g>
);

/** Shadow's call room: endless dark rows of empty headsets, one cold cone of light. */
export const CallRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#07060b" />
    {[0, 1, 2].map((row) =>
      Array.from({length: 9}).map((_, i) => {
        const sx = -200 + i * 300 + row * 60;
        const sy = 520 + row * 120;
        const sc = 0.5 + row * 0.2;
        return (
          <g key={`${row}-${i}`} transform={`translate(${sx} ${sy}) scale(${sc})`} opacity={0.2 + row * 0.15}>
            <rect x={-120} y={0} width={240} height={14} fill="#1c1a24" />
            <rect x={-60} y={-110} width={120} height={80} rx={6} fill="#14121a" stroke="#2a2633" strokeWidth={4} />
            <path d="M -30 -10 Q -30 -60 0 -60 Q 30 -60 30 -10" stroke="#2a2633" strokeWidth={6} fill="none" />
            <circle cx={-40} cy={-90} r={3} fill="#ff2b2b" opacity={(i + row + Math.floor(frame / 20)) % 4 === 0 ? 0.9 : 0.2} />
          </g>
        );
      }),
    )}
    <path d="M 900 -200 L 600 900 L 1300 900 Z" fill="#9db4ff" opacity={0.06} />
    <rect x={-800} y={900} width={3600} height={400} fill="#0b0a10" />
    {/* his desk */}
    <rect x={640} y={720} width={600} height={22} rx={6} fill="#1c1a24" stroke="#3a3446" strokeWidth={4} />
    <rect x={960} y={560} width={220} height={150} rx={8} fill="#101018" stroke="#3a3446" strokeWidth={4} />
    <rect x={972} y={572} width={196} height={126} fill="#1d2a4a" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={986} y={590 + i * 26} width={80 + ((i * 53) % 80)} height={8} fill="#7f9cff" opacity={0.7} />
    ))}
    <text x={1070} y={600} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={16} fill="#ffcf5a">
      FINN · ****4417
    </text>
  </g>
);

/** The REAL bank's fraud team: bright, calm, blue. Agent stands at x=960. */
export const BankDesk: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#e6f0fa" />
    {Array.from({length: 6}).map((_, i) => (
      <rect key={i} x={-300 + i * 420} y={60} width={320} height={420} fill="#bfe0ff" stroke="#7aa0c8" strokeWidth={10} />
    ))}
    <text x={960} y={160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill="#2c5a8a" letterSpacing={10}>
      FRAUD TEAM
    </text>
    <rect x={-800} y={890} width={3600} height={400} fill="#9fb6cc" />
    <rect x={600} y={700} width={720} height={24} rx={8} fill="#ffffff" stroke={OUT} strokeWidth={5} />
    <rect x={1080} y={560} width={200} height={130} rx={8} fill="#1d2333" stroke={OUT} strokeWidth={5} />
    <rect x={1092} y={572} width={176} height={106} fill="#2a9d55" opacity={0.85} />
    <text x={1180} y={636} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#ffffff">
      {frame % 40 < 30 ? 'FROZEN ✓' : ''}
    </text>
  </g>
);

/** Night balcony over the city (ending). Railing at y≈700. */
export const Balcony: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="bal-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0d1230" />
        <stop offset="1" stopColor="#3a3260" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-400} width={3600} height={1400} fill="url(#bal-sky)" />
    {Array.from({length: 40}).map((_, i) => (
      <circle key={i} cx={-600 + ((i * 173) % 3200)} cy={-200 + ((i * 97) % 500)} r={2 + (i % 3)} fill="#ffffff" opacity={0.4 + 0.4 * Math.sin(frame / 20 + i)} />
    ))}
    <circle cx={1560} cy={150} r={70} fill="#f4efd8" />
    {Array.from({length: 16}).map((_, i) => {
      const bx = -700 + i * 230;
      const bh = 240 + ((i * 131) % 300);
      return (
        <g key={i}>
          <rect x={bx} y={760 - bh} width={200} height={bh + 200} fill="#1a1d38" />
          {Array.from({length: 12}).map((_, k) => (
            <rect key={k} x={bx + 20 + (k % 4) * 44} y={780 - bh + Math.floor(k / 4) * 60} width={26} height={30} fill="#ffd27a" opacity={(i + k) % 3 === 0 ? 0.85 : 0.12} />
          ))}
        </g>
      );
    })}
    <rect x={-800} y={890} width={3600} height={400} fill="#3a3040" />
    <rect x={-800} y={660} width={3600} height={18} fill="#8a8aa0" stroke={OUT} strokeWidth={4} />
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={-800 + i * 90} y={678} width={10} height={212} fill="#6a6a80" />
    ))}
    <g transform="translate(1400 890)">
      <path d="M -60 0 L -50 -110 L 50 -110 L 60 0 Z" fill="#b5653a" stroke={OUT} strokeWidth={5} />
      {[-40, 0, 40].map((a, i) => (
        <ellipse key={i} cx={a} cy={-170} rx={26} ry={70} fill="#3f7d46" stroke={OUT} strokeWidth={4} transform={`rotate(${a * 0.5} ${a} -110)`} />
      ))}
    </g>
  </g>
);

/** Mum's cosy room: lamp, armchair, framed photo of little Finn. Mum sits at x=960. */
export const MumRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#f0d9b8" />
    {Array.from({length: 30}).map((_, i) => (
      <circle key={i} cx={-700 + (i % 10) * 330} cy={-100 + Math.floor(i / 10) * 260} r={14} fill="#e2c49c" />
    ))}
    <rect x={-800} y={890} width={3600} height={400} fill="#8a5a3c" />
    <g transform="translate(560 300)">
      <rect x={-110} y={-130} width={220} height={260} fill="#ffffff" stroke="#8a5a36" strokeWidth={14} />
      <rect x={-80} y={-100} width={160} height={200} fill="#ffe7b0" />
      <rect x={-30} y={-60} width={60} height={110} rx={6} fill="#f4ecd8" stroke={OUT} strokeWidth={4} />
      <path d="M -36 10 L 36 10" stroke="#d1001c" strokeWidth={10} />
    </g>
    <g transform="translate(960 900)">
      <rect x={-230} y={-330} width={460} height={330} rx={60} fill="#a35a6a" stroke={OUT} strokeWidth={7} />
      <rect x={-280} y={-220} width={90} height={220} rx={40} fill="#b9687a" stroke={OUT} strokeWidth={7} />
      <rect x={190} y={-220} width={90} height={220} rx={40} fill="#b9687a" stroke={OUT} strokeWidth={7} />
    </g>
    <g transform="translate(1440 900)">
      <rect x={-10} y={-420} width={20} height={420} fill="#5a3b22" />
      <path d="M -110 -420 L 110 -420 L 70 -540 L -70 -540 Z" fill="#ffd27a" stroke={OUT} strokeWidth={6} />
      <ellipse cx={0} cy={-300} rx={260} ry={200} fill="#ffe6a0" opacity={0.25 + 0.03 * Math.sin(frame / 10)} />
    </g>
  </g>
);

// ── phone screens (inside PhoneInsert: x -262..262, y -492..492) ──
const Bg: React.FC<{c: string}> = ({c}) => <rect x={-262} y={-492} width={524} height={984} rx={52} fill={c} />;
const T: React.FC<{y: number; s: number; c?: string; w?: number; children: React.ReactNode; x?: number; anchor?: 'middle' | 'start' | 'end'}> = ({y, s, c = '#1d2333', w = 600, children, x = 0, anchor = 'middle'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={SUB_FONT} fontWeight={w} fontSize={s} fill={c}>
    {children}
  </text>
);

export const TransferDoneScreen: React.FC<{balance?: string}> = ({balance = '$200.00'}) => (
  <g>
    <Bg c="#0e1016" />
    <circle cx={0} cy={-230} r={80} fill="#2a9d55" />
    <path d="M -36 -230 L -8 -200 L 40 -258" stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" />
    <T y={-90} s={40} c="#ffffff" w={800}>Transfer complete</T>
    <T y={0} s={74} c="#ff3b30" w={800}>−$14,800.00</T>
    <T y={60} s={26} c="#9aa3b2">to: SAFE ACCOUNT ****0091</T>
    <rect x={-210} y={170} width={420} height={2} fill="#2a2e3a" />
    <T y={240} s={26} c="#9aa3b2">Available balance</T>
    <T y={300} s={56} c="#ffffff" w={800}>{balance}</T>
    <T y={440} s={20} c="#5a6270">2:47 PM</T>
  </g>
);

export const IncomingCall: React.FC<{name: string; sub: string; frame: number; red?: boolean}> = ({name, sub, frame, red}) => (
  <g>
    <Bg c={red ? '#1a0a0e' : '#10131c'} />
    <T y={-330} s={30} c="#9aa3b2">incoming call…</T>
    <circle cx={0} cy={-170} r={90} fill={red ? '#5a0a14' : '#2c3e5a'} />
    <path d="M -30 -190 Q 0 -240 30 -190 L 30 -150 L -30 -150 Z" fill="#ffffff" opacity={0.85} />
    <T y={-20} s={44} c="#ffffff" w={800}>{name}</T>
    <T y={30} s={26} c={red ? '#ff8a7a' : '#9aa3b2'}>{sub}</T>
    {[0, 1].map((i) => (
      <circle key={i} cx={i ? 130 : -130} cy={330} r={62 + (i ? 0 : 0) + Math.sin(frame / 4) * 4} fill={i ? '#2a9d55' : '#d1001c'} />
    ))}
    <path d="M -160 325 L -100 335" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
    <path d="M 105 345 Q 130 300 160 315" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" />
  </g>
);

export const OnCallScreen: React.FC<{name: string; secs: number}> = ({name, secs}) => (
  <g>
    <Bg c="#10131c" />
    <T y={-260} s={44} c="#ffffff" w={800}>{name}</T>
    <T y={-200} s={30} c="#2a9d55">{`${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`}</T>
    {Array.from({length: 6}).map((_, i) => (
      <circle key={i} cx={-150 + (i % 3) * 150} cy={40 + Math.floor(i / 3) * 160} r={56} fill="#1f2433" />
    ))}
    <circle cx={0} cy={380} r={62} fill="#d1001c" />
  </g>
);

export const AlertsScreen: React.FC<{n: number}> = ({n}) => {
  const alerts = ['Login from new device · Lagos', 'Card payment $1,240 · Declined?', 'Password change requested', 'New payee added'];
  return (
    <g>
      <Bg c="#10131c" />
      <T y={-400} s={28} c="#9aa3b2">Your Bank</T>
      {alerts.slice(0, n).map((a, i) => (
        <g key={a} transform={`translate(0 ${-300 + i * 150})`}>
          <rect x={-230} y={-50} width={460} height={120} rx={20} fill="#3a0a12" stroke="#ff3b30" strokeWidth={4} />
          <T y={-6} s={26} c="#ff8a7a" w={800}>⚠ SECURITY ALERT</T>
          <T y={36} s={22} c="#ffffff">{a}</T>
        </g>
      ))}
    </g>
  );
};

export const CodeTextScreen: React.FC<{glowWarn?: number}> = ({glowWarn = 0}) => (
  <g>
    <Bg c="#f4f5f7" />
    <T y={-380} s={30} c="#5a6270" w={700}>Messages</T>
    <rect x={-230} y={-300} width={460} height={420} rx={30} fill="#e4e7ec" />
    <T y={-230} s={28} c="#1d2333" x={-200} anchor="start">Your Bank:</T>
    <T y={-180} s={28} c="#1d2333" x={-200} anchor="start">Your code is</T>
    <T y={-100} s={72} c="#1d2333" w={800}>481 902</T>
    <rect x={-210} y={-50} width={420} height={140} rx={14} fill="#ff3b30" opacity={0.12 + glowWarn * 0.3} />
    <T y={-10} s={24} c="#b0182a" w={800}>NEVER share this code</T>
    <T y={24} s={24} c="#b0182a" w={800}>with anyone, including</T>
    <T y={58} s={24} c="#b0182a" w={800}>bank staff.</T>
  </g>
);

export const SafeTransferScreen: React.FC<{slide: number}> = ({slide}) => (
  <g>
    <Bg c="#ffffff" />
    <T y={-400} s={34} c="#1d2333" w={800}>Send money</T>
    <T y={-300} s={24} c="#5a6270">To</T>
    <rect x={-220} y={-280} width={440} height={90} rx={16} fill="#f0f2f5" />
    <T y={-222} s={28} c="#1d2333" w={700}>SAFE ACCOUNT ****0091</T>
    <T y={-130} s={24} c="#5a6270">Amount</T>
    <T y={-40} s={84} c="#1d2333" w={800}>$14,800</T>
    <T y={20} s={22} c="#ff3b30" w={700}>⚠ We can't reverse this payment once sent.</T>
    <rect x={-220} y={300} width={440} height={100} rx={50} fill="#e8f5ec" stroke="#2a9d55" strokeWidth={4} />
    <circle cx={-170 + slide * 340} cy={350} r={42} fill="#2a9d55" />
    <path d={`M ${-186 + slide * 340} 330 L ${-160 + slide * 340} 350 L ${-186 + slide * 340} 370`} stroke="#fff" strokeWidth={8} fill="none" />
    <T y={362} s={28} c="#2a9d55" w={800}>{slide < 0.5 ? '   slide to send' : ''}</T>
  </g>
);

export const DialScreen: React.FC<{status: string; red?: boolean}> = ({status, red}) => (
  <g>
    <Bg c="#10131c" />
    <T y={-260} s={40} c="#ffffff" w={800}>YOUR BANK – FRAUD TEAM</T>
    <T y={-190} s={30} c={red ? '#ff3b30' : '#9aa3b2'} w={red ? 800 : 500}>{status}</T>
    {red && (
      <g>
        <rect x={-230} y={-80} width={460} height={200} rx={20} fill="#2a0a10" stroke="#ff3b30" strokeWidth={3} />
        <T y={0} s={28} c="#ffffff">The number you have</T>
        <T y={44} s={28} c="#ffffff">dialled is not in service.</T>
      </g>
    )}
    <circle cx={0} cy={380} r={62} fill="#d1001c" />
  </g>
);

export const BankResultScreen: React.FC<{step: number}> = ({step}) => {
  const rows: [string, string, string][] = [
    ['Account', 'FROZEN', '#2c5a8a'],
    ['Report', 'FILED', '#2c5a8a'],
    ['Passwords', 'CHANGED', '#2c5a8a'],
    ['Recovered', '+$9,000', '#2a9d55'],
    ['Lost', '−$5,800', '#d1001c'],
  ];
  return (
    <g>
      <Bg c="#ffffff" />
      <T y={-400} s={34} c="#1d2333" w={800}>Fraud case #20931</T>
      {rows.slice(0, step).map(([k, v, c], i) => (
        <g key={k} transform={`translate(0 ${-300 + i * 130})`}>
          <rect x={-230} y={-50} width={460} height={100} rx={16} fill="#f3f6fa" />
          <T y={10} s={24} c="#5a6270" x={-205} anchor="start">{k}</T>
          <T y={12} s={32} c={c} x={205} anchor="end" w={800}>{v}</T>
        </g>
      ))}
    </g>
  );
};

/** Back of the bank card (insert): "Call the number on the back". */
export const CardBack: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`}>
    <rect x={-560} y={-350} width={1120} height={700} rx={50} fill="#2c3e5a" stroke={OUT} strokeWidth={10} />
    <rect x={-560} y={-260} width={1120} height={110} fill="#111" />
    <rect x={-480} y={-90} width={640} height={90} fill="#f4f1ea" />
    <text x={-460} y={-30} fontFamily={SUB_FONT} fontStyle="italic" fontSize={42} fill="#555">F. Sticks</text>
    <rect x={-480} y={90} width={960} height={140} rx={16} fill="#ffcf5a" opacity={0.2 + glow * 0.5} />
    <text x={0} y={150} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={36} fill="#ffffff">Lost card or fraud? Call us:</text>
    <text x={0} y={210} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={52} fill="#ffcf5a">1-800-555-0142</text>
  </g>
);

/** Sticky note with Finn's three rules (insert). */
export const StickyRules: React.FC<{x: number; y: number; s?: number; write: number}> = ({x, y, s = 1, write}) => {
  const rules = ['1. HANG UP.', '2. CALL THE NUMBER', '    ON MY CARD.', '3. NO CODES. EVER.'];
  const shown = Math.ceil(write * rules.length);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(3)`}>
      <rect x={-420} y={-400} width={840} height={800} fill="#ffe46a" stroke="#c9a92a" strokeWidth={4} />
      <rect x={-420} y={-400} width={840} height={90} fill="#ffd83a" />
      {rules.slice(0, shown).map((r, i) => (
        <text key={i} x={-340} y={-180 + i * 140} fontFamily={TITLE_FONT} fontSize={96} fill="#1d2333">
          {r}
        </text>
      ))}
    </g>
  );
};

/** Code-drawn piggy bank labelled SAVINGS; `crack` 0→1 splits it. */
export const PiggyBank: React.FC<{x: number; y: number; s?: number; crack?: number}> = ({x, y, s = 1, crack = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={210} ry={22} fill="#000" opacity={0.35} />
    {[-120, -50, 60, 130].map((lx) => (
      <rect key={lx} x={lx - 24} y={70} width={48} height={74} rx={14} fill="#e98aa4" stroke="#2b2333" strokeWidth={7} />
    ))}
    <path d="M -150 -150 L -110 -230 L -70 -160 Z" fill="#e98aa4" stroke="#2b2333" strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={0} cy={-10} rx={230} ry={150} fill="#f4a3b8" stroke="#2b2333" strokeWidth={8} />
    <ellipse cx={-40} cy={-70} rx={120} ry={40} fill="#ffffff" opacity={0.25} />
    <rect x={-240} y={-50} width={70} height={84} rx={30} fill="#e98aa4" stroke="#2b2333" strokeWidth={7} />
    <circle cx={-218} cy={-14} r={7} fill="#2b2333" />
    <circle cx={-194} cy={-14} r={7} fill="#2b2333" />
    <circle cx={-140} cy={-60} r={12} fill="#2b2333" />
    <path d="M 228 -20 q 40 -10 30 -40 q -10 -24 -30 -4" fill="none" stroke="#2b2333" strokeWidth={7} />
    <rect x={-50} y={-158} width={100} height={14} rx={7} fill="#2b2333" />
    <text x={20} y={40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#7a2a44" letterSpacing={4}>SAVINGS</text>
    {crack > 0 && (
      <g opacity={crack}>
        <path d="M -10 -158 L 20 -90 L -20 -40 L 30 20 L -10 70 L 20 135" fill="none" stroke="#2b2333" strokeWidth={10 * crack} strokeLinejoin="round" />
        <path d="M 20 -90 L 90 -70 L 120 -100" fill="none" stroke="#2b2333" strokeWidth={6 * crack} strokeLinejoin="round" />
        <path d="M -20 -40 L -100 -20" fill="none" stroke="#2b2333" strokeWidth={6 * crack} />
      </g>
    )}
  </g>
);

/** Screen-space savings counter (top left). */
export const SavingsCounter: React.FC<{amount: number; o?: number}> = ({amount, o = 1}) => (
  <div style={{position: 'absolute', left: 90, top: 70, opacity: o, display: 'flex', alignItems: 'baseline', gap: 22}}>
    <div style={{fontFamily: TITLE_FONT, fontSize: 58, color: '#f4a3b8', letterSpacing: 6, textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>SAVINGS</div>
    <div style={{fontFamily: TITLE_FONT, fontSize: 72, color: '#ffffff', letterSpacing: 4, textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>${Math.round(amount).toLocaleString('en-US')}</div>
  </div>
);
