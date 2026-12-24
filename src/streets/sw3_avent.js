// Avent Ferry Road, two hillsides of flats. Off Crest Road: Parkwood's stepped tan brick blocks under white flat roofs, the brown brick rows across from them, the gray gabled Ivy Commons. Past Athens Drive: white lap houses of flats with brick ends and long white porches, seen through the pines, and the dark gabled town houses by the school.
import { M, W, K, bld } from './capital_parts.js';
import { xz, hedge, cars } from './wfs_parts.js'; import { band, board, long, peaks, posts, dots } from './sw2_parts.js'; import { flat, grid, gallery, looks, SH, PI } from './sw3_parts.js';
export const CFG = { name: 'Avent Ferry Road', ax: [1, 0], sides: ['N', 'S'], x0: -6680, x1: -3870, cov: 11, q: [2400, 3000] };
const TAN = 0xa47a54, WL = 0xe9e9e4, CR = 0xe8ddb4, BR = 0x94503c, BB = 0x85513f, TP = 0x9b978b, GN = 0x7d8a86;
// Parkwood: each house of the row steps, sliding doors and dark rails between pale window panels
const park = (at, a) => bld(at, 6, TAN, { hvac: 0, par: .3, pc: 0x4a4038, rc: 0xf0f0ec, all: [(k, q) => { if (q.L < 3) return; if (looks(k, a) < .5 && looks(k, a + PI) < .5) { if (q.L > 5.5) grid(2, 5)(k, q); return; } const n = Math.max(1, Math.round(q.L / 4.2)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); for (let f = 0; f < 2; f++) { const y = q.base + f * 3; k.box(u - 1.1, u + 1.1, y + .15, y + 2.4, 0, .05, 0xe6dfcb); k.glass(u - .95, u + .95, y + 1, y + 2.25, .07, 'win', y); k.box(u - .04, u + .04, y + 1, y + 2.25, .07, .1, W); } if (i % 2) continue; k.box(u - 1.3, u + 1.3, q.base + 2.85, q.base + 3.02, 0, 1.2, 0x4a4038); k.rail(u - 1.3, u + 1.3, q.base + 3, 1.05, 1.15, { s: .7, h: .95, c: K }); } }] });
const rowb = (at, a) => flat(at, 6.6, BB, a, { p: 'wdw', bay: 3.8, r: { c: 0x4c4f53, rise: 2, over: .5, m: SH }, f: { dc: 0x33443c } });
const ivy = (at, a, h = 8.8) => flat(at, h, TP, a, { m: M.lap, fl: 3, p: 'wb', bay: 4, r: { hip: 0, c: GN, rise: 3, over: .4, m: SH, wc: TP }, f: { sc: W, rc: W, bw: 1.4, bd: 1.2 }, pre: [band(2.6, 2.8, W, .07)], g: { f: W } });
// white flats: brick on the end walls, long porch towards the road
const RD = -2.1, avent = (at, c = WL, ends = BR) => bld(at, 5.7, c, { m: M.lap, hvac: 0, r: { hip: 0, c: 0x8b8f91, rise: 2.4, over: .5, m: SH, wc: ends }, all: [(k, q) => { if (q.L < 18 && q.L > 8 && ends !== c) k.box(q.X(0), q.X(1), q.base - 3, q.top, 0, .04, ends, M.brick); }, gallery(RD), (k, q) => { if (q.L < 20 || looks(k, RD) < .1) grid(2, 4.8, { min: 7 })(k, q); }] });
const town = (at, a) => flat(at, 6, 0x9a9486, a, { m: M.lap, p: 'wdw', bay: 3.4, r: { hip: 0, c: 0x54585c, rise: 2.8, over: .4, m: SH, wc: 0x9a9486 }, f: { dc: 0x4a3a34 }, more: [peaks('wdw', 3.4, 0x54585c, 0x9a9486, { over: 'd', w: 4, d: .4, rise: 1.5 })] });
export const SPOTS = [
  park([-4206, 1800], 0), park([-4257, 1832], 0), park([-4159, 1859], 0), park([-4136, 1800], 0), park([-4155, 1710], -1.2), park([-4224, 1706], 0),
  rowb([-4077, 1714], 1.91), rowb([-4044, 1694], 2.79), rowb([-4060, 1655], 1.91),
  ivy([-3943, 1743], 0), ivy([-3934, 1712], -.34), ivy([-4016, 1788], 0), ivy([-4004, 1754], 0), ivy([-4007, 1719], 0), ivy([-4002, 1670], 0), ivy([-3967, 1661], -1), ivy([-3922, 1637], -2.2), ivy([-3975, 1617], -1.2), ivy([-4005, 1559], -1.2),
  // Avent Ferry church hall: brick, low, white eaves
  bld([-4157, 1913], 3.4, 0xa0523f, { r: { c: 0x9ea3a3, rise: 2, over: .8, m: SH, wc: 0xa0523f }, all: [grid(1, 4, { w: 1.6, wh: 1.5 }), band(3, 3.4, W, .08)] }),
  ...[[-6587, 2795], [-6543, 2800], [-6478, 2772], [-6446, 2809], [-6506, 2830], [-6570, 2902], [-6515, 2881], [-6559, 2961], [-6483, 2905], [-6532, 3003], [-6482, 3011], [-6413, 2895], [-6402, 2933], [-6409, 2850]].map((p) => avent(p)), avent([-6630, 2854], CR, CR),
  town([-6132, 2572], 2.62), town([-6127, 2618], -.55), town([-6085, 2630], .2), town([-6109, 2486], -1.8),
];
export const CLEAR = [...dots([[-4126, 1757], [-4122, 1744]], 6, 5), ...dots([[-6655, 2845], [-6640, 2848]], 8, 6), ...dots([[-6612, 2786], [-6602, 2790]], 7, 6), ...dots([[-6570, 2752], [-6560, 2770]], 8, 6)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  // green name board between two brick piers
  xz(-4127, 1757, .25 - PI / 2, (k, y) => { for (const s of [-1, 1]) { k.box(s * 1.7 - .35, s * 1.7 + .35, y - .6, y + 1.9, -.35, .35, 0x8a5140, M.brick); k.box(s * 1.7 - .43, s * 1.7 + .43, y + 1.9, y + 2.05, -.43, .43, 0xb9b2a4); } board('parkwood', 0x1f7a5c, '#f2f4ee', { w: 2.7, h: .8, up: .7, font: 'sans', post: 0x1f7a5c })(k, y); }, 1.9),
  ...hedge([[-4130, 1754], [-4130, 1761]], .5),
  // white posts and one rail along the bend by Athens Drive
  ...posts([[-6216, 2566], [-6196, 2561.5], [-6172, 2554], [-6150, 2546]], .8, W, 1),
];
