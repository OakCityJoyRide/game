// The last scattered pieces of the west side: a brick block at Shire Lane, new flats on Kelford Street, Madone Drive's gray town houses, the restaurant by the arena, a flex building off Hutton, the solar house, greenhouses at the plant labs, picnic shelters, farm and motor pool sheds.
import { M, W, K, SL, bld, flat, skirt, only, band, OFF, town, glassy, cano, dr, says, pan, ribbon, rw, low, shed, roll, chim, glassh, faces, side, SH, SM, S, PI } from './w6_parts.js'; import { canopy } from './left_n_parts.js'; import { fuel } from './corridor_parts.js';
export const CFG = OFF('West side leftovers (w6)');
const DB = 0x7d4a3a, DK = 0x2f3438, CB = 0xe9e4d6, TN = [0xe4e4de, 0x5f6f7a, 0xb9bdb8];
const mad = (p, gar) => town(p, 3, 0xe4e4de, 0x3f4448, { cs: TN, st: 7.6, gab: 1, rise: 2.2, gar });
const barn = (p, h, c, rc, w = 3.4) => shed(p, h, c, rc, { rise: 1.4 }, { L: [roll(1, .3, .7, { h: 3, w, c: 0xb9bdb8 })], R: [roll(1, .3, .7, { h: 3, w, c: 0xb9bdb8 })] });
// picnic shelter or covered walk on square posts
const pav = (p, f, c = 0x6e5440, h = 2.5) => canopy(p, f, c, h, { s: 3.4, p: .11 });
export const SPOTS = [
  chim([-4793, 2945], 2, 0xa0604a, 0x8b8a84, { m: M.brick, hip: 1, rise: 2.6, ch: 0xa0604a, p: 'wsbw', st: 4.2, sg: 0 }),
  chim([-4461, 1268], 3, 0xd9d6cc, 0x74726c, { hip: 1, rise: 3, ch: 0, p: 'wbww', st: 3.5, fh: 3.1, ft: 0x96503c, up: 3, sg: 0, all: [band(3, .25, W, .12)] }),
  mad([-6071, 182], S), mad([-6072, 221], S), mad([-6124, 252], -S), chim([-6437, 2985], 3, 0xc9b99a, 0x6b625a, { ch: 0, p: 'wbbw', sg: 1 }),
  town([-7989, -538], 2, 0xd9c9b4, 0x6f757a, { cs: [0xd9c9b4, 0xe2d8c8], st: 7, gab: 1, rise: 2.4 }), town([-4924, 854], 2, 0xd6cdb8, 0x6b7075, { cs: [0xd6cdb8, 0xc3b79c], st: 6, gab: 1, rise: 2.4 }),
  // restaurant on Hurricane Alley Way: dark brick, corner door on the angle under dark awnings
  bld([-7717, -989], 4.8, 0x8a4c3c, { m: M.brick, rc: 0xf2f2ee, par: .8, pc: 0x3a3e42, hvac: 5, all: [skirt(0x6b4236), band(-.6, .7, 0x3a3e42, .2), only(5, (k, q) => { const n = Math.max(1, Math.round(q.L / 4.6)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.box(u - 1.1, u + 1.1, q.base + .9, q.base + 2.7, 0, .06, DK); k.glass(u - 1, u + 1, q.base + 1, q.base + 2.6, .08, 'win', q.base); k.awn(u - 1.3, u + 1.3, q.base + 3.1, { c: 0x3a3e42, d: .9, h: .7 }); } })] }),
  // flex building stepping down the lot: tan block, dark glass, pale bands
  bld([-5555, 4], 5.4, 0xc7a985, { m: M.brick, rc: 0xc9c5b8, par: .5, pc: 0xe0d2b6, hvac: 6, all: [skirt(0xa88d6c), band(-.5, .6, 0xe0d2b6, .12), faces(PI + .5, .7, only(5, (k, q) => { const n = Math.max(1, Math.round(q.L / 7)); for (let i = 0; i < n; i++) glassy((i + .15) / n, (i + .8) / n, 4, { k: 'lobby', h: 2.6, door: [1], f: DK })(k, q); })), faces(.48, .7, only(12, roll(3, .1, .9, { h: 3, w: 2.8, c: 0xe4dfcf })))] }),
  // Solar House: dark wood, steep roof with panels to the south, glass front; the lab shed next to it
  bld([-4150, 884], 3.6, 0x7a6248, { m: M.wood, hvac: 0, r: { c: 0x5a5f62, rise: 3, hip: 0, m: SH, over: .6, wc: 0x7a6248 }, all: [skirt(0xa09788, M.stone, .4)] , extra: (k, e) => { k.at(-4150, 884, 0); k.poly([[-3.4, e.top + .3, 3.4], [3.4, e.top + .3, 3.4], [3.4, e.top + 2.5, .5], [-3.4, e.top + 2.5, .5]], 0x24344f); } }, [[side(-4149.2, 890.3, 7, 1.59), glassy(.08, .92, 5, { k: 'win', h: 2.6, y: .2, f: 0x4a3a2a, door: [2] })]]),
  barn([-4074, 943], 4, 0xd3d6d2, 0xe4e6e2),
  // plant labs on Method Road: glass ranges and the brick head house
  ...[[-5282, -177], [-5275, -176], [-5328, -277], [-5318, -286], [-5427, -356], [-5301, -402], [-5320, -409]].map((p) => glassh(p, 2.4)),
  ...[[-5323, -152], [-5200, -192], [-5365, -400]].map((p) => bld(p, 3.8, 0x9a5a46, { m: M.brick, rc: 0xb9b8b0, par: .35, hvac: 1, all: [skirt(DB), rw(3.6, { w: 1.4, h: 1.2, y: 1.2, f: W })] })),
  // pump canopy on Chapel Hill Road
  fuel([-6837, -154], { h: 4.4, t: .9, c: W }),
  // farm sheds, motor pool at the end of Centennial Parkway, Oval Drive yard, Morrill Drive
  ...[[-2543, 2443, 5], [-2505, 2445, 6.4], [-2568, 2485, 5.4], [-2542, 2482, 4.4], [-2590, 2460, 4.4], [-2533, 2410, 4.6], [-2471, 2396, 3.6]].map(([x, z, h], i) => barn([x, z], h, [0xd9d4c4, 0xb9bcb4][i % 2], [0x9a9c96, 0xe4e6e0][i % 2])),
  barn([-2828, 1840], 4.6, 0xe0dfd6, 0xd9dcd8), barn([-2854, 1802], 4.2, 0xc9cbc4, 0x9a9c96), barn([-5613, -994], 4.6, 0xdfe0da, 0x4f7a5c), barn([-5579, -1040], 2.8, 0xdfe0da, 0xeceee9), barn([-5965, -1016], 4, 0xdfe0da, 0xeceee9), barn([-4248, -659], 3.4, 0x8a4438, 0x5a5f62), barn([-4928, -1199], 4.6, 0x9a5a46, 0xb9b8b0), barn([-4951, -1171], 2.8, 0xd9d4c4, 0xb9b8b0, 2.4),
  bld([-2746, 912], 4.6, 0x9a5a46, { m: M.brick, rc: 0xe4e4de, par: .4, hvac: 2, all: [skirt(DB), rw(3.6, { w: 1.4, h: 1.2, y: 1.2, f: W }), only(9, roll(1, .4, .6, { h: 2.6, w: 2.4, c: 0xd9d4c4 }), 14)] }), bld([-3437, 369], 5.6, 0x9a5a46, { m: M.brick, rc: 0x9a9c96, par: .5, hvac: 3, all: [skirt(DB), only(10, pan(.3, .7, .6, 3.2, 0x5a5f62, { d: .06, m: M.metal }))] }),
];
export const NOPARK = [];
export const CLEAR = [[-4150, 896, 6]];
export const ROWS = [];
export const EXTRAS = [];
