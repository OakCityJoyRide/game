// The largest places to sleep that still had only a guessed look, part 3: the hotels and motels by the Beltline and Crabtree, and the big apartment groups on Landmark, New Bern, Wade Park and Homewood Banks.
import { M, W, pan, glassy, cano, says, dr } from './capital_parts.js'; import { OFF } from './c6_parts.js'; import { bld, side, face, hood, ex, long, strip } from './p9_size.js';
export const CFG = OFF('Hotels and apartments in their own materials'); export const ROWS = [];
const DK = 0x2b2e32, CR = 0xe5dac0;
// a stack of balconies over the bay from a to b: dark opening, glass door, slab, rail, white posts
const balc = (a, b, fl, fh, o = {}) => (k, q) => { const u = q.X(a) + .15, v = q.X(b) - .15, m = (u + v) / 2, c = o.c ?? W, d = o.d ?? 1.35; q.cv.push([u, v, -1e4, 1e4, .1]); const dn = Math.max(0, Math.floor((q.base - Math.max(q.g(u), q.g(v)) + .6) / fh)); for (let f = -dn; f < fl; f++) { const y = q.base + f * fh; k.box(u, v, y + .1, y + fh - .45, 0, .12, DK); k.glass(m - .9, m + .9, y + .15, y + 2.25, .15, 'home', y); if (f > -dn) { k.box(u, v, y - .18, y + .04, 0, d, c); k.box(u, v, y + .95, y + 1.05, d - .09, d, o.r ?? 0x35383c); k.box(u, v, y + .3, y + .36, d - .07, d - .02, o.r ?? 0x35383c); } } const t = q.base + fl * fh - .3; k.box(u, v, t, t + .3, 0, d, c); for (const e of [u, v - .24]) k.box(e, e + .24, Math.min(q.g(e, 1.3), q.base) - .6, t, d - .26, d - .02, c); };
// a long wall cut into bays that take turns: base wall, second siding, balconies; the lowest floor(s) in masonry
const bays = (fl, fh, C, o = {}) => (k, q) => { if (q.L < 7.5) { if (o.b) face(0, 1, null, (o.bf ?? 1) * fh, o.b, { m: o.bm ?? M.brick, st: o.st ?? 14, cw: 3, fh, d: .1 })(k, q); return; } const n = Math.max(1, Math.round(q.L / (o.w ?? 7.4))), s = 1 / n, P = o.p ?? 'abca'; if (o.b) { let r = 0; for (let i = 0; i <= n; i++) if (i === n || P[i % P.length] === 'c') { if (i > r) face(r * s, i * s, null, (o.bf ?? 1) * fh, o.b, { m: o.bm ?? M.brick, st: o.st ?? 14, cw: 3, fh, d: .1 })(k, q); r = i + 1; } }
  for (let i = 0; i < n; i++) { const t = P[i % P.length]; if (t === 'c') balc(i * s, (i + 1) * s, fl, fh, o.B)(k, q); else if (t === 'b') { face(i * s + .3 / q.L, (i + 1) * s - .3 / q.L, o.b ? (o.bf ?? 1) * fh : null, null, C, { m: o.cm ?? M.lap, st: o.st ?? 14, cw: 3, fh, d: .3, up: o.up ?? .02 })(k, q); if (o.g) k.gable(q.X((i + .5) * s), q.top, s * q.L + .2, 5, o.gh ?? 2, .35, o.g, C, { over: .3 }); } } };
