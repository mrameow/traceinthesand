/* crab.js — the little guide who walks the letter, and the child's writing stick */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge } from './art.js';

export function makeCrab() {
  const RED = 0xe8683c, DARK = 0xc24a26, LIGHT = 0xf59a6a, root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const b = new Builder();
  b.add(G.ball(0.42, 20), DARK, { p: [0, 0.3, 0], s: [1.12, 0.62, 0.86], top: RED });
  for (const [x, z] of [[-0.18, -0.05], [0.2, -0.08], [0.02, 0.08], [-0.04, -0.2]]) b.add(G.ball(0.05, 8), LIGHT, { p: [x, 0.535 - Math.abs(x) * 0.2, z], s: [1, 0.35, 1] });
  for (const s of [-1, 1]) { b.add(G.cyl(0.035, 0.045, 0.2, 8), DARK, { p: [s * 0.15, 0.58, 0.24], r: [0.25, 0, -s * 0.15] }); b.add(G.ball(0.105, 22), PAL.white, { p: [s * 0.165, 0.72, 0.27] }); b.add(G.ball(0.062, 18), PAL.black, { p: [s * 0.155, 0.745, 0.345] }); b.add(G.ball(0.022, 10), 0xffffff, { p: [s * 0.155 + 0.025, 0.79, 0.385] }); }
  b.add(G.tube([[-0.1, 0.3, 0.355], [0, 0.265, 0.375], [0.1, 0.3, 0.355]], 0.016, 8), 0x7a2a14);
  body.add(b.build({ outline: 0.02 }));
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const l = new Builder(), z = (i - 1) * 0.05; l.add(G.tube([[0, 0, 0], [s * 0.22, 0.12, z], [s * 0.4, -0.2, z * 2.2]], 0.045, 10), DARK, { top: RED }); const g = new THREE.Group(); g.add(l.build({ outline: 0.016 })); g.position.set(s * 0.36, 0.24, (i - 0.8) * 0.2); g.userData = { s, i }; body.add(g); legs.push(g); }
  const claws = [-1, 1].map(s => { const c = new Builder(); c.add(G.tube([[0, 0, 0], [s * 0.2, 0.08, 0.1], [s * 0.24, 0.14, 0.26]], 0.055, 8), DARK, { top: RED }); c.add(G.ball(0.16, 20), RED, { p: [s * 0.24, 0.16, 0.38], s: [0.85, 0.7, 1.1], top: LIGHT }); for (const k of [-1, 1]) c.add(G.cone(0.075, 0.24, 14), k > 0 ? RED : LIGHT, { p: [s * 0.24 + k * 0.08, 0.16, 0.57], r: [Math.PI / 2, 0, -k * 0.28] }); const g = new THREE.Group(); g.add(c.build({ outline: 0.018 })); g.position.set(s * 0.34, 0.3, 0.2); body.add(g); return g; });
  const st = { walk: 0, hop: 0, tap: 0 };
  root.userData = { st, hop() { st.hop = 0.45; }, tap(sec = 1.2) { st.tap = sec; },
    tick(t, dt, speed = 0) { st.walk += (Math.min(1, speed / 1.2) - st.walk) * Math.min(1, dt * 10); const w = st.walk; legs.forEach(l => { const { s, i } = l.userData, ph = t * 22 + i * 2.1 + (s > 0 ? 1.5 : 0); l.rotation.z = s * (0.04 + w * 0.32 * Math.max(0, Math.sin(ph))); l.rotation.y = w * 0.35 * Math.cos(ph); });
      st.hop = Math.max(0, st.hop - dt); st.tap = Math.max(0, st.tap - dt); const h = st.hop / 0.45; body.position.y = Math.sin(h * Math.PI) * 0.45 + 0.02 * Math.sin(t * 3) + w * 0.03 * Math.abs(Math.sin(t * 22)); body.rotation.z = w * 0.06 * Math.sin(t * 22);
      claws.forEach((c, i) => { const k = st.tap > 0 && i === 1 ? Math.abs(Math.sin(t * 12)) : 0; c.rotation.x = -0.12 * Math.sin(t * 2 + i) + k * 0.7; c.rotation.y = (i ? -1 : 1) * 0.12 * Math.sin(t * 1.6); }); } };
  return softEdge(root, 1.3);
}

/* the tip is at 0,0,0 and the stick runs up +y */
export const STICK = 3.5;
export function makeStick() {
  const b = new Builder(), W = 0x8a6238, T = 0xb88a55;
  b.add(new THREE.CylinderGeometry(0.075, 0.035, STICK * 0.76, 9), W, { p: [0, STICK * 0.38, 0], top: T });
  b.add(G.tube([[0, STICK * 0.74, 0], [0.05, STICK * 0.86, 0], [0.24, STICK, 0]], 0.062, 8), T); b.add(G.tube([[0, STICK * 0.72, 0], [-0.1, STICK * 0.84, 0], [-0.15, STICK * 0.93, 0.03]], 0.05, 8), T);
  return b.build({ outline: 0.018 });
}
