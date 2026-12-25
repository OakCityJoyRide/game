// Seaboard and the Peace campus: two brown-brick apartment blocks round a plaza, brick offices and halls up Halifax Street, the community center and the nursery school beside it.
import { OFF, M, W, SL, DK, bld, park, only, band, side, glassy, shopf, picnic, sail, umbrella, says, cano, ware, klas, skirt, flat, stairs, porch, curtain, pil, xz, cars, lamp, hedge, wall, slots, arches, front, dormf, gard, cross, wins, dr } from './c6_parts.js';
import { flats } from './md3_parts.js';
export const CFG = OFF('Seaboard'), ROWS = [];
const BK = 0x74453a, DKB = 0x4d302a, VI = 0x67666e, CR = 0xe7e2d4, RB = 0x9a4f3b, CC = [0xe9e2cf, M.stone];
// seven floors: dark shop floor, brick with gray-violet and cream strips, metal balconies
const apt = (f, a, fr) => [flats({ f, lo: 1, blank: 1, lc: [DKB, M.brick], b: 3.7, alt: [[VI, M.lap], [CR, 0]], ae: 3, ao: 1, bl: [6, a], sc: 0x3b3e42, ri: 0xb4b8bb, cap: CR, w: { w: 1.7, h: 1.7 } }), only(14, shopf(3.1, { h: 3.1, k: fr, f: 0x1d1f22 })), band(3.35, .3, 0x2b2a2c, .22)];
// brick campus halls: cream belt, sash windows, cornice
const hall = (at, h, n, o = {}, D) => bld(at, h, RB, { m: M.brick, r: { c: SL, rise: 3.2, hip: 1, m: M.shingle, over: .6, wc: RB, ...o.r }, all: [skirt(0x84463a), only(4, flat(h / n, n, { st: 3.6, w: 1.15, h: 1.75, f: CC[0] })), band(h / n - .1, .3, CC[0], .1), band(-.35, .45, W, .3), ...(o.all || [])] }, D);
export const SPOTS = [
  bld([-7, 60], 23.7, BK, { m: M.brick, rc: 0xeef0ee, par: .7, pc: CR, hvac: 9, all: apt(7, 3, 'market') }, [[side(34.5, 61.4, 103.7, .03), cano(.3, .5, 3.5, 1.6, 0x2b2e33), says('RETAIL', .7, 3.7, 3.4, .55, { fg: '#e9e4d6' })]]),
  bld([80, 63], 21.6, BK, { m: M.brick, rc: 0xeef0ee, par: .7, pc: CR, hvac: 9, all: apt(6, 2, 'food') }, [[side(49, 61.4, 108.2, -3.1), cano(.46, .6, 3.7, 1.6, 0x2b2e33)], [side(111.9, 63.9, 108.2, .04), cano(.44, .56, 3.7, 1.8, 0x2b2e33)]]),
  bld([-22, 80], 14, 0xc9c6bd, { m: M.concrete, par: 1, hvac: 0, all: [park(3.1)] }),
  bld([45, 105], 3.6, 0x2f3236, { m: M.seam, rc: 0x3a3d42, par: .2, hvac: 0, all: [only(3, shopf(2, { a: .12, b: .88, h: 2.7, k: 'cafe' })), band(-.5, .7, 0x4a4d52, .5)] }),
  // brick office with green metal corners on white posts
  bld([170, -190], 13.4, RB, { m: M.brick, rc: 0xd9d8d2, par: .5, pc: CC[0], hvac: 4, all: [flats({ f: 3, b: 3.8, w: { w: 1.9, h: 1.9, f: 0x3d5a50 }, bl: [5, 0], sc: CC[0], ri: 0x3a3d42, bk: 0x3b4a44 }), band(3.9, .35, CC[0], .12), band(8.2, .35, CC[0], .12), only(4, band(-.6, .9, 0x4d6b5d, .6)), only(18, shopf(2.6, { a: .3, b: .7, h: 2.9, k: 'lobby', f: 0x3d5a50 }))] }, [[side(159.5, -188.9, 32.1, -3.09), cano(.86, .99, 8.4, 2.6, 0x4d6b5d, { n: 2, pc: W })], [side(174.6, -172.1, 6.1, 1.62), cano(0, 1, 3.5, 3.2, 0x4d6b5d, { n: 2, pc: W, t: .5 })], [side(161.5, -172.8, 5.8, 1.62), cano(0, 1, 3.5, 3.2, 0x4d6b5d, { n: 2, pc: W, t: .5 })], [side(205.4, -204.6, 18.8, .06), cano(.02, .24, 8.4, 2.6, 0x4d6b5d, { n: 2, pc: W })]]),
  hall([172, -61], 11.4, 3, { all: [only(10.9, front(.06, .94, 2.1, W, { z: .5, c: SL }), 11.4)] }, [[side(158.8, -61.5, 10.2, -3.11), porch(.5, 1.6)]]),
  bld([98, -44], 5.2, RB, { m: M.brick, par: .5, pc: 0x7b3f33, hvac: 2, all: [band(-1.1, .5, 0x7b3f33, .1), only(18, wins(5, .06, .94, { w: 1.6, h: 1.4 })), only(18, dr(.5, 0x2b2e33))] }, [[side(116.5, -43, 20.3, .05), glassy(.38, .62, 3, { door: [1], k: 'lobby' })]]),
  // Hermann student center: tall gym end with a white doorway, low entry wing
  hall([184, 39], 7.6, 2, { r: { rise: 4.2, hip: 0 } }, [[side(150.8, 33.6, 19.7, -3.11), front(.02, .98, 4.6, RB, { z: .5, d: 5, c: SL, m: M.brick }), glassy(.4, .6, 2, { door: [0, 1], k: 'lobby', f: W, h: 2.9 }), band(-.3, .5, W, .5)], [side(216.9, 38, 32.8, .04), porch(.5, 1.8)]]),
  hall([232, 36], 7, 2, {}, [[side(237.8, 36.6, 28, .02), porch(.5, 1.6)]]),
  // Halifax Community Center: gray gym, low glass front to the lot
  bld([105, -410], 6.2, 0x8f8b86, { m: M.block, rc: 0xe9eae8, par: .5, pc: 0xd9dad6, hvac: 5, all: [band(-.7, .9, 0xc7c9c6, .15), band(.9, .25, 0x6f6b67, .06)] }, [[side(108.3, -391.4, 45.6, 1.61), shopf(2.4, { a: .3, b: .94, h: 3.2, k: 'lobby' }), cano(.44, .62, 3.5, 3, 0xe9eae8, { n: 3 }), says('HALIFAX COMMUNITY CENTER', .16, 4.4, 9, .7, { fg: '#f4f1e8' })], [side(131.8, -405.2, 29.6, .04), klas(1, { y: 1.4, h: 1.7, st: 5 })]]),
  // nursery school: long shingle roof, little dormers, brick arch at the door
  bld([116, -456], 3.4, 0x8a4a40, { m: M.brick, r: { c: 0x74767a, rise: 4.2, hip: 1, m: M.shingle, over: .7, wc: W }, all: [only(9, flat(3.4, 1, { st: 3.4, w: 1.6, h: 1.6, y: .8 })), band(-.2, .3, W, .5)] }, [[side(130.4, -454.9, 36.2, .06), (k, q) => { const u = q.X(.86); k.box(u - 3.6, u + 3.6, q.base - .6, q.top + .4, 0, 3, 0x8a4a40, M.brick); k.quad(u - 2, u + 2, q.base, q.base + 2, 3.03, 0x23262a); k.arch(u, q.base + .1, 4, 3.6, { z: 3, f: CC[0] }); k.gable(u, q.top + .4, 7.8, 6, 2.4, 3.2, 0x74767a, W, { over: .35 }); for (const f of [.2, .5]) k.gable(q.X(f), q.top + 1.1, 2.4, 3, .8, -1.2, 0x74767a, W, { over: .1 }); }, cano(.02, .7, -.35, 1.6, 0xe9e4d6, { n: 8 })]]),
  // Oak Chase Lane: three joined brick and yellow walk-ups with white balconies
  gard([345, -316], 3, 0xe6d59a, 0x63676b, { hip: 1, up: 2.95, f: RB }),
  // two brick church-school wings under the railroad at West Whitaker Mill
  bld([-325, -602], 5, 0x8b5142, { m: M.brick, rc: 0xf0f1ee, par: .4, hvac: 3, all: [klas(1, { y: .9, h: 2.2, st: 4 }), band(-.3, .5, 0xe4dfd2, .12)] }),
  bld([-316, -631], 5.2, 0x8b5142, { m: M.brick, r: { c: 0x4f5552, rise: 2.6, m: M.shingle, over: .7, wc: 0x5a4a42 }, all: [klas(1, { y: .8, h: 2.8, st: 5, w: 1.4 })] }),
];
export const EXTRAS = [...[[41, 48], [44.5, 51], [40.6, 55], [44, 58], [41, 62], [44.6, 65]].map(([x, z], i) => picnic(x, z, i * .5)), sail(42, 74, .4), sail(43, 81, 1.6, 0xb9b0a0), umbrella(41, 90, 0x2f6b5e), umbrella(44.5, 94, 0xe8e2d0), umbrella(41, 98, 0x2f6b5e), ...[44, 70, 96].map((z) => lamp(38.4, z, 0, { h: 4.6, n: 1 }))];
