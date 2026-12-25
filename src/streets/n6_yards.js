// Yards and flex space: the pipe yard on Hodges Street with its long dock warehouse and red shed, the climbing gym in the Salvage Yard, Alwin Court, Tillery Place, the car lots on Ratchford Road, the repair shops of Paula Street, and the storage block and rail office by the Glenwood Yard.
import { flag } from '../street_parts.js';
import { M, W, K, SL, bld, side, band, only, skirt, OFF, cano, low, roll, docks, docked, joints, dr, wins, glassy, says, pan, awn, tin, crate, xz, truck, strips, ribs, foot2, board, DK, WH, WR, RB } from './n6_parts.js';
export const CFG = OFF('Hodges yard and Alwin (n6)');
const RS = 0x9a4334, OR = 0xc8552f, GV = 0x8a9aa8;
const metal = (at, h, c, rc, o = {}, D) => bld(at, h, c, { m: M.corrugated, r: { c: rc, rise: o.rise ?? 1.4, hip: 0, m: M.seam, over: .3, wc: c }, all: [skirt(o.f ?? 0x8f8b82, M.block, o.up ?? .6), ...(o.all || [])] }, D);
// lit pole painted red, and bundles of pipe lying in the yard
const mast = (x, z) => xz(x, z, 0, (k, y) => { k.cyl(0, y - .5, 0, .13, .09, 12.5, 0xb8362c, 7); k.box(-.7, .7, y + 11.8, y + 12, -.08, .08, 0x55585c); for (const s of [-.6, .6]) k.glow(s, y + 11.7, .1, .4, .2, .3, 0xffe8b8); }, .35);
const pipes = (x, z, a, n = 4) => xz(x, z, a, (k, y) => { for (let r = 0; r < 2; r++) for (let i = 0; i < n - r; i++) { const v = y + .3 + r * .5, w = (i - (n - r - 1) / 2) * .58; k.box(-3, 3, v - .24, v + .24, w - .26, w + .26, r ? 0x9fb0bd : GV); for (const s of [-1, 1]) k.quad(s > 0 ? 3 : -3, s > 0 ? 3.01 : -3.01, v, v + .01, w, 0x2b2e33); } }, [[-3, 3, 0]]);
export const SPOTS = [
  // 190 m dock warehouse: white metal over block, truck doors all along the south side
  metal([2508, -2629], 7.6, 0xe7e8e4, 0xf3f4f1, { up: 1.2, rise: 1.3, all: [only(100, joints(12, 0xc9cbc7))] }, [[side(2480, -2615, 192, 1.14), docks(18, .04, .96)], [side(2597, -2623, 56, 2.71), roll(3, .1, .9, { w: 2.2, h: 4.2 })], [side(2626, -2636, 56, -.43), roll(4, .06, .94, { w: 2.2, h: 4.2 })]]),
  // open sheds on posts: rust-brown roof, and the long red one
  metal([2512, -2573], 5, 0x8d7a6a, 0xa99a8c, { rise: 1.6, all: [only(60, (k, q) => { k.quad(q.X(0), q.X(1), low(q) - .5, q.top - .9, .04, 0x3b3733); for (let i = 0; i <= 18; i++) k.box(q.X(i / 18) - .15, q.X(i / 18) + .15, low(q) - .6, q.top, 0, .3, 0x9d8d7c); }), only(9, roll(2, .1, .9, { w: 2.4, h: 3.8 }), 30)] }),
  metal([2547, -2546], 4.9, RS, 0xa34536, { rise: 1, all: [only(60, (k, q) => { k.quad(q.X(0), q.X(1), low(q) - .5, q.top - 1, .04, 0x37302d); for (let i = 0; i <= 16; i++) k.box(q.X(i / 16) - .14, q.X(i / 16) + .14, low(q) - .6, q.top, 0, .28, 0xb9b0a4); })] }),
  metal([2582, -2517], 5.8, 0xe4e5e0, 0xf3f4f1, { all: [only(40, roll(4, .06, .94, { w: 2, h: 4 })), only(24, roll(2, .15, .85, { w: 2, h: 4 }), 30)] }),
  // climbing gym: white metal walls with green and charcoal triangles, taller east block, green frame round the glass
  bld([2070, -2229], 8, 0xeceded, { m: M.corrugated, rc: WR, par: .4, hvac: 8, pc: 0x3a3d42, all: [skirt(0x6a7a5a, M.block, .5), only(20, wins(5, .06, .94, { w: 1.2, h: 1.1, y: -2.2, f: DK }))] }, [
    [side(2097, -2265, 25, -1.26), (k, q) => { k.box(q.X(0), q.X(1), q.top - .2, q.top + 3.4, -24, .1, 0xeceded, M.corrugated); k.box(q.X(0) - .1, q.X(1) + .1, q.top + 3.4, q.top + 3.7, -24.1, .2, 0x3a3d42); const T = (u, y, s, c) => k.poly([[u, y, .14], [u + s, y + s * .3, .14], [u + s * .35, y + s, .14]], c); [[-9, 2, 3, 0x6fbf44], [-6.4, 3.6, 2.6, 0x4a4e53], [-4, 4.4, 3.2, 0x6fbf44], [-1.2, 6.2, 2.4, 0x9aa0a4], [1.4, 6, 3, 0x6fbf44], [4.2, 7.8, 2.2, 0x4a4e53]].forEach(([u, y, s, c]) => T(u, q.base + y, s, c)); k.glass(q.X(.72), q.X(.94), q.base + .4, q.top - 1, .14, 'win', q.base); }, says('TRIANGLE ROCK CLUB', .4, 1.9, 11, 1.1, { fg: '#2b2e33' })],
    [side(2059, -2249, 38, -1.27), pan(.1, .62, 1.2, 4.6, 0x6fbf44, { d: .3 }), glassy(.12, .6, 8, { door: [3], h: 3.7, y: .6, k: 'lobby' }), cano(.08, .64, 4.4, 2.2, 0x6fbf44, { n: 2, pc: 0x6fbf44 }), glassy(.7, .92, 4, { h: 3.2 })],
    [side(2076, -2194, 42, 1.88), docks(6, .1, .9, 0xe6e8e4), wins(5, .1, .9, { w: 1, h: .9, y: -1.8 })], [side(2106, -2210, 44, .31), roll(3, .1, .8, { w: 1.9 })],
  ]),
  metal([2076, -2352], 7, 0xb8a57c, 0xa9adad, { rise: 1.8, f: 0x9a927f, all: [only(80, roll(7, .05, .95, { w: 2, c: 0xd9cfb4 }))] }),
  // Alwin Court brick: the bolt supplier with narrow window slots and a teal entry bay
  bld([2133, -2417], 6.3, 0x7d4a38, { m: M.brick, rc: WR, par: .4, hvac: 4, all: [skirt(0x6a3d2f), band(-.2, .4, 0x9aa0a0, .1)] }, [[side(2108, -2427, 28, -2.76), strips(2.6, .5, { y: .8, dn: .9, fh: 4.4 }), pan(.36, .62, null, null, 0x5fa9a4, { m: M.seam, d: .2 }), glassy(.38, .6, 4, { door: [1], h: 2.6, k: 'lobby' }), cano(.34, .66, 2.9, 3, 0x6fb3ae, { n: 2, t: .25 }), says("WILDER'S INC.", .82, -1.3, 6, .9, { fg: '#f4f1e8' })], [side(2128, -2404, 54, 1.95), roll(3, .3, .9)], [side(2138, -2430, 54, -1.19), roll(2, .5, .8)]]),
  bld([2033, -2442], 6.6, 0x8a5240, { m: M.brick, rc: WR, par: .4, hvac: 4, all: [skirt(0x74432f), band(-.3, .4, 0xcfc7b6, .12), only(17, docks(2, .1, .5), 25), only(30, wins(5, .05, .95, { w: 1.4, h: 1.2 })), only(17, dr(.8, 0x3a3d42), 25)] }),
  bld([2150, -2279], 5.6, 0x8f5a45, { m: M.brick, rc: 0xcfd1cc, par: .4, hvac: 2, all: [skirt(0x7a4a38), band(-.25, .35, 0xcfc7b6, .12), only(18, wins(4, .06, .6, { w: 1.5, h: 1.3 })), only(18, roll(1, .7, .92)), only(30, dr(.64, 0x3a3d42))] }),
  bld([2163, -2326], 4, 0x9c6a52, { m: M.brick, rc: 0x5e686a, par: .3, hvac: 1, all: [skirt(0x7a4a38), only(40, roll(5, .04, .8, { w: 1.7, h: 2.9 })), only(9, wins(2, .1, .9), 40)] }),
  // Tillery Place flex rows: brown brick, green awnings over the shop doors
  bld([1566, -1598], 5.4, 0x9b6048, { m: M.brick, rc: WR, par: .5, hvac: 10, all: [skirt(0x84503c), band(-.4, .5, 0xd8cdb8, .14)] }, [[side(1557, -1578, 68, 1.09), ...[0, 1, 2, 3, 4, 5].flatMap((i) => [glassy(.03 + i * .163, .13 + i * .163, 4, { door: [i % 2 ? 3 : 0], h: 2.6 }), awn(.02 + i * .163, .14 + i * .163, 2.75, 0x2f7a68, { d: 1.4, h: .9 })])], [side(1607, -1588, 31, 1.09), glassy(.1, .9, 8, { door: [3], h: 2.6 }), awn(.06, .94, 2.75, 0x2f7a68)], [side(1556, -1612, 98, -2.05), docks(9, .04, .96)], [side(1519, -1576, 30, 2.66), wins(5, .1, .9, { w: 1.6, h: 1.3 })]]),
  bld([1661, -1671], 4.8, 0xa9745a, { m: M.brick, rc: 0x9a9183, par: .4, hvac: 5, all: [skirt(0x84503c), band(-.4, .5, 0xd8cdb8, .14)] }, [[side(1667, -1661, 58, 1.06), ...[0, 1, 2, 3].flatMap((i) => [glassy(.04 + i * .24, .22 + i * .24, 5, { door: [1], h: 2.6 }), awn(.03 + i * .24, .23 + i * .24, 2.75, 0x2f7a68)]), says('DRESS FOR SUCCESS', .16, -.6, 6.4, .6, { fg: '#6a2f5a' })], [side(1656, -1682, 58, -2.08), docks(4, .1, .9)]]),
  // showroom in the bend of Ratchford Road: dark roofs, long glass toward the lot
  bld([2757, -2645], 6.2, 0xd9d3c4, { m: M.stucco, rc: 0x4f555b, par: .6, hvac: 12, all: [skirt(0x8f8b82, M.block, .5), band(-.9, 1.1, 0x4a5058, .2), only(28, glassy(.04, .96, 11, { door: [5], h: 3.4 }), 34), only(18, glassy(.06, .94, 8, { door: [3], h: 3.4 }), 24), only(36, roll(4, .06, .7, { w: 1.9 }))] }),
  metal([2414, -3474], 5, 0xb9a890, 0x9c9083, { all: [only(20, roll(2, .1, .7, { w: 1.9 })), only(20, dr(.86, 0x4a5560))] }), metal([2106, -3292], 3.8, 0xdfe2e2, 0x6f7f90, { all: [only(20, roll(4, .06, .94, { w: 1.8, h: 2.8 })), only(12, wins(2, .1, .9), 20)] }),
  // Paula Street garages
  metal([1376, -2614], 4.6, 0xb3a78f, 0x7a5a48, { all: [only(20, roll(4, .06, .94, { w: 1.8, h: 3 })), only(14, wins(2, .1, .9), 20)] }),
  metal([1377, -2645], 4.4, 0xa9a294, 0x94564a, { all: [only(20, roll(3, .04, .7, { w: 1.8, h: 3, c: [0xe6e8e4, 0x8a2f28] })), only(20, dr(.84, 0x2f3b34))] }, [[side(1365, -2647, 24, -3.04), says('PRO AUTO REPAIR', .5, -.62, 8, .7, { fg: '#8a2f24', bg: '#f4f1e8' })]]),
  bld([1373, -2683], 4.6, 0x5a3f46, { m: M.stucco, rc: 0x7a5a52, par: .6, hvac: 1, all: [skirt(0x3a2f33, M.block, .5)] }, [[side(1365, -2684, 18, -3.02), dr(.5, 0x1d1f22), awn(.38, .62, 2.6, 0x7a2f4a), says('VELVET ROOM BAR & LOUNGE', .5, -.55, 9, .75, { fg: '#e8c8d0' }), wins(2, .06, .36, { w: 1.2, h: .9, f: DK })]]),
  // four-floor storage block: gray panels, corner of glass over the drive
  bld([346, -1364], 14.4, 0x8d9498, { m: M.seam, rc: WR, par: .7, hvac: 5, all: [skirt(0x6a6f73, M.block, 2.6), band(-.2, .5, 0x4a4f54, .16), only(20, (k, q) => { for (const [a, b] of [[0, .12], [.44, .56], [.88, 1]]) k.box(q.X(a), q.X(b), low(q) - .5, q.top + .5, 0, .22, 0x5d6469, M.stucco); }), only(20, ribs({ a: .14, b: .42, fh: 3.4, h: 1.3, st: 2.2 }), 30)] }, [
    [side(372, -1378, 27, -.53), (k, q) => { k.box(q.X(.3), q.X(1) + .4, low(q) - .6, q.top + 1.2, 0, .8, 0x6d757a, M.stucco); for (let i = 0; i < 4; i++) { const y = q.base + .5 + i * 3.5; k.glass(q.X(.36), q.X(.95), y, y + 2.7, .84, i ? 'win' : 'lobby', y); for (let j = 1; j < 6; j++) { const u = q.X(.36) + (q.X(.95) - q.X(.36)) * j / 6; k.box(u - .05, u + .05, y, y + 2.7, .84, .9, 0xd9dcdc); } } }, dr(.12, 0xb23a30)],
    [side(354, -1353, 57, 1.05), says('SELF STORAGE', .3, -1.5, 8, 1.1, { fg: '#f4f1e8', bg: '#a8322c' }), roll(3, .62, .86, { c: 0xb23a30, w: 1.7 })],
  ]),
  // rail office: windowless red brick, brown shutters, square brick stack on the corner
  bld([477, -1354], 4.6, 0xa9583f, { m: M.brick, rc: 0xe6e8e4, par: .5, hvac: 3, all: [skirt(0x8f4833), only(30, (k, q) => { for (const f of [.3, .72]) { const u = q.X(f); k.box(u - 1.1, u + 1.1, q.g(u) + .5, q.g(u) + 2.7, 0, .08, 0x4a3a30, M.batten); } }), only(9, dr(.5, 0x4a3a30), 12)] }, [[side(462, -1366, 11, -2.06), (k, q) => k.box(-2.4, 2.4, low(q) - .5, q.top + 2.2, -4.6, .1, 0xa9583f, M.brick)]]),
];
export const NOPARK = [];
export const CLEAR = [[2430, -2540, 8], [2050, -2275, 9], [2070, -2278, 9], [2090, -2282, 9], [2105, -2282, 8], [2040, -2290, 8], [2060, -2295, 8], [2030, -2268, 8], [2090, -2445, 8], [2098, -2436, 7], [395, -1362, 9], [405, -1350, 8], [440, -1345, 7], [1640, -1590, 8]];
export const ROWS = [];
const U = Math.PI / 2;
export const EXTRAS = [
  ...docked(2480, -2615, 1.14, [-70, -58, -46, -10, 30, 42, 54, 66], 8.8),
  ...[[2582, -2640], [2589, -2637], [2584, -2631], [2592, -2628], [2600, -2632]].map(([x, z], i) => crate(x, z, 2.71, 6, 2.4, i % 3 ? 2.6 : 5.1, i === 3 ? 0x4a7a5a : OR)),
  pipes(2432, -2528, -.98), pipes(2438, -2519, -.98, 5), pipes(2446, -2508, -.98), pipes(2462, -2520, -.98, 5), pipes(2470, -2508, -.98), mast(2424, -2537), mast(2448, -2530), mast(2500, -2545),
  xz(2426, -2524, 0, (k, y) => { k.cyl(0, y - .3, 0, .08, .05, 10, 0xd3d7d9, 6); flag(k, .07, y + 8.4, 0, 'usflag', 1.8); }, .3),
  board(1652, -1562, 0, 'TILLERY PLACE', 3.6, .9, '#7a4a38', '#f4f1e8'),
];
