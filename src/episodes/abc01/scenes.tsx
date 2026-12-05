// abc01 – "What's in My Alphabet Lunchbox? | A to E Phonics Song"
// One view per song section, all locked to the beat (100 BPM → 18 frames per beat).
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useVideoConfig} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, type Cam} from '../../stage/camera';
import {Sparkles} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import timing from '../../generated/abc01-song.json';
import {Countdown, DiscoLights, Finger, Food, FOOD_OF, Karaoke, LETTER_COLORS, LETTERS, Lunchbox, Lunchroom, SoundBurst, ThoughtCloud, Tile, type KWord} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FPB = 18; // frames per beat
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ramp = (x: number, a: number, b: number, e: (t: number) => number = Easing.inOut(Easing.cubic)) => e(interpolate(x, [a, Math.max(a + 0.001, b)], [0, 1], clamp));
const pop = (x: number, a: number) => ramp(x, a, a + 0.5, Easing.out(Easing.back(2.2)));

type Sec = {id: string; type: string; startBeat: number; bars: number; lines: {at: number; span: number; kind: string; text: string; words: KWord[]}[]};
const SECTIONS = timing.sections as Sec[];
const secIndex = (id: string) => SECTIONS.findIndex((x) => x.id === id);
const sectionLetter = (id: string) => (/^[a-e]-/.test(id) ? id[0] : null);

export const SLOT: Record<string, number> = {a: 380, b: 670, c: 960, d: 1250, e: 1540};
const SLOT_Y = 1005;
const FS = 1.25; // food scale in the row
const BOX = {x: 960, y: 745};
const PRESENT = {x: 960, y: 915, s: 1.6};

/** Letters whose food is already out on the table before this section. */
function revealedBefore(idx: number) {
  return LETTERS.filter((L) => {
    const r = secIndex(`${L}-reveal`);
    const t = secIndex(`${L}-tag`);
    return r >= 0 && (t < idx || (t === idx && false));
  });
}

/** Wiggle amount from "sound" words (and any extra beat list). */
function wiggleAt(sec: Sec, nb: number, extra: number[] = []) {
  let w = 0;
  const hits = [...sec.lines.flatMap((l) => l.words.filter((x) => x.wiggle).map((x) => x.beat)), ...extra];
  for (const b of hits) {
    const d = nb - b;
    if (d >= 0 && d < 1.4) w = Math.max(w, Math.exp(-d * 2.4));
  }
  return w;
}

/** Mouth openness from sung words (anyone singing along). */
function singAt(sec: Sec, nb: number) {
  let m = 0;
  for (const l of sec.lines) {
    if (l.kind === 'spoken') continue;
    for (const w of l.words) {
      const d = nb - w.beat;
      if (d >= 0 && d < 0.7) m = Math.max(m, Math.sin((d / 0.7) * Math.PI) * 0.9);
    }
  }
  return m;
}

const LyricStrip: React.FC<{sec: Sec; nb: number}> = ({sec, nb}) => {
  const {width, height} = useVideoConfig();
  let line: Sec['lines'][number] | undefined;
  for (const l of sec.lines) if (nb >= l.at - 1 && nb < l.at + l.span + 1.4) line = l;
  if (!line) return null;
  const appear = Math.min(ramp(nb, line.at - 1, line.at - 0.6), 1 - ramp(nb, line.at + line.span + 1, line.at + line.span + 1.4));
  const words = line.words.map((w) => ({...w, beat: w.beat}));
  return <Karaoke words={words} nowBeat={nb} appear={appear} big={line.kind !== 'sung'} portrait={height > width} color={line.kind === 'sound' ? '#7fe0ff' : '#ffd23f'} />;
};

