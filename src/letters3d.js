/* letters3d.js — the picture hidden in every letter, in 3D. All numbers are letter units (shapes.js: 100 = the writing line),
   the same as in design/letter-pictures.html, so every picture lies exactly on the lines the pupil writes.
   T = a round bar along a line, P = a flat puffy shape, C = a dome, line/dot = small details without an outline. h, y = height above the sand. */
import * as THREE from 'three';
import { G, Builder, smooth, clamp } from './art.js';
import { sample, SHAPES } from './shapes.js';

const K = 0x3b2a20, SKIN = 0xc48a5e, SKIN2 = 0xa9714a, HAIR = 0x2f241f;
const LOOP = 'M75 75A25 25 0 1 0 25 75A25 25 0 1 0 75 75', circle = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}`;
const _h = {}, tint = (c, k) => { const q = new THREE.Color(c); q.getHSL(_h); return q.setHSL(_h.h, _h.s, k > 0 ? _h.l + (1 - _h.l) * k * 0.5 : _h.l * (1 + k * 1.2)); }; /* lighter or darker, but the same clean colour */

/* some parts of a picture move a little, so it sits on the four lines: tails reach the bottom line, heads stay near the top line */
const tail = (y) => y > 100 ? 100 + (y - 100) * 1.25 : y, WARP = { g: tail, j: tail, q: tail, d: (y) => y < 13 ? y + 3 : y, t: (y) => y < 20 ? y + 6 : y };

export function kit(L, warp = WARP[L.ch] || ((y) => y)) {
  const k = L.k, X = (x) => L.at(x, 0)[0] - L.cx, Z = (y) => L.at(0, warp(y))[1] - L.cz, root = new THREE.Group(), parts = []; let b, f, g;
  /* a new part can move by itself */
  const part = () => { b = new Builder(); f = new Builder(); g = new THREE.Group(); parts.push({ b, f, g }); root.add(g); return g; }; part();
  /* light from the top left, shade at the bottom right */
  const sun = (col, x, y, r) => { const l = tint(col, 0.2), m = new THREE.Color(col), d = tint(col, -0.2), c = new THREE.Color(), x0 = X(x), z0 = Z(y), R = r * k; return (px, py, pz) => { const q = ((px - x0) * 0.65 + (pz - z0) * 0.76) / R; return c.copy(l).lerp(m, smooth(-0.7, -0.15, q)).lerp(d, smooth(0.25, 0.85, q)); }; };
  function tube(to, d, r, col, y, paint, seg = 18) {
    const P = sample(d, 1.3), runs = [[P[0]]]; for (let i = 1; i < P.length; i++) { runs.at(-1).push(P[i]); const a = P[i - 1], c = P[i], n = P[i + 1]; if (n && P.length > 4) { const t = Math.atan2(c[1] - a[1], c[0] - a[0]) - Math.atan2(n[1] - c[1], n[0] - c[0]); if (Math.cos(t) < 0.75) runs.push([P[i]]); } }
    const v = (p) => new THREE.Vector3(X(p[0]), y * k, Z(p[1])), ends = [];
    for (const R of runs) { if (R.length > 1) { const q = R.filter((_, i) => i % 2 === 0 || i === R.length - 1); to.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q.map(v)), clamp(q.length, 4, 90) | 0, r * k, seg, false), col, { paint }); } ends.push(R[0], R.at(-1)); }
    ends.forEach((p, i) => { if (!ends.slice(0, i).some(e => Math.hypot(e[0] - p[0], e[1] - p[1]) < 0.5)) to.add(G.ball(r * k, seg), col, { p: [X(p[0]), y * k, Z(p[1])], paint }); });
  }
  const T = (d, r, col, { y = r, at = [50, 75, 45] } = {}) => tube(b, d, r, 0xffffff, y, sun(col, ...at));
  const line = (d, col = K, r = 1.1, y = 18) => d.split(/(?=M)/).forEach(q => tube(f, q, r, col, y, null, 8));
  const dot = (x, y, r, col = K, h = 18) => f.add(G.ball(r * k, 14), col, { p: [X(x), h * k, Z(y)], s: [1, 0.45, 1] });
  function P(d, h, col, { y = 0, round = 1.4, fine = false } = {}) {
    const q = sample(d, 1.6); if (Math.hypot(q[0][0] - q.at(-1)[0], q[0][1] - q.at(-1)[1]) < 0.8) q.pop();
    const s = round * k, geo = new THREE.ExtrudeGeometry(new THREE.Shape(q.map(p => new THREE.Vector2(X(p[0]), -Z(p[1])))), { depth: Math.max(0.01, h * k - s * 2), bevelEnabled: true, bevelThickness: s, bevelSize: s, bevelOffset: -s, bevelSegments: 3 });
    (fine ? f : b).add(geo, tint(col, -0.22), { p: [0, y * k + s, 0], r: [-Math.PI / 2, 0, 0], top: tint(col, 0.04) });
  }
  const C = (x, y, r, col, { h = r * 0.5, up = 0, ry = r, a = 0 } = {}) => b.add(new THREE.SphereGeometry(1, 40, 24), 0xffffff, { p: [X(x), up * k, Z(y)], s: [r * k, h * k, ry * k], r: [0, -a, 0], paint: sun(col, x, y, Math.max(r, ry)) });
  const eye = (x, y, r = 3.4, h = 18) => { dot(x, y, r, K, h); dot(x + r * 0.32, y - r * 0.34, r * 0.36, 0xffffff, h + r * 0.5); };
  const cone = (x, y0, y1, r, col, up) => b.add(G.cone(r * k, Math.abs(y1 - y0) * k, 18), col, { p: [X(x), up * k, Z((y0 + y1) / 2)], r: [y1 > y0 ? Math.PI / 2 : -Math.PI / 2, 0, 0] });
  function leaf(x, y, deg, s = 1, up = 14, col = 0x6fb04a) {
    const a = deg * Math.PI / 180, W = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s], w = (u, v) => W(u, v).map(n => n.toFixed(2)).join(' ');
    P(`M${w(0, 0)}C${w(8, -14)} ${w(24, -12)} ${w(32, 0)}C${w(24, 12)} ${w(8, 14)} ${w(0, 0)}Z`, 3, col, { y: up }); line(`M${w(3, 0)}L${w(27, 0)}`, 0x3f7a2c, 0.9 * s + 0.2, up + 3.4); for (const u of [10, 17]) for (const q of [-1, 1]) line(`M${w(u, 0)}L${w(u + 5, q * 5.5)}`, 0x3f7a2c, 0.6, up + 3.3);
  }
  const shine = (d, up, r = 1.8) => line(d, 0xfff6e8, r, up);
  return { L, k, root, part, T, P, C, line, dot, eye, cone, leaf, shine, get b() { return b; },
    done() { for (const p of parts) { if (p.b.parts.length) p.g.add(p.b.build({ outline: 0.045 })); if (p.f.parts.length) p.g.add(p.f.build({ outline: 0, shadow: false })); } return root; } };
}

/* how far each picture reaches: left, top, right, bottom. All stay between -14 and 160, so every letter can have the same size and lines */
export const REACH = {
  a: [19, 34, 101, 106], b: [18, -7, 94, 115], c: [18, 34, 96, 108], d: [9, -12, 108, 115], e: [0, 32, 110, 110], f: [15, -7, 83, 107], g: [5, 12, 94, 160], h: [-1, -7, 106, 107],
  i: [11, 2, 89, 115], j: [1, -13, 114, 149], k: [13, -14, 81, 107], l: [22, -14, 78, 106], m: [-2, 25, 102, 107], n: [18, 43, 82, 130], o: [17, 28, 82, 107], p: [18, 43, 82, 159],
  q: [10, 26, 101, 157], r: [22, 43, 102, 133], s: [20, 42, 101, 108], t: [16, -12, 94, 109], u: [3, -3, 96, 107], v: [14, -13, 86, 113], w: [6, 33, 99, 107], x: [15, 25, 98, 109], y: [3, 14, 103, 158], z: [11, 33, 89, 126],
};

export const DRAW = {
  b({ T, P, C, line, dot, eye }) { /* a blue bird, tail straight up */
    for (const x of [44, 58]) { T(`M${x} 100V112`, 1.7, 0xe59030, { y: 2 }); T(`M${x - 5} 113H${x + 6}`, 1.6, 0xe59030, { y: 2 }); }
    P('M74 66L94 74L74 82Z', 8, 0xf2a33a, { y: 5 }); C(50, 75, 31, 0x4a70bd, { h: 16 }); C(52, 77, 20, 0xb4cbf2, { h: 7, up: 11 });
    T('M25 0V100', 6.2, 0x3f5fa8, { y: 9 }); T('M25 0L25 14', 6.4, 0x2f4a88, { y: 9 }); P('M34 80Q46 68 62 82Q50 98 34 80Z', 5, 0x4a70bd, { y: 18 }); line('M42 82Q48 86 54 84', 0x2f4a88, 1, 23.5);
    eye(64, 64, 4, 19); dot(56, 69, 2, 0xf0a9a0, 19);
  },
  c({ T, P, C, line, dot }) { /* a cat curled up asleep */
    C(53, 75, 25, 0xf8d09a, { h: 8 }); T('M74 59A27 25 0 1 0 74 91', 6.8, 0xe58a34, { y: 8 }); T('M66 96.5Q71 94 74 91', 6.9, 0xfff0d6, { y: 8.3 });
    for (const d of ['M33 53L40 62', 'M21 70L33 73', 'M22 86L34 81', 'M34 99L40 89']) line(d, 0xa85518, 1.7, 13.8);
    P('M64 52L62 35L74 43Z', 8, 0xe58a34, { y: 8 }); P('M80 43L91 35L90 52Z', 8, 0xe58a34, { y: 8 }); P('M66 48L65 39L71 43Z', 1, 0xf6b9a4, { y: 16, round: 0.3, fine: true }); P('M83 43L89 39L88 48Z', 1, 0xf6b9a4, { y: 16, round: 0.3, fine: true });
    C(77, 55, 15.5, 0xf0a04c, { h: 11, up: 9, ry: 13.5 }); line('M67 54Q70.500 58 74 54', K, 1.2, 21); line('M80 54Q83.500 58 87 54', K, 1.2, 21); dot(77, 58.5, 1.9, 0xd9606a, 21); line('M73 61.500Q75 64 77 61.500Q79 64 81 61.500', K, 0.9, 21); line('M74 44.500V49M77 43.500V49', 0xa85518, 1.2, 19); line('M80 44.500V49', 0xa85518, 1.2, 19);
    line('M65 60L59 59M65 63L60 65', K, 0.6, 19); line('M89 60L94 59', K, 0.6, 19);
  },
  d({ T, P, C, line, dot, eye }) { /* a duck with a tall neck */
    P('M28 64L10 55L22 84Z', 9, 0xe9b92e, { y: 2 }); for (const x of [46, 62]) { T(`M${x} 100V111`, 1.8, 0xe07a2a, { y: 2 }); P(`M${x} 107L${x + 8} 114H${x - 7}Z`, 3, 0xe07a2a, { round: 0.8 }); }
    C(50, 75, 31, 0xf0c23c, { h: 16 }); T('M75 2V100', 6.2, 0xf0c23c, { y: 9 }); P('M84 -5Q98 -5 107 1Q98 9 84 8Z', 7, 0xee8a35, { y: 9 }); C(75, 1, 15, 0xf5cd4e, { h: 12, up: 10 });
    P('M32 74Q48 60 66 76Q52 96 32 74Z', 5, 0xfbe28a, { y: 15 }); line('M42 78Q50 84 58 79M46 73Q52 77 58 74', 0xc9942a, 1, 20.5); eye(80, -3, 3.6, 22); line('M87 2H101', 0xa9521c, 0.8, 17); dot(74, 6, 2.2, 0xf3a58a, 22);
  },
  e({ T, P, C, line, eye }) { /* an elephant from the side: the trunk curls up from the end of the letter */
    P('M42 48C26 28 2 34 1 62C1 92 18 108 38 98Z', 6, 0xa9bac8); P('M34 56C24 42 9 48 9 65C9 82 20 93 31 88Z', 2, 0xeab8bd, { y: 5.5 });
    C(51, 76, 27, 0xa9bac8, { h: 13 }); P('M80 70Q97 70 105 53Q112 80 86 85L78 82Z', 6, 0xfff4d6, { y: 4 });
    T('M70 92C78 106 100 108 103 92Q104 84 97 83', 5.6, 0x8fa5b7, { y: 8 }); T('M26 76H76A25 25 0 1 0 70 92', 5.4, 0x7f95a8, { y: 11 });
    eye(58, 63, 4.2, 20); line('M51 55.500Q58 51 65 55.500', K, 1.1, 18); line('M46 48Q44 40 38 37M52 47Q52 39 48 34', K, 1.1, 14); for (const d of ['M81 97.500L78.500 104', 'M88 99L88 105.500', 'M95 97.500L97.500 103.500']) line(d, 0x5d7084, 0.9, 14);
  },
  f({ T, line, shine, part, root }) { /* a fork, and one noodle hanging over it. The fork moves, the noodle stays */
    const fork = part(); for (const x of [22, 40, 62]) T(`M${x} 50V-2`, 3.6, 0xc3d4e2, { y: 6 }); T('M40 50V100', 5.8, 0x93a9ba, { y: 6 }); T('M22 50H62', 5.8, 0x93a9ba, { y: 6 }); line('M37.500 60V94', 0xf4f8fa, 1.3, 11.6); line('M26 48H58', 0xf4f8fa, 1.1, 11.8);
    part(); T('M74 14C80 22 72 28 77 38', 5, 0xf2c14a, { y: 13 }); T('M77 38C72 28 80 22 74 14A18 18 0 0 0 40 22V40', 5.2, 0xf2c14a, { y: 14 }); shine('M43 16Q48 7 58 8', 19, 1.4);
    root.userData.act = (q) => { fork.position.z = 0.42 * Math.sin(q * Math.PI * 2) * (1 - q * 0.4); };
  },
  g({ T, P, C, line, eye }) { /* a goat with a long curly beard */
    P('M43 56Q42 26 18 13Q20 40 30 60Z', 9, 0x7d6a58, { y: 3 }); P('M57 56Q56 26 82 13Q80 40 70 60Z', 9, 0x7d6a58, { y: 3 }); for (const d of ['M28 34L35 31', 'M30 44L39 41', 'M72 34L65 31', 'M70 44L61 41']) line(d, 0x5a4a3c, 1.1, 12.5);
    P('M28 70L6 64Q8 86 28 86Z', 6, 0xd8b48c, { y: 3 }); C(50, 75, 31, 0xc49a6c, { h: 14 }); C(50, 76, 21, 0xead2b0, { h: 7, up: 9.5 });
    T('M75 50V122A20 17 0 0 1 36 128', 6, 0x8a6744, { y: 10 }); C(50, 83, 10.5, 0xfff4e2, { h: 6, up: 14, ry: 11 }); eye(40, 69, 3.8, 20); eye(60, 69, 3.8, 20); line('M46.500 81L50 84.500L53.500 81M50 84.500V88Q46 91 44 88M50 88Q54 91 56 88', K, 1.1, 21.5);
    for (const d of ['M83 112L91 116', 'M81 126L89 134', 'M68 138L70 146', 'M52 140L50 147']) T(d, 1.5, 0x8a6744, { y: 5 }); line('M73 104V121Q71 132 58 135', 0xb98d62, 1.1, 16);
  },
  h({ T, P, C, line, eye }) { /* a kampung home: a tall post, a round door, and a child looking out */
    T('M3 103H101', 2.6, 0x6b431f); P('M14 50H92V102H14Z', 5, 0xe2b877); for (const y of [64, 76, 88]) line(`M81 ${y}H90`, 0xb98a4d, 0.9, 5.4); for (const y of [64, 76, 88]) line(`M15.500 ${y}H18`, 0xb98a4d, 0.9, 5.4);
    P('M1 57L50 13L105 57Z', 9, 0xc96a45, { y: 3 }); for (const d of ['M34 34L22 52', 'M44 26L38 48', 'M56 26L62 48', 'M66 34L78 52', 'M78 42L91 54']) line(d, 0x8f3f28, 1.2, 12.4);
    P('M27 101V74A23 22 0 0 1 73 74V101Z', 2, 0xffdf8e, { y: 5 }); P('M36 101Q36 90 50 90Q64 90 64 101Z', 5, 0x3b8f9c, { y: 6 }); C(50, 82, 10, SKIN, { h: 7, up: 11 }); P('M39.500 80Q39 69 50 69Q61 69 60.500 80Q50 73.500 39.500 80Z', 5, HAIR, { y: 14 }); eye(46.3, 82.5, 1.7, 19); eye(53.7, 82.5, 1.7, 19); line('M46.500 86.500Q50 89.500 53.500 86.500', K, 0.8, 18.5);
    T('M25 0V100', 5.8, 0x8a5a2e, { y: 12 }); T('M25 74A25 23 0 0 1 75 74V100', 5.8, 0x8a5a2e, { y: 12 }); line('M23 6V95', 0xb98455, 1, 17.6);
  },
  i({ T, C, line, eye }) { /* a stick insect */
    for (const d of ['M50 60L28 48L18 58', 'M50 60L72 48L82 58', 'M50 74L26 72L14 84', 'M50 74L74 72L86 84', 'M50 88L32 98L26 112', 'M50 88L68 98L74 112']) T(d, 2, 0x4d6f26, { y: 6 }); T('M46 22Q42 10 34 4', 1.4, 0x4d6f26, { y: 8 }); T('M54 22Q58 10 66 4', 1.4, 0x4d6f26, { y: 8 });
    T('M50 50V100', 6, 0x7fb044, { y: 9 }); C(50, 28, 9, 0x7fb044, { h: 8, up: 8 }); line('M45.500 62H54.500M45.500 74H54.500M45.500 86H54.500', 0x4d6f26, 1, 14.6); eye(46, 26.5, 2.4, 16); eye(54, 26.5, 2.4, 16); line('M47 31.500Q50 34 53 31.500', K, 0.8, 16);
  },
  j({ T, P, C, line, dot, eye }) { /* a child jumping over a skipping rope */
    T('M18 66C-16 26 16 -10 57 -10C98 -10 130 26 98 66', 2, 0xf2c14a, { y: 5 }); T('M58 60L20 70', 3.8, SKIN, { y: 8 }); T('M58 60L96 70', 3.8, SKIN, { y: 8 }); T('M58 58L41 62', 5.2, 0xd9573f, { y: 8 }); T('M58 58L75 62', 5.2, 0xd9573f, { y: 8 }); T('M16 76L20 62', 3, 0x7a4d28, { y: 9 }); T('M100 76L96 62', 3, 0x7a4d28, { y: 9 });
    T('M58 88V122A16 16 0 0 1 31 127', 6.4, 0x3f7fc0, { y: 9 }); T('M58 50V86', 6.8, 0xd9573f, { y: 9.5 }); P('M34 117L22 113Q12 112 11 120Q12 128 20 135L33 137Z', 12, 0xee8a34, { y: 2 }); line('M28 117L26 134', 0xffffff, 1.6, 14.5);
    P('M39 26Q37 3 58 3Q79 3 77 26L79 43Q70 48 67 38H49Q46 48 37 43Z', 10, HAIR); C(58, 28, 15.5, SKIN, { h: 12, up: 8 }); P('M42 25Q43 9 58 9Q73 9 74 25Q66 17 58 19Q50 17 42 25Z', 7, HAIR, { y: 14 }); line('M43 18.500Q58 9.500 73 18.500', 0xf2c14a, 1.7, 21.3);
    eye(52, 29, 2.7, 21); eye(64, 29, 2.7, 21); line('M53 35Q58 40 63 35', K, 1.1, 20.5); dot(47.5, 34, 2.3, 0xee9a86, 19); dot(68.5, 34, 2.3, 0xee9a86, 19); line('M52.500 93H63.500', 0x2c5c91, 1, 16);
  },
  k({ T, shine }) { /* a gold key */
    const o = { at: [45, 50, 55] }; T(circle(30, 3, 11.5), 5, 0xe3ab2f, { y: 7, ...o }); T('M30 15V100', 5.8, 0xe3ab2f, { y: 7, ...o }); T('M72 50L32 78L74 100', 5.6, 0xe3ab2f, { y: 7, ...o }); T('M22 23H38', 4, 0xc98f22, { y: 8, ...o }); shine('M27.500 32V92', 12.8, 1.3); shine('M20.500 -3Q23.500 -8.500 29 -9', 12, 1.1);
  },
  l({ T, P, line }) { /* one long leaf */
    P('M50 -13C86 14 86 66 50 98C14 66 14 14 50 -13Z', 6, 0x8fce6d, { round: 2.4 }); for (const y of [28, 48, 68]) { const w = y === 48 ? 21 : 17; for (const s of [-1, 1]) T(`M50 ${y}L${50 + s * w} ${y - 13}`, 1.5, 0x4f9a3c, { y: 6 }); } T('M50 0V100', 5, 0x4f9a3c, { y: 7.5 }); line('M48 6V94', 0x86c266, 0.9, 12.4);
  },
  m({ T, P, C, line }) { /* green hills with the sun behind */
    for (const a of [-70, -35, 0, 35, 70]) { const s = Math.sin(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180); T(`M${50 + s * 19} ${48 - c * 17}L${50 + s * 24} ${48 - c * 21}`, 1.5, 0xf2a33a, { y: 2 }); } C(50, 48, 14, 0xf8c64a, { h: 6 });
    P('M4 102Q7 78 18 68Q34 44 50 66Q66 44 82 68Q94 78 97 102Z', 7, 0x93c77e); T('M2 102H98', 3, 0x3b6a38, { y: 5 }); T('M18 50V100', 5.6, 0x4d8a4a, { y: 9 }); T('M18 70A16 18 0 0 1 50 70V100', 5.6, 0x4d8a4a, { y: 9 }); T('M50 70A16 18 0 0 1 82 70V100', 5.6, 0x4d8a4a, { y: 9 });
    for (const x of [34, 66]) line(`M${x - 8} 55Q${x} 49 ${x + 8} 55`, 0xffffff, 2, 14); for (const x of [34, 66]) { line(`M${x} 100V90`, 0x7a4d28, 1.5, 8); f3(line, x); }
  },
  n({ T, P, line, eye }) { /* a fishing net with a fish in it */
    P('M25 98V74A25 23 0 0 1 75 74V98Q68 128 50 129Q32 128 25 98Z', 2, 0xd4ebe8, { round: 0.6 }); for (const d of ['M34 60L66 120', 'M50 52L74 98', 'M27 76L50 126', 'M66 60L34 120', 'M50 52L26 98', 'M73 76L50 126']) line(d, 0x6f9c98, 0.9, 2.4);
    P('M32 88Q46 72 61 86L70 78V98L61 91Q46 104 32 88Z', 9, 0xee8a4f, { y: 2 }); line('M47 81Q51 87.500 47 95', 0xb9562a, 1, 11.5); line('M53 85L57 88L53 91', 0xb9562a, 0.8, 11.5); eye(41, 86.5, 2.5, 12);
    T('M25 50V100', 5.8, 0xa5713c, { y: 8 }); T('M25 74A25 23 0 0 1 75 74V100', 5.8, 0xa5713c, { y: 8 }); for (const d of ['M22 60H28', 'M22 64H28', 'M72 90H78', 'M72 94H78']) line(d, 0xe6c98f, 1, 13.4);
  },
  o({ T, C, leaf, dot, shine }) { /* an orange */
    C(50, 75, 31.5, 0xf39a2e, { h: 18 }); T('M50 48V39', 2.8, 0x8a5a2e, { y: 14 }); leaf(52, 46, -28, 0.95, 16); for (const [x, y] of [[58, 84], [48, 90], [64, 73], [38, 82], [55, 68], [68, 86], [57, 97]]) dot(x, y, 1.3, 0xd2701a, 18.5); shine('M29 70Q32 58 42 54', 17, 2.2); dot(28.5, 77, 1.9, 0xfff6e8, 15);
  },
  p({ T, cone, line, shine }) { /* a bendy pencil, sharp end down */
    cone(25, 121, 151, 6.4, 0xf3dcbc, 8); cone(25, 141, 158, 3.1, 0x2f241f, 8.6); T('M25 50V122', 6.4, 0xf2c14a, { y: 8 }); T('M25 75A25 25 0 0 1 75 75A25 25 0 0 1 56 99.300', 6.2, 0xf2c14a, { y: 8 });
    T('M35 95.500A25 25 0 0 0 46 99.700', 6.2, 0xf0909a, { y: 8 }); T('M46 99.700A25 25 0 0 0 57 99', 6.7, 0xaab7bf, { y: 8 }); line('M48.500 94.500V105.500M53.500 94V105', 0x6d7a82, 0.9, 15); line('M22.500 52V120', 0xffe39a, 1.1, 14.2); line('M28 52V120', 0xc98f22, 1.1, 13.8); shine('M34 59Q42 53.500 52 54', 14.5, 1.3);
  },
  q({ T, P, C, line, dot, eye, part, root, k }) { /* quiet: the head, and a hand that comes to the lips */
    P('M19 76C9 40 28 26 41 34C48 22 62 27 64 36C77 36 80 50 74 62L50 52Z', 8, HAIR); C(18, 80, 7, SKIN2, { h: 6, up: 4 }); C(46, 76, 27, SKIN, { h: 14, ry: 27 }); P('M21 70Q20 44 46 44Q70 44 71 66Q62 54 48 58Q32 54 21 70Z', 7, HAIR, { y: 11 });
    eye(36, 73, 3.8, 20); eye(54, 73, 3.8, 20); line('M31 65Q36 61.500 41 65M49 65Q54 61.500 59 65', K, 1.1, 20); C(45, 90, 4, 0xa63a34, { h: 3, up: 13, ry: 4.6 }); dot(29, 83, 3, 0xe8a184, 18); dot(61, 83, 3, 0xe8a184, 18);
    const arm = part(); T('M75 88V140L94 121', 6.4, 0x3b8f9c, { y: 21 }); T('M75 90V91.5', 7.2, 0x7cc6c9, { y: 23 }); P('M66 76Q66 70 72 70H82Q88 70 87 78Q85 84.5 76 84.5Q66 84.5 66 76Z', 8, SKIN, { y: 15, round: 3 });
    /* the pointer finger is the one beside the thumb; the other three are folded down */
    T('M69 54V74', 3.1, SKIN, { y: 21 }); dot(69, 53.2, 1.7, 0xf0c8a4, 24); for (const [x, y] of [[75.4, 68], [80.6, 69.2], [85.4, 71.2]]) T(`M${x} ${y}V77`, 2.8, SKIN, { y: 22 }); line('M72.500 67V77M78 67.500V78M83 69V78', 0x7d4f30, 0.55, 24.6);
    T('M67.500 81.500L77.500 78', 3, SKIN, { y: 25.5 }); dot(78.5, 77.7, 1.5, 0xf0c8a4, 28);
    root.userData.act = (s) => { const m = Math.max(0, Math.sin(Math.min(1, s * 1.35) * Math.PI)) ** 0.7; arm.position.x = -24 * k * m; arm.position.z = 23 * k * m; /* the finger comes to the lips */ };
  },
  r({ T, P, line, eye }) { /* a fishing rod bending over, with a fish */
    line('M70 60Q84 68 84 99', K, 0.9, 6); P('M84 97Q98 106 93 119L101 131H76L82 119Q71 106 84 97Z', 9, 0x5fa9d0); eye(87, 106, 2.5, 10.5); line('M78 112Q83.500 116 90 113', 0x2f6f94, 0.9, 10); line('M84 131L85 124M91 131L89 124', 0x2f6f94, 0.8, 10);
    T('M30 50V100', 5.8, 0x8a5a2e, { y: 7 }); T('M30 74A22 22 0 0 1 70 60', 5.2, 0x9a6a38, { y: 7 }); for (const y of [80, 85, 90]) T(`M25 ${y}H35`, 2.2, 0xf2a33a, { y: 11 }); line('M36 63Q44 52.500 56 52.500', 0xc79660, 1, 12.4);
  },
  s({ T, C, line, dot, eye }) { /* a green snake */
    T('M88 55H94', 1.1, 0xd8412f, { y: 9 }); T('M94 55L99 51', 1, 0xd8412f, { y: 9 }); T('M94 55L99 59', 1, 0xd8412f, { y: 9 }); T('M70 56C62 46 32 46 32 62C32 76 70 72 70 87C70 104 36 104 28 92', 6.6, 0x58a044, { y: 8 }); C(77, 54, 13, 0x6fbb58, { h: 9, up: 9, ry: 10 });
    for (const [x, y] of [[59, 50], [47, 50], [36, 56], [36, 69], [50, 74.5], [64, 79], [69, 90], [58, 98.5], [44, 99]]) dot(x, y, 2.6, 0xf3d65c, 14); eye(80, 50.5, 2.9, 18.5); line('M80 58.500Q85 60 88 57', K, 0.8, 17); dot(75, 57, 1.8, 0xf0a9a0, 18);
  },
  t({ T, P, C, line, dot, eye }) { /* a tiger standing up, arms out */
    T('M46 94Q74 112 80 84Q82 74 90 76', 3.2, 0xee9434, { y: 5 }); T('M88 75.600L90 76', 3.4, K, { y: 5 }); C(36, 102, 7.5, 0xfff4e2, { h: 8, up: 4, ry: 6 }); C(54, 102, 7.5, 0xfff4e2, { h: 8, up: 4, ry: 6 }); T('M45 22V98', 7.4, 0xee9434, { y: 9 }); T('M25 50H68', 5.4, 0xee9434, { y: 9 }); C(24, 50, 6.6, 0xfff4e2, { h: 6.6, up: 9 }); C(69, 50, 6.6, 0xfff4e2, { h: 6.6, up: 9 });
    for (const x of [31, 59]) { C(x, -10, 7, 0xee9434, { h: 7, up: 6 }); dot(x, -9, 3.6, 0xf6c9a4, 13); } C(45, 4, 19, 0xf5a94e, { h: 13, up: 9, ry: 18 }); C(45, 11, 10, 0xfff4e2, { h: 4, up: 19, ry: 7 });
    eye(37, 1, 2.8, 22); eye(53, 1, 2.8, 22); P('M41.500 6.500H48.500L45 10.500Z', 1.5, K, { y: 23, round: 0.4, fine: true }); line('M45 10V13M40.500 13Q42.500 16.500 45 13Q47.500 16.500 49.500 13', K, 0.8, 24); line('M45 -13V-6M38.500 -12L40 -6M51.500 -12L50 -6', K, 1.2, 21.5); line('M28 5L34 6M28 10L34 10M62 5L56 6M62 10L56 10', K, 1, 19.5);
    for (const d of ['M39 32H46', 'M51 40H44', 'M39 64H46', 'M51 73H44', 'M39 82H46', 'M33 46.500V53.500', 'M58 46.500V53.500']) line(d, K, 1.3, 16.3);
  },
  u({ T, P, C, line }) { /* an umbrella, open and upside down, catching rain */
    P('M25 50V76A25 24 0 0 0 75 76V50Q67 60 58 50Q50 60 42 50Q33 60 25 50Z', 6, 0xf7a08c); T('M50 98V16Q50 4 61 4Q71 5 70 15', 2.8, 0x8a5a2e, { y: 8 }); line('M40 55Q38 80 48 97M60 55Q62 80 52 97', 0xb33d28, 1, 6.6);
    T('M25 50V76A25 24 0 0 0 75 76V50', 5.6, 0xd9573f, { y: 8 }); T('M75 50V100', 5.6, 0xd9573f, { y: 8 });
    for (const [x, y] of [[9, 24], [27, 16], [88, 30], [90, 8]]) { P(`M${x} ${y - 10}Q${x + 7} ${y + 1} ${x + 5} ${y + 4}Q${x} ${y + 9} ${x - 5} ${y + 4}Q${x - 7} ${y + 1} ${x} ${y - 10}Z`, 5, 0x49aeea); }
  },
  v({ T, P, C, line, dot }) { /* a vase with flowers */
    for (const [d, x, y] of [['M36 54L26 18', 26, 14], ['M50 54V4', 50, 0], ['M64 54L74 18', 74, 14]]) { T(d, 2, 0x4f9a3c, { y: 3 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.5; C(x + Math.cos(a) * 6.6, y + Math.sin(a) * 6.6, 5.2, x === 50 ? 0xf8c64a : 0xf3a0b8, { h: 4, up: 6 }); } C(x, y, 4.4, x === 50 ? 0xd9731a : 0xf8d65a, { h: 5, up: 7 }); }
    T('M42 40Q34 36 32 40', 1.8, 0x4f9a3c, { y: 3 }); P('M25 50H75L51 100H49Z', 6, 0xa9c9ee); P('M35 101H65L68 112H32Z', 10, 0x3f7fc0); T('M25 50L50 100L75 50', 5.8, 0x3f7fc0, { y: 8 }); line('M37 60H63', 0xffffff, 1.4, 6.8); line('M42 70H58', 0xffffff, 1.2, 6.8); dot(50, 80, 2, 0xffffff, 6.8);
  },
  w({ T, C, line, dot, eye }) { /* a wiggly worm */
    T('M14 50L32 100L50 62L68 100L86 50', 6.6, 0xe58a86, { y: 8 }); for (const d of ['M15 66L25 62', 'M20 81L30 77', 'M36 78L45 82', 'M55 82L64 78', 'M70 77L80 81', 'M75 63L85 66']) line(d, 0xb85a5a, 1.2, 14.2); C(86, 46, 12, 0xf0a09a, { h: 10, up: 9 });
    eye(82, 44, 2.7, 19.5); eye(90, 44, 2.7, 19.5); line('M82 50Q86 54 90 50', K, 1, 19); dot(78.5, 49, 1.8, 0xe06a6a, 18); dot(93.5, 49, 1.8, 0xe06a6a, 18);
  },
  x({ T, P, line }) { /* a box with crossed tape */
    P('M16 43L29 27H97L84 43Z', 5, 0xdcae6c); P('M84 43L97 27V95L84 108Z', 5, 0xa87440); P('M16 42H85V108H16Z', 12, 0xc98f52, { round: 1.8 }); T('M28 50L72 100', 5.2, 0xf3dc9a, { y: 10 }); T('M72 50L28 100', 5.2, 0xf3dc9a, { y: 10.6 }); line('M20 46H80M20 104H80M20 46V104M81 46V104', 0x9a6832, 0.9, 12.2); line('M56 28L45 42', 0xf3dc9a, 2.4, 5);
  },
  y({ T, P, C, line, dot }) { /* a yoyo on its string, held in a hand */
    T('M25 50V76A25 24 0 0 0 75 76', 4.6, 0xf3e2bd, { y: 5.5 }); T('M75 50V121C75 140 64 149 50 149C39 149 31 143 23 137', 4.6, 0xf3e2bd, { y: 5.5 }); T(circle(25, 43, 7.5), 2.8, 0xf3e2bd, { y: 5.5 });
    T('M84 34L95 22', 7, 0x3b8f9c, { y: 9 }); C(80, 38, 13, SKIN, { h: 11, up: 9, ry: 12 }); for (const [x, y] of [[69, 40], [73, 47], [80, 50]]) T(`M${x + 7} ${y - 8}L${x} ${y}`, 3.6, SKIN, { y: 15 });
    C(19, 141, 15.5, 0xd8412f, { h: 19 }); C(19, 141, 9.5, 0xf8c64a, { h: 6, up: 15.5 }); C(19, 141, 4, 0xfffaf0, { h: 3, up: 20 }); line('M7.500 137.500Q10 130 16 128', 0xffc0a8, 1.4, 17);
  },
  z({ T, P, line, b, k, L }) { /* a zip on blue cloth */
    P('M12 34H88V116H12Z', 4, 0x5c80cc, { round: 1.8 }); line('M17 39H83V111H17Z', 0xf3d08a, 0.7, 4.3); T('M28 50H72L28 100H72', 5.8, 0xc9ced2, { y: 6 });
    for (const p of sample('M31 50H69', 5)) line(`M${p[0]} 47V53`, 0x5d6a72, 1, 11.4); for (const p of sample('M66 57L34 93', 5)) line(`M${p[0] - 2.2} ${p[1] - 2}L${p[0] + 2.2} ${p[1] + 2}`, 0x5d6a72, 1, 11.4); for (const p of sample('M31 100H60', 5)) line(`M${p[0]} 97V103`, 0x5d6a72, 1, 11.4);
    P('M64 91H81V109H64Z', 7, 0xf2a33a, { y: 9 }); T('M72.500 108V121', 4, 0xf2a33a, { y: 9 }); line('M69 97H76', 0xa9661a, 1.2, 16.3);
  },
};
/* a little tree on each hill */
function f3(line, x) { line(`M${x} 88V84`, 0x3f7a2c, 5, 8); }

/* a chunky 3D letter that stands up out of its groove, for reading a word */
export function makeLetter(L, col) { const q = kit(L, (y) => y); for (const d of SHAPES[L.ch]) q.T(d, 6.2, col, { y: 7 }); const g = q.done(); g.position.set(L.cx, 0, L.cz); return g; }
