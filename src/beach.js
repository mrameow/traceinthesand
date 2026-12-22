/* beach.js — the river bank, seen straight from above, close to the sand: sand that can be written in, moving water, stones and leaves.
   The groove is a height picture (a canvas). The sand reads it and works out its own light and shade. */
import * as THREE from 'three';
import { G, Builder, rng, RAMP } from './art.js';
import { shell } from './pictures.js';
import { SHELL_COLORS } from './shapes.js';
import { plantGeo, scatter, windy, clock } from './plants.js';

export const PAGE = [7.4, 7.4], PX = 768; /* the part of the sand that can be written on (wide, long), and its picture size. A word gets a wider page */
export const SHORE = -3.1; /* the edge of the river */
const GROOVE = 0.84;               /* full width of a groove with its rims */

/* side view of a groove: low in the middle, a small rim on both sides */
const profile = (r) => r < 0.6 ? -Math.pow(Math.cos(r / 0.6 * Math.PI / 2), 0.7) : 0.42 * Math.sin((r - 0.6) / 0.4 * Math.PI);
const PASS = Array.from({ length: 30 }, (_, i) => { const r = 1 - (i + 0.5) / 30, v = Math.round(255 * (0.5 + 0.5 * profile(r))); return [1 - i / 30, `rgb(${v},${v},${v})`]; });
function sheet() { const c = document.createElement('canvas'); c.width = c.height = PX; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; const s = { x, t, wide(n) { if (c.width !== n) { c.width = n; t.dispose(); } }, clear() { x.fillStyle = 'rgb(128,128,128)'; x.fillRect(0, 0, c.width, PX); t.needsUpdate = true; } }; s.clear(); return s; }

