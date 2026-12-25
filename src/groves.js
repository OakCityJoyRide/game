// Every tree on screen, drawn as cheaply as it can be without anyone noticing. Detail is chosen tree by tree instead of block by block:
//   picture: full trees close by and in view (near), the blocks' own lighter copies for everything farther off
//   shadows: each of the sun's three layers gets only the trees that can throw a shadow into it, and the outer two get lighter copies
// Layers: 1 is the picture only; 2, 3 and 4 are the sun's three shadow layers. Anything left on 0 is in all of them.
import * as THREE from 'three'; import { treeMat, treeDepth } from './trees.js';
export const ONLY = (o, ...L) => { o.layers.mask = 0; for (const l of L) o.layers.enable(l); return o; };
const pool = (scene, layer, cast) => ({ m: null, layer, cast, scene, n: 0 });
export class Groves {
  constructor(scene, kit) { this.kit = kit; const five = (l, c) => kit.map(() => pool(scene, l, c)); this.P = five(1, false); this.S = [five(2, true), five(3, true)]; this.L = []; this.x = 1e9; this.z = 0; this.dirty = true; this.F = new THREE.Frustum(); this.M = new THREE.Matrix4(); this.s = new THREE.Sphere(); }
  // one block's trees of one kind. all: every tree; what im (the picture) shows is that minus the ones drawn in full
  add(G, k, all, col, n, sphere) {
    const im = new THREE.InstancedMesh(this.kit[k][1], treeMat, n), sh = new THREE.InstancedMesh(this.kit[k][2], treeMat, n); im.instanceMatrix.array.set(all); im.instanceColor = new THREE.InstancedBufferAttribute(col.slice(), 3); sh.instanceMatrix = new THREE.InstancedBufferAttribute(all, 16);
    ONLY(im, 1); ONLY(sh, 4); sh.castShadow = true; sh.customDepthMaterial = treeDepth; im.boundingSphere = sh.boundingSphere = sphere; im.userData.k = k; im.userData.g = { k, all, col, n, sh, near: new Uint8Array(n), any: false }; G.add(im, sh); this.dirty = true; return im;
  }
  pack(im) { const g = im.userData.g, A = im.instanceMatrix.array, C = im.instanceColor.array; let j = 0; for (let i = 0; i < g.n; i++) { if (g.near[i]) continue; A.set(g.all.subarray(i * 16, i * 16 + 16), j * 16); C.set(g.col.subarray(i * 3, i * 3 + 3), j * 3); j++; } im.count = j; im.visible = j > 0; im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true; }
  hide(ch, x, z) { for (const im of ch.tr) { const g = im.userData.g, a = g.all; for (let i = 0; i < g.n; i++) if (Math.abs(a[i * 16 + 12] - x) < .06 && Math.abs(a[i * 16 + 14] - z) < .06) { const o = i * 16; a[o] = a[o + 5] = a[o + 10] = a[o + 2] = a[o + 8] = 0; g.sh.instanceMatrix.needsUpdate = true; this.pack(im); return true; } } return false; }
  // which trees are close, looked at again every few metres
  settle(chunks, x, z, R, half) {
    if (!this.dirty && Math.hypot(x - this.x, z - this.z) < 4) return; this.x = x; this.z = z; this.dirty = false; const L = this.L = [], far = Math.max(R + 8, 210);
    for (const ch of chunks.values()) { const e = Math.hypot(Math.max(0, Math.abs(ch.x - x) - half), Math.max(0, Math.abs(ch.z - z) - half)); if (e > far) { for (const im of ch.tr) { const g = im.userData.g; if (g.any) { g.near.fill(0); g.any = false; this.pack(im); } } continue; }
      for (const im of ch.tr) { const g = im.userData.g, a = g.all; let ch_ = false; g.any = false; for (let i = 0; i < g.n; i++) { const o = i * 16, H = a[o + 5]; if (!H) { continue; } const d = Math.hypot(a[o + 12] - x, a[o + 14] - z), n = d < R + (g.near[i] ? 8 : 0) ? 1 : 0; if (n !== g.near[i]) { g.near[i] = n; ch_ = true; } if (n) g.any = true; if (d < far) L.push(g, i, n); } if (ch_) this.pack(im); } }
  }
  // hand one pool the trees of the list that a view can see
  fill(set, lod, F, nearOnly, tint) {
    const L = this.L, s = this.s, N = set.map(() => 0); for (let q = 0; q < L.length; q += 3) { if (nearOnly && !L[q + 2]) continue; const g = L[q], i = L[q + 1], o = i * 16, a = g.all, H = a[o + 5], w = Math.hypot(a[o], a[o + 2]); s.center.set(a[o + 12], a[o + 13] + H * .5, a[o + 14]); s.radius = Math.max(H * .56, w * .62) + .6; if (!F.intersectsSphere(s)) continue; const k = g.k, p = set[k]; let m = p.m; if (!m || N[k] >= m.instanceMatrix.count) { const old = m, cap = Math.max(96, (old?.instanceMatrix.count || 0) * 2); m = p.m = new THREE.InstancedMesh(this.kit[k][lod], treeMat, cap); if (old) { m.instanceMatrix.array.set(old.instanceMatrix.array); p.scene.remove(old); } if (tint) { m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); if (old) m.instanceColor.array.set(old.instanceColor.array); } old?.dispose(); m.frustumCulled = false; m.castShadow = p.cast; m.customDepthMaterial = treeDepth; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); ONLY(m, p.layer); p.scene.add(m); }
      const j = N[k]++, A = m.instanceMatrix.array; for (let c = 0; c < 16; c++) A[j * 16 + c] = a[o + c]; if (tint) { const C = m.instanceColor.array; C[j * 3] = g.col[i * 3]; C[j * 3 + 1] = g.col[i * 3 + 1]; C[j * 3 + 2] = g.col[i * 3 + 2]; } }
    set.forEach((p, k) => { const m = p.m; if (!m) return; m.count = N[k]; m.visible = N[k] > 0; if (!N[k]) return; const up = (a, w) => { a.clearUpdateRanges(); a.addUpdateRange(0, N[k] * w); a.needsUpdate = true; }; up(m.instanceMatrix, 16); if (tint) up(m.instanceColor, 3); });
  }
  frame(cam, lights) {
    if (this.off) { for (const p of [...this.P, ...this.S[0], ...this.S[1]]) if (p.m) p.m.visible = false; return; } // for pictures of the ground
    const F = this.F; this.fill(this.P, 0, F.setFromProjectionMatrix(this.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)), true, true);
    for (let i = 0; i < 2; i++) { const l = lights[i], h = l.shadow; if (h.autoUpdate === false && !h.needsUpdate) continue; l.updateMatrixWorld(); l.target.updateMatrixWorld(); const c = h.camera; c.position.setFromMatrixPosition(l.matrixWorld); this.t ||= new THREE.Vector3(); c.lookAt(this.t.setFromMatrixPosition(l.target.matrixWorld)); c.updateMatrixWorld(); this.fill(this.S[i], i, F.setFromProjectionMatrix(this.M.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)), false, false); }
  }
}