const flatsAt = (at, h, c, C, o) => bld(at, h, c, { m: o.m ?? M.lap, st: o.st ?? 14, cw: 3, fh: o.fh ?? 3.15, hvac: o.hvac ?? 0, rc: o.rc ?? 0xe6e6e2, par: o.par ?? 0, pc: o.pc ?? W, extra: o.hood ? ex(hood(at, ...o.hood)) : undefined, all: [bays(o.fl, o.fh ?? 3.15, C, o), ...(o.all || [])] });
// Landmark Drive: tan brick below, slate blue and taupe siding, white balconies, dark roofs with a well for the machines
const lmk = (at, fl) => flatsAt(at, fl * 3.15 + .4, 0x59646f, 0xb3aca0, { fl, b: 0xb7a488, p: 'abca', hood: [3.2, 4.2, .6, 0x474c52] });
// New Bern: new four-floor flats, slate blue and pale gray, brick feet, a row of gables
const nbn = (at) => flatsAt(at, 12.7, 0x4a5563, 0xcfd2d0, { fl: 4, b: 0x96705f, p: 'bacab', g: 0x555b61, gh: 2.2, hood: [3.4, 10.5, .5, 0x555b61] });
// Wade Park: two floors of tan brick, gray siding above, dark hipped roofs
const wpk = (at, h) => flatsAt(at, h, 0x8f9391, 0xd9d6cb, { fl: 3, bf: 2, b: 0xb49c80, p: 'acab', hood: [3.2, 5, .7, 0x4b5055] });
// south of the freeway and off Trawick: walk-ups under green-gray roofs with gables
const walk = (at, h, o = {}) => flatsAt(at, h, 0xd6ccb4, 0xe6dfcd, { fl: 3, b: 0xa07a62, p: o.p ?? 'abca', g: o.r ?? 0x7d8881, gh: 2.4, hood: [o.rise ?? 4, 9, .6, o.r ?? 0x7d8881] });
// Homewood Banks: brick foot, cream walls, white roof behind a gray shingled edge
const cards = (at, h, c, o = {}) => bld(at, h, c, { m: M.brick, st: 16, cw: 3.4, fh: o.fh ?? 3.9, hvac: 5, rc: 0xf2f2ee, par: .7, pc: o.pc ?? 0xe3d8c2, all: [strip(-.7, .9, .16, o.pc ?? 0xe3d8c2), strip(3.6, .3, .08, o.pc ?? 0xe3d8c2)] }, o.D ?? []);
// hotel: stucco walls with a masonry foot; door canopy on the wall facing D
const inn = (at, h, c, o = {}) => bld(at, h, c, { m: o.m ?? M.stucco, st: 14, cw: o.cw ?? 3.7, fh: o.fh ?? 3.1, hvac: o.hood ? 0 : 5, rc: o.rc ?? 0xf2f2ee, par: o.hood ? 0 : .8, pc: o.pc ?? W, extra: o.hood ? ex(hood(at, ...o.hood)) : undefined, all: [face(0, 1, null, o.foot ?? 3, o.f ?? 0xb09a80, { m: o.fm ?? M.stone, st: 14, cw: 3.7, fh: 3, d: .1 }), ...(o.hood ? [] : [strip(-.7, .9, .3, o.pc ?? W)]), ...(o.all || [])] }, o.D ?? []);
const door = (a = .4, b = .6, c = 0xe8e2d2, d = 7) => [glassy(a, b, 6, { door: [2, 3], h: 2.8, k: 'lobby' }), cano(a - .04, b + .04, 3.6, d, c, { t: .8, n: 3 })];
// two-floor motel: a door and a window per room, an outside walk with a rail on posts
const rooms = (st = 4.1, o = {}) => (k, q) => { if (q.L < 12) return; const n = Math.round(q.L / st), A = q.X(0), s = q.L / n, B0 = Math.max(q.base, q.g(0)), fh = o.fh ?? 2.75; for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) { const u = A + s * (i + .5), y = B0 + f * fh, e = i & 1 ? -1 : 1; k.box(u - e * 1.1 - .48, u - e * 1.1 + .48, y, y + 2.1, 0, .07, o.dc ?? 0x4f6a73); k.box(u + e * .55 - .85, u + e * .55 + .85, y + .6, y + 2, 0, .06, W); k.glass(u + e * .55 - .75, u + e * .55 + .75, y + .7, y + 1.9, .08, 'home', y); }
  const y = B0 + fh; k.box(A, q.X(1), y - .22, y - .02, 0, 1.5, 0xc9c4b7); k.box(A, q.X(1), y + .95, y + 1.05, 1.42, 1.5, o.rc ?? W); k.box(A, q.X(1), y + .4, y + .46, 1.44, 1.49, o.rc ?? W); const m = Math.max(2, Math.round(q.L / (st * 2))); for (let i = 0; i <= m; i++) { const u = A + .1 + (q.L - .2) * i / m; k.box(u - .08, u + .08, q.g(u, 1.45) - .5, q.top - .1, 1.36, 1.52, o.rc ?? W); } k.box(A - .1, q.X(1) + .1, q.top - .12, q.top + .1, 0, 1.7, o.e ?? 0xe9e4d6); };
