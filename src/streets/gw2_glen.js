// Glenwood Avenue by Bishops Park Drive: gray-blue clapboard flats with white porches, gables and chimneys behind a long pierced-brick wall, the low hipped center beside their drive, the green-roofed children's home and the tan flats further in.
import { M, W, K, bld, rw, glassy, dr, cano } from './capital_parts.js';
import { xz, side, hedge, wall, cone, strip } from './wfs_parts.js'; import { gables, chims, porchy, pierced, pier } from './gw2_parts.js';
export const CFG = { name: 'Glenwood Avenue', ax: [0, 1], sides: ['W', 'E'], x0: -640, x1: -440, cov: 12, q: [-640, -540] };
const BG = 0x9fb0bb, GY = 0xb0b7b9, BR = 0x8c4a3a, TAN = 0xc6b492, BROWN = 0x6f6152;
const vic = (at, h, i = 0) => porchy(at, h, i & 1 ? GY : BG, { ch: 0xe9e8e2, cs: 22, rise: 2.6, gr: 2.7, p: 'wbvwb', pre: [(k, q) => { for (let f = 1; f < 3; f++) k.box(q.X(0) - .05, q.X(1) + .05, q.base + f * h / 3 - .16, q.base + f * h / 3 + .1, 0, .1, W); for (const f of [0, 1]) k.box(q.X(f) - .14, q.X(f) + .14, q.base - 1, q.top, 0, .1, W); }] });
const tan = (at, h, fl) => porchy(at, h, TAN, { fl, rc: BROWN, ch: 0xece7da, cs: 26, gc: 0xd8cbb0, gr: 2, f: { ww: 1.4, wh: 1.4 } });
export const SPOTS = [
  vic([-635, -476], 9.3), vic([-622, -540], 9.3, 1), vic([-690, -487], 9.6, 1), vic([-688, -536], 9.6), vic([-728, -523], 9.4), vic([-724, -442], 9.6, 1), vic([-671, -400], 9),
  // low center with one big green-gray hip, dormers and pale chimneys
  bld([-664, -615], 3.2, 0xc4b69c, { a: .08, m: M.stucco, hvac: 0, r: { hip: 1, c: 0x5e6a62, rise: 6, over: 1.4, m: M.shingle }, all: [rw(4.6, { w: 2, h: 1.7, y: .8 })], extra: (k, e) => { for (const [x, z] of [[-642, -617], [-650, -611], [-682, -612]]) { k.at(x, z, 0); k.box(-.7, .7, e.top + 1, e.top + 7.2, -.6, .6, 0xe2d8c0, M.stucco); k.box(-.85, .85, e.top + 7.2, e.top + 7.5, -.75, .75, 0xf0ead8); } } }, [[side(-668, -628.1, 25.5, -1.48), gables(9, 3, 1.5, 0x5e6a62, 0xe2d8c0, { z: -2.2, d: 3 })], [side(-626.6, -612.3, 8.8, .09), glassy(.15, .85, 4, { h: 2.6, door: 2, f: W }), gables(9, 7, 2.6, 0x5e6a62, 0xe2d8c0, { z: .7 })], [side(-627.1, -621.6, 9.7, .08), rw(3.2, { w: 1.8, h: 1.7, y: .8 })]]),
  // children's home: brick under a green metal hip
  bld([-769, -609], 3.9, 0xa86a52, { a: .61, hvac: 0, r: { hip: 1, c: 0x3f7a5a, rise: 3.6, over: 1, m: M.seam }, all: [rw(3.8, { w: 1.5, h: 1.6, y: .8 })] }, [[side(-750.3, -592.7, 12.1, .61), glassy(.3, .7, 4, { h: 2.6, door: 2, f: W }), cano(.24, .76, 2.9, 2.6, W, { n: 2 })]]),
  tan([-784, -486], 6.6, 2), tan([-839, -549], 7.3, 2), tan([-856, -480], 6.7, 2),
];
const ev = (x, z, h) => cone(x, z, h, 0x3a6b40);
export const CLEAR = [...strip([[-601, -478], [-598, -512], [-596, -550]], 7), [-609, -490, 6], [-606, -512, 6], [-606, -542, 6], [-608, -455, 6], [-604, -604, 7], [-614, -612, 8]];
export const ROWS = [];
export const EXTRAS = [
  ...pierced([[-605, -487], [-602.5, -515], [-599.5, -548], [-598.5, -572]]), pier(-609, -451, 0, BR, 2.2), pier(-609.5, -438.5, 0, BR, 2.2), ...pierced([[-608.5, -453], [-606.5, -470]], { h: 1.1, holes: 0 }),
  ev(-609, -492, 3.4), ev(-608.5, -499, 3), ev(-607.5, -507, 3.4), ev(-605.5, -524, 3), ev(-605, -532, 3.4), ev(-604.5, -540, 3), ev(-603.5, -556, 3.2),
  ...hedge([[-603, -475], [-601.5, -484]], .5), ...hedge([[-612, -604], [-608, -618]], .55),
  // planter wall by the drive
  ...wall([[-600, -599], [-601, -609]], .7, 0x7a4436, { m: M.brick, cap: 0x9a6250 }), ...hedge([[-603, -600], [-604, -609]], .45, [0x5a8a3e, 0x7a9a4a]),
];
