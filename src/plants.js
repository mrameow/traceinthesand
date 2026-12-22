/* plants.js — trees and leaves (same art as Kampung Word Explorer) */
import * as THREE from 'three';
import { G, Builder, mergeGeometries, rng, clamp, canvasTex } from './art.js';
export const clock = { value: 0 };

/* wind for anything leafy; normals are never flipped so foliage stays soft */
export function windy(mat, amount = 0.05, instanced = true) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = clock;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { ${instanced ? 'vec3 ip=instanceMatrix[3].xyz;' : 'vec3 ip=modelMatrix[3].xyz;'} float k=max(0.,position.y)*${amount.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;');
  };
  mat.customProgramCacheKey = () => 'windy' + amount + instanced;
  return mat;
}
/* one curved leaf blade: [length, width, droop] with a pale midrib */
function blade(len, wid, droop, base, tip, { seg = 5, notch = 0, yaw = 0, pitch = 0.6, y = 0, twist = 0 } = {}) {
  const pos = [], col = [], idx = [], cb = new THREE.Color(base), ct = new THREE.Color(tip), c = new THREE.Color();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = pitch - droop * t * t, r = len * t;
    const px = r * Math.cos(a * 0.85), py = y + r * Math.sin(a) * 0.9;
    let w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)), 0.75) * (i === seg ? 0.05 : 1);
    if (notch && i % 2) w *= 1 - notch;
    c.copy(cb).lerp(ct, t * 0.9);
    for (const s of [-1, 0, 1]) { pos.push(px, py - Math.abs(s) * w * 0.25, s * w); const k = s ? 1 : 1.18; col.push(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)); }
    if (i) { const q = (i - 1) * 3; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4, q + 1, q + 4, q + 2, q + 2, q + 4, q + 5); }
  }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  if (twist) g.rotateX(twist);
  g.rotateY(yaw); g.computeVertexNormals();
  /* light them from above: keeps thin leaves bright and even */
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { const s = n.getY(i) < 0 ? -1 : 1; n.setXYZ(i, n.getX(i) * s * 0.6, Math.abs(n.getY(i)) + 0.5, n.getZ(i) * s * 0.6 + 0.2); }
  g = g.toNonIndexed(); return g;
}
export const strip = (b) => { const g = b.geometry(); return g; };

