// West and northwest of downtown: the state school for the blind on its hill, the garden flats round Cameron Village and Saint Marys Street, and a few lone buildings to the south.
import { OFF, M, W, SL, bld, tile, gard, town, manor, side, only, band, flat, skirt, stairs, front, porch, arches, cross, says, glassy, shopf, wins, roll, klas, dr, cano, ware, docks, shed, dormf, block, low, xz, board, cars } from './c6_parts.js';
export const CFG = OFF('West side'), ROWS = [];
const RT = 0xa9543f, BT = 0x6b5146, RB = 0x9d5f48, CB = 0xe9e2cf;
// 1938 court flats: pinkish brick, three floors over a basement, white windows in pairs, low gray hip roofs cut by fire walls
const court = (at, n) => bld(at, n * 2.95, 0xb58674, { m: M.oldBrick, r: { c: 0x7b8086, rise: 1.9, hip: 1, m: M.shingle, over: .35, wc: W }, all: [only(4, flat(2.95, n, { st: 3.9, w: 1.8, h: 1.4 })), band(2.7, .14, 0xa97a68, .06), band(-.3, .3, 0xd9d3c6, .28), only(16, porch(.3, 1.4, 0x2f3b34)), only(40, porch(.7, 1.4, 0x2f3b34)), only(7, porch(.5, 1.4, 0x2f3b34), 12)] });
export const SPOTS = [
  // the school: two halls under red tile, brown-roofed cottages down the slope, workshop
  tile([-1687, 1162], 8.6, 2, RT, { rise: 4, all: [only(28, front(.42, .58, 3, RB, { z: .5, c: RT })), only(28, arches(9, 1.8, 3, .2, CB))] }),
  tile([-1647, 1212], 6, 1, BT, { hip: 0, rise: 3.4, win: 0, all: [only(5, klas(1, { y: 1, h: 2.8, st: 4.2 }))] }),
  tile([-1717, 1220], 7, 2, RT, { all: [only(14, porch(.5, 2, 0x2f3b34))] }), tile([-1671, 1296], 7.6, 2, RT, { all: [only(12, porch(.5, 2, 0x2f3b34)), only(26, dormf(3, CB, RT))] }), tile([-1695, 1332], 7.6, 2, 0x6f7f78, { all: [only(12, porch(.5, 1.8, 0x2f3b34))] }),
  tile([-1591, 1287], 3.6, 1, BT, { hip: 0, rise: 3, all: [only(16, porch(.5, 1.6, 0x3a3d42))] }), tile([-1598, 1210], 3.6, 1, BT, { hip: 0, rise: 3, all: [only(16, porch(.5, 1.6, 0x3a3d42))] }),
  tile([-1716, 1404], 4.2, 1, RT, { hip: 0, rise: 2.6, all: [only(20, roll(3, .15, .85, { w: 1.7, h: 3, c: 0x3f5a46 }))] }),
  // long shingled car shed between the parking rows by the railroad: 24 bays stepping down the hill, open on both sides
  bld([-1667, 989], .1, 0x8f8b82, { par: 0, hvac: 0, extra(k, e) { const c = Math.cos(.42), s = Math.sin(.42); for (let i = 0; i < 24; i++) { const t = (i - 11.5) * 5.95, x = -1667.4 + c * t, z = 988.6 + s * t, y = e.W.terrain(x, z); k.at(x, z, .42); k.gable(0, y + 2.7, 6, 12.6, 1.7, 6.3, i % 6 === 5 ? 0x9aa0a2 : 0x4c5458, 0x55483c, { over: .1, axis: 0 }); k.box(-3, 3, y + 2.45, y + 2.75, -6, 6, 0x55483c, M.timber); for (const v of [-5.8, 5.8]) k.box(-.12, .12, y - 1, y + 2.5, v - .12, v + .12, 0x6d5b48, M.timber); k.box(-3, 3, y - .3, y + 1.6, -.1, .1, 0x5d5044, M.timber); } k.at(e.w.x, e.w.z, e.w.a); } }),
  court([-1270, 84], 4), court([-1258, 0], 4),
  gard([-1308, -82], 2, 0x9a5c48, 0x6e7674, { m: M.brick, hip: 0 }), gard([-1362, -81], 2, 0x9a5c48, 0x6e7674, { m: M.brick, hip: 0 }),
  gard([-1032, -392], 3, 0x8f8571, 0x7b7469, { hip: 0 }), gard([-1003, -400], 3, 0x8f8571, 0x7b7469, { hip: 0 }), gard([-1040, -440], 3, 0x8f8571, 0x7b7469, { hip: 0 }),
  town([-882, -146], 2, 0xe2dccb, SL, { cs: [0xe2dccb, 0x9a5c48, 0xb9bdb6], gab: 1, st: 7.5 }),
  bld([-1445, -329], 5.8, 0x8f4f3e, { m: M.brick, r: { c: 0x55595d, rise: 2.4, m: M.shingle, over: .5, wc: W }, all: [skirt(0x7f4435), only(7, flat(2.9, 2, { st: 3.6, w: 1.3, h: 1.4, sh: 0x2f3b34 })), only(20, porch(.25, 1.5)), only(20, porch(.75, 1.5))] }),
  manor([-1124, -864], 2, 0xf0eee6, SL, { sh: 0x2b3530 }),
  // flat-roofed white house of long glass walls
  bld([-1516, -518], 6.2, 0xf1f0ec, { m: M.stucco, rc: 0xf4f4f1, par: .35, pc: W, hvac: 0, all: [only(9, glassy(.08, .92, 6, { h: 2.8, k: 'win', f: 0x2b2e33 })), only(9, (k, q) => { k.box(q.X(.05), q.X(.95), q.base + 3.6, q.base + 5.4, 0, .06, 0x2b2e33); k.glass(q.X(.06), q.X(.94), q.base + 3.7, q.base + 5.3, .08, 'win', q.base + 3); }), only(9, band(3.05, .3, W, .9))] }),
  // Bible Way Temple: low brick hall, white front gable with a cross, arched colored windows
  bld([1025, 2631], 4.8, 0x9b5a45, { m: M.brick, r: { c: 0x5b5f63, rise: 4, m: M.shingle, over: .6, wc: W }, all: [only(20, arches(4.6, 1.5, 2.8, 1, W)), band(-.25, .35, W, .4)] }, [[side(1025.1, 2641.2, 37.3, 1.62), front(.3, .7, 4, W, { z: 1, c: 0x5b5f63 }), cross(.5, 5.4, 1.1, 0x8a6a3c), glassy(.44, .56, 3, { door: [1], k: 'lobby', f: W }), says('BIBLE WAY TEMPLE', .5, 3.6, 7.5, .6, { fg: '#fff8ea', z: .3 })], [side(1043.8, 2639.3, 5.4, .05), porch(.5, 1.8, 0x7a2f28)]]),
  // Moring and Mercury Streets, Caraleigh Mills Court
  shed([-1072, 3084], 5.4, 0x5a4a40, 0xb9b3a4, { m: M.brick, all: [only(20, shopf(2.6, { a: .1, b: .9, h: 2.7, k: 'win' }))] }),
  ware([-1330, 3040], 5.2, 0xe9e6da, { m: M.block, jt: 6, hvac: 0 }, [[side(-1330.9, 3049.1, 60.9, 1.7), glassy(.06, .2, 4, { door: [1] }), docks(6, .3, .95), band(-1.2, .5, 0x3f6a8a, .06)]]),
  bld([-1131, 3392], 6.2, 0x8f4f3e, { m: M.oldBrick, rc: 0xf3f4f1, par: .5, hvac: 5, all: [only(14, klas(1, { y: 1.4, h: 2.9, st: 4.2, f: 0xd8d2c2 })), band(-.8, .4, 0x7f4334, .15)] }, [[side(-1148, 3393.4, 32.2, -3.14), cano(.4, .6, 3.4, 2, 0x2b2e33), glassy(.42, .58, 3, { door: [1], k: 'lobby' })]]),
  bld([622, 3840], 3.6, 0xa06a52, { m: M.brick, rc: 0xf0f1ee, par: .5, pc: W, hvac: 2, all: [only(9, wins(5, .08, .92, { w: 1.6, h: 1.5 }))] }, [[side(632, 3840.8, 23.2, .04), cano(.38, .62, 2.9, 2, W, { n: 2 }), glassy(.44, .56, 2, { door: [0], k: 'lobby' })]]),
  // metal workshop behind the trees on Fuller Street
  shed([-950, 2694], 5, 0xc9ccca, 0xeef0ee, { all: [only(20, roll(2, .3, .7, { w: 1.9, h: 3.2 }))] }),
  // brick townhouses behind the iron fence on Wake Forest Road
  town([1037, -855], 2, 0x8f4f40, SL, { cs: [0x8f4f40, 0x9a5a48], gab: 1, st: 7 }),
  // long white block warehouse beside the rail yard, one-floor courts on Rocky Knob, mobile classrooms
  ware([375, -1290], 7.4, 0xeeece4, { m: M.block, jt: 7, hvac: 4 }, []),
  gard([836, 2592], 1, 0xb9ad98, 0x4a5157, { hip: 0 }), gard([872, 2594], 1, 0xb9ad98, 0x4a5157, { hip: 0 }),
  ...[[1439, 2969], [1443, 2939]].map((at) => bld(at, 3.4, 0xd9d5c8, { m: M.batten, rc: 0xf0f1ee, par: 0, hvac: 0, all: [only(9, wins(5, .06, .94, { w: 1.1, h: 1.1 })), only(9, dr(.2, 0x3a5f7a)), only(9, dr(.8, 0x3a5f7a))] })),
  // small grouped homes off Mangum Street
  manor([706, 2753], 2, 0xb9b6a8, 0x5d6266, { m: M.lap, ch: 0 }),
];
export const EXTRAS = [board(-1560, 1250, .3, 'GOVERNOR MOREHEAD SCHOOL', 3.8, 1.2, '#2f4a3f', '#f4efe0', { pc: 0x9d5f48 })];
