/* main.js — Trace in the Sand: a picture sinks into the sand and becomes a letter.
   The crab shows the way, the finger makes the groove, and the letter rises up as the picture again.
   Every letter and word is written on the same four lines (paper), which never move. */
import * as THREE from 'three';
import { clamp, lerp } from './art.js';
import { buildBeach, makeDots, makeArrows } from './beach.js';
import { makeCrab, makeStick, STICK } from './crab.js';
import { makePerson } from './people.js';
import { makeRing, makeParticles } from './effects.js';
import { layout, layoutWord, letterSVG, wordSVG, shellSVG, SHAPES, RULES, WORD_WIDE } from './shapes.js';
import { makeLetter } from './letters3d.js';
import { makeObject } from './things.js';
import { makePicture, makeShell, hasPicture, REACH } from './pictures.js';
import { keepFresh, version } from './update.js'; import { homeButton, screenButton } from './hub.js'; import * as W from './who.js';
import { LETTERS, READY, PICTURE, WORDS } from './words.js';
import { ICON } from './icons.js';
import * as A from './audio.js';

/* ---------- saved progress ---------- */
const TEST = location.search === '?test'; /* testing never touches a child's progress */
const load = (k, d) => W.load('sand3d-' + k, d); /* each pupil has their own shells (who.js) */
const save = (k, v) => { if (TEST) return; W.save('sand3d-' + k, v); count(); };
const shells = new Set(), LIST = WORDS.flat(), wordShells = new Set(), groupOf = (w) => WORDS.findIndex(g => g.includes(w));
const count = () => W.prize('traceinthesand', shells.size + wordShells.size, LETTERS.length + LIST.length, 'shells');
function mine() { shells.clear(); wordShells.clear(); [].concat(load('shells', [])).forEach(c => LETTERS.includes(c) && shells.add(c)); [].concat(load('words', [])).forEach(w => LIST.includes(w) && wordShells.add(w)); if (W.now()) count(); }
mine(); W.setup({ sound: (k) => { A.start(); A.fx(k === 'yes' ? 'yes' : 'tap'); }, changed() { mine(); title(); } });
const canPlay = (c) => READY.includes(c) && hasPicture(c);

/* ---------- page ---------- */
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui');
function el(tag, cls = '', html = '', parent = ui) { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (parent) parent.append(e); return e; }
function button(cls, icon, text, parent, fn, name = text) { const b = el('button', cls, (icon ? `<i>${ICON[icon]}</i>` : '') + (text ? `<span>${text}</span>` : ''), parent); b.setAttribute('aria-label', name); b.addEventListener('click', (e) => { A.start(); idle = 0; fn(e, b); }); return b; }
let layer = null;
function newLayer(cls) { if (layer) layer.remove(); layer = el('div', 'layer ' + cls); ui.prepend(layer); return layer; }

/* ---------- three.js ---------- */
const canvas = $('#view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let dpr = Math.min(devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, 0.5, 130), beach = buildBeach(scene), bits = makeParticles(scene), dots = makeDots(scene), arrows = makeArrows(scene), kid = makePerson({}), crab = makeCrab(), stick = makeStick(), ring = makeRing(0xffffff);
/* seen from right above, a child is only hair. So the child and the crab lean back a little and we see the face or the back too */
const LEAN = -0.95, rig = new THREE.Group(); rig.rotation.x = LEAN; rig.add(kid); crab.rotation.x = -0.62;
kid.scale.setScalar(2.05); kid.rotation.order = 'YXZ'; scene.add(rig, crab, stick, ring); crab.scale.setScalar(0.7);

/* ---------- time: everything runs on the game clock, so nothing fires after a scene is left ---------- */
let now = 0, jobs = [], idle = 0;
const after = (sec, fn) => { const j = { end: now + sec, fn }; jobs.push(j); return j; };
const EASE = { io: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) ** 3, line: t => t, pop: t => t < 1 ? 1 - Math.cos(t * 7.5) * Math.exp(-t * 4.6) : 1 };
const tween = (sec, step, done, ease = 'io') => { const j = { start: now, end: now + sec, sec, step, fn: done, ease: EASE[ease] }; jobs.push(j); step(0); return j; };
const drop = (list) => { if (list) jobs = jobs.filter(j => !list.includes(j)); };
function runJobs() { for (const j of jobs.slice()) { if (!jobs.includes(j)) continue; if (j.step) j.step(j.ease(clamp((now - j.start) / j.sec))); if (now >= j.end) { const k = jobs.indexOf(j); if (k >= 0) jobs.splice(k, 1); if (j.fn) j.fn(); } } }

/* ---------- camera: straight down at the sand, close by, with the river at the top ---------- */
let narrow = 0, view = 'title', camNow = null, game = null;
const FOV = 42, TAN = Math.tan(FOV * Math.PI / 360);
/* the handwriting page. It depends only on the screen, never on the letter: same lines, same size, same place for all 26 letters,
   and one page for all words. k = size, base = the writing line, half = half the length of the lines, t = where the camera looks */
