// Instagram image posts for 2026-12-18 (4:5, 1080×1350). New layouts:
// p034 = mint background, three phone outlines on a 3-year timeline: "new every year" ($1,000 × 3 = $3,000) vs "keep it 3 years" ($1,000) → $2,000 difference (EXAMPLE, python-checked).
// p035 = online checkout screen mock-up (browser window): cart $39 + shipping $6.99 = $45.99 vs pop-up "Add $11 for FREE shipping!" → +$15 item = $54 → $8.01 more (EXAMPLE, python-checked).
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

const Phone: React.FC<{label: string; c: string; dim?: boolean}> = ({label, c, dim}) => <div style={{width: 130, height: 230, background: '#1a1a24', border: `6px solid ${INK}`, borderRadius: 26, padding: 10, opacity: dim ? 0.25 : 1, boxSizing: 'border-box'}}>
  <div style={{width: '100%', height: '100%', background: c, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Anton, Impact', fontSize: 34, color: '#fff', WebkitTextStroke: '2px #0a0608', paintOrder: 'stroke fill'}}>{label}</div></div>;

export const Post034: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #d8f5ea 0%, #a8e0c8 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={84}>A NEW PHONE EVERY YEAR<br />= <span style={{color: RED}}>$2,000</span> GONE 📱</Title>
  {[['NEW EVERY YEAR', ['#e84a4a', '#e8a03a', '#8a4ae8'], [false, false, false], '$1,000 × 3 = $3,000', RED, '#ffe0de'], ['KEEP IT 3 YEARS', ['#2a8ae8', '#2a8ae8', '#2a8ae8'], [false, true, true], '$1,000 × 1 = $1,000', '#1f9a4a', '#e8fff0']].map(([t, cs, dims, sum, col, bg], r) =>
    <div key={String(t)} style={{position: 'absolute', left: 50, right: 50, top: 330 + r * 400, height: 370, background: String(bg), border: `7px solid ${INK}`, borderRadius: 26, padding: '14px 24px', boxSizing: 'border-box', fontFamily: S.bold, color: INK}}>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 46, color: String(col)}}>{String(t)}</div>
      <div style={{display: 'flex', gap: 24, marginTop: 6, alignItems: 'flex-end'}}>{(cs as string[]).map((c, i) => <div key={i} style={{textAlign: 'center', width: 150, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Phone label={(dims as boolean[])[i] ? 'SAME' : '$1K'} c={c} dim={(dims as boolean[])[i]} /><div style={{fontWeight: 900, fontSize: 24, marginTop: 4}}>{(dims as boolean[])[i] ? `year ${i + 1} ✓` : `year ${i + 1}`}</div></div>)}
        <div style={{flex: 1, textAlign: 'center', fontFamily: 'Anton, Impact', fontSize: 50, color: String(col), lineHeight: 1.15, alignSelf: 'center'}}>{String(sum).split(' = ')[0]}<br />= {String(sum).split(' = ')[1]}</div></div></div>)}
  <div style={{position: 'absolute', left: 50, width: 740, top: 1120, padding: '12px 18px', background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.3}}>
    Still works? Keep it – and move the "upgrade money" to savings. <span style={{color: '#888', fontSize: 21}}>(example prices)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p34f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'smirk', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer />
</AbsoluteFill>;

export const Post035: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(160deg, #3a2a6a 0%, #1a1030 100%)', overflow: 'hidden'}}>
  <Badge x={34} y={30} />
  <Title size={86}>"FREE SHIPPING"<br />COST HIM <span style={{color: RED}}>$8 MORE</span> 📦</Title>
  <div style={{position: 'absolute', left: 50, right: 50, top: 320, height: 760, background: '#fff', border: `7px solid ${INK}`, borderRadius: 22, overflow: 'hidden', fontFamily: S.bold, color: INK}}>
    <div style={{height: 54, background: '#e8e8f0', borderBottom: `5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px'}}>
      {['#ff5a5a', '#ffcf3a', '#3fd17a'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: '50%', background: c, border: `3px solid ${INK}`}} />)}
      <div style={{flex: 1, marginLeft: 10, padding: '4px 14px', background: '#fff', border: `3px solid ${INK}`, borderRadius: 20, fontWeight: 700, fontSize: 20, color: '#666'}}>shop.example/checkout</div></div>
    <div style={{padding: '18px 30px'}}>
      <div style={{fontFamily: 'Anton, Impact', fontSize: 44}}>🛒 YOUR CART</div>
      {[['Cart', '$39.00'], ['Shipping', '$6.99']].map(([a, b]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 32, marginTop: 8}}><span>{a}</span><span>{b}</span></div>)}
      <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `4px solid ${INK}`, marginTop: 10, paddingTop: 8, fontFamily: 'Anton, Impact', fontSize: 50}}><span>JUST PAY SHIPPING</span><span style={{color: '#1f9a4a'}}>$45.99 ✅</span></div>
      <div style={{marginTop: 22, padding: '14px 20px', background: '#ffe14a', border: `6px solid ${INK}`, borderRadius: 18, transform: 'rotate(-1.5deg)'}}>
        <div style={{fontFamily: 'Anton, Impact', fontSize: 46, color: RED}}>🎉 ADD $11 MORE FOR FREE SHIPPING!</div>
        <div style={{fontWeight: 800, fontSize: 28}}>so he adds a $15 thing he didn't need…</div></div>
      {[['Cart', '$54.00'], ['Shipping', 'FREE 🎉']].map(([a, b]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 32, marginTop: 8}}><span>{a}</span><span>{b}</span></div>)}
      <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `4px solid ${INK}`, marginTop: 10, paddingTop: 8, fontFamily: 'Anton, Impact', fontSize: 50}}><span>"FREE" SHIPPING</span><span style={{color: RED}}>$54.00 ❌</span></div>
    </div></div>
  <div style={{position: 'absolute', left: 50, width: 740, top: 1110, padding: '12px 18px', background: '#d8f5e2', border: `6px solid ${INK}`, borderRadius: 20, fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: INK, lineHeight: 1.3}}>
    ✅ Only add things you'd buy anyway. Otherwise just pay the shipping. <span style={{color: '#777', fontSize: 21}}>(example prices)</span></div>
  <svg width={1080} height={1350} style={{position: 'absolute', overflow: 'visible'}}>
    <Character id="p35f" x={920} y={1250} R={72} L={FINN_GREEN} pose={P2.shrug} expr={{e: 'shock', at: -1}} talk={0} clipY={1262} /></svg>
  <Footer color="#fff" />
</AbsoluteFill>;
