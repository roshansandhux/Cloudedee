// fin06 scenes 8–14: checkout threshold trick, warehouse unit price, Ruth's price notebook, Swipe's pay-later carnival,
// Tyler's box room ("you saved"), Cyber Monday checklist (neon garage), returns-desk outro.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake} from '../../stage/camera';
import {Emote, Flash, Sparkles, SoundWord} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {Confetti, SwipeCard, clamp, pop, ramp} from '../fin02/kit';
import {BarRow, GarageScreen, GlassCard, NEON, NeonChip, NeonGarage, NeonGrade, NeonStat, NeonTag, TYLER} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {BnplCarnival, BoxRoom, Checkout, Detergent, FINN_06, Library, LlamaLamp, ReturnsDesk, RUTH_06, Tick, Warehouse} from './kit';

// =============================================================== 8. TRICK #3 – spend more to "save" (checkout screen)
export const Threshold: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const bar = s.cue('bar');
  const lamp = s.cue('lamp');
  const subtotal = f < s.at('t607') + 90 ? 72 : interpolate(f, [s.at('t607') + 90, s.at('t607') + 110], [72, 100], clamp);
  const onScreen = f < s.at('f632');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 480, zoom: 1.0}},
    {f: bar, cam: {x: 960, y: 380, zoom: 1.25}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f632'), cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: lamp, cam: {x: 1300, y: 560, zoom: 1.5}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('f633'), cam: {x: 560, y: 540, zoom: 1.4}},
    {f: s.at('t616'), cam: {x: 1300, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.4}}
      rim="#c8d8ff"
      set={
        onScreen ? (
          <Checkout frame={f} subtotal={subtotal} />
        ) : (
          <>
            <Checkout frame={f} subtotal={100} />
            <rect x={-500} y={-400} width={2920} height={1700} fill="#0f1030" opacity={0.82} />
            <rect x={-500} y={880} width={2920} height={400} fill="#1a1a40" />
          </>
        )
      }
      actors={
        onScreen
          ? []
          : [
              {who: 'tyler', look: TYLER, x: 1300, y: 900, facing: -1, pose: f < s.at('t616') ? 'hold' : 'up', holding: <LlamaLamp x={0} y={40} s={0.5} on={1} />, mood: f < s.at('t616') ? 'confused' : 'happy'},
              {who: 'finn', look: FINN_06, x: 560, y: 900, facing: 1, pose: f < s.at('f633') ? 'think' : 'point'},
            ]
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="Trick #3: spend more to “save”" color={NEON.orange} />
          {!onScreen && (
            <GlassCard t={f - s.at('f632')} dur={s.at('f633') - s.at('f632') + 20} x="50%" y="24%" w={900} color={NEON.orange} title="Tyler’s math">
              <BarRow t={f - s.at('f632') - 6} label="what he needed" value="$72" frac={0.72} color={NEON.lime} />
              <BarRow t={f - s.at('f632') - 40} label="what he paid ($100 − $20)" value="$80" frac={0.8} color={NEON.red} />
              <div style={{fontSize: 44, fontWeight: 700, textAlign: 'center', color: NEON.red}}>+$8 extra to “save” $20</div>
            </GlassCard>
          )}
          <GlassCard t={f - s.at('f633') - 6} dur={s.at('t616') + 20 - s.at('f633')} x="64%" y="26%" w={720} color={NEON.cyan} title="thresholds only help if…">
            <div>✅ you were already close</div>
            <div>✅ the extra thing is something you truly want</div>
            {f >= s.at('f662') && <div style={{color: NEON.gold}}>🧮 extra item’s real cost = what you added − the discount</div>}
          </GlassCard>
          <NeonTag t={f - s.at('t616') - 20} text="HE GLOWS ✨" x="40%" y="22%" color={NEON.gold} size={64} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 9. THE UNIT-PRICE TEST – warehouse club
export const Unit: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const jugs = s.cue('jugs');
  const shelf = s.cue('shelf');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 700, y: 540, zoom: 1.3}},
    {f: jugs, cam: {x: 1060, y: 560, zoom: 1.2}, ease: Easing.out(Easing.cubic)},
    {f: shelf, cam: {x: 1060, y: 600, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t609'), cam: {x: 1500, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f638'), cam: {x: 560, y: 560, zoom: 1.6}},
    {f: s.at('u608'), cam: {x: 300, y: 560, zoom: 1.7}, ease: Easing.out(Easing.back(1.4))},
  ]);
  cam = drift(cam, f, 0.5);
  const ruthIn = f >= s.at('u608') - 10;
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#f0f6ff"
      set={
        <>
          <Warehouse frame={f} />
          {/* display table with the two jugs (set = behind actors) */}
          <g stroke={INK} strokeWidth={6}>
            <rect x={820} y={700} width={480} height={30} fill="#c9c6d6" />
            <rect x={840} y={730} width={20} height={150} fill="#8a8aa0" />
            <rect x={1260} y={730} width={20} height={150} fill="#8a8aa0" />
          </g>
          {f >= jugs && (
            <>
              <Detergent x={940} y={700} s={pop(f - jugs, 12) * 1.05 + 0.01} big />
              <Detergent x={1180} y={700} s={pop(f - jugs - 6, 12) * 1.0 + 0.01} big={false} />
            </>
          )}
          {f >= shelf && (
            <g transform={`translate(1060 790) scale(${pop(f - shelf, 12)})`} stroke={INK} strokeWidth={4}>
              <rect x={-200} y={-50} width={400} height={100} rx={8} fill="#fff" />
              <text x={-180} y={-10} fontFamily={FONT} fontWeight={700} fontSize={30} fill={INK} stroke="none">
                $27.99
              </text>
              <text x={-180} y={30} fontFamily={FONT} fontWeight={700} fontSize={18} fill="#888" stroke="none">
                unit price
              </text>
              <rect x={30} y={-36} width={160} height={72} rx={8} fill="none" stroke="#e5302f" strokeWidth={5} />
              <text x={110} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#e5302f" stroke="none">
                19.2¢/load
              </text>
            </g>
          )}
        </>
      }
      actors={[
        ...(ruthIn ? [{who: 'ruth', look: RUTH_06, x: 280, y: 900, facing: 1 as const, pose: 'hold' as const, holding: <rect x={-14} y={-34} width={30} height={42} rx={4} fill="#3a3456" stroke={INK} strokeWidth={3} />, mood: 'smug' as const}] : []),
        {who: 'finn', look: FINN_06, x: 600, y: 900, facing: 1, pose: f < jugs ? 'point' : f < shelf ? 'think' : 'point'},
        {who: 'tyler', look: TYLER, x: 1560, y: 900, facing: -1, pose: f < s.at('t609') ? 'cross' : 'facepalm', mood: f >= s.at('t609') ? 'confused' : undefined},
      ]}
      overlay={
        <>
          <NeonChip t={f - 8} label="The unit-price test" color={NEON.cyan} />
          <GlassCard t={f - s.at('f635')} dur={shelf + 40 - s.at('f635')} x="70%" y="26%" w={640} color={NEON.cyan} title="price ÷ loads">
            <BarRow t={f - s.at('f635') - 10} label="🟣 jumbo · $27.99 / 146" value="≈ 19¢ a load" frac={0.87} color={NEON.lime} />
            <BarRow t={f - s.at('f636') - 10} label="🟪 small · $13.99 / 64" value="≈ 22¢ a load" frac={1} color={NEON.red} />
            {f >= s.at('f636') + 80 && <div style={{textAlign: 'center', fontSize: 40, fontWeight: 700, color: NEON.lime}}>here, bigger really is cheaper ✅</div>}
          </GlassCard>
          <NeonStat t={f - s.at('f638') - 10} dur={s.at('u608') - s.at('f638')} text="PRICE ÷ AMOUNT" sub="per ounce · per load · per sheet" x="62%" y="20%" size={90} color={NEON.gold} />
          <NeonTag t={f - s.at('u608') - 20} text="THE CASHIERS FEAR HER 🧮" x="56%" y="20%" color={NEON.pink} size={60} />
          <NeonGrade amount={0.5} />
        </>
      }
    />
  );
};

