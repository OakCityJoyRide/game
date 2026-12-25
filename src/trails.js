// Greenways as a network you can route over: the painted trails, park paths and their bridges joined end to end. Built the first time something asks for it.
const COST = { greenway: 1, path: 1.35, track: 1.6, crossing: 1.3, pedestrian: 1.4, sidewalk: 2.1 }, GAP = 11, CELL = 12;
export class Trails {
  constructor(W) { this.W = W; }
  build() {
    if (this.X) return this; const W = this.W, D = W.D, X = this.X = [], Z = this.Z = [], K = this.K = [], L = this.L = [], key = new Map(), LN = D.meta.lcls;
    const node = (x, z, k) => { const q = Math.round(x * 2) + ',' + Math.round(z * 2); let i = key.get(q); if (i === undefined) { i = X.length; key.set(q, i); X.push(x); Z.push(z); K.push(k); L.push([]); } else if (COST[k] < COST[K[i]]) K[i] = k; return i; };
    const link = (a, b, c) => { if (a === b) return; const d = Math.hypot(X[a] - X[b], Z[a] - Z[b]) * c; L[a].push([b, d]); L[b].push([a, d]); };
    const ends = [], run = (P, k) => { let a = -1; P.forEach(([x, z], i) => { if (i) { const [u, v] = P[i - 1], d = Math.hypot(x - u, z - v), n = Math.ceil(d / 10); for (let j = 1; j < n; j++) { const b = node(u + (x - u) * j / n, v + (z - v) * j / n, k); link(a, b, COST[k]); a = b; } } const b = node(x, z, k); if (a >= 0) link(a, b, COST[k]); a = b; if (!i || i === P.length - 1) ends.push(b); }); };
    let v = 0; for (let i = 0; i < D.lk.length; i++) { const a = v, b = v += D.ln[i], k = LN[D.lk[i]]; if (!COST[k]) continue; const P = []; for (let q = a; q < b; q++) P.push([D.lx[q] / 4, D.lz[q] / 4]); if (P.length > 1) run(P, k); }
    const o = {}; for (let e = 0; e < W.nE; e++) if (D.rc[e] === 10) { const P = [], n = Math.max(1, Math.ceil(W.len[e] / 9)); for (let i = 0; i <= n; i++) { W.at(e, W.len[e] * i / n, 0, o); P.push([o.x, o.z]); } run(P, 'greenway'); }
    // the map breaks trails at streets, bridges and tile edges: tie each loose end to whatever is close by
    const g = this.g = new Map(), ck = (x, z) => Math.floor(x / CELL) * 65536 + Math.floor(z / CELL); for (let i = 0; i < X.length; i++) { const c = ck(X[i], Z[i]), l = g.get(c); if (l) l.push(i); else g.set(c, [i]); }
    for (const i of new Set(ends)) { const near = this._around(X[i], Z[i], GAP), seen = new Set([i]), st = [i]; for (let n = 0; n < st.length && n < 40; n++) for (const [j] of L[st[n]]) if (!seen.has(j) && Math.hypot(X[j] - X[i], Z[j] - Z[i]) < GAP * 1.6) { seen.add(j); st.push(j); } let done = 0; for (const [d, j] of near) { if (seen.has(j)) continue; link(i, j, 1.5); if (++done > 1) break; } }
    // then bridge longer gaps, but only between pieces that are still apart
    const root = X.map((_, i) => i), find = (i) => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; }; L.forEach((l, i) => { for (const [j] of l) root[find(i)] = find(j); });
    const cand = []; for (const i of new Set(ends)) if (K[i] === 'greenway' || K[i] === 'path') for (const [d, j] of this._around(X[i], Z[i], 48)) if (find(i) !== find(j) && COST[K[j]] < 2) { cand.push([d, i, j]); break; } cand.sort((a, b) => a[0] - b[0]); for (const [d, i, j] of cand) { if (find(i) === find(j)) continue; let ok = true; for (let q = 0; q <= 6; q++) { const x = X[i] + (X[j] - X[i]) * q / 6, z = Z[i] + (Z[j] - Z[i]) * q / 6; if (W.buildingAt(x, z) >= 0 || W.lakeAt(x, z)) ok = false; } if (ok) { root[find(i)] = find(j); link(i, j, 1.5); } }
    // packed flat: node i's links are at A[i] up to A[i + 1]. A hundred thousand little lists would take ten times the memory
    let m = 0; for (const l of L) m += l.length; const A = this.A = new Uint32Array(X.length + 1), to = this.to = new Uint32Array(m), co = this.co = new Float64Array(m); m = 0; L.forEach((l, i) => { A[i] = m; for (const [b, d] of l) { to[m] = b; co[m++] = d; } }); A[X.length] = m; this.L = null; this.X = Float64Array.from(X); this.Z = Float64Array.from(Z);
    return this;
  }
  _around(x, z, R) { const out = [], n = Math.ceil(R / CELL), a = Math.floor(x / CELL), b = Math.floor(z / CELL); for (let i = a - n; i <= a + n; i++) for (let j = b - n; j <= b + n; j++) for (const k of this.g.get(i * 65536 + j) || []) { const d = Math.hypot(this.X[k] - x, this.Z[k] - z); if (d < R) out.push([d, k]); } return out.sort((p, q) => p[0] - q[0]); }
  // nearest trail point; walk: sidewalks count too
  near(x, z, R = 300, walk = false) { this.build(); for (const r of [24, 80, R]) { const l = this._around(x, z, r).find(([, k]) => walk || this.K[k] !== 'sidewalk' && this.K[k] !== 'crossing'); if (l) return { d: l[0], i: l[1], x: this.X[l[1]], z: this.Z[l[1]] }; if (r >= R) break; } return null; }
  route(p, q) { // [[x, z], ...] along the trails, or null
    const a = p.i ?? this.near(p[0], p[1])?.i, b = q.i ?? this.near(q[0], q[1])?.i; if (a === undefined || b === undefined) return null; const { X, Z, A, to, co } = this, G = new Map([[a, 0]]), prev = new Map(), H = (n) => Math.hypot(X[n] - X[b], Z[n] - Z[b]), heap = [[H(a), a]], done = new Set();
    const push = (f, n) => { let i = heap.length; heap.push(0); while (i) { const u = (i - 1) >> 1; if (heap[u][0] <= f) break; heap[i] = heap[u]; i = u; } heap[i] = [f, n]; }, pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[i] = heap[c]; i = c; } heap[i] = l; } return r; };
    while (heap.length) { const [, n] = pop(); if (n === b) { const P = []; for (let k = b; k !== undefined; k = prev.get(k)) P.push([X[k], Z[k]]); return P.reverse(); } if (done.has(n)) continue; done.add(n); const g = G.get(n); for (let e = A[n], m, d; e < A[n + 1]; e++) if (m = to[e], d = co[e], g + d < (G.get(m) ?? 1e9)) { G.set(m, g + d); prev.set(m, n); push(g + d + H(m), m); } } return null;
  }
  // a rideable line through several places: [x, z, speed, y] every few metres, and where each place falls on it
  chain(pts, sp = 13) { let P = []; const idx = [0]; for (let i = 1; i < pts.length; i++) { const r = this.route(pts[i - 1], pts[i]); if (!r) return null; P = P.concat(P.length ? r.slice(1) : r); idx.push(P.length - 1); } return line(this.W, P, sp, idx); }
}
// even out a line of points, ease its corners and set it on whatever surface it runs over
export function line(W, P, sp = 13, idx = [0, P.length - 1], step = 4.5) {
  const S = P.map((p, i) => i && i < P.length - 1 ? [(P[i - 1][0] + p[0] * 2 + P[i + 1][0]) / 4, (P[i - 1][1] + p[1] * 2 + P[i + 1][1]) / 4] : p), out = [], at = [], sf = {}; let y = null;
  S.forEach(([x, z], i) => { const add = (a, b) => { W.surface(a, b, (y ?? W.terrain(a, b) + 4) + 1.6, sf); y = sf.y; out.push([a, b, sp, sf.y]); }; if (i) { const [u, v] = S[i - 1], n = Math.max(1, Math.round(Math.hypot(x - u, z - v) / step)); for (let k = 1; k <= n; k++) add(u + (x - u) * k / n, v + (z - v) * k / n); } else add(x, z); at.push(out.length - 1); }); return { path: out, idx: idx.map((i) => at[i]) };
}
