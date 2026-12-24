// Signature streets: roads whose real cross-section was measured from straightened aerial photos .
// Pulls the two one-way halves apart to their real spacing, sets lane and parking widths, and works out the raised median between them.
export const CORR = {
  'Hillsborough Street': { x0: -3765, x1: -1985, half: (hw) => hw >= 5 ? 3.65 : 3.3, med: 1.1,
    // pavement beyond the curb, by side and x: [from, to, width, kind, gap from curb]
    N: [[-2175, -1950, 5], [-2345, -2175, 4.2], [-2710, -2345, 5.2], [-3255, -2710, 4.6], [-3378, -3255, 7.2], [-3585, -3378, 4], [-3800, -3585, 1.7, 'conc', 1.3]],
    S: [[-2175, -1950, 3.2], [-2540, -2175, 2.9], [-2800, -2540, 2.7], [-3125, -2800, 3.6], [-3180, -3125, 9], [-3265, -3180, 5], [-3425, -3265, 6.4], [-3575, -3425, 4.6], [-3800, -3575, 1.8, 'conc', .2]] } };
import { RINGS, STREET } from './hillsborough.js';
const inR = (C, x) => x > C.x0 && x < C.x1;
export function tuneRoads(W, X, Z) {
  const D = W.D, eo = W.eo, sig = W.sig = new Map(), X0 = X.slice(), Z0 = Z.slice();
  for (const [name, C] of Object.entries(CORR)) {
    const id = W.strs.indexOf(name), E = []; for (let e = 0; e < W.nE; e++) if (D.rname[e] === id && D.rfl[e] & 2 && !(D.rfl[e] & 1) && D.rc[e] <= 7 && inR(C, X0[eo[e]]) && inR(C, X0[eo[e + 1] - 1])) E.push(e);
    for (const e of E) sig.set(e, { C, hw: C.half(D.rw[e] / 100) });
    const node = new Map(), dir = (i, a, b) => { const p = Math.max(a, i - 1), q = Math.min(b, i + 1), dx = X0[q] - X0[p], dz = Z0[q] - Z0[p], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; };
    for (const e of E) { const a = eo[e], b = eo[e + 1] - 1, hw = sig.get(e).hw; for (let i = a; i <= b; i++) {
      const [ux, uz] = dir(i, a, b); let g = 1e9, rx = 0, rz = 0, gh = hw;
      for (const f of E) { if (f === e) continue; for (let j = eo[f]; j < eo[f + 1] - 1; j++) { const dx = X0[j + 1] - X0[j], dz = Z0[j + 1] - Z0[j], L2 = dx * dx + dz * dz || 1e-6; if ((dx * ux + dz * uz) / Math.sqrt(L2) > -.6) continue; let t = ((X0[i] - X0[j]) * dx + (Z0[i] - Z0[j]) * dz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t; const px = X0[j] + dx * t - X0[i], pz = Z0[j] + dz * t - Z0[i], d = Math.hypot(px, pz); if (d < g) { g = d; rx = px; rz = pz; gh = sig.get(f).hw; } } }
      const T = hw + gh + C.med * 2, want = g > T ? g : Math.max(g, Math.min(T, T * g / 3.5)), s = g > .3 && g < 60 ? (want - g) / 2 : 0, mx = s ? -rx / g * s : 0, mz = s ? -rz / g * s : 0; X[i] += mx; Z[i] += mz;
      if (i === a || i === b) { const n = i === a ? D.ra[e] : D.rb[e], q = node.get(n) || [0, 0, 0]; q[0] += mx; q[1] += mz; q[2]++; node.set(n, q); } } }
    for (let e = 0; e < W.nE; e++) { if (D.rc[e] > 7) continue; for (const [n, i] of [[D.ra[e], eo[e]], [D.rb[e], eo[e + 1] - 1]]) { const q = node.get(n); if (q) { X[i] = X0[i] + q[0] / q[2]; Z[i] = Z0[i] + q[1] / q[2]; } } }
    for (const [n, q] of node) { D.nx[n] += Math.round(q[0] / q[2] * 20); D.nz[n] += Math.round(q[1] / q[2] * 20); }
    for (const e of E) { const hw = sig.get(e).hw, park = hw > 3.5; D.r_lb[e] = 0; D.r_lc[e] = 0; D.r_lf[e] = 1; D.rlw[e] = (park ? 3.9 : 3.8) * 50; D.rsh[e] = (hw * 2 - .4 - (park ? 3.9 : 3.8)) * 50; D.rtf[e] = 0; D.rtb[e] = 0; }
  }
}
// raised strip between the halves, broken only where a cross street really goes through
export function medians(W) {
  const D = W.D, S = W.slabs = [], a = {}, b = {}, sig = W.sig, side = new Map(); const E = [...sig.keys()]; if (!E.length) return;
  for (const e of E) { W.at(e, W.len[e] / 2, 0, a); for (const n of [D.ra[e], D.rb[e]]) { const q = side.get(n) || new Set(); q.add(a.dx < 0 ? 'N' : 'S'); side.set(n, q); } }
  const cross = new Set(); for (const [n, q] of side) for (let k = W.inc.start[n]; k < W.inc.start[n + 1]; k++) { const f = W.inc.items[k] >> 1; if (sig.has(f)) continue; const m = D.ra[f] === n ? D.rb[f] : D.ra[f], r = side.get(m); if (r && (r.size > 1 || q.size > 1 || [...r][0] !== [...q][0]) && W.len[f] < 30) { cross.add(n); cross.add(m); } }
  const lim = (e) => [cross.has(D.ra[e]) ? D.rzone[e * 2] / 8 : 0, W.len[e] - (cross.has(D.rb[e]) ? D.rzone[e * 2 + 1] / 8 : 0)];
  for (const e of E) { W.at(e, W.len[e] / 2, 0, a); if (a.dx > 0) continue; const C = sig.get(e), [v0, v1] = lim(e); if (v1 - v0 < 1) continue; const n = Math.max(1, Math.ceil((v1 - v0) / 2)); let pr = null;
    for (let i = 0; i <= n; i++) { W.at(e, v0 + (v1 - v0) * i / n, -C.hw, a); let bd = 1e9, q = null; for (const f of E) { if (f === e) continue; const i0 = W.eo[f], i1 = W.eo[f + 1] - 1; for (let j = i0; j < i1; j++) { const dx = W.px[j + 1] - W.px[j], dz = W.pz[j + 1] - W.pz[j], L2 = dx * dx + dz * dz || 1e-6; if (dx * a.dx + dz * a.dz > 0) continue; let t = ((a.x - W.px[j]) * dx + (a.z - W.pz[j]) * dz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.hypot(W.px[j] + dx * t - a.x, W.pz[j] + dz * t - a.z); if (d < bd) { bd = d; q = [f, W.ps[j] + (W.ps[j + 1] - W.ps[j]) * t]; } } }
      let cur = null; if (q) { const [f, v] = q, [w0, w1] = lim(f), h = sig.get(f).hw, w = bd - h; W.at(f, v, 0, b); if (w > .7 && w < 7 && v >= w0 - .5 && v <= w1 + .5) { const k = h / bd; cur = { x1: a.x, z1: a.z, y1: a.y, x2: b.x + (a.x - b.x) * k, z2: b.z + (a.z - b.z) * k, y2: b.y, w }; } }
      if (cur && pr) S.push([pr, cur]); pr = cur; } }
  const g = W.slabG = new Map(); S.forEach((s, i) => { const [p, q] = s, xs = [p.x1, p.x2, q.x1, q.x2], zs = [p.z1, p.z2, q.z1, q.z2]; for (let x = Math.floor(Math.min(...xs) / 16); x <= Math.floor(Math.max(...xs) / 16); x++) for (let z = Math.floor(Math.min(...zs) / 16); z <= Math.floor(Math.max(...zs) / 16); z++) { const k = x * 4096 + z; g.has(k) ? g.get(k).push(i) : g.set(k, [i]); } });
}
export function slabAt(W, x, z) { // height of the median top here, or null
  const l = W.slabG?.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)); if (!l) return null;
  for (const i of l) { const [p, q] = W.slabs[i], ax = (p.x1 + p.x2) / 2, az = (p.z1 + p.z2) / 2, bx = (q.x1 + q.x2) / 2 - ax, bz = (q.z1 + q.z2) / 2 - az, L2 = bx * bx + bz * bz || 1e-6, t = ((x - ax) * bx + (z - az) * bz) / L2; if (t < 0 || t > 1) continue; const u = Math.abs((x - ax) * bz - (z - az) * bx) / Math.sqrt(L2); if (u <= (p.w + (q.w - p.w) * t) / 2) { const y0 = (p.y1 + p.y2) / 2, y1 = (q.y1 + q.y2) / 2; return y0 + (y1 - y0) * t + .13; } } return null;
}
export const walkOf = (C, north, x) => (north ? C.N : C.S).find((r) => x >= r[0] && x < r[1]);
// polygons of paving beyond the curb: cb(points, kind)
export function walks(W, X, Z, ch, cb) {
  const o = {}, p = {}; for (const [e, { C, hw }] of W.sig) { const i0 = W.eo[e], i1 = W.eo[e + 1] - 1; if (Math.max(W.px[i0], W.px[i1]) < X - 20 || Math.min(W.px[i0], W.px[i1]) > X + ch + 20 || Math.max(W.pz[i0], W.pz[i1]) < Z - 30 || Math.min(W.pz[i0], W.pz[i1]) > Z + ch + 30) continue;
    const n = Math.max(1, Math.ceil(W.len[e] / 4)); for (let i = 0; i < n; i++) { const v0 = W.len[e] * i / n, v1 = W.len[e] * (i + 1) / n; W.at(e, (v0 + v1) / 2, 0, o); const r = walkOf(C, o.dx < 0, o.x); if (!r) continue; const a = hw + (r[4] ? r[4] : -.4), b = hw + (r[4] || 0) + r[2], P = []; for (const [v, u] of [[v0 - .15, a], [v1 + .15, a], [v1 + .15, b], [v0 - .15, b]]) { W.at(e, v, u, p); P.push([p.x, p.z]); } cb(P, r[3] || 'brick', e, v0); } }
}

