// Medical offices on Harden Road, the state and county buildings on District Drive (red-roofed laboratory, fire station, highway patrol with its radio mast), clubs, body shop and car lots on Creekside Drive, houses off Glen Eden Drive and Lake Boone Trail, and the large senior residence behind its stone gate wall.
import { M, W, K, bld, roll, dr, glassy, says, cano, wins } from './capital_parts.js';
import { xz, rails, wall } from './wfs_parts.js'; import { dots } from './sw2_parts.js'; import { rows, SH, SM, S, PI, grid, band, face, shed, plain, home, pole, slab, looks, DK } from './sw5_parts.js';
export const CFG = { name: 'District Drive', ax: [1, 0], sides: ['N', 'S'], x0: -6680, x1: -6040, cov: 11, q: [-1950, -1680] };
const RB = 0x7a4434, BB = 0x8a5240, N = -S;
// continuous dark window strips on every floor
const strips = (fl, h, c = 0x2f363c) => (k, q) => { if (q.L < 5) return; for (let f = 0; f < fl; f++) { const y = q.base + f * h / fl + 1; k.box(q.X(.04), q.X(.96), y - .1, y + 1.8, 0, .06, c); const n = Math.max(1, Math.round(q.L / 4)); for (let i = 0; i < n; i++) k.glass(q.X(.04 + .92 * i / n) + .08, q.X(.04 + .92 * (i + 1) / n) - .08, y, y + 1.7, .08, 'win', y); } };
export const SPOTS = [
  // Harden Road
  bld([-5627, -2528], 10.6, RB, { rc: 0xd3cfc4, pc: 0xb9bcba, hvac: 2, all: [rows([[1, 1.8], [4.5, 1.8], [8, 1.7]], 3.6, { w: 2.2, f: DK, bar: 0 }), band(10.2, 10.9, 0xb9bcba, .3), face(N, 40, (k, q) => { const u = q.X(.5); k.box(u - 2.6, u + 2.6, q.base, q.top + .6, 0, .5, 0x4a2f2a, M.brick); k.glass(u - 1.6, u + 1.6, q.base + .2, q.top - 1, .52, 'win', q.base); })] }),
  ...[[-5545, -2509], [-5494, -2503]].map((p) => bld(p, 7.6, 0xcfc4ae, { m: M.stucco, hvac: 0, r: { hip: 1, c: 0x8b9292, rise: 2.6, over: .6, m: SM }, all: [grid(2, 3.8, { w: 1.5, wh: 1.7, h: 7.6 }), band(-8, 1, 0x9a6a52, .08, M.brick)] })),
  bld([-5454, -2601], 5.6, BB, { hvac: 0, r: { hip: 1, c: 0x7d8385, rise: 2.8, over: .7, m: SH }, all: [rows([[1.1, 1.6]], 4.4, { w: 1.6, f: W, no: PI }), face(PI, 12, roll(3, .06, .94, { c: 0xe4e2da, h: 3.8, w: 2 }))] }),
  bld([-5569, -2644], 13, 0xb9a288, { rc: 0xe6e4dc, pc: 0xd9d2c0, hvac: 2, all: [strips(4, 13), band(12.6, 13.3, 0xd9d2c0, .3)] }),
  bld([-5712, -2648], 7.4, 0x96604a, { rc: 0xe2dfd6, pc: 0xd9d2c0, hvac: 1, all: [strips(2, 7.4), band(7, 7.7, 0xd9d2c0, .25)] }),
  // District Drive
  bld([-6379, -1851], 4.6, BB, { a: S, hvac: 0, r: { hip: 1, c: 0xd9453a, rise: 2, over: .6, m: SM }, all: [rows([[.9, 1.6]], 4.2, { w: 1.1, f: 0xd9d2c0, no: S })] }, { F: [says('STANDARDS LABORATORY', .28, 3.2, 7.4, .5, { bg: '#8a5240', fg: '#e2d2b4' }), says('NORTH CAROLINA DEPT. OF AGRICULTURE', .28, 2.55, 7.4, .32, { bg: '#8a5240', fg: '#e2d2b4' }), dr(.62, 0x3a3430), wins(2, .5, .58, { w: 1.1, h: 1.6, y: .9, f: 0xd9d2c0 }), wins(5, .66, .98, { w: 1.1, h: 1.6, y: .9, f: 0xd9d2c0 })] }),
  bld([-6366, -1780], 5.4, 0x9a5a44, { a: N, hvac: 0, r: { hip: 0, c: 0x93b9a8, rise: 3.4, over: .5, m: SM, wc: 0x9a5a44 }, all: [band(1.2, 1.5, 0xd9cdb4, .08), face(S, 12, rows([[1.8, 1.4]], 4, { w: 1.3 }))] }, { F: [roll(3, .3, .97, { c: 0xe9e6de, h: 3.6, w: 1.8, f: 0xc23a2c }), says('WESTERN WAKE FIRE RESCUE', .63, 4.55, 7, .55, { bg: '#9a5a44', fg: '#e9dfc8' }), dr(.12, 0xa8322a)] }),
  // patrol station: the map gives the mast's height, the building itself is two floors
  bld([-6091, -1838], 7.6, 0x7d5040, { a: S, rc: 0xb9b6ac, pc: 0xcfc6b2, hvac: 1, all: [rows([[1, 1.7], [4.6, 1.6]], 4, { w: 1.8, f: DK, bar: 0 }), band(7.1, 7.9, 0xcfc6b2, .2)],
    extra(k, e) { k.at(-6100, -1866, 0); const y = e.W.terrain(-6100, -1866) - .5, h = 28, L = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const [a, b] of L) k.bar([a * 1.2, y, b * 1.2], [a * .3, y + h, b * .3], .07, 0xb9bec2); for (let i = 0; i < 9; i++) { const t = i / 9, r = 1.2 - .9 * t, s = 1.2 - .9 * (i + 1) / 9, y0 = y + h * t, y1 = y + h * (i + 1) / 9; L.forEach(([a, b], j) => { const [c, d] = L[(j + 1) % 4]; k.bar([a * r, y0, b * r], [c * s, y1, d * s], .035, 0xb9bec2); }); } k.cyl(0, y + h, 0, .05, .03, 3, 0xe4e7e6, 6); } }, { F: [says('N.C. STATE HIGHWAY PATROL', .5, 3.7, 7, .55, { bg: '#7d5040', fg: '#e9dfc8' }), dr(.5, 0x2f3a44)] }),
  plain([-6092, -1731], 4.6, 0x80503f, { a: N, ys: [[1.4, 1.2]], st: 6, rc: 0xc9c5ba }),
  bld([-6622, -1917], 10.4, 0xe9eae6, { m: M.none, rc: 0xf2f2ee, pc: 0xf4f4f0, hvac: 2, all: [strips(3, 10.4), band(-8, .5, 0xb9b6ac, .1, M.concrete), face(S, 40, glassy(.46, .54, 4, { h: 3, k: 'lobby' }))] }),
  // Creekside Drive
  bld([1540, -2858], 6.6, 0x3f4a58, { m: M.stucco, a: -1.19, rc: 0xe9e9e4, pc: 0x36404c, hvac: 1, all: [(k, q) => { if (q.L < 18) return; const n = Math.round(q.L / 12) | 1; for (let i = 0; i < n; i += 2) { const u = q.X((i + .5) / n), w = q.L / n / 2; k.box(u - w, u + w, q.top - .2, q.top + 1.1, -.3, .16, 0x3f4a58); k.box(u - w * .55, u + w * .55, q.top + 1.1, q.top + 1.8, -.3, .16, 0x3f4a58); } k.box(q.X(0), q.X(1), q.base + 3.2, q.base + 3.4, 0, .1, 0x9aa4ae); }] }, { F: [glassy(.44, .56, 4, { h: 2.8 }), cano(.42, .58, 3.1, 2, 0x2b333c, { t: .4, n: 2, pc: 0x2b333c })] }),
  bld([1458, -2905], 4, 0xcdb58c, { m: M.stucco, hvac: 0, r: { hip: 1, c: 0x4f463e, rise: 2.4, over: .9, m: SH }, all: [rows([[.9, 1.8]], 3.6, { w: 1.5, f: 0x5a4636 })], extra(k, e) { k.at(1458, -2905, .38); const y = e.top + 1.6; k.box(-1.5, 1.5, y, y + 1.9, -1.5, 1.5, 0xcdb58c); for (const s of [-1, 1]) k.box(-1, 1, y + .8, y + 1.6, Math.min(s * 1.5, s * 1.54), Math.max(s * 1.5, s * 1.54), 0x3a3430); k.hip(0, y + 1.9, 0, 3, 3, 1.2, .4, 0x4f463e, SH); } }),
  bld([1490, -3001], 5, 0xe4e6e4, { m: M.none, rc: 0xf4f4f0, pc: 0x5a6670, hvac: 1, all: [band(4.2, 5.4, 0x5a6670, .15), face(1.95, 12, glassy(.06, .94, 8, { h: 3.4 })), face(-1.19, 14, roll(4, .05, .95, { c: 0xd9dcda, h: 3.2 }))] }),
  shed([1566, -2972], 6.6, 0xa9afb0, { t: 1.95, rise: 1.6, st: 8, all: [face(1.95, 12, says('THOMPSON COLLISION REPAIR', .5, 5.4, 9, .8, { bg: '#e9e9e4', fg: '#2f3a5c' }))] }),
  bld([1622, -2937], 4, 0xb59a78, { m: M.stucco, a: 1.95, hvac: 0, r: { hip: 1, c: 0x6a4c3a, rise: 2.2, over: .8, m: SH }, all: [rows([[1, 1.4]], 4, { w: 1.4, no: 1.95 })] }, { F: [says('LOAFERS BEACH CLUB', .5, 3.35, 6, .6, { bg: '#e9e0c8', fg: '#2a5a6a' }), glassy(.3, .7, 4, { h: 2.6 })] }),
  // houses
  home([-2437, -3447], 6.4, 0x96604a, 0x74777a, { rise: 3.4 }), home([-2386, -3431], 6, 0xa8886c, 0x74777a, { rise: 3.4 }), home([-2330, -3423], 6, 0x8f5844, 0x6a6e72, { rise: 3.4 }), home([-2304, -3370], 6, 0xb9a78c, 0x74777a, { m: M.stucco, rise: 3.2 }),
  home([-2621, -3595], 3.6, 0x96604a, 0x7a7d80, { rise: 2.6 }), home([-2705, -3731], 5.6, 0xeceae4, 0x3f4246, { m: M.stucco, rise: 1.8, dc: 0x3a3430 }), home([-3023, -3575], 4, 0x9a6650, 0x74777a), home([-3274, -3676], 3.4, 0x96604a, 0x74777a, { rise: 2.4 }), home([-3100, -3690], 3.2, 0xb4ab98, 0x74777a, { rise: 2.4 }),
  home([-2382, -2962], 6, 0xd3d0c6, 0x5f7080, { m: M.lap, rise: 3 }), home([-3094, -2685], 6, 0x96604a, 0x74604e, { rise: 3 }), home([-3693, -2634], 6.2, 0x9a5a44, 0x4a4b4e, { gab: 1, rise: 3.4 }), home([-4030, -2766], 3.2, 0x96604a, 0x74777a, { rise: 2.4 }), home([-3929, -2784], 5.6, 0xa5745c, 0x74777a, { rise: 2.8 }),
  // Lake Boone Trail: senior residence, white office, wood-clad office in the pines
  bld([-4416, -2693], 9.4, 0xcdbb9c, { m: M.stucco, hvac: 0, r: { hip: 1, c: 0x8c8374, rise: 2.8, over: .8, m: SH }, all: [grid(3, 3.6, { w: 1.4, wh: 1.7, h: 9.4 }), band(-8, 3, 0xa8937a, .08, M.stone), (k, q) => { if (q.L < 14) return; const n = Math.round(q.L / 13); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 2.3, u + 2.3, q.top - 6.4, q.top - .1, 0, .3, 0xe2d8c2, M.lap); for (const y of [q.top - 5.4, q.top - 2.3]) { k.box(u - 1.3, u + 1.3, y - .1, y + 1.7, .3, .36, W); k.glass(u - 1.2, u + 1.2, y, y + 1.6, .38, 'win', y); } k.gable(u, q.top - .2, 4.8, 2.6, 1.9, .5, 0x8c8374, 0xe2d8c2, { over: .3, m: SH }); } }] }),
  plain([-4840, -2723], 4, 0xeceae2, { m: M.stucco, ys: [[.9, 1.7]], w: 2.2, rc: 0xf2f2ee, cc: 0xf4f4f0 }),
  bld([-5579, -2865], 4.6, 0x6a4f3c, { m: M.batten, rc: 0xeceae4, pc: 0xeceae4, par: .2, hvac: 0, all: [rows([[.6, 2.3]], 3.4, { w: 2, f: 0x2f2a26, bar: 0 }), band(4.2, 4.7, 0xe2dfd6, .7)] }),
];
export const CLEAR = [...dots([[-6396, -1832], [-6362, -1830]], 11, 6), ...dots([[-6384, -1801], [-6352, -1800]], 9, 7), ...dots([[-6388, -1809], [-6352, -1807]], 9, 6), ...dots([[-6380, -1795], [-6352, -1794]], 7, 5), [-4460, -2801, 7]];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  ...rails([[-6126, -1783], [-6060, -1781]], 1.8, 0x1f2224, {}),
  xz(-6384, -1833, 0, pole(9), .2), xz(-6379, -1833, 0, pole(9), .2),
  xz(-4458, -2801, .1, slab('WALTONWOOD', 0xa8937a, '#3a2f2a', 5.4, 1.5, .1), 2.8), ...[-4450, -4447, -4444].map((x) => xz(x, -2799, 0, pole(8), .2)),
  ...rails([[1506, -2902], [1572, -2875]], 1.8, 0x1f2224, {}),
];
