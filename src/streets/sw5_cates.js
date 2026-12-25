// Cates Avenue: the ballpark's street wall and light towers; the two Dix campus halls on Palmer Drive; shops, yards and the gas station on Lake Wheeler Road; the laundry supplier and warehouses round Maywood Avenue.
import { M, W, K, bld, roll, dr, glassy, says, cano, awn, fascia } from './capital_parts.js';
import { xz, wall } from './wfs_parts.js'; import { dots } from './sw2_parts.js'; import { rows, SH, SM, S, PI, grid, band, face, shed, plain, home, slab } from './sw5_parts.js';
export const CFG = { name: 'Cates Avenue', ax: [1, 0], sides: ['N', 'S'], x0: -2900, x1: -2500, cov: 11, q: [560, 900] };
const TAN = 0xcbb68c;
const tower = (x, z, a, h) => xz(x, z, a, (k, y) => { k.cyl(0, y - 1, 0, .26, .14, h, 0x9aa1a5, 8); for (let i = 0; i < 3; i++) { k.box(-1.9, 1.9, y + h - 1.2 - i * .9, y + h - 1.1 - i * .9, -.08, .08, 0x7d8488); for (let j = -2; j <= 2; j++) k.box(j * .8 - .26, j * .8 + .26, y + h - 1.1 - i * .9, y + h - .6 - i * .9, 0, .3, 0xe4e7e6); } }, .5);
export const SPOTS = [
  bld([-2750, 813], 4.4, 0x99533c, { par: .3, hvac: 0, rc: 0xb9b6ac, pc: 0xcfc8b8, all: [(k, q) => { const n = Math.max(1, Math.round(q.L / 5)); for (let i = 0; i <= n; i++) { const u = q.X(i / n); k.box(u - .35, u + .35, q.g(u) - .4, q.top + .5, 0, .16, 0xcfc8b8, M.concrete); } }, band(3.2, 3.5, 0xcfc8b8, .1), face(-2.72 + S, 20, (k, q) => { const u = q.X(.5); k.box(u - 3, u + 3, q.g(u) - .1, q.g(u) + 2.7, .02, .1, 0x3a2f2a); for (let i = -7; i <= 7; i++) k.box(u + i * .4 - .03, u + i * .4 + .03, q.g(u), q.g(u) + 2.6, .1, .15, 0x1f2224); })] }),
  plain([-2577, 987], 3.6, 0x99533c, { ys: [[1.1, 1.3]], rc: 0xf0f0ec, hvac: 0 }),
  // Dix campus
  bld([-947, 2377], 6, 0xe9e4d2, { m: M.stucco, hvac: 0, r: { hip: 0, c: 0xa9c9b2, rise: 2.2, over: .6, m: SM, wc: 0xe9e4d2 }, all: [grid(2, 3.6, { w: 1.2, wh: 1.6, h: 6 })] }, { F: [dr(.5, 0x4a5560)] }),
  bld([-1011, 2438], 9.6, 0xa8543a, { rc: 0xb4b2aa, pc: 0xd9d2c0, par: .6, hvac: 1, all: [grid(3, 3.7, { w: 1.1, wh: 1.7, h: 9.6 }), band(-8, .5, 0xcfc6b0, .1, M.concrete), band(9.2, 9.7, 0xd9d2c0, .2)] }, { F: [dr(.5, 0x3a4248), says('TAYLOR HALL', .5, 3, 3.6, .45, { bg: '#d9d2c0', fg: '#3a3430' })] }),
  // Lake Wheeler Road
  shed([-1495, 2941], 5.4, 0x9aa9b2, { t: -2.26 + S, rise: 1.2, st: 9, rc: 0xb9c2c6 }), shed([-1977, 3325], 5, 0xe2e4e0, { t: -.69 - S, rise: 1.3, st: 8 }),
  bld([-1886, 3318], 4.6, TAN, { a: .65 + PI, m: M.block, rc: 0xf2f2ee, pc: 0xc9342c, hvac: 1, all: [band(-8, 1, 0x9a5a44, .1, M.brick), band(3.8, 4.4, 0xc23a2c, .15), face(.65 + PI, 7, glassy(.12, .88, 5, { h: 2.8 })), face(.65 + S, 12, glassy(.05, .5, 6, { h: 2.6 }))],
    extra(k, e) { k.at(-1928, 3284, .65 + S); const y = e.W.terrain(-1928, 3284) + .1; k.box(-9, 9, y + 4.6, y + 5.6, -4.5, 4.5, 0xf2f2ee); for (const s of [-1, 1]) { k.box(-9.05, 9.05, y + 4.85, y + 5.25, Math.min(s * 4.5, s * 4.56), Math.max(s * 4.5, s * 4.56), 0xc9342c); k.sign(5.5, y + 5.1, 3.4, .75, { t: 'EXXON', fg: '#c9342c', bg: '#f2f2ee', font: 'sans', z: 4.6 }); } for (const u of [-5.5, 0, 5.5]) { k.box(u - .2, u + .2, y - 1.5, y + 4.6, -.2, .2, 0xe4e4de); k.box(u - .5, u + .5, y, y + 1.7, 1, 1.6, 0xd9dcda); k.box(u - .5, u + .5, y + 1.2, y + 1.6, .97, 1.63, 0xc9342c); } } }),
  // Maywood Avenue
  bld([-1346, 3177], 4.4, 0xcdb890, { m: M.brick, rc: 0xe2dfd4, pc: 0xbfa97f, par: .5, hvac: 1, all: [face(S, 10, rows([[1.2, 1.3]], 6, { w: 2, f: W })), face(S, 20, says('CONSOLIDATED LAUNDRY EQUIPMENT', .5, -1, 9, .6, { bg: '#cdb890', fg: '#2f3a5c' })), face(PI, 10, roll(2, .1, .7, { c: 0xe2e0d6, h: 3.2 }))] }),
  bld([-1411, 3182], 3.9, 0xd2bf98, { m: M.block, rc: 0xb9b6ac, pc: 0xd2bf98, par: .4, hvac: 0, all: [face(S, 8, glassy(.1, .7, 6, { h: 2.4, y: .7 }), cano(0, .92, 2.75, 2, 0x5a4a3c, { t: .3 })), face(0, 8, glassy(.1, .5, 3, { h: 2.4, y: .7 }), cano(0, .8, 2.75, 1.5, 0x5a4a3c, { t: .3 }))] }, { F: [dr(.86, 0x3a4248)] }),
  shed([-1327, 3108], 6, 0xe6e7e2, { t: S, rc: 0xe2eae0 }), shed([-1210, 3109], 6, 0xeceeeb, { t: PI, rise: 1.5 }), shed([-1260, 3154], 5.6, 0xb4b8b6, { t: S, rc: 0x4a4e52 }), shed([-1424, 3092], 4.8, 0xd3d6d3, { t: .13, rc: 0xe6e8e6 }),
  home([-1460, 3092], 6, 0x9a5c46, 0x7a7066), home([-931, 3146], 3.4, 0xb4b6b0, 0x6a6e72, { gab: 1, m: M.lap, rise: 1.6 }),
  plain([-1595, 3211], 3.6, 0xcfc0a0, { m: M.block, st: 5, F: [dr(.7, 0x3a4248), says('CAUDLE SAND AND ROCK', .4, 3.05, 4.4, .5, { bg: '#e9e6dc', fg: '#2f3a34' })] }),
];
export const CLEAR = [...dots([[-2822, 706], [-2792, 726]], 9, 6), [-1928, 3284, 12], [-1905, 3297, 8], [-1346, 3208, 7], [-1410, 3196, 6]];
export const NOPARK = [];
export const ROWS = [];
export const EXTRAS = [tower(-2722, 838, -2.7, 19), tower(-2772, 822, -2.7, 19)];
