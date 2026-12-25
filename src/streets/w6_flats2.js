// More flats set back from the west side's streets: Wolf Village's four halls and the campus safety office, the hip-roofed blocks off Sherman Avenue, Crest Road and Ivy Commons, the student town houses on Creekside Ridge, The Oaks, Roanoke Court, the new blocks on Marcom and Method Townes.
import { M, W, K, SL, bld, flat, skirt, only, band, OFF, town, glassy, cano, dr, says, pan, ribbon, rw } from './nx5_parts.js'; import { chim, faces, side, brd, xz, ranch, SH, S, PI } from './w6_parts.js';
export const CFG = OFF('Varsity, Sherman and Creekside flats (w6)');
const TB = 0xa8683f, TR = 0xb09a78, CT = 0xeadfc4, GR = 0x6a7176, BR = 0x96503f, DK = 0x43484c;
// Wolf Village: tan brick under a stucco top floor, wide tan hip roof, glass doors at the bends
const hall = (at, h) => bld(at, h, TB, { m: M.brick, r: { c: TR, rise: 2.3, hip: 1, m: SH, over: .8 }, all: [skirt(0x94583a), only(3, pan(0, 1, -2.9, null, CT, { m: M.stucco, d: .05 })), band(-3, .25, 0xf0e4ca, .14), only(5.5, flat(2.75, Math.round(h / 2.76), { st: 4.2, w: 1.2, h: 1.4, f: 0x8d8a80 })), only(12.6, (k, q) => { const u = q.X(.5); k.box(u - 1.1, u + 1.1, q.base, q.base + 2.6, 0, .08, 0x55504a); k.glass(u - .9, u + .9, q.base + .1, q.base + 2.4, .1, 'lobby', q.base); k.box(u - 1.7, u + 1.7, q.base + 2.75, q.base + 3, 0, 1.4, 0xf0e4ca); })] });
// Creekside: gray-green lap over a cream base, paired windows, white porches, gray gables
const creek = (p, i) => chim(p, 3, [0x6f6f5c, 0x8d8a78, 0x5f6a70][i % 3], 0x66706c, { fh: 3.2, ch: 0, p: 'wbww', st: 3.9, rise: 2.8, ft: 0x8a7a68, f: 0, sg: 0, all: [only(8, pan(0, 1, .3, 3.1, 0xeee8d6, { d: .035, m: M.lap }), 13), band(-.3, .35, W, .12)] });
// 1972 flat-topped stucco blocks: white walls, black trim, outside stair and gallery
const ivy = (at, a) => bld(at, 5.8, 0xeeeae0, { m: M.stucco, a, rc: 0xe8e8e2, par: .35, pc: 0x2f3134, hvac: 1, all: [skirt(0x9c958a, M.concrete), band(-.22, .3, 0x2f3134, .12), only(3.4, flat(2.85, 2, { st: 3.9, w: 1.5, h: 1.25, f: 0x2f3134 }))] }, { F: [only(16, (k, q) => { const n = Math.round(q.L / 5), y = q.base; k.box(q.X(.02), q.X(.98), y + 2.62, y + 2.8, 0, 1.6, 0xc9c2b4); k.box(q.X(.02), q.X(.98), y + 3.75, y + 3.83, 1.52, 1.6, 0x2f3134); k.box(q.X(.02), q.X(.98), y + 3.25, y + 3.31, 1.53, 1.59, 0x2f3134); k.box(q.X(0), q.X(1), y + 5.5, y + 5.75, 0, 1.75, 0x2f3134); for (let i = 0; i <= n; i++) k.cyl(q.X(.025 + .95 * i / n), y - .8, 1.5, .07, .07, 6.4, 0x2f3134, 6); for (let i = 0; i < n; i++) for (const f of [0, 1]) { const u = q.X((i + .25) / n); k.box(u - .45, u + .45, y + f * 2.8 + .05, y + f * 2.8 + 2.1, .06, .12, [0x2f5a5a, 0x7a2f28][f]); } })] });
const sher = (p, n) => chim(p, n, 0xd9d2c0, 0x74777a, { hip: 1, rise: 3, ch: 0, p: 'wbbw', st: 3.4, fh: 3.05, sg: 0, ft: BR, up: 1 });
const roan = (p) => chim(p, 2, BR, 0x4d5054, { m: M.brick, hip: 0, ch: 0, p: 'wsw', st: 3.6, wc: 0xded6c4, ft: 0x7d4333, sg: 0 });
const oaks = (p, c, r) => town(p, 2, c, r, { cs: [c, 0xc2ae8c], st: 5.8, gab: 1, rise: 2.4 });
export const SPOTS = [
  // Wolf Village: Arctic, Mackenzie, Hudson and Caspian halls; the safety office across the way
  hall([-4064, 318], 11.2), hall([-3964, 407], 16.6), hall([-4045, 371], 11.2), hall([-4119, 396], 13.8),
  bld([-3860, 500], 5.6, BR, { m: M.brick, rc: 0xe8e8e2, par: .5, pc: 0xd9d2c0, hvac: 3, all: [skirt(0xb8b0a2, M.concrete, .5), band(-1.1, .9, 0xd9d2c0, .1, M.concrete), only(6, ribbon(.04, .96, 1.1, 1.5, { f: 0x4a4f54 }))] }, [[side(-3856.1, 533.6, 36, 1.76), cano(.4, .6, 2.9, 2.4, DK, { n: 2, pc: 0xbdb6a8 }), glassy(.43, .57, 3, { door: [1], h: 2.7, k: 'lobby' })], [side(-3849.2, 484.9, 34, .18), says('Environmental Health and Safety', .5, -.65, 13, .7, { fg: '#ffffff' })]]),
  // Sherman Avenue: four pinwheel blocks round the lot, the smaller one north of them, the long gray one
  ...[[-4443, 780], [-4397, 774], [-4445, 875], [-4400, 885]].map((p) => sher(p, 3)), sher([-4442, 748], 2), chim([-4477, 741], 3, 0xb9b4a6, 0x5a6066, { hip: 0, ch: 0, p: 'wbsbw', st: 3.4, fh: 3.05, ft: BR }),
  // Crest Road, Ivy Commons Drive, Varsity Drive
  ivy([-3903, 1472], S), ivy([-3948, 1474], S), ivy([-3991, 1474], S), chim([-3992, 1501], 2, BR, 0x4d5054, { m: M.brick, ch: 0, p: 'wwsww', st: 3.8, wc: 0xded6c4, ft: 0x7d4333, sg: 0 }), chim([-3938, 1411], 3, 0xcfc8b8, GR, { ch: 0, p: 'wbbw', st: 3.6, sh: 0x3a4a56, ft: BR }), chim([-4128, 1574], 3, 0xb7a58c, 0x6a5344, { ch: 0, p: 'wbbw', st: 3.7, fh: 3.1, sg: 0 }), chim([-4193, 1659], 3, 0xe3ded0, 0x6d655c, { ch: 0, p: 'wbsbw', st: 3.6, ft: BR, sh: 0x3a4a3e }), chim([-4164, 1596], 3, 0x8e9aa0, DK, { ch: 0, p: 'wbw', st: 3.6, ft: 0x9c958a, sg: 0 }),
  // Local Church in Raleigh: two low gabled wings crossing, white siding, tall narrow panes
  bld([-4034, 1607], 3.9, 0xeceae2, { m: M.lap, r: { c: 0x4a4744, rise: 3.6, hip: 0, m: SH, over: .8, wc: 0xeceae2 }, all: [skirt(BR), only(3, rw(3.6, { w: .9, h: 1.9, y: .6, f: W }))] }, [[side(-4034.7, 1601, 39, -1.24), says('Local Church in Raleigh', .5, -.5, 7, .55, { fg: '#3a3f44' })], [side(-4054.4, 1598.9, 9, -2.82), dr(.5, 0x5a3a30), cano(.28, .72, 2.6, 2, W, { n: 2, pc: W })]]),
  // Creekside Ridge Avenue
  ...[[-6373, -1197], [-6440, -1168], [-6433, -1106], [-6452, -1216], [-6457, -1265], [-6377, -1056], [-6404, -1198], [-6499, -1046]].map(creek),
  // brick blocks behind Gorman Street and off Avent Ferry
  chim([-4398, 1943], 2, 0x94604a, 0x85786a, { m: M.brick, hip: 1, rise: 2.2, ch: 0, p: 'wbwsw', st: 3.6, fh: 2.8, sg: 0, ft: 0x7d4a38, wc: 0xe9e2d0 }),
  ...[[-4285, 1878], [-4350, 1863]].map((p) => bld(p, 6, 0xb9a68a, { hvac: 0, par: .3, pc: 0x4a4038, rc: 0xe6e6e2, all: [skirt(0x9c7f62), band(-.55, .6, 0x54463c, .3, SH), only(3.4, flat(2.95, 2, { st: 3.6, w: 1.5, h: 1.4, f: 0xd8ccb2 }))] })),
  // The Oaks: earth-colored town houses under rust and brown roofs
  oaks([-6336, 2887], 0xd3c6a8, 0x6a5344), oaks([-6334, 2842], 0xd3c6a8, 0x8f5f48), oaks([-6256, 2821], 0xb7a58c, 0x5f5148), oaks([-6234, 2782], 0xb7a58c, 0x5f5148),
  // Roanoke Court, Wayne Street, Hammock Place
  roan([-7846, 3417]), roan([-7856, 3508]), roan([-7765, 3365]), chim([-7781, 3428], 2, 0xb9c0c2, 0x55595e, { ch: 0, p: 'wsw', st: 3.6, ft: BR }), chim([-7790, 3468], 2, 0xcfc4ac, 0x55595e, { ch: 0, p: 'wsw', st: 3.6, ft: BR }),
  // Marcom at Stovall: new block, brick below, pale panels above, hip roofs; Method Townes and Madone Drive, garages in front
  chim([-4459, 1201], 3, 0xd9d6cc, 0x74726c, { hip: 1, rise: 3, ch: 0, p: 'wbww', st: 3.5, fh: 3.1, ft: BR, up: 3, sg: 0, all: [band(3, .25, W, .12)] }),
  town([-6110, 181], 3, 0xe4e4de, 0x3f4448, { cs: [0xe4e4de, 0x5f6f7a, 0xb9bdb8], st: 7.6, gab: 1, rise: 2.2, gar: S }),
  // Pineland Circle and Graceland Court
  chim([-6328, 147], 2, 0x9aa38e, 0x4d5054, { ch: 0, p: 'wsw', st: 3.4 }), chim([-6367, 146], 2, 0xc9bfa8, 0x5a5248, { ch: 0, p: 'wsw', st: 3.6, ft: BR }), chim([-6226, 199], 2, 0xe6e4dc, 0x55595e, { ch: BR, p: 'www', st: 3.4, sh: 0x2f3b4a }), ranch([-6235, 161], 0xd8d4c8, 0x55595e, { n: 1, m: M.block, a: S }), chim([-6376, 92], 2, BR, 0x55595e, { m: M.brick, ch: 0, p: 'wsw', st: 3.4, wc: W }),
];
export const NOPARK = [];
export const CLEAR = [];
export const ROWS = [];
export const EXTRAS = [];
