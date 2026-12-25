// North Carolina State Legislative Building on Jones Street, 1963: a square of white marble on a broad terrace, a ring of plain square columns under a thin deep roof, tall dark windows between them,
// shrubs along the roof edge, and above it a cross of halls with pointed windows and five pyramid roofs. By eye from street and aerial photographs; the plan is the map's.
import { L9, M, OFF, K, turn, hex, say } from './l9_parts.js';
export const CFG = OFF('Legislative Building (l9)');
const WL = 0xf3f1ea, WP = 0xe2ded2, SH = 0x8f8d86, RF = 0x65706f, RL = 0x525d5c, GOLD = 0xc8a24c, HG = 0x4f7f3c, HG2 = 0x5c8c45, AT = [95.5, 749.5], A = Math.atan2(103.3, -4.5), Q = Math.PI / 2, R = 41.6, Y1 = 7.2, Y2 = 8.15, Y3 = 12.1;
// a pyramid roof with the pattern of its metal sheets
const pyr = (t, u, z, w, rise) => { const { k } = t, y = t.y + Y3 + .45, h = w / 2; k.hip(u, y, z, w, w, rise, 0, RF, 0); for (const [sx, sz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const e = s * h * (i / 5 * 2 - 1), q = (a, v) => { const o = h - (h * v) + .03; return sz ? [u + a * sz, y + rise * v + .03, z + sz * o] : [u + sx * o, y + rise * v + .03, z - sx * a]; }, v = Math.min(.96, (h - e * s) / (2 * h)), b = e - s * -v * h; k.bar(q(e, 0), q(b, v), .035, RL); } k.cyl(u, y + rise - .05, z, .04, .03, 1.5, SH, 5); };
// one side of the building, z measured from its middle
const side = (t, i) => {
  const { k, y } = t, W0 = 37.4;
  for (let j = 0; j < 16; j++) { const c = -40 + j * 5, m = c + 2.5; t.b(c - .38, c + .38, .1, Y1, 39.8, 40.56, WL);
    if (!i && (j === 7 || j === 8)) { const a = c + .5, b = c + 4.5, s = j === 7 ? a : b - 2; k.glass(a, b, y + .1, y + Y1, W0 + .06, 'win', y); for (const u of [a, a + 1.33, a + 2.67, b]) t.b(u - .05, u + .05, .1, Y1, W0 + .06, W0 + .16, GOLD); for (const v of [2.75, 3.35]) t.b(a, b, v - .05, v + .05, W0 + .06, W0 + .15, GOLD); for (const e of [s + .05, s + 1]) { t.b(e, e + .95, .1, 2.7, W0 + .16, W0 + .22, GOLD); k.quad(e + .12, e + .83, y + .35, y + 2.55, W0 + .24, 0x26292b); } continue; }
    k.glass(m - 1.2, m + 1.2, y + .15, y + Y1, W0 + .06, 'win', y); k.quad(m - 1.2, m + 1.2, y + 3.5, y + 4, W0 + .1, 0x24282a); t.b(m - .05, m + .05, .15, Y1, W0 + .06, W0 + .16, 0xbab5a6); }
  // shrubs along the roof edge
  for (let j = 0; j < 27; j++) { const u = -40.4 + j * 3; t.b(u + .1, u + 2.7, Y2, Y2 + .62 + (j * 7 % 4) * .09, 39.7, 40.9, j % 3 ? HG : HG2); }
  // hall with nine pointed windows under a roof that flares out
  const z = 30.5, w = 11.25, a = y + Y2, b = y + Y3, wn = (f) => { for (let j = 0; j < 9; j++) f(-10 + j * 2.5); };
  t.b(-w, w, Y2, Y3, 9, z, WL); wn((u) => arch(t, u, z)); for (const s of [-1, 1]) turn(t, t.x0 + t.nz * s * w + t.nx * 21.5, t.z0 - t.nx * s * w + t.nz * 21.5, Math.atan2(t.nz, t.nx) - s * Q, (q) => { for (let j = 0; j < 7; j++) arch(q, -7.5 + j * 2.5, 0); });
  const S = (P) => k.poly(P, 0xd9d6cb), f = a + 2.95; S([[-w, f, z + .02], [w, f, z + .02], [13.3, b, 33.2], [-13.3, b, 33.2]]); for (const s of [-1, 1]) { const P = [[s * w, f, z], [s * w, f, 13.3], [s * 13.3, b, 13.3], [s * 13.3, b, 33.2]]; S(s > 0 ? P : P.reverse()); }
  t.b(-13.3, 13.3, Y3, Y3 + .45, i & 1 ? 13.3 : 0, 33.2, WL, 0, 0xc9c6bc); pyr(t, 0, 20.4, 19, 6.1);
  // roof garden in the corner
  t.b(15.5, 29.5, Y2, Y2 + .5, 15.5, 29.5, 0xcfc7b6, 0, 0x8b7f66); for (let j = 0; j < 9; j++) { const u = 18 + (j % 3) * 4.5, v = 18 + (j / 3 | 0) * 4.5; k.ball(u, y + Y2 + 1.1, v, 1.35 + (j * 5 % 3) * .2, j % 2 ? HG : HG2, 1.1); }
};
const arch = (t, u, z) => { const { k, y } = t, a = y + Y2 + .15, b = y + Y2 + 2.95, h = b - .8; k.glass(u - 1, u + 1, a, h, z + .04, 'win', y + Y2); k.poly([[u - 1, h, z + .04], [u + 1, h, z + .04], [u, b, z + .04]], 0x2a3238); k.quad(u - .03, u + .03, a, b - .05, z + .07, 0x59605f); };
// flag of n bands beside a pole
const flag = (t, u, z, us) => { const { k, y } = t, h = 14, w = 3.2, y1 = y + h - .4; k.cyl(u, y, z, .1, .06, h, 0x9aa0a2, 8); k.ball(u, y + h, z, .13, GOLD); for (const s of [0, 1]) { const q = (a, b, c, d, col, o = 0) => k.poly([[u + a, c, z + .02 + o], [u + b, c, z + .02 + o], [u + b, d, z + .02 + o], [u + a, d, z + .02 + o]][s ? 'reverse' : 'slice'](), col); if (us) { for (let i = 0; i < 7; i++) q(.08, w, y1 - 2 + i * .286, y1 - 2 + (i + 1) * .286, i & 1 ? 0xf2f0ea : 0xb5303a); q(.08, 1.35, y1 - 1.14, y1, 0x2c4478, s ? -.02 : .02); } else { q(1.15, w, y1 - 1, y1, 0xb5303a); q(1.15, w, y1 - 2, y1 - 1, 0xf2f0ea); q(.08, 1.15, y1 - 2, y1, 0x2c4478); } } };
const leg = L9(AT, A, .1, WL, { m: M.stucco, rc: 0xd2cfc5, own: 0, fr: [92.3, 803.4] }, (d) => {
  const { k, y, L, D } = d, w = L / 2;
  // terrace: a white wall that grows as the ground falls away to the north and west, with panels of pierced block
  d.b(-w + .1, w - .1, -9, .06, -D + .1, -.1, WP, M.concrete, 0xd6d2c6); d.b(-w, w, -.3, .1, -D, 0, WL, 0, 0xd6d2c6);
  const wall = (t, l) => { const h = l / 2, N = Math.floor(l / 6.4), s = l / N; for (let i = 0; i < N; i++) { const u = -h + s * (i + .5), g = Math.max(t.gr(u - s / 2, .5), t.gr(u + s / 2, .5)) - t.y; if (g > -1.5) continue; t.k.quad(u - 2.3, u + 2.3, t.y + g + .25, t.y - .6, .03, 0xc9c4b6); const r = Math.min(8, Math.floor((-.85 - g) / .52)); for (let a = 0; a < 7; a++) for (let b = 0; b < r; b++) t.k.quad(u - 1.95 + a * .6, u - 1.65 + a * .6, t.y - 1.05 - b * .52, t.y - .75 - b * .52, .05, 0x7d7a70); } }; for (const s of [-1, 1, 2]) { const u = s === 2 ? 0 : s * w, z = s === 2 ? -D : -D / 2; turn(d, d.x0 + d.nz * u + d.nx * z, d.z0 - d.nx * u + d.nz * z, Math.atan2(d.nz, d.nx) - s * Q, (t) => wall(t, s === 2 ? L : D)); }
  for (const s of [-1, 1, 2]) d.side(s, (t) => { const h = t.L / 2 - .5, n = Math.round(h * 2 / 3); for (let i = 0; i < n; i++) { const u = -h + 2 * h * i / n; t.b(u, u + 2 * h / n - .15, .1, .75 + (i * 5 % 3) * .1, -1.7, -.4, i % 4 ? HG : HG2); } });
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++) { const u = s * (9.5 + i * 3); d.b(u - 1.4, u + 1.4, .1, .95 + (i * 5 % 3) * .06, -1.6, -.3, i % 4 ? HG : HG2); if (i % 3 === 1) k.ball(u, y + .9, -3.2, 1.05, HG2, .9); }
  turn(d, ...AT, A, (t) => {
    t.b(-37.4, 37.4, .06, Y1, -37.4, 37.4, WP); // the wall behind the columns, then the roof: two thin white edges with a shadow line between them
    t.b(-R, R, Y1, Y1 + .32, -R, R, WL); t.b(-R + .3, R - .3, Y1 + .32, Y2 - .3, -R + .3, R - .3, SH); t.b(-R, R, Y2 - .3, Y2, -R, R, WL, 0, 0xbdb9ad);
    pyr(t, 0, 0, 14.6, 4.9);
    k.cyl(0, t.y + .1, 46.4, 4.1, 4.1, .05, 0xc9a873, 28); k.cyl(0, t.y + .14, 46.4, 3.5, 3.5, .04, 0xe6dfcb, 28); // round terrazzo medallion, left plain
    flag(t, -7.4, 49.5, 1); flag(t, 7.4, 49.5, 0); for (const s of [-1, 1]) for (const u of [5.6, 9.6]) { k.cyl(s * u, t.y + .1, 43, .75, .95, .8, WL, 10); k.ball(s * u, t.y + 1.3, 43, .95, u > 6 ? 0x7f9c3a : HG2, .9); }
  });
  for (let i = 0; i < 4; i++) turn(d, ...AT, A - i * Q, (t) => side(t, i));
  d.b(-19, -11.4, -.6, 1.25, .15, .4, 0x2f3335); say(d, -15.2, .62, 7, .62, 'STATE LEGISLATIVE BUILDING', .42, { fg: '#efece2' });
}, (d) => { const c = [2.9, -54]; d.b(-51, 51, -7, .1, -98, 0, WP); const b = (r, s, y0, y1, col) => d.b(c[0] - r, c[0] + r, y0, y1, c[1] - s, c[1] + s, col); b(39, 39, 0, Y1, 0x8b8d88); b(R, R, Y1, Y2, WL); b(12, 32, Y2, Y3 + .4, WL); b(32, 12, Y2, Y3 + .4, WL); for (const [u, z, w, h] of [[0, 0, 14.6, 4.9], [0, 20.4, 19, 6.1], [0, -20.4, 19, 6.1], [20.4, 0, 19, 6.1], [-20.4, 0, 19, 6.1]]) d.k.hip(c[0] + u, d.y + Y3 + .4, c[1] + z, w, w, h, 0, RF, 0); });
export const SPOTS = [leg];
