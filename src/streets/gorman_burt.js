// Gorman Street from Burt Drive to Graduate Lane: new gray porch houses, blue-gray painted flats at Lupton Circle, red brick Gorman St Village behind its hedge, brown flat-roofed Parkwood Village at Conifer Drive, cream walk-ups at Graduate Lane.
import { M, W, K, bld, wins, rw } from './capital_parts.js';
import { xz, hedge } from './wfs_parts.js'; import { apt } from './hbw_parts.js';
export const CFG = { name: 'Gorman Street', ax: [0, 1], sides: ['W', 'E'], x0: 1290, x1: 1960, cov: 13, q: [-4620, -4240] };
const DG = 0x4a5057, BB = 0x8396a4, PV = 0x7d4f40, RB = 0x9c4b3a, CR = 0xe9e2d0, BNR = 0x8a6248;
// two-storey lap house, full front porch on white posts over a dark base
const porch = (k, q) => { const y = q.base, a = q.X(0) + .2, b = q.X(1) - .2, m = (a + b) / 2, H = y + 2.9; k.box(a, b, y - 2.5, y + .05, 0, 2.3, DG, M.lap); k.poly([[a - .3, H, 2.7], [b + .3, H, 2.7], [b + .3, H + .9, .05], [a - .3, H + .9, .05]], 0xc4c8ca, M.seam); k.box(a - .2, b + .2, H - .25, H, 2.2, 2.5, W); k.box(a, b, H - .27, H - .22, 0, 2.3, 0xe8e8e4); for (let i = 0; i < 4; i++) { const u = a + .15 + (b - a - .3) * i / 3; k.box(u - .1, u + .1, y, H - .2, 2.1, 2.3, W); } k.box(a, b, y + .92, y + 1, 2.14, 2.24, K); for (let u = a + .3; u < b - .2; u += .32) k.box(u - .03, u + .03, y + .1, y + .95, 2.17, 2.21, K);
  k.box(m - .6, m + .6, y, y + 2.35, 0, .06, W); k.box(m - .46, m + .46, y, y + 2.2, .06, .1, 0x3a4650); for (const s of [-1, 1]) { const u = m + s * (b - a) * .3; k.box(u - .85, u + .85, y + .6, y + 2.3, 0, .05, W); k.glass(u - .72, u + .72, y + .72, y + 2.18, .07, 'win', y); k.box(u - .04, u + .04, y + .72, y + 2.18, .07, .1, W); } };
