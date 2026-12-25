// Shared pieces for the l9_* landmarks. Drawn in the frame of u8_parts: u runs right as seen from the front, z toward the viewer (0 = the front plane of the footprint), heights from the floor.
import { hex } from '../builder.js'; import { H, M, W, K, OFF, GL, CON } from './u8_parts.js';
export { H, M, W, K, OFF, GL, CON, hex };
export const sp = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + .5) / n);
// window made of flat layers (light on triangles): frame f, n x r panes. b: height of every rail instead of r, for metal sashes
export const pane = (t, u, y, w, h, z, f = W, n = 2, r = 2, o = .1, kind = 'win') => { const { k } = t, a = t.y + y, x0 = u - w / 2, x1 = u + w / 2; k.quad(x0 - o, x1 + o, a - o, a + h + o, z + .045, f); k.glass(x0, x1, a, a + h, z + .08, kind, a - 1); for (let i = 1; i < n; i++) k.quad(x0 + w * i / n - .035, x0 + w * i / n + .035, a, a + h, z + .115, f); for (let i = 1; i < r; i++) k.quad(x0, x1, a + h * i / r - .035, a + h * i / r + .035, z + .115, f); };
// flat strip, for grooves, joints and bands of color that need no thickness
export const strip = (t, u0, u1, y0, y1, z, c, m = 0) => t.k.quad(u0, u1, t.y + y0, t.y + y1, z, c, m);
export const grooves = (t, u0, u1, y0, y1, n, z, c, h = .07) => { for (let i = 1; i <= n; i++) { const y = y0 + (y1 - y0) * i / (n + 1); strip(t, u0, u1, y - h / 2, y + h / 2, z, c); } };
// course running around a block [u0, u1, z0, z1]
export const co = (d, [a, b, c, e], y0, y1, o, col, top) => d.b(a - o, b + o, y0, y1, c - o, e + o, col, 0, top);
// broad steps down toward the viewer from height y at depth z
export const steps = (d, u0, u1, y, z, n, c = CON, lo = -1.4) => { for (let i = 0; i < n; i++) d.b(u0, u1, lo, y - (i + 1) * y / (n + 1), z + i * .36, z + i * .36 + .36, c); };
// pediment and the roof behind it: tympanum tc set back, raking cornice cc, roof rc running from z back to zb
export const pediment = (d, u0, u1, y, rise, z, zb, tc, cc, rc, { th = .5, o = .5, m = 0 } = {}) => { const { k } = d, Y = d.y + y, um = (u0 + u1) / 2, a = u0 - o, b = u1 + o, f = z + o, t = th; k.poly([[u0, Y, z], [u1, Y, z], [um, Y + rise, z]], tc);
  for (const s of [-1, 1]) { const e = s < 0 ? a : b, P = [[e, Y, f], [um, Y + rise + .12, f], [um, Y + rise + .12 + t, f], [e, Y + t, f]], Q = [[e, Y, z], [um, Y + rise + .12, z]]; k.poly(s < 0 ? P : [...P].reverse(), cc); const L = [P[0], Q[0], Q[1], P[1]]; k.poly(s < 0 ? L : L.reverse(), cc); const R = [P[3], P[2], [um, Y + rise + .12 + t, zb], [e, Y + t, zb]]; k.poly(s < 0 ? R : R.reverse(), rc, m); const E = [[e, Y, zb], [e, Y, f], [e, Y + t, f], [e, Y + t, zb]]; k.poly(s < 0 ? E : E.reverse(), cc); } };
// letters flat on a wall
export const say = (t, u, y, w, h, s, z = .1, o = {}) => t.k.sign(u, t.y + y, w, h, { t: s, fg: '#4a4a48', font: 'serif', ...o }, z);
// round thing from a profile [[radius, height], ...]
export const lathe = (d, u, y, z, p, c, n = 24, m = 0) => { const B = d.k.B; B.mat = m; B.lathe(u, d.y + y, z, p, hex(c), n); B.mat = 0; };
// the same building for the skyline: f draws with d.b and friends, but nothing on the ground is known there
export const L9 = (at, a, h, c, o, f, far) => { const s = H(at, a, h, c, o, f), add = s.add; let q; s.add = (k, e) => add(k, e); if (far) s.far = (k, e) => { q ||= o.fr; k.at(q[0], q[1], Math.atan2(-Math.cos(a), Math.sin(a))); far({ k, y: e.base, b(u0, u1, y0, y1, z0, z1, col, m = 0, t) { k.box(u0, u1, this.y + y0, this.y + y1, z0, z1, col, m, t); } }); }; return s; };
// where a map point lies in the frame of d: [u, z]
export const uv = (d, X, Z) => [(X - d.x0) * d.nz - (Z - d.z0) * d.nx, (X - d.x0) * d.nx + (Z - d.z0) * d.nz];
// draw in a frame of its own: middle of a wall at map point X, Z whose outward normal points along angle a
export const turn = (d, X, Z, a, f) => { const { k } = d, nx = Math.cos(a), nz = Math.sin(a), t = Object.assign(Object.create(Object.getPrototypeOf(d)), d, { x0: X, z0: Z, nx, nz, gr: (u, z) => { const [a1, b1] = uv(d, X + nz * u + nx * z, Z - nx * u + nz * z); return d.gr(a1, b1); } }); k.at(X, Z, Math.atan2(-nx, nz)); f(t); k.at(d.x0, d.z0, Math.atan2(-d.nx, d.nz)); };
// the same for a wall between two corners of the footprint, left to right as seen from outside: f(t, half width)
export const face = (d, x0, z0, x1, z1, f) => turn(d, (x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(x1 - x0, z0 - z1), (t) => f(t, Math.hypot(x1 - x0, z1 - z0) / 2));
// window glass in a color of its own (plain glass is nearly black by day); absolute heights, y = the floor it belongs to
export const tint = (k, u0, u1, y0, y1, z, c, y) => k.quad(u0, u1, y0, y1, z, c, 0, 25, [[u0 + 500, y0 - y], [u1 + 500, y0 - y], [u1 + 500, y1 - y], [u0 + 500, y1 - y]]);
