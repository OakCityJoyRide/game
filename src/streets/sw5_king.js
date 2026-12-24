// E.S. King Village between Ligon and Jackson streets: long two-story brick blocks with white window panels and sheltered stair entries, two square courtyard blocks and the low commons; Wolf Village's brick hall and the four square apartment blocks down Gorman Street; the university shops, chiller plant and tennis center in the pines along Sullivan Drive.
import { M, W, K, bld, roll, dr, fascia } from './capital_parts.js';
import { xz, hedge } from './wfs_parts.js'; import { dots } from './sw2_parts.js'; import { rows, SH, SM, S, PI, grid, band, face, shed, plain, home, slab, DK } from './sw5_parts.js'; import { mesh } from './sw4_parts.js';
export const CFG = { name: 'Ligon Street', ax: [1, 0], sides: ['N', 'S'], x0: -4640, x1: -4260, cov: 11, q: [70, 350] };
const OB = 0xa8583c, CP = 0xe9e4d4, GR = 0x74726c;
// one long front: bays of paired windows over cream panels, a dark open stairwell every third bay with a small gable or flat hood above
const bays = (fl, gab) => (k, q) => { if (q.L < 9) { if (q.L > 6) for (let f = 0; f < fl; f++) { const y = q.base + f * q.h / fl; k.box(-.9, .9, y + .8, y + 2.2, 0, .06, W); k.glass(-.8, .8, y + .9, y + 2.1, .08, 'win', y); } return; } const n = Math.max(2, Math.round(q.L / 5.6)), s = q.L / n, fh = q.h / fl; for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); if (i % 3 === 1) { k.box(u - 1.5, u + 1.5, q.g(u) - .1, q.top - .3, 0, .06, 0x3a2f2a); for (const e of [-1.6, 1.6]) k.box(u + e - .16, u + e + .16, q.g(u) - .1, q.top - .2, 0, .32, 0x9a4e36, M.brick); k.box(u - .5, u + .5, q.base, q.base + 2.1, .06, .1, 0x7d6a58); k.glow(u, q.base + 2.6, .2, .4, .2, .3, 0xffe2a8); if (gab) k.gable(u, q.top - .25, 4.2, 1.6, 1.1, .9, GR, W, { over: .2, m: SH }); else k.box(u - 1.8, u + 1.8, q.top - .5, q.top - .25, 0, .8, W); continue; } for (let f = 0; f < fl; f++) { const y = q.base + f * fh; k.box(u - 1.5, u + 1.5, y + .15, y + 2.5, 0, .05, CP); for (const e of [-.72, .72]) { k.box(u + e - .66, u + e + .66, y + .95, y + 2.4, .05, .09, W); k.glass(u + e - .58, u + e + .58, y + 1.02, y + 2.32, .11, 'win', y); k.box(u + e - .58, u + e + .58, y + 1.62, y + 1.7, .11, .14, W); } } } k.box(q.X(0) - .3, q.X(1) + .3, q.top - .25, q.top, 0, .4, W); };
const kv = (at) => bld(at, 5.8, OB, { hvac: 0, r: { hip: 0, c: GR, rise: 1.9, over: .6, m: SH, wc: 0xb05e42 }, all: [bays(2, 1)] });
const kf = (at, h = 5.8, fl = 2) => bld(at, h, OB, { rc: 0xcfccc2, pc: W, par: .4, hvac: 0, all: [bays(fl, 0)] });
const quad = (at) => bld(at, 8.4, 0x9a6248, { hvac: 0, r: { hip: 1, c: 0x6d6458, rise: 2.2, over: .8, m: SH }, all: [grid(3, 4, { w: 1.4, h: 8.4 }), band(2.7, 2.95, 0xd9cdb4, .08), band(5.5, 5.75, 0xd9cdb4, .08)] });
const shop = (at, h, o = {}) => plain(at, h, 0x92523c, { rc: 0xc9ccca, ...o });
export const SPOTS = [
  ...[[-4610, 124], [-4534, 125], [-4508, 158], [-4450, 170], [-4364, 156], [-4312, 132], [-4312, 187], [-4291, 250], [-4442, 289], [-4332, 298]].map((p) => kv(p)),
  kf([-4488, 260]), kf([-4593, 299]), kf([-4540, 300]), kf([-4573, 197], 8.8, 3), kf([-4395, 197], 8.8, 3),
  // commons: brown brick under a wide low roof
  bld([-4394, 274], 3.2, 0x8c5642, { hvac: 0, r: { hip: 1, c: 0x6d6a64, rise: 2.8, over: 1.2, m: SH }, all: [rows([[.7, 1.7]], 3.4, { w: 1.2, f: W })] }, { F: [dr(.5, 0x4a5560)] }),
  bld([-4369, 407], 5.6, 0xe2d6a4, { m: M.lap, hvac: 0, r: { hip: 0, c: GR, rise: 1.8, over: .6, m: SH, wc: 0xe2d6a4 }, all: [grid(2, 3.8, { w: 1.5, h: 5.6 })] }),
  // Wolf Village
  bld([-4148, 350], 11.6, 0x9c4f3a, { hvac: 0, r: { hip: 1, c: 0x9a8a74, rise: 3.2, over: .9, m: SH }, all: [grid(4, 3.6, { w: 1.4, wh: 1.7, h: 11.6 }), band(-8, 2.7, 0xcdbb9a, .06, M.block), band(2.7, 2.95, 0xe2d8c0, .12)] }),
  ...[[-4342, 816], [-4288, 737], [-4340, 735], [-4340, 774]].map((p) => quad(p)),
  // Sullivan Drive: shops round a truck yard, offices, chiller plant
  shop([-3896, 143], 4.6, { no: 0, all: [face(.68 - S, 14, roll(8, .04, .96, { c: 0xd9dcda, h: 3.2 })), face(-.89 + PI, 14, roll(6, .04, .96, { c: 0xd9dcda, h: 3.2 }))], ys: [[2.6, 1.1]] }),
  bld([-3821, 176], 6.4, 0x92523c, { hvac: 0, r: { hip: 0, c: 0xc3c8ca, rise: 2.4, over: .4, m: SM, wc: 0xb9bdbb }, all: [rows([[2.8, 1.2]], 5, { w: 1.8, f: DK, bar: 0 }), band(4.6, 6.4, 0xb9bdbb, .08, M.corrugated)] }),
  shop([-3915, 262], 5.2, { rc: 0x55595c, st: 8, ys: [[2.4, 1.2]] }), shop([-4005, 223], 5.6, { rc: 0x55595c, ys: [[1.1, 1.8]] }),
  shop([-3997, 278], 6.8, { st: 6, ys: [[3.6, 2]], f: 0x8f979a, extra(k, e) { k.at(-3990, 268, -.92); for (const u of [-6, 0, 6]) { k.box(u - 2.4, u + 2.4, e.base - .5, e.base + 4.6, -2, 2, 0xc9ccca, M.corrugated); k.cyl(u, e.base + 4.6, 0, 1.6, 1.8, .9, 0xaeb4b6, 12); } } }),
  // tennis: the big low-roofed hall, and beside the open courts a low concrete terrace with rows of red benches
  bld([-3705, 274], 7, 0x92523c, { hvac: 0, r: { hip: 0, c: 0xb9bebc, rise: 2.6, over: .5, m: SM, wc: 0xd9dcda }, all: [band(3, 7, 0xd3d7d5, .1, M.corrugated), rows([[1, 1.3]], 6, { w: 2.2, f: DK, bar: 0 })] }),
  bld([-3712, 245], .7, 0xb9b6ac, { m: M.concrete, par: .01, hvac: 0, rc: 0xc3c0b6, extra(k, e) { k.at(-3712, 245, .33); const y = e.top + .03; for (let i = 0; i < 6; i++) { const u = -39 + i * 15.6; for (const z of [-1.2, .4]) { k.box(u - 5.4, u + 5.4, y + .4, y + .5, z - .22, z + .22, 0xb23a2e); for (const v of [-5, 0, 5]) k.box(u + v - .05, u + v + .05, y, y + .4, z - .18, z + .18, 0x7d8488); } } } }),
  shop([-3646, 278], 6.4, { ys: [[1, 1.6], [4, 1.5]] }), shop([-3655, 334], 3.6, { ys: [[1, 1.4]] }),
];
export const CLEAR = [...dots([[-4600, 316], [-4530, 316]], 14, 5), ...dots([[-4262, 225], [-4262, 280]], 14, 5)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  xz(-4254.5, 236, S + .15, slab('E.S. KING VILLAGE', 0x4a342c, '#e9e2d0', 3.4, 1.1), 1.8),
  // clipped hedges below the Jackson Street windows
  ...hedge([[-4611, 305.8], [-4600, 305.8]], .8), ...hedge([[-4556, 306], [-4545, 306]], .8),
];