const home = (at, a, c, i = 0) => bld(at, 5.7, c, { a, m: M.lap, hvac: 0, r: { hip: 1, c: 0xd0d3d4, rise: 1.9, over: .6, m: M.shingle } }, { F: [porch, wins(3, .1, .9, { y: -2.1, h: 1.3, w: i & 1 ? 1 : 1.5, f: W })], L: [rw(4, { w: 1, h: 1.3, y: -2.1 }), rw(5, { w: 1, h: 1.4, y: 1 })], R: [rw(4, { w: 1, h: 1.3, y: -2.1 }), rw(5, { w: 1, h: 1.4, y: 1 })], B: [rw(4, { w: 1, h: 1.3, y: -2.1 })] });
const HC = [0x8d969c, 0xe6e4da, 0xb9b09c, 0x6d7a84, 0xa3acb0];
const homes = (P, a) => P.map(([x, z], i) => home([x, z], a, HC[i % 5], i));
const lupton = (at, a) => apt(at, 3.5, BB, { box: a, p: 'wdwvw', r: { c: 0x55595e, rise: 1.1, over: .7, m: M.shingle, wc: BB }, f: { fl: 1, dc: [0xc8352c, 0xd8702a], ww: 1.6, wh: 1.2, lift: .5 } });
// brown brick with a dark shingled brow; cream panel between the upper and lower windows
const park = (at, o = {}) => apt(at, 6.1, PV, { p: 'wwdww', bay: 2.9, rc: 0xe6e6e2, f: { fl: 2, ww: 1.5, wh: 1.4, f: 0xd8ccb2, dc: 0x3f4a42 }, more: [(k, q) => { if (q.L < 2) return; k.poly([[q.X(0), q.top - 1, .5], [q.X(1), q.top - 1, .5], [q.X(1), q.top + .25, .12], [q.X(0), q.top + .25, .12]], 0x54463c, M.shingle); k.box(q.X(0), q.X(1), q.top - 1.06, q.top - 1, 0, .5, 0x3f342d); }], ...o });
const village = (at) => apt(at, 8.6, RB, { p: 'wwbww', r: { hip: 1, c: 0x7d8488, rise: 3.4, over: .6, m: M.shingle }, f: { fl: 3, ww: 1.1, wh: 1.5, sc: W, rc: W }, more: [(k, q) => k.box(q.X(0), q.X(1), q.base + 2.7, q.base + 2.9, 0, .05, 0xd8ccb8)] });
const grad = (at, r = {}, o = {}) => apt(at, 8.6, CR, { m: M.lap, p: 'wbwsw', r: { hip: 1, c: BNR, rise: 2.6, over: .6, m: M.shingle, ...r }, f: { fl: 3, ww: 1.1, wh: 1.4, sc: W, rc: W, post: W }, ...o });
export const SPOTS = [
  ...homes([[-4327, 1377], [-4333, 1392], [-4338, 1407], [-4347, 1421]], .38), ...homes([[-4349, 1434]], .39),
  ...homes([[-4372, 1417], [-4386, 1411], [-4400, 1407], [-4416, 1400], [-4428, 1396]], -1.2), ...homes([[-4333, 1495], [-4313, 1496], [-4299, 1502], [-4283, 1508]], -1.23),
  apt([-4328, 1355], 5.6, 0xd8d2c2, { box: -1.2, m: M.lap, p: 'wdw', r: { c: 0x6a6f74, rise: 2, over: .4, m: M.shingle }, f: { fl: 2, ww: 1, sh: 0x3a4a56 } }),
  ...[[-4384, 1360, -1.17], [-4404, 1313, .03], [-4401, 1333, .03]].map(([x, z, a]) => bld([x, z], 8.8, 0xdfe1df, { a, m: M.lap, rc: 0xe8eaea, hvac: 0, r: { c: 0xd4d8da, rise: 1.6, over: .4, m: M.seam } }, { F: [(k, q) => { const n = Math.max(3, Math.round(q.L / 6)); for (let i = 0; i < n; i++) { const a0 = q.X(i / n), a1 = q.X((i + 1) / n), m = (a0 + a1) / 2, g = q.g(m); if (i & 1) k.box(a0 + .05, a1 - .05, g - 1, q.top, 0, .12, 0x6f7a82, M.lap); k.box(m - 1.9, m + .7, g - .1, g + 2.4, .12, .18, W); for (const y of [q.top - 5.4, q.top - 2.5]) { k.box(m - 1.6, m + 1.6, y, y + 1.7, .1, .16, W); k.glass(m - 1.45, m + 1.45, y + .12, y + 1.58, .18, 'win', y - .6); k.box(m - .05, m + .05, y + .12, y + 1.58, .18, .22, W); } k.box(m + 1.1, m + 2.1, g, g + 2.2, .12, .18, 0x33414c); } }], B: [rw(3.2, { w: 1.3, h: 1.5, y: -2.3 }), rw(3.2, { w: 1.3, h: 1.5, y: -5.2 })], L: [wins(2, .2, .8, { w: 1, h: 1.4, y: -2.3 })], R: [wins(2, .2, .8, { w: 1, h: 1.4, y: -2.3 })] })),
  apt([-4293, 1418], 7.6, 0xcfd2cf, { m: M.lap, p: 'wbwsw', r: { hip: 1, c: 0x7d766c, rise: 2.8, over: .6, m: M.shingle }, f: { fl: 3, sc: W, rc: W, post: W } }),
  apt([-4387, 1481], 4.6, 0x8d5a4a, { p: 'wdw', r: { hip: 1, c: 0x4a4d50, rise: 1.8, over: .7, m: M.shingle }, f: { fl: 1, dc: 0x2f3f4a, lift: .4 } }),
  lupton([-4392, 1522], 1.89), lupton([-4413, 1577], -1.2), lupton([-4443, 1509], 1.93), lupton([-4452, 1562], -1.2), lupton([-4473, 1529], .1),
  village([-4339, 1553]), village([-4364, 1629]),
  park([-4449, 1593]), park([-4456, 1646]), park([-4468, 1702]), park([-4387, 1689]), park([-4435, 1760]), park([-4473, 1800]), park([-4375, 1808]), park([-4306, 1723]), park([-4291, 1671]),
  grad([-4518, 1836]), grad([-4530, 1875]), grad([-4607, 1861]), grad([-4551, 1906]),
  ...[[-4557, 1655, 1.3], [-4592, 1702, -.29], [-4596, 1749, -.28], [-4594, 1789, 1.3]].map(([x, z, a]) => grad([x, z], { hip: 0, c: 0x6c7278, wc: CR }, { box: a })),
  ...[[-4453, 1879], [-4476, 1928], [-4403, 1882]].map((p) => apt(p, 5.6, 0x94604a, { p: 'wbwdw', r: { hip: 1, c: 0x85786a, rise: 2.2, over: .6, m: M.shingle }, f: { fl: 2, dc: 0x4a3a30 } })),
];
export const CLEAR = [[-4316, 1381, 5], [-4322, 1396, 5], [-4327, 1411, 5], [-4337, 1427, 5], [-4336, 1441, 5], [-4376, 1540, 5]];
export const NOPARK = [];
export const ROWS = [];
const board = (_, lines, bg, fg, o = {}) => (k, y) => { const w = o.w ?? 1.5, h = o.h ?? 1.3; for (const s of [-w - .1, w + .1]) k.box(s - .09, s + .09, y - .5, y + h + .75, -.09, .09, o.p ?? W); k.box(-w, w, y + .5, y + .5 + h, -.06, .06, bg); for (const s of [1, -1]) k.flat([[-s * w * .94, y + .58, s * .08], [s * w * .94, y + .58, s * .08], [s * w * .94, y + .42 + h, s * .08], [-s * w * .94, y + .42 + h, s * .08]], { t: lines, fg, bg: '#' + bg.toString(16).padStart(6, '0'), font: o.font ?? 'serif' }, w * 1.9, h * .85); };
export const EXTRAS = [
  xz(-4374, 1595, 1.88, board(0, ['GORMAN ST', 'VILLAGE'], 0x9a2f2c, '#ffffff'), 1.4), xz(-4384.5, 1546, 1.9, board(0, 'LUPTON FLATS', 0xc02a30, '#ffffff', { w: 1.7, h: 1.1 }), 1.5), xz(-4562, 1826, 2.87, board(0, ['STUDENT', 'APARTMENTS'], 0x6a2f2a, '#f2ead6', { p: 0x5a4636 }), 1.4),
  // Parkwood's low brick entrance wall
  xz(-4424, 1733.5, 2.3, (k, y) => { k.box(-2.3, 2.3, y - .6, y + 1.6, -.3, .3, RB, M.brick); k.box(-2.45, 2.45, y + 1.6, y + 1.75, -.38, .38, 0xd8d0c0); for (const s of [1, -1]) k.flat([[-s * 2, y + .5, s * .33], [s * 2, y + .5, s * .33], [s * 2, y + 1.3, s * .33], [-s * 2, y + 1.3, s * .33]], { t: 'PARKWOOD', fg: '#f4f0e4', bg: '#3a5a46', font: 'serif' }, 4, .8); }, 1.8),
  ...hedge([[-4360, 1551], [-4369.5, 1577]], .55), ...hedge([[-4376.5, 1602], [-4392, 1652]], .55),
  ...[[-4428, 1688], [-4430.3, 1692.5], [-4432.6, 1697], [-4435, 1701.5], [-4437.3, 1706]].flatMap(([x, z]) => hedge([[x, z], [x - .5, z + .9]], .8)),
];
