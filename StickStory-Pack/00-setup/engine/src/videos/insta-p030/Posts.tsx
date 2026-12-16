// Instagram image posts for 2026-12-16 (4:5, 1080×1350). New layouts:
// p030 = store window sale banner "SAVE 20% TODAY!*" + magnifying glass on the fine print. Maths (python): $200 cart − 20% = $160 on a store card at an EXAMPLE 30% APR,
//        paying $10/month → 21 months, $46.90 interest > $40 saved. Pay the full balance on the first bill → keep the $40. (APR = example; check the card's.)
// p031 = lined index card "Call script: lower your bill in 4 lines" (phone, internet, insurance). No stats.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../../styles/stickstory/core';
import {Character, Look2, P2} from '../../styles/stickstory/rig2';
import '../ai-trillion-day/scenesA';

const INK = '#17110d', NAVY = '#14234a', GOLD = '#ffcf3a', RED = '#ff3b30', GREEN = '#3fd17a';
const FINN_GREEN: Look2 = {hair: 'spiky', hairColor: '#3a2416', hairLight: '#7a5232', hoodie: ['#3fd17a', '#1f8a4a', '#8af0b0'], outfit: 'tshirt', brow: '#3a2416', skin: ['#ffe0c0', '#f2c08f', '#c98558']};
const Badge: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x, top: y, padding: '6px 18px', background: '#ffe600', border: `4px solid ${INK}`, borderRadius: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 28, color: INK}}>FINNOMICS</div>;
const Footer: React.FC<{color?: string}> = ({color = NAVY}) => <div style={{position: 'absolute', left: 30, right: 30, top: 1270, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: S.bold, fontWeight: 800, fontSize: 25, color}}>
  <span>@finnomics_yt · not financial advice (I'm 14) 😅</span><span style={{padding: '6px 14px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, color: INK}}>🔗 more videos: link in bio</span></div>;
const Title: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 100}) => <div style={{position: 'absolute', left: 30, right: 30, top: 92, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: size, lineHeight: 1.02, color: '#fff', WebkitTextStroke: '8px #0a0608', paintOrder: 'stroke fill', textShadow: '0 7px 0 #0a0608'}}>{children}</div>;

export const Post030: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1a3a 0%, #120a1a 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <div style={{position: 'absolute', left: 60, right: 60, top: 110, height: 470, background: 'repeating-linear-gradient(45deg, #ff3b5c 0 40px, #ff5a78 40px 80px)', border: `10px solid ${INK}`, borderRadius: 26, boxShadow: '0 0 60px rgba(255,80,120,0.5)', transform: 'rotate(-2deg)'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 70, color: '#fff', WebkitTextStroke: '6px #0a0608', paintOrder: 'stroke fill'}}>OPEN OUR STORE CARD &</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 180, lineHeight: 1, whiteSpace: 'nowrap', color: GOLD, WebkitTextStroke: '10px #0a0608', paintOrder: 'stroke fill'}}>SAVE 20%*</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 64, color: '#fff', WebkitTextStroke: '6px #0a0608', paintOrder: 'stroke fill'}}>TODAY ONLY!! 🛍️</div>
    <div style={{position: 'absolute', right: 24, bottom: 10, fontFamily: S.bold, fontWeight: 700, fontSize: 13, color: '#fff'}}>*see fine print</div></div>
  <div style={{position: 'absolute', left: 120, top: 640, width: 600, height: 600, borderRadius: '50%', background: '#fffdf4', border: `22px solid #2a2a2a`, boxShadow: '0 0 0 8px #8a8a8a, 0 20px 40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 80, right: 80, top: 80, textAlign: 'center', fontFamily: S.bold, color: INK}}>
      <div style={{fontWeight: 900, fontSize: 24, color: '#888'}}>*THE FINE PRINT (example)</div>
      <div style={{marginTop: 10, fontFamily: 'Anton, Impact', fontSize: 52}}>$200 − 20% = $160</div>
      <div style={{fontWeight: 800, fontSize: 28}}>on the card · 30% APR · pay $10/mo</div>
      <div style={{display: 'flex', gap: 12, marginTop: 16, justifyContent: 'center'}}>
        <div style={{padding: '8px 14px', background: '#ffe0de', border: `4px solid ${INK}`, borderRadius: 14}}><div style={{fontWeight: 900, fontSize: 22}}>time</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50, color: RED}}>21 mo</div></div>
        <div style={{padding: '8px 14px', background: '#ffe0de', border: `4px solid ${INK}`, borderRadius: 14}}><div style={{fontWeight: 900, fontSize: 22}}>interest</div><div style={{fontFamily: 'Anton, Impact', fontSize: 50, color: RED}}>$46.90</div></div></div>
      <div style={{marginTop: 14, fontFamily: 'Anton, Impact', fontSize: 34, color: RED}}>MORE THAN THE $40 "SAVED"</div></div></div>
  <div style={{position: 'absolute', left: 640, top: 1150, width: 70, height: 220, background: '#2a2a2a', borderRadius: 20, transform: 'rotate(-40deg)', transformOrigin: 'top left'}} />
  <div style={{position: 'absolute', left: 750, right: 40, top: 660, padding: '16px 18px', background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 22, fontFamily: S.bold, fontWeight: 800, fontSize: 27, color: INK, lineHeight: 1.25}}>
    ✅ Only worth it if you pay the <b>whole</b> bill right away. Then you really keep the $40.</div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p30f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;

