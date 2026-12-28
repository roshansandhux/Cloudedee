// node thumbs.js -> thumbnails/*.png (1280x720). One huge face + one crazy event + very short words. Needs the finished plates in out/plates
const fs = require('fs'), C = require('../../engine/canvas.js'), R = require('../../engine/character.js'), W = 1920, H = 1080;
fs.readdirSync(__dirname + '/../../assets/fonts').forEach(f => C.GlobalFonts.registerFromPath(__dirname + '/../../assets/fonts/' + f, 'Sign'));
const TJ = JSON.parse(fs.readFileSync(__dirname + '/timings.json')), { d, s, shape, line, star, A, P, sc, rot, run, INK } = require('./kit.js')({ w: () => 0, R, C });
const layer = () => { const c = C.createCanvas(W, H); return [c, c.getContext('2d')]; };
const put = (c, f, x, y, k, o = {}) => { const [a, g] = layer(); g.translate(x, y); g.rotate(o.r || 0); g.scale(k * (o.flip ? -1 : 1), k); f(g, {}); c.save(); if (o.edge) { const [b, h] = layer(); for (let i = 0; i < 28; i++) h.drawImage(a, Math.cos(i / 28 * 6.283) * o.edge, Math.sin(i / 28 * 6.283) * o.edge); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#fff'; h.fillRect(0, 0, W, H); c.shadowColor = 'rgba(40,8,50,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.drawImage(b, 0, 0); c.shadowColor = 'transparent'; } if (o.blur) c.filter = `blur(${o.blur}px)`; c.drawImage(a, 0, 0); c.restore(); };
const shade = (c, f, x, y, k, o = {}) => { const [a, g] = layer(); g.translate(x, y); g.rotate(o.r || 0); g.scale(k * (o.flip ? -1 : 1) * (o.wide || 1), k); f(g, { flat: o.col || '#3a1140' }); c.save(); c.globalAlpha = o.a || .82; c.globalCompositeOperation = 'multiply'; c.filter = `blur(${o.blur || 5}px)`; c.drawImage(a, 0, 0); c.restore(); };
const man = z => (c, q) => R.draw(c, 'hero', { ...z, ...(q && q.flat ? { flat: q.flat } : {}) }, { x: -.6 });
const nana = z => (c, q) => R.draw(c, 'nana', { ...z, ...(q && q.flat ? { flat: q.flat } : {}) }, { x: -.6 });
const back = async (c, plate, x, y, k, g = 1.12) => { const i = await C.loadImage(`${__dirname}/out/plates/${plate}.png`); c.save(); c.filter = `saturate(1.2) brightness(${g})`; c.drawImage(i, x, y, i.width * k, i.height * k); c.restore(); };
const glow = (c, x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const words = (c, t, x, y, size, col, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.font = `italic 900 ${size}px Sign`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.shadowColor = 'rgba(20,0,30,.55)'; c.shadowBlur = 18; c.shadowOffsetY = 12; c.lineWidth = size * .3; c.strokeStyle = INK; c.strokeText(t, 0, 0); c.shadowColor = 'transparent'; const g = c.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); c.fillStyle = g; c.fillText(t, 0, 0); c.restore(); };
const YEL = ['#fff27a', '#ffc400'], WHI = ['#ffffff', '#ffe9d6'], RED = ['#ff7a5c', '#f0241c'];
const speed = (c, x, y, n, len, gap, a = .85) => { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) line(c, [[x + i * gap, y - (i * 53) % 70], [x + i * gap, y - (i * 53) % 70 - len]], 13, '#fff'); c.restore(); };
const tear = (c, x, y, k) => { c.save(); c.translate(x, y); c.scale(k, k); shape(c, p => { p.moveTo(0, -60); p.bezierCurveTo(46, 4, 40, 46, 0, 46); p.bezierCurveTo(-40, 46, -46, 4, 0, -60); p.closePath(); }, '#7fd6ff', { shade: 10, lw: 9 }); c.restore(); };
const T = {
  // A: the shadow is already jumping away, he has not noticed the pot
  'A-one-second-early': async c => { await back(c, 'homeC', -380, -330, 1.12); glow(c, 560, 420, 900, 'rgba(255,238,170,.5)');
    shade(c, man({ squat: .1, yaw: -.8, lean: -.5, footL: [-150, -60], footR: [70, -10], L: { hand: [-190, -120], h: 'open' }, R: { hand: [150, -150], h: 'open' } }), 520, 1030, 1.42, { blur: 5 });
    speed(c, 1370, 95, 5, 150, 62); put(c, sc(2.9, d.pot(.3)), 1450, 372, 1, { edge: 9 });
    put(c, man({ exp: 'smug', yaw: .1, look: [-1, .1], tilt: -.05, L: A(-84, 104, 'fist', { bend: 1 }), R: A(84, 104, 'fist', { bend: -1 }) }), 1420, 1800, 2.62, { edge: 13 });
    words(c, '1 SEC', 350, 178, 176, YEL, -.05); words(c, 'EARLY!', 938, 149, 176, WHI, -.05); },
  // B: his own shadow walks out with a suitcase
  'B-it-left-me': async c => { await back(c, 'pack', -590, -230, 1.12, 1.18); glow(c, 520, 560, 800, 'rgba(255,226,150,.5)');
    shade(c, (g, q) => { R.draw(g, 'hero', { flat: q.flat, yaw: -1, lean: -.08, footL: [-95, 0], footR: [85, -26], L: { hand: [-90, 150], h: 'fist' }, R: { hand: [170, -120], h: 'open' } }); g.save(); g.fillStyle = g.strokeStyle = q.flat; g.translate(-150, -34); g.beginPath(); g.roundRect(-88, -112, 176, 112, 16); g.fill(); g.lineWidth = 15; g.beginPath(); g.roundRect(-28, -140, 56, 40, 14); g.stroke(); g.restore(); }, 560, 1045, 1.38, { a: .88, blur: 4 });
    put(c, man({ exp: 'worry', yaw: -.15, look: [-1, .25], tilt: .06, talk: .75, L: { hand: [-170, -40], h: 'open' }, R: { hand: [170, 40], h: 'open' } }), 1410, 1930, 3.25, { edge: 13 });
    tear(c, 1165, 790, 1.5); tear(c, 1545, 830, 1.3); words(c, 'BYE!', 480, 165, 250, YEL, -.05); },
  // C: everybody smiles, the shadow has already seen the chicken
  'C-run': async c => { await back(c, 'sqM', -200, -120, 1.05, 1.1); glow(c, 1300, 260, 900, 'rgba(255,246,200,.5)');
    c.save(); c.globalAlpha = .4; c.globalCompositeOperation = 'multiply'; c.filter = 'blur(26px)'; c.fillStyle = '#3a1140'; c.beginPath(); c.ellipse(1330, 1010, 640, 90, 0, 0, 7); c.fill(); c.restore();
    speed(c, 930, 70, 9, 170, 118, .7); put(c, d.chicken(0, 0, 0), 1400, 700, .92, { edge: 11, r: -.12 });
    put(c, nana({ exp: 'happy', yaw: -.1, L: { hand: [-90, 120], h: 'rest' }, R: { hand: [120, 20], h: 'open', item: g => sc(1, d.plate)(g) } }), 1400, 1130, 1.12, { edge: 9 });
    put(c, man({ exp: 'shock', yaw: .15, look: [1, -.9], tilt: -.06, L: { hand: [-170, -60], h: 'open' }, R: { hand: [176, -20], h: 'open' } }), 520, 1960, 2.9, { edge: 13 });
    words(c, 'RUN!', 430, 150, 235, RED, -.05); },
};
(async () => { for (const [n, f] of Object.entries(T)) { if (process.argv[2] && !n.startsWith(process.argv[2])) continue; const [cv, c] = layer(); await f(c); const g = c.createRadialGradient(W / 2, H / 2, 620, W / 2, H / 2, 1180); g.addColorStop(0, 'rgba(50,0,50,0)'); g.addColorStop(1, 'rgba(50,0,50,.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H); const o = C.createCanvas(1280, 720), q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(`${__dirname}/thumbnails/shadow-${n}.png`, o.toBuffer('image/png')); } })();