function paper(kind = game ? game.kind : 'letter') {
  const word = kind === 'word', w = lerp(12.8, 6.1, narrow), h = lerp(7.8, 9.6, narrow), H = Math.max(h, w / cam.aspect), W = H * cam.aspect, px = innerHeight / H, u = clamp(innerWidth * 0.0275, 9, 20), bar = u * 1.2 + Math.max(46, u * 4.6) + 12;
  const k = word ? Math.min(0.0425, (W - lerp(4.6, 0.7, narrow)) / WORD_WIDE) : lerp(0.0425, 0.0395, narrow), base = word ? lerp(1.28, 100 * k - 1.6, narrow) : lerp(1.28, 2.2, narrow), half = word ? WORD_WIDE * k / 2 + 0.08 : lerp(2.9, Math.min(3.1, W / 2 - 0.12), narrow);
  const cx = word ? lerp(Math.max(0, 3.4 - W / 2 + half), 0, narrow) : 0, t = lerp(0.13, base - 114 * k + (word ? innerHeight * 0.29 : innerHeight / 2 - bar) / px, narrow), end = t + H / 2;
  return { kind, k, u, s: k / 0.0425, base, cx, half, w, h, W, H, t, rules: RULES.map(y => base + (y - 100) * k),
    seat: [lerp(word ? Math.max(2.25 - W / 2, cx - half - 1.55) : -4.1, 1 - W / 2, narrow), lerp(1.9, Math.min(base + (word ? 50 : 60) * k + (word ? 2.6 : 1.7), end - 1.05), narrow)],
    crab: [lerp(cx + half + (word ? 0.55 : 1), W / 2 - 0.62, narrow), lerp(base - 1.9, base + (word ? 50 * k + 1 : 22 * k), narrow)] };
}
const VIEWS = {
  title: () => ({ t: [0, 0, lerp(-0.7, 0.2, narrow)], w: lerp(12.6, 6, narrow), h: lerp(7.8, 9.6, narrow) }),
  play: () => { const p = paper(); return { t: [0, 0, p.t], w: p.w, h: p.h }; },
};
function camGoal() { const v = VIEWS[view](); return { t: new THREE.Vector3(...v.t), dist: Math.max(v.h / 2 / TAN, v.w / 2 / (TAN * cam.aspect)), fov: FOV }; }
function moveCam(dt, snap) {
  const g = camGoal(); if (!camNow || snap) camNow = { t: g.t.clone(), dist: g.dist, fov: g.fov };
  const k = 1 - Math.exp(-dt * 3); camNow.t.lerp(g.t, k); camNow.dist += (g.dist - camNow.dist) * k; camNow.fov += (g.fov - camNow.fov) * k;
  cam.position.copy(camNow.t).setY(camNow.dist); cam.up.set(0, 0, -1); cam.lookAt(camNow.t); cam.updateMatrixWorld();
  if (Math.abs(cam.fov - camNow.fov) > 0.01) { cam.fov = camNow.fov; cam.updateProjectionMatrix(); }
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; narrow = clamp((1.3 - cam.aspect) / 0.6); cam.updateProjectionMatrix(); if (view === 'title') titleScene(); else if (game) turned(); moveCam(0, true); }
const v3 = new THREE.Vector3(), project = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * innerWidth, (1 - v3.y) / 2 * innerHeight]; };

