// "What if your shadow moved one second before you did?" - 10 second style sample. Times come from script.md line ids: 'a01:3' = 4th word of a01.
module.exports = ({ w, R, C }) => {
  const P0 = R.P;
  const J = R.CAST.juno, N = { ...J, top: 'pj', topC: P0.teal, legC: P0.teal }, { walkFront, walkSide, blend, ease, lerp, clamp, shape, line, dot, P } = R;
  const up = (h = [0, 0]) => ({ L: { hand: [-52 + h[0], -262 + h[1]], h: 'open', ang: -.9 }, R: { hand: [52 + h[0], -262 + h[1]], h: 'open', ang: -2.2 }, front: [-1, 1] });
  const rest = [J.tw * 1.12 + 16, J.torso * .8 + 6], mv = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const duck = k => ({ squat: k, lean: .04 * k, sq: .1 * k, headY: 26 * k, L: { hand: mv([-rest[0], rest[1]], [-118, -120], k), h: k > .3 ? 'open' : 'rest' }, R: { hand: mv(rest, [118, -120], k), h: k > .3 ? 'open' : 'rest' } });
  const ball = r => c => { c.save(); c.rotate(r); shape(c, p => p.arc(0, 0, 58, 0, 7), P.coral, { shade: 16, inside: c => { line(c, [[-60, 0], [60, 0]], 9, P.cream); line(c, [[0, -60], [0, 60]], 9, P.cream); } }); c.restore(); };
  const caseBox = (open = 0) => c => { shape(c, p => p.roundRect(-78, 0, 156, 104, 14), P.brick, { shade: 12 }); shape(c, p => p.roundRect(-20, -20, 40, 26, 9), P.walnut, { shade: 0 }); };
  const wave = t => Math.sin(t * 17);
  const SUN1 = { az: 136, el: 10 }, DAWN = { az: -138, el: 17, power: 8, color: '#ffb866' };
  const plates = {
    walk: { set: 'avenue', opts: { clear: [-6, 9] }, sun: { az: -10, el: 23, power: 5.5 }, exposure: .75, samples: 7, live: { from: { pos: [3.1, -4.6, .75], look: [3.6, 6, 1.5], lens: 24 }, to: { pos: [3.35, -4.1, 1.05], look: [3.75, 6, 1.35], lens: 27 }, ease: 0 } },
    wall: { set: 'alley', sun: SUN1, cam: { pos: [.5, -6.7, 1.0], look: [.1, 0, 1.42], lens: 33 } },
    close: { set: 'alley', sun: SUN1, cam: { pos: [-1.3, -4.6, 1.15], look: [.6, 0, 1.45], lens: 36, focus: 2.6, fstop: 1.2 } },
    thumb: { set: 'alley', sun: SUN1, cam: { pos: [1.3, -4.7, .85], look: [-.05, 0, 1.3], lens: 34, focus: 2.9, fstop: 2.2 } },
    dawn: { set: 'bedroom', sun: DAWN, occlude: true, cam: { pos: [-.9, -3.9, 1.75], look: [.35, 2, 1.05], lens: 27 } },
    pack: { set: 'bedroom', sun: DAWN, cam: { pos: [-.3, -1.5, 1.0], look: [-.95, 3, 1.02], lens: 31 } },
    empty: { set: 'bedroom', sun: DAWN, cam: { pos: [.7, -1.6, 2.35], look: [-.75, 1.9, .62], lens: 30 } },
  };
  const SUNP = [[-2.3, 2.98, 0], [.6, 2.98, 0], [.6, 2.98, 2.4], [-2.3, 2.98, 2.4]], WAL = { wallY: 3, a: .62, blur: 1.6, z: 0 };
  const shots = [
    { plate: 'walk', draw(K) { const ph = K.T * 1.9; // hero comes towards us, Nana Bo behind
        K.actor('nana', { x: 2.85, y: 4.3 - K.t * .4 }, { ...walkFront(R.CAST.nana, ph + .3), exp: 'happy', yaw: .3 });
        K.actor('juno', { x: 3.95, y: .5 - K.t * .85, shadow: { a: .55 } }, { ...walkFront(J, ph), exp: blend('calm', 'doubt', K.at('a01:3') / .3), yaw: -.15, look: [-.1, K.k('a01:3', .2) * .9] }); } },
    { plate: 'wall', at: 'a01:4-.06', view: (t, p) => ({ x: .52, y: .52, zoom: 1.1 + .05 * p }), draw(K) { // the shadow waves first, one second later so does he
        const f = k => ({ yaw: .2, R: { hand: mv(rest, [196, -84], k), h: k > .35 ? 'open' : 'rest', bend: 1 } }), a = K.k('a01:4', .22), sw = .07 * wave(K.t) * a, z = f(a); z.R.hand[0] += 30 * wave(K.t) * a; z.tilt = sw;
        K.actor('juno', { x: .85, y: -1.3, shadow: { wallY: 0, a: .6, pose: z } }, { exp: 'calm', yaw: -.4, look: [-.8, -.1], bob: 2 * Math.sin(K.T * 5), tilt: .03 * K.k('a01:6', .25) }); } },
    { plate: 'close', at: 'a01:7-.05', view: (t, p) => ({ x: .5, y: .47, zoom: 1.1 + .09 * ease(p) }), draw(K) { const k = K.k('a01:8', .22), z = { yaw: lerp(-.62, .12, k), tilt: lerp(.05, -.05, k), blink: K.hop('a01:8-.05', .2) }; K.shadow('juno', { x: .72, y: -1.0, wallY: 0, a: .5, blur: 7 }, { yaw: .2, tilt: .05 * wave(K.T), R: { hand: [196 + 26 * wave(K.T), -84], h: 'open', bend: 1 } }); K.actor('juno', { x: .05, y: -2.1, noShadow: true, s: 1 }, { ...z, exp: blend('worry', 'doubt', K.at('a01:9') / .2), look: [lerp(-.9, 0, k), 0], R: { hand: mv(rest, [150, -70], K.k('a01:8', .28)), h: 'open' } }); } },
    { plate: 'wall', at: 'a02-.12', view: (t, p) => ({ x: .5, y: .53, zoom: 1.06 + .04 * p, shake: Math.max(0, 1 - Math.abs(t - (w('a03:1') - w('a02') + .3)) * 9) * .5 }), draw(K) { // shadow ducks on "ducks", hero ducks on "duck", the ball goes over him
        const s = K.k('a02:1-.04', .15), h = K.k('a03:1-.03', .13), h2 = K.k('a03>+.12', .22), sh = s * (1 - h2 * 0), z = { ...duck(sh), yaw: .1 }; z.squat += .09 * K.settle('a02:1+.05') || 0;
        const hp = { ...duck(h), yaw: lerp(.35, .1, h), exp: h > .4 ? 'shock' : blend('calm', 'worry', K.at('a03:0') / .2), look: [lerp(.8, -1, K.k('a03:0-.05', .15)), 0], blink: K.hop('a03:1-.02', .16) };
        const u = (K.T - w('a03:1') + .22) / .62, bx = lerp(-5, 5.2, u), bz = 1.36 + .22 * Math.sin(Math.PI * clamp(u)); if (u > 0 && u < 1) K.shadow((c, q) => { c.fillStyle = q.flat || '#000'; c.beginPath(); c.arc(0, -65, 58, 0, 7); c.fill(); }, { x: bx, y: -1.3, z: bz - .1, wallY: 0, a: .5 });
        K.actor('juno', { x: .85, y: -1.3, shadow: { wallY: 0, a: .6, pose: z } }, hp); if (u > 0 && u < 1) { for (let i = 3; i > 0; i--) { const q = K.pr([bx - i * .3, -1.3, bz]); K.c.globalAlpha = .13 * (4 - i); dot(K.c, q[0], q[1], 34, 34, P.coral); } K.c.globalAlpha = 1; K.actor(ball(K.T * 14), { x: bx, y: -1.3, z: bz, noShadow: true, warm: .1 }); } } },
    { plate: 'thumb', at: 'a04-.13', view: (t, p) => ({ x: .5, y: .47, zoom: 1.12 + .06 * ease(p) }), draw(K) { const th = k => ({ L: { hand: mv([-rest[0], rest[1]], [-168, -34], k), h: k > .4 ? 'thumb' : 'fist', ang: 3.6 } }), k = K.k('a04+.02', .18); // the shadow's thumb is already up
        K.shadow('juno', { x: .75, y: -1.35, wallY: 0, a: .58, blur: 3 }, { ...th(1), yaw: .2 }); K.actor('juno', { x: .72, y: -1.75, noShadow: true }, { ...th(k), exp: blend('calm', 'smug', K.at('a04') / .22), yaw: -.3, tilt: -.05 * k + .05 * K.settle('a04+.1'), look: [lerp(-1, .5, K.k('a04+.1', .15)), 0] }); } },
    { plate: 'dawn', at: 'a05-.12', view: (t, p) => ({ x: lerp(.55, .5, ease(p)), y: .52, zoom: 1.08 + .05 * p }), draw(K) { // asleep, while the shadow gets up without him
        const g = K.k('a05:2', .4); K.shadow('juno', { ...WAL, x: lerp(.75, -.75, g), y: 3, pinned: 1, a: .6 * K.k('a05', .25), clip: SUNP, s: 1.02 }, { ...walkSide(J, K.T * 2.4, -1), squat: .1 * (1 - g) });
        const b = Math.sin(K.T * 3.2); K.actor(N, { x: 1.5, y: 2.12, z: .27, hide: true, noShadow: true, near: -.02 }, { low: 1, exp: 'sleepy', blink: 1, tilt: .12 + .02 * b, bob: 3 * b, talk: .1 }); for (let i = 0; i < 3; i++) { const u = (K.T * .9 + i / 3) % 1, q = K.pr([1.85 + u * .35, 2.1, 1.95 + u * .55]); K.c.save(); K.c.globalAlpha = Math.sin(u * Math.PI); K.c.font = `900 ${40 + u * 40}px Sign`; K.c.lineWidth = 9; K.c.lineJoin = 'round'; K.c.strokeStyle = P.ink; K.c.fillStyle = P.cream; K.c.strokeText('z', q[0], q[1]); K.c.fillText('z', q[0], q[1]); K.c.restore(); } } },
    { plate: 'pack', at: 'a05:3-.05', view: (t, p) => ({ x: .5, y: .5, zoom: 1.08 + .08 * p }), draw(K) { const cs = K.k('a05:6-.06', .16), th = clamp(K.at('a05:4-.1') / .42), sx = lerp(118, 222, th), sy = lerp(-330, -120, th) - 230 * Math.sin(th * Math.PI), shut = K.k('a05:6', .12), hopy = 10 * K.settle('a05:6+.1', 4, 9);
        K.shadow((c, q) => { const F = q.flat || '#000', fl = f => { c.fillStyle = F; f(); }; R.draw(c, 'juno', { flat: F, yaw: 1, footL: [-40, 0], footR: [40, 0], lean: lerp(-.04, .16, th) - .06 * shut, bob: hopy * .3, L: { hand: [lerp(20, 120, th), lerp(-60, 60, th)], bend: 1 }, R: { hand: [lerp(40, 150, th), lerp(-60, 60 + shut * 12, th)], bend: 1 } });
          c.save(); c.translate(225, -118 - hopy); fl(() => { c.beginPath(); c.roundRect(-92, 0, 184, 118, 16); c.fill(); }); c.save(); c.translate(90, 4); c.scale(-1, 1); c.rotate(-lerp(1.95, 0, shut)); c.beginPath(); c.roundRect(0, -26, 180, 30, 10); c.fill(); c.restore(); if (shut > .9) { c.lineWidth = 13; c.strokeStyle = F; c.beginPath(); c.arc(0, -26, 24, Math.PI, 0); c.stroke(); } c.restore();
          if (th > 0 && th < 1) { c.save(); c.translate(sx, sy); c.rotate(th * 4); c.fillStyle = F; c.beginPath(); c.moveTo(-34, -30); c.lineTo(-10, -30); c.lineTo(0, -20); c.lineTo(10, -30); c.lineTo(34, -30); c.lineTo(48, -6); c.lineTo(30, 4); c.lineTo(30, 42); c.lineTo(-30, 42); c.lineTo(-30, 4); c.lineTo(-48, -6); c.closePath(); c.fill(); c.restore(); } }, { ...WAL, x: -1.3, y: 3, pinned: 1, a: .68 }); } },
    { plate: 'dawn', at: 'a06:0-.03', view: (t, p) => ({ x: .5, y: .52, zoom: 1.1 + .03 * p }), draw(K) { const u = K.at('a06:0') / (w('a06:2') - w('a06:0')), z = walkSide(J, K.T * 3.4, -1); z.L.hand = [-40, 118]; const x = lerp(-.55, -2.5, u); // suitcase in hand, it walks out along the wall
        K.shadow((c, q) => { R.draw(c, 'juno', { ...z, flat: q.flat }); c.fillStyle = q.flat; c.save(); c.translate(-92, -150 + z.bob); c.rotate(.08 * Math.sin(K.T * 10)); c.beginPath(); c.roundRect(-62, 0, 124, 88, 12); c.fill(); c.restore(); }, { ...WAL, x, y: 3, pinned: 1, a: .64, clip: [[-2.99, 2.98, 0], [.6, 2.98, 0], [.6, 2.98, 2.6], [-2.99, 2.98, 2.6]] });
        const s = K.k('a06:1-.05', .16); K.actor(N, { x: 1.5, y: 2.12, z: .27 + .05 * s, hide: true, noShadow: true, near: -.02 }, { low: 1, yaw: -.55 * s, exp: s > .3 ? 'shock' : 'sleepy', blink: 1 - s, look: [-1, 0], sq: -.05 * K.settle('a06:1'), L: { hand: mv([-rest[0], rest[1]], [-215, -20], K.k('a06:1', .2)), h: 'open' } }); } },
    { plate: 'empty', at: 'a06:2-.03', view: (t, p) => ({ x: lerp(.5, .5, p), y: .5, zoom: 1.07 + .1 * ease(p) }), draw(K) { const dn = K.k('a06:2+.02', .15), up = K.k('a06:3-.04', .16); // no shadow under his feet any more
        K.actor(N, { x: -.55, y: 1.15, noShadow: true }, { yaw: lerp(-.3, 0, up), exp: blend('worry', 'shock', K.at('a06:3-.04') / .14), look: [0, lerp(1, -.1, up)], tilt: .06 * Math.sin(K.T * 30) * up * .3, sq: lerp(.05 * dn, -.04, up) + .06 * K.settle('a06:3'), L: { hand: mv([-rest[0], rest[1]], [-168, -30], up), h: 'open' }, R: { hand: mv(rest, [168, -30], up), h: 'open' } }); } },
  ];
  const f = (t, fx, g = .5, pan = 0, ...a) => ({ t, fx, g, pan, a });
  const sound = { music_level: .34, fx: [f(0, 'street', .3, 0, 1.4), f(.05, 'birds', .16, -.4, 1.2), ...[0, 1, 2].map(i => f(.26 + i * .526, 'step', .5, i % 2 ? .12 : -.12)),
    f('a01:4', 'whoosh', .45, -.4, .3, 500, 2200), f('a02:1-.04', 'slide', .5, -.4), f('a03:1-.3', 'whoosh', 1.0, -.1, .55, 420, 2700, .55), f('a03:1-.03', 'cloth', .5, .1), f('a03:1+.42', 'thud', .7, .6), f('a04+.12', 'ding', .4, -.2),
    f('a05:0-.1', 'snore', .4, .3), f('a05:2+.1', 'cloth', .3, -.1), f('a05:4', 'whoosh', .4, -.3, .3, 700, 1800), f('a05:5+.05', 'cloth', .45), f('a05:6+.06', 'latch', .85, -.1), ...[0, 1, 2].map(i => f(8.16 + i * .22, 'step', .4, -.4 - i * .15)), f('a06:1', 'gasp', .4, .3), f('a06:3+.03', 'sting', .95, 0, 0)],
    music: [{ t: 0, mood: 'playful', bpm: 114 }, { t: 'a05:0-.12', mood: 'mystery', bpm: 114 }, { t: 'a06:3', mood: 'silence' }] };
  return { duration: 10, plates, shots, sound };
};