export const plantGeo = {
  fern() { const R = rng(2), a = []; for (let i = 0; i < 11; i++) a.push(blade(1 + R() * 0.35, 0.17, 1.5 + R() * 0.5, 0x3d7a2c, 0x8cc04a, { seg: 9, notch: 0.55, yaw: i * 0.571 + R() * 0.3, pitch: 1.0 + R() * 0.25 })); return mergeGeometries(a); },
  grass() { const R = rng(3), a = []; for (let i = 0; i < 8; i++) a.push(blade(0.4 + R() * 0.3, 0.035, 0.7, 0x4f8a30, 0xa8cf5a, { seg: 3, yaw: R() * 6.28, pitch: 1.2 + R() * 0.25 })); return mergeGeometries(a); },
  broad() { const R = rng(5), a = []; for (let i = 0; i < 9; i++) a.push(blade(0.75 + R() * 0.3, 0.26, 1.2, 0x2f6b34, 0x6fae44, { seg: 5, yaw: i * 0.72, pitch: 0.85 + R() * 0.4 })); return mergeGeometries(a); },
  crop() { const R = rng(15), a = []; for (let i = 0; i < 6; i++) a.push(blade(0.7 + R() * 0.3, 0.26, 1.2, 0x3f7d34, 0x86bf4c, { seg: 2, yaw: i * 1.05, pitch: 0.95 + R() * 0.3 })); return mergeGeometries(a); },
  banana() {
    const R = rng(6), a = [], b = new Builder();
    b.add(G.cyl(0.11, 0.18, 1.7, 9), 0x8a9a4a, { p: [0, 0.85, 0], top: 0x9ab552 }); b.add(G.cyl(0.185, 0.2, 0.5, 9), 0x7a5a34, { p: [0, 0.25, 0] });
    a.push(strip(b)); for (let i = 0; i < 9; i++) a.push(blade(1.5 + R() * 0.5, 0.3, 1.5 + R() * 0.6, 0x4a9235, 0x9fd052, { seg: 8, notch: 0.12, yaw: i * 0.7 + R() * 0.3, pitch: 0.95 + R() * 0.5, y: 1.62 }));
    a.forEach(g => { delete g.attributes.uv; }); return mergeGeometries(a);
  },
  palm() {
    const R = rng(7), a = [], b = new Builder();
    for (let i = 0; i < 9; i++) b.add(G.cyl(0.115 - i * 0.004, 0.14 - i * 0.004, 0.5, 8), i % 2 ? 0x94744a : 0xa8875a, { p: [Math.sin(i * 0.16) * 0.35, 0.25 + i * 0.47, 0] });
    a.push(strip(b)); for (let i = 0; i < 13; i++) { const g = blade(1.9 + R() * 0.4, 0.27, 2.0 + R() * 0.6, 0x3f8432, 0x92c74c, { seg: 11, notch: 0.6, yaw: i * 0.483, pitch: 0.9 + R() * 0.45, y: 0 }); g.translate(0.35, 4.3, 0); a.push(g); }
    return mergeGeometries(a);
  },
  bamboo() {
    const R = rng(8), a = [], b = new Builder();
    for (let k = 0; k < 7; k++) {
      const an = R() * 6.28, rr = 0.1 + R() * 0.42, x = Math.cos(an) * rr, z = Math.sin(an) * rr, lean = [x * 0.16, z * 0.16], H = 9 + R() * 3 | 0, col = [0x86a83e, 0x9ab84a, 0x789a38][k % 3];
      for (let i = 0; i < H; i++) { const y = i * 0.55; b.add(G.cyl(0.062, 0.066, 0.53, 6), col, { p: [x + lean[0] * y, y + 0.27, z + lean[1] * y] }); b.add(G.cyl(0.076, 0.076, 0.045, 5), 0xc3cf7e, { p: [x + lean[0] * y, y + 0.54, z + lean[1] * y] });
        if (i > 4) for (let q = 0; q < 3; q++) { const g = blade(0.7 + R() * 0.35, 0.065, 1.2, 0x5a962f, 0xa9d158, { seg: 3, yaw: R() * 6.28, pitch: 0.5 + R() * 0.4 }); g.translate(x + lean[0] * y, y + 0.5, z + lean[1] * y); a.push(g); } }
    }
    a.push(strip(b)); return mergeGeometries(a);
  },
};
/* fluffy painted tree crown: leaf-cluster cards on spheres, lit as one soft ball */
export function crownGeo(seed, blobs, cards) {
  const R = rng(seed), pos = [], nor = [], uv = [], col = [], lo = new THREE.Color(0x2f6a35), hi = new THREE.Color(0xa6d054), c = new THREE.Color(), q = new THREE.Quaternion(), v = new THREE.Vector3(), n = new THREE.Vector3(), zx = new THREE.Vector3(0, 0, 1);
  let ymin = 9, ymax = -9; blobs.forEach(b => { ymin = Math.min(ymin, b[1] - b[3]); ymax = Math.max(ymax, b[1] + b[3]); });
  blobs.forEach(([bx, by, bz, br]) => { for (let i = 0; i < cards; i++) {
    const y = 1 - 2 * (i + 0.5) / cards, r = Math.sqrt(1 - y * y), th = i * 2.39996 + seed; n.set(Math.cos(th) * r, y, Math.sin(th) * r);
    q.setFromUnitVectors(zx, v.copy(n).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.9)).normalize());
    const s = br * (0.62 + R() * 0.25), rot = R() * 6.28, ca = Math.cos(rot) * s, sa = Math.sin(rot) * s;
    const quad = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of quad) { v.set(a * ca - b * sa, a * sa + b * ca, 0).applyQuaternion(q).addScaledVector(n, br * 0.72); const py = by + v.y; pos.push(bx + v.x, py, bz + v.z); nor.push(n.x, n.y * 0.9 + 0.35, n.z); uv.push((a + 1) / 2, (b + 1) / 2); c.copy(lo).lerp(hi, Math.pow(clamp((py - ymin) / (ymax - ymin)), 1.2)); col.push(c.r, c.g, c.b); }
  } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
export const leafTex = () => { const R = rng(21); return canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 46, v = 190 + R() * 65 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.save(); x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); x.rotate(a + R() * 1.4); x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(0, -9, 15, 0); x.quadraticCurveTo(0, 9, -14, 0); x.fill(); x.restore(); } }); };

export function scatter(geo, mat, list, { shadow = false, tint = 0.15 } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color(), R = rng(list.length + 7);
  list.forEach(([x, z, s = 1, ry = R() * 6.28, y = null, sy = 1], i) => { o.position.set(x, y ?? 0, z); o.rotation.set(0, ry, 0); o.scale.set(s, s * sy, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const k = 1 - tint + R() * tint * 2; c.setRGB(k * (0.96 + R() * 0.1), k, k * (0.9 + R() * 0.12)); m.setColorAt(i, c); });
  m.castShadow = shadow; m.receiveShadow = false; m.frustumCulled = false; m.raycast = () => {}; return m;
}