/* ---------- the child: sits by the letter, the stick tip goes where the finger goes ---------- */
const tip = new THREE.Vector3(), tipGoal = new THREE.Vector3(), seat = new THREE.Vector3(), seatGoal = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), DOWN = new THREE.Vector3(0, -1, 0), q1 = new THREE.Quaternion(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3();
let writing = true, turn = 0; /* turn: 0 = busy with the sand, 1 = turned round to look at us */
function moveKid(dt, snap) {
  if (game) seatGoal.set(game.P.seat[0] + (1 - narrow) * 0.4 * clamp((tipGoal.x + 1.5) / 3), 0, game.P.seat[1]);
  tip.lerp(tipGoal, snap ? 1 : 1 - Math.exp(-dt * 24)); seat.lerp(seatGoal, snap ? 1 : 1 - Math.exp(-dt * 4)); turn += ((writing ? 0 : 1) - turn) * (snap ? 1 : 1 - Math.exp(-dt * 7));
  rig.position.set(seat.x, 0.9, seat.z); kid.position.set(0, lerp(-0.62, -0.5, turn), 0); kid.rotation.y = lerp(Math.PI - 0.5, 0.22, turn); kid.rotation.x = lerp(0.3, -0.3, turn); kid.userData.tick(now, dt); rig.updateMatrixWorld(true);
  const arm = kid.userData.arms[0], par = arm.parent; stick.visible = turn < 0.5;
  if (stick.visible) { /* aim the arm, then let the stick run from the tip up through the hand */
    a1.copy(arm.position).applyMatrix4(par.matrixWorld); a2.copy(tip).sub(a1).setY(0).normalize().multiplyScalar(0.76).add(a1); a2.y = Math.max(0.35, a1.y - 0.3); const hand = a2.clone(); par.worldToLocal(a2).sub(arm.position).normalize(); arm.quaternion.setFromUnitVectors(DOWN, a2);
    a1.copy(hand).sub(tip); const far = a1.length(); a1.normalize(); stick.position.copy(tip); stick.quaternion.setFromUnitVectors(UP, a1); stick.scale.set(1, Math.max(0.55, (far + 0.5) / STICK), 1);
    const h = kid.userData.head; h.rotation.x = -0.12; h.rotation.y = clamp((tip.x - seat.x) * -0.12, -0.45, 0.2);
  } else { arm.rotation.y = 0; kid.userData.head.rotation.y *= 0.8; }
}

/* ---------- the crab walks sideways to where it is sent ---------- */
const crabGoal = { x: 0, z: 0, speed: 3 };
function sendCrab(x, z, speed = 4.5) { Object.assign(crabGoal, { x, z, speed }); }
function moveCrab(dt) { const p = crab.position; p.y = 0.3; const dx = crabGoal.x - p.x, dz = crabGoal.z - p.z, d = Math.hypot(dx, dz), s = Math.min(d, crabGoal.speed * dt * Math.min(1, 0.35 + d)); if (d > 0.002) { p.x += dx / d * s; p.z += dz / d * s; } const v = dt ? s / dt : 0; crab.rotation.y += ((v > 0.3 ? clamp(-dz / (d || 1) * Math.sign(dx || 1), -0.6, 0.6) : 0) - crab.rotation.y) * Math.min(1, dt * 8); crab.userData.tick(now, dt, v); }

/* ---------- speech bubble (the child talks) and the pointing hand ---------- */
const bubble = el('div', 'say'), hand = el('div', 'hand', ICON.hand); bubble.setAttribute('role', 'status'); let talking = false, sayEnd = 0;
function say(text, sec = 4) { talking = !!text; sayEnd = now + sec; bubble.classList.toggle('on', talking); if (text) bubble.innerHTML = text; }
let pointAt = null, pointWait = 0; const point = (fn, wait = 3) => { pointAt = fn; pointWait = wait; idle = 0; };
const onEl = (e) => () => { if (!e.isConnected) return null; const r = e.getBoundingClientRect(); return [r.left + r.width * 0.62, r.top + r.height * 0.62]; };
/* top middle and right edge of the child's hair on the screen */
function headTop() { const p = kid.userData.head.getWorldPosition(new THREE.Vector3()), c = project(p.x, p.y + 0.55 * Math.cos(LEAN), p.z + 0.55 * Math.sin(LEAN)), k = innerHeight / 2 / Math.tan(cam.fov * Math.PI / 360) / (camNow.dist - p.y); return [c[0], c[1] - k * 0.82, c[0] + k * 0.85]; }
const clear = (L) => Math.min(L.x0 - 0.5 * game.P.s, L.pic[0] - 0.1, game.phase === 'shell' ? L.cx - 2 : 99); /* left edge of the letter, its picture and the shell */
function overlay() {
  if (talking && now > sayEnd) say(null);
  if (talking) { const a = headTop(), L = game && game.L; bubble.style.maxWidth = L && narrow <= 0.5 ? Math.max(130, project(clear(L), 0, L.cz)[0] - 8) + 'px' : ''; /* two lines rather than over the letter */ const w = bubble.offsetWidth, h = bubble.offsetHeight; let x, y; const bar = layer && $('.bar', layer), top = Math.max(8, layer && $('.corner', layer) ? $('.corner', layer).getBoundingClientRect().bottom + 8 : 8);
    if (narrow > 0.5) { bubble.classList.add('side'); x = Math.min(a[2] + 14, innerWidth - w - 8); y = Math.max(L ? project(L.cx, 0, game.phase === 'shell' ? game.shell.position.z + 1.8 : Math.max(L.z1 + 0.5 * game.P.s, L.pic[3] + 0.1))[1] : 0, a[1] + 4); if (game) { const d = game.dock.getBoundingClientRect(); y = Math.min(y, x + w < game.ear.getBoundingClientRect().left - 6 && game.phase !== 'shell' ? innerHeight - h - 8 : d.top - h - 8); } bubble.style.setProperty('--ty', '50%'); }
    else { bubble.classList.remove('side'); const edge = L ? project(clear(L), 0, L.cz)[0] : innerWidth; x = clamp(a[0] - w / 2, 8, Math.max(8, edge - w)); y = Math.max(top, a[1] - h - 16); if (bar && y < bar.getBoundingClientRect().bottom && x + w > bar.getBoundingClientRect().left) y = bar.getBoundingClientRect().bottom + 6; }
    bubble.style.transform = `translate(${x | 0}px,${y | 0}px)`; bubble.style.setProperty('--tail', clamp((a[0] - x) / w * 100, 14, 86) + '%'); }
  const p = pointAt && idle > pointWait && !(game && game.drag) ? pointAt() : null; hand.classList.toggle('on', !!p); if (p) { const k = Math.abs(Math.sin(now * 3.4)); hand.style.transform = `translate(${p[0] - hand.offsetWidth * 0.4 + k * 7}px,${p[1] - 6 + k * 12}px) rotate(-14deg)`; }
}

/* ---------- pictures for the boards ---------- */
const pics = {}; let shotR = null;
function picture(ch) { /* the 3D picture of a letter (a) or a word (cat), seen the same way as on the sand */
  if (pics[ch]) return pics[ch];
  if (!shotR) { shotR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); shotR.setSize(320, 320, false); shotR.sc = new THREE.Scene(); shotR.sc.add(new THREE.HemisphereLight(0xfff4e6, 0xb09060, 1.9)); const d = new THREE.DirectionalLight(0xfff0d0, 2.2); d.position.set(-5, 9, 1); shotR.sc.add(d); shotR.cam = new THREE.PerspectiveCamera(20, 1, 1, 60); }
  const o = ch.length > 1 ? thing(ch, 3) : makePicture(layout(ch)); shotR.sc.add(o); const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), far = Math.max(s.x, s.z) * 3.1; shotR.cam.up.set(0, 0, -1); shotR.cam.position.set(c.x, c.y + far, c.z); shotR.cam.lookAt(c); shotR.render(shotR.sc, shotR.cam);
  const k = document.createElement('canvas'); k.width = k.height = 320; k.getContext('2d').drawImage(shotR.domElement, 0, 0); shotR.sc.remove(o); o.traverse(m => m.geometry && m.geometry.dispose()); k.url = k.toDataURL(); return pics[ch] = k;
}
const donePics = () => { if (shotR) { shotR.dispose(); shotR.forceContextLoss(); shotR = null; } };
function shellTex(ch) { const c = document.createElement('canvas'), word = ch.length > 1; c.width = 640; c.height = 460; const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round';
  const at = word ? layoutWord(ch, 320, 372, 1.5).letters.map(l => [l.ch, l.at(0, 0)]) : [[ch, [36, 34]]], z = word ? 1.5 : 2.6; if (word) x.drawImage(picture(ch), 200, 0, 240, 240);
  for (const [col, w] of [['#fff6dc', 24], ['#3a2413', 14]]) for (const [l, [px, py]] of at) { x.save(); x.translate(px, py); x.scale(z, z); x.strokeStyle = word && w === 14 && 'aeiou'.includes(l) ? '#c2351f' : col; x.lineWidth = w; for (const d of SHAPES[l]) x.stroke(new Path2D(d)); x.restore(); }
  if (!word) x.drawImage(picture(ch), 290, 60, 330, 330); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

/* ---------- shared ---------- */
function soundButton(parent) { button('btn round small', A.isMuted() ? 'off' : 'on', '', parent, (e, b) => { A.mute(!A.isMuted()); $('i', b).innerHTML = ICON[A.isMuted() ? 'off' : 'on']; }, 'Sound'); }
function toss(o) { if (!o) return; scene.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
function clean() { jobs = []; A.hush(); say(null); point(null); ring.visible = false; dots.set([]); arrows.set([]); if (game) { toss(game.pic); toss(game.shell); toss(game.big); game = null; } beach.rules(null); beach.clear(); beach.U.uWet.value = -20; writing = true; kid.userData.look('smile'); kid.userData.pose('sit'); }
const corner = (L, back) => { button('btn round small', 'home', '', el('div', 'corner l', '', L), back, 'Home'); return el('div', 'corner r', '', L); };

/* ---------- title: the child has just written a letter ---------- */
let titleL = null, lookForNew = () => {};
function titleScene() { const x = lerp(-3.95, 0.75, narrow), z = lerp(-0.75, 1.0, narrow); titleL = layout('a', x, z + 0.85, 0.034); beach.page(x, z); beach.dig(titleL.strokes, lerp(0.45, 0.65, narrow)); const [ex, ez] = titleL.strokes.at(-1).at(-1); tipGoal.set(ex, 0.05, ez); seatGoal.set(titleL.x0 - lerp(0.75, 0.9, narrow), 0, titleL.z1 + lerp(0.2, 0.9, narrow)); crab.position.set(lerp(4.2, 6, narrow), 0, 2) /* on a tall screen only the crab on the logo is seen */; sendCrab(crab.position.x, crab.position.z); }
function title() {
  clean(); view = 'title'; titleScene(); moveKid(0, true); moveCam(0, true);
  const L = newLayer('title'); el('div', 'logo', '<h1><img src="logo.png" alt="Trace in the Sand" draggable="false"></h1>', L);
  homeButton((tap) => { if (L.isConnected) button('btn round small', 'home', '', el('div', 'corner l', '', L), () => { A.fx('tap'); tap(); }, 'All games'); });
  const menu = el('div', 'menu', '', L), two = el('div', 'two', '', menu), b1 = button('btn go', '', 'Letters', two, () => { A.fx('yes'); W.need(pick); }), b2 = button('btn go', '', 'Words', two, () => { A.fx('yes'); W.need(pickWord); }), go = LETTERS.every(c => shells.has(c)) ? b2 : b1; (go === b1 ? b2 : b1).classList.add('calm'); button('btn', 'ear', 'Letter sounds', menu, practice);
  W.chip(L); const c = el('div', 'corner r', '', L); soundButton(c); screenButton((tap) => button('btn round small', 'full', '', c, tap, 'Full screen'));
  el('div', 'ver', 'v' + version, L); point(onEl(go), 2.5); lookForNew();
}

/* ---------- letter sounds ---------- */
function practice() {
  clean(); view = 'title'; titleScene(); const L = newLayer('board'); el('h2', '', 'Tap a letter. Listen!', L); const grid = el('div', 'letters', '', L); let turnNo = 0;
  const first = LETTERS.map(ch => { const b = button(`letter ${'aeiou'.includes(ch) ? 'v' : ''}`, null, '', grid, () => { const mine = ++turnNo; A.start().then(() => { if (mine !== turnNo || !b.isConnected) return; for (const x of grid.children) x.classList.remove('lit'); b.classList.add('lit', 'heard'); after(Math.max(0.45, A.sound(ch)), () => { if (mine === turnNo) b.classList.remove('lit'); }); }); point(null); }, 'letter ' + ch); b.innerHTML = letterSVG(ch, 'aeiou'.includes(ch) ? '#c2351f' : '#3a2413'); return b; })[0];
  soundButton(corner(L, title)); point(onEl(first), 2);
}

/* ---------- my shells: pick a letter, or look at what the river gave ---------- */
/* the letter on a shell, in the Readable font, in the shell's own 100 x 100 space: alone in the middle, or on the left with its picture on the right.
   Placed by its ink, so every letter sits in the middle of its half; one writing line for all. */
const inkOf = document.createElement('canvas').getContext('2d');
function shellLetter(ch, got, col) {
  const size = got ? 'mw'.includes(ch) ? 35 : 41 : 54 /* m and w are wide */, mid = got ? 30.5 : 50; inkOf.font = '700 100px Readable'; const m = inkOf.measureText(ch), x = mid - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 200 * size;
  return `<svg class="shape" viewBox="-1 -1 102 101" aria-hidden="true"><text x="${x.toFixed(2)}" y="${got ? 58 : 62}" font-family="Readable" font-weight="700" font-size="${size}" fill="${col}">${ch}</text></svg>`;
}
function pick() {
  clean(); view = 'title'; titleScene(); const L = newLayer('board pick'); el('h2', '', 'Pick a letter', L); const grid = el('div', 'letters shells', '', L), next = LETTERS.find(c => canPlay(c) && !shells.has(c)) || LETTERS.find(canPlay), mine = []; let target;
  for (const ch of LETTERS) { const got = shells.has(ch), ok = canPlay(ch), b = button(`letter shell ${got ? 'got' : ''} ${ch === next ? 'now' : ''}`, null, '', grid, () => { A.fx('tap'); start(ch); }, 'letter ' + ch); b.innerHTML = shellSVG(ch.charCodeAt(0) - 97, !ok) + shellLetter(ch, got, ok ? '#3a2413' : '#6d614d') + (got ? '<img alt="">' : ''); b.disabled = !ok; if (ch === next) target = b; if (got) mine.push([ch, $('img', b)]); }
  /* draw the little pictures one by one, so the board opens at once on a slow phone */
  mine.forEach(([ch, img], i) => after(pics[ch] ? 0 : 0.05 + i * 0.05, () => { img.src = picture(ch).url; if (i === mine.length - 1) donePics(); })); soundButton(corner(L, title)); point(onEl(target), 2);
}

/* ---------- my words: 25 shells, one colour for each vowel ---------- */
/* the word under its picture, in the Readable font, the vowel in its own colour */
const shellWord = (w) => `<svg class="shape" viewBox="-1 -1 102 101" aria-hidden="true"><text x="50" y="70" text-anchor="middle" font-family="Readable" font-weight="700" font-size="29" fill="#3a2413">${[...w].map(c => 'aeiou'.includes(c) ? `<tspan fill="#c2351f">${c}</tspan>` : c).join('')}</text></svg>`;
function pickWord() {
  clean(); view = 'title'; titleScene(); const L = newLayer('board pick words'); el('h2', '', 'Pick a word', L); const grid = el('div', 'letters shells', '', L), next = LIST.find(w => !wordShells.has(w)) || LIST[0], mine = []; let target;
  for (const w of LIST) { const got = wordShells.has(w), b = button(`letter shell ${got ? 'got' : ''} ${w === next ? 'now' : ''}`, null, '', grid, () => { A.fx('tap'); startWord(w); }, 'word ' + w); b.innerHTML = shellSVG(groupOf(w)) + '<img alt="">' + (got ? shellWord(w) : ''); if (w === next) target = b; mine.push([w, $('img', b)]); }
  mine.forEach(([w, img], i) => after(pics[w] ? 0 : 0.03 + i * 0.04, () => { img.src = picture(w).url; if (i === mine.length - 1) donePics(); })); soundButton(corner(L, title)); point(onEl(target), 2.5);
}

/* ---------- writing on the four lines: the same start for a letter and a word ---------- */
const HELP = ['full', 'dots', 'start'];
const lay = (kind, ch, P) => kind === 'word' ? layoutWord(ch, P.cx, P.base, P.k) : layout(ch, P.cx, P.base, P.k, REACH[ch]);
function open(kind, ch, back) {
  clean(); view = 'play'; const P = paper(kind), L = lay(kind, ch, P); game = { kind, ch, P, L, round: 0, phase: 'intro', si: 0, head: 0, drag: false, miss: 0, help: 'full', dug: [] }; const g = game; measure(g);
  g.pic = kind === 'word' ? thing(ch, Math.min(3.4, P.W * 0.5)) : makePicture(L); if (kind === 'word') g.pic.position.set(L.cx, 0, L.cz); g.pic.visible = false; scene.add(g.pic);
  tipGoal.set(...waitAt(g)); seatGoal.set(P.seat[0], 0, P.seat[1]); crab.position.set(P.crab[0], 0, P.crab[1]); sendCrab(...P.crab); crab.scale.setScalar(kind === 'word' ? lerp(0.62, 0.5, narrow) : 0.7); moveKid(0, true); moveCam(0, true);
  const U = newLayer(kind === 'word' ? 'play for-word' : 'play'); soundButton(corner(U, back)); g.dock = el('div', 'dock', '', U); return [g, U];
}
/* on a tall screen the word's shell lies just under its card */
const shellZ = (g) => { const { base, t, H, u } = g.P; return g.kind === 'word' ? lerp(base - 1.6, t + ((u * 1.2 + innerHeight * 0.145 + 14) / innerHeight - 0.5) * H + 1.85, narrow) : base - 1.6; };
const waitAt = (g) => [lerp(g.P.cx - g.P.half + 0.4, -0.6, narrow), 0.05, g.P.base + 50 * g.P.k + 0.1]; /* where the stick rests */
function measure(g) { const { L, P } = g; g.step = L.strokes.map(s => { let d = 0; for (let i = 1; i < s.length; i++) d += gap(s[i], s[i - 1]); return Math.max(0.012, d / (s.length - 1)); }); g.wide = 0.62 * P.s; beach.page(L.cx, L.cz, Math.max(7.4, P.half * 2 + 0.6)); beach.rules(P.rules, P.cx, P.half); }
/* the phone was turned: the page is laid out again and the pupil goes on from the same place */
function turned() {
  const g = game, P = paper(g.kind), n = g.dug.length; if (JSON.stringify(P) === JSON.stringify(g.P)) return; g.P = P; g.L = lay(g.kind, g.ch, g.P); const guide = beach.U.uGuide.value; measure(g); g.dug = g.L.strokes.slice(0, n); beach.guide(g.L.strokes, g.wide); beach.U.uGuide.value = guide; if (g.dug.length || g.head) beach.dig(g.phase === 'write' ? lines(g) : g.dug, g.wide);
  if (g.kind === 'letter') { const on = g.pic.visible; toss(g.pic); g.pic = makePicture(g.L); g.pic.visible = on; scene.add(g.pic); } else { g.pic.position.set(g.L.cx, 0, g.L.cz); if (g.big) { toss(g.big); g.big = null; } } if (g.shell) g.shell.position.set(g.L.cx, g.shell.position.y, shellZ(g));
  dots.set([]); arrows.set([]); drop(g.demo); g.demo = null; g.drag = false; sendCrab(...g.P.crab); if (g.phase === 'write') { const h = g.head; beginStroke(); g.head = h; if (h) { beach.dig(lines(g), g.wide); if (g.help !== 'start') layDots(h); const p = g.L.strokes[g.si][h]; ring.position.set(p[0], 0.06, p[1]); rest(); sendCrab(...p, 8); } }
}
/* ---------- one letter: write it three times, with less and less help ---------- */
function start(ch) {
  const [g, U] = open('letter', ch, pick); g.word = PICTURE[ch]; g.name = `<b>${ch}</b> &ndash; ${g.word}!`;
  g.bar = el('div', 'bar', HELP.map(() => `<i>${ICON.wave}</i>`).join(''), U); g.ear = button('btn round', 'ear', '', g.dock, () => { if (['write', 'shell'].includes(g.phase)) A.sound(ch); }, 'Hear the sound');
  after(0.5, () => intro());
}
/* ---------- one word: see it, write it letter by letter, then read it ---------- */
/* a word's 3D model lying on the sand, its front turned up to us */
function thing(w, size) { const m = makeObject(w), g = new THREE.Group(), in_ = new THREE.Group(); m.rotation.x = -Math.PI / 2 + 0.32; m.scale.setScalar(size); in_.add(m); const b = new THREE.Box3().setFromObject(in_), c = b.getCenter(new THREE.Vector3()); in_.position.set(-c.x, 0.1 - b.min.y, -c.z); g.add(in_); return g; }
function startWord(w) {
  const [g, U] = open('word', w, pickWord); g.word = w; g.name = `<b>${w}</b>!`; g.seen = wordShells.has(w);
  g.bar = button('bar card', null, '', U, () => { if (['write', 'shell'].includes(g.phase)) A.word(w); }, 'Hear the word'); g.bar.innerHTML = `<img alt="" src="${picture(w).url}">`; donePics(); g.bar.style.visibility = 'hidden';
  g.ear = button('btn round', 'ear', '', g.dock, () => { if (g.phase === 'write') A.sound(w[g.L.owner[g.si]]); else if (g.phase === 'shell') A.word(w); }, 'Hear the sound');
  after(0.5, () => { showPic(g, true, 0.8); A.fx('small'); after(0.75, () => { hopPic(g); const d = A.word(w); say(`${w}!`, d + 1); after(d + 1.1, () => showPic(g, false, 0.45, () => { g.bar.style.visibility = ''; ready(); })); }); });
}
const mid = (g) => [g.L.cx, g.L.cz];
function showPic(g, on, sec, done) { const p = g.pic; p.visible = true; tween(sec, (k) => { p.scale.set(on ? k : lerp(1, 0.97, k), Math.max(0.001, on ? k : 1 - k), on ? k : lerp(1, 0.97, k)); p.position.y = on ? 0 : -0.16 * k; }, () => { p.visible = on; if (done) done(); }, on ? 'pop' : 'io'); }
function hopPic(g) { const act = g.pic.children[0] && g.pic.userData.act; if (act) return tween(1.1, (k) => act(k), null, 'line'); /* the fork and the finger move by themselves */ tween(0.7, (k) => { g.pic.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.5 * (1 - k); g.pic.rotation.y = Math.sin(k * Math.PI * 2) * 0.1; }, null, 'line'); }
/* 1. the picture: hear the sound, then the word. 2. it sinks and leaves the letter */
function intro() {
  const g = game; showPic(g, true, 0.8); A.fx('small'); after(0.75, () => { const d = A.sound(g.ch); after(d + 0.25, () => { hopPic(g); const w = A.word(PICTURE[g.ch]); say(`<b>${g.ch}</b> &ndash; ${PICTURE[g.ch]}!`, w + 0.7); after(w + 0.55, () => { beach.guide(g.L.strokes, g.wide); showPic(g, false, 0.9); tween(0.9, (k) => { beach.U.uGuide.value = k; }, () => ready()); }); }); });
}
function ready() { const g = game; g.phase = 'write'; g.si = 0; g.miss = 0; const word = g.kind === 'word', r = word ? (g.seen ? 2 : 1) : g.round; g.help = HELP[r]; g.dug = []; say(['Follow the crab!', 'Follow the arrows!', 'Now you write it!'][r], 3.5); beginStroke(); }
function layDots(from = 0) { const g = game, P = [], near = (p) => P.find(q => gap(q, p) < 0.27 * g.P.s); g.L.strokes.forEach((s, i) => { if (i !== g.si) return; const every = Math.max(1, Math.round(0.36 * g.P.s / g.step[i])); s.forEach((p, k) => { if ((k % every === 0 || k === s.length - 1) && k >= from) { /* going back over the same line: a second dot waits under the first */ const q = near(p); if (!q) P.push([p[0], p[1], i * 1000 + k]); else if (q !== P.at(-1)) P.push([q[0], q[1], i * 1000 + k]); } }); }); dots.set(P, g.P.s); }
/* arrows for one stroke. A stroke is cut into legs at every sharp turn; each leg starts with an arrow, long legs get more */
function layArrows() {
  const g = game, s = g.L.strokes[g.si], step = g.step[g.si], n = s.length - 1, z = g.P.s, dir = (a, b) => Math.atan2(s[b][1] - s[a][1], s[b][0] - s[a][0]), off = (i) => { const d = dir(i - 2, i) - dir(i, i + 2); return Math.cos(d); }, legs = [0], A = []; if (n < 6) return arrows.set([]);
  for (let i = 3; i < n - 2; i++) if (off(i) < 0.62 && off(i) <= off(i - 1 < 2 ? 2 : i - 1) && off(i) <= off(Math.min(n - 2, i + 1)) && i - legs.at(-1) > 4) legs.push(i);
  legs.forEach((from, leg) => { const to = legs[leg + 1] ?? n, len = (to - from) * step, room = len < 1.2 * z ? [len * 0.55] : Array.from({ length: Math.max(1, Math.round((len / z - 0.5) / 1.75)) }, (_, i) => (0.72 + i * 1.75) * z).filter(d => d < len - 0.3 * z); for (const d of room) { const k = Math.min(n - 1, Math.max(1, Math.round(from + d / step))); A.push({ x: s[k][0], z: s[k][1], a: dir(k - 1, k + 1), k, leg, from, len }); } });
  g.legs = legs; arrows.set(A, Math.min(1, z));
}
/* only the arrows for the next move are shown. Alone (third time) only the first one, before the pupil starts */
function showArrows() { const g = game, soon = g.legs ? 0.5 * g.P.s / g.step[g.si] : 0, leg = g.legs ? g.legs.filter(i => i <= g.head + soon).length - 1 : 0; arrows.show(p => g.phase === 'write' && p.k > g.head + 1 && p.leg === leg && (g.help !== 'start' || (p === arrows.list[0] && g.head === 0))); }
/* the crab goes to the start of the stroke; the first time it walks the whole way to show it */
function beginStroke() {
  const g = game, s = g.L.strokes[g.si]; g.head = 0; g.drag = false; g.tries = 0; g.off = false; if (g.help === 'dots') layDots(); layArrows(); const [x, z] = s[0]; sendCrab(x, z, 7); ring.visible = true; ring.position.set(x, 0.06, z); ring.scale.setScalar(0.62 * Math.max(0.7, g.P.s)); rest(); point(() => project(ring.position.x, 0, ring.position.z), g.round ? 3 : 4.2);
  drop(g.demo); g.demo = null; if (g.help === 'full' && s.length > 4) g.demo = [after(0.75, () => demo())];
}
function demo() { const g = game; if (g.phase !== 'write' || g.drag) return; const s = g.L.strokes[g.si], from = g.head, n = s.length - 1 - from, sec = clamp(n * g.step[g.si] / (3.2 * g.P.s), 0.7, 2.6); idle = 0;
  g.demo = [tween(sec, (k) => { const p = s[Math.round(from + n * k)]; crab.position.x = p[0]; crab.position.z = p[1]; sendCrab(p[0], p[1], 9); crab.userData.st.walk = 1; }, () => { g.demo = [after(0.35, () => { sendCrab(...s[g.head], 8); g.demo = null; })]; }, 'line')]; }
function rest() { const g = game, p = g.L.strokes[g.si][g.head]; tipGoal.set(p[0] - 0.26, 0.12, p[1] + 0.34); }
const lines = (g) => [...g.dug, ...(g.head > 0 || g.touched ? [g.L.strokes[g.si].slice(0, g.head + 1)] : [])];

/* help comes back when a pupil is stuck, and stays until the letter is done */
function helpMore() { const g = game; idle = 0; if (g.phase !== 'write' || g.drag) return; if (g.help === 'start') { g.help = 'dots'; layDots(g.head); say('Look! Follow the arrows.', 3); } else if (g.help === 'dots' && g.tries > 3) { g.help = 'full'; beach.guide(g.L.strokes, g.wide); tween(0.6, (k) => { beach.U.uGuide.value = k; }); say('Follow the crab!', 3); } drop(g.demo); demo(); g.tries = 0; }

/* ---------- the finger ---------- */
const reach = () => { const a = project(game.L.cx, 0, game.L.cz), b = project(game.L.cx + 1, 0, game.L.cz); const s = game.P.s; return Math.max(0.52 * s, Math.min(0.95 * s, 30 / Math.max(1, b[0] - a[0]))); }; /* never smaller than a fingertip */
let finger = null, last2 = null;
function sandAt(e) { m2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(m2, cam); const k = -ray.ray.origin.y / ray.ray.direction.y; return [ray.ray.origin.x + ray.ray.direction.x * k, ray.ray.origin.z + ray.ray.direction.z * k]; }
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function down(p) {
  const g = game; if (!g || g.phase !== 'write') return; const h = g.L.strokes[g.si][g.head]; idle = 0;
  if (gap(p, h) < reach() * 1.35) grab(p); else { crab.userData.hop(); ring.userData.wow = 0.6; miss(); }
}
function grab(p) { const g = game; drop(g.demo); g.demo = null; g.drag = true; g.off = false; g.touched = true; ring.visible = false; last2 = p; if (g.help === 'start') sendCrab(...g.P.crab, 6); trace(p); }
function miss() { const g = game; g.tries++; g.miss++; if (g.tries >= 3 && !g.drag) after(0.3, () => { if (g === game) helpMore(); }); }
function trace(p) {
  const g = game; if (!g || g.phase !== 'write') return; const s = g.L.strokes[g.si], step = g.step[g.si], R = reach();
  if (!g.drag) { /* a pupil who writes in one go may slide straight into the next stroke */ if (finger !== null && !g.off && g.head === 0 && gap(p, s[0]) < 0.5 * g.P.s) grab(p); return; }
  tipGoal.set(p[0], 0.03, p[1]);
  const ahead = Math.max(2, Math.round(0.85 * g.P.s / step)); let best = -1, near = R; for (let i = g.head; i <= Math.min(s.length - 1, g.head + ahead); i++) { const d = gap(p, s[i]) + (i - g.head) * step * 0.12; if (d < near) { near = d; best = i; } }
  if (best < 0) { if (gap(p, s[g.head]) > R * 1.25) { g.drag = false; g.off = true; crab.userData.tap(1.4); sendCrab(...s[g.head], 8); ring.visible = true; ring.position.set(s[g.head][0], 0.06, s[g.head][1]); rest(); miss(); idle = 0; } return; }
  if (best > g.head) { g.head = best; g.fresh = true; if (now > (g.hiss || 0)) { A.fx('sand'); g.hiss = now + 0.13; } dots.hide(k => k < g.si * 1000 + g.head + 3); }
  if (g.help !== 'start') { const c = s[Math.min(s.length - 1, g.head + Math.round(1.05 * g.P.s / step))]; sendCrab(c[0], c[1], 9); }
  if (g.head >= s.length - 1 - Math.round(0.16 * g.P.s / step)) strokeDone();
}
function move(p) { if (!last2 || !game) { last2 = p; return; } const n = Math.min(60, Math.ceil(gap(p, last2) / (0.12 * game.P.s))), a = last2; for (let i = 1; i <= n; i++) trace([lerp(a[0], p[0], i / n), lerp(a[1], p[1], i / n)]); last2 = p; }
function up() { finger = null; last2 = null; const g = game; if (!g || g.phase !== 'write') return; g.off = false; if (g.drag) { g.drag = false; const h = g.L.strokes[g.si][g.head]; ring.visible = true; ring.position.set(h[0], 0.06, h[1]); sendCrab(...h, 8); rest(); idle = 0; } }
function strokeDone() {
  const g = game, s = g.L.strokes[g.si]; g.head = s.length - 1; g.dug.push(s); dots.hide(k => k < (g.si + 1) * 1000); beach.dig(g.dug, g.wide); g.drag = false; g.touched = false; g.fresh = false;
  bits.stars(s.at(-1)[0], 0.3, s.at(-1)[1], 7); if (g.si + 1 < g.L.strokes.length) { g.si++; const o = g.L.owner; if (o && o[g.si] !== o[g.si - 1]) A.sound(g.ch[o[g.si - 1]]); /* a letter of the word is ready: hear it */ else A.fx('small'); beginStroke(); } else letterDone();
}

/* ---------- the letter rises up as its picture, then the wave comes ---------- */
function letterDone() {
  const g = game, [x, z] = mid(g); g.phase = 'rise'; ring.visible = false; point(null); say(null); dots.set([]); drop(g.demo); sendCrab(...g.P.crab, 7); tipGoal.set(...waitAt(g)); if (g.kind === 'word') return readWord();
  after(0.3, () => { const d = A.sound(g.ch); after(d + 0.15, () => { showPic(g, true, 0.8); bits.stars(x, 0.8, z, 34); const w = A.word(PICTURE[g.ch]); say(`<b>${g.ch}</b> &ndash; ${PICTURE[g.ch]}!`, w + 1.2); writing = false; kid.userData.look('happy'); kid.userData.pose('sitcheer'); crab.userData.hop();
    after(w + 0.1, () => { A.fx('yes'); hopPic(g); g.bar.children[g.round].classList.add('on'); }); after(w + 1.4, () => wash()); }); });
}
/* c - a - t: each letter stands up on its sound, then all three together say the word, and the thing comes alive */
function readWord() {
  const g = game, up = (o, k) => { o.scale.y = Math.max(0.001, k); o.position.y = -0.1; }, hop = (o) => tween(0.42, (k) => { o.position.y = Math.sin(k * Math.PI) * 0.7 - 0.1; }, null, 'line'), all = () => g.big ? g.big.children : [];
  g.big = new THREE.Group(); scene.add(g.big); for (const l of g.L.letters) { const o = makeLetter(l, 'aeiou'.includes(l.ch) ? 0xe0563c : 0xf2c14a); up(o, 0); g.big.add(o); }
  after(Math.max(0.5, A.sound(g.ch.at(-1))) + 0.35, () => { const b = A.blend(g.ch), out = new Set();
    for (const s of b.steps) after(s.at, () => { const o = all()[s.i]; if (!o) return; if (out.has(s.i)) hop(o); else { out.add(s.i); tween(0.4, (k) => up(o, k), null, 'pop'); } crab.userData.hop(); });
    after(b.total + 0.1, () => { all().forEach(hop); const w = A.word(g.ch); say(g.name, w + 3); after(w + 0.45, () => { const o = [...all()]; tween(0.3, (k) => o.forEach(q => up(q, 1 - k)), () => { if (g.big) g.big.visible = false; }); showPic(g, true, 0.8); bits.stars(g.L.cx, 0.8, g.L.cz, 34); A.fx('yes'); writing = false; kid.userData.look('happy'); kid.userData.pose('sitcheer'); after(0.9, () => hopPic(g)); after(2.3, () => wash()); }); }); });
}
function wash() {
  const g = game, S = beach.U.uShore, SHORE = beach.shore, word = g.kind === 'word', end = g.P.base + 50 * g.P.k + 1.5, last = word || g.round === 2; A.fx('wave'); writing = true; kid.userData.look('smile'); kid.userData.pose('sit'); if (last) { g.shell = makeShell(shellTex(g.ch), word ? 'abcde'[groupOf(g.ch)] : g.ch); donePics(); g.shell.visible = false; g.shell.position.set(g.L.cx, -0.9, shellZ(g)); scene.add(g.shell); }
  tween(1.5, (k) => { S.value = lerp(SHORE, end, k); if (Math.random() < 0.35) bits.drops(g.L.cx + (Math.random() - 0.5) * 9, S.value, 4, 0.8); }, () => {
    beach.clear(); g.dug = []; g.head = 0; g.pic.visible = false; beach.U.uWet.value = end + 0.6; if (last) g.shell.visible = true;
    tween(2.1, (k) => { S.value = lerp(end, SHORE, k); if (last) g.shell.position.y = lerp(-0.9, 0, clamp(k * 1.8)); }, () => { if (last) return shell(); g.round++; again(); }); after(2.6, () => tween(3.5, (k) => { beach.U.uWet.value = lerp(end + 0.6, SHORE - 2, k); })); });
  after(1.05, () => { if (g.pic.visible) showPic(g, false, 0.5); crab.userData.hop(); });
}
/* second and third time: straight to the sand */
function again() { const g = game; const d = A.sound(g.ch); g.dug = []; g.head = 0; g.si = 0; g.touched = false; after(Math.min(0.5, d), () => ready()); }

/* ---------- the shell to keep ---------- */
function shell() {
  const g = game; g.phase = 'shell'; const word = g.kind === 'word'; if (word) { wordShells.add(g.ch); save('words', [...wordShells]); } else { shells.add(g.ch); save('shells', [...shells]); } A.fx('win'); bits.stars(g.shell.position.x, 1.2, g.shell.position.z, 50); writing = false; kid.userData.look('happy'); kid.userData.pose('sitcheer'); say('A shell for you!', 4); tween(0.8, (k) => { g.shell.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.7 * (1 - k); }, null, 'line');
  after(1.7, () => { const d = word ? 0 : A.sound(g.ch) + 0.2; after(d, () => A.word(g.word)); });
  after(1.2, () => { g.dock.innerHTML = ''; g.dock.classList.add('end'); button('btn round', 'again', '', g.dock, () => { A.fx('tap'); (word ? startWord : start)(g.ch); }, 'Again'); g.dock.append(g.ear); const b = button('btn go', 'next', '', g.dock, () => { A.fx('tap'); (word ? pickWord : pick)(); }, 'Next'); point(onEl(b), 3); });
}

/* ---------- touch ---------- */
const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
canvas.addEventListener('pointerdown', (e) => { if (finger !== null) return; A.start(); finger = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* a test tap */ } const p = sandAt(e); last2 = p; down(p); });
canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== finger) return; for (const c of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) move(sandAt(c)); });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(n, (e) => { if (e.pointerId === finger) up(); });
addEventListener('blur', () => up()); addEventListener('contextmenu', e => e.preventDefault()); addEventListener('keydown', () => { idle = 0; }); addEventListener('resize', resize);

