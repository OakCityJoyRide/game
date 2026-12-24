// Beryl Road's yards behind chain link (long white-roofed shops, tan metal sheds, brown brick office), the equipment yard and green-roofed sheds at Chapel Hill and Mount Vernon roads, and the two long brick workshops by the Powell Drive crossing.
import { M, W, K, bld, roll, dr, glassy, says, truck, parked } from './capital_parts.js';
import { xz, hedge } from './wfs_parts.js'; import { dots } from './sw2_parts.js'; import { rows, SH, SM, S, PI, grid, band, face, shed, plain, home, slab, DK } from './sw5_parts.js'; import { mesh } from './sw4_parts.js';
export const CFG = { name: 'Beryl Road', ax: [1, 0], sides: ['N', 'S'], x0: -6600, x1: -4700, cov: 11, q: [-560, 20] };
const N = -.52 - S, SS = N + PI, TAN = 0xcdbfa2, GM = 0xb4b8b6, BB = 0x6e4a3c, BL = 0x1f5fae;
// rental machines: tracks, body, cab glass, folded arm
const digger = (c, h) => (k, y) => { for (const z of [-.75, .75]) k.box(-1.3, 1.3, y, y + .6, z - .2, z + .2, K); k.box(-1.2, 1.1, y + .6, y + 1.5, -.85, .85, c); k.box(-.3, .9, y + 1.5, y + 2.6, -.6, .5, 0x2f3a44); k.box(-.35, .95, y + 2.6, y + 2.7, -.65, .55, c); k.bar([1, y + 1.3, 0], [2.2, y + h, 0], .14, c); k.bar([2.2, y + h, 0], [3.3, y + h * .45, 0], .11, c); k.box(3, 3.6, y + h * .45 - .6, y + h * .45, -.35, .35, 0x5a5e60); };
const lift = (c) => (k, y) => { k.box(-1.6, 1.6, y + .35, y + 1.2, -.95, .95, c); for (const u of [-1.2, 1.2]) for (const z of [-.95, .95]) k.cyl(u, y, z, .42, .42, .75, K, 8); k.bar([-1.4, y + 1.4, 0], [3.6, y + 4.6, 0], .17, c); k.box(3.3, 4.7, y + 4, y + 5.1, -.7, .7, 0x4a5054); };
export const SPOTS = [
  // Beryl Road west: long shop on the road with brick office front, tall tan shed at its end, yard sheds behind
  bld([-6372, -155], 5, BB, { hvac: 1, par: .5, pc: 0xe9eae6, rc: 0xf2f2ee, all: [face(N, 20, rows([[1.1, 1.5]], 4.4, { w: 2, f: W }), roll(3, .62, .98, { c: 0xd9dcda, h: 3.6 })), face(SS, 20, roll(9, .03, .97, { c: 0xd9dcda, h: 3.6 })), band(4.2, 5.4, 0xdfe1dd, .2, M.corrugated)] }),
  shed([-6302, -211], 8.6, 0xcfc0a0, { t: N, st: 14, base: 0xb5a486, rc: 0xb9b6ac }), shed([-6295, -160], 5, 0x8f9698, { t: SS, st: 9, rc: 0x55595c }),
  bld([-6193, -183], 6.4, 0xb9a88c, { hvac: 1, rc: 0xf4f4f0, pc: 0xe4e2d8, all: [rows([[1, 1.7]], 5, { w: 2.2, f: DK, bar: 0 }), band(5.4, 6.8, 0xdcd6c6, .12)] }),
  shed([-6282, -114], 6.4, GM, { t: SS, rise: 1.6 }), shed([-6469, -35], 6.2, GM, { t: .92 - S, rise: 1.8, rc: 0xc3c8c6 }), shed([-6422, -48], 5.2, 0xc9ccc4, { t: -2.1 + PI + S, rc: 0xe4e8e8 }), shed([-6372, -64], 5.2, TAN, { t: 1.04 - S, rc: 0xe4e8e8 }), shed([-6545, -52], 5.6, 0x5f666a, { t: N, st: 8, rc: 0x4a4e52, rise: 1.4 }),
  bld([-6039, -328], 6.8, 0xc3b698, { m: M.block, rc: 0xe6e2d4, pc: 0xd9d2be, hvac: 1, all: [rows([[1.1, 1.6]], 6, { w: 2.6, f: DK, bar: 0, max: 40 }), face(SS + S, 25, roll(4, .1, .9, { c: 0xd9dcda, h: 3.8 }))] }), shed([-6019, -247], 6, 0xc9bfa6, { t: 1.1 - S, rc: 0xd3cbb6 }),
  // white metal shop off Pylon Drive
  shed([-5613, -409], 6.6, 0xe4e7e6, { t: S, st: 9, rc: 0xf4f5f3, dc: BL, all: [face(0, 20, glassy(.08, .2, 3, { f: BL }), rows([[1.1, 1.2]], 7, { w: 1.5, f: BL }))] }),
  // arboretum shade house: dark lath on posts
  bld([-5301, -440], 2.8, 0x4a4a42, { m: M.batten, par: .1, hvac: 0, rc: 0x3c4038, all: [(k, q) => { for (let i = 0; i <= Math.round(q.L / 3); i++) { const u = q.X(i / Math.round(q.L / 3)); k.box(u - .09, u + .09, q.g(u) - .3, q.top + .2, 0, .14, 0x8a7a62); } }] }),
  // under the Beltline: university extension building, warehouse and workshops among the trees, ballet school
  plain([-5117, -489], 7, 0x8c4f3c, { ys: [[1, 1.8], [4.4, 1.7]], rc: 0xa99f92 }),
  bld([-4927, -454], 6.4, 0xb8a78c, { m: M.block, rc: 0xf0f0ea, hvac: 1, all: [rows([[1.2, 1.5]], 6, { w: 2, f: 0x4a4e52, bar: 0, min: 10 }), face(PI, 12, band(3.6, 6.4, 0x7a4a3a, .1, M.corrugated)), face(-S, 14, roll(3, .1, .9, { c: 0xd9dcda, h: 3.4 }))] }),
  bld([-4771, -448], 4.2, 0xa89c88, { m: M.lap, hvac: 0, r: { hip: 0, c: 0x55565a, rise: 2.2, over: .6, m: SH, wc: 0xb8ac98 }, all: [rows([[1, 1.6]], 4, { w: 1.6 })] }, { F: [says('RALEIGH SCHOOL OF BALLET', .5, 3.3, 6, .6, { bg: '#e9e6dc', fg: '#2f3a44' }), dr(.2, 0x4a5a6a)] }),
  // Chapel Hill Road: rental yard under blue eaves, white two-story offices, metal shop
  bld([-7230, 47], 4.6, 0xdfe2e0, { a: 1.27, hvac: 0, r: { hip: 0, c: 0xb9bebc, rise: 2, over: .8, m: SM, wc: 0xdfe2e0 }, all: [(k, q) => k.box(q.X(0) - .5, q.X(1) + .5, q.top - .15, q.top + .2, .2, .95, BL), face(1.27, 20, glassy(.38, .86, 7, { h: 3, k: 'lobby', f: 0x2f3a44 }), says('UNITED RENTALS', .2, 2.2, 3.2, .9, { bg: '#1f4f94', fg: '#fff' })), face(-1.27 + PI / 2 - S, 24, roll(4, .1, .9, { c: 0xd9dcda, h: 3.4 }))] }),
  plain([-7317, 56], 7, 0xeceeea, { m: M.stucco, ys: [[1, 1.7], [4.4, 1.6]], w: 2.6, st: 4.4, rc: 0xf6f6f2, cc: 0xf4f4f0 }), shed([-7233, -12], 5, 0xb2b7b6, { t: 2.85 - S, rise: 1.2 }),
  bld([-7199, -71], 4.6, 0xcabf9f, { m: M.block, hvac: 0, r: { hip: 0, c: 0x9cc4b4, rise: 2, over: .7, m: SM, wc: 0xd9d2b8 }, all: [rows([[1.6, 1.2]], 6, { w: 2, f: 0x4a6a5c, bar: 0 }), face(-2.34 - S, 30, roll(4, .1, .9, { c: 0xe4e6e0, h: 3 }))] }),
  bld([-7140, -33], 3.8, 0x9a5c46, { hvac: 0, r: { hip: 0, c: 0x8b9290, rise: 1.6, over: .8, m: SM, wc: 0x9a5c46 }, all: [rows([[1, 1.6]], 4.4, { w: 1.8, f: W })] }),
  // Powell Drive: two long brick workshops, a door and a truck bay to each tenant; metal shed on the tracks; gabled hall
  ...[[-6804, 62], [-6775, 98]].map((p) => bld(p, 4.4, 0x9a4f3c, { rc: 0xb9bab6, pc: 0xd6d0c2, hvac: 1, all: [face(1.05, 40, roll(11, .02, .98, { c: 0xe2e0d6, w: 1.6, h: 3 }), rows([[1.1, 1.3]], 11, { w: 1.4, f: DK, bar: 0 })), face(-2.09, 40, rows([[2.8, .9]], 9, { w: 1.6, f: DK, bar: 0 })), band(3.7, 4.7, 0x8a4436, .12, M.brick)] })),
  shed([-6820, 0], 3.8, 0xdcdfdd, { t: -2.09, st: 9, rc: 0xe9ebe9 }),
  bld([-6642, 203], 5.2, 0xb9987a, { hvac: 0, r: { hip: 0, c: 0x6a6e72, rise: 3.6, over: .5, m: SH, wc: 0xd9cdb8 }, all: [rows([[1.2, 2.2]], 3.6, { w: 1.1 })] }, { F: [dr(.5, 0x7a3a30)] }),
  home([-6677, 239], 5.4, 0xa99a86, 0x6a6e72, { gab: 1, m: M.lap }), plain([-6547, 354], 4.4, 0x9a5a44, { ys: [[.8, 1.9]], w: 2.4, cc: 0xc9724a }),
];
export const CLEAR = [...dots([[-7215, 82], [-7170, 66]], 8, 8), [-7197, 84, 9], [-7186, 81, 8], ...dots([[-6420, -168], [-6345, -212]], 13, 6)];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [
  // chain link along the yards, trucks at the docks
  ...mesh([[-6428, -174.5], [-6388, -197.5], [-6340, -225], [-6290, -253]], 2, 0x8f9a98),
  ...parked([[-6352, -196, -.52], [-6402, -167, -.52]], truck(0xe9e9e4, { L: 7 })), ...parked([[-6331, -208, -.52]], truck(0xe8c22c, { L: 6 })),
  // rental yard: sign, machines lined up behind a low chain fence
  xz(-7197, 82, -.3, slab('UNITED RENTALS', 0x1f4f94, '#fff', 4, 1.7, 2.2), 2),
  ...[[-7192, 58, 0xe8722c], [-7183, 54, 0xd9dcda], [-7174, 50, 0xc23a2c], [-7166, 46, 0xe8722c]].map(([x, z, c], i) => xz(x, z, -.4 + i * .1, i & 1 ? lift(c) : digger(c, 3.6), 2.4)),
  ...hedge([[-6741, 72], [-6729, 92]], 1.5),
];
