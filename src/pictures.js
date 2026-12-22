/* pictures.js — the 3D picture inside each letter. Every picture is built ON the letter's own strokes (shapes.js),
   so the thing and the letter always have the same shape.  L is the letter's place on the sand (see layout). */
import * as THREE from 'three';
import { PAL, G, Builder, smooth } from './art.js';
import { kit, DRAW, REACH } from './letters3d.js';
export { REACH };
import { rim, RIBS, HINGE, SHELL_COLORS } from './shapes.js';

/* light on the top left, shade on the bottom right, like the late sun */
const sunny = (light, mid, dark, x0, z0, r, a = -0.3, b = 0.42) => { const L = new THREE.Color(light), M = new THREE.Color(mid), D = new THREE.Color(dark), c = new THREE.Color(); return (x, y, z) => { const k = ((x - x0) * 0.65 + (z - z0) * 0.76) / r; return c.copy(L).lerp(M, smooth(a - 0.22, a + 0.22, k)).lerp(D, smooth(b - 0.22, b + 0.22, k)); }; };

/* a round bar lying along one stroke (its number) or along any list of points, with round ends */
export function bar(b, L, line, r, color, { y = r, top = null, paint = null } = {}) {
  const pts = typeof line === 'number' ? L.strokes[line] : line, shut = Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 0.02 && pts.length > 8, path = shut ? pts.slice(0, -1) : pts;
  if (path.length > 2) b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path.filter((_, k) => k % 2 === 0 || k === path.length - 1).map(p => new THREE.Vector3(p[0] - L.cx, y, p[1] - L.cz)), shut), Math.min(90, path.length), r, 14, shut), color, { top, paint });
  if (!shut) for (const p of [path[0], path.at(-1)]) b.add(G.ball(r, 14), color, { p: [p[0] - L.cx, y, p[1] - L.cz], top, paint });
}
/* a leaf that lies flat: point at x,z, growing along angle a (0 = right, + = up the screen) */
function leaf(b, x, y, z, a, len, col = PAL.leaf) {
  const out = []; for (let k = 0; k <= 12; k++) { const t = k / 12; out.push([t * len, Math.sin(t * Math.PI) ** 0.75 * len * 0.27]); } for (let k = 11; k > 0; k--) { const t = k / 12; out.push([t * len, -(Math.sin(t * Math.PI) ** 0.75) * len * 0.27]); }
  const m = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2 + 0.25));
  b.add(G.slab(out, 0.06, 0.03), col, { m }); b.add(G.tube([[0, 0, 0.07], [len * 0.5, 0, 0.08], [len * 0.92, 0, 0.07]], 0.028, 8), PAL.leafLight, { m });
  for (const k of [0.3, 0.5, 0.7]) for (const s of [-1, 1]) b.add(G.tube([[len * k, 0, 0.07], [len * (k + 0.07), s * len * 0.07, 0.075], [len * (k + 0.13), s * len * 0.13, 0.07]], 0.016, 5), PAL.leafLight, { m });
}

