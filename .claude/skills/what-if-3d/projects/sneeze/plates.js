// places of the sneeze video. reuse = finished picture of an older film (bash link.sh)
const cam = (pos, look, lens, x) => ({ pos, look, lens, ...x }), fly = (cams, keys = 9, x) => ({ cams: cams.map(c => cam(...c)), ease: 1, keys, ...x }), D = { look: 1, occlude: true };
const old = (film, names) => { const L = require(`../${film}/plates.js`), o = {}; for (const n of names.split(' ')) { if (!L[n]) throw Error('no old plate ' + film + ' ' + n); o[n] = { ...L[n], reuse: film }; } return o; };
const OUT = { az: 148, el: 38, power: 5.5, soft: 1.5, color: '#ffd9a0' }, Y = { ...D, set: 'yardn', exposure: .72, sun: { ...OUT, az: 205, el: 42 }, samples: 14 }, B = { ...Y, opts: { bare: 1 } }, N = { ...Y, opts: { bare: 1, roof0: 1 } };
const LAN = { ...D, set: 'lane', exposure: .74, sun: { ...OUT, az: 215, el: 48 } };
const LK = { ...D, set: 'lake', exposure: .74, sun: { ...OUT, az: 205, el: 40 }, samples: 14 }, DRY = { ...LK, opts: { dry: 1 } }, PL = { ...D, set: 'plain', exposure: .7, sun: { az: 120, el: 20, power: 5, soft: 1.5, color: '#ffc98a' }, samples: 14 }, MO = { ...D, set: 'moon', bare: 1, exposure: .55, sun: { az: 125, el: 26, power: 5.5, soft: .6, color: '#fff2e0' }, sky: ['#181040', '#120b34', '#0c0826'], samples: 14 };
module.exports = { ...old('sleep-powers', 'poW_n bK'), ...old('drawing-real', 'laW laC laB'), 
  fRu: { ...LAN, fly: fly([[[.9, 13, 1.25], [-.2, 60, 1.5], 27], [[-.3, 8, 1.2], [.1, 60, 1.5], 27], [[.7, 2.5, 1.3], [0, 60, 1.5], 27]], 9, { ease: 0 }) },
  // the garden: wide, on the face, low at the tree, low at the house
  yw: { ...Y, cam: cam([-2.4, -5.6, 1.7], [.2, 6, 2.0], 25) }, yc: { ...Y, cam: cam([-1.6, -4.0, 1.25], [2.4, 7, 1.7], 30) }, yt: { ...Y, cam: cam([-.4, -.4, .7], [-1.6, 4.4, 3.0], 24) },
  bw: { ...B, cam: cam([-2.4, -5.6, 1.7], [.2, 6, 2.0], 25) }, bt: { ...B, cam: cam([-.4, -.4, .7], [-1.6, 4.4, 2.8], 24) }, bh: { ...B, cam: cam([1.0, -1.6, 1.0], [2.9, 9, 3.6], 25) },
  nw: { ...N, cam: cam([-2.4, -5.6, 1.7], [.2, 6, 2.0], 25) }, nh: { ...N, cam: cam([1.0, -1.6, 1.0], [2.9, 9, 3.6], 25) }, nb: { ...N, cam: cam([2.2, 4.6, 5.6], [3.2, 10, 5.0], 27) },
  lw: { ...LK, cam: cam([-3.2, -4.2, 2.0], [.6, 10, 1.2], 25) }, lc: { ...LK, cam: cam([1.6, .4, 1.5], [-.6, 9, 1.35], 29) }, dw: { ...DRY, cam: cam([-3.2, -4.2, 2.0], [.6, 10, 1.2], 25) }, du: { ...DRY, cam: cam([1.4, 1.2, .7], [-.4, 12, 3.6], 24) },
  fPl: { ...PL, fly: fly([[[1.6, -3.2, 1.5], [0, 6, 1.2], 27], [[3.5, -7, 6], [0, 7, .8], 25], [[6, -12, 14], [0, 10, 0], 24]], 9) }, pc: { ...PL, cam: cam([-1.4, -4.2, 1.2], [1.0, 8, 1.6], 30) }, pw: { ...PL, cam: cam([1.2, -5.2, .8], [-.4, 10, 2.3], 25) },
  fMo: { ...MO, fly: fly([[[-5.5, -5.5, 3.6], [0, 2, 1.0], 26], [[-2.2, -5.4, 1.7], [0, 2, 1.3], 26], [[1.4, -4.6, 1.1], [0, 2, 1.5], 27]], 8) }, mw: { ...MO, cam: cam([1.4, -5.2, 1.1], [-.2, 8, 2.4], 25) }, mc: { ...MO, cam: cam([-1.2, -3.8, 1.2], [.8, 8, 1.7], 29) }, mg: { ...MO, cam: cam([.2, -2.4, 2.0], [0, 1.0, 0], 30) } };
