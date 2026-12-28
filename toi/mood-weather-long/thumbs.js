// node thumbs.js : draws the 3 thumbnails into thumbnails/ (1920x1080 PNG + small check sheet out/thumbs.jpg)
const A = require('./art.js'), fs = require('fs'), path = require('path'), { W, H, INK, K, O, rr, EX, cloud, bolt, rain, fig, rays, sunF, hands, toaster, bigDuck, drop } = A;
for (const f of ['/root/.cache/inkorama/node_modules/@fontsource/poppins/files/poppins-latin-900-italic.woff2', path.join(__dirname, 'node_modules/@fontsource/poppins/files/poppins-latin-900-italic.woff2')]) if (fs.existsSync(f)) require('../../.claude/skills/toi-style/node_modules/@napi-rs/canvas').GlobalFonts.registerFromPath(f, 'Thumb');
const big = (c, s, x, y, z, o = {}) => { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `italic 900 ${z}px Thumb, "Fira Sans"`; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 22; c.shadowOffsetY = 12; c.strokeStyle = '#12062e'; c.lineWidth = z * .36; c.strokeText(s, 0, 0); c.shadowColor = 'transparent'; c.strokeStyle = o.edge || '#ff1f1f'; c.lineWidth = z * .24; c.strokeText(s, 0, 0); c.strokeStyle = '#12062e'; c.lineWidth = z * .07; c.strokeText(s, 0, 0); c.fillStyle = o.col || '#fff'; c.fillText(s, 0, 0); c.restore(); };
const bg = (c, a, b, x = 0, w = W) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x, 0, w, H); };
const skyline = (c, y, cols, win, seed = 1) => { for (let i = 0; i < 11; i++) { const w = 190, x = i * 180 - 20, h = 170 + 230 * A.hash(seed + i); rr(c, x, y - h, w, h + 600, 8, cols[i % cols.length], 9); c.fillStyle = win; for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) c.fillRect(x + 26 + a * 52, y - h + 32 + b * 74, 32, 44); } };
const waves = (c, y, col, lt) => { const p = d => { c.beginPath(); c.moveTo(-40, H + 40); for (let x = -40; x <= W + 40; x += 20) c.lineTo(x, y + d + 20 * Math.sin(x / 95 + d)); c.lineTo(W + 40, H + 40); c.closePath(); }; p(0); c.fillStyle = col; c.fill(); O(c, 11); p(75); c.fillStyle = lt; c.globalAlpha *= .4; c.fill(); c.globalAlpha = 1; };
const arrow = (c, x0, y0, cx, cy, x1, y1, w = 34) => { const an = Math.atan2(y1 - cy, x1 - cx), bx = x1 - 70 * Math.cos(an), by = y1 - 70 * Math.sin(an); c.lineCap = c.lineJoin = 'round'; for (const [col, e] of [['#12062e', 24], ['#ffe60a', 0]]) { c.strokeStyle = c.fillStyle = col; c.lineWidth = w + e; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, bx, by); c.stroke(); c.save(); c.translate(x1, y1); c.rotate(an); c.lineWidth = e || 1; c.beginPath(); c.moveTo(0, 0); c.lineTo(-100, -68); c.lineTo(-100, 68); c.closePath(); c.fill(); c.stroke(); c.restore(); } };
const cookie = (c, x, y, r) => { c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, -.15, 5.2); for (const [a, b] of [[.42, -.72], [.36, -.36], [.72, -.3], [.99, -.15]]) c.lineTo(a * r, b * r); c.closePath(); c.fillStyle = '#e39a45'; c.fill(); O(c, r * .1); for (const [a, b, q] of [[-.4, -.4, .15], [.1, .1, .17], [-.45, .35, .15], [.3, .55, .13], [.6, .15, .11], [-.05, -.65, .11]]) { c.beginPath(); c.arc(a * r, b * r, q * r, 0, 7); c.fillStyle = '#5a2a18'; c.fill(); } c.restore(); };
const stream = (c, x, y, x1, y1, w) => { c.lineCap = 'round'; for (const [col, e] of [[INK, 14], ['#8fdcff', 0], ['#e6f9ff', -w * .6]]) { c.strokeStyle = col; c.lineWidth = w + e; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + (x1 - x) * .5, y - 40, x1, y + 60, x1, y1); c.stroke(); } };
const T = {
  'mood-1-happy-angry': c => {
    const half = (L, f) => { c.save(); c.beginPath(); if (L) { c.moveTo(0, 0); c.lineTo(1010, 0); c.lineTo(910, H); c.lineTo(0, H); } else { c.moveTo(1010, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(910, H); } c.closePath(); c.clip(); f(); c.restore(); };
    half(1, () => { bg(c, '#0f8bff', '#8fe4ff'); rays(c, 960, 640, .3, 'rgba(255,255,255,.22)'); skyline(c, 960, ['#ffb45e', '#ff8fb4', '#ffd75e'], '#fff6cf', 3); sunF(c, 290, 310, 170, .2, { face: 1 }); fig(c, 'pip', 960, 1790, 2.2, { exp: { ...EX.smile, mw: .34, mo: .75, mc: 1, open: 1.2 }, blush: 1 }); });
    half(0, () => { bg(c, '#1b0f52', '#6a3fb5'); skyline(c, 960, ['#3a2a7a', '#4b2f86', '#2f2468'], '#ffd75e', 6); rain(c, 1.3, 2.2); bolt(c, 1760, 330, 1800, 830, 7, 30); cloud(c, 1610, 290, 2.3, 'angry', 0); fig(c, 'pip', 960, 1790, 2.2, { exp: { ...EX.angry, mw: .34, mo: .75, mc: -1 } }); });
    c.beginPath(); c.moveTo(1010, -20); c.lineTo(910, H + 20); c.strokeStyle = '#fff'; c.lineWidth = 16; c.stroke();
    big(c, 'HAPPY', 340, 900, 170, { rot: -.05, edge: '#ff8a00' }); big(c, 'MAD', 1530, 890, 190, { rot: -.05 });
  },
  'mood-2-dont-cry': c => {
    bg(c, '#23309a', '#5f8df0'); skyline(c, 800, ['#e87aa4', '#f0a050', '#8a6ae0'], '#ffe98a', 9); rain(c, .7, 2.4);
    fig(c, 'mayor', 1210, 1370, .98, { exp: { ...EX.shock, mo: 1, mw: .2, open: 1.3 }, yaw: -.35, ...hands(-300, -720, 300, -720) });
    waves(c, 850, '#1f63e0', '#7fc4ff'); c.save(); c.translate(1640, 760); c.rotate(-.1); A.duck(c, 0, 0, 2.7); c.restore();
    fig(c, 'pip', 450, 1700, 2.05, { exp: { ...EX.sad, open: 1.25, mc: -1, mo: .7, mw: .26 }, tear: 1, yaw: .1 });
    stream(c, 285, 505, 60, 1000, 46); stream(c, 660, 505, 905, 960, 46);
    big(c, "DON'T CRY!!", 1300, 175, 172, { rot: -.04 });
  },
  'mood-3-one-cookie': c => {
    bg(c, '#4a1d9a', '#ff5a6e'); rays(c, 960, 560, .1, 'rgba(255,230,120,.2)'); rain(c, 2, 1.4);
    bolt(c, 600, 250, 1590, 300, 4, 26); toaster(c, 1735, 330, 1.45, { rot: .5, toast: 60 }); cloud(c, 420, 160, 1.7, 'angry', 0);
    fig(c, 'pip', 420, 1700, 1.72, { exp: { ...EX.angry, mw: .3, mo: 1 }, yaw: .35 });
    fig(c, 'gran', 1350, 1650, 1.72, { exp: { ...EX.neutral, open: 1.3, mc: .35, mw: .1, browIn: .1 }, yaw: -.12, lookX: -.8, blush: 1 });
    for (const [x, y] of [[1210, 640], [1250, 665], [1300, 655], [1385, 660], [1345, 690], [1270, 700]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fillStyle = '#8a4a24'; c.fill(); }
    cookie(c, 890, 640, 165); arrow(c, 830, 70, 960, 180, 905, 440); big(c, 'ONE COOKIE!', 830, 950, 165, { rot: -.03 });
  }
};
const s = K.createCanvas(1920, 1300), q = s.getContext('2d'); let i = 0;
for (const [n, f] of Object.entries(T)) { const cv = K.createCanvas(W, H), c = cv.getContext('2d'); f(c); fs.writeFileSync(`thumbnails/${n}.png`, cv.toBuffer('image/png')); q.drawImage(cv, (i % 2) * 960, (i >> 1) * 540, 960, 540); q.drawImage(cv, 980 + i * 180, 1100, 168, 94); i++; }
fs.writeFileSync('out/thumbs.jpg', s.toBuffer('image/jpeg', 90));
