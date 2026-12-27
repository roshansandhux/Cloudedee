// base.js - the first film's toolbox, fed with this film's timing, plus a short way to write shots
global.LIE_DIR = __dirname; const B = require('../lie-city-long/base.js'), { T, E, PH, W, H, INK, clamp, lerp, ramp, kick, noise, hash, look, L3, city, who, IT, shot, talk, O, rr, text, K } = B;
// 'a05' line start | 'a05:1' second phrase | 'a05+.3' after the line ends | 'a05:1+.4' after a phrase starts
const at = q => { if (typeof q === 'number') return q; const m = /^(\w\d\d)(?::(\d))?(?:\+(-?[\d.]+))?$/.exec(q); if (!m || !(m[1] in T)) throw Error('no time ' + q); if (m[2] !== undefined) { if (PH[m[1]][m[2]] === undefined) throw Error('no phrase ' + q); return PH[m[1]][m[2]] + (+m[3] || 0); } return m[3] === undefined ? T[m[1]] : E[m[1]] + +m[3]; };
const sc = (id, fn, g) => shot(at(id), (c, u, t, D) => { const s = { c, u, t, D, cm: null,
  k: (a, b, e = 'io') => ramp(u, a, b, e), s: q => t - at(q), g: (q, d = .35, e = 'back') => ramp(t, at(q), at(q) + d, e), ex: (x, k) => talk(x, t, k),
  cam(a, b, f = 1, o = {}) { const m = ramp(u, o.t0 || 0, o.d || D, o.e || 'io'), A = Array.isArray(a[0]) ? L3(a[0], a[1], m) : null, Bb = Array.isArray(b[0]) ? L3(b[0], b[1], m) : b, A2 = A || L3(a, Bb, (o.push ?? .035) * u / Math.max(D, 2)), sh = o.sh || 0; return s.cm = look(A2, Bb, Array.isArray(f) ? lerp(f[0], f[1], m) : f, { roll: (Array.isArray(o.r) ? lerp(o.r[0], o.r[1], m) : o.r || 0) + noise(t * .5, 3) * .003, sx: noise(t * .9, 1) * 4 + sh * noise(t * 17, 3), sy: noise(t * .8, 2) * 3 + sh * noise(t * 19, 8) }); },
  p: (w, x, z, h, p, a, L) => who(c, s.cm, t, w, x, z, h, p, a, L), i: (w, x, z, h, p, bias, L) => IT(x, z, () => who(c, s.cm, t, w, x, z, h, p, { shA: .4 }, L), bias), city: (items, o = {}) => city(c, s.cm, t, { items, ...o }) }; fn(s); }, g);
// a paper label that pops up beside somebody who has just grown (or shrunk)
const label = (c, x, y, txt, a, col = '#ffd43b', sz = 58) => { if (a <= .01) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.05); c.font = `700 ${sz}px "Fira Sans"`; const w = c.measureText(txt).width + sz * .9; rr(c, -w / 2, -sz * .75, w, sz * 1.5, sz * .35, col, 7); text(c, txt, 0, 3, sz); c.restore(); };
const gone = (u, a, b) => ramp(u, a, a + .28, 'back') * (1 - ramp(u, b, b + .18));
module.exports = { ...B, at, sc, label, gone };
