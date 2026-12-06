const fs = require('fs');
const path = require('path');
const dir = __dirname;
const C = '#3F5BF6';

// ---- 几何：真 P。竖杆 82..106，碗上半（外 R52 / 内 R30），下半露杆并收针尖 ----
const stem = 'M88 32 L112 32 A40 40 0 0 1 112 112';
const bowlHole = 'M112 48 A24 24 0 0 1 112 96 Z';
const glyphA = `<path fill-rule="evenodd" fill="${C}" d="${stem} L112 158 L100 184 L88 158 Z ${bowlHole}"/><circle cx="100" cy="204" r="11" fill="${C}"/>`;
const glyphB = `<path fill-rule="evenodd" fill="${C}" d="${stem} L112 200 L88 200 Z ${bowlHole}"/><circle cx="124" cy="72" r="10" fill="${C}"/>`;
const glyphC = `<path fill-rule="evenodd" fill="${C}" d="${stem} L112 158 L100 184 L88 158 Z ${bowlHole}"/><circle cx="100" cy="204" r="11" fill="${C}"/><circle cx="124" cy="72" r="9" fill="${C}"/>`;

const svg = (inner, bg) => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">${bg ? `<rect width="240" height="240" fill="${bg}"/>` : ''}${inner}</svg>`;
const tile = (inner, plate, markColor) => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="224" height="224" rx="52" fill="${plate}"/><g transform="translate(120,120) scale(0.74) translate(-120,-120)">${inner.replaceAll(C, markColor)}</g></svg>`;

const A = svg(glyphA), B = svg(glyphB), Cv = svg(glyphC);
const dark = tile(glyphA, '#141A2E', '#FFFFFF');
const mono = svg(glyphA.replaceAll(C, '#111827'));
const tileMain = tile(glyphA, C, '#FFFFFF');

fs.writeFileSync(path.join(dir, 'probe-final-a.svg'), A);
fs.writeFileSync(path.join(dir, 'probe-final-b.svg'), B);
fs.writeFileSync(path.join(dir, 'probe-final-c.svg'), Cv);
fs.writeFileSync(path.join(dir, 'probe-final-dark.svg'), dark);
fs.writeFileSync(path.join(dir, 'probe-final-mono.svg'), mono);
fs.writeFileSync(path.join(dir, 'probe-final-tile.svg'), tileMain);

// ---- 尺寸验证条 ----
const tight = (inner, n) => `<svg viewBox="70 24 100 196" width="${n}" height="${n}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const sizeStrip = [64, 48, 32, 24, 16].map(n =>
  `<div class="sz"><div class="szart">${tight(glyphA, n)}</div><span>${n}px</span></div>`
).join('');

const tpl = fs.readFileSync(path.join(dir, 'template.html'), 'utf8');
const out = tpl
  .replaceAll('{{A}}', A).replace('{{B}}', B).replace('{{C}}', Cv)
  .replace('{{DARK}}', dark).replace('{{MONO}}', mono).replace('{{TILE}}', tileMain)
  .replace('{{SIZES}}', sizeStrip);
fs.writeFileSync(path.join(dir, 'Probe-标识重构-终版.html'), out);
console.log('ok', (out.length / 1024).toFixed(1) + 'KB');
