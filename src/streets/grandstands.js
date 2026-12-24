// School and college grandstands: stepped aluminum rows rising away from the field, aisles, rails, a frame underneath and a press box on the big ones. Placed over the mapped outlines, sizes read from the aerials.
import { M, W, out, whole, sub, STEEL } from './fair_parts.js';
export const CFG = { name: 'Stands', ax: [1, 0], sides: ['A', 'B'], x0: 1e6, x1: 1e6, cov: 0 };
const AL = 0xd3d8da, AL2 = 0xbfc6c9, TRD = 0xa9b0b4;
// rows run along u, the field is toward -z; w(t) gives the two ends of the row t (0 front .. 1 back)
export const rows = (k, q, { L, D, lift = 1.1, rise = .4, dep = .82, w = () => [-L / 2, L / 2], box, seat = AL, tread = TRD, solid = 0 }) => {
  const zf = -D / 2, G = (u, z) => q.T(u, z), yf = Math.max(G(-L / 2, zf), G(0, zf), G(L / 2, zf)) + lift, N = Math.max(3, Math.round(D / dep)), n = q.far ? Math.max(2, Math.ceil(N / 4)) : N, dz = D / n, dy = rise * N / n, col = (i) => Array.isArray(seat) ? seat[i % seat.length] : seat;
  for (let i = 0; i < n; i++) { const [a, b] = w((i + .5) / n), z = zf + dz * i, y = yf + dy * i; k.box(a, b, y - (solid ? 3 : .12) - (q.far ? dy : 0), y, z, z + dz + .04, tread, solid ? M.concrete : 0);
    if (q.far) continue; const cut = Math.max(1, Math.round((b - a) / 11)), s = (b - a) / cut; for (let j = 0; j < cut; j++) k.box(a + s * j + .55, a + s * (j + 1) - .55, y + .3, y + .4, z + .3, z + .62, col(j)); if (!solid) k.box(a, b, y - dy, y - .1, z - .02, z + .02, AL2); }
  const [b0, b1] = w(.99), [f0, f1] = w(.01), zb = -zf, yb = yf + dy * (n - 1); if (q.far) return; const post = (u, z, y) => k.bar([u, G(u, z) - .3, z], [u, y, z], .07, STEEL);
  if (!solid) { for (let u = b0 + .2; u <= b1; u += Math.max(3, (b1 - b0 - .4) / Math.max(2, Math.round((b1 - b0) / 6)))) { post(u, zb - .2, yb - .1); post(u, 0, (yf + yb) / 2 - .2); k.bar([u, G(u, zb) + .3, zb - .2], [u, (yf + yb) / 2 - .4, 0], .05, STEEL); } for (let u = f0 + .2; u <= f1; u += Math.max(3, (f1 - f0 - .4) / Math.max(2, Math.round((f1 - f0) / 6)))) post(u, zf + .2, yf - .1); }
  for (const h of [.55, 1.05]) { k.bar([b0, yb + h, zb], [b1, yb + h, zb], .035, STEEL); if (lift > .8) k.bar([f0, yf + h, zf - .1], [f1, yf + h, zf - .1], .035, STEEL); let p = null; for (let i = 0; i < n; i++) { const [a, b] = w((i + .5) / n), c = [a, b, yf + dy * i + h, zf + dz * (i + .5)]; if (p) { k.bar([p[0], p[2], p[3]], [c[0], c[2], c[3]], .035, STEEL); k.bar([p[1], p[2], p[3]], [c[1], c[2], c[3]], .035, STEEL); } p = c; } }
  if (box) { const [u, wd, c] = box, y = yb + .3; k.box(u - wd / 2, u + wd / 2, y, y + 2.9, zb - 2.6, zb + .3, c); k.box(u - wd / 2 - .3, u + wd / 2 + .3, y + 2.9, y + 3.1, zb - 3.1, zb + .5, 0xe9e7e0); k.box(u - wd / 2 + .4, u + wd / 2 - .4, y + 1.1, y + 2.3, zb - 2.66, zb - 2.6, 0x2b3238); for (const s of [-1, 1]) for (const z of [zb - 2.4, zb + .1]) post(u + s * (wd / 2 - .2), z, y); }
};
const st = (at, c, o) => whole(at, c, (k, y, q) => rows(k, q, o));
export const SPOTS = [
  st([1837, 15], [1836.6, 14.8, 1.669], { L: 50, D: 16.5, box: [0, 14, 0xeceae4] }), st([1966, 25], [1966.2, 24.6, -1.47], { L: 20.4, D: 8 }), // St. Augustine's
  st([3052, 539], [3051.5, 538.8, -.024], { L: 83, D: 9, box: [2, 15, 0x26467e] }), st([3053, 464], [3053, 464, Math.PI], { L: 30, D: 6.4 }), // Enloe
  st([-1316, -158], [-1313.9, -155.2, .605], { L: 61, D: 19, w: (t) => t < .5 ? [-30.5, 30.5] : [-28.4, 13.5], box: [-7, 14, 0x3f4650] }), st([-1245, -259], [-1243.5, -260, -2.565], { L: 47.6, D: 16.5, w: (t) => t < .33 ? [-23.8, 23.8] : t < .66 ? [-19, 19] : [-13, 13] }), // Broughton
  whole([-1361, -141], [-1361, -141, 0], (k, y, q) => { for (const [x, z, a, L] of [[-1367.6, -133.4, -.1, 8.5], [-1359.6, -141, .95, 12.5], [-1355, -150, 1.6, 7.5]]) sub(k, x + 1361, z + 141, a, () => rows(k, { ...q, T: (u, v) => q.T(x + 1361 + u * Math.cos(a) - v * Math.sin(a), z + 141 + u * Math.sin(a) + v * Math.cos(a)) }, { L, D: 3.6, lift: .5, rise: .32 })); }), // the ball field behind Broughton
], ROWS = [], EXTRAS = [ // the concrete benches cut into the bank along NC State's track, red and gray by section
  { xz: [-2638.2, 870.4, -2.719], solid: [[-35, 35, -5.7], [-35, 35, 5.7], [-35, 35, 0]], draw(k, y, T, x, z) { rows(k, { T }, { L: 70, D: 11.4, lift: .5, rise: .36, solid: 1, seat: [0xc2503c, 0xc2503c, 0xc9c4b6, 0xc9c4b6, 0xc9c4b6, 0xc2503c], tread: 0xb7b1a4, box: [-6, 9, 0xeceae4] }); } },
];
