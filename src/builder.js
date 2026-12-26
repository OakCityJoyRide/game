// Growable mesh buffer with toy-block primitives. Attribute aW = (u metres, v metres, style, seed) feeds the facade shader.
export const hex = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255].map((c) => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); // -> linear
// Triangles for an outline with a notch in it: cut off one corner at a time. null when a plain fan will do. n = the outline's own normal
function ears(P, n) {
  const N = P.length; let x = 0, y = 0, z = 0; for (let i = 0; i < N; i++) { const a = P[i], b = P[(i + 1) % N]; x += (a[1] - b[1]) * (a[2] + b[2]); y += (a[2] - b[2]) * (a[0] + b[0]); z += (a[0] - b[0]) * (a[1] + b[1]); }
  const L = Math.hypot(x, y, z); if (L < 1e-9) return null; n[0] = x / L; n[1] = y / L; n[2] = z / L; const m = Math.abs(n[0]) > Math.abs(n[1]) ? Math.abs(n[0]) > Math.abs(n[2]) ? 0 : 2 : Math.abs(n[1]) > Math.abs(n[2]) ? 1 : 2, i1 = (m + 1) % 3, i2 = (m + 2) % 3, sg = Math.sign(n[m]);
  const cr = (a, b, c) => ((b[i1] - a[i1]) * (c[i2] - a[i2]) - (b[i2] - a[i2]) * (c[i1] - a[i1])) * sg; let bent = false; for (let i = 0; i < N && !bent; i++) { const a = P[i], b = P[(i + 1) % N], c = P[(i + 2) % N]; if (cr(a, b, c) < -1e-3 * (1 + Math.hypot(b[i1] - a[i1], b[i2] - a[i2]) * Math.hypot(c[i1] - b[i1], c[i2] - b[i2]))) bent = true; } if (!bent) return null;
  const R = P.map((_, i) => i), T = []; let guard = N * N; while (R.length > 3 && guard-- > 0) { let cut = false; for (let i = 0; i < R.length; i++) { const p = R[(i + R.length - 1) % R.length], q = R[i], r = R[(i + 1) % R.length], a = P[p], b = P[q], c = P[r], k = cr(a, b, c); if (k < -1e-9) continue; if (k > 1e-9 && R.some((j) => j !== p && j !== q && j !== r && cr(a, b, P[j]) >= 0 && cr(b, c, P[j]) >= 0 && cr(c, a, P[j]) >= 0 && Math.hypot(P[j][i1] - a[i1], P[j][i2] - a[i2]) > 1e-4 && Math.hypot(P[j][i1] - c[i1], P[j][i2] - c[i2]) > 1e-4)) continue; if (k > 1e-9) T.push(p, q, r); R.splice(i, 1); cut = true; break; } if (!cut) return null; } T.push(R[0], R[1], R[2]); return T;
}
// corner numbers in two bytes when the mesh is small enough
export const short = (I, n) => n < 65536 && I instanceof Uint32Array ? new Uint16Array(I) : I;
// what a finished mesh is sent and kept as: 32 bytes a vertex instead of 52. Normals in 4 bytes, colors in 4 (as square roots, so dark ones keep their steps), aW split into aU (metres, exact) and aZ (style, seed). M.blockMat and M.farSkyMat read it
export function pack(d) {
  if (!d?.aW) return d; const n = d.position.length / 3, N = new Int8Array(n * 4), C = new Uint8Array(n * 4), U = new Float32Array(n * 2), Z = new Uint16Array(n * 2), dn = d.normal, dc = d.color, w = d.aW;
  for (let i = 0, a = 0, b = 0, c = 0; i < n; i++, a += 3, b += 4, c += 2) { for (let k = 0; k < 3; k++) { N[b + k] = Math.round(Math.max(-1, Math.min(1, dn[a + k])) * 127); C[b + k] = Math.round(Math.sqrt(Math.max(0, Math.min(1, dc[a + k]))) * 255); } U[c] = w[b]; U[c + 1] = w[b + 1]; Z[c] = w[b + 2]; Z[c + 1] = Math.round(w[b + 3] * 65535); }
  d.normal = N; d.color = C; d.aU = U; d.aZ = Z; delete d.aW; d.index = short(d.index, n); return d;
}
const NRM = [0, 1, 0];
export class Builder {
  constructor(cap = 4096) { this.n = 0; this.m = 0; this.P = new Float32Array(cap * 3); this.N = new Float32Array(cap * 3); this.C = new Float32Array(cap * 3); this.W = new Float32Array(cap * 4); this.I = new Uint32Array(cap * 2); this.ox = this.oy = this.oz = 0; this.c = 1; this.s = 0; this.style = 0; this.seed = 0; this.mat = 0; }
  _grow(v, i) {
    if (this.n + v > this.P.length / 3) { const k = Math.max(this.n + v, this.P.length / 3 * 2); for (const [q, w] of [['P', 3], ['N', 3], ['C', 3], ['W', 4]]) { const a = new Float32Array(k * w); a.set(this[q]); this[q] = a; } }
    if (this.m + i > this.I.length) { const a = new Uint32Array(Math.max(this.m + i, this.I.length * 2)); a.set(this.I); this.I = a; }
  }
  frame(x, y, z, a = 0) { this.ox = x; this.oy = y; this.oz = z; this.c = Math.cos(a); this.s = Math.sin(a); return this; } // local x -> (cos,sin) in xz
  v(x, y, z, nx, ny, nz, col, u = 0, w = 0) {
    const i = this.n++, p = i * 3, q = i * 4, c = this.c, s = this.s;
    this.P[p] = this.ox + x * c - z * s; this.P[p + 1] = this.oy + y; this.P[p + 2] = this.oz + x * s + z * c;
    this.N[p] = nx * c - nz * s; this.N[p + 1] = ny; this.N[p + 2] = nx * s + nz * c; this.C[p] = col[0]; this.C[p + 1] = col[1]; this.C[p + 2] = col[2];
    this.W[q] = u; this.W[q + 1] = w; this.W[q + 2] = this.style + this.mat * 32; this.W[q + 3] = this.seed; return i;
  }
  tri(a, b, c) { this.I[this.m++] = a; this.I[this.m++] = b; this.I[this.m++] = c; }
  // polygon from points (any winding: normal decides), flat shaded
  poly(pts, col, uv) {
    this._grow(pts.length, (pts.length - 2) * 3); const [a, b, c] = pts; const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
    const E = pts.length > 4 ? ears(pts, NRM) : null; if (E) { nx = NRM[0]; ny = NRM[1]; nz = NRM[2]; }
    const b0 = this.n; pts.forEach((p, i) => this.v(p[0], p[1], p[2], nx, ny, nz, col, uv ? uv[i][0] : 0, uv ? uv[i][1] : 0)); if (E) { for (let i = 0; i < E.length; i += 3) this.tri(b0 + E[i], b0 + E[i + 1], b0 + E[i + 2]); return; } for (let i = 2; i < pts.length; i++) this.tri(b0, b0 + i - 1, b0 + i);
  }
  // upright wall from (x1,z1) to (x2,z2); outward is to the right-hand side given CW-in-(x,z) order handled by flip
  wall(x1, z1, x2, z2, y0, y1, col, flip = false, u0 = 0) {
    this._grow(4, 6); const L = Math.hypot(x2 - x1, z2 - z1) || 1e-6; let nx = (z2 - z1) / L, nz = -(x2 - x1) / L; if (flip) { nx = -nx; nz = -nz; }
    const a = this.v(x1, y0, z1, nx, 0, nz, col, u0, 0), b = this.v(x2, y0, z2, nx, 0, nz, col, u0 + L, 0), c = this.v(x2, y1, z2, nx, 0, nz, col, u0 + L, y1 - y0), d = this.v(x1, y1, z1, nx, 0, nz, col, u0, y1 - y0);
    if (flip) { this.tri(a, b, c); this.tri(a, c, d); } else { this.tri(a, c, b); this.tri(a, d, c); }
  }
  box(cx, y0, cz, w, h, d, col, top = col, bottom = false) {
    const x = w / 2, z = d / 2, y1 = y0 + h, C = [[cx - x, cz - z], [cx + x, cz - z], [cx + x, cz + z], [cx - x, cz + z]];
    for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) & 3]; this.wall(a[0], a[1], b[0], b[1], y0, y1, col); }
    const st = this.style; this.style = 0; this.poly([[C[0][0], y1, C[0][1]], [C[3][0], y1, C[3][1]], [C[2][0], y1, C[2][1]], [C[1][0], y1, C[1][1]]], top);
    if (bottom) this.poly([[C[0][0], y0, C[0][1]], [C[1][0], y0, C[1][1]], [C[2][0], y0, C[2][1]], [C[3][0], y0, C[3][1]]], col); this.style = st;
  }
  cyl(cx, y0, cz, r0, r1, h, col, seg = 12, cap = true, capCol = col) {
    let u = 0; const sl = (r0 - r1) / h; this._grow(seg * 4, seg * 9);
    for (let i = 0; i < seg; i++) { const a = i / seg * 6.28319, b = (i + 1) / seg * 6.28319, L = 6.28319 * r0 / seg, k = 1 / Math.hypot(1, sl); const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const p = this.v(cx + ca * r0, y0, cz + sa * r0, ca * k, sl * k, sa * k, col, u, 0), q = this.v(cx + cb * r0, y0, cz + sb * r0, cb * k, sl * k, sb * k, col, u + L, 0), r = this.v(cx + cb * r1, y0 + h, cz + sb * r1, cb * k, sl * k, sb * k, col, u + L, h), s = this.v(cx + ca * r1, y0 + h, cz + sa * r1, ca * k, sl * k, sa * k, col, u, h); this.tri(p, r, q); this.tri(p, s, r); u += L; }
    if (cap && r1 > .01) { const st = this.style; this.style = 0; const pts = []; for (let i = 0; i < seg; i++) { const a = -i / seg * 6.28319; pts.push([cx + Math.cos(a) * r1, y0 + h, cz + Math.sin(a) * r1]); } this.poly(pts, capCol); this.style = st; }
  }
  // surface of revolution / dome: profile [[r,y],...] bottom to top, smooth normals
  lathe(cx, y0, cz, prof, col, seg = 16, sx = 1, sz = 1) {
    this._grow((seg + 1) * prof.length, seg * (prof.length - 1) * 6); const b0 = this.n;
    prof.forEach(([r, y], k) => { const p = prof[Math.max(0, k - 1)], q = prof[Math.min(prof.length - 1, k + 1)]; let ny = p[0] - q[0], nr = q[1] - p[1]; const L = Math.hypot(ny, nr) || 1; ny /= L; nr /= L; for (let i = 0; i <= seg; i++) { const a = i / seg * 6.28319; this.v(cx + Math.cos(a) * r * sx, y0 + y, cz + Math.sin(a) * r * sz, Math.cos(a) * nr, ny, Math.sin(a) * nr, col, a * r, y); } });
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < seg; i++) { const a = b0 + k * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; this.tri(a, c, b); this.tri(b, c, d); }
  }
  ball(cx, cy, cz, r, col, seg = 10, sy = 1) { const p = []; for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i / 6 * Math.PI; p.push([Math.max(.001, Math.cos(a) * r), Math.sin(a) * r * sy]); } this.lathe(cx, cy, cz, p, col, seg); }
  // gable roof over a w (x) by d (z) rectangle, ridge along the longer side unless axis given
  gable(cx, y, cz, w, d, rise, over, col, wallCol, axis = w >= d ? 0 : 1, wallStyle = 0, wallMat = this.mat) {
    const P = (a, h, b) => axis ? [cx + b, y + h, cz + a] : [cx + a, y + h, cz + b], L = (axis ? d : w) / 2 + over, S = (axis ? w : d) / 2, So = S + over, dy = -over * rise / S; const f = (q) => axis ? q.reverse() : q;
    this.poly(f([P(-L, dy, So), P(L, dy, So), P(L, rise, 0), P(-L, rise, 0)]), col); this.poly(f([P(L, dy, -So), P(-L, dy, -So), P(-L, rise, 0), P(L, rise, 0)]), col);
    const dk = [col[0] * .6, col[1] * .6, col[2] * .6]; this.poly(f([P(-L, dy, So), P(-L, rise, 0), P(L, rise, 0), P(L, dy, So)].map((p) => [p[0], p[1] - .12, p[2]])), dk); this.poly(f([P(L, dy, -So), P(L, rise, 0), P(-L, rise, 0), P(-L, dy, -So)].map((p) => [p[0], p[1] - .12, p[2]])), dk);
    const G = L - over, st = this.style, sm = this.mat; this.style = wallStyle; this.mat = wallMat; this.poly(f([P(G, 0, S), P(G, 0, -S), P(G, rise, 0)]), wallCol); this.poly(f([P(-G, 0, -S), P(-G, 0, S), P(-G, rise, 0)]), wallCol); this.style = st; this.mat = sm;
  }
  hip(cx, y, cz, w, d, rise, over, col) {
    const ax = w >= d, L = (ax ? w : d) / 2 + over, S = (ax ? d : w) / 2 + over, R = Math.max(0, L - S), P = (a, h, b) => ax ? [cx + a, y + h, cz + b] : [cx + b, y + h, cz + a], f = (q) => ax ? q : q.reverse(), e = -over * .4;
    this.poly(f([P(-L, e, S), P(L, e, S), P(R, rise, 0), P(-R, rise, 0)]), col); this.poly(f([P(L, e, -S), P(-L, e, -S), P(-R, rise, 0), P(R, rise, 0)]), col); this.poly(f([P(L, e, S), P(L, e, -S), P(R, rise, 0)]), col); this.poly(f([P(-L, e, -S), P(-L, e, S), P(-R, rise, 0)]), col);
    this.poly(f([P(-L, e, S), P(-L, e, -S), P(L, e, -S), P(L, e, S)]), [col[0] * .6, col[1] * .6, col[2] * .6]);
  }
  pyramid(cx, y, cz, w, d, h, col) { const a = w / 2, b = d / 2; this.poly([[cx - a, y, cz + b], [cx + a, y, cz + b], [cx, y + h, cz]], col); this.poly([[cx + a, y, cz + b], [cx + a, y, cz - b], [cx, y + h, cz]], col); this.poly([[cx + a, y, cz - b], [cx - a, y, cz - b], [cx, y + h, cz]], col); this.poly([[cx - a, y, cz - b], [cx - a, y, cz + b], [cx, y + h, cz]], col); }
  // index sorted so the distance can stop early: big triangles, then medium, then fine trim. cut = index counts to keep at each step
  lod(d = this.done()) {
    const P = d.position, I = d.index, L = [[], [], []]; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], wx = vx - ux, wy = vy - uy, wz = vz - uz, e = Math.sqrt(Math.max(ux * ux + uy * uy + uz * uz, vx * vx + vy * vy + vz * vz, wx * wx + wy * wy + wz * wz)), t = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / (e || 1), s = Math.min(e, t * 5); L[s < .55 ? 2 : s < 1.5 ? 1 : 0].push(I[i], I[i + 1], I[i + 2]); }
    I.set(L[0]); I.set(L[1], L[0].length); I.set(L[2], L[0].length + L[1].length); d.cut = [L[0].length, L[0].length + L[1].length]; return d;
  }
  // the same index sorted again into k x k pieces of a block, so that a phone draws only the pieces in view, each as finely as its own distance asks for. Per piece: start, the three counts, and the ball around it
  pieces(d, x0, z0, size, k) {
    const P = d.position, I = d.index, [c0, c1] = d.cut, n = k * k, w = size / k, at = (v) => Math.max(0, Math.min(k - 1, v | 0)), T = I.length / 3, C = new Uint8Array(T), N = new Uint32Array(n * 3), B = new Float32Array(n * 6).map((_, i) => i % 6 < 3 ? 1e9 : -1e9);
    for (let t = 0; t < T; t++) { const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3, q = at(((P[a] + P[b] + P[c]) / 3 - x0) / w) + at(((P[a + 2] + P[b + 2] + P[c + 2]) / 3 - z0) / w) * k, o = q * 6; C[t] = q; N[q * 3 + (t * 3 < c0 ? 0 : t * 3 < c1 ? 1 : 2)] += 3; for (const v of [a, b, c]) for (let j = 0; j < 3; j++) { if (P[v + j] < B[o + j]) B[o + j] = P[v + j]; if (P[v + j] > B[o + 3 + j]) B[o + 3 + j] = P[v + j]; } }
    const out = [], to = new Uint32Array(n * 3); let s = 0; for (let q = 0; q < n; q++) { const [a, b, c] = N.subarray(q * 3, q * 3 + 3), o = q * 6; to[q * 3] = s; to[q * 3 + 1] = s + a; to[q * 3 + 2] = s + a + b; if (a + b + c) out.push([s, a, a + b, a + b + c, (B[o] + B[o + 3]) / 2, (B[o + 1] + B[o + 4]) / 2, (B[o + 2] + B[o + 5]) / 2, Math.hypot(B[o + 3] - B[o], B[o + 4] - B[o + 1], B[o + 5] - B[o + 2]) / 2, B[o], B[o + 2], B[o + 3], B[o + 5]]); s += a + b + c; }
    const J = new I.constructor(I.length); for (let t = 0; t < T; t++) { const j = C[t] * 3 + (t * 3 < c0 ? 0 : t * 3 < c1 ? 1 : 2), p = to[j]; J[p] = I[t * 3]; J[p + 1] = I[t * 3 + 1]; J[p + 2] = I[t * 3 + 2]; to[j] += 3; } d.index = J; return out;
  }
  done() { return { position: this.P.slice(0, this.n * 3), normal: this.N.slice(0, this.n * 3), color: this.C.slice(0, this.n * 3), aW: this.W.slice(0, this.n * 4), index: this.I.slice(0, this.m) }; }
}
