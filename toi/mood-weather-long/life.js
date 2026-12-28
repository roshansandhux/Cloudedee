// life.js - makes every character move like a living person. Loaded before the rest: it wraps the engine's figure() for this film only.
// Everything is a pure function of time, so parts can be rendered in any order. LIFE = {t, u (time in the shot), D} is set by story.js.
const path = '../../.claude/skills/toi-style/engine/', Q = require(path + 'character.js'), { clamp, lerp } = require(path + 'core.js'), TM = require('./timings.json'), ENV = require('./env.json'), base = Q.figure;
const h1 = s => { let v = 7; for (const ch of String(s)) v = (v * 31 + ch.charCodeAt(0)) % 9973; return v / 9973; }, rnd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const wob = (t, s) => (Math.sin(t * 1.13 + s * 40) + .6 * Math.sin(t * 1.91 + s * 91) + .35 * Math.sin(t * 2.87 + s * 17)) / 1.95; // slow, never repeats visibly
const sm = v => v * v * (3 - 2 * v), e1 = i => ENV[Math.max(0, i)] || 0;
const env = (t, w = 1.6) => { const f = t * 30; let s = 0, n = 0; for (let i = Math.floor(f - 3); i <= f + 4; i++) { const k = Math.exp(-(((i - f) / w) ** 2)); s += k * e1(i); n += k; } return s / n; };
const SPK = { gran: 'gran', granW: 'gran' }, line = t => TM.lines.find(l => t >= l.start - .12 && t <= l.end + .15);
const spring = u => Math.exp(-6.5 * u) * Math.cos(15 * u); // 1 -> 0 with one soft overshoot
Q.figure = (c, who, P = {}, s) => {
  const L = global.LIFE, C = typeof who === 'string' ? Q.CAST[who] : who; if (!L || P.still || !C) return base(c, who, P, s);
  const { t, u } = L, id = typeof who === 'string' ? who : 'x', a = h1(id), B = Q.BODY[C.body], ln = line(t), talk = ln && (ln.who || ln.speaker) === (SPK[id] || id), on = talk ? sm(clamp((t - ln.start + .12) / .3)) * sm(clamp((ln.end + .15 - t) / .3)) : 0, v = talk ? env(t, 3) * on : 0, moving = P.legL || P.legR, calm = moving ? .4 : 1, sp = u < .9 ? spring(u) : 0;
  const o = { ...P }; o.exp = typeof o.exp === 'string' || !o.exp ? { ...Q.EXP[o.exp || 'neutral'] } : { ...o.exp };
  // body: breathing, weight moving from foot to foot, a soft landing after each cut
  const br = Math.sin(t * 2.3 + a * 6.28), w = wob(t * .8, a);
  o.bob = (P.bob || 0) + (br * 3.5 + 20 * sp) * calm - 9 * v; o.hipX = (P.hipX || 0) + 12 * w * calm; o.lean = (P.lean || 0) + (.02 * w + .024 * wob(t * 1.5, a + .3) * on) * calm; o.sway = (P.sway || 0) + 9 * wob(t * .8 - .35, a) * calm;
  // head: drifts, follows the body a little late, nods and tilts with the voice
  o.yaw = (P.yaw || 0) + .07 * wob(t * .9, a + .5) + .1 * wob(t * 1.9, a + .7) * on; o.pitch = (P.pitch || 0) + .03 * wob(t, a + .2) + .11 * v - .03 * sp; o.tilt = (P.tilt || 0) + .032 * wob(t * .85 - .4, a) + .07 * wob(t * 2.1, a + .9) * on + .035 * sp; o.headY = (P.headY || 0) + 2.2 * Math.sin(t * 2.3 - .6 + a * 6.28) + 5 * sp - 10 * v; o.headX = (P.headX || 0) + 3 * wob(t * .8 - .45, a);
  // eyes: small quick looks; brows lift on loud words
  if (P.lookX === undefined) { const k = t / 1.55 + a * 9, i = Math.floor(k), g = sm(clamp((k - i) / .07)), x = n => rnd(n + a * 50) < .45 ? 0 : (rnd(n * 3 + a * 70) - .5) * 2.6; o.lookX = lerp(x(i - 1), x(i), g) * (1 - on); }
  o.exp.browY = (o.exp.browY || 0) + .055 * v + .01 * wob(t * 1.2, a + .6); if (talk) o.exp.mw = (o.exp.mw || .13) * (1 + .22 * wob(t * 7.5, a) * on);
  // arms: settle into the pose, breathe, and one hand talks. Hands that hold something stay exactly where they are
  const free = !P.armL && !P.armR; if (!P.front && (!P.prop || free)) for (const [k, sd] of [['armL', -1], ['armR', 1]]) {
    const A = P[k], S = [(o.hipX || 0) + sd * B.shW, B.sh + 42], rest = [S[0] + sd * 34, S[1] + B.armU + B.armL - 26]; if (A && (A.pose === 'grip' || A.pose === 'fist' && A.hold)) continue;
    if (A && A.hand) { const m = 1 + .0 - .16 * sp; o[k] = { ...A, hand: [lerp(rest[0], A.hand[0], m) + 5 * wob(t * 1.3, a + sd) + 9 * wob(t * 3.1, a + sd * 2) * on, lerp(rest[1], A.hand[1], m) + 4 * wob(t * 1.1 + 2, a + sd) - 20 * v] }; }
    else if (!A && free && !moving && Math.abs(P.bodyYaw || 0) < .3) { const side = rnd(Math.round((ln ? ln.start : 0) * 7)) < .5 ? -1 : 1, g = talk && side === sd ? on * sm(clamp(.72 + .5 * wob(t * 2.4, a))) : 0, d = [3 * wob(t * 1.2 - .5, a + sd), 3 * wob(t + 1, a + sd)]; o[k] = { hand: [lerp(rest[0], S[0] + sd * 165, g) + d[0], lerp(rest[1], S[1] + 45, g) + d[1] - 45 * v * g], bend: lerp(-sd, sd * .9, sm(clamp(g * 3))), ...(g > .35 ? { pose: 'open' } : {}) }; }
  }
  c.save(); const q = 1 + .005 * br + .016 * sp; c.scale(q, 1 / q); base(c, who, o, s); c.restore();
};
module.exports = { env, wob };
