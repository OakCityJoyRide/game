// Oberlin Road above Wade Avenue: the low brick office on its corner lawn, brick town houses with steep slate gables and white garage doors behind evergreens, the animal hospital, the white office on the hill, the new flats behind, and stone piers with iron fence toward the north end.
import { M, W, K, bld, pan, fascia, glassy, rw, dr, mono } from './capital_parts.js';
import { xz, side, hedge, wall, rails, cone, cars, strip } from './wfs_parts.js'; import { apt } from './hbw_parts.js'; import { towns, garage, porchy, pier, gables } from './gw2_parts.js';
export const CFG = { name: 'Oberlin Road', ax: [-.4, -.92], sides: ['E', 'W'], x0: 1800, x1: 2150, cov: 11, q: [-1e5, 1e5] };
const PK = 0xb07a62, TB = 0x9c5c48, TB2 = 0x8c5444, SL = 0x4c545c, STN = 0xb8a688;
const town = (at, c, w) => towns(at, 6.2, c, { rc: SL, w, rise: 3.8, st: 10 });
const gar = (S) => S.map(([x, z, L, a]) => [side(x, z, L, a), garage(Math.max(1, Math.round(L / 6.5)))]);
const flat = (at, h, fl, c, c2, o = {}) => apt(at, h, c, { m: M.brick, p: 'wwbw', bay: 4, hvac: 1, rc: 0xeeede9, par: .7, f: { fl, ww: 1.8, wh: 1.7, f: 0x33383c, sc: 0xb9b4a8, rc: K, rs: .6 }, pre: [(k, q) => { pan(0, 1, h * .74, null, c2, { d: .05, m: M.lap, up: .7 })(k, q); }], ...o });
export const SPOTS = [
  // corner office: one story, flat white roof, brick with grouped white windows and a deep pale edge
  bld([-1753, -1319], 3.6, PK, { a: 1.62, hvac: 1, par: .15, rc: 0xf1f0ec, wide: 40, all: [rw(5, { w: 2.3, h: 1.6, y: .85 }), fascia(.5, 0xeeeae0, { d: .5, w: .5 })] }, [[side(-1741.7, -1303.7, 17.2, 1.62), glassy(.4, .6, 3, { h: 2.4, door: 1, f: W })], [side(-1732.5, -1314.3, 22.3, .05), dr(.3, 0x3a2f2a)]]),
  town([-1835, -1256], TB, gar([[-1818.4, -1245.4, 20.3, 1.61], [-1841.6, -1246.1, 20.8, 1.61]])), town([-1836, -1215], TB2, gar([[-1836, -1222, 40, -1.53]])),
  town([-1885, -1263], TB2, gar([[-1893.4, -1269.7, 20.1, -3.11]])), town([-1923, -1259], TB, gar([[-1913.8, -1247.3, 20, .06], [-1913.3, -1270.4, 20.3, .03]])), town([-1886, -1196], TB, gar([[-1896.3, -1187.2, 17.8, -3.09], [-1895.4, -1208.8, 20, -3.11]])), town([-1925, -1202], TB2, gar([[-1914.8, -1207.7, 20.3, .08], [-1915.8, -1184.7, 20.1, .08]])),
  // two-story office with white walls, 2022
  bld([-1817, -1336], 6.4, 0xe9e6dd, { a: 0, m: M.stucco, hvac: 1, par: .5, rc: 0xf1f0ec, all: [rw(4, { w: 1.9, h: 1.7, y: .9, lvl: 1, f: 0x33383c }), rw(4, { w: 1.9, h: 1.7, y: 4.1, lvl: 1, f: 0x33383c })] }, { F: [glassy(.38, .62, 4, { h: 2.7, door: 2, f: 0x2b2e33 }), pan(.36, .64, 3, 3.4, 0x33383c, { d: 1.6 })] }),
  // animal hospital: red brick below, pale panels above
  bld([-1778, -1115], 8.7, 0x9a5a46, { a: -1.11, hvac: 1, par: .6, rc: 0xe6e5e0, all: [pan(0, 1, 5.2, null, 0xd8d2c4, { d: .06, m: M.stucco, up: .6 }), rw(5, { w: 2.5, h: 2, y: 1, lvl: 1, f: 0x33383c }), rw(5, { w: 2.5, h: 1.7, y: 5.8, lvl: 1, f: 0x33383c })] }, { F: [glassy(.36, .64, 5, { h: 3.2, door: 2, f: 0x2b2e33 }), pan(.34, .66, 3.5, 4, 0x33383c, { d: 2 })] }),
  // white hillside office, ribbon windows
  bld([-1644, -1197], 8.4, 0xe9e7e0, { a: 1.8, m: M.concrete, hvac: 1, par: .5, rc: 0xf0efeb, all: [(k, q) => { if (q.L < 5) return; for (const y of [1.1, 5]) { k.box(q.X(0) + .3, q.X(1) - .3, q.base + y, q.base + y + 1.8, 0, .05, 0x262c31); k.glass(q.X(0) + .4, q.X(1) - .4, q.base + y + .1, q.base + y + 1.7, .07, 'office', q.base); const n = Math.round(q.L / 1.8); for (let i = 1; i < n; i++) k.box(q.X(i / n) - .04, q.X(i / n) + .04, q.base + y, q.base + y + 1.8, .07, .12, 0x3b4045); } }] }),
  // white-roofed flats around their pool, and the long block by Lyon Street
  flat([-1892, -1350], 13, 4, 0xa67862, 0xd8d3c8), flat([-1917, -1434], 11.4, 3, 0x9d9488, 0xe4e0d6),
  ...[[-1843, -1515], [-1843, -1488], [-1844, -1459]].map((p, i) => porchy(p, 9.2, [0xe6e4dc, 0x8f9a9e, 0xc9c0ae][i], { rc: 0x3f464d, rise: 3.2, p: 'wbw', bay: 4.4, gw: 7, gr: 3, st: 14, gc: [0xe6e4dc, 0x8f9a9e, 0xc9c0ae][i] })),
  // north end: hipped brown hall with flat white wings, a stucco house, plain two-story flats
  bld([-1660, -1570], 6.2, 0xa56a52, { a: 0, hvac: 0, r: { hip: 0, c: 0x6d5a4a, rise: 3.4, over: .6, m: M.shingle, wc: 0xa56a52 }, all: [rw(4, { w: 1.4, h: 2.3, y: 1, lvl: 1 })] }, { F: [glassy(.3, .7, 4, { h: 2.8, door: 2, f: W }), pan(.26, .74, 3.1, 3.5, W, { d: 2 })] }),
  bld([-1636, -1543], 6.4, 0xd9d2c0, { a: -1.14, m: M.stucco, hvac: 0, r: { hip: 1, c: 0x59636a, rise: 3.2, over: .7, m: M.shingle }, all: [rw(3.6, { w: 1.2, h: 1.7, y: .9, lvl: 1 }), rw(3.6, { w: 1.2, h: 1.5, y: 4, lvl: 1 })] }),
  bld([-1517, -1538], 6.6, 0x95523f, { a: -3.05, hvac: 0, par: .5, rc: 0xefeeea, all: [rw(3.4, { w: 1.3, h: 1.5, y: .9, lvl: 1 }), rw(3.4, { w: 1.3, h: 1.5, y: 4, lvl: 1 })] }, { F: [dr(.5, 0x2f3f38), pan(.44, .56, 2.7, 2.95, W, { d: 1.3 })] }),
];
export const CLEAR = [...strip([[-1727, -1300], [-1735, -1292], [-1744, -1296]], 7), [-1786, -1250, 5], [-1640, -1540, 6], [-1800, -1128, 6], [-1700, -1348, 6]];
export const ROWS = [];
const post = (x, z) => pier(x, z, 1.13, STN, 1.35, { m: M.stone, cap: 0xcfc0a4 });
export const EXTRAS = [
  // white sign on the corner lawn, blank of any name we could not read
  xz(-1729, -1291, -1, (k, y) => { k.box(-2.3, 2.3, y - .4, y + .35, -.3, .3, PK, M.brick); k.box(-2.1, 2.1, y + .35, y + 1.3, -.18, .18, 0xf0efe9, M.concrete); for (const u of [-1.2, 0, 1.2]) k.box(u - .42, u + .42, y + .72, y + .92, -.2, .2, 0x9aa1a5); }, .8),
  ...hedge([[-1735, -1289], [-1727, -1296]], .42), ...cars([[-1735, -1337], [-1766, -1337]], 0, { gap: .3 }),
  // evergreen screen and brick wall by the town houses
  ...[-1241, -1246, -1251, -1256, -1261, -1266].map((z, i) => cone(-1800.5, z, 3.4 + (i % 2) * .5, 0x3a6b40)), ...[-1203, -1208, -1213, -1218, -1223].map((z, i) => cone(-1801, z, 3.4 + (i % 2) * .5, 0x3a6b40)),
  // stone piers and iron fence along the east side
  ...[[-1590, -1531], [-1587.5, -1537], [-1585, -1543], [-1582, -1549.5]].map(([x, z]) => post(x, z)), ...rails([[-1590, -1531], [-1587.5, -1537], [-1585, -1543], [-1582, -1549.5]], 1.15),
];