// roundabouts: the circulating lane at its real width, laid on one even plane so the arcs meet cleanly
export function tuneRings(W, X, Y, Z) {
  const D = W.D, eo = W.eo, t = W.t, id = W.strs.indexOf(STREET); W.rings = []; W.ringE = new Map(); for (const [cx, cz, , rb, hw] of RINGS) {
    const E = [], P = []; for (let e = 0; e < W.nE; e++) { if (D.rc[e] > 7 || W.sig.has(e) || D.rname[e]) continue; let ok = true, r = 0; const a = eo[e], b = eo[e + 1]; for (let i = a; i < b && ok; i++) { const d = Math.hypot(X[i] - cx, Z[i] - cz); r += d; if (d < 9 || d > 20.5) ok = false; } if (!ok) continue; const q = r / (b - a), i = a, j = b - 1, l = Math.hypot(X[j] - X[i], Z[j] - Z[i]) || 1, m = (a + b) >> 1, dr = Math.abs(((X[j] - X[i]) * (X[m] - cx) + (Z[j] - Z[i]) * (Z[m] - cz)) / l / (Math.hypot(X[m] - cx, Z[m] - cz) || 1)); if (dr < .75) { E.push(e); P.push(q); } } if (!E.length) continue;
    const R = P.sort((a, b) => a - b)[P.length >> 1]; let n = 0, sx = 0, sz = 0, sy = 0, xx = 0, zz = 0, xz = 0, xy = 0, zy = 0; for (const e of E) for (let i = eo[e]; i < eo[e + 1]; i++) { const x = X[i] - cx, z = Z[i] - cz, y = Y[i]; n++; sx += x; sz += z; sy += y; xx += x * x; zz += z * z; xz += x * z; xy += x * y; zy += z * y; } const mx = sx / n, mz = sz / n, my = sy / n; xx -= n * mx * mx; zz -= n * mz * mz; xz -= n * mx * mz; xy -= n * mx * my; zy -= n * mz * my; const det = xx * zz - xz * xz || 1, bx = (xy * zz - zy * xz) / det, bz = (zy * xx - xy * xz) / det, ring = { x: cx, z: cz, R, hw, ra: R - hw + .15, rb, y: my - bx * mx - bz * mz, bx, bz }; W.rings.push(ring);
    const pl = (x, z) => ring.y + bx * (x - cx) + bz * (z - cz), mix = (y, x, z) => { const d = Math.hypot(x - cx, z - cz), F = R + hw + (rb > 7 ? 12 : 3), k = d < F ? 1 : Math.max(0, 1 - (d - F) / 20), s = k * k * (3 - 2 * k); return y + (pl(x, z) - y) * s; };
    for (const e of E) { W.ringE.set(e, hw); if (id >= 0) D.rname[e] = id; } for (let e = 0; e < W.nE; e++) if (!(D.rfl[e] & 1)) for (let i = eo[e]; i < eo[e + 1]; i++) if (Math.abs(X[i] - cx) < 56 && Math.abs(Z[i] - cz) < 56) Y[i] = mix(Y[i], X[i], Z[i]);
    const i0 = Math.floor((cx - 56 - W.x0) / t.cell), j0 = Math.floor((cz - 56 - W.z0) / t.cell), m = Math.ceil(112 / t.cell); for (let j = j0; j <= j0 + m; j++) for (let i = i0; i <= i0 + m; i++) { if (i < 0 || j < 0 || i >= t.w || j >= t.h) continue; const k = j * t.w + i, y = D.terr[k] * t.q; D.terr[k] = Math.round((mix(y + .06, W.x0 + i * t.cell, W.z0 + j * t.cell) - .06) / t.q); }
    // bring the ground up to the approach lanes so none of them stands proud
    const up = new Map(); for (let e = 0; e < W.nE; e++) { if (D.rfl[e] & 1 || D.rc[e] > 7) continue; const h = D.rw[e] / 100; for (let i = eo[e]; i < eo[e + 1] - 1; i++) { if (Math.abs(X[i] - cx) > 60 || Math.abs(Z[i] - cz) > 60) continue; const dx = X[i + 1] - X[i], dz = Z[i + 1] - Z[i], l2 = dx * dx + dz * dz || 1e-6, pad = h + 7; for (let j = Math.max(0, Math.floor((Math.min(Z[i], Z[i + 1]) - pad - W.z0) / t.cell)); j <= Math.min(t.h - 1, Math.ceil((Math.max(Z[i], Z[i + 1]) + pad - W.z0) / t.cell)); j++) for (let k = Math.max(0, Math.floor((Math.min(X[i], X[i + 1]) - pad - W.x0) / t.cell)); k <= Math.min(t.w - 1, Math.ceil((Math.max(X[i], X[i + 1]) + pad - W.x0) / t.cell)); k++) { const x = W.x0 + k * t.cell - X[i], z = W.z0 + j * t.cell - Z[i], f = Math.max(0, Math.min(1, (x * dx + z * dz) / l2)), d = Math.hypot(x - dx * f, z - dz * f) - h, w = d < 2.5 ? 1 : 1 - (d - 2.5) / 4.5; if (w <= 0) continue; const y = Y[i] + (Y[i + 1] - Y[i]) * f - .08, c = j * t.w + k, g = D.terr[c] * t.q; if (y > g) up.set(c, Math.max(up.get(c) ?? -1e9, g + (y - g) * w)); } } } for (const [c, y] of up) D.terr[c] = Math.round(y / t.q); }
}
export function ringAt(W, x, z) { for (const r of W.rings || []) { const dx = x - r.x, dz = z - r.z, d = Math.hypot(dx, dz); if (d < r.ra) return r.y + r.bx * dx + r.bz * dz + (d < r.rb ? .42 : .14); } return null; }
