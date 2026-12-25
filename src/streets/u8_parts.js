// One-of-a-kind houses (u8_*): each is drawn in a single frame at the middle of its front. u runs right as seen from the street,
// z toward the viewer (0 = the front plane of the footprint), and heights are measured from the floor.
import { M, W, K, flat, OFF } from './nx3_parts.js';
export { M, W, K, OFF };
export const WH = 0xf1f0ea, RB = 0x8e4635, CD = 0xa9683a, GL = 0x2b2e33, CON = 0xc3bfb4, WD = 0x7a4f35, SLT = 0x4d5258;
class Draw {
  constructor(k, q) { this.k = k; Object.assign(this, q); }
  b(u0, u1, y0, y1, z0, z1, c, m = 0, t) { this.k.box(u0, u1, this.y + y0, this.y + y1, z0, z1, c, m, t); }
  // flat roof slab: edge color c, top color t
  s(u0, u1, z0, z1, y, c = WH, h = .28, t = 0xb9b9b4) { this.b(u0, u1, y, y + h, z0, z1, c, 0, t); }
  // glass wall or window: n panes across, r rows, frame f
  g(u0, u1, y0, y1, z = 0, n = 1, f = GL, r = 1, i = 'win') { const { k, y } = this, a = y + y0, b = y + y1; k.box(u0 - .09, u1 + .09, a - .09, b + .09, z, z + .06, f); k.glass(u0, u1, a, b, z + .08, i, y - .2); for (let j = 1; j < n; j++) { const u = u0 + (u1 - u0) * j / n; k.box(u - .04, u + .04, a, b, z + .06, z + .13, f); } for (let j = 1; j < r; j++) { const v = a + (b - a) * j / r; k.box(u0, u1, v - .035, v + .035, z + .06, z + .12, f); } }
  // windows centered at each u; sh = shutter color
  w(U, y, w, h, z = 0, f = W, n = 2, r = 2, sh) { for (const u of U) { this.g(u - w / 2, u + w / 2, y, y + h, z, n, f, r); if (sh) for (const s of [-1, 1]) this.b(u + s * (w / 2 + .32) - .2, u + s * (w / 2 + .32) + .2, y - .05, y + h + .05, z, z + .07, sh); } }
  d(u, c, z = 0, w = 1, f = W, h = 2.2) { this.b(u - w / 2 - .12, u + w / 2 + .12, 0, h + .12, z, z + .07, f); this.b(u - w / 2, u + w / 2, .02, h, z + .07, z + .11, c); }
  // garage door
  gd(u0, u1, h, z = 0, c = W, y0 = -.1) { this.b(u0 - .12, u1 + .12, y0, h + .12, z, z + .06, W); this.b(u0, u1, y0, h, z + .06, z + .1, c, M.corrugated); }
  // steps from the floor down to the ground
  st(u, z, w = 1.6, c = CON, m = 0, land = 1) { const lo = this.gr(u, z + land + 1) - this.y; this.b(u - w / 2, u + w / 2, Math.min(lo, 0) - .8, 0, z, z + land, c, m); const n = Math.min(9, Math.ceil(-lo / .2)); for (let i = 1; i < n; i++) this.b(u - w / 2, u + w / 2, lo - .8, -i * .2, z + land + (i - 1) * .32, z + land + i * .32, c, m); }
  // posts from the ground up to y1
  p(U, z, y1, c = K, r = .07) { for (const u of U) this.b(u - r, u + r, this.gr(u, z) - this.y - .5, y1, z - r, z + r, c); }
  ch(u, z, y1, c = RB, m = M.brick, w = 1.1, d = .7) { this.b(u - w / 2, u + w / 2, -.5, y1, z - d / 2, z + d / 2, c, m); this.b(u - w / 2 - .07, u + w / 2 + .07, y1, y1 + .12, z - d / 2 - .07, z + d / 2 + .07, CON); }
  // roof plane with four free corners: h(u, z) gives the height. wc fills the walls from yb up to it
  pl(u0, u1, z0, z1, h, { e = WH, r = SLT, wc, m = M.lap, yb = this.H - .06, v = .5, t = .22, rm = 0 } = {}) {
    const k = this.k, Y = this.y, C = [[u0, z1], [u1, z1], [u1, z0], [u0, z0]];
    if (wc !== undefined) for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) & 3], p = h(...a), q = h(...b); if (p <= yb + .02 && q <= yb + .02) continue; const x = (yb - p) / (q - p), X = [a[0] + (b[0] - a[0]) * x, Y + yb, a[1] + (b[1] - a[1]) * x], A = [a[0], Y + yb, a[1]], B = [b[0], Y + yb, b[1]], P = [a[0], Y + p, a[1]], Q = [b[0], Y + q, b[1]]; k.poly(p <= yb + .02 ? [X, B, Q] : q <= yb + .02 ? [A, X, P] : [A, B, Q, P], wc, m); }
    const P = [[u0 - v, z1 + v], [u1 + v, z1 + v], [u1 + v, z0 - v], [u0 - v, z0 - v]].map(([u, z]) => [u, Y + h(u, z) + .01, z]), T = P.map(([u, y, z]) => [u, y + t, z]);
    k.poly(T, r, rm); k.poly([...P].reverse(), e); for (let i = 0; i < 4; i++) { const j = (i + 1) & 3; k.poly([P[i], P[j], T[j], T[i]], e); }
  }
  // one-way roofs: su rises along u from y0 to y1, sz rises along z (y0 at the back, y1 at the front)
  su(u0, u1, z0, z1, y0, y1, o) { this.pl(u0, u1, z0, z1, (u) => y0 + (y1 - y0) * (u - u0) / (u1 - u0), o); }
  sz(u0, u1, z0, z1, y0, y1, o) { this.pl(u0, u1, z0, z1, (u, z) => y0 + (y1 - y0) * (z - z0) / (z1 - z0), o); }
  // gable roof over a rectangle: ax 0 ridge along the front, 1 ridge toward the viewer
  ga(u0, u1, z0, z1, y, rise, r, wc, ax = 0, over = .4, m = M.shingle) { this.k.gable((u0 + u1) / 2, this.y + y, u1 - u0, z1 - z0, rise, z1, r, wc, { over, axis: ax, m }); }
  hi(u0, u1, z0, z1, y, rise, r, over = .5, m = M.shingle) { this.k.hip((u0 + u1) / 2, this.y + y, (z0 + z1) / 2, u1 - u0, z1 - z0, rise, over, r, m); }
  // round post or column
  c(u, z, y0, y1, r = .16, c = W, n = 8) { this.k.cyl(u, this.y + y0, z, r, r * .86, y1 - y0, c, n); }
  // rail on posts along the front
  r(u0, u1, y, z, c = K, h = .95, s = .5) { this.b(u0, u1, y + h - .07, y + h, z - .04, z + .04, c); this.b(u0, u1, y + .1, y + .16, z - .03, z + .03, c); for (let i = 0, n = Math.max(1, Math.round((u1 - u0) / s)); i <= n; i++) { const u = u0 + (u1 - u0) * i / n; this.b(u - .02, u + .02, y, y + h, z - .02, z + .02, c); } }
  // horizontal cable or board rails
  rr(u0, u1, y, z, c = K, n = 4, h = .95, t = .035) { for (let i = 1; i <= n; i++) this.b(u0, u1, y + h * i / n - t, y + h * i / n + t, z - .03, z + .03, c); }
  // hedge or planting on the ground
  hd(u0, u1, z0, z1, h, c = 0x5c8746) { const n = Math.max(1, Math.round((u1 - u0) / 2.2)); for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n, g = this.gr((a + b) / 2, (z0 + z1) / 2) - this.y; this.b(a, b, g - .3, g + h * (1 - (i % 3) * .03), z0, z1, c); } }
  // turn to a side wall: s = 1 the right one, -1 the left one, 2 the back. u is then measured from the middle of that wall
  side(s, f) { const { k, x0, z0, nx, nz, L, D } = this, [n, m] = s === 2 ? [-nx, -nz] : [nz * s, -nx * s], w = s === 2 ? 0 : s * L / 2, d = s === 2 ? -D : -D / 2; k.at(x0 + nz * w + nx * d, z0 - nx * w + nz * d, Math.atan2(-n, m)); const t = Object.assign(new Draw(k, this), { L: s === 2 ? L : D }); f(t); k.at(x0, z0, Math.atan2(-nx, nz)); }
}
// at: a point in the building; a: angle of the front's outward normal; h: wall height; o: { m, rc, sk: skirt color, win: windows for the other walls }; f(d) draws the rest
export const H = (at, a, h, c, o, f) => { const { sk, skm = M.brick, win, ...x } = o; return { clr: [9, 18].map((r, i) => [at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r, 7 - i]), at, h, c, m: M.lap, st: 0, cw: 3, fh: 3.4, par: 0, hvac: 0, own: 1, rc: 0xa9aaa6, ...x, add(k, e) {
  const E = e.W, nx = Math.cos(a), nz = Math.sin(a), S = [], U = [], Z = []; let i = -1; E.buildingsNear(...at, (j) => { if (i < 0 && E.inside(j, ...at)) i = j; }); if (i < 0) return;
  E.eachEdge(i, (x1, z1, x2, z2) => { const L = Math.hypot(x2 - x1, z2 - z1); if (L < .8) return; for (const [p, q] of [[x1, z1], [x2, z2]]) { U.push(p * nz - q * nx); Z.push(p * nx + q * nz); } S.push([(x1 + x2) / 2, (z1 + z2) / 2, L, (z2 - z1) / L, (x1 - x2) / L]); });
  const u0 = Math.min(...U), u1 = Math.max(...U), zm = Math.max(...Z), um = (u0 + u1) / 2, x0 = um * nz + zm * nx, z0 = -um * nx + zm * nz, wall = win && flat(...win);
  for (const [x, z, L, n, m] of S) { k.at(x, z, Math.atan2(-n, m)); const q = { L, base: e.base, top: e.top, X: (t) => L * (t - .5) }; if (sk !== undefined) { const lo = Math.min(...[-.5, 0, .5].map((t) => E.terrain(x + m * L * t + n, z - n * L * t + m))); k.box(-L / 2 - .02, L / 2 + .02, Math.min(lo, e.base) - 1, e.base + .1, 0, .045, sk, skm); } if (wall && n * nx + m * nz < .7) wall(k, q); }
  k.at(x0, z0, Math.atan2(-nx, nz)); f(new Draw(k, { x0, z0, nx, nz, L: u1 - u0, D: zm - Math.min(...Z), y: e.base, H: h, gr: (u, z) => E.terrain(x0 + nz * u + nx * z, z0 - nx * u + nz * z) }));
} }; };
