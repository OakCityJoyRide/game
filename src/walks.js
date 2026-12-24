// Mapped sidewalks, and how hand-placed pieces keep off them: a hedge or fence along the walk stands beside it, one across it leaves a gap
const o = {}, IX = new WeakMap();
const index = (W) => { let G = IX.get(W); if (G) return G; IX.set(W, G = new Map()); const D = W.D, lc = D.meta.lcls.indexOf('sidewalk'); let v = 0;
  for (let i = 0; i < D.lk.length; v += D.ln[i++]) if (D.lk[i] === lc) for (let q = v; q < v + D.ln[i] - 1; q++) { const x = D.lx[q] / 4, z = D.lz[q] / 4, u = D.lx[q + 1] / 4 - x, w = D.lz[q + 1] / 4 - z, n = Math.ceil(Math.hypot(u, w) / 3) || 1; for (let k = 0; k <= n; k++) { const K = Math.floor((x + u * k / n) / 8) * 65536 + Math.floor((z + w * k / n) / 8); let l = G.get(K); if (!l) G.set(K, l = []); if (l.at(-1) !== q) l.push(q); } }
  return G; };
export const HALF = .85;
// nearest walk within 4 m: signed distance (left of its direction is positive), then its direction
export function walkAt(W, x, z) { const G = index(W), D = W.D, a = Math.floor(x / 8), b = Math.floor(z / 8); let m = 4, r = null; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of G.get((a + i) * 65536 + b + j) || []) { const x0 = D.lx[q] / 4, z0 = D.lz[q] / 4, u = D.lx[q + 1] / 4 - x0, v = D.lz[q + 1] / 4 - z0, L = Math.hypot(u, v); if (L < .01) continue; const f = Math.max(0, Math.min(1, ((x - x0) * u + (z - z0) * v) / (L * L))), d = Math.hypot(x - x0 - u * f, z - z0 - v * f); if (d < m) { m = d; r = [((x - x0) * -v + (z - z0) * u) / L >= 0 ? d : -d, u / L, v / L]; } } return r; }
const free = (W, x, z) => { W.surface(x, z, W.terrain(x, z) + .6, o); return o.kind !== 1 && W.buildingAt(x, z) < 0; };
// where a solid piece may stand: p itself, p moved beside the walk, or null when it would block the way
export function offWalk(W, q, p) { const one = typeof q.solid === 'number', S = one ? [0, 0, 0] : q.solid[0]; if (!one && q.solid.length !== 1) return p; const [a, b, d = 0] = S, c = Math.cos(p[2]), s = Math.sin(p[2]), wd = one ? Math.min(.5, q.solid) : .5, n = Math.max(1, Math.ceil((b - a) / .5)); let hit = 0, w = null, m = 9;
  const pt = (u) => [p[0] + u * c - d * s, p[1] + u * s + d * c]; for (let i = 0; i <= n; i++) { const r = walkAt(W, ...pt(a + (b - a) * i / n)); if (r && Math.abs(r[0]) < HALF - .1) { hit++; if (Math.abs(r[0]) < m) { m = Math.abs(r[0]); w = r; } } }
  if (!hit) return p; if (!one && b - a > 1.2 && Math.abs(w[1] * c + w[2] * s) < .8) return b - a < 8 ? null : p; if (hit < (n + 1) * .3) return p;
  const mid = walkAt(W, ...pt((a + b) / 2)) || w; for (const g of mid[0] >= 0 ? [1, -1] : [-1, 1]) { const t = g * (HALF + wd) - mid[0], x = -mid[2] * t, z = mid[1] * t; if ([a, (a + b) / 2, b].every((u) => { const e = pt(u); return free(W, e[0] + x, e[1] + z); })) return [p[0] + x, p[1] + z, p[2]]; }
  return one ? p : null; }