// =============================================================== 10. TRACK THE REAL PRICE – Ruth's notebook
export const Track: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const nb = s.cue('notebook');
  const chart = s.cue('chart');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 600, y: 560, zoom: 1.5}},
    {f: nb, cam: {x: 640, y: 580, zoom: 1.7}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f640'), cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('u606'), cam: {x: 560, y: 560, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
  ]);
  cam = drift(cam, f, 0.5);
  const pts = [40, 38, 42, 30, 41, 39, 35, 30, 28, 40, 37, 30];
  const prog = ramp(f, s.at('f640') + 20, s.at('f640') + 120);
  return (
    <Stage
      cam={cam}
      vcam={{x: 700, zoom: 1.6}}
      rim="#ffe8a0"
      set={<Library frame={f} />}
      actors={[
        {who: 'ruth', look: RUTH_06, x: 560, y: 900, facing: 1, pose: f < nb ? 'wave' : 'hold', holding: f >= nb ? (
          <g stroke={INK} strokeWidth={3}>
            <rect x={-10} y={-60} width={80} height={60} rx={4} fill="#fff6d6" />
            <line x1={0} y1={-46} x2={60} y2={-46} />
            <line x1={0} y1={-34} x2={60} y2={-34} />
            <line x1={0} y1={-22} x2={50} y2={-22} />
          </g>
        ) : undefined, mood: f >= s.at('u606') ? 'smug' : 'happy'},
        {who: 'finn', look: FINN_06, x: 300, y: 900, facing: 1, pose: f < s.at('f640') ? 'up' : f < s.at('u606') ? 'point' : 'cross'},
      ]}
      overlay={
        <>
          <NeonChip t={f - 8} label="Track the real price" color={NEON.gold} />
          <NeonTag t={f - nb - 10} dur={s.at('f640') - nb} text="☕ COFFEE PRICES SINCE 1982" x="62%" y="20%" color={NEON.gold} size={56} />
          {f >= s.at('f640') && f < s.at('f641') + 20 && (
            <svg style={{position: 'absolute', left: 1000, top: 150, opacity: pop(f - s.at('f640'), 10)}} width={820} height={460} viewBox="0 0 820 460">
              <rect width={820} height={460} rx={26} fill="rgba(14,10,36,0.88)" stroke={NEON.gold} strokeWidth={4} />
              <text x={30} y={50} fontFamily={FONT} fontWeight={700} fontSize={30} fill={NEON.gold}>
                price history · 12 months
              </text>
              {pts.map((p, i) => {
                if (!i || i / pts.length > prog) return null;
                return <line key={i} x1={60 + (i - 1) * 62} y1={420 - pts[i - 1] * 8} x2={60 + i * 62} y2={420 - p * 8} stroke={NEON.gold} strokeWidth={8} strokeLinecap="round" />;
              })}
              {prog > 0.95 && (
                <>
                  <circle cx={60 + 7 * 62} cy={420 - 30 * 8} r={16} fill="none" stroke={NEON.lime} strokeWidth={5} />
                  <text x={60 + 7 * 62} y={420 - 30 * 8 - 26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={NEON.lime}>
                    Black Friday
                  </text>
                  <circle cx={60 + 3 * 62} cy={420 - 30 * 8} r={16} fill="none" stroke={NEON.cyan} strokeWidth={5} />
                  <text x={60 + 3 * 62} y={420 - 30 * 8 + 46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={NEON.cyan}>
                    random Tuesday
                  </text>
                </>
              )}
            </svg>
          )}
          <NeonTag t={f - s.at('f663') - 10} dur={chart - s.at('f663') + 30} text="🔔 SET A PRICE ALERT" x="58%" y="76%" color={NEON.lime} size={56} />
          <GlassCard t={f - chart} dur={s.at('u606') + 30 - chart} x="66%" y="74%" w={760} color={NEON.cyan} title="two power moves">
            <div>↩️ check the return policy (holiday windows are often longer)</div>
            <div>🤝 ask about price matching / price-drop refunds</div>
          </GlassCard>
          <NeonStat t={f - s.at('u606') - 60} text="SIGNS CAN’T PAY YOUR RENT" x="58%" y="22%" size={64} color={NEON.pink} rot={-4} />
          <NeonGrade warm amount={0.5} />
        </>
      }
    />
  );
};

// =============================================================== 11. BUY NOW, PAY LATER + CREDIT CARDS – Swipe's carnival
export const Bnpl: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const tent = s.cue('tent');
  const card = s.cue('card');
  const interest = s.cue('interest');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1150, y: 520, zoom: 1.5}},
    {f: tent, cam: {x: 960, y: 520, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f642'), cam: {x: 520, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f643'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('t618'), cam: {x: 1500, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: card, cam: {x: 1150, y: 500, zoom: 1.5}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('f645'), cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('s603'), cam: {x: 1150, y: 500, zoom: 1.7}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = shake(cam, f, interest, 14, 10);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 1000, zoom: 1.5}}
      rim="#ffd8a0"
      set={<BnplCarnival frame={f} />}
      actors={[
        {who: 'finn', look: FINN_06, x: 480, y: 900, facing: 1, pose: f < s.at('f642') ? 'down' : f < s.at('f645') ? 'point' : f < interest ? 'think' : 'facepalm', mood: f >= s.at('f642') && f < s.at('f643') ? 'angry' : undefined},
        {who: 'tyler', look: TYLER, x: 1560, y: 900, facing: -1, pose: f < s.at('t618') ? 'down' : 'shrug', mood: 'worried', opacity: f >= s.at('f644') ? 1 : 0},
      ]}
      front={
        <>
          <SwipeCard x={1150} y={640} s={0.85} frame={f} talk={s.mouth('swipe')} mood={f >= s.at('s603') ? 'happy' : 'sly'} arms={f < card ? 'wave' : f < s.at('s603') ? 'rub' : 'up'} hat="tophat" />
          <SoundWord text="ZAP!" t={f - card} x={1150} y={260} color={NEON.gold} size={100} />
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="Buy now, pay later & credit cards" color={NEON.gold} />
          <GlassCard t={f - s.at('f643') - 6} dur={card - s.at('f643')} x="32%" y="28%" w={680} color={NEON.violet} title="buy now, pay later">
            <div>💳 one purchase → smaller payments</div>
            <div style={{color: NEON.violet}}>Cyber Monday 2025: $1B+ spent this way (Adobe)</div>
            {f >= s.at('f644') && <div style={{marginTop: 6, color: NEON.gold}}>✅ fine if 0% + paid on time · ⚠️ stacking + late fees</div>}
          </GlassCard>
          <NeonTag t={f - s.at('t618') - 20} dur={card - s.at('t618')} text="🍕 PAY-LATER PIZZA" x="70%" y="20%" color={NEON.orange} size={58} />
          <GlassCard t={f - s.at('f645') - 6} x="30%" y="30%" w={680} color={NEON.red} title="$1,000 on a card @ 22%">
            <div>paying $50 a month…</div>
            {f >= s.at('f645') + 60 && <div style={{fontSize: 48, fontWeight: 700, color: NEON.gold}}>⏳ ≈ 26 months</div>}
            {f >= interest && <div style={{fontSize: 52, fontWeight: 700, color: NEON.red, textShadow: `0 0 12px ${NEON.red}`}}>≈ $257 in interest</div>}
          </GlassCard>
          <NeonTag t={f - s.at('f646') - 120} text="DISCOUNT: EATEN 🍽️" x="70%" y="72%" color={NEON.red} size={60} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 12. THE "YOU SAVED" ILLUSION – Tyler's box room
export const Saved: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const receipt = s.cue('receipt');
  const boxes = s.cue('boxes');
  const unroll = interpolate(f, [receipt, receipt + 40], [0, 1], clamp);
  let cam = camKeys(f, [
    {f: 0, cam: {x: 900, y: 560, zoom: 1.2}},
    {f: receipt, cam: {x: 700, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f648'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: boxes, cam: {x: 1250, y: 620, zoom: 1.25}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t612'), cam: {x: 640, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f649'), cam: {x: 420, y: 560, zoom: 1.6}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 700, zoom: 1.6}}
      rim="#ffe0c0"
      set={<BoxRoom frame={f} boxes={f >= boxes ? ramp(f, boxes, boxes + 20) : 0} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 660, y: 900, facing: -1, pose: f < s.at('t611') ? 'hold' : f < s.at('t612') ? 'shrug' : 'facepalm', holding: f >= receipt && f < s.at('f648') ? (
          <g stroke={INK} strokeWidth={3}>
            <rect x={-30} y={-20} width={60} height={30 + unroll * 360} fill="#fffaf1" />
            {Array.from({length: Math.floor(unroll * 12)}, (_, i) => (
              <line key={i} x1={-20} y1={0 + i * 28} x2={20} y2={0 + i * 28} strokeWidth={2} />
            ))}
          </g>
        ) : undefined, mood: f >= s.at('f647') && f < s.at('f649') ? 'confused' : 'happy'},
        {who: 'finn', look: FINN_06, x: 340, y: 900, facing: 1, pose: f < s.at('f647') ? 'down' : f < s.at('f648') ? 'think' : f < s.at('f649') ? 'point' : 'up'},
      ]}
      overlay={
        <>
          <NeonChip t={f - 8} label="The “you saved” illusion" color={NEON.pink} />
          {f >= receipt && f < s.at('f648') + 30 && (
            <div style={{position: 'absolute', right: 160, top: 120, width: 520, transform: `rotate(2deg) scale(${pop(f - receipt, 12)})`, background: '#fffaf1', border: `5px solid ${INK}`, borderRadius: 6, padding: '18px 26px', fontFamily: '"Courier New", monospace', fontWeight: 700, color: INK, boxShadow: `0 0 26px ${NEON.pink}`}}>
              <div style={{textAlign: 'center', fontSize: 34}}>MEGA MART</div>
              <div style={{fontSize: 28, marginTop: 8}}>items ............ 23</div>
              <div style={{fontSize: 36, marginTop: 6, color: '#5fb35f'}}>YOU SAVED $400!!!</div>
              {f >= s.at('f647') + 60 && <div style={{fontSize: 40, marginTop: 10, color: '#e5302f', borderTop: `3px dashed ${INK}`, paddingTop: 8}}>TOTAL SPENT $1,100</div>}
            </div>
          )}
          <NeonStat t={f - s.at('f648') - 120} dur={boxes + 60 - s.at('f648') + 40} text="40% OFF ≠ 40% SAVED" sub="100% of that money is gone" x="60%" y="22%" size={90} color={NEON.red} />
          <NeonTag t={f - s.at('f649') - 40} text="↩️ RETURN IT · KEEP THE DETERGENT" x="60%" y="20%" color={NEON.lime} size={54} />
          <NeonGrade warm amount={0.5} />
        </>
      }
    />
  );
};

// =============================================================== 13. RECAP – the Cyber Monday checklist
const CHECKS = ['Was I going to buy it anyway?', 'Is the price actually lower? (history, not sticker)', 'What’s the unit price?', 'Can I pay today, without interest?', 'Can I return it?'];
export const Recap: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const c = ['c1', 'c2', 'c3', 'c4', 'c5'].map((k) => s.cue(k));
  const done = s.cue('done');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 520, zoom: 1.15}},
    {f: c[0], cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: done, cam: {x: 900, y: 540, zoom: 1.1}, ease: Easing.out(Easing.cubic)},
    {f: s.at('k604'), cam: {x: 1300, y: 760, zoom: 1.8}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 900, zoom: 1.5}}
      rim="#ff9be8"
      set={<NeonGarage frame={f} sign="DEAL CHECK" />}
      actors={[{who: 'finn', look: FINN_06, x: 420, y: 900, facing: 1, pose: f < c[0] ? 'wave' : f < done ? 'point' : 'up'}]}
      front={
        <>
          <GarageScreen x={720} y={150} w={1040} h={620} s={pop(f - 6, 12)} color={NEON.lime} title="CYBER MONDAY CHECKLIST">
            <g fontFamily={FONT} fontWeight={700} fontSize={40}>
              {CHECKS.map((t, i) =>
                f >= c[i] ? (
                  <g key={t} transform={`translate(60 ${170 + i * 92})`} opacity={pop(f - c[i], 8)}>
                    <rect x={-10} y={-44} width={60} height={60} rx={12} fill="none" stroke={NEON.lime} strokeWidth={5} />
                    {f >= c[i] + 30 && <path d="M 2 -14 L 18 4 L 44 -32" fill="none" stroke={NEON.lime} strokeWidth={8} strokeLinecap="round" />}
                    <text x={80} y={0} fill="#fff">
                      {t}
                    </text>
                  </g>
                ) : null,
              )}
            </g>
          </GarageScreen>
          {f >= s.at('k604') - 10 && <Tick x={1320} y={800} s={0.3} frame={f} talk={s.mouth('tick')} mood="tiny" time="soon" />}
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="Your Cyber Monday checklist" color={NEON.lime} />
          <NeonStat t={f - s.at('f650') - 30} dur={c[0] - s.at('f650') - 20} text="CYBER MONDAY ≈ $15B" sub="Adobe forecast · online" x="50%" y="14%" size={90} color={NEON.cyan} />
          <NeonTag t={f - done} text="5 YESES = BUY · ANY NO = WALK" x="50%" y="10%" color={NEON.lime} size={52} />
          {f >= done && <Confetti t={f - done} />}
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 14. OUTRO – the returns desk
export const Outro: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const refund = s.cue('refund');
  const sub = s.cue('sub');
  const end = s.beat('end');
  const clicked = f >= s.at('u607') - 20;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 900, y: 560, zoom: 1.2}},
    {f: refund, cam: {x: 1100, y: 540, zoom: 1.1}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f657'), cam: {x: 460, y: 540, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('t614'), cam: {x: 820, y: 540, zoom: 1.6}},
    {f: s.at('f658'), cam: {x: 460, y: 520, zoom: 1.9}, ease: Easing.out(Easing.cubic)},
    {f: sub, cam: {x: 900, y: 560, zoom: 1.1}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 800, zoom: 1.6}}
      rim="#fff0d8"
      set={<ReturnsDesk frame={f} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 820, y: 900, facing: -1, pose: f < refund ? 'up' : f < sub ? 'hold' : 'wave', holding: f >= s.at('t614') && f < sub ? <g transform="scale(0.5)"><Detergent x={0} y={60} /></g> : undefined, mood: 'happy'},
        {who: 'finn', look: FINN_06, x: 440, y: 900, facing: 1, pose: f < s.at('f657') ? 'down' : f < s.at('f658') ? 'up' : f < sub ? 'point' : 'wave'},
      ]}
      overlay={
        <>
          <NeonChip t={f - 8} label="Tyler’s best deal" color={NEON.lime} />
          <NeonCounter t={f - refund} from={0} to={900} dur={50} x="66%" y="22%" size={130} sub="refund 💸" hold={s.at('f658') - refund} />
          <NeonTag t={f - s.at('t614') - 20} dur={s.at('f658') - s.at('t614')} text="CLEAN CLOTHES · CLEAN BUDGET 🧴" x="60%" y="40%" color={NEON.violet} size={54} />
          {f >= sub && f < end.start + 60 && (
            <div style={{position: 'absolute', left: '50%', top: '18%', transform: `translate(-50%,-50%) scale(${pop(f - sub, 14) * (clicked ? 0.95 : 1)})`, display: 'flex', alignItems: 'center', gap: 22, background: clicked ? '#3a3456' : '#ff0033', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 64, padding: '22px 52px', borderRadius: 70, border: `6px solid ${clicked ? NEON.lime : '#fff'}`, boxShadow: `0 0 30px ${clicked ? NEON.lime : '#ff0033'}`}}>
              {clicked ? 'SUBSCRIBED ✔' : 'SUBSCRIBE 🔔'}
            </div>
          )}
          <NeonStat t={f - sub - 60} dur={s.at('u607') - sub - 30} text="FREE · NO TIMER · NEVER SOLD OUT" x="50%" y="36%" size={60} color={NEON.cyan} />
          {clicked && <Confetti t={f - s.at('u607') + 20} />}
          {f >= end.start && <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [end.start + 20, end.end], [0, 1], clamp)}} />}
          <NeonGrade warm amount={0.4} />
        </>
      }
    />
  );
};