const HEAD = /* glsl */`
uniform float uT, uShore, uWet, uDig, uGuide, uCalm; uniform vec4 uPage, uRule; uniform vec3 uRuleX; uniform sampler2D tDig, tGuide; varying vec3 vP;
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
vec2 pageUv(vec2 p){ vec2 q = (p - uPage.xy) / uPage.zw + .5; return vec2(q.x, 1. - q.y); }
float inPage(vec2 u){ vec2 a = smoothstep(vec2(0.), vec2(.02), u) * smoothstep(vec2(0.), vec2(.02), 1.-u); return a.x*a.y; }
vec2 crumb(vec2 p){ return p + (vec2(vn(p*7.), vn(p*7.+31.)) - .5) * .085 + (vec2(vn(p*21.), vn(p*21.+11.)) - .5) * .035; }
/* one line of the handwriting page */
float rule(vec2 p, float z){ return smoothstep(.036, .02, abs(p.y - z + (vn(p*6.) - .5) * .02)); }
float dug(vec2 p){ vec2 u = pageUv(crumb(p)); return (texture2D(tDig, u).r - .502) * 2. * uDig * inPage(u); }
float drawn(vec2 p){ vec2 u = pageUv(crumb(p)); return (texture2D(tGuide, u).r - .502) * 2. * uGuide * inPage(u); }
float high(vec2 p){ return dug(p) + drawn(p) * .42 + (vn(p*3.1) - .5) * .05; }
float line(float x){ return uCalm * (.55 * sin(x*.42 + 1.1) + .35 * sin(x*1.05 - .6) + (vn(vec2(x*.9, 4.)) - .5) * .5); }
float shoreAt(vec2 p){ return uShore + line(p.x) + .13 * sin(uT*.7 + p.x*.5); }
`;
const NORMAL = /* glsl */`
{ vec2 p = vP.xz; float e = .035; float hx = high(p+vec2(e,0.)) - high(p-vec2(e,0.)), hz = high(p+vec2(0.,e)) - high(p-vec2(0.,e));
  float dry = smoothstep(-.25, .25, p.y - shoreAt(p)); normal = normalize((viewMatrix * vec4(normalize(vec3(-hx*3.1*dry, 1., -hz*3.1*dry)), 0.)).xyz); }
`;
const COLOR = /* glsl */`
{ vec2 p = vP.xz; float d = p.y - shoreAt(p), big = vn(p*.33 + 7.);
  vec3 sand = mix(vec3(.905,.735,.47), vec3(.985,.86,.61), big);
  sand *= 1. - .05 * smoothstep(.45, .75, vn(vec2(p.x*.35 + p.y*.2, p.y*1.5)));
  float g = h2(floor(p*34.)); sand *= 1. - .13*step(.955, g) + .08*step(g, .03);
  float H = dug(p), Q = drawn(p);
  sand = mix(sand, vec3(.76,.53,.29), smoothstep(.12, .5, -Q) * .80); sand += .11 * clamp(Q*2.2, 0., 1.);
  sand = mix(sand, vec3(.43,.26,.125), clamp(-H*1.25, 0., 1.) * .80); sand += .09 * clamp(H*2.2, 0., 1.);
  /* the four lines: blue, red, red, blue. A groove cuts through them */
  float on = uRuleX.z * smoothstep(uRuleX.y, uRuleX.y - .06, abs(p.x - uRuleX.x)) * (1. - smoothstep(.12, .4, -H));
  sand = mix(sand, vec3(.13,.40,.72), max(rule(p, uRule.x), rule(p, uRule.w)) * on * .9); sand = mix(sand, vec3(.84,.20,.13), max(rule(p, uRule.y), rule(p, uRule.z)) * on * .9);
  float wet = max(smoothstep(1.25, .0, d), smoothstep(.35, -.35, p.y - uWet - line(p.x)));
  sand *= mix(vec3(1.), vec3(.80,.77,.74), wet);
  /* water: clear at the edge, blue-green further out, with big soft facets */
  float dp = max(0., -d); vec2 q = p + vec2(sin(uT*.35 + p.y*.6), cos(uT*.3 + p.x*.5)) * .22; vec2 c = floor(vec2(q.x*.62 + q.y*.36, q.y*.95 - q.x*.2)); vec2 f = fract(vec2(q.x*.62 + q.y*.36, q.y*.95 - q.x*.2));
  float facet = h2(c + step(f.x, f.y) * 17.); vec3 deep = mix(vec3(.30,.72,.68), vec3(.10,.47,.58), smoothstep(.6, 4.5, dp)); deep *= .95 + .11 * facet;
  vec3 water = mix(sand * vec3(.80,.97,.90), deep, .34 + .64 * smoothstep(0., 1.3, dp));
  float br = vn(p*2.6 + uT*.12), t2 = uT*.16;
  float foam = smoothstep(.17, .1, abs(d + .06)) * smoothstep(.12, .3, br + .22);
  for (int i = 0; i < 3; i++) { float k = fract(t2 + float(i)/3.); float at = -4.6 * (1.-k) - .25; float w = .06 + .05*k; foam = max(foam, smoothstep(w, w*.4, abs(d - at + (vn(vec2(p.x*.8 + float(i)*9., uT*.1))-.5)*1.1)) * smoothstep(.42, .62, vn(vec2(p.x*.55 + float(i)*13., float(i)*3. + uT*.05))) * sin(k*3.1416)); }
  water = mix(water, vec3(1.,.985,.93), foam * .92);
  water += vec3(1.,.86,.55) * .5 * smoothstep(.93, .97, vn(p*vec2(3.2,7.) + vec2(uT*.35, uT*.2))) * smoothstep(1., 3., dp);
  diffuseColor.rgb = mix(water, sand, smoothstep(-.03, .03, d)); }
`;