const TitleOverlay: React.FC<{nb: number}> = ({nb}) => {
  if (nb < 15.5 || nb > 31.6) return null;
  const out = 1 - ramp(nb, 30.8, 31.6);
  const words = ["What's", 'in', 'My', 'Alphabet', 'Lunchbox?'];
  const cols = ['#e8413c', '#f6b93b', '#ff8a2a', '#e86a8f', '#4f9dde'];
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 110, opacity: out}}>
      <div style={{display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1500}}>
        {words.map((w, i) => {
          const k = pop(nb, 16 + i * 0.5);
          return (
            <span key={w} style={{fontFamily: FONT, fontWeight: 700, fontSize: 118, color: cols[i], WebkitTextStroke: `10px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${k}) rotate(${Math.sin(nb * Math.PI + i) * 3}deg)`, display: 'inline-block'}}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{marginTop: 18, transform: `scale(${pop(nb, 19)})`, fontFamily: FONT, fontWeight: 700, fontSize: 52, color: INK, background: '#ffd23f', border: `6px solid ${INK}`, borderRadius: 40, padding: '6px 34px'}}>A to E Phonics Song</div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{nb: number}> = ({nb}) => {
  if (nb < 16) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 120}}>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 150, color: '#ff8fc0', WebkitTextStroke: `12px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${pop(nb, 16)}) rotate(${Math.sin(nb * Math.PI) * 4}deg)`}}>Bye-bye!</div>
      <div style={{display: 'flex', gap: 24, marginTop: 20}}>
        {LETTERS.map((L, i) => (
          <div key={L} style={{transform: `scale(${pop(nb, 17 + i * 0.4)}) translateY(${-Math.abs(Math.sin((nb + i * 0.5) * Math.PI)) * 14}px)`, width: 120, height: 120, borderRadius: 26, background: LETTER_COLORS[L], border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 72, color: '#fff', WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill'}}>
            {L.toUpperCase()}
            {L}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Little bounce on every beat. */
const beatBounce = (nb: number, amt = 1) => {
  const p = nb % 1;
  return {dy: -Math.sin(Math.min(1, p * 1.6) * Math.PI) * 14 * amt, squash: 1 - 0.07 * amt * Math.max(0, Math.cos(p * Math.PI * 2)) * (p < 0.25 ? 1 : 0)};
};

export const SectionView: React.FC<{id: string}> = ({id}) => {
  const s = useScene();
  const f = s.frame;
  const nb = f / FPB;
  const idx = secIndex(id);
  const sec = SECTIONS[idx];
  const L = sectionLetter(id);
  const t = sec.type;
  const out = revealedBefore(idx);
  const sing = singAt(sec, nb);
  let wig = wiggleAt(sec, nb);

  // ── defaults ──
  let box = {x: BOX.x, y: BOX.y, lid: 0, glow: 0, squash: 1, wink: false, look: {x: 0, y: 0.2}, mouth: 0, rot: 0};
  const bb = beatBounce(nb, 0.6);
  box.y += bb.dy * 0.5;
  box.squash = bb.squash;
  box.mouth = sing * 0.6;
  let cam: Cam = {x: 960, y: 600, zoom: 1.0};
  const foods: React.ReactNode[] = [];
  const front: React.ReactNode[] = [];
  const over: React.ReactNode[] = [];
  let dim = 0;
  let showFinger = false;
  let fingerTaps: number[] = [];
  let boxVisible = true;

  const slotFood = (Lx: string, o: Partial<React.ComponentProps<typeof Food>> = {}) => {
    const b2 = beatBounce(nb + LETTERS.indexOf(Lx) * 0.12, 0.8);
    return <Food key={Lx} kind={FOOD_OF[Lx]} x={SLOT[Lx]} y={SLOT_Y + b2.dy * 0.6} frame={f} s={FS} sing={sing} squash={b2.squash} rot={Math.sin(nb * Math.PI * 0.5 + LETTERS.indexOf(Lx)) * 4} {...o} />;
  };

  switch (t) {
    case 'intro': {
      const hop = Math.min(12, nb);
      const i = Math.floor(hop);
      const p = hop - i;
      const x = nb < 12 ? lerp(-300 + i * 105, -300 + (i + 1) * 105, p) : 960;
      const hy = nb < 12 ? -Math.sin(p * Math.PI) * 90 : bb.dy;
      box = {...box, x, y: BOX.y + hy, squash: nb < 12 ? 1 + 0.12 * Math.cos(p * Math.PI) - (p > 0.9 ? 0.15 : 0) : box.squash, look: nb < 12 ? {x: 1, y: 0} : {x: 0, y: 0.3}};
      if (nb >= 13.5 && nb < 15.5) wig = Math.max(wig, 0.7);
      cam = nb < 14 ? {x: Math.max(700, Math.min(960, x + 100)), y: 640, zoom: 1.35} : camKeys(f, [{f: 14 * FPB, cam: {x: 960, y: 640, zoom: 1.35}}, {f: 16 * FPB, cam: {x: 960, y: 560, zoom: 1.0}}]);
      if (nb >= 14 && nb < 15.4) front.push(<Sparkles key="sp" x={960} y={520} t={f - 14 * FPB} r={160} />);
      break;
    }
    case 'verse': {
      const extra = sec.lines.flatMap((l) => l.words.filter((w) => /wiggle/i.test(w.w)).map((w) => w.beat));
      wig = Math.max(wig, wiggleAt(sec, nb, extra));
      box.lid = 0.12 * Math.max(0, Math.sin(nb * Math.PI));
      cam = camKeys(f, [{f: 0, cam: {x: 960, y: 580, zoom: 1.0}}, {f: 32 * FPB, cam: {x: 960, y: 640, zoom: 1.4}}]);
      break;
    }
    case 'chorus': {
      out.forEach((Lx) => foods.push(slotFood(Lx)));
      fingerTaps = sec.lines[0].words.slice(0, 2).map((w) => w.beat);
      showFinger = nb < 3;
      wig = Math.max(wig, wiggleAt(sec, nb, fingerTaps.map((b) => b + 0.02)) * 0.7);
      const li = LETTERS.indexOf(L!);
      cam = li % 2 === 0 ? camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.5}}, {f: 16 * FPB, cam: {x: 960, y: 640, zoom: 1.15}}]) : camKeys(f, [{f: 0, cam: {x: 960, y: 700, zoom: 1.25, rot: -3}}, {f: 16 * FPB, cam: {x: 960, y: 600, zoom: 1.05, rot: 0}}]);
      if (nb > 2 && nb < 7) front.push(<QMarks key="q" nb={nb - 2} />);
      break;
    }
    case 'hint': {
      out.forEach((Lx) => foods.push(slotFood(Lx, {look: (960 - SLOT[Lx]) / 600})));
      box.lid = nb < 4 ? 0.22 * ramp(nb, 0, 0.4) : 0.22;
      box.glow = 0.7 * ramp(nb, 0, 0.5);
      box.look = {x: 0, y: -0.5};
      sec.lines[0].words.forEach((w, i) => front.push(<SoundBurst key={i} x={960 + (i - 1) * 260} y={430 - (i % 2) * 40} t={f - w.beat * FPB} text={L!} color={LETTER_COLORS[L!]} />));
      cam = nb < 4 ? {x: 960, y: 600, zoom: 1.85} : camKeys(f, [{f: 4 * FPB, cam: {x: 960, y: 600, zoom: 1.85}}, {f: 4.6 * FPB, cam: {x: 960, y: 580, zoom: 1.08}, ease: Easing.out(Easing.cubic)}]);
      if (nb >= 3.8) {
        const k = pop(nb, 3.8);
        front.push(
          <g key="cloud" transform={`translate(960 300) scale(${k}) translate(-960 -300)`}>
            <ThoughtCloud x={960} y={300} s={1.15}>
              <Food kind={FOOD_OF[L!]} x={0} y={70} frame={f} s={0.95} silhouette legs={false} rot={Math.sin(nb * Math.PI) * 6} />
              <text x={110} y={-60} fontFamily={FONT} fontWeight={700} fontSize={90} fill={INK}>?</text>
            </ThoughtCloud>
          </g>,
        );
        const n = nb < 6 ? 2 : 1;
        front.push(<Countdown key="cd" x={1460} y={300} n={n} p={(nb - (n === 2 ? 4 : 6)) / 2} />);
      }
      break;
    }
    case 'reveal': {
      out.forEach((Lx) => foods.push(slotFood(Lx)));
      box.lid = ramp(nb, 0, 0.45, Easing.out(Easing.back(1.6)));
      box.glow = 1 - ramp(nb, 1.5, 3.5);
      // food pops out of the box and lands at the presentation spot
      const k = ramp(nb, 0.3, 2, Easing.inOut(Easing.quad));
      const arc = Math.sin(k * Math.PI) * 260;
      const fx = lerp(BOX.x, PRESENT.x, k);
      const fy = lerp(BOX.y - 150, PRESENT.y, k) - arc;
      const fs = lerp(0.5, PRESENT.s, ramp(nb, 0.3, 1.5));
      const land = nb >= 2;
      const b2 = beatBounce(nb, land ? 1 : 0);
      const pres = <Food key="pres" kind={FOOD_OF[L!]} x={fx} y={fy + (land ? b2.dy : 0)} frame={f} s={fs} sing={land ? sing : 0} squash={land ? b2.squash : 1} arms={nb < 2 ? 'up' : nb < 8 ? 'wave' : 'dance'} step={nb} rot={land ? Math.sin(nb * Math.PI * 0.5) * 5 : 0} />;
      front.push(pres);
      if (nb >= 1.8 && nb < 3.5) front.push(<Sparkles key="sp" x={PRESENT.x} y={PRESENT.y - 200} t={f - 1.8 * FPB} r={200} />);
      // tiles: Big and little letter; they pulse when that word is sung
      const ws = sec.lines[0].words;
      const pulse = (b: number) => 1 + 0.18 * Math.max(0, 1 - Math.abs(nb - b) * 2);
      const up = L!.toUpperCase();
      over.push(
        <g key="tiles">
          <Tile ch={up} x={420} y={380} size={190} color={LETTER_COLORS[L!]} pop={pop(nb, 2) * pulse(ws[1]?.beat ?? -9)} rot={-6 + Math.sin(nb) * 2} />
          <Tile ch={L!} x={1500} y={380} size={170} color={LETTER_COLORS[L!]} pop={pop(nb, 3) * pulse(ws[3]?.beat ?? -9)} rot={6 + Math.sin(nb + 1) * 2} />
        </g>,
      );
      // camera: settle wide → push on the food → back out for the wiggles
      cam = camKeys(f, [
        {f: 0, cam: {x: 960, y: 620, zoom: 1.4}},
        {f: 2 * FPB, cam: {x: 960, y: 640, zoom: 1.1}},
        {f: 8 * FPB, cam: {x: 960, y: 640, zoom: 1.12}},
        {f: 15 * FPB, cam: {x: 960, y: 760, zoom: 1.55}},
        {f: 16 * FPB + 6, cam: {x: 960, y: 640, zoom: 1.15}},
        {f: 32 * FPB, cam: {x: 960, y: 660, zoom: 1.3}},
      ]);
      // during the "a, a, apple" line show the letter bursting out of the box
      sec.lines[2].words.filter((w) => w.wiggle).forEach((w, i) => front.push(<SoundBurst key={`sb${i}`} x={i ? 1240 : 680} y={640} t={f - w.beat * FPB} text={L!} color={LETTER_COLORS[L!]} />));
      break;
    }
    case 'tag': {
      out.forEach((Lx) => foods.push(slotFood(Lx)));
      const k = ramp(nb, 0, 2, Easing.inOut(Easing.quad));
      const arc = Math.sin(k * Math.PI) * 220;
      foods.push(<Food key="hop" kind={FOOD_OF[L!]} x={lerp(PRESENT.x, SLOT[L!], k)} y={lerp(PRESENT.y, SLOT_Y, k) - arc} frame={f} s={lerp(PRESENT.s, FS, k)} arms={k < 1 ? 'up' : 'wave'} sing={sing} />);
      box.lid = 1 - ramp(nb, 3, 4, Easing.in(Easing.back(1.4)));
      box.glow = 0;
      if (nb >= 4 && nb < 6.5) wig = Math.max(wig, 0.6);
      over.push(
        <g key="tiles" opacity={1 - ramp(nb, 0.5, 1.5)}>
          <Tile ch={L!.toUpperCase()} x={420} y={380 - nb * 80} size={190} color={LETTER_COLORS[L!]} pop={1 - ramp(nb, 0.5, 1.5)} />
          <Tile ch={L!} x={1500} y={380 - nb * 80} size={170} color={LETTER_COLORS[L!]} pop={1 - ramp(nb, 0.5, 1.5)} />
        </g>,
      );
      cam = camKeys(f, [{f: 0, cam: {x: 960, y: 640, zoom: 1.3}}, {f: 2.5 * FPB, cam: {x: 960, y: 600, zoom: 1.0}}]);
      break;
    }
    case 'dance': {
      dim = 0.32;
      box.lid = 0.35 * Math.abs(Math.sin(nb * Math.PI));
      box.mouth = sing;
      wig = Math.max(wig, 0.25);
      LETTERS.forEach((Lx, i) => {
        const ph = (nb / 16) * Math.PI * 2 - i * 0.62;
        const x = 960 + 600 * Math.sin(ph);
        const hopY = -Math.abs(Math.sin(nb * Math.PI)) * 46;
        const in0 = ramp(nb, 0, 1.5);
        foods.push(<Food key={Lx} kind={FOOD_OF[Lx]} x={lerp(SLOT[Lx], x, in0)} y={SLOT_Y + hopY * in0 + Math.cos(ph) * 20} s={FS} frame={f} sing={sing} arms="dance" step={nb} rot={Math.sin(nb * Math.PI) * 10} look={Math.cos(ph) > 0 ? 1 : -1} />);
      });
      front.push(<DiscoLights key="dl" frame={f} beat={nb} />);
      const pulse = Math.max(0, Math.cos((nb % 1) * Math.PI * 2)) * (nb % 1 < 0.25 ? 1 : 0);
      cam = {x: 960, y: 640, zoom: 1.05 + 0.04 * pulse, rot: Math.sin((nb * Math.PI) / 4) * 3};
      break;
    }
    case 'roundIntro': {
      LETTERS.forEach((Lx, i) => {
        const ph = (32 / 16) * Math.PI * 2 - i * 0.62;
        const k = ramp(nb, 0, 3);
        const b2 = beatBounce(nb + i * 0.12, 0.8);
        foods.push(<Food key={Lx} kind={FOOD_OF[Lx]} x={lerp(960 + 600 * Math.sin(ph), SLOT[Lx], k)} y={SLOT_Y + b2.dy * 0.6} s={FS} frame={f} sing={sing} arms={k < 1 ? 'dance' : 'down'} step={nb} />);
      });
      box.wink = nb > 8 && nb < 10;
      cam = camKeys(f, [{f: 0, cam: {x: 960, y: 620, zoom: 1.0}}, {f: 16 * FPB, cam: {x: 960, y: 660, zoom: 1.18}}]);
      break;
    }
    case 'round': {
      const order = ['d', 'a', 'e', 'b', 'c'];
      const k = Math.min(4, Math.floor(nb / 8));
      const q = nb - k * 8;
      const Lr = order[k];
      box.lid = q < 6 ? 0.22 * ramp(q, 0, 0.4) : 0.22 * (1 - ramp(q, 6, 6.6));
      box.glow = q < 6 ? 0.6 * ramp(q, 0, 0.4) : 0;
      if (q >= 6 && q < 7.4) wig = Math.max(wig, 0.8);
      LETTERS.forEach((Lx) => {
        const isIt = Lx === Lr && q >= 6;
        const jump = isIt ? Math.sin(ramp(q, 6, 7.2, Easing.linear) * Math.PI) * 170 : 0;
        const b2 = beatBounce(nb + LETTERS.indexOf(Lx) * 0.12, 0.6);
        foods.push(<Food key={Lx} kind={FOOD_OF[Lx]} x={SLOT[Lx]} y={SLOT_Y + b2.dy * 0.5 - jump} frame={f} s={FS * (isIt ? 1 + 0.15 * ramp(q, 6, 6.5) : 1)} arms={isIt ? 'up' : 'down'} sing={isIt && q < 7.5 ? 0.8 : 0} look={q < 6 ? (960 - SLOT[Lx]) / 600 : (SLOT[Lr] - SLOT[Lx]) / 600} />);
        if (q >= 2 && q < 6) front.push(<QBob key={`q${Lx}`} x={SLOT[Lx]} y={SLOT_Y - 200} nb={nb} i={LETTERS.indexOf(Lx)} />);
      });
      sec.lines[k * 2].words.forEach((w, i) => front.push(<SoundBurst key={`sb${i}`} x={960 + (i ? 230 : -230)} y={420} t={f - w.beat * FPB} text={Lr} color={LETTER_COLORS[Lr]} />));
      if (q >= 2 && q < 6) {
        const n = q < 4 ? 2 : 1;
        front.push(<Countdown key="cd" x={960} y={290} n={n} p={(q - (n === 2 ? 2 : 4)) / 2} />);
      }
      if (q >= 6) {
        front.push(<Sparkles key="sp" x={SLOT[Lr]} y={SLOT_Y - 200} t={f - (k * 8 + 6) * FPB} r={160} />);
        front.push(
          <g key="tl">
            <Tile ch={Lr.toUpperCase()} x={SLOT[Lr] - 62} y={SLOT_Y - 420} size={110} color={LETTER_COLORS[Lr]} pop={pop(q, 6.1)} rot={-6} />
            <Tile ch={Lr} x={SLOT[Lr] + 62} y={SLOT_Y - 420} size={100} color={LETTER_COLORS[Lr]} pop={pop(q, 6.3)} rot={6} />
            <Check x={SLOT[Lr] + 130} y={SLOT_Y - 200} k={pop(q, 6.5)} />
          </g>,
        );
      }
      const base: Cam = {x: 960, y: 640, zoom: 1.05};
      const focus: Cam = {x: Math.max(700, Math.min(1220, SLOT[Lr])), y: 760, zoom: 1.5};
      cam = q < 6 ? base : camKeys(f, [{f: (k * 8 + 6) * FPB, cam: base}, {f: (k * 8 + 6.4) * FPB, cam: focus, ease: Easing.out(Easing.cubic)}]);
      break;
    }
    case 'outro': {
      fingerTaps = sec.lines[0].words.slice(0, 2).map((w) => w.beat);
      showFinger = nb < 3;
      const jumps = sec.lines[1].words.slice(0, 5).map((w) => w.beat);
      box.lid = nb < 7.5 ? 0 : nb < 15 ? ramp(nb, 7.5, 8, Easing.out(Easing.back(1.5))) : 1 - ramp(nb, 15, 15.5);
      box.glow = nb > 7.5 && nb < 15 ? 0.6 : 0;
      LETTERS.forEach((Lx, i) => {
        const j = jumps[i] ?? 99;
        const k = ramp(nb, j, j + 0.9, Easing.inOut(Easing.quad));
        if (k >= 1) return;
        const b2 = beatBounce(nb + i * 0.12, 0.6);
        foods.push(<Food key={Lx} kind={FOOD_OF[Lx]} x={lerp(SLOT[Lx], BOX.x, k)} y={lerp(SLOT_Y + b2.dy * 0.5, BOX.y - 230, k) - Math.sin(k * Math.PI) * 260} s={lerp(FS, 0.55, k)} frame={f} sing={sing} arms={k > 0 ? 'up' : 'down'} />);
      });
      wig = Math.max(wig, wiggleAt(sec, nb, [...fingerTaps, 15.2]) * 0.7);
      if (nb >= 16) {
        box.wink = nb < 18.5;
        const hk = Math.max(0, nb - 18);
        const i = Math.floor(hk);
        const p = hk - i;
        box.x = 960 + hk * 230;
        box.y = BOX.y - (nb >= 18 ? Math.sin(p * Math.PI) * 80 : 0);
        box.look = {x: 1, y: 0};
      }
      cam = camKeys(f, [{f: 0, cam: {x: 960, y: 620, zoom: 1.1}}, {f: 8 * FPB, cam: {x: 960, y: 640, zoom: 1.05}}, {f: 16 * FPB, cam: {x: 960, y: 600, zoom: 1.0}}]);
      boxVisible = box.x < 2600;
      break;
    }
  }

  // finger tapping on the lid
  let fingerEl: React.ReactNode = null;
  if (showFinger && fingerTaps.length) {
    const lift = Math.min(...fingerTaps.map((b) => (nb >= b && nb < b + 0.12 ? 0 : 90 * Math.min(1, Math.abs(nb - b) * 3.2))));
    const enter = ramp(nb, -0.5, 0, Easing.out(Easing.cubic)) * (1 - ramp(nb, 2, 2.9));
    const tipX = box.x + 60;
    const tipY = box.y - 254 - lift;
    fingerEl = <g transform={`translate(${(1 - enter) * 500} ${-(1 - enter) * 600})`}><Finger x={tipX} y={tipY} /></g>;
  }
  const boxEl = boxVisible ? <Lunchbox x={box.x} y={box.y} frame={f} lid={box.lid} glow={box.glow} wiggle={wig} squash={box.squash} look={box.look} mouth={box.mouth} wink={box.wink} rot={box.rot} /> : null;
  return (
    <Stage
      cam={cam}
      bubbles={false}
      set={<Lunchroom frame={f} dim={dim} />}
      overlay={
        <>
          {t === 'intro' && <TitleOverlay nb={nb} />}
          {t === 'outro' && <EndCard nb={nb} />}
          <LyricStrip sec={sec} nb={nb} />
        </>
      }
    >
      {boxEl}
      {foods}
      {over}
      {front}
      {fingerEl}
      {wig > 0.5 && <WiggleLines x={box.x} y={box.y - 120} k={wig} frame={f} />}
    </Stage>
  );
};

const QMarks: React.FC<{nb: number}> = ({nb}) => (
  <g>
    {[-1, 0, 1].map((i) => {
      const k = pop(nb, Math.abs(i) * 0.3);
      return (
        <text key={i} x={960 + i * 190} y={470 - Math.abs(Math.sin((nb + i) * Math.PI)) * 20 - (i === 0 ? 50 : 0)} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill={['#e86a8f', '#ffd23f', '#4f9dde'][i + 1]} stroke={INK} strokeWidth={8} paintOrder="stroke" transform={`scale(${k})`} transform-origin={`${960 + i * 190} 430`}>
          ?
        </text>
      );
    })}
  </g>
);

const QBob: React.FC<{x: number; y: number; nb: number; i: number}> = ({x, y, nb, i}) => (
  <text x={x} y={y - Math.abs(Math.sin((nb + i * 0.3) * Math.PI)) * 16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke">
    ?
  </text>
);

const Check: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) =>
  k <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={44} fill="#5fd36a" stroke={INK} strokeWidth={6} />
      <path d="M -20 0 L -5 16 L 22 -16" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );

const WiggleLines: React.FC<{x: number; y: number; k: number; frame: number}> = ({x, y, k, frame}) => (
  <g stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={Math.min(1, (k - 0.5) * 3)}>
    {[-1, 1].map((sd) =>
      [0, 1, 2].map((i) => {
        const yy = y - 40 + i * 40 + Math.sin(frame + i) * 3;
        return <path key={`${sd}${i}`} d={`M ${x + sd * 185} ${yy} q ${sd * 14} -10 ${sd * 28} 0`} fill="none" />;
      }),
    )}
  </g>
);