const MAKE = {
  /* a round red apple; the straight line is its stalk */
  a(b, L) {
    const x = L.at(50, 75)[0] - L.cx, z = L.at(50, 75)[1] - L.cz, s = L.k / 0.062, r = 25 * L.k, R = r + 0.33 * s, on = (a, d) => [x + Math.cos(a) * d * R, s * (0.95 * Math.sqrt(1 - d * d) + 0.01), z + Math.sin(a) * d * R];
    b.add(new THREE.SphereGeometry(1, 64, 40), 0xffffff, { p: [x, 0, z], s: [R, 0.95 * s, R], paint: sunny(0xf7705a, 0xdf3f38, 0xa81f28, x, z, R, -0.42, 0.5) });
    /* the shine follows the round skin */
    b.add(G.tube([on(3.35, 0.7), on(3.65, 0.71), on(3.95, 0.7), on(4.2, 0.69)], 0.085 * s, 16), 0xfff1e6); for (const [a, q] of [[3.35, 0.085], [4.2, 0.085], [3.02, 0.075]]) b.add(G.ball(q * s, 12), 0xfff1e6, { p: on(a, 0.7) });
    bar(b, L, [50, 62, 75, 88, 100].map(y => L.at(75, y)), 0.33 * s, 0xffffff, { y: 0.56 * s, paint: (px, py) => py > 0.7 * s ? 0xa87440 : py > 0.45 * s ? 0x8a5a2c : 0x6b431f });
    const [lx, lz] = [L.at(76, 52)[0] - L.cx, L.at(76, 52)[1] - L.cz]; leaf(b, lx, 0.9 * s, lz, 0.55, 1.4 * s);
  },
};
/* only for testing a letter whose picture is not made yet; pupils never see it */
const plain = (b, L) => L.strokes.forEach((_, i) => bar(b, L, i, 0.3, PAL.leaf));
export const hasPicture = (ch) => !!(MAKE[ch] || DRAW[ch]);
export function makePicture(L) { if (DRAW[L.ch]) { const q = kit(L); DRAW[L.ch](q); const g = q.done(); g.position.set(L.cx, 0, L.cz); return g; } const b = new Builder(); (MAKE[L.ch] || plain)(b, L); const g = new THREE.Group(); g.add(b.build({ outline: 0.045 })); g.position.set(L.cx, 0, L.cz); return g; }

/* a fan shell with ribs, lying on the sand with its hinge towards us */
export function shell(colors, fine = 6) {
  const nu = RIBS * fine, nt = fine * 2, pos = [], idx = [], S = [0.043, 0.036], light = new THREE.Color(colors[0]), dark = new THREE.Color(colors[1]), c = new THREE.Color(), b = new Builder();
  const at = (u, t) => { const [x, y] = rim(u), rib = Math.abs(Math.sin(u * RIBS * Math.PI)); return [(HINGE[0] + (x - HINGE[0]) * t - 50) * S[0], 0.1 + 0.5 * Math.max(0, Math.sin(Math.PI * Math.pow(t, 0.75))) ** 0.6 + 0.07 * rib * t * (1 - t * 0.6), (HINGE[1] + (y - HINGE[1]) * t - 50) * S[1]]; };
  for (let j = 0; j <= nt; j++) for (let i = 0; i <= nu; i++) pos.push(...at(i / nu, 0.1 + 0.88 * j / nt));
  for (let j = 0; j < nt; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, d = a + nu + 1; idx.push(a, a + 1, d, a + 1, d + 1, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const hx = 0, hz = (HINGE[1] - 50) * S[1];
  b.add(g, 0xffffff, { paint: (x, y, z) => { const a = Math.atan2(x - hx, hz - z), d = Math.hypot(x - hx, z - hz), rib = 0.5 + 0.5 * Math.cos(a * 11.5); return c.copy(light).lerp(dark, 0.1 * (1 - rib) + 0.2 * smooth(0.55, 1, Math.sin(d * 5.2)) + 0.3 * smooth(1.1, 0.3, d)); } });
  /* a flat plate under it gives the clean outline and the two little ears; dark lines run between the ribs */
  const edge = [...Array.from({ length: nu + 1 }, (_, i) => rim(i / nu)), [64, 82], [68, 97], [32, 97], [36, 82]].map(([x, y]) => [(x - 50) * S[0], (50 - y) * S[1]]).reverse(); b.add(G.slab(edge, 0.12, 0.02), colors[1], { p: [0, 0.06, 0], r: [-Math.PI / 2, 0, 0] });
  if (fine > 3) for (let i = 1; i < RIBS; i++) b.add(G.tube(Array.from({ length: 9 }, (_, k) => at(i / RIBS, 0.12 + 0.85 * k / 8)), 0.032, 16), colors[1]); return b;
}
export const shellColors = (ch) => SHELL_COLORS[(ch.charCodeAt(0) - 97) % 5];
/* the shell a pupil keeps: the letter and its picture on top */
export function makeShell(tex, ch) {
  const g = new THREE.Group(); g.add(shell(shellColors(ch)).build({ outline: 0.04 }));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.scale.set(1.45, 1.04, 1); f.position.set(0, 0.8, -0.14); f.renderOrder = 3; g.add(f); return g;
}