export const Post031: React.FC = () => {
  const lines: [string, string][] = [['1', "\"Hi! I've been a customer for a while – I'd like to lower my bill.\""], ['2', '"What\'s the best price you can offer me right now?"'], ['3', "\"I'm comparing offers from other companies.\""], ['4', '"Can you check for any deals I qualify for?"']];
  return <AbsoluteFill style={{background: 'linear-gradient(160deg, #e8c890 0%, #c8a068 100%)', overflow: 'hidden'}}>
    <Badge x={34} y={30} />
    <Title size={88}>📞 LOWER YOUR BILL<br />IN <span style={{color: GOLD}}>4 LINES</span></Title>
    <div style={{position: 'absolute', left: 60, right: 60, top: 320, height: 800, background: '#fffef8', backgroundImage: 'repeating-linear-gradient(#fffef8 0 58px, #9ac0e8 58px 60px)', borderTop: '14px solid #ff7a8a', borderRadius: 10, boxShadow: '0 18px 0 rgba(0,0,0,0.25)', transform: 'rotate(1deg)'}}>
      <div style={{position: 'absolute', left: 80, top: 0, bottom: 0, width: 3, background: '#ff9aa8'}} />
      <div style={{position: 'absolute', left: 110, right: 30, top: 18, fontFamily: S.hand, fontWeight: 700, fontSize: 42, color: '#2a3a8a'}}>Call script – phone · internet · insurance</div>
      {lines.map(([n, t], i) => <div key={n} style={{position: 'absolute', left: 24, right: 30, top: 100 + i * 150, display: 'flex', gap: 22, alignItems: 'flex-start'}}>
        <div style={{width: 60, height: 60, borderRadius: '50%', background: GOLD, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 36, color: INK, flexShrink: 0}}>{n}</div>
        <div style={{fontFamily: S.hand, fontWeight: 700, fontSize: 40, lineHeight: '60px', color: INK}}>{t}</div></div>)}
      <div style={{position: 'absolute', left: 110, right: 30, bottom: 30, fontFamily: S.bold, fontWeight: 800, fontSize: 27, color: '#555'}}>Be polite. Write down what they offer. Be ready to actually switch.</div>
    </div>
    <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
      <Character id="p31f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'happy', at: -1}} talk={0} clipY={1262} /></svg>
    <Footer />
  </AbsoluteFill>;
};
