// Western Boulevard leftovers: the tan brick campus halls round their plaza, new townhomes, the small Anglican church and the low houses out toward Hillsborough Street.
import { M, W, K, SL, BR, bld, glassy, wins, dr, side, band, only, skirt, flat, OFF, manor, flats, porch, cano, pan, low, shed, roll, board, joints } from './nx3_parts.js';
export const CFG = OFF('Western Boulevard (3)');
const TB = 0xb9794e, CT = 0xe8d6b2, TR = 0xa58b66;
// campus hall: tan brick, cream top floor, shallow tan roof
const hall = (at, h) => bld(at, h, TB, { m: M.brick, r: { c: TR, rise: 2.3, hip: 1, m: M.shingle, over: .8 }, all: [skirt(0x94583a), only(3, pan(0, 1, -2.9, null, CT, { m: M.stucco, d: .05 })), band(-3, .25, 0xf0e4ca, .14), only(5.5, flat(2.75, 5, { st: 4.2, w: 1.2, h: 1.4, f: 0x8d8a80 })), only(10, (k, q) => { if (q.L > 12.5) { const u = q.X(.5); k.box(u - 1.1, u + 1.1, q.base, q.base + 2.6, 0, .08, 0x55504a); k.glass(u - .9, u + .9, q.base + .1, q.base + 2.4, .1, 'lobby', q.base); } })] });
// three-story townhomes: white bays, dormers, garage doors along the back
const row = (at, n, c) => bld(at, 8.6, c, { m: M.lap, r: { c: 0x3f4247, rise: 3, m: M.shingle, over: .4, wc: c }, all: [skirt(0x8b6a58), only(4, flat(2.85, 3, { st: 3.4, w: 1.1, h: 1.4 })), only(30, (k, q) => { for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), w = q.L / n / 2; k.box(u - w * .5, u + w * .5, q.base + 2.9, q.top, 0, .6, i % 2 ? 0xf0ede4 : 0xb9c3c4, M.lap); for (const y of [3.5, 6.3]) k.glass(u - w * .3, u + w * .3, q.base + y, q.base + y + 1.5, .64, 'win', q.base + y - .6); k.box(u - .8, u + .8, q.top + .3, q.top + 1.8, -2, -.6, 0xf0ede4); k.glass(u - .5, u + .5, q.top + .6, q.top + 1.6, -.57, 'win', q.top); k.gable(u, q.top + 1.8, 2, 1.9, .8, -1.4, 0x3f4247, 0xf0ede4, { over: .12 }); k.box(u - .5, u + .5, q.base, q.base + 2.1, 0, .1, 0x2f3b45); } })] });
export const SPOTS = [
  manor([-6237, 313], 2, 0xdccf9f, 0x55504c, { sh: 0x2b2e33, hip: 0, m: M.lap }), manor([-6235, 348], 1, 0xe9e6dc, 0x4a4e53, { hip: 0, rise: 2.2 }),
  shed([-6459, 320], 4.6, 0xd9d9d2, 0x9a9ea0, { rise: 2.6, all: [only(28, roll(3, .1, .6, { w: 3.4 })), only(28, wins(3, .65, .95, { w: 1.4 })), only(9, dr(.5, 0x50565c))] }),
  manor([-6658, 332], 2, 0x8f8d88, 0x4a4b4e, { sh: 0, m: M.brick, rise: 3.4 }),
  // brick flats round a small court, white trim in the gables
  bld([-6777, 337], 3.4, 0x9c553f, { m: M.brick, r: { c: 0x4e4b49, rise: 2.8, hip: 1, m: M.shingle, over: .5 }, all: [skirt(0x7d3f31), only(6, wins(3, .12, .88, { w: 1.1, h: 1.4 })), only(10, porch(.5))] }),
  row([-6179, 291], 6, 0xd8d3c3), row([-6124, 294], 6, 0xc7cdc9),
  // low dark brick office under a wide flat-pitched roof
  bld([-6242, 434], 3.8, 0x7a4a3b, { m: M.brick, r: { c: 0x4c3f36, rise: 1.5, hip: 1, m: M.shingle, over: 1.5 }, all: [skirt(0x623a2e), only(11, (k, q) => { for (const [a, b] of [[.08, .3], [.38, .62], [.7, .92]]) { k.box(q.X(a), q.X(b), q.base + 2.1, q.base + 3.4, 0, .07, 0x3a322c); k.glass(q.X(a) + .1, q.X(b) - .1, q.base + 2.2, q.base + 3.3, .09, 'win', q.base + 1.4); } }), only(11, dr(.34, 0x3a2a22, { aw: 0 }))] }),
  bld([-6033, 487], 4, 0xd9d3c5, { m: M.lap, r: { c: 0x74797d, rise: 3.6, hip: 0, m: M.shingle, over: .5, wc: 0xf0ede4 }, all: [skirt(0x8b6a58), only(9, wins(4, .1, .9, { w: .9, h: 1.7 })), only(19, dr(.5, 0x7a2f28, { aw: 0 }))] }),
  bld([-5775, 586], 3.6, 0xa06a50, { m: M.brick, r: { c: 0x7b6250, rise: 2.4, hip: 1, m: M.shingle, over: .8 }, all: [skirt(0x7d4536), only(9, wins(5, .06, .94, { w: 1.5, h: 1.3 })), only(28, dr(.5, W, { aw: 0 }))] }),
  hall([-4125, 453], 13.8), hall([-4046, 411], 13.8), hall([-4009, 453], 13.8),
  bld([-5077, 822], 4.2, 0xa4654e, { m: M.brick, r: { c: 0x6a635b, rise: 2.8, hip: 1, m: M.shingle, over: .7 }, all: [skirt(0x7d4536), only(6, wins(4, .1, .9, { w: 1.4, h: 1.4 })), only(20, dr(.5, W, { aw: 0 }))] }),
  manor([-2880, 1299], 1, 0xe4dfd0, 0x7a7d80, {}), manor([-1721, 1472], 1, 0xb9806a, 0x7b7168, { m: M.brick }),
];
export const NOPARK = [];
export const CLEAR = [[-4165, 440, 9], [-4180, 432, 9], [-6232, 322, 6], [-6240, 412, 7], [-6225, 420, 6]];
export const ROWS = [];
export const EXTRAS = [];