export function buildBeach(scene) {
  scene.background = new THREE.Color(0x3b93a5);
  const dig = sheet(), guide = sheet();
  const U = { uT: { value: 0 }, uShore: { value: SHORE }, uWet: { value: -20 }, uDig: { value: 1 }, uGuide: { value: 0 }, uCalm: { value: 1 }, uRule: { value: new THREE.Vector4() }, uRuleX: { value: new THREE.Vector3() }, uPage: { value: new THREE.Vector4(0, 0, ...PAGE) }, tDig: { value: dig.t }, tGuide: { value: guide.t } };
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, U);
    s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = HEAD + s.fragmentShader.replace('#include <color_fragment>', COLOR).replace('#include <normal_fragment_maps>', NORMAL); };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(70, 50), mat); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  /* late afternoon: low gold sun from the top left, long soft shadows */
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0xc79a68, 1.75));
  const sun = new THREE.DirectionalLight(0xffdca0, 2.35); sun.position.set(-7.5, 9.5, -5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 11, bottom: -11, near: 1, far: 32 }); scene.add(sun, sun.target);

  /* ---- things on the bank ---- */
  const R = rng(11), put = (m, x, z, ry = 0, s = 1, y = 0) => { m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); m.userData.out = Math.abs(x) - (s > 1 ? 1 : 0.3); props.push(m); scene.add(m); return m; }, props = [];
  const rock = (seed, col, top) => { const b = new Builder(); b.add(G.rock(1, seed, 1), col, { s: [1, 0.72, 0.86], top, flat: true }); return b.build({ outline: 0.035 }); };
  /* big stones stand in the water, away from the writing */
  const rings = [];
  for (const [x, z, s, k] of [[-4.9, -3.75, 0.5, 1], [-3.95, -4.25, 0.3, 2], [-6.6, -3.9, 0.7, 3], [4.1, -4.0, 0.45, 4], [5.0, -3.6, 0.28, 5], [7.0, -3.9, 0.8, 6], [-1.6, -5.9, 0.6, 7], [2.2, -6.8, 0.9, 8]]) {
    put(rock(k, 0x8f857a, 0xcfc2ad), x, z, k, s, 0.12);
    const r = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.16, 40), new THREE.MeshBasicMaterial({ color: 0xfff8e8, transparent: true, opacity: 0.8, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(x, 0.02, z); r.userData = { s, k }; scene.add(r); rings.push(r);
  }
  /* small pebbles near the edges only, so they are never taken for part of a letter */
  const near = new Builder(), far = new Builder(); for (let i = 0; i < 46; i++) { const side = R() < 0.5 ? -1 : 1, x = side * (4.3 + R() * 6), z = -1.8 + R() * 8, s = 0.07 + R() * 0.17; (Math.abs(x) < 6.6 ? near : far).add(G.rock(s, i, 1), [0xa49a8a, 0x8d8478, 0xc4b59b, 0xb08a66][i % 4], { p: [x, s * 0.3, z], s: [1, 0.65, 0.85], flat: true }); } for (const [b, out] of [[near, 4.1], [far, 6.4]]) { const m = b.build({ outline: 0.014 }); m.userData.out = out; props.push(m); scene.add(m); }
  /* a few little shells at the sides */
  for (const [i, [x, z, r]] of [[-4.9, 3.1, 0.5], [5.0, 2.4, -0.7], [-6.2, 0.2, 2.2], [6.0, 0.4, 1.1], [4.5, -1.9, -0.3], [-4.6, -1.9, 0.9], [-5.6, 5.2, 0.3], [5.9, 4.6, -0.4]].entries()) put(shell(SHELL_COLORS[i % 5], 2).build({ outline: 0.07 }), x, z, r, 0.17);
  /* driftwood */
  const wood = (forked) => { const b = new Builder(); b.add(G.tube([[-0.9, 0.1, 0.1], [-0.3, 0.13, -0.03], [0.35, 0.12, 0.04], [0.95, 0.1, -0.12]], 0.1, 14), 0x8a6238, { top: 0xb88a55 }); if (forked) { b.add(G.tube([[0.2, 0.12, 0.02], [0.55, 0.16, 0.28], [0.85, 0.12, 0.5]], 0.065, 10), 0x8a6238, { top: 0xb88a55 }); b.add(G.tube([[0.55, 0.12, -0.02], [0.8, 0.15, -0.3]], 0.05, 8), 0x8a6238); } return b.build({ outline: 0.02 }); };
  put(wood(true), 5.6, -0.9, 0.45, 1.1); put(wood(false), -5.9, -1.3, -0.35, 1.05);
  /* forest leaves lean in at the edges */
  const leafy = windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide }), 0.05), leaves = (k, list) => scene.add(scatter(plantGeo[k](), leafy, list, { tint: 0.1, shadow: true }));
  leaves('fern', [[-8.4, 0.9, 1.15], [8.2, 1.5, 1.15], [-7.6, 4.6, 1.2], [7.7, 5.0, 1.2], [3.9, 7.6, 1.1], [-3.8, 7.7, 1.1]]); leaves('broad', [[-9, 2.7, 1.3], [8.8, 3.3, 1.3], [8.1, -1.2, 1.1], [-8.3, -1.3, 1.1]]);

  /* ---- writing ---- */
  const P = (p) => [((p[0] - U.uPage.value.x) / U.uPage.value.z + 0.5) * dig.x.canvas.width, ((p[1] - U.uPage.value.y) / PAGE[1] + 0.5) * PX];
  function carve(s, lines, width = GROOVE) { const c = s.x; s.clear(); c.lineCap = c.lineJoin = 'round'; const L = lines.filter(l => l.length).map(l => l.map(P)); if (!L.length) return;
    for (const [w, col] of PASS) { c.strokeStyle = col; c.lineWidth = Math.max(1, w * width / PAGE[1] * PX); for (const l of L) { c.beginPath(); c.moveTo(...l[0]); if (l.length === 1) c.lineTo(l[0][0] + 0.01, l[0][1]); for (let i = 1; i < l.length; i++) c.lineTo(...l[i]); c.stroke(); } } s.t.needsUpdate = true; }
  return {
    U, sun, ground, shore: SHORE,
    page(x, z, wide = PAGE[0]) { const n = Math.round(PX * wide / PAGE[1]); dig.wide(n); guide.wide(n); U.uPage.value.set(x, z, wide, PAGE[1]); this.clear(); },
    /* the handwriting page: z of the four lines, the middle and half the length. No list = no lines */
    rules(z, x = 0, half = 0) { U.uCalm.value = z ? 0.2 : 1; this.shore = U.uShore.value = z ? Math.min(SHORE, z[0] - 0.35) : SHORE; /* the water stays off the top line */ for (const o of props) o.visible = !z || o.userData.out > Math.max(half - x, half + x) + 0.7 || o.position.z < SHORE; /* nothing lies on the lines */ U.uRuleX.value.set(x, half, z ? 1 : 0); if (z) U.uRule.value.set(...z); },
    dig: (lines, width) => carve(dig, lines, width), guide: (lines, width) => carve(guide, lines, width),
    clear() { dig.clear(); guide.clear(); U.uDig.value = 1; U.uGuide.value = 0; },
    tick(t) { U.uT.value = clock.value = t; rings.forEach((r) => { const u = (t * 0.28 + r.userData.k * 0.37) % 1; r.scale.setScalar(r.userData.s * (1 + u * 0.42)); r.material.opacity = 0.75 * Math.sin(u * Math.PI); }); },
  };
}

