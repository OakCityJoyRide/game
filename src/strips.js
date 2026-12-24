// Parking laid out right along a street, as the map's lots show it: where it runs, how deep it is, and its stalls
const cAt = (W, x, z) => ((x - W.x0) / W.ch | 0) + ((z - W.z0) / W.ch | 0) * W.ncx, o = {};
export function strips(W, P, e) {
  const M = W.stripM ||= new Map(); let R = M.get(e); if (R) return R; R = []; M.set(e, R); const D = W.D, len = W.len[e]; if (D.rc[e] < 2 || D.rc[e] > 5 || D.rfl[e] & 1 || len < 24) return R;
  const lot = (v, u) => { W.at(e, v, u, o); const c = cAt(W, o.x, o.z); return P.polys[c] ? P.lotAt(c, o.x, o.z) : false; };
  for (const g of [-1, 1]) { let st = -1, n = 0, dp = 0; for (let v = 6; v <= len; v += 1.5) { const u = W.hw[e], on = v <= len - 6 && lot(v, g * (u + 1.3)) && lot(v, g * (u + 3.6)); if (on) { if (st < 0) { st = v; n = dp = 0; } n++; let d = 3.6; while (d < 9 && lot(v, g * (u + d + .8))) d += .8; dp += d; } else if (st >= 0) { if (v - 1.5 - st > 10) R.push({ g, a: st, b: v - 1.5, d: dp / n }); st = -1; } } }
  return R;
}
export const PITCH = 2.75, stalls = (r) => { if (r.d > 8) return []; const n = Math.floor((r.b - r.a - 1) / PITCH), a = (r.a + r.b - n * PITCH) / 2; return Array.from({ length: n }, (_, i) => a + (i + .5) * PITCH); };
// something standing at x,z: null if no streetside parking is there, else the spot just behind the stalls (false if the lot goes on too far back)
export function offStrip(W, P, x, z) {
  const n = W.nearestStreet(x, z, 5, 16); if (!n) return null; const p = {}; W.at(n.e, n.v, 0, p); const d = (x - p.x) * -p.dz + (z - p.z) * p.dx, H = W.hw[n.e];
  for (const r of strips(W, P, n.e)) { if (Math.sign(d) !== r.g || n.v < r.a - .8 || n.v > r.b + .8 || Math.abs(d) > H + r.d + .3) continue; if (r.d > 8.2) return false; const u = r.g * (H + r.d + .9); return [p.x - p.dz * u, p.z + p.dx * u]; }
  return null;
}
