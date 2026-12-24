// Gorman Street's buff brick flats with blue doors and the shingle-topped blocks opposite, the town houses behind the pines on Avent Ferry Road, and the wood-sided rows, long garages and white rail fence on Thistledown Drive.
import { M, W, K, bld, says } from './capital_parts.js';
import { xz, rails, cars, lamp } from './wfs_parts.js'; import { long, only, band, board, dots } from './sw2_parts.js'; import { grid, looks } from './sw3_parts.js'; import { S, PI, SH, SM, rows, mesh } from './sw4_parts.js';
export const CFG = { name: 'Gorman Street', ax: [0, 1], sides: ['E', 'W'], x0: 1980, x1: 2270, cov: 11, q: [-5000, -4760] };
const BUF = 0xc79f72, BLU = 0x2f6fc0, DKR = 0x5c5650, OLV = 0x55564c, BB = 0x7c5a48, GR = 0x5d6164;
// two floors of buff brick, low roof: white panel bays with a blue door under each stair landing
export const buff = (at, h, a) => bld(at, h, BUF, { hvac: 0, r: { hip: 0, c: DKR, rise: 1.9, over: .7, m: SH, wc: 0xe9e4d8 }, all: [(k, q) => { if (q.L < 9 || Math.abs(looks(k, a)) < .5) return grid(2, 4.5, { h: h, w: 1.1 })(k, q); const n = Math.max(1, Math.round(q.L / 11)), f = q.h / 2; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base; k.box(u - 1.5, u + 1.5, y, q.top - .1, 0, .06, 0xece7da, M.lap); k.box(u - .5, u + .5, y + .05, y + 2.15, .06, .12, BLU); k.box(u - 1.7, u + 1.7, y + 2.5, y + 2.7, 0, 1.3, W); k.glass(u - .6, u + .6, y + f + .9, y + f + 2.2, .08, 'win', y); for (const s of [-1, 1]) for (const v of [y + .9, y + f + .9]) { const m = u + s * q.L / n * .33; k.box(m - .85, m + .85, v - .1, v + 1.6, 0, .06, W); k.glass(m - .75, m + .75, v, v + 1.5, .08, 'win', v); k.box(m - .04, m + .04, v, v + 1.5, .08, .12, W); k.box(m - .75, m + .75, v + .72, v + .78, .08, .12, W); } } }] });
// brown brick below, dark shingle upper floor that overhangs a little
export const shing = (at, h, a) => bld(at, h, BB, { hvac: 0, r: { hip: 0, c: GR, rise: 2.2, over: .5, m: SH, wc: 0x9a9c98 }, all: [(k, q) => { const y = q.base + q.h * .5; k.box(q.X(0) - .3, q.X(1) + .3, y, q.top, 0, .35, OLV, SH); k.box(q.X(0) - .32, q.X(1) + .32, y - .2, y, 0, .38, W); const n = Math.max(1, Math.round(q.L / 4)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - .8, u + .8, y + .6, y + 2.2, .35, .42, W); k.glass(u - .7, u + .7, y + .7, y + 2.1, .44, 'win', y); if (i % 3 === 1) k.box(u - .5, u + .5, q.base, q.base + 2.1, 0, .08, 0x3a4440); else { k.box(u - .8, u + .8, q.base + .7, q.base + 2.2, 0, .06, W); k.glass(u - .7, u + .7, q.base + .8, q.base + 2.1, .08, 'win', q.base); } } }] });
// town houses in the trees
export const town = (at, h, c, rc, o = {}) => bld(at, h, c, { m: M.lap, hvac: 0, r: { hip: 0, c: rc, rise: 2.6, over: .5, m: SH, wc: c }, all: [grid(o.fl ?? 2, 3.9, { w: 1.2, h, f: o.f ?? W }), band(-8, .5, 0x8a6a58, .06, M.brick)] });
// brown wood rows: bay windows below, small gables over every other house
const wood = (at, h, c) => bld(at, h, c, { m: M.batten, hvac: 0, r: { hip: 0, c: 0x6a625a, rise: 2.6, over: .5, m: SH, wc: c }, all: [(k, q) => { if (q.L < 9) return grid(2, 4, { h, f: 0xd8d2c4 })(k, q); const n = Math.max(1, Math.round(q.L / 6)), s = q.L / n; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base, z = .6; k.box(u - 1.2, u + 1.2, y + .5, y + 2.4, 0, z, 0xd8d2c4); k.glass(u - 1, u + 1, y + .8, y + 2.2, z + .02, 'win', y); k.box(u - 1.3, u + 1.3, y + 2.4, y + 2.55, 0, z + .15, 0x6a625a); k.box(u + s * .33 - .45, u + s * .33 + .45, y, y + 2.1, 0, .08, [0x3a4a44, 0x7a3a30, 0x2f3b4c][i % 3]); k.box(u - .8, u + .8, y + h * .5 + .8, y + h * .5 + 2.1, 0, .06, 0xd8d2c4); k.glass(u - .7, u + .7, y + h * .5 + .9, y + h * .5 + 2, .08, 'win', y); if (i & 1) k.gable(u, q.top - .3, 3.4, 2.4, 1.6, .5, 0x6a625a, c, { over: .3, m: SH }); } }] });
// long garages: a row of plain white doors
const garage = (at) => bld(at, 2.7, 0x8f8574, { m: M.lap, hvac: 0, r: { hip: 0, c: 0x6d6a66, rise: 1.7, over: .4, m: SH, wc: 0x8f8574 }, all: [long(18, 40, (k, q) => { const n = 7; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 1.3, u + 1.3, q.g(u) - .1, q.base + 2.2, 0, .06, 0xe6e2d6); for (let j = 1; j < 4; j++) k.box(u - 1.3, u + 1.3, q.base + j * .55, q.base + j * .55 + .04, .06, .08, 0xb9b4a6); } })] });
export const SPOTS = [
  // Gorman Street, west side
  ...[[-4910, 2064], [-4889, 1999], [-4927, 2092], [-4943, 2055], [-4958, 2144], [-4957, 2114], [-4926, 1988]].map((p, i) => buff(p, 5.7, [.29, .28, .03, .29, .03, .04, .29][i])),
  ...[[-4933, 2237], [-4931, 2174], [-4958, 2205], [-4983, 2169]].map((p) => buff(p, 5.5, 0)), buff([-4972, 2014], 5.7, .27),
  // east side
  shing([-4859, 2192], 5.7, PI), shing([-4826, 2215], 5.7, S), ...[[-4809, 2176], [-4793, 2247], [-4835, 2118], [-4785, 2081]].map((p) => shing(p, 5.6, S)), town([-4816, 2003], 5.5, 0xb7b2a4, GR), town([-4776, 2009], 5.5, 0xa9a698, GR),
  // Avent Ferry Road: sorority house under its green metal roof, stepped town houses down the hill
  bld([-5340, 2659], 6.6, 0x9a5a48, { a: -2.24, hvac: 0, r: { hip: 1, c: 0x4f7a64, rise: 3.6, over: .8, m: SM }, all: [rows([[1.1, 1.7], [4.2, 1.5]], 3.4, { w: 1.2 }), band(3.1, 3.35, 0xe9e4d6, .1), only(-2.24, .5, long(12, 40, (k, q) => { const b = q.top; k.box(-4.6, 4.6, b - .4, b, 0, 3, W); k.gable(0, b, 9.4, 3.4, 2.2, 3, 0x4f7a64, W, { over: .3, m: SM }); for (const u of [-4.2, -1.6, 1.6, 4.2]) k.cyl(u, q.g(u, 2.6) - .3, 2.6, .24, .2, b - .4 - q.g(u, 2.6) + .3, W, 10); k.box(-.7, .7, q.base, q.base + 2.5, 0, .1, 0x2f4a40); }))] }),
  ...[[-5441, 2644], [-5420, 2676], [-5399, 2710], [-5367, 2726], [-5468, 2668]].map((p, i) => town(p, 5.5, [0xb9b09c, 0x9fa39c, 0xc2b8a2][i % 3], GR)),
  ...[[-5947, 2610], [-5992, 2596], [-6030, 2577], [-5954, 2659], [-6001, 2650]].map((p, i) => town(p, 5.2, [0xa79c88, 0x8f938c, 0xb8ae9a][i % 3], 0x4c4f52)),
  // Thistledown Drive
  garage([-5003, 3927]), garage([-5081, 3874]), garage([-5139, 3836]),
  ...[[[-5102, 3900], 8.4], [[-5158, 3864], 8.4], [[-4989, 3964], 8.4], [[-5025, 3973], 8.4], [[-5216, 3833], 7.5]].map(([p, h], i) => town(p, h, i & 1 ? 0xb7ab96 : 0xa3a49c, 0x7a7068, { fl: 3 })),
  wood([-4957, 3866], 5.3, 0x6b5a48), wood([-4883, 3841], 5, 0x5f6250), wood([-4867, 3801], 5, 0x6b5a48), wood([-4908, 3878], 5.4, 0x74604c), wood([-4935, 3828], 5.6, 0x5f6250), wood([-4935, 3781], 5.6, 0x6b5a48), wood([-4895, 3761], 5.4, 0x74604c),
];
export const CLEAR = [...dots([[-4900, 2060], [-4911, 2150], [-4915, 2230]], 14, 6), ...dots([[-4872, 2176], [-4872, 2210]], 11, 5), ...dots([[-5010, 3908], [-4990, 3918]], 10, 4)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  // white three-rail fence on the uphill side
  ...[[[-5128, 3798.5], [-5098, 3813.5]], [[-5086, 3821], [-5046, 3850.5]], [[-5034, 3858.5], [-4990, 3888.5]]].flatMap(([[a, b], [c, d]]) => { const L = Math.hypot(c - a, d - b), n = Math.round(L / 5), t = Math.atan2(d - b, c - a), s = L / n; return Array.from({ length: n }, (_, i) => xz(a + (c - a) * (i + .5) / n, b + (d - b) * (i + .5) / n, t, (k, y, T) => { const l = T(-s / 2, 0), g = T(s / 2, 0); for (const u of [-s / 2, 0]) { const v = u ? l : (l + g) / 2; k.box(u - .08, u + .08, v - .3, v + 1.25, -.08, .08, W); } for (const v of [.35, .72, 1.08]) k.bar([-s / 2, l + v, 0], [s / 2, g + v, 0], .06, W); }, [[-s / 2, s / 2, 0]])); }),
];