// DoubleTree: rooms set back behind a grid of pale concrete
const grid = (st = 3.9) => (k, q) => { const n = Math.max(1, Math.round(q.L / st)), A = q.X(0), s = q.L / n, c = 0xded8c9; q.cv.push([A, q.X(1), -1e4, 1e4, .9]); for (let i = 0; i <= n; i++) { const u = Math.max(A + .14, Math.min(q.X(1) - .14, A + s * i)); k.box(u - .14, u + .14, q.g(u) - .6, q.top + .5, 0, .9, c); } for (let f = 1; f <= 6; f++) { const y = q.base + f * 3; k.box(A, q.X(1), y - .15, y + (f < 6 ? .75 : .9), .62, .9, c); } };
export const SPOTS = [
  // ---- hotels and motels
  bld([3504, -3088], 18.4, 0xd9d3c4, { m: M.concrete, hvac: 4, rc: 0xf2f2ee, par: .6, pc: 0xe3ddcf }, [[side(3483.8, -3094.8, 57, -2.14), face(0, 1, null, null, 0x8c8a82, { st: 5, cw: 1.95, fh: 3, d: .06, up: .1 }), grid()], [side(3481.3, -3071.1, 25, 1.01), face(0, 1, null, null, 0x8c8a82, { st: 5, cw: 1.95, fh: 3, d: .06, up: .1 }), grid()], [side(3520.3, -3076.4, 17, 1.01), face(0, 1, null, null, 0x8c8a82, { st: 5, cw: 1.95, fh: 3, d: .06, up: .1 }), grid()], [side(3512.7, -3061.6, 12, 1.01), says('DOUBLETREE', .5, -1.8, 9.5, 1.3, { fg: '#2c3f66' }), ...door(.2, .8, 0xe3ddcf, 6)]]),
  inn([-3020, -5053], 14.2, CR, { f: 0x9a5c48, fm: M.brick, D: [[side(-3040.3, -5064.8, 26, -2.78), ...door(.35, .65, 0xe8dfc8, 9)], [side(-3008.3, -5030.3, 62, 1.92), says('Hilton Garden Inn', .5, -1.7, 13, 1.4, { fg: '#8c2f2a' })], [side(-3011.6, -5067.9, 52, -1.22), says('Hilton Garden Inn', .5, -1.7, 13, 1.4, { fg: '#8c2f2a' })]] }),
  inn([-3179, -4960], 14.6, 0xcfc3a8, { m: M.lap, f: 0x9b6b57, fm: M.brick, hood: [4, 9.5, .7, 0x87897c], D: [[side(-3210.3, -4940.1, 59, -2.35), ...door(.44, .56, 0xe8e2d2)]] }),
  inn([-3260, -4819], 13.9, 0xeadfc6, { f: 0xd3b98c, fm: M.stucco, hood: [4, 9, .8, 0x9c6a5a, M.shingle], D: [[-2.23, ...door(.42, .58, 0xeadfc6)], [.91, says('LA QUINTA', .5, -1.3, 9, 1.4, { fg: '#8f3f2c' })]] }),
  inn([-3163, -4876], 10.8, 0xe0d5bc, { f: 0xa77f66, fm: M.brick, hood: [3.4, 8.5, .6, 0x6d737a], D: [[side(-3147.6, -4871.3, 9, 2.49), ...door(.1, .9, 0xeeeade, 8)]] }),
  inn([-3046, -5002], 12.9, 0xdac8a4, { f: 0xb89a78, fm: M.stone, hood: [3.6, 8, .5, 0x6f6053], D: [[1.92, ...door(.4, .58, 0xeee6d4, 8), says('COURTYARD', .5, -1.2, 8, 1.1, { fg: '#3a4a3c' })]] }),
  inn([3420, -2467], 9.7, 0xe3d8bf, { f: 0xd0bd98, fm: M.stucco, hood: [3.4, 9, .6, 0x9ba19f], D: [[2.71, ...door(.02, .16, 0xeee9dc)]] }),
  inn([3497, -2358], 8.3, 0xe2d8bf, { m: M.lap, f: 0x9c5c48, fm: M.brick, foot: 2.9, fh: 2.8, hood: [3.4, 7.5, .5, 0x6b6e70], all: [long(12, (k, q) => { const w = Math.min(7, q.L * .55), a = .5 - w / 2 / q.L, b = 1 - a; face(a, b, 2.9, null, 0xefe7d2, { m: M.lap, st: 14, cw: 3.4, fh: 2.8, d: .4, up: .02 })(k, q); k.gable(0, q.top, w + .2, 5, 2.4, .45, 0x6b6e70, 0xefe7d2, { over: .3 }); })] }),
  bld([5084, -729], 5.9, 0xcfc0a2, { m: M.stucco, hvac: 0, r: { c: 0x7a5a50, rise: 2.6, m: M.seam, over: 1.7, wc: 0xcfc0a2 } }, [[side(5106.5, -715.3, 81, 1.76), rooms(4.05, { dc: 0x7d4438 })], [side(5109.8, -733.1, 80, -1.38), rooms(4.05, { dc: 0x7d4438 })]]),
  ...[[4874.5, -879.3], [4895.6, -823.6]].map((at, i) => bld(at, 5.8, i ? 0xb06a52 : 0xe0d8c4, { m: i ? M.brick : M.stucco, hvac: 3, rc: 0xf4f4f0, par: .3, pc: 0xeee9dc, all: [long(30, rooms(4.1, { dc: i ? 0x3f4a54 : 0x4f6a73 }))] })),
  // ---- apartments
  lmk([-5280, -2986], 5), ...[[-5207, -3001], [-5382, -2967], [-5330, -3081]].map((p) => lmk(p, 4)),
  nbn([5562, -448]), nbn([5562, -564]), nbn([5511, -411]), nbn([5483, -496]), nbn([5478, -560]), nbn([5499, -605]),
  wpk([-8017, -1732], 9.7), wpk([-8011, -1796], 9.7), wpk([-8126, -1797], 9.7),
  walk([4257, -1499], 10.4, { rise: 4.4 }), walk([4147, -1702], 10.4, { rise: 4.4 }), walk([4229, -1635], 10), walk([4204, -1593], 10),
  ...[[2142, 3785], [2286, 3786], [2093, 3834], [2091, 3882], [2129, 3927], [2113, 3973]].map((p) => walk(p, 9.8, { r: 0x74787a, rise: 3.6, p: 'cabac' })),
  // Meadowbrook side of Six Forks Station: gray siding, cream panels, fieldstone foot, white flat roof
  flatsAt([2574, -3181], 12.6, 0x7f8c90, 0xd9d3c4, { fl: 4, b: 0x8f8172, bm: M.stone, p: 'abca', up: 1.1, rc: 0xf4f4f0, par: .5, pc: 0x4c5054, hvac: 6 }),
  flatsAt([-3590, -4583], 20, 0xe0d6c0, 0xbfb39c, { fl: 6, bf: 2, b: 0x945845, p: 'abca', rc: 0xf4f4f0, up: .9, par: .5, pc: 0x77756f, hvac: 10, cm: M.stucco, m: M.stucco }),
  // ---- three-floor brick offices that had been given balconies
  cards([-6128, -2984], 12.6, 0xb48a72), cards([-6182, -2925], 13.4, 0xb48a72), cards([-6066, -2913], 13, 0xb48a72), cards([-8133, -1044], 12.6, 0x9a4f3e),
  // Westgrove Tower: eleven floors of flats, one window to a room, blue door canopy
  bld([-5451, 267], 35.1, 0xa87862, { m: M.brick, st: 14, cw: 3.6, fh: 3.15, hvac: 3, rc: 0xf2f2ee, par: 1, pc: 0xd8cdb8, all: [strip(-.6, 1.4, .3, 0xd8cdb8), strip(3, .4, .15, 0xd8cdb8)] }, [[2.04, ...[.16, .84].map((f) => face(f - .06, f + .06, 3.4, null, 0xc4a88c, { m: M.brick, st: 7, cw: 4, fh: 3.15, d: .3, up: .6 })), glassy(.44, .56, 5, { door: [2], h: 2.8, k: 'lobby' }), cano(.46, .54, 3, 9, 0x2f5f9a, { n: 4 })]]),
];
export const PAINT = []; export const CLEAR = [];
