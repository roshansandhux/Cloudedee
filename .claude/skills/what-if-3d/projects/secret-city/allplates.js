// adds every still place of plates.js to out/plates.json, also those no shot uses yet (so places can be drawn before the shots exist)
const fs = require('fs'), f = __dirname + '/out/plates.json', o = JSON.parse(fs.readFileSync(f)), P = require('./plates.js'); let n = 0;
for (const k in P) if (!o[k] && !P[k].reuse && !P[k].fly) { o[k] = P[k]; n++; } fs.writeFileSync(f, JSON.stringify(o)); console.log(n, 'added');
