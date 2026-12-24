// Method Road: Oak City Baptist Church with its white steeple at Ligon Street, the university greenhouse range and its brick head houses behind the pines, the brick children's center on Jackson Street, the Food Lion center below it and the brick student family blocks on Ligon.
import { M, W, K, bld, wins, rw, roll, dr, glassy, says, pan, cano, ribbon, fascia } from './capital_parts.js';
import { xz, hedge, rails, cars } from './wfs_parts.js'; import { arched } from './hbw_parts.js'; import { spire } from './southeast_parts.js'; import { long, only, band, board, dots } from './sw2_parts.js'; import { grid, SH, PI } from './sw3_parts.js';
export const CFG = { name: 'Method Road', ax: [0, 1], sides: ['W', 'E'], x0: -20, x1: 460, cov: 11, q: [-5060, -4630] };
const S = PI / 2, DB = 0x74443a, BR = 0x9a5644, CRM = 0xeadfb4, DK = 0x2b2e33;
const head = (at, h = 4) => bld(at, h, BR, { rc: 0xf0f0ec, all: [long(12, 90, ribbon(.04, .96, 1.1, 1.4, { f: 0xe0dccf })), long(5, 12, dr(.5, 0x4a5a5a))] });
// tall range: brick below, ribbed silver above, dark sloped collectors facing south
const tall = (at) => bld(at, 9, 0xb9c0c2, { m: M.corrugated, hvac: 0, rc: 0x4a5054, all: [(k, q) => { k.box(q.X(0), q.X(1), q.base - 1, q.base + 3.4, 0, .08, BR, M.brick); if (q.L > 20) { ribbon(.04, .96, 1.1, 1.3, { f: 0xe0dccf })(k, q); for (let i = 1; i < 10; i++) k.box(q.X(i / 10) - .1, q.X(i / 10) + .1, q.base + 3.4, q.top, 0, .12, 0x8d9496); } }] });
// student flats: brick ends, floors of white-framed glass over cream panels between brick piers
const ligon = (at, h) => bld(at, h, 0x9c5642, { rc: 0xe6e4de, all: [(k, q) => { const fl = Math.round(h / 2.8), fh = h / fl; if (q.L < 20) return; const n = Math.round(q.L / 5.2); for (let i = 0; i < n; i++) { const a = q.X((i + .1) / n), b = q.X((i + .9) / n); for (let f = 0; f < fl; f++) { const y = q.base + f * fh; k.box(a, b, y + .1, y + 1, 0, .05, 0xe6dfc8); k.box(a, b, y + 1, y + 2.5, 0, .05, W); k.glass(a + .1, b - .1, y + 1.1, y + 2.4, .07, 'win', y); k.box((a + b) / 2 - .05, (a + b) / 2 + .05, y + 1.1, y + 2.4, .07, .1, W); } } }, band(-.05, .3, 0xe0dccf, .1)] });
const store = (at, t, o = {}) => bld(at, 4.6, 0xb59c7c, { a: S, m: M.brick, rc: 0xf0f0ec, all: [only(S, .8, long(20, 80, glassy(.02, .98, o.n ?? 12, { door: 4, h: 2.7, k: o.k ?? 'market' }), cano(0, 1, 3, 2.6, 0xe6dfcd, { n: o.p ?? 9, t: .5, pc: 0xb59c7c }), fascia(1.6, 0xe6dfcd, { d: .3, up: 1 }), ...(t ? [says(t, .5, -.05, o.w ?? 9, 1.2, { z: .36, fg: o.fg ?? '#fff', bg: o.bg })] : [])))] });
export const SPOTS = [
  // the church: dark brick, steep gray gable to the road, white tower and spire over the ridge
  bld([-4906, 56], 4.4, DB, { a: 0, hvac: 0, r: { hip: 0, c: 0x9aa1a3, rise: 7.2, over: .6, m: SH, wc: DB }, all: [long(12, 60, (k, q) => { const e = Math.abs(k.B.s) > .7; if (e) return; const n = Math.round(q.L / 5); for (let i = 0; i < n; i++) arched(k, q.X((i + .5) / n), q.base + 1, 1.1, 2, { g: 0x4a5a7a }); })], extra(k, e) { k.at(-4893, 56, 0); const y = e.top + 5.6; k.box(-1.5, 1.5, y, y + 3.2, -1.5, 1.5, W, M.lap); k.box(-1.75, 1.75, y + 3.2, y + 3.45, -1.75, 1.75, W); k.box(-1.05, 1.05, y + 3.45, y + 5.6, -1.05, 1.05, W); for (const s of [-1, 1]) { k.box(-.45, .45, y + 3.8, y + 5.2, s > 0 ? 1.05 : -1.1, s > 0 ? 1.1 : -1.05, 0x5a6a70); k.box(s > 0 ? 1.05 : -1.1, s > 0 ? 1.1 : -1.05, y + 3.8, y + 5.2, -.45, .45, 0x5a6a70); } spire(k, 0, y + 5.6, 0, 1.2, 8, W); } }, { F: [(k, q) => { arched(k, 0, q.base + 1.6, 2.6, 3.4, { g: 0x4a5a7a, n: 3 }); for (const s of [-1, 1]) arched(k, s * q.L * .3, q.base + 1.2, 1, 1.8, { g: 0x4a5a7a }); }] }),
  bld([-4901, 30], 3.8, 0x8c5444, { a: 0, hvac: 0, r: { hip: 0, c: 0x9aa1a3, rise: 2.8, over: .6, m: SH, wc: 0x8c5444 }, all: [grid(1, 4.5, { w: 1.3, wh: 1.6 })] }),
  head([-4914, 273]), head([-4991, 271], 4.4), head([-5015, 214]), head([-4950, 113], 5.4), head([-4924, 133], 3.4), head([-5018, 137], 4.6), head([-5045, 110], 5),
  tall([-4937, 172]), tall([-5012, 172]),
  bld([-5008, 31], 5, 0xb9c0c2, { m: M.corrugated, rc: 0xc9cdcc, all: [long(12, 90, ribbon(.05, .95, 1.2, 1.6), band(-1, -.8, 0x5a6a70, .06))] }),
  // children's center: brown shingles, cream lap gable over a white porch to the parking lot
  bld([-4817, 351], 3.2, 0x94503c, { a: PI, hvac: 0, r: { hip: 0, c: 0x7d6f60, rise: 3, over: .7, m: SH, wc: 0x94503c }, all: [grid(1, 4.2, { w: 1.2, wh: 1.5 })] }, { F: [(k, q) => { k.gable(0, q.top - .05, 11, 4, 2.6, 1.9, 0x7d6f60, CRM, { over: .5, m: SH }); k.box(-5.6, 5.6, q.top - .35, q.top, 0, 3.7, W); for (let i = 0; i < 5; i++) { const u = -5.2 + i * 2.6; k.box(u - .1, u + .1, q.g(u, 3) - .5, q.top - .3, 3.3, 3.5, W); } }, glassy(.3, .7, 5, { door: 2, h: 2.2, f: W })] }),
  bld([-4819, 379], 4.6, 0x8c5040, { hvac: 0, r: { hip: 1, c: 0x5a5048, rise: 3.6, over: .8, m: SH }, all: [grid(1, 4.4, { w: 1.3, wh: 1.5 })] }),
  store([-4773, 410], 'FOOD LION', { n: 18, p: 13, w: 10, fg: '#1f4a8a' }), store([-4719, 419], '', { k: 'retail', p: 10 }), store([-4684, 427], 'ADVANCE AUTO PARTS', { n: 7, p: 6, w: 11, bg: '#c8202a', k: 'retail' }), store([-4824, 439], '', { n: 12, p: 8, k: 'retail' }),
  ligon([-4642, 268], 8.4), ligon([-4659, 167], 7.3),
];
export const CLEAR = [...dots([[-4874, 70], [-4874, 20]], 9, 6), ...dots([[-4850, 341], [-4838, 350]], 8, 6), ...dots([[-4790, 456], [-4700, 456]], 16, 7)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  xz(-4874.5, 37, -S, board(['OAK CITY', 'BAPTIST CHURCH'], 0xe9e7de, '#3a2f2c', { w: 3, h: 1.2, base: [.5, DB, M.brick], rows: [1.2, 1] }), 1.8),
  ...rails([[-4840, 336.5], [-4831, 336.5]], 1.4, 0x9aa1a5, { s: .6 }), ...cars([[-4841, 344], [-4838, 356]], .1, { gap: .2 }),
];
