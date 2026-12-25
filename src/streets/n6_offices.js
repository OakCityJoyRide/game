// Office parks of the seventies to nineties: Atrium Drive with its tan stone office, brick clinics and open deck, the white slotted buildings and brown Cumberland building on National Drive, decks by Nancy Ann Drive and Lassiter Mill Road, the round-cornered office off Wade Avenue, and state sheds along Gold Star Drive.
import { M, W, K, bld, side, band, only, skirt, OFF, low, wins, glassy, says, dr, cano, awn, ribs, strips, levels, foot2, flat, roll, joints, board, retain, crate, dormf, pan, curtain, flats, DK, WH, WR, RB, SH } from './n6_parts.js';
export const CFG = OFF('Atrium and National Drive (n6)');
const PC = 0xd6d2c7, T = 0xb9a588;
const slot = (at, D) => bld(at, 8.2, 0xe4e1d8, { m: M.concrete, rc: WR, par: .1, hvac: 6, all: [strips(4.6, 2, { y: .2, dn: .9, fh: 3.7 }), (k, q) => k.box(q.X(0) - .9, q.X(1) + .9, q.top - .3, q.top + .35, -.5, .9, 0xf2f0ea)] }, D);
const shedm = (at, h, c, rc) => bld(at, h, c, { m: M.corrugated, r: { c: rc, rise: 1.5, hip: 0, m: M.seam, over: .3, wc: c }, all: [skirt(0x8f8b82, M.block, .8), only(20, roll(4, .06, .94, { w: 1.9, h: 3.4 })), only(9, wins(2, .1, .4, { w: 1.2, h: 1 }), 20)] });
export const SPOTS = [
  bld([-6065, -2776], 6.4, PC, { m: M.concrete, rc: 0xcfcdc6, par: 0, hvac: 0, all: [levels({ c: PC, fh: 3.1, bay: 9 })] }),
  bld([-6156, -2741], 15.6, T, { m: M.stone, rc: WR, par: .8, hvac: 5, all: [foot2(0x9a8668, M.stone, 1.2), only(5, flat(3.9, 4, { st: 3, w: 1.7, h: 1.8, y: 1, f: DK, sill: 0xd8cbb0 })), band(3.5, .4, 0xd8cbb0, .16), band(-.4, 1.2, 0xd8cbb0, .35)] }, [[side(-6144, -2741, 10, .03), (k, q) => { k.box(-3.2, 3.2, low(q) - .5, q.base + 11.6, 0, 1.2, 0xd8cbb0, M.stone); k.quad(-2.1, 2.1, q.base, q.base + 10.6, 1.22, DK); k.glass(-2, 2, q.base + .1, q.base + 10.5, 1.24, 'lobby', q.base); for (const v of [3, 6.6]) k.box(-2.1, 2.1, q.base + v, q.base + v + .3, 1.2, 1.36, 0xd8cbb0); }, cano(.1, .9, 3.2, 4.4, 0xd8cbb0, { n: 2, t: .7, pc: 0xd8cbb0 })]]),
  bld([-6072, -2657], 7.8, 0xe2dac6, { m: M.concrete, rc: WR, par: .6, hvac: 5, all: [skirt(0x8a5a48), only(6, ribs({ fh: 3.7, h: 1.7, st: 1.6, sill: 0xcfc4a8 })), band(-.3, .5, 0xcfc4a8, .2)] }, [[side(-6103, -2657, 36, -3.11), cano(.42, .58, 3, 3, 0xcfc4a8, { n: 2 }), glassy(.44, .56, 3, { door: [1], h: 2.7, k: 'lobby' })]]),
  bld([-6085, -2595], 7.4, 0xa8543c, { m: M.brick, rc: WR, par: .6, hvac: 4, all: [skirt(0x8f4733), only(6, ribs({ fh: 3.7, h: 1.5, st: 1.8, a: .08, b: .92, sill: 0xd8cbb0 })), band(-.3, .5, 0xd8cbb0, .16)] }, [[side(-6095, -2603, 11, 2.22), glassy(.2, .8, 4, { door: [1], h: 5.6, k: 'lobby' }), cano(.14, .86, 3, 2.4, 0xd8cbb0, { n: 2 })]]),
  bld([-6174, -2662], 9, 0xa2604a, { m: M.brick, rc: WR, par: .7, hvac: 6, all: [skirt(0x84503c), only(9, ribs({ fh: 3.9, h: 1.6, st: 2, a: .06, b: .94, sill: 0xe2dac6 })), band(-1, 1.5, 0xe2dac6, .2, M.stucco)] }, [[side(-6156, -2659, 21, .17), cano(.22, .78, 3.3, 5, 0xe2dac6, { n: 4, t: .8, pc: 0xa2604a, pm: M.brick }), glassy(.34, .66, 4, { door: [1, 2], h: 2.8, k: 'lobby' })]]),
  bld([-5334, -2726], 6.2, 0xc9c0a8, { m: M.concrete, rc: 0xc9c5b8, par: 0, hvac: 0, all: [levels({ c: 0xc9c0a8, fh: 3.1, bay: 8 })] }),
  bld([-2270, -5028], 8.6, 0xa9745a, { m: M.brick, rc: WR, par: .2, hvac: 6, all: [joints(4.6, 0x8a5c46), only(9, (k, q) => { const n = Math.max(1, Math.round(q.L / 16)); for (let i = 0; i < n; i++) { const u = q.X((i + .5) / n); k.quad(u - .8, u + .8, q.g(u) + .3, q.top, .05, DK); for (const y of [q.base + 1, q.base + 4.8]) k.glass(u - .7, u + .7, y, y + 2, .07, 'win', y - 1); k.quad(u - .8, u + .8, q.base + 3.3, q.base + 4.5, .07, 0xe4e1d8); } })] }, [[side(-2289, -5006, 22, 2.88), curtain(3.8, { b: 3.6, st: 2.2, f: 0xe4e1d8, sp: DK }), (k, q) => k.box(q.X(0), q.X(1), q.top - 1, q.top + .3, 0, 2, 0xf2f0ea)], [side(-2297, -5038, 22, 2.88), says('CUMBERLAND', .2, 1.7, 3.6, .5, { fg: '#e4e1d8' })]]),
  slot([-2298, -4956]), slot([-2335, -5067]),
  bld([-41, -5478], 9, 0xdcd9d0, { m: M.concrete, rc: 0xcfcdc6, par: 0, hvac: 0, all: [levels({ c: 0xdcd9d0, fh: 3.1, bay: 13 }), only(30, (k, q) => k.box(q.X(.93), q.X(1), low(q) - 1, q.top + 2.4, 0, .5, 0xa2604a, M.brick), 45)] }),
  // brick ranch houses kept behind their fence
  ...[[5, -5492], [18, -5456]].map((p) => bld(p, 3, 0x8f5a45, { m: M.brick, r: { c: 0x59605c, rise: 1.7, hip: 1, m: SH, over: .7, wc: W }, all: [skirt(0x7a4a38), only(4, flat(3, 1, { st: 3.4, w: 1.3, h: 1.2, sh: 0x2f3b34 }))] })),
  // round-cornered white and glass office among curved parking rows
  bld([-6304, -1464], 15.4, 0xdedcd3, { m: M.concrete, rc: WR, par: 1, hvac: 9, all: [ribs({ fh: 3.8, h: 1.9, dn: 1.1, st: 1.7, a: 0, b: 1, min: 1.5 }), band(-.2, .5, 0xf2f0ea, .2)] }),
  // state yard and offices on the hill
  shedm([-6458, -2245], 5.4, 0xc9c3b2, 0xd0cdc2), shedm([-6360, -2187], 4.8, 0xd9d5c8, 0xeeeee9), shedm([-6741, -2464], 5, 0xcfc8b4, 0xf1f1ed),
  bld([-6652, -2576], 6, 0x9c5f48, { m: M.brick, rc: WR, par: .5, hvac: 6, all: [skirt(0x84503c), only(14, ribs({ h: 1.5, st: 2, a: .05, b: .95, dn: 1.4 })), band(-.4, .7, 0xe2dac6, .16)] }),
  bld([-6497, -2491], 6, 0xb0705a, { m: M.brick, rc: WR, par: .4, hvac: 2, all: [skirt(0x84503c), only(14, roll(3, .08, .92, { w: 2, h: 3.6 }))] }),
  // brick service sheds on Westchase Boulevard
  bld([-5930, -1341], 5.6, 0x9a5b46, { m: M.brick, rc: WR, par: .5, hvac: 4, all: [skirt(0x84503c), band(-.4, .5, 0xe2dac6, .14), only(40, roll(5, .05, .8, { w: 1.8, h: 3.2 })), only(20, wins(4, .1, .9, { w: 1.6, h: 1.1, f: DK }), 40)] }, [[side(-5931, -1312, 27, 1.55), says('FACILITIES SERVICE CENTER', .5, -1.1, 9, .7, { fg: '#f4f1e8' }), dr(.5, DK)]]),
  bld([-5848, -1321], 4, 0x9a5b46, { m: M.brick, rc: 0xdedcd2, par: .3, hvac: 1, all: [skirt(0x84503c), only(20, roll(7, .04, .96, { w: 1.9, h: 2.9 }))] }),
];
export const NOPARK = [];
export const CLEAR = [[-6132, -2742, 8], [-6128, -2757, 7], [-6112, -2600, 6], [-2305, -5030, 7], [-2315, -4975, 7], [-2300, -4980, 7], [-2318, -5050, 7], [-2300, -5062, 6]];
export const ROWS = [];
export const EXTRAS = [board(-2314, -5027, 2.88, 'CUMBERLAND', 3.2, 1.3, '#23382f', '#f4f1e8'), ...[[-6432, -2214], [-6426, -2210], [-6420, -2206], [-6414, -2202]].map(([x, z], i) => crate(x, z, .62, 6, 2.4, 2.6, [0xb5493c, 0xd9d6cc, 0xa8583f, 0x8a9098][i]))];
