// finds the drawing library: this skill's own node_modules, or the one toi-style already installed
const path = require('path'); let c; for (const p of ['@napi-rs/canvas', path.join(__dirname, '../../toi-style/node_modules/@napi-rs/canvas')]) { try { c = require(p); break; } catch (e) {} }
if (!c) { console.error('The drawing library is missing: ask the user, then run  npm install  inside the what-if-3d folder.'); process.exit(1); } module.exports = c;
