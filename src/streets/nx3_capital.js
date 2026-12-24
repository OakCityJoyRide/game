// Capital Boulevard leftovers: the food bank warehouse, storage rows, the old dealer lot full of school buses, rail sheds, a brick metal shop, a state parking deck.
import { M, W, K, bld, glassy, wins, roll, dr, says, side, band, only, skirt, flat, xz, OFF, joints, docks, docked, shed, ware, flats, park, truck, pan, cano, low } from './nx3_parts.js';
export const CFG = OFF('Capital Boulevard (3)');
const doors = (c) => (k, q) => { if (q.L < 30) return; const n = Math.round(q.L / 3.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), g = q.g(u); k.box(u - 1.25, u + 1.25, g - .4, g + 2.3, 0, .05, c, M.corrugated); } };
const store = (at, c) => bld(at, 3, 0xd6d6d0, { a: -.52, m: M.block, r: { c: 0xb4b8b9, rise: .7, m: M.seam, over: .25, wc: 0xd6d6d0 }, all: [skirt(0xa9a69c, M.block, .1), doors(c)] });
const wing = (at, h, a, o = {}) => bld(at, h, 0xecebe5, { a, m: M.stucco, rc: 0x3a3c3f, par: .4, hvac: 3, all: [skirt(0x9a958a, M.block, .2), band(-.45, .7, 0x4a4d50, .14)] }, { F: [glassy(.04, .5, 9, { h: 2.6, door: [2, 6], k: 'lobby' }), roll(4, .54, .97, { c: 0xd9dad6, w: 1.6, h: 2.6 })], B: [wins(8, .06, .94, { w: 1.6, h: 1.1, y: 1.2, f: 0x4a4d50 })] });
export const SPOTS = [
  ware([2238, -1597], 7.5, 0xe6e2d6, { hvac: 9, e: 0x3f6b4a, jt: 9 }, [[side(2274.7, -1565, 108, .54), wins(12, .04, .7, { y: -2.4, w: 2, h: .9, f: 0x4a4d50 }), glassy(.8, .95, 7, { h: 3, door: [3], k: 'lobby' }), cano(.79, .96, 3.3, 2.2, 0x3f6b4a, { n: 4 })], [side(2210, -1540.8, 86, 2.11), says('FOOD BANK', .2, -2, 13, 1.7, { fg: '#2f5a3a' }), docks(9, .4, .96)], [side(2218.2, -1637.4, 44, -2.59), docks(6, .06, .94)], [side(2194.6, -1611.6, 24, -2.61), docks(3, .06, .94)], [side(2256.1, -1659.3, 30, -1), docks(3, .1, .9)]]),
  store([1754, -1686], 0x35618a), store([1739, -1677], 0x35618a), store([1723, -1668], 0x35618a),
  wing([2111, -1475], 3.7, .3), wing([2008, -1432], 4.4, .3),
  flats([1844, -1281], -2.22, 2, 0xcfc3ab, { rc: 0x2f3134 }), flats([1887, -1234], -2.24, 2, 0xcfc3ab, { rc: 0x2f3134 }),
  ware([1052, -1494], 9.5, 0xd9d2c0, { hvac: 0, r: { c: 0xf0efe8, rise: 2.2, m: M.seam, over: .3, wc: 0xd9d2c0 }, e: 0x8f8b80, jt: 7 }, [[side(1077.3, -1476.6, 92, 1.08), docks(12, .04, .96, 0xc7c5bb)], [side(1021.5, -1450.8, 31, 1.08), docks(4, .06, .94, 0xc7c5bb)], [side(1048.8, -1523.1, 87, -2.07), roll(9, .04, .96, { c: 0x9aa0a2, w: 2, h: 4 })], [side(1105.2, -1521.8, 53, -.5), roll(4, .1, .7, { c: 0x9aa0a2, w: 2, h: 4 })]]),
  shed([466, -1260], 7.8, 0xa3a7a6, 0x9b9f9e, { rise: 2.4 }, { L: [roll(2, .15, .85, { c: 0x7f8584, w: 2.4, h: 5 })], R: [roll(2, .15, .85, { c: 0x7f8584, w: 2.4, h: 5 })], F: [wins(5, .06, .94, { y: -1.6, w: 2.4, h: .8, f: 0x6b7072 })], B: [wins(5, .06, .94, { y: -1.6, w: 2.4, h: .8, f: 0x6b7072 })] }),
  shed([177, -1116], 4.8, 0xb9a58c, 0x99573a, { a: 1.11, rise: 1.6 }, { F: [roll(9, .03, .97, { c: 0x8c8478, w: 2.2, h: 3.3 })], B: [wins(9, .05, .95, { y: 1.5, w: 1.6, h: 1, f: 0x5b4a3c })] }),
  bld([-69, -912], 8, 0x8d4535, { m: M.oldBrick, rc: 0x3a3b3e, par: .6, hvac: 6, all: [skirt(0x74392c), band(-.05, .22, 0xcfc6b2, .1), only(12, (k, q) => { const n = Math.round(q.L / 4.6); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n), y = q.base + 1.5; k.box(u - 1.3, u + 1.3, y - .16, y, 0, .14, 0xcfc6b2); k.box(u - 1.2, u + 1.2, y, y + 2.4, 0, .05, 0x3c4244); k.glass(u - 1.1, u + 1.1, y + .1, y + 2.3, .07, 'win', y); for (const v of [-.4, .4]) k.box(u + v - .04, u + v + .04, y, y + 2.4, .07, .11, 0x3c4244); } })] }, [[side(-93.6, -937, 58, -2.49), says('EAST CAROLINA METAL TREATING', .5, -1.6, 22, 1.2, { fg: '#f0ece0' })], [side(-83.8, -880.2, 41, 2.22), roll(3, .1, .6, { c: 0x9aa0a2, w: 1.9, h: 4 })]]),
  bld([-81, -275], 7, 0xc9c2b2, { m: M.corrugated, r: { c: 0xb9bdbd, rise: 1.8, m: M.seam, over: .3, wc: 0xc9c2b2 }, all: [skirt(0x8f5a45, M.brick, 1.2)] }, [[side(-89.9, -264.1, 40, -2.97), roll(5, .04, .7, { c: 0x8f9594, w: 2.1, h: 4 }), wins(3, .74, .97, { w: 1.6 })], [side(-77.3, -261.8, 25, .17), roll(3, .06, .94, { c: 0x8f9594, w: 2.1, h: 4 })]]),
  bld([-326, 382], 11, 0xdcdad2, { m: M.concrete, all: [only(8, park(3.3, { c: 0xe2e0d8, bay: 8, w: .9 }))] }),
];
const S = (x, z, a, ...A) => xz(x, z, a, truck(...A));
export const NOPARK = [];
export const CLEAR = [[-300, 380, 8], [-298, 398, 7], [2290, -1550, 8]];
export const ROWS = [];
export const EXTRAS = [
  ...docked(2210, -1540.8, 2.11, [-6, 2, 14, 26], 8.6), ...docked(2218.2, -1637.4, -2.59, [-12, 2, 12], 8.6),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => S(1938 + i * 3.7, -1427 + i * 1.9, 2.1, 0, { bus: 1, L: 9 })),
];