/* small pale pebbles laid along a letter: the "dots" to follow */
export function makeDots(scene, max = 90) {
  const g = new THREE.SphereGeometry(0.095, 12, 8); g.scale(1, 0.7, 1); const m = new THREE.InstancedMesh(g, new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: RAMP }), max), o = new THREE.Object3D(); let P = [], size = 1; m.castShadow = true; m.frustumCulled = false; m.count = 0; scene.add(m);
  return { set(list, big = 1) { size = big; P = list.map(p => ({ x: p[0], z: p[1], key: p[2], s: 0, want: 1 })); m.count = Math.min(max, P.length); }, hide(fn) { for (const p of P) if (fn(p.key)) p.want = 0; }, tick(dt) { P.slice(0, max).forEach((p, i) => { p.s += (p.want - p.s) * Math.min(1, dt * 9); o.position.set(p.x, 0.05, p.z); o.scale.setScalar(Math.max(0.001, p.s * size)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }, get size() { return P.filter(p => p.want).length; } };
}

/* arrows on the sand: at the start of a stroke and wherever the finger must turn or go back */
export function makeArrows(scene, max = 12) {
  const b = new Builder(); b.add(G.slab([[-0.3, 0.075], [0.02, 0.075], [0.02, 0.24], [0.36, 0], [0.02, -0.24], [0.02, -0.075], [-0.3, -0.075]], 0.07, 0.015), 0x1f86d6, { r: [-Math.PI / 2, 0, 0] });
  const first = b.build({ outline: 0.045, outlineColor: 0xffffff }), all = Array.from({ length: max }, (_, i) => { const m = i ? first.clone() : first; m.castShadow = false; m.children.forEach(c => { c.castShadow = false; }); m.visible = false; scene.add(m); return m; }); let P = [], size = 1;
  return { set(list, big = 1) { size = big; P = list.slice(0, max).map(p => ({ ...p, s: 0, want: 0 })); all.forEach((m, i) => { m.visible = false; if (P[i]) m.rotation.y = -P[i].a; }); }, show(fn) { for (const p of P) p.want = fn(p) ? 1 : 0; },
    tick(t, dt) { P.forEach((p, i) => { p.s += (p.want - p.s) * Math.min(1, dt * 12); const m = all[i], go = 0.07 * size * Math.sin(t * 5); m.visible = p.s > 0.03; m.scale.setScalar(p.s * size); m.position.set(p.x + Math.cos(p.a) * go, 0.16, p.z + Math.sin(p.a) * go); }); }, get list() { return P; } };
}
