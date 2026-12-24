// Flats and townhouses along Avent Ferry Road, lower Gorman Street and Athens Drive, with the high school and its gym, the hotel by the Beltline and a chapter house on Greek Way.
import { M, W, K, bld, roll, dr, glassy, says, cano } from './capital_parts.js';
import { dots } from './sw2_parts.js'; import { buff, town, shing } from './sw4_flats.js'; import { rows, SH, SM, S, PI, grid, band, face, shed, plain, home, looks, DK } from './sw5_parts.js';
export const CFG = { name: 'Athens Drive', ax: [1, 0], sides: ['N', 'S'], x0: -6900, x1: -6100, cov: 11, q: [1980, 2480] };
const GR = 0x74726c, DG = 0x55565a, BR = 0x9a5640;
// painted-brick flats: paired windows, dark double doors under small gabled hoods
const white = (at, h, c, rc) => bld(at, h, c, { hvac: 0, r: { hip: 0, c: rc, rise: 1.8, over: .5, m: SH, wc: c }, all: [grid(2, 3.6, { w: 1.5, wh: 1.2, h }), (k, q) => { if (q.L < 14) return; const n = Math.round(q.L / 13); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base; k.box(u - 1.6, u + 1.6, Math.min(q.g(u), y), y + 2.5, 0, .14, W); for (const s of [-.6, .6]) k.box(u + s - .5, u + s + .5, y, y + 2.1, .14, .18, 0x33383c); k.gable(u, y + 2.5, 3.8, 1.5, .9, 1.4, rc, W, { over: .1, m: SH }); } }] });
// brick flats: gable roof, recessed white-railed balconies on the long sides
const brick = (at, h, c, rc, o = {}) => bld(at, h, c, { hvac: 0, r: { hip: o.hip ?? 0, c: rc, rise: o.rise ?? 2.2, over: .6, m: SH, wc: o.wc ?? c }, all: [grid(o.fl ?? 2, 3.8, { w: 1.4, h }), (k, q) => { if (q.L < 16) return; const n = Math.round(q.L / 12), fl = o.fl ?? 2; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); for (let f = 0; f < fl; f++) { const y = q.base + f * h / fl; k.box(u - 1.7, u + 1.7, y, y + 2.4, 0, .1, 0x3f3a36); if (f) { k.box(u - 1.8, u + 1.8, y - .15, y, 0, 1.3, 0xd9d4c6); k.rail(u - 1.75, u + 1.75, y, 1.2, 1.26, { c: W }); } for (const s of [-1.75, 1.75]) k.box(u + s - .08, u + s + .08, y - (f ? 0 : .4), y + 2.6, 1.1, 1.26, W); } } }] });
export const SPOTS = [
  // school: long flat brick wings with white-capped roofline, covered bus walk out front; gym; library wing
  bld([-6415, 2435], 7.6, 0xa65a3e, { rc: 0xd9d6cc, pc: 0xeceae2, par: .6, hvac: 1, all: [rows([[1.1, 1.7], [4.5, 1.7]], 5.2, { w: 2.8, f: DK, bar: 0 }), band(6.9, 7.9, 0xe4e0d4, .16), face(-1.8, 40, glassy(.4, .6, 5, { h: 3, k: 'lobby' }), says('ATHENS DRIVE HIGH SCHOOL', .5, -3.85, 9, .75, { bg: '#a65a3e', fg: '#f2eee2' }))],
    extra(k, e) { k.at(-6438, 2392, -.23); const y = e.W.terrain(-6438, 2392) + .1; k.box(-18, 18, y + 3.2, y + 3.5, -2, 2, W); for (let i = 0; i < 7; i++) for (const z of [-1.5, 1.5]) k.cyl(-17 + i * 5.66, y - 1.5, z, .11, .11, 4.7, W, 6); } }),
  bld([-6363, 2463], 9, 0xa65a3e, { rc: 0xf0f0ec, pc: 0xeceae2, par: .5, hvac: 1, all: [band(5.4, 9.2, 0xd9d4c6, .1), rows([[1, 1.6]], 7, { w: 2, f: DK, bar: 0 })] }),
  brick([-6208, 2322], 6.2, 0xa8583c, GR), plain([-6346, 2225], 3, 0xa65a3e, { ys: [[.8, 1.5]], hvac: 0 }),
  ...[[-6770, 2021], [-6819, 2032], [-6796, 2088], [-6758, 2110], [-6786, 2141]].map((p, i) => brick(p, 5.8, i & 1 ? 0x8a6a54 : BR, DG)),
  // Avent Ferry
  buff([-4739, 2204], 5.7, 2.05), white([-4268, 2182], 5.6, 0xe4e2da, 0xa9a9a4), white([-4108, 2124], 5.5, 0xe4e2da, 0xa9a9a4), brick([-4277, 1985], 5.6, 0x946650, 0x6d6458),
  brick([-4720, 2431], 9.6, 0xb09a80, GR, { fl: 3, hip: 1, rise: 2.4 }),
  bld([-5267, 2637], 6.4, 0xa05a44, { a: -2.4, hvac: 0, r: { hip: 0, c: 0x3a3b3e, rise: 3.2, over: .5, m: SH, wc: W }, all: [grid(2, 3.2, { w: 1.1, wh: 1.7, h: 6.4, sh: 0x2f3a3e })] }, { F: [(k, q) => { const y = q.base, n = 4, w = Math.min(4.4, q.L / 2 - .2); k.box(-w, w, Math.min(q.g(0, 2), y) - .4, y, 0, 2.2, 0xb9b2a4, M.brick); for (let i = 0; i < n; i++) { const u = -w + .3 + i * (2 * w - .6) / (n - 1); k.cyl(u, y, 1.9, .2, .17, 5.6, W, 10); } k.gable(0, y + 5.6, 2 * w + .4, 2.3, 1.6, 2.3, 0x3a3b3e, W, { over: .2, m: SH }); k.box(-.6, .6, y, y + 2.4, 0, .12, 0x2f3a3e); }] }),
  town([-5613, 2653], 7.4, 0xb4a894, 0x6d665c, { fl: 3 }), town([-5665, 2622], 7.4, 0xb4a894, 0x6d665c, { fl: 3 }),
  town([-6039, 2631], 5.8, 0xc3c0b4, DG), town([-6071, 2569], 5.8, 0xb9ad98, DG), town([-6084, 2687], 5.8, 0xc3c0b4, DG), town([-6343, 2796], 5.4, 0xd3c6a8, 0xa0583c),
  // Gorman Street
  brick([-4259, 1363], 5.8, BR, DG), brick([-4246, 1324], 5.8, BR, DG), shing([-4523, 1545], 5.4, 2.02), shing([-4537, 1599], 5.4, 2),
  town([-4845, 2956], 7.6, 0xc9bda2, 0x8f8676, { fl: 3 }), town([-4999, 3324], 6.2, 0xb4b8b6, GR), town([-5057, 3302], 6.2, 0xc3bca9, GR),
  bld([-5379, 3933], 9.4, 0xe4d9be, { m: M.stucco, a: 0, hvac: 0, r: { hip: 1, c: 0x7a8780, rise: 2.8, over: .7, m: SH }, all: [grid(3, 3.7, { w: 1.6, wh: 1.6, h: 9.4 }), band(-8, 3, 0xb59a74, .08, M.stone), band(3, 3.25, W, .14)],
    extra(k, e) { k.at(-5349, 3937, .22); const y = e.W.terrain(-5349, 3937) + .1; for (const u of [-3.4, 3.4]) for (const z of [-3.6, 3.6]) k.box(u - .35, u + .35, y - 1.5, y + 3.9, z - .35, z + .35, 0xb59a74, M.stone); k.box(-4.4, 4.4, y + 3.9, y + 4.7, -4.6, 4.6, 0xd3b88a); k.hip(0, y + 4.7, 0, 8.8, 9.2, 1.7, .4, 0x7a8780, SH); } }, { F: [says('HOLIDAY INN EXPRESS', .5, 7.8, 6.5, .8, { bg: '#e4d9be', fg: '#2a4f7c' })] }),
];
export const CLEAR = [...dots([[-6452, 2400], [-6420, 2392]], 10, 6), [-5345, 3938, 8]];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [];
