/* Draws the logo (#wide) and app icon (#icon) from the game's own 3D crab and apple. See make.sh */
import * as THREE from 'three';
import { makeCrab } from '../../src/crab.js';
import { SHAPES, shellPath, shellRibs } from '../../src/shapes.js';
const icon = location.hash === '#icon', W = icon ? 1024 : 1600, H = icon ? 1024 : 900, INK = '#3a2413';
document.body.style.cssText = `margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden`;
const layer = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0'; d.innerHTML = html; document.body.append(d); return d; };
const defs = `<defs>${[['s', '#ffe9b4', '#e2ae62'], ['w1', '#8fe0d8', '#2b98a8'], ['w2', '#ffffff', '#ffe9b8'], ['r', '#ff9d70', '#cf4a26'], ['st', '#ffe0d0', '#f29a80']].map(([i, a, b]) => `<linearGradient id="${i}" x2="0" y2="1"><stop offset=".1" stop-color="${a}"/><stop offset=".9" stop-color="${b}"/></linearGradient>`).join('')}</defs>`;
const svg = (s) => layer(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 ${icon ? 0 : 34} ${W} ${H}" style="font-family:Baloo;font-weight:800">${defs}${s}</svg>`);
/* every letter comes from the lines the pupils write (never a book-style "a"). [path, left, right] */
const CAPS = { T: ['M18 4H86M52 4V100'], S: ['M74 18C62 0 24 2 24 28C24 52 78 46 78 74C78 104 32 106 20 84'] };
const lines = (ch) => (CAPS[ch] || SHAPES[ch]).join('');
function row(text, x, y, k, gap) { return [...text].map((ch, n) => { if (ch === ' ') { x += 46 * k; return null; } const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', lines(ch)); let a = 1e9, b = -1e9; for (let q = 0, L = p.getTotalLength(); q <= L; q += 2) { const v = p.getPointAtLength(q).x; a = Math.min(a, v); b = Math.max(b, v); } const g = { d: lines(ch), at: `translate(${x - a * k} ${y}) scale(${k})`, n }; x += (b - a) * k + gap; g.end = x - gap; return g; }).filter(Boolean); }
const draw = (L, col, w, dy = 0) => `<g transform="translate(0 ${dy})">${L.map(g => `<path transform="${g.at}" d="${g.d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
function three(draw, camAt, at, fov = 20) { const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;filter:' + [[3, 0], [-3, 0], [0, 3], [0, -3]].map(([x, y]) => `drop-shadow(${x}px ${y}px 0 ${INK})`).join(' '); document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H);
  const s = new THREE.Scene(); s.add(new THREE.HemisphereLight(0xfff6e6, 0xb09a60, 1.9)); const d = new THREE.DirectionalLight(0xfff0d0, 2.4); d.position.set(-4, 7, 5); s.add(d); const k = new THREE.PerspectiveCamera(fov, W / H, 0.1, 80); k.position.set(...camAt); k.lookAt(...at); draw(s); r.render(s, k); }
const crab = (p, r, z) => (s) => { const c = makeCrab(); c.position.set(...p); c.rotation.set(...r); c.scale.setScalar(z); s.add(c); };
{
  if (icon) {
    /* a shell with the letter a, and the crab looking over it */
    three(crab([0, 1.45, 0], [0.5, 0, 0], 2.55), [0, 1.4, 17], [0, 0.55, 0]);
    svg(`<g transform="translate(62 292) scale(9 7.2)" stroke-linejoin="round"><path d="${shellPath}" fill="${INK}" stroke="${INK}" stroke-width="5" transform="translate(0 1.4)"/><path d="${shellPath}" fill="url(#st)"/><path d="${shellRibs}" fill="none" stroke="#d9694d" stroke-width="2" stroke-linecap="round" opacity=".55"/></g><g transform="translate(242 232) scale(5.4)" fill="none" stroke-linecap="round" stroke-linejoin="round">${[['#fffaf0', 27], [INK, 18], ['#c4622d', 10]].map(([c, w]) => SHAPES.a.map(d => `<path d="${d}" stroke="${c}" stroke-width="${w}"/>`).join('')).join('')}</g>`);
  } else {
    const w0 = row('Trace', 0, 0, 3.5, 100), L = row('Trace', 800 - w0.at(-1).end / 2, 176, 3.5, 100), s0 = row('in the Sand', 0, 0, 1.12, 36), S = row('in the Sand', 730 - s0.at(-1).end / 2, 668, 1.12, 36);
    const wave = 'M96 770C220 640 330 604 460 612 640 624 760 652 900 626 1060 596 1170 562 1300 570 1450 580 1540 668 1516 774 1494 862 1390 884 1220 872 920 850 480 884 96 770Z';
    svg(`<path d="${wave}" fill="${INK}" stroke="${INK}" stroke-width="34" stroke-linejoin="round" transform="translate(0 14)"/>${draw(L, INK, 45, 26)}${draw(L, INK, 45)}${draw(L, '#b67a3c', 37, 22)}${draw(L, '#f3cd8b', 37)}${draw(L, '#fff3cf', 20.5, 5)}${draw(L, '#5e3714', 18)}${draw(L, '#a86c30', 13, 7)}
      <path d="${wave}" fill="url(#w1)" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/><path d="M150 748C250 660 340 630 460 638 640 650 770 678 905 652 1060 622 1170 590 1296 596 1420 604 1500 676 1486 762 1472 828 1392 842 1348 806 1312 774 1330 716 1378 716 1410 718 1424 746 1410 766" fill="none" stroke="#fffaf0" stroke-width="22" stroke-linecap="round"/><path d="M300 826q90 16 180 10M1000 836q110 -2 190 4" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linecap="round" opacity=".8"/>
      ${draw(S, INK, 33, 8)}${draw(S, INK, 33)}${draw(S, '#fff6dc', 15.5)}`);
    three(crab([2.55, 1.95, 0], [0.7, -0.12, 0.03], 1.7), [0, 0.4, 18], [0, 0.4, 0]);
  }
  document.title = 'ready';
}
