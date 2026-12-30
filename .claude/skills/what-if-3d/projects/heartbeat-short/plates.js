// upright cameras (9:16). TALL=1 for every command
const L = require('../sleep-powers/plates.js'), F = require('../grandma-future/plates.js'), cam = (pos, look, lens) => ({ pos, look, lens }), re = (n, ...c) => { const o = { ...L[n], cam: cam(...c) }; delete o.fly; return o; }, D = { look: 1, occlude: true };
const MAN = { ...D, set: 'mansion', exposure: .75, sun: { az: -55, el: 32, power: 6.5, soft: 1.5, color: '#ffd9a0' } }, PIT = { ...D, set: 'pitch', exposure: .72, sun: { az: -60, el: 34, power: 6, soft: 1.5, color: '#ffd9a0' } }, HOS = { ...D, set: 'hospital', sun: { az: -20, el: 30, power: 6, soft: 2, color: '#ffd9a0' }, fill: 60, ambient: 1, box: [{ pos: [2, -2.4, 2.6], to: [0, 1.8, .8], e: 60 }] };
module.exports = {
  vP: re('cPC', [-.35, 2.55, 1.35], [-.7, -1.5, .98], 40), vT: re('cT', [-.1, .1, 1.25], [.5, 3.2, 1.35], 40), vL: re('lvC', [-.35, -2.5, 1.2], [.05, 1.7, .98], 42), vA: re('kW', [.75, -2.9, 1.15], [.4, 1.0, .95], 42),
  vN_n: re('bN_n', [-.5, -1.9, 1.25], [1.15, 1.9, 1.0], 42), vM: re('bK', [-.5, -1.9, 1.25], [1.15, 1.9, 1.0], 42), vC: { ...re('bK', [.1, -1.9, 1.2], [.1, 2.2, 1.2],  40), samples: 1 },
  mC: { ...MAN, cam: cam([-1.4, -4.2, 1.15], [-1.6, 6, 2.7], 40) }, mP: { ...MAN, cam: cam([3.6, -3.0, 2.1], [2.6, 7, 1.1], 38) }, mF: { ...MAN, fly: { cams: [cam([-7, -9, 9], [0, 11, 2.6], 34), cam([-2, -7, 6.5], [.6, 11, 2.8], 34), cam([3.4, -4, 3.6], [1.8, 9, 2.4], 34)], ease: 1, keys: 7 } },
  vF: { ...PIT, cam: cam([.3, -3.6, .85], [0, 6, 1.35], 40) }, vH: { ...HOS, cam: cam([.75, -1.9, 1.45], [.2, 2.0, 1.0], 42) } };
for (const n in module.exports) if (!module.exports[n].samples) module.exports[n].samples = 14;