/* ---------- main loop ---------- */
let last = 0, slow = 0, frames = 0;
function step(dt) {
  now += dt; idle += dt; runJobs(); const g = game;
  if (g && !g.legs) arrows.show(() => false); if (g && g.legs) showArrows(); arrows.tick(now, dt); if (g && g.phase === 'write') { if (g.drag) idle = 0; if (g.fresh) { g.fresh = false; beach.dig(lines(g), g.wide); } if (!g.drag && !g.demo && idle > (g.help === 'start' ? 8 : 9)) helpMore(); }
  moveCrab(dt); moveKid(dt); beach.tick(now); dots.tick(dt); bits.tick(dt); ring.userData.tick(now); if (g && g.shell && g.phase === 'shell') g.shell.rotation.y = 0.06 * Math.sin(now * 1.2); moveCam(dt); overlay();
}
function frame(ms) {
  requestAnimationFrame(frame); if (W.isOpen()) { last = ms; return; } const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); renderer.render(scene, cam);
  /* weak phone: draw fewer pixels, then drop shadows */
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); } else if (beach.sun.castShadow) beach.sun.castShadow = false; } frames = 60; slow = 0; } }
}
document.fonts.load('700 40px Readable').catch(() => {}).then(() => { resize(); title(); step(0.016); renderer.render(scene, cam); requestAnimationFrame(frame); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); });
if (TEST) window.__ft = { step: (s) => { for (let t = 0; t < s; t += 0.03) step(0.03); renderer.render(scene, cam); }, snap: () => { moveCam(0, true); step(0.01); renderer.render(scene, cam); }, info: () => renderer.info.render, get game() { return game; }, get view() { return view; }, A, title, pick, pickWord, practice, start, startWord, shells, wordShells, words: LIST, paper, project, dots, arrows, bubble, scene, cam, crab, kid, picture, get jobs() { return jobs.length; } };
lookForNew = keepFresh(() => !!layer && layer.classList.contains('title') && !W.isOpen());
